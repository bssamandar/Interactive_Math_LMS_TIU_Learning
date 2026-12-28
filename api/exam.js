// Student side of the thematic control. /api/exam?action=info|start|state|answer|submit
const { handler, clientIp, HttpError } = require('./_lib/http.js');
const S = require('./_lib/students.js');
const exam = require('./_lib/exam.js');

module.exports = handler({
  'GET info': ({ q }) => exam.info(q.get('module')),
  'POST start': async ({ req, body }) => {
    // with student accounts switched on, a test is started only from a logged-in account;
    // the attempt is bound to it (and counted together with older attempts under the same student ID)
    let account = null;
    if (await S.enabled()) {
      if (!/^application\/json\b/i.test(String(req.headers['content-type'] || ''))) throw new HttpError(415, 'JSON kutilgan');
      account = await S.current(req);
      if (!account) throw Object.assign(new HttpError(401, 'Testni boshlash uchun tizimga kiring'), { code: 'login' });
      if (account.must_change_password) throw Object.assign(new HttpError(403, 'Avval boshlang\'ich parolni o\'zgartiring'), { code: 'change_password' });
    }
    return exam.start(body, { ip: clientIp(req), ua: req.headers['user-agent'], account });
  },
  'POST state': ({ body }) => exam.state(body.token),
  'POST answer': ({ body }) => exam.answer(body),
  'POST submit': ({ body }) => exam.submit(body),
}, { limits: { 'POST submit': 4.5 * 1024 * 1024 } }); // proctoring report with snapshots; Vercel's own cap is 4.5 MB
