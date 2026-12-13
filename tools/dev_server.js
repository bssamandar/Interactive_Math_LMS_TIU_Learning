#!/usr/bin/env node
// Local stand-in for Vercel: static files from the repo root + /api/<name> → api/<name>.js.
// Usage: DATABASE_URL=... ADMIN_PASSWORD=... SESSION_SECRET=... node tools/dev_server.js [port]
// (DB_DRIVER=pg for a plain local Postgres; without it the Neon driver is used.)
const http = require('http');
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PORT = Number(process.argv[2] || process.env.PORT || 3000);
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.md': 'text/markdown; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.svg': 'image/svg+xml', '.mp4': 'video/mp4', '.vtt': 'text/vtt', '.woff2': 'font/woff2', '.wasm': 'application/wasm', '.txt': 'text/plain; charset=utf-8' };
const BLOCK = /^\/(restricted|node_modules|\.git|\.env)/;

http.createServer(async (req, res) => {
  const u = new URL(req.url, 'http://localhost');
  if (u.pathname === '/') { res.writeHead(302, { Location: '/lms/' }); return res.end(); }
  if (u.pathname === '/admin') { res.writeHead(302, { Location: '/lms/admin.html' }); return res.end(); }
  const m = u.pathname.match(/^\/api\/(\w+)$/);
  if (m) {
    const f = path.join(ROOT, 'api', m[1] + '.js');
    if (!fs.existsSync(f)) { res.writeHead(404); return res.end(); }
    return require(f)(req, res);
  }
  let p = decodeURIComponent(u.pathname);
  if (BLOCK.test(p)) { res.writeHead(404); return res.end(); }
  if (p.endsWith('/')) p += 'index.html';
  const file = path.join(ROOT, path.normalize(p));
  if (!file.startsWith(ROOT) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
}).listen(PORT, () => console.log(`http://localhost:${PORT}/lms/  ·  admin: http://localhost:${PORT}/admin`));
