// Student accounts: registration with a university e-mail (@tiumail.uz by default), a
// confirmation link that activates the account, login with e-mail + password, password
// reset, sessions (random token in an HttpOnly cookie, hash in the database) and the
// student's progress (lessons, exercises) and exam history kept on the server.
//
// The login method is a replaceable part: a session is created by createSession() for any
// account, whatever proved who the student is. A university SSO (OIDC/SAML) later only
// needs a route that calls loginExternal() — see docs/STUDENT_ACCOUNTS.md.
const crypto = require('crypto');
const { promisify } = require('util');
const db = require('./db.js');
const mailer = require('./mailer.js');
const { HttpError, cookies } = require('./http.js');

const scrypt = promisify(crypto.scrypt);
const COOKIE = 'tiu_student';
const SESSION_DAYS = 30;
const VERIFY_HOURS = 48;
const RESET_HOURS = 2;
const RESEND_GAP_S = 60;
const MAX_FAILS = 5, LOCK_MIN = 15;
const IP_LIMIT_PER_HOUR = 20;

const env = (k) => String(process.env[k] || '').trim();
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const clean = (s, n = 120) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const off = (v) => /^(0|off|false|no)$/i.test(String(v || '').trim());

// ------------------------------------------------------------ settings
const domains = () => (env('STUDENT_EMAIL_DOMAIN') || 'tiumail.uz').toLowerCase().split(/[,\s]+/).filter(Boolean);
const on = (v) => /^(1|on|true|yes)$/i.test(String(v || '').trim());

// Switch set by the teacher panel (app_settings.student_accounts = on|off), cached briefly.
let flag = { at: 0, v: null };
async function dbFlag() {
  if (Date.now() - flag.at < 30000) return flag.v;
  const row = await db.one(`SELECT value FROM app_settings WHERE key = 'student_accounts'`).catch(() => null);
  flag = { at: Date.now(), v: row ? row.value : null };
  return flag.v;
}
function setFlagCache(v) { flag = { at: Date.now(), v }; }
// Accounts are on when: STUDENT_ACCOUNTS=on, or the teacher switched them on (done automatically
// by the first list import), or an e-mail provider is configured (self-registration).
// STUDENT_ACCOUNTS=off, or the teacher's "off", wins.
async function enabled() {
  if (off(env('STUDENT_ACCOUNTS'))) return false;
  if (on(env('STUDENT_ACCOUNTS'))) return true;
  const f = await dbFlag();
  if (f === 'off') return false;
  return f === 'on' || !!mailer.provider();
}
// self-registration and password-reset letters need e-mail; imported accounts do not
const selfSignup = () => !!mailer.provider();
const loginRequired = async () => (await enabled()) && !off(env('STUDENT_LOGIN_REQUIRED'));

function emailOk(email) {
  const m = /^([a-z0-9._%+-]{1,64})@([a-z0-9.-]+)$/i.exec(email);
  return !!m && domains().includes(m[2].toLowerCase());
}

function baseUrl(req) {
  const app = env('APP_URL') || (env('VERCEL_PROJECT_PRODUCTION_URL') && 'https://' + env('VERCEL_PROJECT_PRODUCTION_URL'));
  if (app) return app.replace(/\/$/, '');
  const host = String(req.headers['x-forwarded-host'] || req.headers.host || 'localhost:3000');
  return `${/^localhost|^127\./.test(host) ? 'http' : 'https'}://${host}`;
}

// ------------------------------------------------------------ passwords
async function hashPassword(pw) {
  const salt = crypto.randomBytes(16);
  const key = await scrypt(String(pw), salt, 64, { N: 16384, r: 8, p: 1 });
  return `scrypt$16384$8$1$${salt.toString('base64')}$${key.toString('base64')}`;
}
async function checkPasswordHash(pw, stored) {
  const [alg, N, r, p, salt, hash] = String(stored || '').split('$');
  if (alg !== 'scrypt' || !hash) return false;
  const want = Buffer.from(hash, 'base64');
  const got = await scrypt(String(pw), Buffer.from(salt, 'base64'), want.length, { N: +N, r: +r, p: +p });
  return crypto.timingSafeEqual(want, got);
}
function checkNewPassword(pw) {
  pw = String(pw || '');
  if (pw.length < 8) throw new HttpError(400, 'Parol kamida 8 belgidan iborat bo\'lsin');
  if (pw.length > 200) throw new HttpError(400, 'Parol juda uzun');
  if (!/[A-Za-zЀ-ӿ]/.test(pw) || !/\d/.test(pw)) throw new HttpError(400, 'Parolda kamida bitta harf va bitta raqam bo\'lsin');
  return pw;
}

