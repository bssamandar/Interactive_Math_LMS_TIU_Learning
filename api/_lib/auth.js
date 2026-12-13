// Admin (teacher) session: one password from ADMIN_PASSWORD, a signed cookie
// (HMAC-SHA256 with SESSION_SECRET), 12 hours.
const crypto = require('crypto');
const { HttpError, cookies } = require('./http.js');

const COOKIE = 'tiu_admin';
const TTL_S = 12 * 3600;

function secret() {
  const s = process.env.SESSION_SECRET;
  if (!s || s.length < 32) throw new HttpError(500, 'SESSION_SECRET kamida 32 belgi bo\'lishi kerak');
  return s;
}
const sign = (payload) => crypto.createHmac('sha256', secret()).update(payload).digest('base64url');
const eq = (a, b) => { const x = Buffer.from(String(a)), y = Buffer.from(String(b)); return x.length === y.length && crypto.timingSafeEqual(x, y); };

function checkPassword(pw) {
  const want = process.env.ADMIN_PASSWORD;
  if (!want || want.length < 10) throw new HttpError(500, 'ADMIN_PASSWORD kamida 10 belgi bo\'lishi kerak');
  // compare hashes so the length of the password is not leaked
  const h = (s) => crypto.createHash('sha256').update(String(s)).digest('hex');
  return eq(h(pw), h(want));
}

function issue(res) {
  const exp = Math.floor(Date.now() / 1000) + TTL_S;
  const payload = `admin.${exp}`;
  res.setHeader('Set-Cookie', `${COOKIE}=${payload}.${sign(payload)}; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=${TTL_S}`);
}
function clear(res) { res.setHeader('Set-Cookie', `${COOKIE}=; Path=/; HttpOnly; Secure; SameSite=Strict; Max-Age=0`); }

function isAdmin(req) {
  const c = cookies(req)[COOKIE];
  if (!c) return false;
  const i = c.lastIndexOf('.');
  const payload = c.slice(0, i), sig = c.slice(i + 1);
  if (!eq(sig, sign(payload))) return false;
  const exp = Number(payload.split('.')[1]);
  return exp > Date.now() / 1000;
}
function requireAdmin(req) { if (!isAdmin(req)) throw new HttpError(401, 'Admin sifatida kiring'); }

module.exports = { checkPassword, issue, clear, isAdmin, requireAdmin };
