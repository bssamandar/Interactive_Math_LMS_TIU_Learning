// Teacher/admin API. /api/admin?action=...
const { handler, HttpError } = require('./_lib/http.js');
const auth = require('./_lib/auth.js');
const db = require('./_lib/db.js');
const exam = require('./_lib/exam.js');
const blob = require('./_lib/blob.js');
const students = require('./_lib/students.js');

const MOD = /^M\d\d$/;
const VID = /^M\d\d-[A-Z]+-\d+$|^M\d\d-[A-Z0-9-]+$/;
const uid = (v) => { if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(String(v))) throw new HttpError(400, 'ID noto\'g\'ri'); return String(v); };
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

function videoKind(url) {
  let u;
  try { u = new URL(url); } catch (e) { throw new HttpError(400, 'Havola noto\'g\'ri'); }
  if (u.protocol !== 'https:') throw new HttpError(400, 'Faqat https:// havola');
  if (/(^|\.)youtube\.com$|(^|\.)youtu\.be$/.test(u.hostname)) return 'youtube';
  if (/\.private\.blob\.vercel-storage\.com$/.test(u.hostname)) return 'blob-private';
  if (/\.blob\.vercel-storage\.com$/.test(u.hostname)) return 'blob';
  if (/\.m3u8$/i.test(u.pathname)) return 'hls';
  return 'file';
}

