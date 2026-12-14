// Public read-only data. /api/public?action=config|videos&module=M01
const { handler, HttpError } = require('./_lib/http.js');
const db = require('./_lib/db.js');
const blob = require('./_lib/blob.js');

// "production" unless LMS_ENV says otherwise (quotes/spaces/case from the dashboard are ignored)
const lmsEnv = () => String(process.env.LMS_ENV || 'production').replace(/["'\s]/g, '').toLowerCase() || 'production';

module.exports = handler({
  // no database; cached at the edge so a cold function start does not delay every first page view
  'GET config': ({ res }) => {
    res.setHeader('Cache-Control', 'public, max-age=60, s-maxage=600, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ api: true, env: lmsEnv(), blob: blob.mode() !== null }));
  },
  'GET videos': async ({ q, res }) => {
    const m = q.get('module');
    if (!/^M\d\d$/.test(String(m))) throw new HttpError(400, 'Modul noto\'g\'ri');
    const rows = await db.query('SELECT video_id, url, kind, title, blob_path FROM videos WHERE module_id = $1', [m]);
    // private Blob stores: hand out short-lived signed links instead of the stored URL
    for (const r of rows) {
      if (r.kind === 'blob-private') r.url = await blob.signedGetUrl(r.blob_path).catch((e) => { console.error('sign', e.message); return null; });
      delete r.blob_path;
    }
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=300');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ module: m, videos: rows.filter((r) => r.url) }));
  },
}, { noDb: ['GET config'] });
