// Small helpers for Vercel Node functions (req/res are Node's, with req.body parsed for JSON).
class HttpError extends Error { constructor(status, msg) { super(msg); this.status = status; } }

function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

async function body(req) {
  if (req.body && typeof req.body === 'object') return req.body;
  if (typeof req.body === 'string') return req.body ? JSON.parse(req.body) : {};
  const chunks = [];
  for await (const c of req) chunks.push(c);
  const s = Buffer.concat(chunks).toString('utf8');
  return s ? JSON.parse(s) : {};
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
      const b = req.method === 'GET' ? {} : await body(req);
      if (!(opts.noDb || []).includes(key)) await require('./schema.js').ensure();
      const out = await fn({ req, res, q, body: b });
      if (!res.writableEnded) send(res, 200, out === undefined ? { ok: true } : out);
    } catch (e) {
      const status = e.status || 500;
      if (status >= 500) console.error(e);
      send(res, status, { error: status >= 500 && !e.status ? 'Server xatosi' : e.message });
    }
  };
}

const clientIp = (req) => String(req.headers['x-forwarded-for'] || req.socket?.remoteAddress || '').split(',')[0].trim();

module.exports = { HttpError, send, body, cookies, query, handler, clientIp };
