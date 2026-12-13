// Direct browser → Vercel Blob upload for lesson videos (files can be GBs, so
// they never pass through this function; it only issues a short-lived token).
const { handleUpload } = require('@vercel/blob/client');
const { body, send } = require('./_lib/http.js');
const auth = require('./_lib/auth.js');

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
    const b = await body(req);
    const out = await handleUpload({
      body: b,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        if (!auth.isAdmin(req)) throw new Error('Admin sifatida kiring');
        if (!/^videos\/M\d\d\/[\w.-]+$/.test(pathname)) throw new Error('Fayl yo\'li noto\'g\'ri');
        return {
          allowedContentTypes: ['video/mp4', 'video/webm', 'video/quicktime', 'text/vtt', 'image/jpeg', 'image/png'],
          maximumSizeInBytes: 5 * 1024 * 1024 * 1024,
          addRandomSuffix: true,
        };
      },
      onUploadCompleted: async () => {},
    });
    send(res, 200, out);
  } catch (e) {
    send(res, 400, { error: e.message });
  }
};
