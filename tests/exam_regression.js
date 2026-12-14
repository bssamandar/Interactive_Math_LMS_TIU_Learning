// Regression tests for the server-side exam storage (Codex technical review TECH-02/03/04/07/11/13).
// Needs a DISPOSABLE local PostgreSQL database: every table in it is dropped.
//   LMS_TEST_DB_URL=postgres://postgres:pg@localhost/lms_test node tests/exam_regression.js
// Skipped without LMS_TEST_DB_URL. Uses synthetic test items only (no real keys).
'use strict';
const { spawn } = require('child_process');
const path = require('path');

const url = process.env.LMS_TEST_DB_URL;
if (!url) { console.log('exam_regression: LMS_TEST_DB_URL not set, skipped'); process.exit(0); }
if (!/@(localhost|127\.0\.0\.1)(:\d+)?\//.test(url)) { console.error('exam_regression: refuses a non-local database (it drops every table)'); process.exit(1); }
process.env.DATABASE_URL = url;
process.env.DB_DRIVER = 'pg';

const ROOT = path.resolve(__dirname, '..');
const db = require('../api/_lib/db.js');
const schema = require('../api/_lib/schema.js');
const MIGRATIONS = require('../api/_lib/migrations.js');
const exam = require('../api/_lib/exam.js');
const { importOne } = require('../api/_lib/importer.js');

let failed = 0;
const ok = (c, m) => { if (c) console.log('ok  ', m); else { failed++; console.error('FAIL', m); } };
const rejects = async (p, status, m) => { try { await p; ok(false, m + ' (no error)'); } catch (e) { ok(e.status === status, `${m} (${e.status} ${e.message})`); } };

const MOD = 'M99';
const item = (n, answer) => ({ id: `${MOD}-T-${n}`, type: 'numeric', points: 1, prompt: `synthetic ${n}`, key: { answer: String(answer) } });
const assessment = (items, extra = {}) => ({ module: MOD, items, settings: Object.assign({ attempts: 3, time_limit_min: 30, pass_percent: 50, proctoring: { shuffle_questions: false } }, extra) });
const student = (id) => ({ name: 'Sinov Talaba', group: 'TEST-1', id });
const meta = { ip: '127.0.0.1', ua: 'regression' };

async function resetDb() {
  await db.query('DROP SCHEMA public CASCADE');
  await db.query('CREATE SCHEMA public');
}

function migrateInChild() {
  return new Promise((resolve) => {
    const p = spawn(process.execPath, ['-e', "require('./api/_lib/schema.js').migrate().then(()=>process.exit(0),(e)=>{console.error(e.code||'',e.message);process.exit(1)})"],
      { cwd: ROOT, env: process.env, stdio: ['ignore', 'ignore', 'pipe'] });
    let err = ''; p.stderr.on('data', (d) => { err += d; });
    p.on('exit', (code) => resolve({ code, err: err.trim() }));
  });
}

(async () => {
  // ---------------------------------------------------------------- TECH-07 parallel migrate
  await resetDb();
  const runs = await Promise.all([1, 2, 3, 4].map(migrateInChild));
  ok(runs.every((r) => r.code === 0), `4 parallel migrate() on an empty database all succeed ${JSON.stringify(runs.filter((r) => r.code))}`);
  const applied = (await db.query('SELECT version FROM schema_migrations ORDER BY version')).map((r) => r.version);
  ok(applied.length === MIGRATIONS.length, `every migration recorded once (${applied.join(', ')})`);

  // ---------------------------------------------------------------- upgrade from 001 with a running attempt
  await resetDb();
  await db.tx([{ text: 'CREATE TABLE schema_migrations (version text PRIMARY KEY, applied_at timestamptz NOT NULL DEFAULT now())' },
    ...schema.statements(MIGRATIONS[0].sql).map((text) => ({ text })), { text: "INSERT INTO schema_migrations VALUES ('001_init.sql')" }]);
  await db.query(`INSERT INTO assessments (module_id, dialect, settings, items, source_sha256) VALUES ($1, 'logic', $2, $3, 'old')`,
    [MOD, JSON.stringify(assessment([]).settings), JSON.stringify([item(1, 7)])]);
  await db.query(`INSERT INTO exam_settings (module_id, is_open) VALUES ($1, true)`, [MOD]);
  await db.query(`INSERT INTO attempts (module_id, student_key, student_name, student_group, student_id, attempt_no, token_hash, seed, item_order, answers, deadline_at)
    VALUES ($1, 'id:legacy', 'Eski', 'G', 'legacy', 1, 'x', 1, $2, $3, now() + interval '20 minutes')`, [MOD, JSON.stringify([`${MOD}-T-1`]), JSON.stringify({ [`${MOD}-T-1`]: { value: '7', t: 5 } })]);
  await schema.migrate();
  const legacy = await db.one("SELECT a.version_id, s.version_id AS current FROM attempts a, assessments s WHERE a.student_id = 'legacy' AND s.module_id = $1", [MOD]);
  ok(legacy.version_id && legacy.version_id === legacy.current, 'migration 002 binds a running attempt to the current test version');
  await schema.migrate();
  ok((await db.query('SELECT * FROM assessment_versions')).length === 1, 'migration 002 re-run adds no duplicate versions');

  // ---------------------------------------------------------------- TECH-03 re-import during an attempt
  await importOne(assessment([item(1, 7)]), 'logic');
  await db.query('UPDATE exam_settings SET is_open = true WHERE module_id = $1', [MOD]);
  const p1 = await exam.start({ module: MOD, student: student('S1') }, meta);
  ok(p1.items.length === 1, 'student gets 1 question');
  const bad = await exam.answer({ token: p1.token, item: `${MOD}-T-1`, value: '0x7' });
  ok(bad.saved === false && bad.format && /o'nlik/.test(bad.msg), 'unreadable number is not stored and the student is told why');
  ok((await exam.answer({ token: p1.token, item: `${MOD}-T-1`, value: '7.' })).saved, '"7." is accepted as a number');
  ok((await exam.answer({ token: p1.token, item: `${MOD}-T-1`, value: '7' })).saved, 'answer saved');
  const imp = await importOne(assessment([item(1, 7), item(2, 9)]), 'logic');
  ok(imp.running_attempts >= 1, `re-import reports running attempts (${imp.running_attempts})`);
  const st1 = await exam.state(p1.token);
  ok(st1.items.length === 1, 'running attempt still shows its own 1 question after re-import');
  ok(st1.answers && st1.answers[`${MOD}-T-1`] === '7', 'state returns the saved answer value (TECH-09)');
  const r1 = await exam.submit({ token: p1.token, reason: 'submit' });
  ok(r1.score === 1 && r1.total === 1, `graded against its own version: ${r1.score}/${r1.total}`);
  const p1b = await exam.start({ module: MOD, student: student('S1b') }, meta);
  ok(p1b.items.length === 2, 'a new attempt gets the new version (2 questions)');
  await db.query("UPDATE attempts SET token_hash = encode(sha256('legacytoken'::bytea), 'hex') WHERE student_id = 'legacy'");
  const lg = await exam.state('legacytoken');
  ok(lg.items && lg.items.length === 1, 'the attempt started before the upgrade keeps its old 1-question version');

  // ---------------------------------------------------------------- TECH-02 save racing finalize
  const p2 = await exam.start({ module: MOD, student: student('S2') }, meta);
  await exam.answer({ token: p2.token, item: `${MOD}-T-1`, value: '7' });
  const stale = await db.one('SELECT * FROM attempts WHERE id = $1', [p2.attempt_id]);
  // a save lands after finalize read the row and before it closes it
  const realOne = db.one;
  let injected = false;
  db.one = async (text, params) => {
    if (!injected && /^\s*UPDATE attempts SET finished_at/.test(text)) {
      injected = true;
      await realOne("UPDATE attempts SET answers = jsonb_set(answers, ARRAY[$2::text], $3::jsonb) WHERE id = $1", [p2.attempt_id, `${MOD}-T-2`, JSON.stringify({ value: '9', t: 1 })]);
    }
    return realOne(text, params);
  };
  let fin;
  try { fin = await exam.finalize(await exam.loadExam(MOD, stale.version_id), stale, 'teacher', null); } finally { db.one = realOne; }
  ok(injected && Number(fin.score) === 2 && fin.graded[`${MOD}-T-2`].answered, `answer saved during finalize is graded (${fin.score}/${fin.total})`);
  await rejects(exam.answer({ token: p2.token, item: `${MOD}-T-1`, value: '7' }), 409, 'answer after finish is refused');

  // concurrent saves and submit: whatever the server confirmed as saved is in the grade
  for (let round = 0; round < 15; round++) {
    const p = await exam.start({ module: MOD, student: student('R' + round) }, meta);
    const saves = [exam.answer({ token: p.token, item: `${MOD}-T-1`, value: '7' }), exam.answer({ token: p.token, item: `${MOD}-T-2`, value: '9' })].map((x) => x.then((r) => r.saved, () => false));
    const sub = exam.submit({ token: p.token, reason: 'submit' });
    const [a, b] = await Promise.all(saves); const res = await sub;
    const row = await db.one('SELECT graded, answers FROM attempts WHERE id = $1', [p.attempt_id]);
    const confirmed = [a && `${MOD}-T-1`, b && `${MOD}-T-2`].filter(Boolean);
    if (!confirmed.every((id) => row.graded[id].answered) || Object.keys(row.answers).some((id) => !row.graded[id].answered)) { ok(false, `round ${round}: saved ${confirmed} graded ${JSON.stringify(row.graded)} score ${res.score}`); break; }
    if (round === 14) ok(true, '15 rounds of concurrent save + submit: every stored answer is graded');
  }

  // ---------------------------------------------------------------- TECH-04 numbering after delete
  const sk = student('S4');
  for (let i = 0; i < 2; i++) { const p = await exam.start({ module: MOD, student: sk }, meta); await exam.submit({ token: p.token, reason: 'submit' }); }
  await db.query("DELETE FROM attempts WHERE student_id = 'S4' AND attempt_no = 1");
  let p4;
  try { p4 = await exam.start({ module: MOD, student: sk }, meta); } catch (e) { p4 = { error: e.code || e.message }; }
  ok(p4.attempt === 3, `after deleting attempt 1 the next start gets number 3 (${p4.attempt || p4.error})`);
  await exam.submit({ token: p4.token, reason: 'submit' });
  const p4b = await exam.start({ module: MOD, student: sk }, meta);
  ok(p4b.attempt === 4, 'the deleted attempt was given back: one more start (number 4)');
  await exam.submit({ token: p4b.token, reason: 'submit' });
  await rejects(exam.start({ module: MOD, student: sk }, meta), 403, 'then the limit applies (3 existing of 3)');

  // simultaneous starts of one student: one attempt, everybody resumes it
  const many = await Promise.all([1, 2, 3, 4, 5].map(() => exam.start({ module: MOD, student: student('S5') }, meta).catch((e) => ({ error: e.code || e.message }))));
  const ids = new Set(many.map((m) => m.attempt_id));
  ok(many.every((m) => m.attempt_id) && ids.size === 1, `5 simultaneous starts -> 1 attempt (${JSON.stringify(many.map((m) => m.attempt_id || m.error))})`);

  // ---------------------------------------------------------------- TECH-11 expired attempts are closed
  const p6 = await exam.start({ module: MOD, student: student('S6') }, meta);
  await db.query("UPDATE attempts SET deadline_at = now() - interval '5 minutes' WHERE id = $1", [p6.attempt_id]);
  const swept = await exam.sweepExpired(MOD);
  const r6 = await db.one('SELECT finish_reason FROM attempts WHERE id = $1', [p6.attempt_id]);
  ok(swept >= 1 && r6.finish_reason === 'timeout', 'sweep closes an expired attempt as timeout');

  // ---------------------------------------------------------------- TECH-13 shrink keeps hashes
  const big = { chain: { v: 2 }, events: [{ i: 0, type: 'reference_photo', snapshot: 'data:image/jpeg;base64,' + 'A'.repeat(5000), snap_h: 'h' }] };
  const small = exam.shrinkReport(big, 100);
  ok(!small.events[0].snapshot && small.events[0].snap_h === 'h' && small.events[0].snapshot_len === big.events[0].snapshot.length && small.snapshots_dropped, 'server drops pictures but keeps snap_h and snapshot_len');

  // late report after a timeout is still stored
  await exam.submit({ token: p6.token, reason: 'submit', report: { schema: 'tiu-proctor-report/1', risk: { level: 'past' }, events: [] } });
  ok((await db.one('SELECT proctor_report FROM attempts WHERE id = $1', [p6.attempt_id])).proctor_report, 'report sent after a timeout is kept');

  await db.end();
  if (failed) { console.error(`exam_regression: ${failed} failed`); process.exit(1); }
  console.log('exam_regression passed');
})().catch(async (e) => { console.error(e); await db.end(); process.exit(1); });