// ------------------------------------------------------------ sessions
function setCookie(res, token, maxAge) {
  res.setHeader('Set-Cookie', `${COOKIE}=${token}; Path=/; HttpOnly; Secure; SameSite=Lax; Max-Age=${maxAge}`);
}
async function createSession(res, studentId, meta = {}) {
  const token = crypto.randomBytes(32).toString('base64url');
  await db.query(
    `INSERT INTO student_sessions (token_hash, student, expires_at, client_ip, user_agent) VALUES ($1, $2, now() + make_interval(days => $3::int), $4, $5)`,
    [sha(token), studentId, SESSION_DAYS, meta.ip || null, clean(meta.ua, 300) || null]);
  await db.query('UPDATE students SET last_login_at = now(), failed_logins = 0, locked_until = NULL WHERE id = $1', [studentId]);
  setCookie(res, token, SESSION_DAYS * 86400);
}

// the logged-in, active student of this request, or null
async function current(req) {
  const t = cookies(req)[COOKIE];
  if (!t || t.length > 100) return null;
  const row = await db.one(
    `SELECT s.*, ss.last_seen_at AS session_seen FROM student_sessions ss JOIN students s ON s.id = ss.student
      WHERE ss.token_hash = $1 AND ss.expires_at > now()`, [sha(t)]);
  if (!row || row.status !== 'active') return null;
  if (Date.now() - new Date(row.session_seen).getTime() > 3600 * 1000) {
    await db.query('UPDATE student_sessions SET last_seen_at = now() WHERE token_hash = $1', [sha(t)]).catch(() => {});
  }
  return row;
}
// opts.allowMustChange: the one thing a student with the common first password may do is change it
async function require_(req, opts = {}) {
  const s = await current(req);
  if (!s) throw new HttpError(401, 'Avval tizimga kiring');
  if (s.must_change_password && !opts.allowMustChange) throw Object.assign(new HttpError(403, 'Avval boshlang\'ich parolni o\'zgartiring'), { code: 'change_password' });
  return s;
}

const publicStudent = (s) => s && ({ email: s.email, name: s.full_name, group: s.group_name, student_id: s.student_id, status: s.status, provider: s.auth_provider, since: s.created_at, must_change_password: !!s.must_change_password });

// ------------------------------------------------------------ abuse limits
async function ipLimit(kind, ip) {
  const row = await db.one(`SELECT count(*)::int AS n FROM auth_events WHERE kind = $1 AND ip = $2 AND at > now() - interval '1 hour'`, [kind, ip || '']);
  if (row.n >= IP_LIMIT_PER_HOUR) throw new HttpError(429, 'Juda ko\'p urinish. Bir soatdan keyin qayta urinib ko\'ring.');
  await db.query('INSERT INTO auth_events (kind, ip) VALUES ($1, $2)', [kind, ip || '']);
  if (Math.random() < 0.02) await db.query(`DELETE FROM auth_events WHERE at < now() - interval '2 days'`).catch(() => {});
}

