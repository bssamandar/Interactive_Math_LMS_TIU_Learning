// Public read-only data. /api/public?action=config|videos&module=M01
const { handler, HttpError } = require('./_lib/http.js');
const db = require('./_lib/db.js');

module.exports = handler({
  'GET config': () => ({ api: true, env: process.env.LMS_ENV || 'production', blob: !!process.env.BLOB_READ_WRITE_TOKEN }),
  'GET videos': async ({ q, res }) => {
    const m = q.get('module');
    if (!/^M\d\d$/.test(String(m))) throw new HttpError(400, 'Modul noto\'g\'ri');
    const rows = await db.query('SELECT video_id, url, kind, title FROM videos WHERE module_id = $1', [m]);
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=60');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ module: m, videos: rows }));
  },
});
