// Student accounts and progress. /api/student?action=...
//   GET  me                      {accounts, login_required, email_domain, student, progress}
//   POST register|resend|verify|login|logout|forgot|reset
//   POST progress {events, merge} · GET history · POST change_password {current, password}
const { handler, clientIp, HttpError } = require('./_lib/http.js');
const S = require('./_lib/students.js');

const meta = (req) => ({ ip: clientIp(req), ua: req.headers['user-agent'] });
// state-changing calls must be JSON: a plain cross-site HTML form cannot send that (CSRF guard)
const json = (fn) => (ctx) => {
  if (!/^application\/json\b/i.test(String(ctx.req.headers['content-type'] || ''))) throw new HttpError(415, 'JSON kutilgan');
  return fn(ctx);
};

module.exports = handler({
  'GET me': async ({ req }) => {
    const base = { accounts: await S.enabled(), login_required: await S.loginRequired(), self_signup: S.selfSignup(), email_domain: S.domains()[0] };
    if (!base.accounts) return Object.assign(base, { student: null });
    const s = await S.current(req);
    return Object.assign(base, { student: S.publicStudent(s), progress: s && !s.must_change_password ? await S.progressMap(s.id) : undefined });
  },
  'POST register': json(({ req, body }) => S.register(body, req, meta(req))),
  'POST resend': json(({ req, body }) => S.resend(body, req, meta(req))),
  'POST verify': json(({ req, res, body }) => S.verify(body, res, meta(req))),
  'POST login': json(({ req, res, body }) => S.login(body, res, meta(req))),
  'POST logout': json(({ req, res }) => S.logout(req, res)),
  'POST forgot': json(({ req, body }) => S.forgot(body, req, meta(req))),
  'POST reset': json(({ req, res, body }) => S.reset(body, res, meta(req))),
  'POST change_password': json(async ({ req, res, body }) => S.changePassword(await S.requireStudent(req, { allowMustChange: true }), body, res, meta(req))),
  'POST progress': json(async ({ req, body }) => S.saveProgress(await S.requireStudent(req), body)),
  'GET history': async ({ req }) => S.history(await S.requireStudent(req)),
}, { limits: { 'POST progress': 2 * 1024 * 1024 } });