// ------------------------------------------------------------ e-mails
async function newToken(studentId, kind, hours) {
  const token = crypto.randomBytes(32).toString('base64url');
  await db.query(`UPDATE student_tokens SET used_at = now() WHERE student = $1 AND kind = $2 AND used_at IS NULL`, [studentId, kind]);
  await db.query(`INSERT INTO student_tokens (token_hash, student, kind, expires_at) VALUES ($1, $2, $3, now() + make_interval(hours => $4::int))`, [sha(token), studentId, kind, hours]);
  return token;
}
const mailHtml = (title, lines, link, button) => `<div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;color:#1b2433">
<h2 style="color:#2457d6">${title}</h2>${lines.map((l) => `<p>${l}</p>`).join('')}
<p style="margin:28px 0"><a href="${link}" style="background:#2457d6;color:#fff;padding:12px 22px;border-radius:8px;text-decoration:none;font-weight:bold">${button}</a></p>
<p style="font-size:13px;color:#667">Tugma ishlamasa, havolani brauzerga nusxalang:<br><a href="${link}">${link}</a></p>
<p style="font-size:13px;color:#667">Agar bu so'rovni siz yubormagan bo'lsangiz, xatga e'tibor bermang.</p></div>`;

async function sendVerify(req, s) {
  const token = await newToken(s.id, 'verify', VERIFY_HOURS);
  const link = `${baseUrl(req)}/lms/#/verify/${token}`;
  await db.query('UPDATE students SET verify_sent_at = now() WHERE id = $1', [s.id]);
  await mailer.send({
    to: s.email,
    subject: 'TIU interaktiv kurs: hisobingizni tasdiqlang',
    text: `Assalomu alaykum, ${s.full_name}!\n\nTIU "Diskret tuzilmalar" interaktiv kursida ro'yxatdan o'tdingiz. Hisobingizni faollashtirish uchun havolani oching (${VERIFY_HOURS} soat amal qiladi):\n\n${link}\n\nAgar bu siz bo'lmasangiz, xatga e'tibor bermang.`,
    html: mailHtml('Hisobingizni tasdiqlang', [`Assalomu alaykum, ${escapeHtml(s.full_name)}!`, `TIU “Diskret tuzilmalar” interaktiv kursida ro'yxatdan o'tdingiz. Hisobni faollashtirish uchun quyidagi tugmani bosing (havola ${VERIFY_HOURS} soat amal qiladi).`], link, 'Hisobni tasdiqlash'),
  });
}
async function sendReset(req, s) {
  const token = await newToken(s.id, 'reset', RESET_HOURS);
  const link = `${baseUrl(req)}/lms/#/reset/${token}`;
  await mailer.send({
    to: s.email,
    subject: 'TIU interaktiv kurs: parolni tiklash',
    text: `Assalomu alaykum, ${s.full_name}!\n\nParolni tiklash uchun havolani oching (${RESET_HOURS} soat amal qiladi):\n\n${link}\n\nAgar parolni tiklashni so'ramagan bo'lsangiz, xatga e'tibor bermang: parolingiz o'zgarmaydi.`,
    html: mailHtml('Parolni tiklash', [`Assalomu alaykum, ${escapeHtml(s.full_name)}!`, `Yangi parol o'rnatish uchun quyidagi tugmani bosing (havola ${RESET_HOURS} soat amal qiladi).`], link, 'Yangi parol o\'rnatish'),
  });
}
const escapeHtml = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// exam attempts made before the account existed (same student ID) become the account's
async function linkAttempts(s) {
  await db.query(`UPDATE attempts SET account_id = $1 WHERE account_id IS NULL AND student_key = $2`, [s.id, 'id:' + clean(s.student_id, 60).toLowerCase()]);
}

async function sidTaken(studentId, exceptId) {
  return !!(await db.one(`SELECT 1 FROM students WHERE lower(student_id) = lower($1) AND status = 'active' AND id <> $2::uuid`, [studentId, exceptId || '00000000-0000-0000-0000-000000000000']));
}
const SID_TAKEN = 'Bu talaba ID boshqa faol hisobga biriktirilgan. Xato bo\'lsa, o\'qituvchiga murojaat qiling.';

async function needEnabled() { if (!(await enabled())) throw new HttpError(503, 'Talaba hisoblari hozircha yoqilmagan'); }
function needMail() { if (!selfSignup()) throw new HttpError(503, 'Hisoblarni o\'qituvchi ochadi: login — universitet pochtangiz, boshlang\'ich parolni o\'qituvchingizdan oling.'); }

