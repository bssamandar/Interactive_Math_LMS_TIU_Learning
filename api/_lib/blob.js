// Vercel Blob in both connection models:
//  - "oidc": a store connected to the project the new way (BLOB_STORE_ID +
//    BLOB_WEBHOOK_PUBLIC_KEY, no token). Auth comes from the function's Vercel
//    OIDC token; browser uploads use presigned URLs.
//  - "token": the older BLOB_READ_WRITE_TOKEN; browser uploads use client tokens.
// Private stores are supported: students get short-lived signed links.
const blobSdk = () => require('@vercel/blob');

function mode() {
  if (process.env.BLOB_STORE_ID) return 'oidc';
  if (process.env.BLOB_READ_WRITE_TOKEN) return 'token';
  return null;
}

// OIDC token: the SDK reads it from the Vercel request context; the header is a fallback.
function authOptions(req) {
  if (mode() !== 'oidc') return {};
  const h = req && req.headers && req.headers['x-vercel-oidc-token'];
  return Object.assign({ storeId: process.env.BLOB_STORE_ID }, h ? { oidcToken: String(h) } : {});
}

const isPrivateUrl = (url) => /\.private\.blob\.vercel-storage\.com$/.test(new URL(url).hostname);

const SIGN_TTL_MS = 6 * 3600 * 1000;
async function signedGetUrl(pathname, req) {
  if (!pathname) return null;
  const { issueSignedToken, presignUrl } = blobSdk();
  const validUntil = Date.now() + SIGN_TTL_MS;
  const token = await issueSignedToken(Object.assign({ pathname, operations: ['get'], validUntil }, authOptions(req)));
  const r = await presignUrl(token, { operation: 'get', pathname, validUntil, access: 'private' });
  return r.presignedUrl;
}

async function remove(url, req) {
  const { del } = blobSdk();
  await del(url, authOptions(req));
}

module.exports = { mode, authOptions, isPrivateUrl, signedGetUrl, remove };
