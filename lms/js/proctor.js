/* Free in-browser proctoring for the thematic control (mavzuviy nazorat).
 *
 * What it does (all on the student's device, no paid service, no video upload):
 *   - full-screen enforcement, tab/window switch and focus-loss logging (with durations)
 *   - copy / cut / paste / right-click / print / dev-tools shortcut blocking and logging
 *   - split-screen (window shrink), second monitor and second-tab detection
 *   - optional webcam with in-browser face detection (vendored face-api.js, TinyFaceDetector):
 *     no face, several faces, camera covered/turned off; small snapshots only at those moments
 *   - optional microphone voice-activity detection (Web Audio, nothing is recorded)
 *   - the attempt survives a page reload: the clock keeps running and the reload is logged
 *   - every event is chained with SHA-256 (hash of previous hash + event), so an edited report
 *     fails verification on the teacher page
 *   - optional live sink: if window.LMS_PROCTOR_ENDPOINT is set, each event is POSTed there
 *
 * Honest limits: a browser cannot see a phone on the desk, a second computer or a person
 * whispering outside the microphone range. The system deters and flags; the teacher decides.
 *
 * API:
 *   Proctor.defaults                     default configuration
 *   Proctor.config(settings)             merged config from assessment settings.proctoring
 *   const s = await Proctor.start({module, attempt, student, config, mediaBox, onEvent, onAutoSubmit, resume})
 *   s.log(type, data)  s.answers  s.finish(reason, score) -> report   s.stop()
 *   Proctor.verify(report) -> Promise<{ok, broken_at}>
 *   Proctor.risk(events) -> {score, level}
 */