// ------------------------------------------------------------ actions
async function register(b, req, meta) {
  await needEnabled(); needMail();
  const email = clean(b.email, 120).toLowerCase();
  if (!emailOk(email)) throw new HttpError(400, `Faqat universitet pochtasi bilan ro'yxatdan o'tiladi: …@${domains()[0]}`);
  const pw = checkNewPassword(b.password);
  const name = clean(b.name), group = clean(b.group, 40), sid = clean(b.student_id, 40);
  if (name.length < 3 || !group || !sid) throw new HttpError(400, 'Ism-familiya, guruh va talaba ID ni to\'liq kiriting');
  await ipLimit('register', meta.ip);
  const existing = await db.one('SELECT * FROM students WHERE lower(email) = $1', [email]);
  if (existing && existing.status === 'active') throw new HttpError(409, 'Bu email bilan hisob allaqachon faol. Kiring yoki parolni tiklang.');
  if (existing && existing.status === 'disabled') throw new HttpError(403, 'Bu hisob bloklangan. O\'qituvchiga murojaat qiling.');
  if (await sidTaken(sid, existing && existing.id)) throw new HttpError(409, SID_TAKEN);
  const hash = await hashPassword(pw);
  let s;
  if (existing) {
    // not confirmed yet: the newest details win (e.g. a typo in the first try)
    s = await db.one('UPDATE students SET password_hash = $2, full_name = $3, group_name = $4, student_id = $5 WHERE id = $1 RETURNING *', [existing.id, hash, name, group, sid]);
    if (s.verify_sent_at && Date.now() - new Date(s.verify_sent_at).getTime() < RESEND_GAP_S * 1000) return { ok: true, email, sent: true };
  } else {
    try {
      s = await db.one(`INSERT INTO students (email, password_hash, full_name, group_name, student_id) VALUES ($1,$2,$3,$4,$5) RETURNING *`, [email, hash, name, group, sid]);
    } catch (e) {
      if (e.code === '23505') throw new HttpError(409, 'Bu email bilan hisob allaqachon bor. Kiring yoki xatni qayta yuboring.');
      throw e;
    }
  }
  await sendVerify(req, s);
  return { ok: true, email, sent: true };
}

async function resend(b, req, meta) {
  await needEnabled(); needMail();
  const email = clean(b.email, 120).toLowerCase();
  await ipLimit('resend', meta.ip);
  const s = await db.one('SELECT * FROM students WHERE lower(email) = $1', [email]);
  // same answer whether or not the account exists
  if (s && s.status === 'pending' && !(s.verify_sent_at && Date.now() - new Date(s.verify_sent_at).getTime() < RESEND_GAP_S * 1000)) await sendVerify(req, s);
  return { ok: true };
}

async function useToken(token, kind) {
  if (!token || typeof token !== 'string' || token.length > 100) throw new HttpError(400, 'Havola noto\'g\'ri');
  const t = await db.one('SELECT * FROM student_tokens WHERE token_hash = $1 AND kind = $2', [sha(token), kind]);
  if (!t) throw new HttpError(400, 'Havola noto\'g\'ri yoki eskirgan');
  return t;
}

async function verify(b, res, meta) {
  const t = await useToken(b.token, 'verify');
  const s = await db.one('SELECT * FROM students WHERE id = $1', [t.student]);
  if (!s) throw new HttpError(400, 'Havola noto\'g\'ri');
  if (s.status === 'active') return { ok: true, already: true };
  if (t.used_at) throw new HttpError(400, 'Bu havola eskirgan: yangisini so\'rang (kirish oynasidagi “Xatni qayta yuborish”).');
  if (new Date(t.expires_at) < new Date()) throw new HttpError(400, 'Havola muddati tugagan. Kirish oynasida xatni qayta yuboring.');
  if (s.status === 'disabled') throw new HttpError(403, 'Bu hisob bloklangan. O\'qituvchiga murojaat qiling.');
  if (await sidTaken(s.student_id, s.id)) throw new HttpError(409, SID_TAKEN);
  let act;
  try {
    act = await db.one(`UPDATE students SET status = 'active', email_verified_at = now() WHERE id = $1 AND status = 'pending' RETURNING *`, [s.id]);
  } catch (e) {
    if (e.code === '23505') throw new HttpError(409, SID_TAKEN);
    throw e;
  }
  await db.query('UPDATE student_tokens SET used_at = now() WHERE token_hash = $1', [t.token_hash]);
  if (!act) return { ok: true, already: true };
  await linkAttempts(act);
  await createSession(res, act.id, meta);
  return { ok: true, student: publicStudent(act) };
}

