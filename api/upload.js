// Direct browser → Vercel Blob upload for lesson videos (files can be GBs, so
// they never pass through this function; it only authorises the upload).
// Works with both Blob connection models (see api/_lib/blob.js).
const { body, send } = require('./_lib/http.js');
const auth = require('./_lib/auth.js');
const blob = require('./_lib/blob.js');

const PATH = /^videos\/M\d\d\/[\w.-]+$/;
const TYPES = ['video/mp4', 'video/webm', 'video/quicktime', 'text/vtt', 'image/jpeg', 'image/png'];
const MAX = 5 * 1024 * 1024 * 1024;

function check(req, pathname) {
  if (!auth.isAdmin(req)) throw new Error('Admin sifatida kiring');
  if (!PATH.test(pathname)) throw new Error('Fayl yo\'li noto\'g\'ri');
}

module.exports = async (req, res) => {
  try {
    if (req.method !== 'POST') return send(res, 405, { error: 'POST only' });
    const b = await body(req);
    const mode = blob.mode();
    if (!mode) throw new Error('Vercel Blob ulanmagan (BLOB_STORE_ID yoki BLOB_READ_WRITE_TOKEN yo\'q)');
    if (b.type === 'blob.generate-presigned-url' || (mode === 'oidc' && b.type === 'blob.upload-completed')) {
      const { handleUploadPresigned } = require('@vercel/blob/client');
      const { issueSignedToken } = require('@vercel/blob');
      const out = await handleUploadPresigned({
        body: b,
        request: req,
        getSignedToken: async (pathname) => {
          check(req, pathname);
          const token = await issueSignedToken(Object.assign({
            pathname, operations: ['put'], allowedContentTypes: TYPES, maximumSizeInBytes: MAX, validUntil: Date.now() + 3600 * 1000,
          }, blob.authOptions(req)));
          return { token, urlOptions: { allowedContentTypes: TYPES, maximumSizeInBytes: MAX, addRandomSuffix: true } };
        },
      });
      return send(res, 200, out);
    }
    const { handleUpload } = require('@vercel/blob/client');
    const out = await handleUpload({
      body: b,
      request: req,
      onBeforeGenerateToken: async (pathname) => {
        check(req, pathname);
        return { allowedContentTypes: TYPES, maximumSizeInBytes: MAX, addRandomSuffix: true };
      },
    });
    send(res, 200, out);
  } catch (e) {
    console.error('upload', e);
    send(res, 400, { error: e.message });
  }
};