(function (root) {
  'use strict';

  const defaults = {
    enabled: true,
    fullscreen: true,             // require full screen; leaving it is a violation
    webcam: 'required',           // required | optional | off
    microphone: 'off',            // required | optional | off
    block_copy_paste: true,
    block_context_menu: true,
    shuffle_questions: true,
    face_check_interval_s: 2,
    no_face_grace_s: 5,           // continuous seconds without a face before it is logged
    voice_threshold: 0.06,        // RMS level treated as speech
    voice_min_s: 2,               // sustained speech before it is logged
    max_snapshots: 25,
    max_violations: 10,           // serious violations before auto-submit (0 = never)
    away_autosubmit_s: 90,        // one absence (hidden tab / other window) longer than this auto-submits (0 = never)
    min_window_ratio: 0.8,        // window narrower/shorter than this share of the screen = split screen
  };

  // weight 0 = information only; >= 2 counts toward max_violations
  const EVENTS = {
    session_start: [0, 'Test boshlandi'],
    session_resume: [3, 'Sahifa qayta yuklandi, test davom ettirildi'],
    consent: [0, 'Talaba nazorat shartlariga rozilik berdi'],
    reference_photo: [0, 'Boshlang\'ich surat olindi'],
    fullscreen_enter: [0, 'To\'liq ekran yoqildi'],
    fullscreen_exit: [3, 'To\'liq ekrandan chiqildi'],
    tab_hidden: [3, 'Boshqa tab/ilovaga o\'tildi'],
    tab_visible: [0, 'Test oynasiga qaytildi'],
    focus_lost: [2, 'Test oynasi fokusni yo\'qotdi (boshqa oyna)'],
    focus_back: [0, 'Fokus qaytdi'],
    copy: [2, 'Nusxa olishga urinish'],
    cut: [2, 'Kesib olishga urinish'],
    paste: [3, 'Matn qo\'yishga urinish'],
    context_menu: [1, 'O\'ng tugma menyusi'],
    blocked_key: [2, 'Taqiqlangan tugmalar birikmasi'],
    print: [3, 'Chop etish / ekran surati urinish'],
    split_screen: [2, 'Oyna kichraytirildi (ekranni bo\'lish)'],
    devtools: [3, 'Dasturchi vositalari ochilgan bo\'lishi mumkin'],
    second_screen: [3, 'Ikkinchi monitor ulangan'],
    second_tab: [4, 'Test boshqa tabda ham ochildi'],
    offline: [1, 'Internet uzildi'],
    online: [0, 'Internet tiklandi'],
    camera_denied: [4, 'Kameraga ruxsat berilmadi'],
    camera_off: [4, 'Kamera o\'chdi yoki uzildi'],
    camera_dark: [3, 'Kamera yopilgan yoki tasvir juda qorong\'i'],
    no_face: [3, 'Kadrda yuz yo\'q'],
    face_back: [0, 'Yuz kadrga qaytdi'],
    multi_face: [4, 'Kadrda bir nechta yuz'],
    mic_denied: [3, 'Mikrofonga ruxsat berilmadi'],
    voice: [2, 'Ovoz / gapirish aniqlandi'],
    answer_saved: [0, 'Javob saqlandi'],
    warning_shown: [0, 'Talabaga ogohlantirish ko\'rsatildi'],
    auto_submit: [0, 'Avtomatik topshirildi'],
    submit: [0, 'Test topshirildi'],
  };
  const SERIOUS = 2;

  const config = (settings) => Object.assign({}, defaults, (settings && settings.proctoring) || {});

  // ------------------------------------------------------------ hashing
  const enc = new TextEncoder();
  async function sha256(s) {
    if (root.crypto && root.crypto.subtle) {
      const b = await root.crypto.subtle.digest('SHA-256', enc.encode(s));
      return [...new Uint8Array(b)].map((x) => x.toString(16).padStart(2, '0')).join('');
    }
    // insecure-context fallback (file://): FNV-1a 64-bit pair, marked in the report
    let h1 = 0x811c9dc5, h2 = 0x01000193;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619) >>> 0; h2 = Math.imul(h2 ^ c, 2246822519) >>> 0; }
    return 'fnv-' + h1.toString(16).padStart(8, '0') + h2.toString(16).padStart(8, '0');
  }
  const canon = (e) => JSON.stringify({ i: e.i, t: e.t, type: e.type, data: e.data || null, snap: e.snapshot ? e.snapshot.length : 0 });

  async function verify(report) {
    let prev = report.chain && report.chain.genesis;
    for (const e of report.events || []) {
      const want = await sha256(prev + canon(e));
      if (want !== e.h) return { ok: false, broken_at: e.i };
      prev = e.h;
    }
    const fin = await sha256(prev + JSON.stringify(report.result || null));
    return { ok: fin === (report.chain && report.chain.head), broken_at: fin === (report.chain && report.chain.head) ? null : 'result' };
  }

  function risk(events) {
    let score = 0;
    for (const e of events) score += (EVENTS[e.type] || [0])[0];
    const level = score < 6 ? 'past' : score < 16 ? 'o\'rta' : 'yuqori';
    return { score, level };
  }

  const label = (type) => (EVENTS[type] || [0, type])[1];

  // ------------------------------------------------------------ face detection (lazy)
  let faceReady = null;
  function loadScript(src) {
    return new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error(src)); document.head.append(s); });
  }
  function loadFaceApi(base) {
    if (!faceReady) {
      faceReady = (async () => {
        if (!root.faceapi) await loadScript(base + '/face-api.min.js');
        await root.faceapi.nets.tinyFaceDetector.loadFromUri(base + '/model');
        return root.faceapi;
      })().catch((e) => { faceReady = null; throw e; });
    }
    return faceReady;
  }

  // ------------------------------------------------------------ session
  const STORE = 'tiu-proctor-active-v1';

  async function start(opts) {
    const cfg = Object.assign({}, defaults, opts.config || {});
    const vendor = (root.LMS_VENDOR_BASE || 'vendor').replace(/\/$/, '') + '/face-api';
    const resume = opts.resume || null;
    const S = resume || {
      id: Math.random().toString(36).slice(2) + Date.now().toString(36),
      module: opts.module, attempt: opts.attempt, student: opts.student,
      started_at: new Date().toISOString(), t0: Date.now(), config: cfg,
      events: [], answers: {}, order: opts.order || null, snapshots: 0,
    };
    S.chain = S.chain || { algo: root.crypto && root.crypto.subtle ? 'SHA-256' : 'FNV-1a (xavfsiz bo\'lmagan kontekst)', genesis: null };
    if (!S.chain.genesis) S.chain.genesis = await sha256(S.id + S.module + S.started_at);
    let head = S.events.length ? S.events[S.events.length - 1].h : S.chain.genesis;
    let queue = Promise.resolve();
    let stopped = false;
    const listeners = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); listeners.push([t, ev, fn, o]); };
    const persist = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* quota: snapshots dropped below */ S.events.forEach((x) => { delete x.snapshot; }); try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e2) { /* ignore */ } } };
    const endpoint = root.LMS_PROCTOR_ENDPOINT;

    let video = null, stream = null, audioCtx = null;
    const canvas = document.createElement('canvas');
    function snapshot() {
      if (!video || !video.videoWidth || S.snapshots >= cfg.max_snapshots) return null;
      canvas.width = 160; canvas.height = Math.round((160 * video.videoHeight) / video.videoWidth) || 120;
      canvas.getContext('2d').drawImage(video, 0, 0, canvas.width, canvas.height);
      S.snapshots++;
      return canvas.toDataURL('image/jpeg', 0.6);
    }

    function log(type, data, withSnap) {
      if (stopped) return Promise.resolve();
      const e = { i: S.events.length, t: Math.round((Date.now() - S.t0) / 1000), at: new Date().toISOString(), type };
      if (data) e.data = data;
      if (withSnap) { const sn = snapshot(); if (sn) e.snapshot = sn; }
      S.events.push(e);
      queue = queue.then(async () => { e.h = await sha256(head + canon(e)); head = e.h; persist(); });
      if (endpoint) { try { navigator.sendBeacon(endpoint, JSON.stringify({ session: S.id, module: S.module, student: S.student, event: { i: e.i, t: e.t, at: e.at, type, data: e.data || null } })); } catch (x) { /* optional sink */ } }
      const w = (EVENTS[type] || [0])[0];
      if (opts.onEvent) opts.onEvent(e, w, label(type));
      if (w >= SERIOUS && cfg.max_violations > 0 && violations() >= cfg.max_violations) autoSubmit('violations');
      return queue;
    }
    const violations = () => S.events.filter((e) => (EVENTS[e.type] || [0])[0] >= SERIOUS).length;
    let autoDone = false;
    function autoSubmit(reason) { if (autoDone || stopped) return; autoDone = true; log('auto_submit', { reason }); if (opts.onAutoSubmit) opts.onAutoSubmit(reason); }

    // ---------------- page / window signals
    let hiddenAt = null, blurAt = null, awayTimer = null;
    const awayStart = () => { if (cfg.away_autosubmit_s > 0 && !awayTimer) awayTimer = setTimeout(() => autoSubmit('away'), cfg.away_autosubmit_s * 1000); };
    const awayEnd = () => { clearTimeout(awayTimer); awayTimer = null; };
    on(document, 'visibilitychange', () => {
      if (document.hidden) { hiddenAt = Date.now(); log('tab_hidden'); awayStart(); }
      else { const d = hiddenAt ? Math.round((Date.now() - hiddenAt) / 1000) : null; hiddenAt = null; awayEnd(); log('tab_visible', { away_s: d }, true); }
    });
    on(root, 'blur', () => { if (document.hidden) return; blurAt = Date.now(); log('focus_lost'); awayStart(); });
    on(root, 'focus', () => { if (blurAt === null) return; const d = Math.round((Date.now() - blurAt) / 1000); blurAt = null; awayEnd(); log('focus_back', { away_s: d }); });
    const block = (type) => (ev) => { if (ev.target && ev.target.closest && ev.target.closest('[data-proctor-allow]')) return; if (cfg.block_copy_paste) ev.preventDefault(); log(type); };
    on(document, 'copy', block('copy'), true);
    on(document, 'cut', block('cut'), true);
    on(document, 'paste', block('paste'), true);
    on(document, 'contextmenu', (ev) => { if (cfg.block_context_menu) ev.preventDefault(); log('context_menu'); }, true);
    on(document, 'dragstart', (ev) => ev.preventDefault(), true);
    on(root, 'beforeprint', () => log('print'));
    on(document, 'keydown', (ev) => {
      const k = (ev.key || '').toLowerCase(), mod = ev.ctrlKey || ev.metaKey;
      let bad = null;
      if (k === 'printscreen') bad = 'print';
      else if (k === 'f12' || (mod && ev.shiftKey && ['i', 'j', 'c'].includes(k)) || (mod && k === 'u')) bad = 'devtools';
      else if (mod && k === 'p') bad = 'print';
      else if (mod && ['c', 'x', 'v', 'f', 'g'].includes(k) && cfg.block_copy_paste) bad = 'blocked_key';
      if (bad) { ev.preventDefault(); log(bad === 'devtools' ? 'blocked_key' : bad, { key: (mod ? 'Ctrl+' : '') + (ev.shiftKey ? 'Shift+' : '') + ev.key }); }
    }, true);
    on(document, 'keyup', (ev) => { if ((ev.key || '').toLowerCase() === 'printscreen') log('print', { key: 'PrintScreen' }); }, true);
    on(root, 'offline', () => log('offline'));
    on(root, 'online', () => log('online'));

    // full screen
    const isFull = () => !!(document.fullscreenElement || document.webkitFullscreenElement);
    on(document, 'fullscreenchange', () => { if (isFull()) log('fullscreen_enter'); else if (cfg.fullscreen) log('fullscreen_exit'); });
    if (!('onfullscreenchange' in document)) on(document, 'webkitfullscreenchange', () => { if (isFull()) log('fullscreen_enter'); else if (cfg.fullscreen) log('fullscreen_exit'); });

    // split screen / dev tools heuristics, checked periodically
    let splitFlag = false, devFlag = false;
    const geom = setInterval(() => {
      const sw = screen.availWidth || screen.width, sh = screen.availHeight || screen.height;
      const small = root.outerWidth < sw * cfg.min_window_ratio || root.outerHeight < sh * cfg.min_window_ratio;
      if (small && !splitFlag && !isFull()) log('split_screen', { window: `${root.outerWidth}x${root.outerHeight}`, screen: `${sw}x${sh}` });
      splitFlag = small;
      const dev = root.outerWidth - root.innerWidth > 200 || root.outerHeight - root.innerHeight > 250;
      if (dev && !devFlag) log('devtools', { outer: `${root.outerWidth}x${root.outerHeight}`, inner: `${root.innerWidth}x${root.innerHeight}` });
      devFlag = dev;
    }, 2000);

    // second tab of the same test
    let bc = null;
    if ('BroadcastChannel' in root) {
      bc = new BroadcastChannel('tiu-proctor');
      bc.onmessage = (m) => { if (m.data && m.data.hello && m.data.id !== S.id) { log('second_tab'); bc.postMessage({ here: true, id: S.id }); } else if (m.data && m.data.here && m.data.id !== S.id) log('second_tab'); };
      bc.postMessage({ hello: true, id: S.id });
    }
    if (screen.isExtended) log('second_screen');

    // ---------------- webcam
    let faceTimer = null;
    async function startCamera() {
      if (cfg.webcam === 'off') return { ok: true };
      try {
        stream = await navigator.mediaDevices.getUserMedia({ video: { width: 320, height: 240, facingMode: 'user' }, audio: false });
      } catch (e) {
        log('camera_denied', { error: e.name });
        return { ok: cfg.webcam !== 'required', error: e.name };
      }
      video = document.createElement('video');
      video.muted = true; video.playsInline = true; video.autoplay = true; video.srcObject = stream; video.className = 'proctor-cam';
      if (opts.mediaBox) opts.mediaBox.append(video);
      await video.play().catch(() => {});
      stream.getVideoTracks().forEach((t) => { t.onended = () => log('camera_off'); t.onmute = () => log('camera_off', { muted: true }); });
      let fa = null;
      try { fa = await loadFaceApi(vendor); } catch (e) { log('camera_off', { detector: 'yuklanmadi' }); }
      let noFaceSince = null, noFaceLogged = false, multiLogged = false, darkLogged = false;
      const opt = fa ? new fa.TinyFaceDetectorOptions({ inputSize: 224, scoreThreshold: 0.45 }) : null;
      const lum = document.createElement('canvas'); lum.width = 32; lum.height = 24;
      const tick = async () => {
        if (stopped || !video.videoWidth) return;
        // camera covered: mean luminance of a tiny frame
        const g = lum.getContext('2d', { willReadFrequently: true }); g.drawImage(video, 0, 0, 32, 24);
        const px = g.getImageData(0, 0, 32, 24).data; let sum = 0; for (let i = 0; i < px.length; i += 4) sum += px[i] + px[i + 1] + px[i + 2];
        const dark = sum / (px.length / 4) / 3 < 18;
        if (dark && !darkLogged) log('camera_dark', null, true); darkLogged = dark;
        if (!opt) return;
        let n = 0;
        try { n = (await fa.detectAllFaces(video, opt)).length; } catch (e) { return; }
        if (n === 0) {
          noFaceSince = noFaceSince || Date.now();
          if (!noFaceLogged && Date.now() - noFaceSince >= cfg.no_face_grace_s * 1000) { noFaceLogged = true; log('no_face', null, true); }
        } else {
          if (noFaceLogged) log('face_back', { absent_s: Math.round((Date.now() - noFaceSince) / 1000) });
          noFaceSince = null; noFaceLogged = false;
        }
        if (n > 1 && !multiLogged) log('multi_face', { faces: n }, true);
        multiLogged = n > 1;
        if (opts.onFaces) opts.onFaces(n);
      };
      faceTimer = setInterval(tick, cfg.face_check_interval_s * 1000);
      return { ok: true, video };
    }

    // ---------------- microphone (level only, nothing recorded)
    let micTimer = null, micStream = null;
    async function startMic() {
      if (cfg.microphone === 'off') return { ok: true };
      try { micStream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true }, video: false }); }
      catch (e) { log('mic_denied', { error: e.name }); return { ok: cfg.microphone !== 'required', error: e.name }; }
      audioCtx = new (root.AudioContext || root.webkitAudioContext)();
      const an = audioCtx.createAnalyser(); an.fftSize = 1024;
      audioCtx.createMediaStreamSource(micStream).connect(an);
      const buf = new Float32Array(an.fftSize);
      let loudSince = null, logged = false;
      micTimer = setInterval(() => {
        an.getFloatTimeDomainData(buf);
        let s = 0; for (const v of buf) s += v * v;
        const rms = Math.sqrt(s / buf.length);
        if (rms > cfg.voice_threshold) {
          loudSince = loudSince || Date.now();
          if (!logged && Date.now() - loudSince >= cfg.voice_min_s * 1000) { logged = true; log('voice', { level: +rms.toFixed(3) }, true); }
        } else if (loudSince && Date.now() - loudSince > 1500) { loudSince = null; logged = false; }
      }, 250);
      return { ok: true };
    }

    function stop() {
      stopped = true;
      listeners.forEach(([t, ev, fn, o]) => t.removeEventListener(ev, fn, o));
      clearInterval(geom); clearInterval(faceTimer); clearInterval(micTimer); clearTimeout(awayTimer);
      if (bc) bc.close();
      [stream, micStream].forEach((st) => st && st.getTracks().forEach((t) => t.stop()));
      if (audioCtx) audioCtx.close().catch(() => {});
      if (video) video.remove();
      if (isFull() && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }

    async function finish(reason, result) {
      if (!stopped && !autoDone) await log(reason === 'submit' ? 'submit' : 'auto_submit', { reason });
      await queue;
      stop();
      const res = Object.assign({}, result, { finish_reason: reason, finished_at: new Date().toISOString(), duration_s: Math.round((Date.now() - S.t0) / 1000) });
      const report = {
        schema: 'tiu-proctor-report/1',
        session: S.id, module: S.module, attempt: S.attempt, student: S.student,
        started_at: S.started_at, config: S.config, item_order: S.order,
        environment: { user_agent: navigator.userAgent, screen: `${screen.width}x${screen.height}`, timezone: Intl.DateTimeFormat().resolvedOptions().timeZone, language: navigator.language },
        events: S.events, answers: S.answers, result: res,
        summary: Object.entries(S.events.reduce((a, e) => ((a[e.type] = (a[e.type] || 0) + 1), a), {})).map(([type, n]) => ({ type, label: label(type), count: n })),
        risk: risk(S.events),
      };
      report.chain = { algo: S.chain.algo, genesis: S.chain.genesis, head: await sha256(head + JSON.stringify(res)) };
      localStorage.removeItem(STORE);
      return report;
    }

    async function requestFullscreen() {
      const el = document.documentElement;
      const f = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!f) return false;
      try { await f.call(el); return true; } catch (e) { return false; }
    }

    if (resume) log('session_resume'); else { log('session_start', { student: S.student }); log('consent'); }
    const cam = await startCamera();
    const mic = await startMic();
    if (cam.video && !resume) setTimeout(() => log('reference_photo', null, true), 1200);
    persist();

    return {
      state: S, log, finish, stop, requestFullscreen, isFull, camera: cam, microphone: mic,
      elapsed: () => Math.round((Date.now() - S.t0) / 1000),
      violations,
      saveAnswer(id, ok, raw) { S.answers[id] = { ok, raw, t: Math.round((Date.now() - S.t0) / 1000) }; log('answer_saved', { item: id }); },
    };
  }

  const pending = (module) => { try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); return s && (!module || s.module === module) ? s : null; } catch (e) { return null; } };

  root.Proctor = { defaults, EVENTS, config, start, verify, risk, label, pending, sha256 };
})(window);