module.exports = handler({
  'POST login': async ({ body, res }) => {
    if (!auth.checkPassword(body.password || '')) { await sleep(1000); throw new HttpError(401, 'Parol noto\'g\'ri'); }
    auth.issue(res);
    return { ok: true };
  },
  'POST logout': ({ res }) => { auth.clear(res); return { ok: true }; },
  'GET me': ({ req }) => {
    const admin = auth.isAdmin(req);
    // presence only (never values), so the panel can say why uploads are off
    const blob_env = admin ? Object.fromEntries(['BLOB_STORE_ID', 'BLOB_READ_WRITE_TOKEN', 'BLOB_WEBHOOK_PUBLIC_KEY'].map((k) => [k, !!process.env[k]])) : undefined;
    return { admin, blob: blob.mode(), blob_env };
  },

  // ---------------------------------------------------------------- videos
  'GET videos': async ({ req, q }) => {
    auth.requireAdmin(req);
    const m = q.get('module');
    return { videos: await db.query(`SELECT * FROM videos ${MOD.test(m) ? 'WHERE module_id = $1' : ''} ORDER BY module_id, video_id`, MOD.test(m) ? [m] : []) };
  },
  'POST video': async ({ req, body }) => {
    auth.requireAdmin(req);
    const { module, video_id, url, title, blob_path, size_bytes } = body;
    if (!MOD.test(module) || !VID.test(String(video_id)) || !String(video_id).startsWith(module)) throw new HttpError(400, 'Modul yoki video ID noto\'g\'ri');
    const kind = videoKind(url);
    if (kind === 'blob-private' && !blob_path) throw new HttpError(400, 'Yopiq Blob fayli uchun blob_path kerak');
    const row = await db.one(
      `INSERT INTO videos (module_id, video_id, url, kind, blob_path, title, size_bytes, updated_at) VALUES ($1,$2,$3,$4,$5,$6,$7, now())
       ON CONFLICT (module_id, video_id) DO UPDATE SET url = EXCLUDED.url, kind = EXCLUDED.kind, blob_path = EXCLUDED.blob_path,
         title = EXCLUDED.title, size_bytes = EXCLUDED.size_bytes, updated_at = now() RETURNING *`,
      [module, video_id, url, kind, blob_path || null, title ? String(title).slice(0, 200) : null, size_bytes || null]);
    return { video: row };
  },
  'POST video_delete': async ({ req, body }) => {
    auth.requireAdmin(req);
    // TECH-14: the file is removed from storage FIRST; if that fails the lesson link stays,
    // so the teacher can retry (or unlink only). The answer reports both parts separately.
    const cur = await db.one('SELECT * FROM videos WHERE module_id = $1 AND video_id = $2', [body.module, body.video_id]);
    if (!cur) return { deleted: false, file: 'none' };
    let file = 'kept';
    if (body.delete_file && /^blob/.test(cur.kind)) {
      if (!blob.mode()) throw new HttpError(409, 'Blob ombori ulanmagan: fayl o\'chirilmadi, video darsda qoldi. Faqat darsdan uzish mumkin.');
      try { await blob.remove(cur.url, req); file = 'deleted'; } catch (e) {
        console.error('blob del', e.message);
        throw new HttpError(502, 'Faylni Blob omboridan o\'chirib bo\'lmadi (' + e.message + '). Video darsda qoldi; qayta urinib ko\'ring.');
      }
    } else if (!/^blob/.test(cur.kind)) file = 'none';
    const row = await db.one('DELETE FROM videos WHERE module_id = $1 AND video_id = $2 RETURNING video_id', [body.module, body.video_id]);
    return { deleted: !!row, file };
  },

  // ---------------------------------------------------------------- exams
  'GET exams': async ({ req }) => {
    auth.requireAdmin(req);
    await exam.sweepExpired(null);
    const rows = await db.query(
      `SELECT a.module_id, jsonb_array_length(a.items) AS items, a.settings, a.source_sha256, a.imported_at,
              e.is_open, e.access_code, e.attempts, e.time_limit_min, e.pass_percent,
              (SELECT count(*)::int FROM attempts t WHERE t.module_id = a.module_id) AS attempts_total,
              (SELECT count(*)::int FROM attempts t WHERE t.module_id = a.module_id AND t.finished_at IS NULL
                  AND (t.deadline_at IS NULL OR t.deadline_at > now() - make_interval(secs => $1::int))) AS running
         FROM assessments a LEFT JOIN exam_settings e USING (module_id) ORDER BY a.module_id`, [exam.GRACE_MS / 1000]);
    return { exams: rows };
  },
  'POST exam_settings': async ({ req, body }) => {
    auth.requireAdmin(req);
    if (!MOD.test(body.module)) throw new HttpError(400, 'Modul noto\'g\'ri');
    const int = (v, lo, hi) => (v === '' || v == null ? null : Math.max(lo, Math.min(hi, parseInt(v, 10) || lo)));
    const code = body.access_code ? String(body.access_code).trim().slice(0, 60) : null;
    const row = await db.one(
      `INSERT INTO exam_settings (module_id, is_open, access_code, attempts, time_limit_min, pass_percent, updated_at) VALUES ($1,$2,$3,$4,$5,$6, now())
       ON CONFLICT (module_id) DO UPDATE SET is_open = EXCLUDED.is_open, access_code = EXCLUDED.access_code, attempts = EXCLUDED.attempts,
         time_limit_min = EXCLUDED.time_limit_min, pass_percent = EXCLUDED.pass_percent, updated_at = now() RETURNING *`,
      [body.module, !!body.is_open, code, int(body.attempts, 1, 20), int(body.time_limit_min, 1, 300), int(body.pass_percent, 1, 100)]);
    return { settings: row };
  },

  'POST import_assessment': async ({ req, body }) => {
    // the teacher uploads restricted/build/<MOD>/assessment.json; keys go only to the database
    auth.requireAdmin(req);
    return { imported: await require('./_lib/importer.js').importOne(body.data, body.dialect) };
  },

  // ---------------------------------------------------------------- results
  'GET attempts': async ({ req, q }) => {
    auth.requireAdmin(req);
    const m = q.get('module');
    await exam.sweepExpired(MOD.test(m) ? m : null);
    const rows = await db.query(
      `SELECT id, module_id, student_name, student_group, student_id, attempt_no, started_at, deadline_at, finished_at, finish_reason,
              score, total, percent, passed, risk_level, client_ip, (SELECT count(*)::int FROM jsonb_object_keys(answers)) AS answered
         FROM attempts ${MOD.test(m) ? 'WHERE module_id = $1' : ''} ORDER BY started_at DESC LIMIT 2000`, MOD.test(m) ? [m] : []);
    return { attempts: rows };
  },
  'GET attempt': async ({ req, q }) => {
    auth.requireAdmin(req);
    const row = await db.one('SELECT * FROM attempts WHERE id = $1', [q.get('id')]);
    if (!row) throw new HttpError(404, 'Topilmadi');
    delete row.token_hash;
    return { attempt: row };
  },
  'POST attempt_finish': async ({ req, body }) => {
    // close a running attempt (e.g. the student left) and grade the saved answers
    auth.requireAdmin(req);
    const att = await db.one('SELECT * FROM attempts WHERE id = $1', [body.id]);
    if (!att) throw new HttpError(404, 'Topilmadi');
    if (att.finished_at) return { attempt: att };
    return { attempt: await exam.finalize(await exam.loadExam(att.module_id, att.version_id), att, 'teacher', null) };
  },
  'POST attempt_delete': async ({ req, body }) => {
    // gives the student the attempt back (retake); the row is removed for good
    auth.requireAdmin(req);
    const row = await db.one('DELETE FROM attempts WHERE id = $1 RETURNING id', [body.id]);
    return { deleted: !!row };
  },
  // ---------------------------------------------------------------- student accounts
  'GET students': async ({ req, q }) => {
    auth.requireAdmin(req);
    const term = String(q.get('q') || '').trim().slice(0, 80);
    const rows = await db.query(
      `SELECT s.id, s.email, s.full_name, s.group_name, s.student_id, s.status, s.auth_provider, s.must_change_password, s.source, s.email_verified_at, s.created_at, s.last_login_at,
              (SELECT count(*)::int FROM student_progress p WHERE p.student = s.id AND p.item_key NOT LIKE 'visit:%' AND p.correct) AS solved,
              (SELECT count(*)::int FROM student_progress p WHERE p.student = s.id AND p.item_key LIKE 'visit:%') AS lessons,
              (SELECT max(last_at) FROM student_progress p WHERE p.student = s.id) AS last_activity,
              (SELECT count(*)::int FROM attempts t WHERE t.account_id = s.id) AS attempts
         FROM students s
        WHERE $1 = '' OR s.email ILIKE '%' || $1 || '%' OR s.full_name ILIKE '%' || $1 || '%' OR s.group_name ILIKE '%' || $1 || '%' OR s.student_id ILIKE '%' || $1 || '%'
        ORDER BY s.created_at DESC LIMIT 3000`, [term]);
    return { students: rows, accounts: await students.enabled(), self_signup: students.selfSignup(), email_domain: students.domains()[0] };
  },
  'GET student': async ({ req, q }) => {
    auth.requireAdmin(req);
    const s = await db.one('SELECT * FROM students WHERE id = $1::uuid', [uid(q.get('id'))]);
    if (!s) throw new HttpError(404, 'Topilmadi');
    delete s.password_hash;
    return { student: s, history: await students.history(s) };
  },
  'POST student_update': async ({ req, body }) => {
    auth.requireAdmin(req);
    const s = await db.one('SELECT * FROM students WHERE id = $1::uuid', [uid(body.id)]);
    if (!s) throw new HttpError(404, 'Topilmadi');
    const clean = (v, n) => String(v ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
    const name = body.name != null ? clean(body.name, 120) : s.full_name;
    const group = body.group != null ? clean(body.group, 40) : s.group_name;
    const sid = body.student_id != null ? clean(body.student_id, 40) : s.student_id;
    const status = ['active', 'pending', 'disabled'].includes(body.status) ? body.status : s.status;
    if (!name || !group || !sid) throw new HttpError(400, 'Ism, guruh va ID bo\'sh bo\'lmasin');
    if (status === 'active' && (await students.sidTaken(sid, s.id))) throw new HttpError(409, 'Bu talaba ID boshqa faol hisobda bor');
    const row = await db.one('UPDATE students SET full_name = $2, group_name = $3, student_id = $4, status = $5 WHERE id = $1 RETURNING *', [s.id, name, group, sid, status]);
    if (status !== 'active') await db.query('DELETE FROM student_sessions WHERE student = $1', [s.id]);
    if (status === 'active') await students.linkAttempts(row);
    delete row.password_hash;
    return { student: row };
  },
  'POST students_import': async ({ req, body }) => {
    auth.requireAdmin(req);
    return students.importStudents(body.rows, body.password);
  },
  'POST student_password': async ({ req, body }) => {
    auth.requireAdmin(req);
    return students.adminResetPassword(uid(body.id), body.password);
  },
  'POST students_switch': async ({ req, body }) => {
    auth.requireAdmin(req);
    return students.setAccountsSwitch(!!body.on);
  },
  'POST student_resend': async ({ req, body }) => {
    auth.requireAdmin(req);
    const s = await db.one('SELECT * FROM students WHERE id = $1::uuid', [uid(body.id)]);
    if (!s) throw new HttpError(404, 'Topilmadi');
    if (s.status === 'pending') await students.sendVerify(req, s);
    else if (s.status === 'active') await students.sendReset(req, s);
    else throw new HttpError(409, 'Hisob bloklangan');
    return { ok: true, sent: s.status === 'pending' ? 'verify' : 'reset' };
  },
  'POST student_delete': async ({ req, body }) => {
    // removes the account with its progress; exam attempts stay (only unlinked)
    auth.requireAdmin(req);
    await db.query('UPDATE attempts SET account_id = NULL WHERE account_id = $1::uuid', [uid(body.id)]);
    const row = await db.one('DELETE FROM students WHERE id = $1::uuid RETURNING id', [body.id]);
    return { deleted: !!row };
  },
}, { noDb: ['POST login', 'POST logout', 'GET me'] });
