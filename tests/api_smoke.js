// End-to-end API check against a running server (tools/dev_server.js or a Vercel preview).
// Needs a database with imported tests. Skipped without LMS_TEST_URL.
//   LMS_TEST_URL=http://localhost:3000 ADMIN_PASSWORD=... LMS_TEST_KEYS=restricted/build node tests/api_smoke.js M01
const fs = require('fs');
const base = process.env.LMS_TEST_URL;
if (!base) { console.log('api_smoke: LMS_TEST_URL not set, skipped'); process.exit(0); }
const mod = process.argv[2] || 'M01';
let cookie = '';
async function call(path, body) {
  const r = await fetch(base + path, { method: body ? 'POST' : 'GET', headers: Object.assign({ 'Content-Type': 'application/json' }, cookie ? { Cookie: cookie } : {}), body: body ? JSON.stringify(body) : undefined });
  const sc = r.headers.get('set-cookie'); if (sc) cookie = sc.split(';')[0];
  const j = await r.json();
  return { status: r.status, j };
}
const assert = (c, m) => { if (!c) { console.error('FAIL', m); process.exit(1); } console.log('ok  ', m); };

(async () => {
  assert((await call('/api/public?action=config')).j.api, 'config');
  const bad = await fetch(base + '/api/exam?action=answer', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: '{bad' });
  assert(bad.status === 400, 'malformed JSON answered with 400');
  assert((await call('/api/admin?action=exams')).status === 401, 'admin needs login');
  assert((await call('/api/admin?action=login', { password: 'wrong-password' })).status === 401, 'wrong password refused');
  assert((await call('/api/admin?action=login', { password: process.env.ADMIN_PASSWORD })).status === 200, 'login');
  await call('/api/admin?action=exam_settings', { module: mod, is_open: false });
  const sid = 'T' + Date.now();
  const student = { name: 'Sinov Talaba', group: 'TEST-1', id: sid };
  assert((await call('/api/exam?action=start', { module: mod, student })).status === 403, 'closed exam refused');
  await call('/api/admin?action=exam_settings', { module: mod, is_open: true, access_code: 'KOD123' });
  assert((await call('/api/exam?action=start', { module: mod, student, access_code: 'bad' })).status === 403, 'wrong access code refused');
  const st = await call('/api/exam?action=start', { module: mod, student, access_code: 'KOD123' });
  assert(st.status === 200 && st.j.items.length > 0, `start: ${st.j.items && st.j.items.length} items`);
  const paperText = JSON.stringify(st.j.items);
  assert(!/"(answer|answers|correct|why|source|column|structure|fingerprint)"/.test(paperText), 'paper has no keys');
  const again = await call('/api/exam?action=start', { module: mod, student, access_code: 'KOD123' });
  assert(again.j.resumed && again.j.attempt_id === st.j.attempt_id, 'second start resumes the same attempt');
  const token = again.j.token;
  assert((await call('/api/exam?action=answer', { token: st.j.token, item: st.j.items[0].id, value: '1' })).status === 401, 'old token revoked');
  // answer with the real keys (from the restricted build, never from the API)
  const keysDir = process.env.LMS_TEST_KEYS;
  const keyed = keysDir ? JSON.parse(fs.readFileSync(`${keysDir}/${mod}/assessment.json`, 'utf8')).items : null;
  let n = 0;
  if (keyed) {
    const { correctValue } = require('../api/_lib/keyvalue.js');
    for (const it of keyed) { const r = await call('/api/exam?action=answer', { token, item: it.id, value: correctValue(it) }); if (r.j.saved) n++; }
    assert(n === keyed.length, `all ${n} correct answers saved`);
  }
  const sub = await call('/api/exam?action=submit', { token, reason: 'submit', report: { schema: 'tiu-proctor-report/1', risk: { level: 'past', score: 0 }, events: [] } });
  assert(sub.j.finished, `submitted: ${sub.j.score}/${sub.j.total} (${sub.j.percent}%)`);
  if (keyed) assert(sub.j.score === sub.j.total, 'server graded every correct answer as correct');
  assert((await call('/api/exam?action=answer', { token, item: st.j.items[0].id, value: '1' })).status === 409, 'no answers after submit');
  const list = await call(`/api/admin?action=attempts&module=${mod}`);
  const mine = list.j.attempts.find((a) => a.student_id === sid);
  assert(mine && mine.finished_at, 'attempt visible to teacher');
  await call('/api/admin?action=attempt_delete', { id: mine.id });
  await call('/api/admin?action=exam_settings', { module: mod, is_open: false });
  console.log('api_smoke passed');
})().catch((e) => { console.error(e); process.exit(1); });
