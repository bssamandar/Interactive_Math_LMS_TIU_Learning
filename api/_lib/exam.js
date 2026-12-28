// Thematic control on the server: the student's browser gets the items without
// keys, every answer is graded here, attempts and time are enforced here.
const crypto = require('crypto');
const db = require('./db.js');
const G = require('../../lms/js/grading.js');
const { HttpError } = require('./http.js');

const GRACE_MS = 60 * 1000; // network slack after the deadline
const sha = (s) => crypto.createHash('sha256').update(s).digest('hex');
const clean = (s, n = 120) => String(s ?? '').replace(/\s+/g, ' ').trim().slice(0, n);
const studentKey = (st) => (st.id ? 'id:' + clean(st.id, 60).toLowerCase() : 'ng:' + (clean(st.name) + '|' + clean(st.group)).toLowerCase());

// versionId: the immutable test version an attempt is bound to (TECH-03); without it
// (a new attempt, or an attempt started before versions existed) the current version.
async function loadExam(moduleId, versionId = null) {
  if (!/^M\d\d$/.test(String(moduleId))) throw new HttpError(400, 'Modul noto\'g\'ri');
  const row = await db.one(
    `SELECT a.module_id, COALESCE(v.dialect, a.dialect) AS dialect, COALESCE(v.settings, a.settings) AS settings, COALESCE(v.items, a.items) AS items,
            v.id AS version_id, e.is_open, e.access_code, e.attempts, e.time_limit_min, e.pass_percent
       FROM assessments a
       LEFT JOIN assessment_versions v ON v.module_id = a.module_id AND v.id = COALESCE($2::bigint, a.version_id)
       LEFT JOIN exam_settings e ON e.module_id = a.module_id WHERE a.module_id = $1`, [moduleId, versionId == null ? null : String(versionId)]);
  if (!row) return null;
  const s = Object.assign({}, row.settings);
  if (row.attempts != null) s.attempts = row.attempts;
  if (row.time_limit_min != null) s.time_limit_min = row.time_limit_min;
  if (row.pass_percent != null) s.pass_percent = row.pass_percent;
  return { id: row.module_id, versionId: row.version_id == null ? null : String(row.version_id), dialect: row.dialect, settings: s, items: row.items, isOpen: !!row.is_open, accessCode: row.access_code || null };
}

const publicSettings = (s) => {
  const out = Object.assign({}, s);
  delete out.control_codes;
  return out;
};

function shuffled(ids, seed) {
  const order = ids.slice(); let x = seed || 7;
  for (let i = order.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; }
  return order;
}

function gradeAll(exam, answers) {
  const graded = {};
  let score = 0, total = 0;
  for (const it of exam.items) {
    total += it.points || 0;
    const a = answers[it.id];
    const r = a ? G.grade(it, a.value, exam.dialect) : null;
    const ok = !!(r && r.ok && !r.manual);
    graded[it.id] = { ok, answered: !!a };
    if (ok) score += it.points || 0;
  }
  const percent = total ? Math.round((100 * score) / total) : 0;
  return { graded, score, total, percent };
}

// Grades the answers as they are in the database at the moment of closing (TECH-02).
// Optimistic check: the row is closed only if its answers are still exactly the ones
// that were graded; an answer saved in between makes the UPDATE miss, and the attempt
// is re-read and graded again. A save that arrives after closing is refused (409).
async function finalize(exam, att, reason, report) {
  const risk = report && report.risk ? clean(report.risk.level, 20) : null;
  for (let i = 0; i < 6; i++) {
    const cur = await db.one('SELECT * FROM attempts WHERE id = $1', [att.id]);
    if (!cur || cur.finished_at) return cur;
    const answers = cur.answers || {};
    const g = gradeAll(exam, answers);
    const passed = g.percent >= (exam.settings.pass_percent || 60);
    const row = await db.one(
      `UPDATE attempts SET finished_at = now(), finish_reason = $2, score = $3, total = $4, percent = $5, passed = $6, graded = $7,
         proctor_report = COALESCE($8, proctor_report), risk_level = COALESCE($9, risk_level)
       WHERE id = $1 AND finished_at IS NULL AND answers = $10::jsonb RETURNING *`,
      [att.id, reason, g.score, g.total, g.percent, passed, JSON.stringify(g.graded), report ? JSON.stringify(report) : null, risk, JSON.stringify(answers)]);
    if (row) return row;
  }
  throw new HttpError(409, 'Javoblar hozir saqlanmoqda. Bir necha soniyadan keyin qayta urinib ko\'ring.');
}