async function login(b, res, meta) {
  await needEnabled();
  const email = clean(b.email, 120).toLowerCase();
  const pw = String(b.password || '');
  const s = email ? await db.one('SELECT * FROM students WHERE lower(email) = $1', [email]) : null;
  const wrong = async () => { await sleep(400); throw new HttpError(401, 'Email yoki parol noto\'g\'ri'); };
  if (!s || !s.password_hash) return wrong();
  if (s.locked_until && new Date(s.locked_until) > new Date()) throw new HttpError(429, `Ko'p noto'g'ri urinish. ${LOCK_MIN} daqiqadan keyin qayta urinib ko'ring yoki parolni tiklang.`);
  if (!(await checkPasswordHash(pw, s.password_hash))) {
    await db.query(`UPDATE students SET failed_logins = CASE WHEN failed_logins + 1 >= $2 THEN 0 ELSE failed_logins + 1 END,
                      locked_until = CASE WHEN failed_logins + 1 >= $2 THEN now() + make_interval(mins => $3::int) ELSE locked_until END WHERE id = $1`, [s.id, MAX_FAILS, LOCK_MIN]);
    return wrong();
  }
  if (s.status === 'pending') throw Object.assign(new HttpError(403, 'Email hali tasdiqlanmagan. Pochtangizdagi havolani oching yoki xatni qayta yuboring.'), { code: 'pending' });
  if (s.status !== 'active') throw new HttpError(403, 'Bu hisob bloklangan. O\'qituvchiga murojaat qiling.');
  await createSession(res, s.id, meta);
  return { ok: true, student: publicStudent(s) };
}

async function logout(req, res) {
  const t = cookies(req)[COOKIE];
  if (t) await db.query('DELETE FROM student_sessions WHERE token_hash = $1', [sha(t)]);
  setCookie(res, '', 0);
  return { ok: true };
}

async function forgot(b, req, meta) {
  await needEnabled(); needMail();
  const email = clean(b.email, 120).toLowerCase();
  await ipLimit('reset', meta.ip);
  const s = emailOk(email) ? await db.one('SELECT * FROM students WHERE lower(email) = $1', [email]) : null;
  if (s && s.status === 'active' && s.auth_provider === 'local') await sendReset(req, s);
  return { ok: true };
}

async function reset(b, res, meta) {
  const t = await useToken(b.token, 'reset');
  if (t.used_at || new Date(t.expires_at) < new Date()) throw new HttpError(400, 'Havola muddati tugagan yoki ishlatilgan. Parolni tiklashni qayta so\'rang.');
  const pw = checkNewPassword(b.password);
  const s = await db.one('SELECT * FROM students WHERE id = $1', [t.student]);
  if (!s || s.status !== 'active') throw new HttpError(403, 'Hisob faol emas');
  const used = await db.one('UPDATE student_tokens SET used_at = now() WHERE token_hash = $1 AND used_at IS NULL RETURNING token_hash', [t.token_hash]);
  if (!used) throw new HttpError(400, 'Havola allaqachon ishlatilgan');
  await db.query('UPDATE students SET password_hash = $2, failed_logins = 0, locked_until = NULL, must_change_password = false WHERE id = $1', [s.id, await hashPassword(pw)]);
  await db.query('DELETE FROM student_sessions WHERE student = $1', [s.id]); // every other device is logged out
  await createSession(res, s.id, meta);
  return { ok: true, student: publicStudent(s) };
}

