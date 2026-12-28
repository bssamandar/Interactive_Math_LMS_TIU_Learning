// Outgoing e-mail (account confirmation, password reset). One small interface over:
//   resend  RESEND_API_KEY + EMAIL_FROM         (https://resend.com, needs your own verified domain)
//   smtp    SMTP_URL or SMTP_HOST/SMTP_USER/SMTP_PASS (+ SMTP_PORT) + EMAIL_FROM
//           (e.g. a Gmail account with an app password: smtp.gmail.com, 465)
//   console only outside production (LMS_ENV != production): prints the mail to the log, for tests
// EMAIL_PROVIDER picks one explicitly; otherwise the first configured one is used.
const { HttpError } = require('./http.js');

const env = (k) => String(process.env[k] || '').trim();
const isProd = () => (env('LMS_ENV').replace(/["']/g, '').toLowerCase() || 'production') === 'production';

function provider() {
  const want = env('EMAIL_PROVIDER').toLowerCase();
  const resend = !!(env('RESEND_API_KEY') && env('EMAIL_FROM'));
  const smtp = !!((env('SMTP_URL') || (env('SMTP_HOST') && env('SMTP_USER') && env('SMTP_PASS'))) && env('EMAIL_FROM'));
  if (want === 'resend') return resend ? 'resend' : null;
  if (want === 'smtp') return smtp ? 'smtp' : null;
  if (want === 'console') return isProd() ? null : 'console';
  return resend ? 'resend' : smtp ? 'smtp' : null;
}

let transport = null;
function smtpTransport() {
  if (transport) return transport;
  const nodemailer = require('nodemailer');
  const port = Number(env('SMTP_PORT') || 465);
  transport = env('SMTP_URL') ? nodemailer.createTransport(env('SMTP_URL'))
    : nodemailer.createTransport({ host: env('SMTP_HOST'), port, secure: port === 465, auth: { user: env('SMTP_USER'), pass: env('SMTP_PASS') } });
  return transport;
}

const outbox = []; // console provider: the last mails, read by tests

async function send({ to, subject, text, html }) {
  const p = provider();
  if (!p) throw new HttpError(503, 'Email yuborish sozlanmagan. O\'qituvchiga xabar bering.');
  if (p === 'console') {
    outbox.push({ to, subject, text });
    if (outbox.length > 50) outbox.shift();
    console.log(`[mail:console] to=${to} subject=${subject}\n${text}`);
    return { id: 'console' };
  }
  if (p === 'resend') {
    const r = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env('RESEND_API_KEY')}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: env('EMAIL_FROM'), to: [to], subject, text, html }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) { console.error('resend', r.status, j); throw new HttpError(502, 'Xatni yuborib bo\'lmadi. Birozdan keyin qayta urinib ko\'ring.'); }
    return { id: j.id };
  }
  try {
    const info = await smtpTransport().sendMail({ from: env('EMAIL_FROM'), to, subject, text, html });
    return { id: info.messageId };
  } catch (e) {
    console.error('smtp', e.code || '', e.message);
    throw new HttpError(502, 'Xatni yuborib bo\'lmadi. Birozdan keyin qayta urinib ko\'ring.');
  }
}

module.exports = { provider, send, outbox };
