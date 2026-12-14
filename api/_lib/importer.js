// Stores one restricted assessment (test items with keys) in the database.
const crypto = require('crypto');
const db = require('./db.js');
const G = require('../../lms/js/grading.js');
const { HttpError } = require('./http.js');

const DIALECTS = new Set(['logic', 'boolean', 'predicate']);

async function importOne(a, dialect) {
  if (!a || typeof a !== 'object' || !/^M\d\d$/.test(String(a.module)) || !Array.isArray(a.items) || !a.items.length) throw new HttpError(400, 'Fayl assessment.json emas (module, items kerak)');
  dialect = DIALECTS.has(dialect) ? dialect : 'logic';
  const bad = a.items.filter((it) => !it || !it.id || !it.key || !G.GRADERS[it.type]);
  if (bad.length) throw new HttpError(400, `${a.module}: kalitsiz yoki noma'lum turdagi savollar: ${bad.map((b) => b && b.id).join(', ')}`);
  // self-check: every key answer must be accepted by the grader that will mark students
  const { correctValue } = require('./keyvalue.js');
  const rejected = a.items.filter((it) => { const r = G.grade(it, correctValue(it, dialect), dialect); return !r || !r.ok; });
  if (rejected.length) throw new HttpError(400, `${a.module}: kalit javobi tekshiruvdan o'tmadi: ${rejected.map((r) => r.id).join(', ')}`);
  const raw = JSON.stringify(a);
  const sha = crypto.createHash('sha256').update(raw).digest('hex');
  // one statement: the new immutable version row and the pointer to it commit together.
  // Running attempts stay bound to the version they started with (TECH-03).
  const row = await db.one(
    `WITH v AS (
       INSERT INTO assessment_versions (module_id, dialect, settings, items, source_sha256, imported_at)
       VALUES ($1, $2, $3, $4, $6, now()) RETURNING id
     )
     INSERT INTO assessments (module_id, dialect, settings, items, control_codes, source_sha256, imported_at, version_id)
     SELECT $1, $2, $3, $4, $5, $6, now(), v.id FROM v
     ON CONFLICT (module_id) DO UPDATE SET dialect = EXCLUDED.dialect, settings = EXCLUDED.settings, items = EXCLUDED.items,
       control_codes = EXCLUDED.control_codes, source_sha256 = EXCLUDED.source_sha256, imported_at = now(), version_id = EXCLUDED.version_id
     RETURNING version_id`,
    [a.module, dialect, JSON.stringify(a.settings || {}), JSON.stringify(a.items), JSON.stringify(a.control_codes || []), sha]);
  await db.query('INSERT INTO exam_settings (module_id) VALUES ($1) ON CONFLICT DO NOTHING', [a.module]);
  const run = await db.one('SELECT count(*)::int AS n FROM attempts WHERE module_id = $1 AND finished_at IS NULL', [a.module]);
  return { module: a.module, items: a.items.length, dialect, sha256: sha, version: Number(row.version_id), running_attempts: run.n };
}

module.exports = { importOne };