// For a future university SSO: the identity provider has proved who the student is.
// Finds the account by (provider, external id), else by e-mail (linking it), else creates an
// active one; then opens a normal session. Nothing calls this yet.
async function loginExternal(p, res, meta) {
  const email = clean(p.email, 120).toLowerCase();
  let s = await db.one('SELECT * FROM students WHERE auth_provider = $1 AND external_id = $2', [p.provider, String(p.externalId)]);
  if (!s && email) {
    s = await db.one('SELECT * FROM students WHERE lower(email) = $1', [email]);
    if (s) s = await db.one(`UPDATE students SET auth_provider = $2, external_id = $3, status = CASE WHEN status = 'pending' THEN 'active' ELSE status END, email_verified_at = COALESCE(email_verified_at, now()) WHERE id = $1 RETURNING *`, [s.id, p.provider, String(p.externalId)]);
  }
  if (!s) {
    s = await db.one(`INSERT INTO students (email, full_name, group_name, student_id, status, auth_provider, external_id, email_verified_at)
                      VALUES ($1,$2,$3,$4,'active',$5,$6, now()) RETURNING *`, [email, clean(p.name) || email, clean(p.group, 40) || '—', clean(p.studentId, 40) || String(p.externalId), p.provider, String(p.externalId)]);
  }
  if (s.status !== 'active') throw new HttpError(403, 'Bu hisob bloklangan');
  await linkAttempts(s);
  await createSession(res, s.id, meta);
  return s;
}


// The student changes the password (always allowed, and required after the common first one).
// Every other device is logged out; this one gets a fresh session.
async function changePassword(s, b, res, meta) {
  const cur = String(b.current || '');
  if (!(await checkPasswordHash(cur, s.password_hash))) { await sleep(400); throw new HttpError(400, 'Joriy parol noto\'g\'ri'); }
  const pw = checkNewPassword(b.password);
  if (pw === cur) throw new HttpError(400, 'Yangi parol boshlang\'ich (joriy) paroldan farq qilsin');
  await db.query('UPDATE students SET password_hash = $2, must_change_password = false, failed_logins = 0, locked_until = NULL WHERE id = $1', [s.id, await hashPassword(pw)]);
  await db.query('DELETE FROM student_sessions WHERE student = $1', [s.id]);
  await createSession(res, s.id, meta);
  return { ok: true };
}