// open attempts whose deadline (+ grace) has passed: closed as 'timeout' (TECH-11)
async function sweepExpired(moduleId) {
  const rows = await db.query(
    `SELECT * FROM attempts WHERE finished_at IS NULL AND deadline_at IS NOT NULL AND deadline_at < now() - make_interval(secs => $2::int)
       ${moduleId ? 'AND module_id = $1' : 'AND $1::text IS NULL'} ORDER BY deadline_at LIMIT 200`, [moduleId || null, GRACE_MS / 1000]);
  const exams = {};
  for (const att of rows) {
    const k = att.module_id + '|' + (att.version_id || '');
    const exam = (exams[k] ||= await loadExam(att.module_id, att.version_id));
    if (exam) await finalize(exam, att, 'timeout', null);
  }
  return rows.length;
}

// Large proctoring reports: snapshots (data: URLs) are dropped; their hash (snap_h,
// report format 2) and length (snapshot_len, format 1) stay, so the chain still verifies (TECH-13).
function shrinkReport(report, limit) {
  if (JSON.stringify(report).length <= limit) return report;
  const events = (report.events || []).map((e) => {
    if (!e || !e.snapshot) return e;
    const o = Object.assign({}, e, { snapshot_len: e.snapshot.length });
    delete o.snapshot;
    return o;
  });
  return Object.assign({}, report, { events, snapshots_dropped: true });
}

const expired = (att) => att.deadline_at && Date.now() > new Date(att.deadline_at).getTime() + GRACE_MS;

async function byToken(token) {
  if (!token || typeof token !== 'string') throw new HttpError(401, 'Test sessiyasi topilmadi');
  const att = await db.one('SELECT * FROM attempts WHERE token_hash = $1', [sha(token)]);
  if (!att) throw new HttpError(401, 'Test sessiyasi topilmadi');
  return att;
}

function paper(exam, att, token) {
  const byId = Object.fromEntries(exam.items.map((i) => [i.id, i]));
  return {
    token, attempt_id: att.id, attempt: att.attempt_no, seed: att.seed, order: att.item_order,
    started_at: att.started_at, deadline_at: att.deadline_at, server_now: new Date().toISOString(),
    settings: publicSettings(exam.settings), dialect: exam.dialect,
    items: att.item_order.map((id) => byId[id]).filter(Boolean).map(G.publicItem),
    saved: Object.keys(att.answers || {}),
    // the student's own saved answers, so the page can show them again after a reload (TECH-09)
    answers: Object.fromEntries(Object.entries(att.answers || {}).map(([id, a]) => [id, a && a.value])),
    student: { name: att.student_name, group: att.student_group, id: att.student_id },
  };
}

const resultOf = (r) => ({ finished: true, reason: r.finish_reason, score: Number(r.score), total: Number(r.total), percent: r.percent, passed: r.passed });

