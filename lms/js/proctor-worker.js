/* Exam proctoring vision worker (classic Web Worker, started by proctor.js; not bundled).
 *
 * Runs two on-device models off the main thread, so typing stays smooth on slow phones:
 *   - object detector (EfficientDet-Lite0): is a phone visible in the camera frame?
 *   - face landmarker: head and eye direction of the largest face
 * Frames arrive as ImageBitmap and are closed after use; nothing is stored or sent anywhere.
 *
 * in:  {init: true}                                   out: {ready: true} | {error}
 * in:  {frame: ImageBitmap, face: bool, phone: bool}  out: {result: {phone, pose, faces, ms}}
 *   phone: null (not checked) or {score, box: [x, y, w, h] as shares of the frame} with score 0 when none
 *   pose:  null or {yaw, pitch, eye_down, eye_side} — degrees; pitch < 0 = head down; eyes 0..1 / -1..1
 */
'use strict';
const BASE = new URL('../vendor/mediapipe/', self.location.href).href;
var exports = {}; // vision_bundle.js is a CommonJS build
importScripts(BASE + 'vision_bundle.js');
const Vision = exports;
const DEG = 180 / Math.PI;
let detector = null, landmarker = null;

async function init() {
  const files = { wasmLoaderPath: BASE + 'vision_wasm_internal.js', wasmBinaryPath: BASE + 'vision_wasm_internal.wasm' };
  detector = await Vision.ObjectDetector.createFromOptions(files, {
    baseOptions: { modelAssetPath: BASE + 'model/efficientdet_lite0_int8.tflite', delegate: 'CPU' },
    runningMode: 'IMAGE', scoreThreshold: 0.2, categoryAllowlist: ['cell phone'], maxResults: 3,
  });
  landmarker = await Vision.FaceLandmarker.createFromOptions(files, {
    baseOptions: { modelAssetPath: BASE + 'model/face_landmarker.task', delegate: 'CPU' },
    runningMode: 'IMAGE', numFaces: 2, outputFacialTransformationMatrixes: true, outputFaceBlendshapes: true,
  });
}

function findPhone(img) {
  const best = detector.detect(img).detections.sort((a, b) => b.categories[0].score - a.categories[0].score)[0];
  if (!best) return { score: 0 };
  const b = best.boundingBox, r = (x) => Math.round(x * 1000) / 1000;
  return { score: r(best.categories[0].score), box: [r(b.originX / img.width), r(b.originY / img.height), r(b.width / img.width), r(b.height / img.height)] };
}

function findPose(img) {
  const f = landmarker.detect(img);
  const faces = f.faceLandmarks.length;
  if (!faces) return { faces, pose: null };
  let k = 0, size = -1; // the largest face is the student
  f.faceLandmarks.forEach((lm, i) => { const h = Math.abs(lm[152].y - lm[10].y) + Math.abs(lm[454].x - lm[234].x); if (h > size) { size = h; k = i; } });
  // column-major 4x4; the third column is the direction the face points to (camera looks along -z)
  const m = f.facialTransformationMatrixes[k].data;
  const shape = Object.fromEntries(f.faceBlendshapes[k].categories.map((c) => [c.categoryName, c.score]));
  const avg = (a, b) => ((shape[a] || 0) + (shape[b] || 0)) / 2;
  return { faces, pose: {
    yaw: Math.round(Math.atan2(m[8], m[10]) * DEG),
    pitch: Math.round(Math.asin(Math.max(-1, Math.min(1, m[9]))) * DEG),
    eye_down: avg('eyeLookDownLeft', 'eyeLookDownRight'),
    // > 0: towards the student's own left, the same sign as yaw
    eye_side: avg('eyeLookOutLeft', 'eyeLookInRight') - avg('eyeLookOutRight', 'eyeLookInLeft'),
  } };
}

self.onmessage = async (ev) => {
  const q = ev.data || {};
  try {
    if (q.init) { await init(); self.postMessage({ ready: true }); return; }
    const t = performance.now();
    const res = { phone: null, pose: null, faces: null };
    if (q.phone) res.phone = findPhone(q.frame);
    if (q.face) Object.assign(res, findPose(q.frame));
    res.ms = Math.round(performance.now() - t);
    self.postMessage({ result: res });
  } catch (e) {
    self.postMessage({ error: String((e && e.message) || e) });
  } finally { if (q.frame) q.frame.close(); }
};
