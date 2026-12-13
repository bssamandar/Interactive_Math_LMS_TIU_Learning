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

async function loadExam(moduleId) {
  if (!/^M\d\d$/.test(String(moduleId))) throw new HttpError(400, 'Modul noto\'g\'ri');
  const row = await db.one(
    `SELECT a.module_id, a.dialect, a.settings, a.items, e.is_open, e.access_code, e.attempts, e.time_limit_min, e.pass_percent
       FROM assessments a LEFT JOIN exam_settings e USING (module_id) WHERE a.module_id = $1`, [moduleId]);
  if (!row) return null;
  const s = Object.assign({}, row.settings);
  if (row.attempts != null) s.attempts = row.attempts;
  if (row.time_limit_min != null) s.time_limit_min = row.time_limit_min;
  if (row.pass_percent != null) s.pass_percent = row.pass_percent;
  return { id: row.module_id, dialect: row.dialect, settings: s, items: row.items, isOpen: !!row.is_open, accessCode: row.access_code || null };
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

async function finalize(exam, att, reason, report) {
  const g = gradeAll(exam, att.answers || {});
  const passed = g.percent >= (exam.settings.pass_percent || 60);
  const risk = report && report.risk ? clean(report.risk.level, 20) : null;
  const row = await db.one(
    `UPDATE attempts SET finished_at = now(), finish_reason = $2, score = $3, total = $4, percent = $5, passed = $6, graded = $7,
       proctor_report = COALESCE($8, proctor_report), risk_level = COALESCE($9, risk_level)
     WHERE id = $1 AND finished_at IS NULL RETURNING *`,
    [att.id, reason, g.score, g.total, g.percent, passed, JSON.stringify(g.graded), report ? JSON.stringify(report) : null, risk]);
  return row || db.one('SELECT * FROM attempts WHERE id = $1', [att.id]);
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

  async start(b, meta) {
    const exam = await loadExam(b.module);
    if (!exam) throw new HttpError(404, 'Bu modul uchun test hali yuklanmagan');
    if (!exam.isOpen) throw new HttpError(403, 'Test hozir yopiq. O\'qituvchi ochganda qayta kiring.');
    if (exam.accessCode && clean(b.access_code, 60) !== exam.accessCode) throw new HttpError(403, 'Kirish kodi noto\'g\'ri');
    const st = b.student || {};
    const student = { name: clean(st.name), group: clean(st.group, 40), id: clean(st.id, 60) || null };
    if (!student.name || !student.group || !student.id) throw new HttpError(400, 'Ism-familiya, guruh va talaba ID majburiy');
    const key = studentKey(student);
    const prev = await db.query('SELECT * FROM attempts WHERE module_id = $1 AND student_key = $2 ORDER BY attempt_no', [exam.id, key]);
    const open = prev.find((a) => !a.finished_at);
    const token = crypto.randomBytes(32).toString('base64url');
    if (open) {
      if (expired(open)) await finalize(exam, open, 'timeout', null);
      else {
        // same student on another tab/device: continue the running attempt with a fresh token
        const att = await db.one('UPDATE attempts SET token_hash = $2 WHERE id = $1 RETURNING *', [open.id, sha(token)]);
        return Object.assign(paper(exam, att, token), { resumed: true });
      }
    }
    const max = exam.settings.attempts || 1;
    if (prev.length >= max) throw new HttpError(403, `Urinishlar tugagan (${prev.length} / ${max})`);
    const seed = crypto.randomInt(1, 100000);
    const ids = exam.items.map((i) => i.id);
    const order = Object.assign({ shuffle_questions: true }, exam.settings.proctoring || {}).shuffle_questions ? shuffled(ids, seed) : ids;
    const mins = exam.settings.time_limit_min || 0;
    const att = await db.one(
      `INSERT INTO attempts (module_id, student_key, student_name, student_group, student_id, attempt_no, token_hash, seed, item_order, deadline_at, client_ip, user_agent)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, CASE WHEN $10::int > 0 THEN now() + make_interval(mins => $10::int) END, $11, $12) RETURNING *`,
      [exam.id, key, student.name, student.group, student.id, prev.length + 1, sha(token), seed, JSON.stringify(order), mins, meta.ip, clean(meta.ua, 300)]);
    return paper(exam, att, token);
  },

  async state(token) {
    const att = await byToken(token);
    if (att.finished_at) return resultOf(att);
    const exam = await loadExam(att.module_id);
    if (expired(att)) return resultOf(await finalize(exam, att, 'timeout', null));
    return paper(exam, att, token);
  },

  async answer(b) {
    const att = await byToken(b.token);
    if (att.finished_at) throw new HttpError(409, 'Test allaqachon topshirilgan');
    if (expired(att)) throw new HttpError(409, 'Vaqt tugagan');
    const exam = await loadExam(att.module_id);
    const it = exam.items.find((i) => i.id === b.item);
    if (!it || !att.item_order.includes(it.id)) throw new HttpError(400, 'Savol topilmadi');
    const value = b.value;
    if (JSON.stringify(value ?? null).length > 4000) throw new HttpError(413, 'Javob juda uzun');
    const r = G.grade(it, value, exam.dialect);
    if (!r) return { saved: false, incomplete: true };
    await db.query(`UPDATE attempts SET answers = jsonb_set(answers, ARRAY[$2::text], $3::jsonb) WHERE id = $1 AND finished_at IS NULL`,
      [att.id, it.id, JSON.stringify({ value, t: Math.round((Date.now() - new Date(att.started_at).getTime()) / 1000) })]);
    // only syntax messages are shown during the exam, never correctness
    return { saved: true, msg: r.msg && /^Sintaksis/.test(r.msg) ? r.msg : null };
  },

  async submit(b) {
    const att = await byToken(b.token);
    if (att.finished_at) return resultOf(att);
    const exam = await loadExam(att.module_id);
    let report = b.report && typeof b.report === 'object' ? b.report : null;
    if (report && JSON.stringify(report).length > 3500000) { report = Object.assign({}, report, { events: (report.events || []).map((e) => Object.assign({}, e, { snapshot: undefined })), snapshots_dropped: true }); }
    const reasons = ['submit', 'timeout', 'violations', 'away'];
    const reason = expired(att) ? 'timeout' : reasons.includes(b.reason) ? b.reason : 'submit';
    return resultOf(await finalize(exam, att, reason, report));
  },

  finalize, loadExam, gradeAll,
};
