// Small helpers for Vercel Node functions (req/res are Node's, with req.body parsed for JSON).
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

// Request body as an object. Malformed JSON -> 400, too large -> 413 (TECH-16).
// On Vercel req.body is parsed by the platform (its getter throws on bad JSON) and the
// platform itself refuses bodies over 4.5 MB; locally the stream is read with a cap.
const DEFAULT_LIMIT = 1024 * 1024;
async function body(req, limit = DEFAULT_LIMIT) {
  const parse = (s) => {
    if (!s) return {};
    let v;
    try { v = JSON.parse(s); } catch (e) { throw new HttpError(400, 'So\'rov JSON formatida emas'); }
    return v;
  };
  const tooBig = () => new HttpError(413, 'So\'rov hajmi juda katta');
  const declared = Number(req.headers && req.headers['content-length']);
  if (declared > limit) throw tooBig();
  let pre;
  try { pre = req.body; } catch (e) { throw new HttpError(400, 'So\'rov JSON formatida emas'); }
  let v;
  if (pre && typeof pre === 'object' && !Buffer.isBuffer(pre)) v = pre;
  else if (typeof pre === 'string' || Buffer.isBuffer(pre)) {
    if (pre.length > limit) throw tooBig();
    v = parse(pre.toString('utf8'));
  } else {
    const chunks = [];
    let n = 0;
    for await (const c of req) { n += c.length; if (n > limit) throw tooBig(); chunks.push(c); }
    v = parse(Buffer.concat(chunks).toString('utf8'));
  }
  if (v === null || typeof v !== 'object' || Array.isArray(v)) throw new HttpError(400, 'So\'rov tanasi JSON obyekt bo\'lishi kerak');
  return v;
}

function cookies(req) {
  const out = {};
  for (const part of String(req.headers.cookie || '').split(';')) {
    const i = part.indexOf('=');
    if (i > 0) out[part.slice(0, i).trim()] = decodeURIComponent(part.slice(i + 1).trim());
  }
  return out;
}

const query = (req) => new URL(req.url, 'http://x').searchParams;

// wraps a handler: {GET: fn, POST: fn}[action] -> json, errors -> {error}
function handler(routes, opts = {}) {
  return async (req, res) => {
    try {
      const q = query(req);
      const key = `${req.method} ${q.get('action') || ''}`;
      const fn = routes[key];
      if (!fn) throw new HttpError(404, `unknown route ${key}`);
      const b = req.method === 'GET' ? {} : await body(req, (opts.limits || {})[key] || DEFAULT_LIMIT);
      if (!(opts.noDb || []).includes(key)) await require('./schema.js').ensure();
      const out = await fn({ req, res, q, body: b });
      if (!res.writableEnded) send(res, 200, out === undefined ? { ok: true } : out);
    } catch (e) {
      const status = e.status || 500;
      if (status >= 500) console.error(e);
      send(res, status, Object.assign({ error: status >= 500 && !e.status ? 'Server xatosi' : e.message }, e.status && typeof e.code === 'string' ? { code: e.code } : {}));
    }
  };
}

const clientIp = (req) => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

module.exports = { HttpError, send, body, cookies, query, handler, clientIp };