// ------------------------------------------------------------ teacher: list import
// rows: [{email, name, group, student_id}] from the university list. New accounts are active at
// once with the common first password (must be changed at first login); existing accounts get the
// name/group/ID from the list and keep their own password. One hash serves the whole batch
// (scrypt is slow on purpose; hundreds of rows must fit one function call).
function checkCommonPassword(pw) {
  pw = String(pw || '');
  if (pw.length < 8) throw new HttpError(400, 'Boshlang\'ich parol kamida 8 belgi bo\'lsin');
  if (pw.length > 200) throw new HttpError(400, 'Parol juda uzun');
  return pw;
}
async function importStudents(rows, password) {
  if (!Array.isArray(rows) || !rows.length) throw new HttpError(400, 'Ro\'yxat bo\'sh');
  if (rows.length > 5000) throw new HttpError(400, 'Bir martada ko\'pi bilan 5000 qator');
  const hash = await hashPassword(checkCommonPassword(password));
  const out = { created: 0, updated: 0, errors: [] };
  const seenEmail = new Set(), seenSid = new Set();
  const valid = [];
  rows.forEach((r, i) => {
    const line = i + 1;
    const email = clean(r && r.email, 120).toLowerCase();
    const name = clean(r && r.name), group = clean(r && r.group, 40), sid = clean(r && r.student_id, 40);
    if (!emailOk(email)) return out.errors.push({ line, email, error: `pochta …@${domains()[0]} emas` });
    if (!name || !group || !sid) return out.errors.push({ line, email, error: 'ism, guruh yoki ID bo\'sh' });
    if (seenEmail.has(email)) return out.errors.push({ line, email, error: 'pochta ro\'yxatda takrorlangan' });
    if (seenSid.has(sid.toLowerCase())) return out.errors.push({ line, email, error: `ID ${sid} ro'yxatda takrorlangan` });
    seenEmail.add(email); seenSid.add(sid.toLowerCase());
    valid.push({ line, email, name, group, sid });
  });
  for (const v of valid) {
    try {
      const ex = await db.one('SELECT * FROM students WHERE lower(email) = $1', [v.email]);
      if (await sidTaken(v.sid, ex && ex.id)) { out.errors.push({ line: v.line, email: v.email, error: `ID ${v.sid} boshqa faol hisobda` }); continue; }
      if (ex) {
        // a pending self-registration becomes active with the common password, like a new one
        const pend = ex.status === 'pending';
        const row = await db.one(`UPDATE students SET full_name = $2, group_name = $3, student_id = $4,
              status = CASE WHEN status = 'pending' THEN 'active' ELSE status END,
              password_hash = CASE WHEN $6 THEN $5 ELSE password_hash END,
              must_change_password = CASE WHEN $6 THEN true ELSE must_change_password END
            WHERE id = $1 RETURNING *`, [ex.id, v.name, v.group, v.sid, hash, pend]);
        if (row.status === 'active') await linkAttempts(row);
        out.updated++;
      } else {
        const row = await db.one(`INSERT INTO students (email, password_hash, full_name, group_name, student_id, status, must_change_password, source)
            VALUES ($1,$2,$3,$4,$5,'active',true,'import') RETURNING *`, [v.email, hash, v.name, v.group, v.sid]);
        await linkAttempts(row);
        out.created++;
      }
    } catch (e) {
      if (e.code === '23505') out.errors.push({ line: v.line, email: v.email, error: 'pochta yoki ID boshqa hisobda' });
      else throw e;
    }
  }
  // the first import switches accounts on, unless the teacher switched them off on purpose
  if (out.created) await db.query(`INSERT INTO app_settings (key, value) VALUES ('student_accounts', 'on') ON CONFLICT (key) DO NOTHING`);
  setFlagCache(null); flag.at = 0;
  return out;
}

// teacher: back to the common first password (e.g. someone else used the student's account)
async function adminResetPassword(id, password) {
  const hash = await hashPassword(checkCommonPassword(password));
  const row = await db.one(`UPDATE students SET password_hash = $2, must_change_password = true, failed_logins = 0, locked_until = NULL WHERE id = $1::uuid RETURNING id`, [id, hash]);
  if (!row) throw new HttpError(404, 'Topilmadi');
  await db.query('DELETE FROM student_sessions WHERE student = $1', [id]);
  return { ok: true };
}

async function setAccountsSwitch(v) {
  await db.query(`INSERT INTO app_settings (key, value, updated_at) VALUES ('student_accounts', $1, now()) ON CONFLICT (key) DO UPDATE SET value = EXCLUDED.value, updated_at = now()`, [v ? 'on' : 'off']);
  flag.at = 0;
  return { accounts: await enabled() };
}

// ------------------------------------------------------------ progress
const KEY = /^(visit:)?(M\d\d)-[A-Za-z0-9._-]{1,60}$/;

async function progressMap(studentId) {
  const rows = await db.query('SELECT item_key, attempts, correct, first_ok FROM student_progress WHERE student = $1', [studentId]);
  const out = {};
  for (const r of rows) out[r.item_key] = r.item_key.startsWith('visit:') ? true : { attempts: r.attempts, correct: r.correct, first: r.first_ok };
  return out;
}

