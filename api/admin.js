// Teacher/admin API. /api/admin?action=...
const { handler, HttpError } = require('./_lib/http.js');
const auth = require('./_lib/auth.js');
const db = require('./_lib/db.js');
const exam = require('./_lib/exam.js');
const blob = require('./_lib/blob.js');

const MOD = /^M\d\d$/;
const VID = /^M\d\d-[A-Z]+-\d+$|^M\d\d-[A-Z0-9-]+$/;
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
}, { noDb: ['POST login', 'POST logout', 'GET me'] });
