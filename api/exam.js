// Student side of the thematic control. /api/exam?action=info|start|state|answer|submit
const { handler, clientIp } = require('./_lib/http.js');
const exam = require('./_lib/exam.js');

module.exports = handler({
  'GET info': ({ q }) => exam.info(q.get('module')),
  'POST start': ({ req, body }) => exam.start(body, { ip: clientIp(req), ua: req.headers['user-agent'] }),
  'POST state': ({ body }) => exam.state(body.token),
  'POST answer': ({ body }) => exam.answer(body),
  'POST submit': ({ body }) => exam.submit(body),
}, { limits: { 'POST submit': 4.5 * 1024 * 1024 } }); // proctoring report with snapshots; Vercel's own cap is 4.5 MB