module.exports = {
  async info(moduleId) {
    const exam = await loadExam(moduleId);
    if (!exam) return { available: false };
    return { available: true, open: exam.isOpen, needs_code: !!exam.accessCode, items: exam.items.length, settings: publicSettings(exam.settings) };
  },

  async start(b, meta, retry = 0) {
    const exam = await loadExam(b.module);
    if (!exam) throw new HttpError(404, 'Bu modul uchun test hali yuklanmagan');
    if (!exam.isOpen) throw new HttpError(403, 'Test hozir yopiq. O\'qituvchi ochganda qayta kiring.');
    if (exam.accessCode && clean(b.access_code, 60) !== exam.accessCode) throw new HttpError(403, 'Kirish kodi noto\'g\'ri');
    // a logged-in student: name, group and ID come from the account, not from the form
    const acct = meta.account || null;
    const st = acct ? { name: acct.full_name, group: acct.group_name, id: acct.student_id } : b.student || {};
    const student = { name: clean(st.name), group: clean(st.group, 40), id: clean(st.id, 60) || null };
    if (!student.name || !student.group || !student.id) throw new HttpError(400, 'Ism-familiya, guruh va talaba ID majburiy');
    const key = studentKey(student);
    const prev = await db.query('SELECT * FROM attempts WHERE module_id = $1 AND student_key = $2 ORDER BY attempt_no', [exam.id, key]);
    const open = prev.find((a) => !a.finished_at);
    const token = crypto.randomBytes(32).toString('base64url');
    if (open) {
      if (expired(open)) await finalize(await loadExam(open.module_id, open.version_id) || exam, open, 'timeout', null);
      else {
        // same student on another tab/device: continue the running attempt with a fresh token
        const att = await db.one('UPDATE attempts SET token_hash = $2, account_id = COALESCE(account_id, $3::uuid) WHERE id = $1 RETURNING *', [open.id, sha(token), acct ? acct.id : null]);
        return Object.assign(paper(exam, att, token), { resumed: true });
      }
    }
    const max = exam.settings.attempts || 1;
    if (prev.length >= max) throw new HttpError(403, `Urinishlar tugagan (${prev.length} / ${max})`);
    const seed = crypto.randomInt(1, 100000);
    const ids = exam.items.map((i) => i.id);
    const order = Object.assign({ shuffle_questions: true }, exam.settings.proctoring || {}).shuffle_questions ? shuffled(ids, seed) : ids;
    const mins = exam.settings.time_limit_min || 0;
    // attempt_no: next number after the highest one ever kept (a deleted attempt leaves a gap,
    // so numbers are never reused: TECH-04). The limit counts the attempts that exist.
    // A per-student advisory lock makes check-and-insert atomic: simultaneous starts of one
    // student cannot open two attempts or pass the limit; the one that finds an open attempt
    // (inserted no row) goes round again and resumes it.
    let att;
    try {
      const [, rows] = await db.tx([
        { text: 'SELECT pg_advisory_xact_lock(hashtext($1))', params: [exam.id + '|' + key] },
        { text: `INSERT INTO attempts (module_id, student_key, student_name, student_group, student_id, attempt_no, token_hash, seed, item_order, deadline_at, client_ip, user_agent, version_id, account_id)
           SELECT $1, $2, $3, $4, $5, (SELECT COALESCE(MAX(attempt_no), 0) + 1 FROM attempts WHERE module_id = $1 AND student_key = $2),
                  $6, $7, $8, CASE WHEN $9::int > 0 THEN now() + make_interval(mins => $9::int) END, $10, $11, $12::bigint, $14::uuid
            WHERE NOT EXISTS (SELECT 1 FROM attempts WHERE module_id = $1 AND student_key = $2 AND finished_at IS NULL)
              AND (SELECT count(*) FROM attempts WHERE module_id = $1 AND student_key = $2) < $13::int
           RETURNING *`,
          params: [exam.id, key, student.name, student.group, student.id, sha(token), seed, JSON.stringify(order), mins, meta.ip, clean(meta.ua, 300), exam.versionId, max, acct ? acct.id : null] },
      ]);
      att = rows[0];
    } catch (e) {
      if (e.code !== '23505' || retry >= 3) throw e;
    }
    if (!att) {
      if (retry >= 3) throw new HttpError(409, 'Test boshlanmadi, qayta urinib ko\'ring');
      return module.exports.start(b, meta, retry + 1);
    }
    return paper(exam, att, token);
  },

  async state(token) {
    const att = await byToken(token);
    if (att.finished_at) return resultOf(att);
    const exam = await loadExam(att.module_id, att.version_id);
    if (expired(att)) return resultOf(await finalize(exam, att, 'timeout', null));
    return paper(exam, att, token);
  },

  async answer(b) {
    const att = await byToken(b.token);
    if (att.finished_at) throw new HttpError(409, 'Test allaqachon topshirilgan');
    if (expired(att)) throw new HttpError(409, 'Vaqt tugagan');
    const exam = await loadExam(att.module_id, att.version_id);
    const it = exam.items.find((i) => i.id === b.item);
    if (!it || !att.item_order.includes(it.id)) throw new HttpError(400, 'Savol topilmadi');
    const value = b.value;
    if (JSON.stringify(value ?? null).length > 4000) throw new HttpError(413, 'Javob juda uzun');
    const r = G.grade(it, value, exam.dialect);
    if (!r) return { saved: false, incomplete: true };
    // unreadable format: not stored, the student is told what to fix (never whether it is right)
    if (r.format) return { saved: false, format: true, msg: r.msg };
    const upd = await db.one(`UPDATE attempts SET answers = jsonb_set(answers, ARRAY[$2::text], $3::jsonb) WHERE id = $1 AND finished_at IS NULL RETURNING id`,
      [att.id, it.id, JSON.stringify({ value, t: Math.round((Date.now() - new Date(att.started_at).getTime()) / 1000) })]);
    // closed between the check above and this write: the answer was NOT stored
    if (!upd) throw new HttpError(409, 'Test allaqachon topshirilgan');
    // only syntax messages are shown during the exam, never correctness
    return { saved: true, msg: r.msg && /^Sintaksis/.test(r.msg) ? r.msg : null };
  },

  async submit(b) {
    const att = await byToken(b.token);
    if (att.finished_at) {
      // closed meanwhile (deadline, teacher): the late report is still kept if there was none
      const late = b.report && typeof b.report === 'object' && !Array.isArray(b.report) ? shrinkReport(b.report, 3500000) : null;
      if (late && !att.proctor_report) {
        await db.query('UPDATE attempts SET proctor_report = $2, risk_level = COALESCE(risk_level, $3) WHERE id = $1 AND proctor_report IS NULL',
          [att.id, JSON.stringify(late), late.risk ? clean(late.risk.level, 20) : null]);
      }
      return resultOf(att);
    }
    const exam = await loadExam(att.module_id, att.version_id);
    let report = b.report && typeof b.report === 'object' && !Array.isArray(b.report) ? b.report : null;
    if (report) report = shrinkReport(report, 3500000);
    const reasons = ['submit', 'timeout', 'violations', 'away'];
    const reason = expired(att) ? 'timeout' : reasons.includes(b.reason) ? b.reason : 'submit';
    return resultOf(await finalize(exam, att, reason, report));
  },

  finalize, loadExam, gradeAll, sweepExpired, shrinkReport, GRACE_MS,
};
