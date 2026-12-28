/* Free in-browser proctoring for the thematic control (mavzuviy nazorat).
 *
 * What it does (all on the student's device, no paid service, no video upload):
 *   - full-screen enforcement, tab/window switch and focus-loss logging (with durations)
 *   - copy / cut / paste / right-click / print / dev-tools shortcut blocking and logging
 *   - split-screen (window shrink), second monitor and second-tab detection
 *   - optional webcam with in-browser face detection (vendored face-api.js, TinyFaceDetector):
 *     no face, several faces, camera covered/turned off; small snapshots only at those moments
 *   - a phone visible in the camera frame, and looking down / aside for long: MediaPipe models in
 *     a Web Worker (proctor-worker.js, vendored in vendor/mediapipe), also only on this device
 *   - optional microphone voice-activity detection (Web Audio, nothing is recorded)
 *   - the attempt survives a page reload: the clock keeps running and the reload is logged
 *   - every event is chained with SHA-256 (hash of previous hash + event), so an edited report
 *     fails verification on the teacher page
 *   - optional live sink: if window.LMS_PROCTOR_ENDPOINT is set, each event is POSTed there
 *
 * Honest limits: the camera sees only what is in its frame: a phone below the desk or behind the
 * laptop, a second computer or a person whispering outside the microphone range stay unseen. The system deters and flags; the teacher decides.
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
    detect_phone: true,           // a phone visible in the camera frame
    detect_gaze: true,            // looking down / aside for long (recorded, not a serious violation)
    look_down_s: 12,              // continuous seconds; looking at one's own notes is normal, so this is only a record
    look_aside_s: 8,
    phone_snapshots: 10,          // own snapshot budgets, on top of max_snapshots
    look_snapshots: 6,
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
    fullscreen_unsupported: [0, 'Qurilma to\'liq ekranni qo\'llamaydi (masalan, iPhone)'],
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
    phone: [6, 'Kadrda telefon ko\'rindi'],
    phone_gone: [0, 'Telefon kadrdan chiqdi'],
    look_down: [0, 'Uzoq pastga qaradi'],
    look_aside: [1, 'Uzoq chetga qaradi'],
    look_back: [0, 'Yana ekranga qaradi'],
    detector_ready: [0, 'Telefon va nigoh nazorati ishga tushdi'],
    detector_off: [0, 'Telefon va nigoh nazorati ishlamadi (qurilma yoki internet)'],
    mic_denied: [3, 'Mikrofonga ruxsat berilmadi'],
    voice: [2, 'Ovoz / gapirish aniqlandi'],
    answer_saved: [0, 'Javob saqlandi'],
    warning_shown: [0, 'Talabaga ogohlantirish ko\'rsatildi'],
    auto_submit: [0, 'Avtomatik topshirildi'],
    submit: [0, 'Test topshirildi'],
  };
  const SERIOUS = 2;
  // browser bars and the notch take a part of a phone's height; half a screen is still well below this
  const MOBILE_RATIO = 0.65;

  // Phones and tablets (iPadOS reports itself as a Mac with a touch screen).
  const isMobile = () => /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) || (/Macintosh/.test(navigator.userAgent) && navigator.maxTouchPoints > 1);
  // iPhone browsers have no full screen for a page (only for a video), and many in-app browsers
  // switch it off. There the exam runs without it; everything else is still watched.
  function fullscreenSupported() {
    const el = document.documentElement;
    const flag = document.fullscreenEnabled !== undefined ? document.fullscreenEnabled : document.webkitFullscreenEnabled;
    return !!(el.requestFullscreen || el.webkitRequestFullscreen) && flag !== false;
  }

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
  // Report format 2 (chain.v = 2): canonical JSON with object keys sorted at every level,
  // so a copy that went through PostgreSQL jsonb (which reorders keys) still verifies
  // (TECH-01); a snapshot enters the chain by its own SHA-256 (snap_h), so dropping the
  // picture to save space does not break the chain (TECH-13).
  const CHAIN_V = 2;
  function canonJSON(v) {
    if (v === null || typeof v !== 'object') return JSON.stringify(v === undefined ? null : v);
    if (Array.isArray(v)) return '[' + v.map((x) => (x === undefined ? 'null' : canonJSON(x))).join(',') + ']';
    return '{' + Object.keys(v).filter((k) => v[k] !== undefined).sort().map((k) => JSON.stringify(k) + ':' + canonJSON(v[k])).join(',') + '}';
  }
  const canon2 = (e) => canonJSON({ i: e.i, t: e.t, type: e.type, data: e.data || null, snap: e.snap_h || null });
  // format 1 (reports made before format 2): insertion order; snapshot_len keeps the length of a dropped picture
  const canon1 = (e, data) => JSON.stringify({ i: e.i, t: e.t, type: e.type, data: data === undefined ? e.data || null : data, snap: e.snapshot ? e.snapshot.length : e.snapshot_len || 0 });
  const canon = (e, v) => (v >= 2 ? canon2(e) : canon1(e));

  // Format-1 reports stored in jsonb lost their key order. The original order is recovered
  // by trying the key permutations of each (small) object; capped so it cannot run away.
  function* orders(v, budget) {
    if (v === null || typeof v !== 'object') { yield v; return; }
    if (Array.isArray(v)) {
      const rec = function* (i, acc) { if (i === v.length) { yield acc.slice(); return; } for (const x of orders(v[i], budget)) { acc.push(x); yield* rec(i + 1, acc); acc.pop(); } };
      yield* rec(0, []); return;
    }
    const keys = Object.keys(v);
    const perms = function* (arr) { if (arr.length <= 1) { yield arr; return; } for (let i = 0; i < arr.length; i++) for (const p of perms(arr.slice(0, i).concat(arr.slice(i + 1)))) yield [arr[i]].concat(p); };
    for (const ks of keys.length <= 6 ? perms(keys) : [keys]) {
      const rec = function* (i, obj) {
        if (budget.n-- <= 0) return;
        if (i === ks.length) { yield Object.assign({}, obj); return; }
        for (const x of orders(v[ks[i]], budget)) { obj[ks[i]] = x; yield* rec(i + 1, obj); delete obj[ks[i]]; }
      };
      yield* rec(0, {});
    }
  }
  // the order in which this code built the result object, for format-1 results
  const SNAP_TYPES = new Set(['reference_photo', 'tab_visible', 'camera_dark', 'no_face', 'multi_face', 'voice']);
  const RESULT_ORDER = ['score', 'total', 'percent', 'passed', 'answered', 'items', 'graded_by', 'finish_reason', 'finished_at', 'duration_s'];
  const inOrder = (o) => { const out = {}; RESULT_ORDER.filter((k) => k in o).forEach((k) => { out[k] = o[k]; }); Object.keys(o).filter((k) => !(k in out)).forEach((k) => { out[k] = o[k]; }); return out; };

  async function verify(report) {
    const chain = report.chain || {};
    const v = chain.v || 1;
    let prev = chain.genesis, reordered = false;
    const unchecked = [];
    for (const e of report.events || []) {
      if (v >= 2) {
        if (e.snapshot && e.snap_h !== (await sha256(e.snapshot))) return { ok: false, broken_at: e.i };
        if ((await sha256(prev + canon2(e))) !== e.h) return { ok: false, broken_at: e.i };
      } else if ((await sha256(prev + canon1(e))) !== e.h) {
        let found = false;
        if (e.data && typeof e.data === 'object') {
          const budget = { n: 2000 };
          for (const d of orders(e.data, budget)) { if ((await sha256(prev + canon1(e, d))) === e.h) { found = true; break; } }
        }
        if (!found && report.snapshots_dropped && !e.snapshot && !e.snapshot_len && SNAP_TYPES.has(e.type)) {
          // an old server dropped this picture without keeping its length: this one event cannot be checked
          unchecked.push(e.i); prev = e.h; continue;
        }
        if (!found) return { ok: false, broken_at: e.i };
        reordered = true;
      }
      prev = e.h;
    }
    const res = report.result || null;
    let ok;
    if (v >= 2) ok = (await sha256(prev + canonJSON(res))) === chain.head;
    else {
      ok = (await sha256(prev + JSON.stringify(res))) === chain.head;
      if (!ok && res && typeof res === 'object') {
        ok = (await sha256(prev + JSON.stringify(inOrder(res)))) === chain.head;
        if (!ok) { const budget = { n: 5000 }; for (const r of orders(res, budget)) { if ((await sha256(prev + JSON.stringify(r))) === chain.head) { ok = true; break; } } }
        if (ok) reordered = true;
      }
    }
    return { ok, broken_at: ok ? null : 'result', reordered, unchecked, format: v };
  }

  function risk(events) {
    // looking aside is weak evidence: however often it happens, it adds at most 3 points
    let score = 0, aside = 0;
    for (const e of events) { const w = (EVENTS[e.type] || [0])[0]; if (e.type === 'look_aside') aside += w; else score += w; }
    score += Math.min(aside, 3);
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

  // ------------------------------------------------------------ phone and gaze (pure logic, tested in node)
  // A phone counts when it is seen in 2 of the last 3 checks, or once very clearly. It is
  // reported once per appearance and not again within a minute, so a flickering detection
  // cannot use up the student's violation limit.
  function phoneTracker() {
    const SEEN = 0.35, CLEAR = 0.6, QUIET_MS = 60000;
    let last = [], since = null, misses = 0, reportedAt = -Infinity;
    return (score, now) => {
      last = last.concat(score >= SEEN).slice(-3);
      if (since !== null) {
        misses = score >= SEEN ? 0 : misses + 1;
        if (misses < 3) return null;
        const seen = Math.round((now - since) / 1000);
        since = null; last = [];
        return { type: 'phone_gone', visible_s: seen };
      }
      if (!(score >= CLEAR || last.filter(Boolean).length >= 2) || score < SEEN || now - reportedAt < QUIET_MS) return null;
      since = now; reportedAt = now; misses = 0;
      return { type: 'phone' };
    };
  }

  // Direction of look = head angle plus eye angle, relative to how this student normally sits
  // (median of the first poses), because the camera may stand below, above or beside the screen.
  // pose = null means no face was found: with the head bent low the face is often lost, so
  // "down" continues through it; otherwise a missing face is the no_face event's business.
  function gazeTracker(cfg) {
    const SIDE = 30, DOWN = 22, CALIBRATE = 8, LOST_MS = 20000;
    const first = [];
    let base = null, dir = null, since = null, reported = false, ok = 0, lostAt = null;
    const median = (a) => a.slice().sort((x, y) => x - y)[Math.floor(a.length / 2)];
    const clamp = (x, lo, hi) => Math.max(lo, Math.min(hi, x));
    const close = (now) => {
      const r = reported ? { type: 'look_back', from: dir, away_s: Math.round((now - since) / 1000) } : null;
      dir = null; since = null; reported = false; ok = 0;
      return r;
    };
    const step = (pose, now) => {
      let d = null;
      if (!pose) {
        lostAt = lostAt === null ? now : lostAt;
        if (dir !== 'down' || now - lostAt > LOST_MS) return dir ? close(lostAt) : null;
        d = 'down';
      } else {
        lostAt = null;
        const x = pose.yaw + 35 * pose.eye_side, y = pose.pitch - 20 * pose.eye_down;
        if (!base) {
          first.push([x, y]);
          if (first.length < CALIBRATE) return null;
          base = [clamp(median(first.map((p) => p[0])), -20, 20), clamp(median(first.map((p) => p[1])), -25, 15)];
        }
        if (y - base[1] < -DOWN) d = 'down'; else if (Math.abs(x - base[0]) > SIDE) d = 'aside';
      }
      if (!d) { ok++; return dir && ok >= 2 ? close(now) : null; } // one glance at the screen does not end it
      ok = 0;
      if (!dir) { dir = d; since = now; }
      else if (d !== dir && !reported) dir = d; // still one look away; the report names the latest direction
      if (!reported && now - since >= (dir === 'down' ? cfg.look_down_s : cfg.look_aside_s) * 1000) { reported = true; return { type: 'look_' + dir, looked_s: Math.round((now - since) / 1000) }; }
      return null;
    };
    return { step, end: (now) => (dir ? close(now) : null), isDown: () => dir === 'down' };
  }

  const VISION_FILES = ['vision_bundle.js', 'vision_wasm_internal.js', 'vision_wasm_internal.wasm', 'model/efficientdet_lite0_int8.tflite', 'model/face_landmarker.task'];
  const vendorBase = () => (root.LMS_VENDOR_BASE || 'vendor').replace(/\/$/, '');
  // called on the rules page: the models (about 12 MB) are in the browser cache when the test starts
  let preloaded = false;
  function preload(cfg) {
    if (preloaded || !cfg || cfg.webcam === 'off' || !(cfg.detect_phone || cfg.detect_gaze)) return;
    preloaded = true;
    VISION_FILES.forEach((f) => fetch(`${vendorBase()}/mediapipe/${f}`, { priority: 'low' }).then((r) => r.arrayBuffer()).catch(() => { preloaded = false; }));
  }

  // ------------------------------------------------------------ session
  const STORE = 'tiu-proctor-active-v1';

  async function start(opts) {
    const cfg = Object.assign({}, defaults, opts.config || {});
    const vendor = vendorBase() + '/face-api';
    const resume = opts.resume || null;
    const S = resume || {
      id: Math.random().toString(36).slice(2) + Date.now().toString(36),
      module: opts.module, attempt: opts.attempt, student: opts.student,
      started_at: new Date().toISOString(), t0: Date.now(), config: cfg,
      events: [], answers: {}, order: opts.order || null, snapshots: 0,
    };
    // a session resumed from before format 2 keeps hashing the old way (no chain.v)
    S.chain = S.chain || { v: CHAIN_V, algo: root.crypto && root.crypto.subtle ? 'SHA-256' : 'FNV-1a (xavfsiz bo\'lmagan kontekst)', genesis: null };
    const V = S.chain.v || 1;
    if (!S.chain.genesis) S.chain.genesis = await sha256(S.id + S.module + S.started_at);
    let head = S.events.length ? S.events[S.events.length - 1].h : S.chain.genesis;
    let queue = Promise.resolve();
    let stopped = false;
    const listeners = [];
    const on = (t, ev, fn, o) => { t.addEventListener(ev, fn, o); listeners.push([t, ev, fn, o]); };
    const dropSnapshot = (x) => { if (x.snapshot) { x.snapshot_len = x.snapshot.length; delete x.snapshot; } };
    const persist = () => { try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e) { /* quota: snapshots dropped, their hash stays */ S.events.forEach(dropSnapshot); try { localStorage.setItem(STORE, JSON.stringify(S)); } catch (e2) { /* ignore */ } } };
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
      if (withSnap) { const sn = typeof withSnap === 'string' ? withSnap : snapshot(); if (sn) e.snapshot = sn; }
      S.events.push(e);
      queue = queue.then(async () => { if (V >= 2 && e.snapshot) e.snap_h = await sha256(e.snapshot); e.h = await sha256(head + canon(e, V)); head = e.h; persist(); });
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
    const mobile = isMobile();
    // the browser's own permission question takes the focus away: that is not the student leaving
    let starting = true;
    let hiddenAt = null, blurAt = null, awayTimer = null;
    // a phone freezes timers in the background, so the length of the absence is checked on return too
    const awayCheck = (d) => { if (cfg.away_autosubmit_s > 0 && d !== null && d >= cfg.away_autosubmit_s) autoSubmit('away'); };
    const awayStart = () => { if (cfg.away_autosubmit_s > 0 && !awayTimer) awayTimer = setTimeout(() => autoSubmit('away'), cfg.away_autosubmit_s * 1000); };
    const awayEnd = () => { clearTimeout(awayTimer); awayTimer = null; };
    on(document, 'visibilitychange', () => {
      if (starting) return;
      if (document.hidden) { hiddenAt = Date.now(); log('tab_hidden'); awayStart(); }
      else {
        const d = hiddenAt ? Math.round((Date.now() - hiddenAt) / 1000) : null; hiddenAt = null; awayEnd();
        log('tab_visible', { away_s: d }, true); awayCheck(d);
        if (!stopped) { wakeCamera(); keepAwake(); }
      }
    });
    on(root, 'blur', () => { if (document.hidden || starting) return; blurAt = Date.now(); log('focus_lost'); awayStart(); });
    on(root, 'focus', () => { if (blurAt === null) return; const d = Math.round((Date.now() - blurAt) / 1000); blurAt = null; awayEnd(); log('focus_back', { away_s: d }); awayCheck(d); });
    const block = (type) => (ev) => { if (ev.target && ev.target.closest && ev.target.closest('[data-proctor-allow]')) return; if (cfg.block_copy_paste) ev.preventDefault(); log(type); };
    on(document, 'copy', block('copy'), true);
    on(document, 'cut', block('cut'), true);
    on(document, 'paste', block('paste'), true);
    on(document, 'contextmenu', (ev) => { if (cfg.block_context_menu) ev.preventDefault(); if (!mobile) log('context_menu'); /* on a phone it is just a long press */ }, true);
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
    let splitFlag = false, devFlag = false, smallTicks = 0;
    const typing = () => { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName); };
    const geom = setInterval(() => {
      let sw = screen.availWidth || screen.width, sh = screen.availHeight || screen.height;
      let small;
      if (mobile) {
        // iOS keeps the portrait screen size after rotation, and the on-screen keyboard shrinks the
        // window: compare long side with long side, never while typing, and twice in a row
        if (typing()) { smallTicks = 0; return; }
        const w = root.outerWidth, ht = root.outerHeight;
        if (!w || !ht) return;
        if ((w > ht) !== (sw > sh)) {
          const sl = Math.max(sw, sh), ss = Math.min(sw, sh);
          const upright = Math.max(w, ht) >= sl * cfg.min_window_ratio; // whole screen, only turned
          if (upright) [sw, sh] = w > ht ? [sl, ss] : [ss, sl];
        }
        smallTicks = w < sw * cfg.min_window_ratio || ht < sh * MOBILE_RATIO ? smallTicks + 1 : 0;
        small = smallTicks >= 2;
      } else small = root.outerWidth < sw * cfg.min_window_ratio || root.outerHeight < sh * cfg.min_window_ratio;
      if (small && !splitFlag && !isFull()) log('split_screen', { window: `${root.outerWidth}x${root.outerHeight}`, screen: `${sw}x${sh}` });
      splitFlag = small;
      if (mobile) return; // no dev tools on a phone; zoom and the keyboard would look like them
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
    async function openCamera() {
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw Object.assign(new Error('no camera API'), { name: 'NoCameraAPI' });
      const st = await navigator.mediaDevices.getUserMedia({ video: { width: 640, height: 480, facingMode: 'user' }, audio: false });
      st.getVideoTracks().forEach((t) => {
        // phones stop or mute the camera whenever the page is in the background; that absence is
        // already logged as tab_hidden, so only a camera lost while the test is on screen counts
        t.onended = () => { if (!document.hidden) log('camera_off'); };
        t.onmute = () => setTimeout(() => { if (t.muted && t.readyState === 'live' && !document.hidden) log('camera_off', { muted: true }); }, 1500);
      });
      return st;
    }
    // back from the background: the picture may be frozen or the camera gone
    let waking = false;
    async function wakeCamera() {
      if (!video || waking) return;
      waking = true;
      try {
        if (!stream.getVideoTracks().some((t) => t.readyState === 'live')) {
          const st = await openCamera();
          if (stopped) { st.getTracks().forEach((t) => t.stop()); return; }
          stream = st; video.srcObject = st;
        }
        await video.play().catch(() => {});
      } catch (e) { log('camera_off', { error: e.name }); } finally { waking = false; }
    }
    async function startCamera() {
      if (cfg.webcam === 'off') return { ok: true };
      try {
        stream = await openCamera();
      } catch (e) {
        log('camera_denied', { error: e.name });
        return { ok: cfg.webcam !== 'required', error: e.name };
      }
      video = document.createElement('video');
      video.muted = true; video.playsInline = true; video.setAttribute('playsinline', ''); video.autoplay = true; video.srcObject = stream; video.className = 'proctor-cam';
      if (opts.mediaBox) opts.mediaBox.append(video);
      await video.play().catch(() => {});
      let fa = null;
      try { fa = await loadFaceApi(vendor); } catch (e) { log('camera_off', { detector: 'yuklanmadi' }); }
      let noFaceSince = null, noFaceLogged = false, multiLogged = false, darkLogged = false;
      const vision = startVision();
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
        // a face bent over paper is often missed by the small detector but found by the landmark model
        if (n === 0 && vision.seesFace()) n = 1;
        const grace = vision.isDown() ? Math.max(cfg.no_face_grace_s, 20) : cfg.no_face_grace_s;
        if (n === 0) {
          noFaceSince = noFaceSince || Date.now();
          if (!noFaceLogged && Date.now() - noFaceSince >= grace * 1000) { noFaceLogged = true; log('no_face', null, true); }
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

    // ---------------- phone and gaze, in a worker; the test goes on without them if they cannot run
    let visTimer = null, worker = null, gaze = null;
    function startVision() {
      let faceAt = -Infinity;
      const api = { seesFace: () => performance.now() - faceAt < 3000, isDown: () => !!(gaze && gaze.isDown()) };
      if (!cfg.detect_phone && !cfg.detect_gaze) return api;
      const off = (why) => { if (!worker) return; clearInterval(visTimer); worker.terminate(); worker = null; endLook(); log('detector_off', { error: String(why).slice(0, 120) }); };
      const seen = phoneTracker();
      gaze = cfg.detect_gaze ? gazeTracker(cfg) : null;
      const shot = document.createElement('canvas'); // the very frame being checked, for the snapshot
      let ready = false, busyAt = null, n = 0, slow = 1;
      const picture = (kind, box) => {
        const used = kind + '_snaps';
        if ((S[used] || 0) >= cfg[kind + '_snapshots']) return false;
        S[used] = (S[used] || 0) + 1;
        if (box) { const g = shot.getContext('2d'); g.strokeStyle = '#ff2d20'; g.lineWidth = 2; g.strokeRect(box[0] * shot.width, box[1] * shot.height, box[2] * shot.width, box[3] * shot.height); }
        return shot.toDataURL('image/jpeg', 0.7);
      };
      const onResult = (r) => {
        const now = performance.now();
        slow = r.ms > 800 ? 3 : r.ms > 400 ? 2 : 1; // weak phone: check less often
        if (r.faces) faceAt = now;
        if (r.phone) {
          const ev = seen(r.phone.score, now);
          if (ev && ev.type === 'phone') log('phone', { score: r.phone.score }, picture('phone', r.phone.box));
          else if (ev) log(ev.type, { visible_s: ev.visible_s });
        }
        if (gaze) {
          const ev = gaze.step(r.pose, now);
          if (ev && ev.type === 'look_back') log('look_back', { from: ev.from, away_s: ev.away_s });
          else if (ev) log(ev.type, { looked_s: ev.looked_s }, picture('look'));
        }
      };
      try { worker = new Worker(root.LMS_PROCTOR_WORKER || 'js/proctor-worker.js'); } catch (e) { log('detector_off', { error: e.name }); return api; }
      worker.onerror = (e) => { e.preventDefault(); off(e.message || 'worker'); };
      worker.onmessage = (m) => {
        if (stopped || !worker) return;
        if (m.data.error) return off(m.data.error);
        if (m.data.ready) { ready = true; log('detector_ready'); return; }
        busyAt = null; onResult(m.data.result);
      };
      worker.postMessage({ init: true });
      visTimer = setInterval(async () => {
        if (stopped || !ready || !worker || document.hidden || !video.videoWidth) return;
        if (busyAt !== null) { if (performance.now() - busyAt > 60000) off('javob yo\'q'); return; }
        if (n++ % slow) return;
        busyAt = performance.now();
        try {
          shot.width = 320; shot.height = Math.round((320 * video.videoHeight) / video.videoWidth);
          shot.getContext('2d').drawImage(video, 0, 0, shot.width, shot.height);
          const frame = await createImageBitmap(video);
          if (worker) worker.postMessage({ frame, face: true, phone: !!cfg.detect_phone }, [frame]); else frame.close();
        } catch (e) { busyAt = null; }
      }, cfg.face_check_interval_s * 1000);
      return api;
    }
    // the length of a look away that is still going on when the test ends is recorded too
    function endLook() { const ev = gaze && gaze.end(performance.now()); if (ev) log('look_back', { from: ev.from, away_s: ev.away_s, ended: true }); }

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

    // a phone that dims and locks while the student is thinking would count as leaving the test
    let wake = null;
    async function keepAwake() {
      if (!navigator.wakeLock || document.hidden) return;
      try { const w = await navigator.wakeLock.request('screen'); if (stopped) w.release(); else wake = w; } catch (e) { /* battery saver: not granted */ }
    }

    function stop() {
      stopped = true;
      if (wake) wake.release().catch(() => {});
      listeners.forEach(([t, ev, fn, o]) => t.removeEventListener(ev, fn, o));
      clearInterval(geom); clearInterval(faceTimer); clearInterval(visTimer); clearInterval(micTimer); clearTimeout(awayTimer);
      if (bc) bc.close();
      if (worker) { worker.terminate(); worker = null; }
      [stream, micStream].forEach((st) => st && st.getTracks().forEach((t) => t.stop()));
      if (audioCtx) audioCtx.close().catch(() => {});
      if (video) video.remove();
      if (isFull() && document.exitFullscreen) document.exitFullscreen().catch(() => {});
    }

    async function finish(reason, result) {
      if (!stopped) endLook();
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
      report.chain = Object.assign(V >= 2 ? { v: V } : {}, { algo: S.chain.algo, genesis: S.chain.genesis, head: await sha256(head + (V >= 2 ? canonJSON(res) : JSON.stringify(res))) });
      localStorage.removeItem(STORE);
      return report;
    }

    let fsOk = fullscreenSupported(), fsFails = 0;
    const noFullscreen = (why) => { fsOk = false; if (cfg.fullscreen) log('fullscreen_unsupported', { reason: why }); };
    async function requestFullscreen() {
      const el = document.documentElement;
      const f = el.requestFullscreen || el.webkitRequestFullscreen;
      if (!f) return false;
      try { await f.call(el); return true; } catch (e) {
        // some in-app phone browsers offer full screen and then refuse it: do not lock the student out
        if (mobile && ++fsFails >= 2 && fsOk) noFullscreen(e.name);
        return false;
      }
    }

    if (resume) log('session_resume'); else { log('session_start', { student: S.student }); log('consent'); }
    const cam = await startCamera();
    const mic = await startMic();
    starting = false;
    if (document.hidden) { hiddenAt = Date.now(); log('tab_hidden'); awayStart(); }
    if (cam.ok && mic.ok) { if (!fsOk) noFullscreen('yo\'q'); keepAwake(); }
    if (cam.video && !resume) setTimeout(() => log('reference_photo', null, true), 1200);
    persist();

    return {
      state: S, log, finish, stop, requestFullscreen, isFull, needsFullscreen: () => cfg.fullscreen && fsOk && !isFull(), camera: cam, microphone: mic,
      elapsed: () => Math.round((Date.now() - S.t0) / 1000),
      violations,
      saveAnswer(id, ok, raw) { S.answers[id] = { ok, raw, t: Math.round((Date.now() - S.t0) / 1000) }; log('answer_saved', { item: id }); },
    };
  }

  const pending = (module) => { try { const s = JSON.parse(localStorage.getItem(STORE) || 'null'); return s && (!module || s.module === module) ? s : null; } catch (e) { return null; } };

  // fits a report into maxBytes (UTF-8 JSON) by dropping snapshots, newest first, the
  // reference photo last; their hashes stay, so the chain still verifies (TECH-06)
  function fitReport(report, maxBytes) {
    const size = (r) => new Blob([JSON.stringify(r)]).size;
    if (size(report) <= maxBytes) return report;
    const r = Object.assign({}, report, { events: report.events.map((e) => Object.assign({}, e)), snapshots_dropped: true });
    const withSnap = r.events.filter((e) => e.snapshot).sort((a, b) => (a.type === 'reference_photo') - (b.type === 'reference_photo') || b.i - a.i);
    for (const e of withSnap) { e.snapshot_len = e.snapshot.length; delete e.snapshot; if (size(r) <= maxBytes) break; }
    return r;
  }

  // "looked away" totals for the teacher: {look_down: {n, s}, look_aside: {n, s}}
  function lookTotals(events) {
    const out = { look_down: { n: 0, s: 0 }, look_aside: { n: 0, s: 0 } };
    for (const e of events) {
      if (out[e.type]) out[e.type].n++;
      else if (e.type === 'look_back' && e.data && out['look_' + e.data.from]) out['look_' + e.data.from].s += e.data.away_s || 0;
    }
    return out;
  }

  root.Proctor = { defaults, EVENTS, config, start, preload, phoneTracker, gazeTracker, lookTotals, verify, risk, label, pending, isMobile, fullscreenSupported, sha256, canonJSON, fitReport };
})(window);
