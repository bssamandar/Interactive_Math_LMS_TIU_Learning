// Public read-only data. /api/public?action=config|videos&module=M01
const { handler, HttpError } = require('./_lib/http.js');
const db = require('./_lib/db.js');
const blob = require('./_lib/blob.js');

// "production" unless LMS_ENV says otherwise (quotes/spaces/case from the dashboard are ignored)
const lmsEnv = () => String(process.env.LMS_ENV || 'production').replace(/["'\s]/g, '').toLowerCase() || 'production';

module.exports = handler({
  // no database; cached at the edge so a cold function start does not delay every first page view
  'GET config': async ({ res }) => {
    // short edge cache: the teacher's accounts switch shows up within a minute
    res.setHeader('Cache-Control', 'public, max-age=30, s-maxage=60, stale-while-revalidate=86400');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    const S = require('./_lib/students.js');
    res.end(JSON.stringify({ api: true, env: lmsEnv(), blob: blob.mode() !== null, accounts: await S.enabled().catch(() => false), login_required: await S.loginRequired().catch(() => false), self_signup: S.selfSignup(), email_domain: S.domains()[0] }));
  },
  'GET videos': async ({ q, req, res }) => {
    const m = q.get('module');
    if (!/^M\d\d$/.test(String(m))) throw new HttpError(400, 'Modul noto\'g\'ri');
    const rows = await db.query('SELECT video_id, url, kind, title, blob_path FROM videos WHERE module_id = $1', [m]);
    // private Blob stores: hand out short-lived signed links instead of the stored URL
    for (const r of rows) {
      // a failed signature no longer hides the video silently: the student sees an error, the log says why
      if (r.kind === 'blob-private') r.url = await blob.signedGetUrl(r.blob_path, req).catch((e) => { console.error('sign', r.video_id, e.message); r.error = 'sign'; return null; });
      delete r.blob_path;
    }
    // short edge cache: a video the teacher just attached shows up within a minute
    res.setHeader('Cache-Control', 'public, max-age=0, s-maxage=30');
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    res.end(JSON.stringify({ module: m, videos: rows.filter((r) => r.url || r.error) }));
  },
});
