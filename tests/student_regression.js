// Student accounts end to end: registration (@tiumail.uz only), confirmation link, login,
// lockout, password reset, server-side progress, exam bound to the account, linking older
// attempts by student ID, teacher actions. Starts tools/dev_server.js with the "console"
// mail provider and reads the links from its log.
// Needs a DISPOSABLE local PostgreSQL database: every table in it is dropped.
//   LMS_TEST_DB_URL=postgres://postgres@localhost:5433/lms_test node tests/student_regression.js
'use strict';
const { spawn } = require('child_process');
const path = require('path');

const url = process.env.LMS_TEST_DB_URL;
if (!url) { console.log('student_regression: LMS_TEST_DB_URL not set, skipped'); process.exit(0); }
if (!/@(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) { console.error('student_regression: refuses a non-local database (it drops every table)'); process.exit(1); }
process.env.DATABASE_URL = url;
process.env.DB_DRIVER = 'pg';

const ROOT = path.resolve(__dirname, '..');
const db = require('../api/_lib/db.js');
const PORT = 3000 + Math.floor(Math.random() * 2000) + 1000;
const BASE = `http://localhost:${PORT}`;
const ADMIN_PASSWORD = 'regression-admin-pw';

let failed = 0;
const ok = (c, m) => { if (c) console.log('ok  ', m); else { failed++; console.error('FAIL', m); } };

function client() {
  let cookie = '';
  return async function call(action, body, opts = {}) {
    const ep = opts.ep || 'student';
    const headers = Object.assign({}, cookie ? { Cookie: cookie } : {}, body ? { 'Content-Type': opts.type || 'application/json' } : {});
    const r = await fetch(`${BASE}/api/${ep}?action=${action}`, { method: body ? 'POST' : 'GET', headers, body: body ? (typeof body === 'string' ? body : JSON.stringify(body)) : undefined });
    const sc = r.headers.get('set-cookie');
    if (sc) { const v = sc.split(';')[0]; cookie = /=$/.test(v) ? '' : v; }
    return { status: r.status, j: await r.json().catch(() => ({})), cookie: () => cookie, setCookie: (c) => { cookie = c; } };
  };
}
let log = '';
const lastLink = (to, kind) => {
  const parts = log.split('[mail:console] to=').filter((x) => x.startsWith(to + ' '));
  for (let i = parts.length - 1; i >= 0; i--) { const m = parts[i].match(new RegExp(`#/${kind}/([A-Za-z0-9_-]+)`)); if (m) return m[1]; }
  return null;
};
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

let COMMON;
(async () => {
  await db.query('DROP SCHEMA public CASCADE');
  await db.query('CREATE SCHEMA public');
  await require('../api/_lib/schema.js').migrate();
  // synthetic test (no real keys)
  await require('../api/_lib/importer.js').importOne({ module: 'M99', items: [{ id: 'M99-T-1', type: 'numeric', points: 1, prompt: 'x', key: { answer: '7' } }], settings: { attempts: 2, time_limit_min: 30, pass_percent: 50, proctoring: { shuffle_questions: false } } }, 'logic');
  await db.query(`INSERT INTO exam_settings (module_id, is_open) VALUES ('M99', true) ON CONFLICT (module_id) DO UPDATE SET is_open = true`);
  // an attempt made before accounts existed (student ID S-200)
  await db.query(`INSERT INTO attempts (module_id, student_key, student_name, student_group, student_id, attempt_no, token_hash, seed, item_order, finished_at, score, total, percent, passed)
                  VALUES ('M99', 'id:s-200', 'Eski Talaba', 'G-1', 'S-200', 1, 'x', 1, '["M99-T-1"]', now(), 1, 1, 100, true)`);

  const srv = spawn(process.execPath, ['tools/dev_server.js', String(PORT)], {
    cwd: ROOT, stdio: ['ignore', 'pipe', 'pipe'],
    env: Object.assign({}, process.env, { EMAIL_PROVIDER: 'console', LMS_ENV: 'staging', ADMIN_PASSWORD, SESSION_SECRET: 'r'.repeat(40), APP_URL: BASE }),
  });
  srv.stdout.on('data', (d) => { log += d; });
  srv.stderr.on('data', (d) => process.stderr.write(d));
  for (let i = 0; i < 50; i++) { try { await fetch(BASE + '/api/public?action=config'); break; } catch (e) { await sleep(100); } }

  try {
    const A = client();
    const cfg = await (await fetch(BASE + '/api/public?action=config')).json();
    ok(cfg.accounts === true && cfg.login_required === true && cfg.email_domain === 'tiumail.uz', 'config: accounts on, login required');
    ok((await A('me')).j.student === null, 'me: not logged in');

    const reg = { email: 'Ali.Valiyev@tiumail.uz', password: 'parol1234', name: 'Valiyev Ali', group: 'KI-24-01', student_id: 'S-100' };
    ok((await A('register', Object.assign({}, reg, { email: 'ali@gmail.com' }))).status === 400, 'gmail address refused');
    ok((await A('register', Object.assign({}, reg, { email: 'ali@tiumail.uz.evil.com' }))).status === 400, 'look-alike domain refused');
    ok((await A('register', Object.assign({}, reg, { password: 'short1' }))).status === 400, 'short password refused');
    ok((await A('register', Object.assign({}, reg, { password: 'onlyletters' }))).status === 400, 'password without digit refused');
    ok((await A('register', reg, { type: 'text/plain' })).status === 415, 'non-JSON POST refused (CSRF guard)');
    const r1 = await A('register', reg);
    ok(r1.status === 200 && r1.j.sent, 'register sends a confirmation mail');
    await sleep(300);
    const vtok = lastLink('ali.valiyev@tiumail.uz', 'verify');
    ok(!!vtok, 'confirmation mail has a #/verify link');
    const pend = await A('login', { email: reg.email, password: reg.password });
    ok(pend.status === 403 && pend.j.code === 'pending', 'login before confirmation: pending');
    ok((await A('verify', { token: 'nonsense' })).status === 400, 'bad token refused');
    const v = await A('verify', { token: vtok });
    ok(v.status === 200 && v.j.student && v.j.student.status === 'active', 'confirmation activates the account');
    const me = await A('me');
    ok(me.j.student && me.j.student.email === 'ali.valiyev@tiumail.uz', 'confirmation logs the student in');
    ok((await A('verify', { token: vtok })).j.already, 'second click: already active');
    ok((await A('register', reg)).status === 409, 'register again: already active');

    // another account with the same student ID cannot become active
    const B = client();
    const regB = { email: 'boshqa@tiumail.uz', password: 'parol5678', name: 'Boshqa', group: 'KI-24-02', student_id: 's-100' };
    ok((await B('register', regB)).status === 409, 'same student ID as an active account refused');

    // progress
    const p1 = await A('progress', { events: [{ key: 'M01-EX-01', ok: false }, { key: 'M01-EX-01', ok: true }, { key: 'visit:M01-ML-01' }, { key: 'bad key' }] });
    ok(p1.status === 200 && p1.j.saved === 2, 'progress events saved (bad key ignored)');
    await A('progress', { merge: [{ key: 'M01-EX-02', attempts: 3, correct: true, first: false }, { key: 'M01-EX-01', attempts: 1, correct: false, first: true }, { key: 'visit:M01-ML-02' }] });
    const prog = (await A('me')).j.progress;
    ok(prog['M01-EX-01'].attempts === 2 && prog['M01-EX-01'].correct && prog['M01-EX-01'].first === false, 'events: attempts 2, correct, first try wrong (merge does not overwrite)');
    ok(prog['M01-EX-02'].attempts === 3 && prog['visit:M01-ML-01'] === true && prog['visit:M01-ML-02'] === true, 'guest progress merged');
    const guestP = client();
    ok((await guestP('progress', { events: [{ key: 'M01-EX-01', ok: true }] })).status === 401, 'progress needs login');

    // exam bound to the account
    const G = client();
    const anon = await G('start', { module: 'M99', student: { name: 'X', group: 'Y', id: 'Z' } }, { ep: 'exam' });
    ok(anon.status === 401 && anon.j.code === 'login', 'exam start without login refused');
    const st = await A('start', { module: 'M99', student: { name: 'Fake', group: 'Fake', id: 'FAKE' } }, { ep: 'exam' });
    ok(st.status === 200 && st.j.student.name === 'Valiyev Ali' && st.j.student.id === 'S-100', 'exam identity comes from the account, not the form');
    await A('answer', { token: st.j.token, item: 'M99-T-1', value: '7' }, { ep: 'exam' });
    const sub = await A('submit', { token: st.j.token, reason: 'submit' }, { ep: 'exam' });
    ok(sub.j.finished && sub.j.percent === 100, 'exam graded');
    const hist = await A('history');
    ok(hist.j.attempts.length === 1 && hist.j.attempts[0].percent === 100, 'history shows the attempt');
    ok(hist.j.modules.some((m) => m.module_id === 'M01' && m.exercises_solved === 2 && m.lessons_opened === 2), 'history: module summary');

    // older attempt linked by student ID on confirmation; limit counts it
    const C = client();
    await C('register', { email: 'eski@tiumail.uz', password: 'parol0000', name: 'Eski Talaba', group: 'G-1', student_id: 'S-200' });
    await sleep(300);
    await C('verify', { token: lastLink('eski@tiumail.uz', 'verify') });
    const hc = await C('history');
    ok(hc.j.attempts.length === 1 && hc.j.attempts[0].percent === 100, 'pre-account attempt (same student ID) linked');
    const st2 = await C('start', { module: 'M99' }, { ep: 'exam' });
    ok(st2.status === 200 && st2.j.attempt === 2, 'next attempt numbered after the old one');
    await C('submit', { token: st2.j.token, reason: 'submit' }, { ep: 'exam' });
    ok((await C('start', { module: 'M99' }, { ep: 'exam' })).status === 403, 'attempt limit counts the old attempt');

    // lockout
    const L = client();
    for (let i = 0; i < 5; i++) await L('login', { email: reg.email, password: 'wrong-pass1' });
    const locked = await L('login', { email: reg.email, password: reg.password });
    ok(locked.status === 429, 'locked after 5 wrong passwords');
    ok((await L('login', { email: 'nobody@tiumail.uz', password: 'x' })).status === 401, 'unknown e-mail: same 401');

    // password reset: unlocks, logs out other devices
    const oldCookie = (await A('me')).cookie();
    await L('forgot', { email: reg.email });
    await sleep(300);
    const rtok = lastLink('ali.valiyev@tiumail.uz', 'reset');
    ok(!!rtok, 'reset mail sent');
    ok((await L('reset', { token: rtok, password: 'short' })).status === 400, 'weak new password refused');
    const rs = await L('reset', { token: rtok, password: 'yangiParol99' });
    ok(rs.status === 200 && (await L('me')).j.student, 'reset logs in');
    ok((await L('reset', { token: rtok, password: 'yangiParol98' })).status === 400, 'reset link works once');
    const A2 = client(); (await A2('me')).setCookie(oldCookie);
    ok((await A2('me')).j.student === null, 'old sessions ended by the reset');
    const L2 = client();
    ok((await L2('login', { email: reg.email, password: 'yangiParol99' })).status === 200, 'login with the new password');
    await L2('logout', {});
    ok((await L2('me')).j.student === null, 'logout');

    // teacher
    const T = client();
    await T('login', { password: ADMIN_PASSWORD }, { ep: 'admin' });
    const list = await T('students', null, { ep: 'admin' });
    ok(list.j.students.length === 2, `admin sees 2 accounts (${list.j.students.length})`);
    const ali = list.j.students.find((s) => s.email === 'ali.valiyev@tiumail.uz');
    ok(ali.solved === 2 && ali.attempts === 1, 'admin list: progress and attempts');
    await T('student_update', { id: ali.id, status: 'disabled' }, { ep: 'admin' });
    ok((await L('me')).j.student === null, 'disabled account is logged out');
    ok((await L2('login', { email: reg.email, password: 'yangiParol99' })).status === 403, 'disabled account cannot log in');
    const pendB = list.j.students.find((s) => s.email === 'boshqa@tiumail.uz');
    ok(!pendB, 'refused registration left no account');
    const D = client();
    await D('register', { email: 'qolda@tiumail.uz', password: 'parol4321', name: 'Qolda Faol', group: 'G-9', student_id: 'S-900' });
    const q = (await T('students', null, { ep: 'admin' })).j.students.find((s) => s.email === 'qolda@tiumail.uz');
    ok(q && q.status === 'pending', 'pending account listed');
    await T('student_update', { id: q.id, status: 'active' }, { ep: 'admin' });
    ok((await D('login', { email: 'qolda@tiumail.uz', password: 'parol4321' })).status === 200, 'teacher activation without e-mail works');
    ok((await T('student', null, { ep: 'admin' })).status === 400, 'bad id refused');

    // ---- list import with a common first password (changed at the first login)
    COMMON = 'Tiu-2026-start';
    const imp = await T('students_import', { password: COMMON, rows: [
      { email: 'Imp.One@tiumail.uz', name: 'Birinchi Import', group: 'KI-25-01', student_id: 'I-1' },
      { email: 'imp.two@tiumail.uz', name: 'Ikkinchi Import', group: 'KI-25-01', student_id: 'I-2' },
      { email: 'x@gmail.com', name: 'Gmail', group: 'G', student_id: 'I-3' },
      { email: 'imp.three@tiumail.uz', name: 'Uchinchi', group: 'G', student_id: 'S-200' },
      { email: 'imp.four@tiumail.uz', name: 'To\'rtinchi', group: 'G', student_id: 'i-1' },
    ] }, { ep: 'admin' });
    ok(imp.j.created === 2 && imp.j.errors.length === 3, `import: 2 created, 3 errors (${JSON.stringify(imp.j)})`);
    ok((await T('students_import', { password: 'short', rows: [{ email: 'a@tiumail.uz', name: 'a', group: 'b', student_id: 'c' }] }, { ep: 'admin' })).status === 400, 'short common password refused');
    const I = client();
    const li = await I('login', { email: 'imp.one@tiumail.uz', password: COMMON });
    ok(li.status === 200 && li.j.student.must_change_password === true, 'imported account logs in with the common password, must change it');
    ok((await I('progress', { events: [{ key: 'M01-EX-01', ok: true }] })).j.code === 'change_password', 'progress blocked until the password is changed');
    const ex1 = await I('start', { module: 'M99' }, { ep: 'exam' });
    ok(ex1.status === 403 && ex1.j.code === 'change_password', 'exam blocked until the password is changed');
    ok((await I('change_password', { current: 'wrong', password: 'Yangi12345' })).status === 400, 'change: wrong current password refused');
    ok((await I('change_password', { current: COMMON, password: COMMON })).status === 400, 'change: same password refused');
    const ch = await I('change_password', { current: COMMON, password: 'Yangi12345' });
    ok(ch.status === 200 && (await I('me')).j.student.must_change_password === false, 'password changed, flag cleared');
    const ex2 = await I('start', { module: 'M99', student: { name: 'Boshqa', group: 'X', id: 'X' } }, { ep: 'exam' });
    ok(ex2.status === 200 && ex2.j.student.name === 'Birinchi Import' && ex2.j.student.id === 'I-1', 'exam: identity from the imported account, nothing asked');
    await T('students_import', { password: 'Boshqa-parol-1', rows: [{ email: 'imp.one@tiumail.uz', name: 'Birinchi Import', group: 'KI-25-02', student_id: 'I-1' }] }, { ep: 'admin' });
    const I2 = client();
    ok((await I2('login', { email: 'imp.one@tiumail.uz', password: 'Yangi12345' })).status === 200, 're-import keeps the student\'s own password');
    ok((await I2('me')).j.student.group === 'KI-25-02', 're-import updates the group');
    const imported = (await T('students', null, { ep: 'admin' })).j.students.find((x) => x.email === 'imp.one@tiumail.uz');
    await T('student_password', { id: imported.id, password: 'Qayta-2026' }, { ep: 'admin' });
    ok((await I2('me')).j.student === null, 'teacher reset ends the student\'s sessions');
    const li2 = await I2('login', { email: 'imp.one@tiumail.uz', password: 'Qayta-2026' });
    ok(li2.status === 200 && li2.j.student.must_change_password, 'after teacher reset: must change again');

    // ---- the same database without any e-mail provider: imported accounts still work
    srv.kill();
    await sleep(300);
    const srv2 = spawn(process.execPath, ['tools/dev_server.js', String(PORT)], {
      cwd: ROOT, stdio: ['ignore', 'ignore', 'pipe'],
      env: Object.assign({}, process.env, { EMAIL_PROVIDER: '', LMS_ENV: 'production', ADMIN_PASSWORD, SESSION_SECRET: 'r'.repeat(40) }),
    });
    try {
      for (let i = 0; i < 50; i++) { try { await fetch(BASE + '/api/public?action=config'); break; } catch (e) { await sleep(100); } }
      const c2 = await (await fetch(BASE + '/api/public?action=config')).json();
      ok(c2.accounts === true && c2.self_signup === false, 'no e-mail: accounts on (list imported), self sign-up off');
      const N = client();
      ok((await N('register', { email: 'yangi@tiumail.uz', password: 'parol1234', name: 'Yangi Talaba', group: 'G', student_id: 'N-1' })).status === 503, 'no e-mail: self registration refused');
      ok((await N('login', { email: 'imp.two@tiumail.uz', password: COMMON })).status === 200, 'no e-mail: imported student logs in');
    } finally { srv2.kill(); }
  } catch (e) { failed++; console.error(e); } finally {
    srv.kill();
    // leave an empty database: the accounts switched on here must not leak into the next test file
    await db.query('DROP SCHEMA public CASCADE').then(() => db.query('CREATE SCHEMA public')).catch((e) => console.error(e.message));
    await db.end();
  }
  if (failed) { console.error(`student_regression: ${failed} failed`); process.exit(1); }
  console.log('student_regression passed');
})();