// events: [{key, ok}] in the order they happened (exercise checks; visits with ok null)
// merge:  [{key, attempts, correct, first}] the browser's progress from before login
async function saveProgress(s, b) {
  const events = Array.isArray(b.events) ? b.events.slice(0, 500) : [];
  const merge = Array.isArray(b.merge) ? b.merge.slice(0, 5000) : [];
  const agg = new Map();
  const log = [];
  for (const e of events) {
    const key = String(e && e.key || '');
    const m = KEY.exec(key);
    if (!m) continue;
    const visit = !!m[1];
    const ok = visit ? null : !!e.ok;
    const a = agg.get(key) || { k: key, m: m[2], n: 0, c: visit, f: visit ? null : ok };
    a.n++; if (ok) a.c = true;
    agg.set(key, a);
    if (!visit) log.push({ k: key, ok });
  }
  const stmts = [];
  if (agg.size) {
    stmts.push({ text: `INSERT INTO student_progress AS p (student, item_key, module_id, attempts, correct, first_ok)
        SELECT $1, x.k, x.m, x.n, x.c, x.f FROM jsonb_to_recordset($2::jsonb) AS x(k text, m text, n int, c boolean, f boolean)
        ON CONFLICT (student, item_key) DO UPDATE SET attempts = p.attempts + EXCLUDED.attempts, correct = p.correct OR EXCLUDED.correct,
          first_ok = COALESCE(p.first_ok, EXCLUDED.first_ok), last_at = now()`, params: [s.id, JSON.stringify([...agg.values()])] });
  }
  if (log.length) {
    stmts.push({ text: `INSERT INTO student_activity (student, item_key, ok) SELECT $1, x.k, x.ok FROM jsonb_to_recordset($2::jsonb) AS x(k text, ok boolean)`, params: [s.id, JSON.stringify(log)] });
  }
  const mrows = [];
  for (const e of merge) {
    const key = String(e && e.key || '');
    const m = KEY.exec(key);
    if (!m) continue;
    const visit = !!m[1];
    mrows.push({ k: key, m: m[2], n: visit ? 1 : Math.max(0, Math.min(1000, parseInt(e.attempts, 10) || 0)), c: visit ? true : !!e.correct, f: visit || e.first == null ? null : !!e.first });
  }
  if (mrows.length) {
    stmts.push({ text: `INSERT INTO student_progress AS p (student, item_key, module_id, attempts, correct, first_ok)
        SELECT $1, x.k, x.m, x.n, x.c, x.f FROM jsonb_to_recordset($2::jsonb) AS x(k text, m text, n int, c boolean, f boolean)
        ON CONFLICT (student, item_key) DO UPDATE SET attempts = GREATEST(p.attempts, EXCLUDED.attempts), correct = p.correct OR EXCLUDED.correct,
          first_ok = COALESCE(p.first_ok, EXCLUDED.first_ok)`, params: [s.id, JSON.stringify(mrows)] });
  }
  if (stmts.length) await db.tx(stmts);
  return { ok: true, saved: agg.size + mrows.length };
}

async function history(s) {
  const attempts = await db.query(
    `SELECT module_id, attempt_no, started_at, finished_at, finish_reason, score, total, percent, passed
       FROM attempts WHERE account_id = $1 ORDER BY started_at DESC LIMIT 200`, [s.id]);
  const modules = await db.query(
    `SELECT module_id, count(*) FILTER (WHERE item_key NOT LIKE 'visit:%')::int AS exercises_tried,
            count(*) FILTER (WHERE item_key NOT LIKE 'visit:%' AND correct)::int AS exercises_solved,
            count(*) FILTER (WHERE item_key LIKE 'visit:%')::int AS lessons_opened, max(last_at) AS last_at
       FROM student_progress WHERE student = $1 GROUP BY module_id ORDER BY module_id`, [s.id]);
  const recent = await db.query('SELECT item_key, ok, at FROM student_activity WHERE student = $1 ORDER BY at DESC LIMIT 30', [s.id]);
  return {
    attempts: attempts.map((a) => ({ module: a.module_id, attempt: a.attempt_no, started_at: a.started_at, finished_at: a.finished_at, reason: a.finish_reason,
      score: a.finished_at ? Number(a.score) : null, total: a.finished_at ? Number(a.total) : null, percent: a.finished_at ? a.percent : null, passed: a.finished_at ? a.passed : null })),
    modules, recent,
  };
}

module.exports = {
  COOKIE, enabled, loginRequired, selfSignup, domains, emailOk, changePassword, importStudents, adminResetPassword, setAccountsSwitch, current, requireStudent: require_, publicStudent,
  register, resend, verify, login, logout, forgot, reset, loginExternal, linkAttempts, sidTaken,
  progressMap, saveProgress, history, hashPassword, checkPasswordHash, sendVerify, sendReset,
};
