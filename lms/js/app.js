/* Staging LMS viewer. Static: reads the generated module packages from
 * content/modules/ and, when present locally, the restricted assessment from
 * restricted/build/ (never published). Progress is kept in localStorage, and on the
 * server for a logged-in student (api/student.js).
 *
 * Routes:
 *   #/                         modules
 *   #/m/M01                    module path (theory → video → visualization → exercise → feedback → next)
 *   #/m/M01/l/M01-ML-03        micro-lesson
 *   #/m/M01/lecture[/anchor]   full lecture (verbatim)
 *   #/m/M01/glossary
 *   #/m/M01/practice           module-end practice + independent work
 *   #/m/M01/test               thematic control (restricted build if available, else blueprint)
 *   #/m/M01/review             review recommendations per learning outcome
 *   #/proctor                  teacher: verify and review proctoring reports
 *   #/login #/register #/forgot   student account (when the server has accounts switched on)
 *   #/verify/<token> #/reset/<token>   links from the confirmation / reset e-mails
 *   #/profile                  the student's own progress and test history
 * (The QA + math errors report is in the teacher panel, admin.html, not here.)
 */
(function () {
  'use strict';
  const { h, mount } = Components;
  const BASE = (window.LMS_CONTENT_BASE || '../content/modules').replace(/\/$/, '');
  const RESTRICTED = (window.LMS_RESTRICTED_BASE || '../restricted/build').replace(/\/$/, '');
  const app = document.getElementById('app');
  const cache = {};

  // ------------------------------------------------------------ server (Vercel functions), when deployed
  // Without /api (static staging, local file server) everything works as before.
  let apiCfg;
  const apiConfig = () => (apiCfg ||= fetch('/api/public?action=config').then((r) => (r.ok ? r.json() : null)).then((c) => (c && c.api ? c : null)).catch(() => null));
  async function apiExam(action, body) {
    const r = await fetch(`/api/exam?action=${action}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const j = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));
    if (!r.ok) throw Object.assign(new Error(j.error || `HTTP ${r.status}`), { status: r.status });
    // when the answer arrived (monotonic clock): the exam timer counts from here (TECH-10)
    if (j && typeof j === 'object') Object.defineProperty(j, '_recv', { value: performance.now(), enumerable: false });
    return j;
  }

  // ------------------------------------------------------------ data
  async function getJSON(url, optional = false) {
    if (url in cache) return cache[url];
    const r = await fetch(url);
    if (!r.ok) { if (optional) return (cache[url] = null); throw new Error(`${url}: ${r.status}`); }
    return (cache[url] = await r.json());
  }
  async function getText(url) { if (url in cache) return cache[url]; const r = await fetch(url); if (!r.ok) throw new Error(`${url}: ${r.status}`); return (cache[url] = await r.text()); }

  async function loadModule(id) {
    const d = `${BASE}/${id}`;
    const [module, lessons, exercises, components, glossary, videos] = await Promise.all([
      getJSON(`${d}/module.json`), getJSON(`${d}/micro_lessons.json`), getJSON(`${d}/exercises.json`),
      getJSON(`${d}/interactive_components.json`), getJSON(`${d}/glossary.json`), getJSON(`${d}/video_segments.json`),
    ]);
    // the slide texts are needed only for slides without a rendered image (all modules have images now)
    const needText = lessons.lessons.some((l) => l.parts.some((p) => p.kind === 'slides' && p.frames.some((f) => !f.image && !f.video_only)));
    const slides = needText ? await getJSON(`${d}/slides_manifest.json`) : { frames: [] };
    const exById = Object.fromEntries(exercises.exercises.map((e) => [e.id, e]));
    const icById = Object.fromEntries((components.components || []).map((c) => [c.id, c]));
    const vidById = Object.fromEntries(videos.segments.map((v) => [v.video_id, v]));
    if (videos.full) vidById[videos.full.video_id] = videos.full;
    const slideById = Object.fromEntries((slides.frames || []).filter((f) => f.id).map((f) => [f.id, f]));
    const M = { id, dir: d, module, lessons: lessons.lessons, exercises: exercises.exercises, exById, icById, vidById, slideById, glossary: glossary.terms, videosLoaded: false };
    // videos attached by the teacher in the admin panel (stored in the database). Fetched in the background:
    // pages render at once and video slots fill in when the answer arrives (a cold database no longer blocks the page).
    M.baseVideos = Object.assign({}, vidById);
    loadVideos(M);
    return M;
  }
  // Teacher videos from the database, refreshed when older than 20 seconds, so a video attached
  // while a student's tab is open appears on the next page change without a reload.
  function loadVideos(M) {
    M.videosAt = Date.now();
    const p = apiConfig().then((c) => (c ? fetch(`/api/public?action=videos&module=${M.id}`).then((r) => (r.ok ? r.json() : Promise.reject(new Error('HTTP ' + r.status)))).then((j) => j.videos) : []))
      .then((list) => {
        const by = Object.assign({}, M.baseVideos);
        for (const v of list || []) by[v.video_id] = Object.assign({}, by[v.video_id], { video_id: v.video_id, status: v.url ? 'ready' : 'error', url: v.url, kind: v.kind, title: v.title });
        M.vidById = by; M.videosLoaded = true; return M;
      })
      .catch((e) => { console.warn('videos', e); M.videosLoaded = true; M.videosAt = 0; return M; });
    M.videosReady = p;
    return p;
  }

  // ------------------------------------------------------------ progress
  // A guest's progress lives in localStorage (PKEY). A logged-in student's progress is the
  // server's (loaded with /api/student?action=me); every check and lesson visit is queued and
  // sent in small batches, and the queue survives a reload or a lost connection.
  const PKEY = 'tiu-lms-progress-v1';
  const QKEY = 'tiu-lms-progress-queue-v1';
  const readJSON = (k, d) => { try { return JSON.parse(localStorage.getItem(k) || 'null') ?? d; } catch (e) { return d; } };
  const progress = readJSON(PKEY, {});
  let account = null; // {student, ...} when logged in
  const save = () => { if (!account) try { localStorage.setItem(PKEY, JSON.stringify(progress)); } catch (e) { /* storage full */ } };
  function record(exId, ok) {
    const p = progress[exId] || { attempts: 0, correct: false, first: null };
    p.attempts++; if (p.first === null) p.first = ok; p.correct = p.correct || ok;
    progress[exId] = p; save();
    queueEvent({ key: exId, ok: !!ok });
  }
  function markVisit(lid) {
    const k = 'visit:' + lid;
    if (progress[k]) return;
    progress[k] = true; save();
    queueEvent({ key: k });
  }
  let flushTimer = null, flushing = false;
  function queueEvent(e) {
    if (!account) return;
    const q = readJSON(QKEY, null);
    const list = q && q.email === account.student.email ? q.events : [];
    list.push(e);
    try { localStorage.setItem(QKEY, JSON.stringify({ email: account.student.email, events: list.slice(-2000) })); } catch (x) { /* ignore */ }
    clearTimeout(flushTimer); flushTimer = setTimeout(flushProgress, 1500);
  }
  async function flushProgress(keepalive = false) {
    if (!account || flushing || account.student.must_change_password) return;
    const q = readJSON(QKEY, null);
    if (!q || q.email !== account.student.email || !q.events.length) return;
    const batch = q.events.slice(0, 400);
    flushing = true;
    try {
      const r = await fetch('/api/student?action=progress', { method: 'POST', keepalive, headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ events: batch }) });
      if (r.status === 401) { account = null; drawAccount(); return; }
      if (!r.ok) throw new Error('HTTP ' + r.status);
      const now = readJSON(QKEY, null);
      if (now && now.email === q.email) localStorage.setItem(QKEY, JSON.stringify({ email: q.email, events: now.events.slice(batch.length) }));
      if (q.events.length > batch.length) setTimeout(flushProgress, 200);
    } catch (e) { clearTimeout(flushTimer); flushTimer = setTimeout(flushProgress, 30000); } finally { flushing = false; }
  }
  window.addEventListener('pagehide', () => flushProgress(true));
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden') flushProgress(true); });
  function useProgress(map) { for (const k of Object.keys(progress)) delete progress[k]; Object.assign(progress, map || {}); }
  function lessonState(M, lesson) {
    const ids = exIds(lesson);
    if (!ids.length) return progress['visit:' + lesson.id] ? 'done' : 'new';
    const done = ids.filter((i) => progress[i] && progress[i].correct).length;
    return done === ids.length ? 'done' : done || ids.some((i) => progress[i]) ? 'started' : 'new';
  }
  const exIds = (lesson) => (lesson.parts.find((p) => p.kind === 'exercises') || { ids: [] }).ids;

  // ------------------------------------------------------------ markdown + math
  function mdToHtml(src) {
    const math = [];
    const keep = (tex, display) => { math.push({ tex, display }); return `@@MATH${math.length - 1}@@`; };
    let s = String(src)
      .replace(/\$\$([\s\S]+?)\$\$/g, (_, t) => keep(t, true))
      .replace(/\\\[([\s\S]+?)\\\]/g, (_, t) => keep(t, true))
      .replace(/(^|[^\\])\$([^$\n]+?)\$/g, (_, pre, t) => pre + keep(t, false));
    let html = window.marked ? marked.parse(s) : s.replace(/[&<]/g, (c) => ({ '&': '&amp;', '<': '&lt;' }[c]));
    html = html.replace(/@@MATH(\d+)@@/g, (_, i) => {
      const m = math[+i];
      if (!window.katex) return (m.display ? '$$' : '$') + m.tex + (m.display ? '$$' : '$');
      try { return katex.renderToString(m.tex, { displayMode: m.display, throwOnError: false }); } catch (e) { return m.tex; }
    });
    return html;
  }
  function renderMath(el) {
    const nodes = el.classList && el.classList.contains('md') ? [el] : [];
    nodes.push(...el.querySelectorAll('.md'));
    for (const n of nodes) {
      if (n.dataset.rendered) continue;
      n.dataset.rendered = '1';
      const inline = n.tagName === 'SPAN' || n.closest('label, td, li.inline');
      let html = mdToHtml(n.textContent);
      if (inline) html = html.replace(/^<p>([\s\S]*)<\/p>\s*$/, '$1');
      n.innerHTML = html;
    }
    fitMath();
  }
  // Inline formulas wrap between their parts; one that is still wider than its column gets its own
  // horizontal scroll instead of widening the page (phones). Measured once layout is known.
  let fitQueued = false;
  function fitMath() {
    if (fitQueued) return;
    fitQueued = true;
    requestAnimationFrame(() => {
      fitQueued = false;
      const all = [...document.querySelectorAll('.katex')].filter((k) => !k.closest('.katex-display'));
      all.forEach((k) => k.classList.remove('wide'));
      const limit = document.documentElement.clientWidth;
      const wide = all.filter((k) => {
        const box = k.closest('p, li, td, th, dd, dt, h1, h2, h3, label, blockquote, .md') || k.parentElement;
        const right = Math.min(limit, box.getBoundingClientRect().right);
        return [...k.querySelectorAll(':scope > .katex-html > .base')].some((b) => b.getBoundingClientRect().right > right + 1);
      });
      wide.forEach((k) => k.classList.add('wide'));
    });
  }
  let fitW = window.innerWidth;
  window.addEventListener('resize', () => { if (window.innerWidth !== fitW) { fitW = window.innerWidth; fitMath(); } });
  window.renderMath = renderMath;
  const md = (text, tag = 'div', cls = '') => { const e = h(tag, { class: ('md ' + cls).trim() }, text); return e; };

  // ------------------------------------------------------------ views
  // share of a module's exercises solved correctly in this browser (exercise ids start with the module id)
  function moduleProgress(mid, total) {
    if (!total) return 0;
    let n = 0;
    for (const k in progress) if (k.startsWith(mid + '-') && progress[k] && progress[k].correct) n++;
    return Math.min(100, Math.round((100 * n) / total));
  }
  const LAST_KEY = 'tiu-lms-last-v1';
  async function viewHome() {
    const idx = await getJSON(`${BASE}/index.json`);
    const ready = idx.modules.filter((m) => m.status === 'ready');
    const sum = (k) => ready.reduce((a, m) => a + (m[k] || 0), 0);
    let last = null; try { last = JSON.parse(localStorage.getItem(LAST_KEY) || 'null'); } catch (e) { /* ignore */ }
    const staging = h('p', { class: 'muted small', hidden: '' }, 'Staging ko\'rinishi — ishlab chiqarishga import faqat egasining yakuniy tasdig\'idan keyin.');
    apiConfig().then((c) => { if (!(c && c.env === 'production')) staging.hidden = false; });
    const first = ready[0];
    app.replaceChildren(
      h('header', { class: 'hero' },
        h('div', { class: 'eyebrow' }, 'Interaktiv kurs · 15 hafta'),
        h('h1', {}, idx.course), h('p', {}, idx.department), staging,
        h('div', { class: 'stats' },
          h('div', { class: 'stat' }, h('b', {}, String(ready.length)), h('span', {}, 'mavzu')),
          h('div', { class: 'stat' }, h('b', {}, String(sum('lessons'))), h('span', {}, 'mikrodars')),
          h('div', { class: 'stat' }, h('b', {}, String(sum('exercises'))), h('span', {}, 'interaktiv mashq'))),
        h('div', { class: 'cta' },
          last && last.href ? h('a', { class: 'btn', href: last.href }, `Davom ettirish: ${last.title} →`)
            : first ? h('a', { class: 'btn', href: `#/m/${first.id}` }, 'O\'qishni boshlash →') : null)),
      h('div', { class: 'section-head' }, h('h2', {}, 'Mavzular'), h('span', { class: 'muted small' }, 'Har hafta — bitta mavzu')),
      h('div', { class: 'grid' }, idx.modules.map((m) => {
        const pct = m.status === 'ready' ? moduleProgress(m.id, m.exercises) : 0;
        return h('a', { class: 'card mod ' + (m.status || '') + (pct === 100 ? ' done' : ''), href: m.status === 'ready' ? `#/m/${m.id}` : null },
          h('div', { class: 'week' }, h('span', { class: 'wk' }, String(m.week)), `${m.week}-hafta`), h('h3', {}, m.title),
          h('div', { class: 'meta' }, h('span', {}, m.status === 'ready' ? `${m.lessons} mikrodars · ${m.exercises} mashq` : m.status === 'in_preparation' ? 'Tayyorlanmoqda' : 'Manbalar kutilmoqda'), pct ? h('span', {}, `${pct}%`) : null),
          pct ? h('div', { class: 'bar' }, h('div', { style: `width:${pct}%` })) : null);
      })));
  }

  function crumbs(M, ...rest) {
    return h('nav', { class: 'crumbs' }, h('a', { href: '#/' }, 'Kurs'), ' › ', h('a', { href: `#/m/${M.id}` }, `${M.module.week}-hafta: ${M.module.title}`), ...rest.flatMap((r) => [' › ', r]));
  }

  function viewModule(M) {
    const mod = M.module;
    const done = M.lessons.filter((l) => lessonState(M, l) === 'done').length;
    const path = h('ol', { class: 'path' }, M.lessons.map((l) => {
      const st = lessonState(M, l);
      return h('li', { class: `step ${st}${l.video_only ? ' vonly' : ''}` },
        h('a', { href: `#/m/${M.id}/l/${l.id}` }, h('span', { class: 'num' }, l.order), h('span', { class: 'ttl' }, l.title)),
        l.video_only ? h('span', { class: 'badge video' }, 'faqat video') : null);
    }));
    const eom = mod.end_of_module || {};
    const pct = Math.round((100 * done) / M.lessons.length);
    const next = M.lessons.find((l) => lessonState(M, l) !== 'done' && !l.video_only) || M.lessons[0];
    const vidTile = tile(`#/m/${M.id}/video`, '🎬', 'To\'liq asl video', M.videosLoaded ? videoStatus(M, eom.full_video) : 'Tekshirilmoqda…');
    if (!M.videosLoaded) M.videosReady.then(() => { vidTile.querySelector('.muted').textContent = videoStatus(M, eom.full_video); });
    app.replaceChildren(
      crumbs(M),
      h('header', { class: 'mod-head' },
        h('div', {}, h('div', { class: 'eyebrow' }, `${mod.week}-hafta · ${M.lessons.length} mikrodars`), h('h1', {}, mod.title), h('div', { class: 'muted' }, `${mod.lecturer} · ${mod.course}`),
          next ? h('div', { class: 'actions' }, h('a', { class: 'btn', href: `#/m/${M.id}/l/${next.id}` }, done ? `Davom ettirish: ${next.order}-dars →` : 'Boshlash →'),
            h('a', { class: 'btn secondary', href: `#/m/${M.id}/test` }, 'Mavzuviy nazorat')) : null),
        h('div', { class: 'prog' }, h('b', {}, `${pct}%`), h('div', { class: 'bar' }, h('div', { style: `width:${pct}%` })), h('div', { class: 'muted small' }, `${done} / ${M.lessons.length} mikrodars tugallandi`))),
      h('div', { class: 'mod-layout' },
        h('section', {}, h('h2', {}, 'Mikrodarslar'), path),
        h('aside', {},
          h('h2', {}, 'O\'quv natijalari'), h('div', { class: 'card' }, h('ul', { class: 'outcomes' }, mod.learning_outcomes.map((o) => h('li', {}, h('span', { class: 'lo' }, o.id.split('-').pop()), h('span', {}, o.text))))))),
      h('section', { class: 'eom' }, h('h2', {}, 'Modul yakuni'), h('div', { class: 'grid small' },
        tile(`#/m/${M.id}/lecture`, '📄', 'To\'liq ma\'ruza', 'Asl ma\'ruza matni (o\'zgartirilmagan)'),
        tile(`#/m/${M.id}/formulas`, 'Σ', 'Asosiy formulalar', `${(eom.key_formulas || []).length} ta`),
        tile(`#/m/${M.id}/practice`, '✍️', 'Amaliyot va mustaqil ish', `${(eom.practice || []).length} mashq`),
        tile(`#/m/${M.id}/test`, '🛡️', 'Mavzuviy nazorat', 'Yakuniy test (kamera nazorati bilan)'),
        tile(`#/m/${M.id}/review`, '🔁', 'Takrorlash tavsiyalari', 'Natijalaringiz bo\'yicha'),
        tile(`#/m/${M.id}/glossary`, '📚', 'Glossariy', `${M.glossary.length} atama`),
        vidTile)));
  }
  const tile = (href, ico, title, sub) => h('a', { class: 'card tile', href }, h('span', { class: 'ico' }, ico), h('b', {}, title), h('div', { class: 'muted' }, sub));
  const videoStatus = (M, vid) => { const v = M.vidById[vid]; return v && v.status === 'ready' ? 'Mavjud' : 'Video yuklanishi kutilmoqda'; };

  const hostOf = (url) => { try { return new URL(url).hostname; } catch (e) { return ''; } };
  function youtubeEmbed(url) {
    try {
      const u = new URL(url);
      const id = u.hostname.endsWith('youtu.be') ? u.pathname.split('/')[1] : u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts|live|v)\/([\w-]{6,})/) || [])[1];
      const start = parseInt(u.searchParams.get('t') || u.searchParams.get('start') || '', 10);
      return id && /^[\w-]{6,}$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}?rel=0${start > 0 ? '&start=' + start : ''}` : null;
    } catch (e) { return null; }
  }
  function videoPart(M, vid) {
    if (!M.videosLoaded) {
      const box = h('div', { class: 'video loading', 'aria-busy': 'true' });
      M.videosReady.then(() => box.replaceWith(videoPart(M, vid)));
      return box;
    }
    const v = M.vidById[vid];
    const problem = (text, url) => h('div', { class: 'video placeholder' }, h('div', {}, '⚠'), h('div', {}, text),
      url ? h('div', {}, h('a', { href: url, target: '_blank', rel: 'noopener' }, 'Videoni alohida oynada ochish ↗')) : null);
    if (v && v.status === 'error') return problem('Video biriktirilgan, lekin hozir ochilmadi. Sahifani birozdan keyin yangilang; takrorlansa, o\'qituvchiga xabar bering.');
    if (v && v.status === 'ready' && (v.kind === 'youtube' || /(^|\.)(youtube\.com|youtu\.be)$/.test(hostOf(v.url)))) {
      const src = youtubeEmbed(v.url);
      if (src) return h('div', { class: 'video yt' }, h('iframe', { src, title: v.title || vid, allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: '', loading: 'lazy', referrerpolicy: 'strict-origin-when-cross-origin' }));
      return problem('YouTube havolasidan video aniqlanmadi.', v.url);
    }
    if (v && v.status === 'ready') {
      const src = v.url || `${M.dir}/${v.mp4}`;
      const video = h('video', { controls: '', preload: 'metadata', playsinline: '', src, poster: v.poster ? `${M.dir}/${v.poster}` : null });
      if (v.subtitles) for (const s of v.subtitles) video.append(h('track', { kind: 'subtitles', src: `${M.dir}/${s.src}`, srclang: s.lang, label: s.label || s.lang }));
      const box = h('div', { class: 'video' }, video);
      // e.g. a link to a web page instead of a video file, or a format the browser cannot play
      video.addEventListener('error', () => box.replaceWith(problem('Brauzer bu videoni o\'ynata olmadi (havola video fayl emas yoki format mos emas).', src)));
      return box;
    }
    return h('div', { class: 'video placeholder' }, h('div', {}, '▶'), h('div', {}, `Video: ${vid}`), h('div', { class: 'muted' }, 'Bu qism videosi hali qo\'shilmagan. Hozircha nazariya, slaydlar va mashqlar bilan davom eting.'));
  }

  // One large slide at a time: arrows, keyboard (←/→), swipe, numbered jump buttons, full screen.
  // Only the visible slide's image is requested (plus the next one, preloaded), so long decks stay light.
  function slideViewer(M, frames) {
    if (!frames.length) return null;
    let i = 0, touch = null;
    const stage = h('div', { class: 'slv-stage', tabindex: '0', role: 'region', 'aria-roledescription': 'slaydlar', 'aria-label': 'Slaydlar' });
    const cap = h('div', { class: 'cap' }), cnt = h('span', { class: 'cnt' }), meta = h('div', { class: 'slv-meta' });
    const prev = h('button', { type: 'button', class: 'slv-nav prev', 'aria-label': 'Oldingi slayd', onclick: () => go(i - 1) }, '‹');
    const next = h('button', { type: 'button', class: 'slv-nav next', 'aria-label': 'Keyingi slayd', onclick: () => go(i + 1) }, '›');
    const dots = frames.length > 1 ? h('div', { class: 'slv-dots' }, frames.map((f, k) => h('button', { type: 'button', class: f.video_only ? 'vo' : '', title: (f.title || f.id).replace(/\$([^$]*)\$/g, '$1').replace(/\\[a-z]+/gi, ' '), onclick: () => go(k) }, String(k + 1)))) : null;
    const fullBtn = h('button', { type: 'button', title: 'To\'liq ekran (F)', onclick: () => toggleFull() }, '⛶ Kattalashtirish');
    const root = h('div', { class: 'slv' }, stage, h('div', { class: 'slv-bar' }, cnt, cap, fullBtn), dots, meta);
    const src = (f) => (f.image ? `${M.dir}/${f.image}` : null);
    const preload = (f) => { if (f && src(f)) { const im = new Image(); im.decoding = 'async'; im.src = src(f); } };
    function body(f) {
      if (f.video_only) return h('div', { class: 'slv-text vonly' }, h('div', { class: 'ic' }, '🎬'), h('b', {}, f.title || 'Video slayd'), h('div', { class: 'muted' }, 'Bu slayd faqat video darsda ko\'rsatiladi.'));
      if (src(f)) {
        const im = h('img', { src: src(f), alt: f.title || `Slayd ${f.id}`, decoding: 'async', class: 'loading', draggable: 'false' });
        im.addEventListener('load', () => im.classList.remove('loading'));
        return im;
      }
      const full = M.slideById[f.id] || {};
      const box = h('div', { class: 'slv-text' }, h('div', { class: 'st' }, f.title || ''), md(full.text || '', 'div', 'sb'));
      renderMath(box);
      return box;
    }
    function go(k) {
      i = Math.max(0, Math.min(frames.length - 1, k));
      const f = frames[i];
      stage.replaceChildren(body(f), prev, next);
      prev.disabled = i === 0; next.disabled = i === frames.length - 1;
      cnt.textContent = `${i + 1} / ${frames.length}`;
      cap.replaceChildren(md(f.title || '', 'span')); renderMath(cap);
      meta.textContent = f.student_pdf_frame ? `Talaba PDF: ${f.student_pdf_frame}-kadr` : '';
      if (dots) dots.querySelectorAll('button').forEach((b, k2) => { b.classList.toggle('on', k2 === i); if (k2 === i) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      preload(frames[i + 1]);
    }
    function toggleFull() {
      const on = root.classList.toggle('full');
      document.body.style.overflow = on ? 'hidden' : '';
      fullBtn.textContent = on ? '✕ Yopish' : '⛶ Kattalashtirish';
      if (on) stage.focus();
    }
    root.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') { go(i - 1); e.preventDefault(); }
      else if (e.key === 'ArrowRight') { go(i + 1); e.preventDefault(); }
      else if (e.key === 'Escape' && root.classList.contains('full')) toggleFull();
      else if ((e.key === 'f' || e.key === 'F') && e.target === stage) toggleFull();
    });
    // one-finger horizontal swipe turns the slide; pinching, or moving around a zoomed slide, does not
    const zoomed = () => !!window.visualViewport && window.visualViewport.scale > 1.05;
    stage.addEventListener('touchstart', (e) => { touch = e.touches.length === 1 && !zoomed() ? { x: e.touches[0].clientX, y: e.touches[0].clientY } : null; }, { passive: true });
    stage.addEventListener('touchend', (e) => {
      if (!touch) return;
      const dx = e.changedTouches[0].clientX - touch.x, dy = e.changedTouches[0].clientY - touch.y; touch = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy) && !zoomed()) go(i + (dx < 0 ? 1 : -1));
    });
    stage.addEventListener('dblclick', toggleFull);
    go(0);
    return root;
  }

  const PART_TITLES = { theory: 'Qisqa nazariya (ma\'ruzadan)', slides: 'Slaydlar', video: 'Video', formulas: 'Formulalar', worked_example: 'Ishlangan misol', interactive: 'Interaktiv vizualizatsiya', exercises: 'Mashqlar', summary: 'Xulosa', next: 'Keyingi qadam' };
  const PART_SHORT = { theory: 'Nazariya', slides: 'Slaydlar', video: 'Video', formulas: 'Formulalar', worked_example: 'Ishlangan misol', interactive: 'Interaktiv', exercises: 'Mashqlar', summary: 'Xulosa' };
  const PART_ICONS = { theory: '¶', slides: '▤', video: '▶', formulas: 'Σ', worked_example: '✎', interactive: '◈', exercises: '✓', summary: '★', next: '→' };

  function viewLesson(M, lid) {
    const l = M.lessons.find((x) => x.id === lid);
    if (!l) return notFound();
    markVisit(l.id);
    try { localStorage.setItem(LAST_KEY, JSON.stringify({ href: `#/m/${M.id}/l/${l.id}`, title: `${M.module.week}-hafta, ${l.order}-dars` })); } catch (e) { /* ignore */ }
    const body = h('div', { class: 'lesson' });
    body.append(h('div', { class: 'eyebrow' }, `Mikrodars ${l.order} / ${M.lessons.length}`), h('h1', {}, l.title), h('div', { class: 'objective' }, h('div', {}, h('b', {}, 'Maqsad: '), md(l.objective, 'span'))));
    if (l.student_instructions) body.append(h('div', { class: 'note' }, l.student_instructions));
    const nextLesson = M.lessons.find((x) => x.order === l.order + 1);
    const toc = [];
    l.parts.forEach((p, k) => {
      const sid = `part-${k}-${p.kind}`;
      const sec = h('section', { class: 'part part-' + p.kind, id: sid }, h('h2', {}, h('span', { class: 'pi', 'aria-hidden': 'true' }, PART_ICONS[p.kind] || '•'), PART_TITLES[p.kind] || p.kind));
      if (PART_SHORT[p.kind] && !(p.kind === 'slides' && !p.frames.length)) toc.push([sid, PART_SHORT[p.kind]]);
      switch (p.kind) {
        case 'theory':
          p.items.forEach((it) => sec.append(h('div', { class: 'theory' }, md(it.markdown), h('a', { class: 'src', href: `#/m/${M.id}/lecture/${it.ref}` }, `manba: ${it.ref}`))));
          break;
        case 'slides': { const v = slideViewer(M, p.frames); if (!v) return; sec.append(v); break; }
        case 'video': sec.append(videoPart(M, p.video_id)); break;
        case 'formulas':
          sec.append(h('ul', { class: 'formulas' }, p.items.map((f) => h('li', {}, h('span', { class: 'lbl' }, f.label), md(`$$${f.latex}$$`), f.engine_verified ? h('span', { class: 'badge ok' }, 'dvigatel tekshirdi') : null))));
          break;
        case 'worked_example': sec.append(h('div', { class: 'theory' }, md(p.markdown), h('a', { class: 'src', href: `#/m/${M.id}/lecture/${p.ref}` }, `manba: ${p.ref}`))); break;
        case 'interactive':
          p.components.forEach((cid) => { const c = M.icById[cid]; if (!c) return; const box = h('div', { class: 'card ic' }, h('h3', {}, c.title), h('p', { class: 'muted' }, c.purpose)); const host = h('div'); box.append(host); sec.append(box); try { mount(host, Object.assign({}, c, { config: Object.assign({ dialect: M.module.dialect }, c.config) })); } catch (e) { host.append(h('div', { class: 'msg warn' }, e.message)); } });
          break;
        case 'exercises':
          p.ids.forEach((id) => { const ex = M.exById[id]; if (ex) Exercises.render(sec, ex, { dialect: M.module.dialect, onResult: record, renderMath }); });
          break;
        case 'summary': sec.append(md(p.text)); break;
        case 'next':
          sec.append(nextLesson ? h('a', { class: 'btn', href: `#/m/${M.id}/l/${nextLesson.id}` }, `Keyingi: ${nextLesson.title} →`) : h('a', { class: 'btn', href: `#/m/${M.id}` }, 'Modul yakuniga o\'tish →'));
          break;
      }
      body.append(sec);
    });
    const prev = M.lessons.find((x) => x.order === l.order - 1);
    body.append(h('nav', { class: 'pager' },
      prev ? h('a', { href: `#/m/${M.id}/l/${prev.id}` }, h('small', {}, '← Oldingi'), prev.title) : h('span'),
      nextLesson ? h('a', { class: 'nx', href: `#/m/${M.id}/l/${nextLesson.id}` }, h('small', {}, 'Keyingi →'), nextLesson.title) : h('a', { class: 'nx', href: `#/m/${M.id}` }, h('small', {}, 'Modul yakuni →'), M.module.title)));
    const links = toc.map(([sid, label]) => h('a', { href: `#${sid}`, 'data-sid': sid, onclick: (e) => { e.preventDefault(); document.getElementById(sid).scrollIntoView({ behavior: 'smooth' }); } }, label));
    const ex = exIds(l), solved = ex.filter((i) => progress[i] && progress[i].correct).length;
    const aside = h('aside', { class: 'lesson-toc' }, h('span', { class: 'eyebrow' }, 'Bu darsda'), h('ol', {}, links.map((a) => h('li', {}, a))),
      ex.length ? h('div', { class: 'mini' }, h('b', {}, `${solved} / ${ex.length}`), ' mashq bajarildi', h('div', { class: 'bar' }, h('div', { style: `width:${Math.round((100 * solved) / ex.length)}%` }))) : null);
    app.replaceChildren(crumbs(M, `${l.order}-dars`), h('div', { class: 'lesson-wrap' }, aside, body));
    renderMath(app);
    // highlight the section being read
    if ('IntersectionObserver' in window && links.length) {
      const io = new IntersectionObserver((ents) => {
        for (const en of ents) if (en.isIntersecting) links.forEach((a) => a.classList.toggle('on', a.dataset.sid === en.target.id));
      }, { rootMargin: '-30% 0px -60% 0px' });
      toc.forEach(([sid]) => io.observe(document.getElementById(sid)));
      const stop = () => { io.disconnect(); window.removeEventListener('hashchange', stop); };
      window.addEventListener('hashchange', stop);
    }
  }

  async function viewLecture(M, anchor) {
    const text = await getText(`${M.dir}/lecture.md`);
    const box = h('article', { class: 'lecture md' }, text);
    app.replaceChildren(crumbs(M, 'Ma\'ruza'), box);
    renderMath(app);
    box.querySelectorAll('img').forEach((img) => { if (!/^https?:/.test(img.getAttribute('src'))) img.src = `${M.dir}/${img.getAttribute('src')}`; });
    if (anchor) { const t = document.getElementById(anchor); if (t) { t.scrollIntoView(); (t.closest('p,blockquote,h2,h3,table,div') || t).classList.add('flash'); } }
  }

  function viewFormulas(M) {
    const f = (M.module.end_of_module || {}).key_formulas || [];
    app.replaceChildren(crumbs(M, 'Formulalar'), h('h1', {}, 'Asosiy formulalar'), h('ul', { class: 'formulas' }, f.map((x) => h('li', {}, h('span', { class: 'lbl' }, x.label), md(`$$${x.latex}$$`)))));
    renderMath(app);
  }

  function viewPractice(M) {
    const eom = M.module.end_of_module || {};
    const sec = h('section'), ind = h('section');
    (eom.practice || []).filter((i) => !(eom.independent_work || []).includes(i)).forEach((id) => M.exById[id] && Exercises.render(sec, M.exById[id], { dialect: M.module.dialect, onResult: record, renderMath }));
    (eom.independent_work || []).forEach((id) => M.exById[id] && Exercises.render(ind, M.exById[id], { dialect: M.module.dialect, onResult: record, renderMath }));
    app.replaceChildren(crumbs(M, 'Amaliyot'), h('h1', {}, 'Amaliyot'), sec, h('h1', {}, 'Mustaqil ish'), ind);
  }

  function viewGlossary(M) {
    app.replaceChildren(crumbs(M, 'Glossariy'), h('h1', {}, 'Glossariy'), h('dl', { class: 'glossary' }, M.glossary.flatMap((t) => [
      h('dt', { id: t.id }, t.term, t.en ? h('span', { class: 'muted' }, ` (${t.en})`) : null),
      h('dd', {}, md(t.definition), h('div', { class: 'refs' }, (t.refs || []).map((r) => r.includes('-L-') ? h('a', { href: `#/m/${M.id}/lecture/${r}` }, r) : h('span', {}, r)))),
    ])));
    renderMath(app);
  }

  // ------------------------------------------------------------ thematic control with proctoring
  const AKEY = 'tiu-proctor-attempts-v1', RKEY = 'tiu-proctor-reports-v1';
  const attemptsUsed = (mid) => (JSON.parse(localStorage.getItem(AKEY) || '{}')[mid] || 0);
  const bumpAttempt = (mid) => { const a = JSON.parse(localStorage.getItem(AKEY) || '{}'); a[mid] = (a[mid] || 0) + 1; localStorage.setItem(AKEY, JSON.stringify(a)); return a[mid]; };
  const savedReports = () => JSON.parse(localStorage.getItem(RKEY) || '[]');
  function keepReport(rep) {
    let list = savedReports(); list.push(rep); list = list.slice(-10);
    for (;;) { try { localStorage.setItem(RKEY, JSON.stringify(list)); return; } catch (e) { if (list.length <= 1) return; list.shift(); } }
  }
  function download(name, text, type = 'application/json') {
    const a = h('a', { href: URL.createObjectURL(new Blob([text], { type })), download: name });
    document.body.append(a); a.click(); a.remove();
  }
  const reportName = (r) => `${r.module}_${(r.student.name || 'talaba').replace(/[^\p{L}\p{N}]+/gu, '_')}_${r.attempt}-urinish.json`;
  const fmtTime = (s) => `${Math.floor(Math.max(0, s) / 60)}:${String(Math.max(0, s) % 60).padStart(2, '0')}`;
  let activeExam = null; // {mid, session}

  // The student's name and ID, faint and repeated over the questions: a photo of the screen shows whose it is.
  // (drawn as one background image, so it costs nothing to scroll and never catches a touch or click)
  function examWatermark(student) {
    const esc = (t) => String(t).replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
    const cut = (t) => { const a = [...String(t)]; return a.length > 34 ? a.slice(0, 33).join('') + '…' : a.join(''); };
    const lines = [cut(student.name || ''), student.id ? 'ID ' + cut(student.id) : cut(student.group || '')].filter(Boolean);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="280" height="140"><g transform="rotate(-20 140 70)" fill="#16213a" fill-opacity=".11" font-family="system-ui,sans-serif" font-size="15" font-weight="600" text-anchor="middle">${lines.map((t, i) => `<text x="140" y="${65 + i * 20}">${esc(t)}</text>`).join('')}</g></svg>`;
    const el = h('div', { class: 'proctor-mark', 'aria-hidden': 'true' });
    el.style.backgroundImage = `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    return el;
  }

  function examRules(s, cfg) {
    return [
      cfg.fullscreen && (Proctor.fullscreenSupported() ? 'Test to\'liq ekran rejimida o\'tadi; undan chiqish qayd etiladi.' : 'Bu qurilma to\'liq ekran rejimini qo\'llamaydi, shuning uchun test oddiy oynada o\'tadi. Qolgan nazorat to\'liq ishlaydi.'),
      Proctor.isMobile() && 'Telefonda: boshlashdan oldin “Bezovta qilmang” rejimini yoqing, batareyani tekshiring va telefonni yuzingiz ko\'rinadigan qilib tik qo\'ying. Boshqa ilovaga o\'tish yoki ekranni qulflash qayd etiladi.',
      'Boshqa tab, oyna yoki ilovaga o\'tish, nusxa olish/qo\'yish, o\'ng tugma, chop etish qayd etiladi va bloklanadi.',
      cfg.webcam !== 'off' && `Veb-kamera ${cfg.webcam === 'required' ? 'majburiy' : 'ixtiyoriy'}: yuz yo'qligi yoki kadrda bir nechta odam brauzerning o'zida aniqlanadi. Video hech qayerga yuborilmaydi va yozilmaydi. Hisobotga test boshida bitta boshlang'ich kichik surat va qoidabuzarlik paytidagi kichik suratlar qo'shiladi; hisobot faqat o'qituvchiga yuboriladi va serverga yetib borgach bu qurilmadan o'chiriladi.`,
      cfg.webcam !== 'off' && cfg.detect_phone && 'Kamera kadrida telefon ko\'rinsa, bu jiddiy qoidabuzarlik sifatida surat bilan qayd etiladi. Yoningizdagi telefonni oldindan olib qo\'ying.',
      cfg.webcam !== 'off' && cfg.detect_gaze && 'Uzoq vaqt pastga yoki chetga qarash ham o\'qituvchi uchun qayd etiladi, lekin jiddiy qoidabuzarlik hisoblanmaydi: qog\'ozda hisoblash mumkin.',
      'Savollar ustida ismingiz va ID raqamingiz xira yozuvda turadi: savollar surati tarqalsa, u kimniki ekani bilinadi.',
      cfg.microphone !== 'off' && 'Mikrofon: faqat ovoz darajasi o\'lchanadi (gapirish aniqlanadi), ovoz yozilmaydi.',
      `Vaqt: ${s.time_limit_min || '—'} daqiqa. Sahifani yangilash vaqtni to'xtatmaydi.`,
      cfg.max_violations > 0 && `${cfg.max_violations} ta jiddiy qoidabuzarlikdan keyin test avtomatik topshiriladi.`,
      cfg.away_autosubmit_s > 0 && `Test oynasidan ${cfg.away_autosubmit_s} soniyadan ko'p chiqib ketilsa, test avtomatik topshiriladi.`,
      'Test natijasi va nazorat hisoboti o\'qituvchiga topshiriladi; yakuniy qarorni o\'qituvchi qabul qiladi.',
    ].filter(Boolean);
  }
  const TOKEN_KEY = (mid) => 'tiu-exam-token-' + mid;
  // a finished server-mode report waiting for the server's confirmation (TECH-06/17):
  // kept only until the server accepts it, and never longer than UNSENT_TTL_MS
  const UNSENT_KEY = (mid) => 'tiu-exam-unsent-' + mid;
  const UNSENT_TTL_MS = 3 * 24 * 3600 * 1000;
  const MAX_SUBMIT_BYTES = 4000000; // Vercel refuses request bodies over 4.5 MB
  function getUnsent(mid) {
    try {
      const u = JSON.parse(localStorage.getItem(UNSENT_KEY(mid)) || 'null');
      if (u && Date.now() - u.at < UNSENT_TTL_MS) return u;
    } catch (e) { /* broken entry */ }
    localStorage.removeItem(UNSENT_KEY(mid));
    return null;
  }
  function putUnsent(mid, u) {
    for (const r of [u.report, Proctor.fitReport(u.report, 1500000), Object.assign({}, u.report, { events: u.report.events.map((e) => { const o = Object.assign({}, e); if (o.snapshot) { o.snapshot_len = o.snapshot.length; delete o.snapshot; } return o; }), snapshots_dropped: true })]) {
      try { localStorage.setItem(UNSENT_KEY(mid), JSON.stringify(Object.assign({}, u, { report: r }))); return; } catch (e) { /* quota: try smaller */ }
    }
  }
  // reports graded by the server used to be kept in this browser too; they are the server's now
  try {
    const kept = savedReports(), local = kept.filter((r) => !(r.result && r.result.graded_by === 'server'));
    if (local.length !== kept.length) localStorage.setItem(RKEY, JSON.stringify(local));
    Object.keys(localStorage).filter((k) => k.startsWith('tiu-exam-unsent-')).forEach((k) => getUnsent(k.slice('tiu-exam-unsent-'.length)));
  } catch (e) { /* storage unavailable */ }

  function examResult(M, res, reason, report) {
    const why = { submit: 'Siz testni topshirdingiz.', timeout: 'Vaqt tugadi — test avtomatik topshirildi.', violations: 'Qoidabuzarliklar chegarasidan oshdi — test avtomatik topshirildi.', away: 'Test oynasidan uzoq vaqt chiqib ketildi — test avtomatik topshirildi.', teacher: 'Testni o\'qituvchi yakunladi.' }[reason] || reason;
    const s = res.settings || {};
    return [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test yakunlandi'),
      h('div', { class: 'card msg ' + (reason === 'submit' || reason === 'timeout' ? '' : 'bad') }, why),
      res.score != null ? h('div', { class: 'score' }, `Ball: ${res.score} / ${res.total} (${res.percent}%) — ${res.passed ? 'o\'tdi' : 'o\'tmadi'}${s.pass_percent ? ` · chegarasi ${s.pass_percent}%` : ''}`) : null,
      report ? h('p', {}, 'Nazorat xavfi: ', h('b', { class: 'risk-' + report.risk.level.replace(/\W/g, '') }, report.risk.level), ` (${report.risk.score} ball).`) : null,
      h('div', { class: 'note' }, 'Natija va nazorat hisoboti o\'qituvchiga yuborildi.')].filter(Boolean);
  }

  async function viewTestServer(M) {
    const head = [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Mavzuviy nazorat')];
    if (activeExam && activeExam.mid === M.id) return;
    const token = localStorage.getItem(TOKEN_KEY(M.id));
    const unsent = getUnsent(M.id);
    if (unsent && unsent.token === token) return sendReport(M, unsent);
    if (unsent) localStorage.removeItem(UNSENT_KEY(M.id));
    if (token) {
      try {
        const st = await apiExam('state', { token });
        if (st.finished) { localStorage.removeItem(TOKEN_KEY(M.id)); app.replaceChildren(...examResult(M, st, st.reason)); return; }
        return runExam(M, null, Proctor.config(st.settings), st.student, null, null, null, { token, paper: st });
      } catch (e) { if (e.status === 401) localStorage.removeItem(TOKEN_KEY(M.id)); else throw e; }
    }
    const info = await apiExam('info&module=' + M.id);
    if (!info.available) { app.replaceChildren(...head, h('div', { class: 'note' }, 'Bu modul uchun test hali tizimga yuklanmagan.')); return; }
    if (!info.open) { app.replaceChildren(...head, h('div', { class: 'note' }, 'Test hozir yopiq. O\'qituvchi testni ochganda shu sahifaga qayting.'), h('p', { class: 'muted' }, `${info.items} savol · ${info.settings.time_limit_min || '—'} daqiqa · ${info.settings.attempts || 1} urinish`)); return; }
    const s = info.settings, cfg = Proctor.config(s);
    const cfgApi = await apiConfig();
    if (cfgApi && cfgApi.accounts && !account) {
      app.replaceChildren(...head, h('div', { class: 'card' }, h('p', {}, 'Mavzuviy nazoratni topshirish uchun universitet pochtangiz bilan tizimga kiring. Natijangiz hisobingizda saqlanadi.'),
        h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/login?next=' + encodeURIComponent(location.hash) }, 'Kirish'), h('a', { class: 'btn secondary', href: '#/register' }, 'Ro\'yxatdan o\'tish'))));
      return;
    }
    const name = h('input', { type: 'text', placeholder: 'Familiya Ism', autocomplete: 'name' });
    const group = h('input', { type: 'text', placeholder: 'Guruh', class: 'short' });
    const sid = h('input', { type: 'text', placeholder: 'Talaba ID', class: 'short' });
    const code = info.needs_code ? h('input', { type: 'text', placeholder: 'Kirish kodi', class: 'short', autocomplete: 'off' }) : null;
    const agree = h('input', { type: 'checkbox' });
    const msg = h('div', { class: 'feedback' });
    const startBtn = h('button', { type: 'button' }, 'Kamerani yoqish va testni boshlash');
    const me = account && account.student;
    if (me) { name.value = me.name; group.value = me.group; sid.value = me.student_id; }
    startBtn.onclick = async () => {
      if (!name.value.trim() || !group.value.trim() || !sid.value.trim()) { msg.className = 'feedback warn'; msg.textContent = 'Ism-familiya, guruh va talaba ID ni kiriting.'; return; }
      if (code && !code.value.trim()) { msg.className = 'feedback warn'; msg.textContent = 'O\'qituvchi bergan kirish kodini kiriting.'; return; }
      if (!agree.checked) { msg.className = 'feedback warn'; msg.textContent = 'Nazorat shartlariga rozilik bering.'; return; }
      startBtn.disabled = true; msg.className = 'feedback info'; msg.textContent = 'Kamera va yuz aniqlash yuklanmoqda…';
      const student = { name: name.value.trim(), group: group.value.trim(), id: sid.value.trim() };
      runExam(M, null, cfg, student, null, msg, startBtn, { start: () => apiExam('start', { module: M.id, student, access_code: code ? code.value.trim() : null }) });
    };
    Proctor.preload(cfg);
    app.replaceChildren(...head,
      h('div', { class: 'card proctor-intro' },
        h('h2', {}, 'Nazorat qoidalari'), h('ul', {}, examRules(s, cfg).map((r) => h('li', {}, r))),
        h('p', { class: 'muted small' }, 'Diqqat: brauzer nazorati faqat kamera kadridagi narsani ko\'radi. Tizim qoidabuzarlikni oldini oladi va belgilaydi; shubhali holatlarni o\'qituvchi ko\'rib chiqadi.'),
        me ? h('div', { class: 'note' }, 'Talaba: ', h('b', {}, me.name), ` · ${me.group} · ID ${me.student_id}`, h('div', { class: 'muted small' }, 'Ma\'lumot xato bo\'lsa, o\'qituvchiga ayting.')) : null,
        h('div', { class: 'form-row' }, me ? null : [name, group, sid], code),
        h('label', { class: 'opt' }, agree, ' Qoidalar bilan tanishdim va kamera nazoratiga roziman.'),
        h('div', { class: 'muted' }, `${info.items} savol · urinishlar soni: ${s.attempts || 1}`),
        h('div', { class: 'actions' }, startBtn), msg));
  }

  async function viewTest(M) {
    if (await apiConfig()) return viewTestServer(M);
    const restricted = await getJSON(`${RESTRICTED}/${M.id}/assessment.json`, true);
    const head = [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Mavzuviy nazorat')];
    if (!restricted) {
      const bp = await getJSON(`${M.dir}/assessment.json`);
      app.replaceChildren(...head, h('div', { class: 'note' }, 'Test savollari himoyalangan omborda saqlanadi va bu ochiq nashrda ko\'rsatilmaydi. Quyida faqat test tuzilmasi (blueprint).'),
        h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'ID'), h('th', {}, 'Turi'), h('th', {}, 'Ball'), h('th', {}, 'Manba')), bp.items.map((i) => h('tr', {}, h('td', {}, i.id), h('td', {}, i.type), h('td', {}, i.points), h('td', {}, i.source_slide)))));
      return;
    }
    if (activeExam && activeExam.mid === M.id) return; // already running on this page
    const s = restricted.settings || {};
    const cfg = Proctor.config(s);
    const pending = Proctor.pending(M.id);
    if (pending) return runExam(M, restricted, cfg, null, pending);
    const used = attemptsUsed(M.id), max = s.attempts || 1;
    const rules = examRules(s, cfg);
    const name = h('input', { type: 'text', placeholder: 'Familiya Ism' });
    const group = h('input', { type: 'text', placeholder: 'Guruh', class: 'short' });
    const sid = h('input', { type: 'text', placeholder: 'Talaba ID (ixtiyoriy)', class: 'short' });
    const agree = h('input', { type: 'checkbox' });
    const msg = h('div', { class: 'feedback' });
    const startBtn = h('button', { type: 'button' }, 'Kamerani yoqish va testni boshlash');
    if (used >= max) startBtn.disabled = true;
    startBtn.onclick = async () => {
      if (!name.value.trim() || !group.value.trim()) { msg.className = 'feedback warn'; msg.textContent = 'Ism-familiya va guruhni kiriting.'; return; }
      if (!agree.checked) { msg.className = 'feedback warn'; msg.textContent = 'Nazorat shartlariga rozilik bering.'; return; }
      startBtn.disabled = true; msg.className = 'feedback info'; msg.textContent = 'Kamera va yuz aniqlash yuklanmoqda…';
      runExam(M, restricted, cfg, { name: name.value.trim(), group: group.value.trim(), id: sid.value.trim() || null }, null, msg, startBtn);
    };
    Proctor.preload(cfg);
    app.replaceChildren(...head,
      h('div', { class: 'card proctor-intro' },
        h('h2', {}, 'Nazorat qoidalari'), h('ul', {}, rules.map((r) => h('li', {}, r))),
        h('p', { class: 'muted small' }, 'Diqqat: brauzer nazorati faqat kamera kadridagi narsani ko\'radi. Tizim qoidabuzarlikni oldini oladi va belgilaydi; shubhali holatlarni o\'qituvchi ko\'rib chiqadi.'),
        h('div', { class: 'form-row' }, name, group, sid),
        h('label', { class: 'opt' }, agree, ' Qoidalar bilan tanishdim va kamera nazoratiga roziman.'),
        h('div', { class: 'muted' }, `Urinishlar: ${used} / ${max}`),
        h('div', { class: 'actions' }, startBtn), msg));
  }

  function cameraHelp(error) {
    const base = `Kamera ishga tushmadi (${error || 'xato'}). Bu test uchun kamera majburiy. `;
    if (error === 'NoCameraAPI') return base + 'Bu brauzer kameradan foydalana olmaydi. Havola Telegram yoki boshqa ilova ichida ochilgan bo\'lsa, uni Chrome (Android) yoki Safari (iPhone) da oching.';
    if (error === 'NotReadableError') return base + 'Kamerani boshqa ilova band qilgan bo\'lishi mumkin: uni yoping va qayta urinib ko\'ring.';
    return base + 'Brauzerda kameraga ruxsat bering (manzil satridagi belgi yoki brauzer sozlamalari) va qayta urinib ko\'ring.';
  }

  // remote (server-graded): {start: () => paper} for a new attempt, or {token, paper} to continue one
  async function runExam(M, restricted, cfg, student, resume, msg, startBtn, remote) {
    let paper = remote && remote.paper;
    if (paper) { const p = Proctor.pending(M.id); resume = p && p.attempt === paper.attempt && p.server === paper.attempt_id ? p : null; }
    let s = paper ? paper.settings : restricted ? restricted.settings || {} : {};
    let attempt = paper ? paper.attempt : resume ? resume.attempt : attemptsUsed(M.id) + 1;
    let seed = paper ? paper.seed : resume ? resume.seed : Math.floor(Math.random() * 100000);
    let items = paper ? paper.items.slice() : restricted ? restricted.items.slice() : [];
    let order = paper ? paper.order : resume ? resume.order : items.map((i) => i.id);
    if (!remote && !resume && cfg.shuffle_questions) { let x = seed || 7; for (let i = order.length - 1; i > 0; i--) { x = (x * 9301 + 49297) % 233280; const j = Math.floor((x / 233280) * (i + 1)); [order[i], order[j]] = [order[j], order[i]]; } }
    const byId = Object.fromEntries(items.map((i) => [i.id, i]));
    items = order.map((id) => byId[id]).filter(Boolean);
    const camBox = h('div', { class: 'proctor-cambox' });
    const faceEl = h('span', { class: 'pill' }, cfg.webcam === 'off' ? 'kamera o\'chiq' : 'kamera…');
    const timerEl = h('b', { class: 'timer' }), violEl = h('span', { class: 'pill' });
    const toast = h('div', { class: 'proctor-toast' });
    let toastT = null;
    const showToast = (t) => { toast.textContent = t; toast.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => toast.classList.remove('on'), 4000); };
    let finishing = false, session = null;
    const updViol = () => { const n = session ? session.violations() : 0; violEl.textContent = `Qoidabuzarlik: ${n}${cfg.max_violations ? ' / ' + cfg.max_violations : ''}`; violEl.classList.toggle('bad', n > 0); };
    session = await Proctor.start({
      module: M.id, attempt, student, config: cfg, order, mediaBox: camBox, resume,
      onEvent: (e, w, lbl) => { if (w >= 2) { showToast('⚠ ' + lbl + ' — qayd etildi.'); updViol(); } },
      onAutoSubmit: (reason) => finish(reason),
      onFaces: (n) => { faceEl.textContent = n === 1 ? 'yuz: ✓' : n === 0 ? 'yuz ko\'rinmayapti' : `${n} ta yuz!`; faceEl.className = 'pill ' + (n === 1 ? 'ok' : 'bad'); },
    });
    if (!resume && !remote) { session.state.seed = seed; bumpAttempt(M.id); }
    if ((!session.camera.ok || !session.microphone.ok) && paper) {
      // continuing after a reload and the camera did not start (TECH-05): the attempt and its
      // proctoring log stay; the student sees why, the time left, and can try again
      session.stop();
      const left = paper.deadline_at ? Math.round((Date.parse(paper.deadline_at) - Date.parse(paper.server_now)) / 1000 - (performance.now() - paper._recv) / 1000) : null;
      const leftEl = h('b');
      const t = setInterval(() => { if (!document.body.contains(leftEl)) return clearInterval(t); if (left !== null) leftEl.textContent = fmtTime(Math.round(left - (performance.now() - shown) / 1000)); }, 1000);
      const shown = performance.now();
      if (left !== null) leftEl.textContent = fmtTime(left);
      app.replaceChildren(crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Mavzuviy nazorat'),
        h('div', { class: 'card msg bad' }, !session.camera.ok ? cameraHelp(session.camera.error) : 'Mikrofonga ruxsat berilmadi; bu test uchun u majburiy. Ruxsat berib, qayta urinib ko\'ring.'),
        left !== null ? h('p', {}, 'Qolgan vaqt: ', leftEl, ' — vaqt to\'xtamaydi.') : null,
        h('p', { class: 'muted' }, 'Saqlangan javoblaringiz serverda turibdi.'),
        h('div', { class: 'actions' }, h('button', { type: 'button', onclick: () => { clearInterval(t); viewTestServer(M); } }, 'Qayta urinish')));
      return;
    }
    if (!session.camera.ok) {
      session.stop(); localStorage.removeItem('tiu-proctor-active-v1');
      if (!remote) { const a = JSON.parse(localStorage.getItem(AKEY) || '{}'); a[M.id] = Math.max(0, (a[M.id] || 1) - 1); localStorage.setItem(AKEY, JSON.stringify(a)); }
      if (msg) { msg.className = 'feedback bad'; msg.textContent = cameraHelp(session.camera.error); }
      if (startBtn) startBtn.disabled = false;
      if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
      return;
    }
    if (!session.microphone.ok) { session.stop(); localStorage.removeItem('tiu-proctor-active-v1'); if (msg) { msg.className = 'feedback bad'; msg.textContent = 'Mikrofonga ruxsat berilmadi; bu test uchun u majburiy.'; } if (startBtn) startBtn.disabled = false; return; }
    if (remote && !paper) {
      // camera and microphone are ready: only now start the clock on the server
      try { paper = await remote.start(); } catch (e) {
        session.stop(); localStorage.removeItem('tiu-proctor-active-v1');
        if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        if (msg) { msg.className = 'feedback bad'; msg.textContent = e.message; }
        if (startBtn) startBtn.disabled = false;
        return;
      }
      attempt = paper.attempt; seed = paper.seed; order = paper.order; items = paper.items.slice(); s = paper.settings;
      Object.assign(session.state, { attempt, seed, order, student: paper.student, server: paper.attempt_id });
    }
    if (remote) localStorage.setItem(TOKEN_KEY(M.id), paper.token);
    if (cfg.webcam === 'off') camBox.remove(); else if (!session.camera.video) faceEl.textContent = 'kamerasiz';
    activeExam = { mid: M.id, session };
    document.body.classList.add('exam-mode');

    const sec = h('section', { class: 'proctor-sheet' });
    const savedIds = new Set(paper ? paper.saved : Object.keys(session.state.answers));
    const inflight = new Set(), dirtyIds = new Set();
    const onAnswer = paper ? (id, value, raw) => {
      const p = (async () => {
        let r;
        try { r = await apiExam('answer', { token: paper.token, item: id, value }); } catch (e) { if (e.status === 409) finish('timeout'); throw e; }
        if (!r.saved) return r.format ? r : null;
        savedIds.add(id); session.saveAnswer(id, null, raw);
        return r;
      })();
      inflight.add(p); p.finally(() => inflight.delete(p)).catch(() => {});
      return p;
    } : null;
    items.forEach((it, k) => {
      const wrap = h('div', { class: 'exam-item' }, h('div', { class: 'muted small' }, `${k + 1}-savol · ${it.points || 0} ball`));
      sec.append(wrap);
      // after a reload the saved answer is shown again in its widget (TECH-09)
      const initial = paper && paper.answers && it.id in paper.answers ? paper.answers[it.id] : undefined;
      Exercises.render(wrap, Object.assign({ level: 'test', feedback: { correct: '', incorrect: '' }, seed }, it),
        { dialect: M.module.dialect, renderMath, exam: true, onAnswer, initial, onDirty: (id, d) => { if (d) dirtyIds.add(id); else dirtyIds.delete(id); },
          onResult: (id, ok, raw) => session.saveAnswer(id, ok, raw) });
    });
    sec.append(examWatermark(session.state.student));
    const total = items.reduce((a, i) => a + (i.points || 0), 0);
    // server mode: the server's deadline, corrected for this computer's clock
    // measured from the moment the server's answer arrived, on the monotonic clock, so the time spent
    // starting the camera is not added to the student's time (TECH-10)
    const deadlineOf = (st) => (st.deadline_at ? st._recv + (Date.parse(st.deadline_at) - Date.parse(st.server_now)) : 0);
    let deadline = paper ? deadlineOf(paper) : null;
    const nowMs = () => (paper ? performance.now() : Date.now());
    const localDeadline = () => (paper ? deadline : session.state.t0 + (s.time_limit_min || 0) * 60000);
    // the monotonic clock stops while a phone sleeps: ask the server for the time left on return
    const resync = async () => {
      if (!paper || document.hidden || finishing) return;
      try {
        const st = await apiExam('state', { token: paper.token });
        if (st.finished) finish(st.reason || 'timeout'); else deadline = deadlineOf(st);
      } catch (e) { /* offline: the server still enforces its deadline */ }
    };
    document.addEventListener('visibilitychange', resync);
    const confirmBox = h('div', { class: 'actions' });
    const submitBtn = h('button', { type: 'button' }, 'Testni topshirish');
    submitBtn.onclick = () => {
      const n = paper ? savedIds.size : Object.keys(session.state.answers).length;
      const dirty = items.filter((i) => dirtyIds.has(i.id)).map((i) => items.indexOf(i) + 1);
      confirmBox.replaceChildren(h('span', {}, `${n} / ${items.length} savolga javob saqlangan. `),
        dirty.length ? h('b', { class: 'bad' }, `Diqqat: ${dirty.join(', ')}-savollardagi o'zgarish saqlanmagan (eski javob hisoblanadi). `) : null,
        h('span', {}, 'Topshirasizmi? '),
        h('button', { type: 'button', onclick: () => finish('submit') }, 'Ha, topshiraman'), ' ',
        h('button', { type: 'button', class: 'secondary', onclick: () => confirmBox.replaceChildren() }, 'Bekor qilish'));
    };
    const fsCover = h('div', { class: 'proctor-cover' }, h('div', { class: 'card' }, h('h2', {}, 'Test to\'liq ekranda davom etadi'),
      h('p', {}, 'Savollar faqat to\'liq ekran rejimida ko\'rinadi. To\'liq ekrandan chiqish qoidabuzarlik sifatida qayd etiladi.'),
      h('button', { type: 'button', onclick: () => session.requestFullscreen().then(tick) }, 'To\'liq ekranga o\'tish')));
    const tick = () => {
      if (finishing) return;
      if (localDeadline() && s.time_limit_min) { const left = Math.round((localDeadline() - nowMs()) / 1000); timerEl.textContent = '⏱ ' + fmtTime(left); timerEl.classList.toggle('bad', left < 120); if (left <= 0) return finish('timeout'); }
      else timerEl.textContent = '⏱ ' + fmtTime(session.elapsed());
      fsCover.classList.toggle('on', session.needsFullscreen());
    };
    const timer = setInterval(tick, 500);
    const bar = h('div', { class: 'proctor-bar' }, h('span', {}, `${M.id} · ${session.state.student.name} · ${attempt}-urinish`), timerEl, violEl, faceEl, camBox);
    app.replaceChildren(bar, h('h1', {}, 'Mavzuviy nazorat'), sec, h('div', { class: 'actions' }, submitBtn), confirmBox, fsCover, toast);
    renderMath(app); tick(); updViol();

    async function finish(reason) {
      if (finishing) return; finishing = true; clearInterval(timer); document.removeEventListener('visibilitychange', resync);
      if (paper) return finishRemote(reason);
      const ans = session.state.answers;
      const score = items.reduce((a, i) => a + (ans[i.id] && ans[i.id].ok ? i.points || 0 : 0), 0);
      const percent = total ? Math.round((100 * score) / total) : 0;
      const report = await session.finish(reason, { score, total, percent, passed: percent >= (s.pass_percent || 60), answered: Object.keys(ans).length, items: items.length });
      keepReport(report);
      activeExam = null;
      document.body.classList.remove('exam-mode');
      const why = { submit: 'Siz testni topshirdingiz.', timeout: 'Vaqt tugadi — test avtomatik topshirildi.', violations: 'Qoidabuzarliklar chegarasidan oshdi — test avtomatik topshirildi.', away: 'Test oynasidan uzoq vaqt chiqib ketildi — test avtomatik topshirildi.' }[reason] || reason;
      app.replaceChildren(crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test yakunlandi'),
        h('div', { class: 'card msg ' + (reason === 'submit' || reason === 'timeout' ? '' : 'bad') }, why),
        h('div', { class: 'score' }, `Ball: ${score} / ${total} (${percent}%) — ${report.result.passed ? 'o\'tdi' : 'o\'tmadi'} · chegarasi ${s.pass_percent || 60}%`),
        h('p', {}, `Nazorat xavfi: `, h('b', { class: 'risk-' + report.risk.level.replace(/\W/g, '') }, report.risk.level), ` (${report.risk.score} ball). Qoidabuzarliklar: ${report.summary.filter((x) => (Proctor.EVENTS[x.type] || [0])[0] >= 2).map((x) => `${x.label} ×${x.count}`).join(', ') || 'yo\'q'}.`),
        h('div', { class: 'note' }, 'Nazorat hisobotini yuklab oling va o\'qituvchiga topshiring (o\'qituvchi uni “Nazorat hisobotlari” sahifasida tekshiradi).'),
        h('div', { class: 'actions' }, h('button', { type: 'button', onclick: () => download(reportName(report), JSON.stringify(report, null, 1)) }, 'Hisobotni yuklab olish (.json)'), ' ',
          h('a', { class: 'btn secondary', href: '#/proctor' }, 'Hisobotlar sahifasi')));
    }

    async function finishRemote(reason) {
      // answers still on their way to the server are waited for, so none is left out of the grade (TECH-02)
      if (inflight.size) { app.replaceChildren(crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test topshirilmoqda…'), h('p', { class: 'muted' }, 'Oxirgi javoblar saqlanmoqda…')); await Promise.allSettled([...inflight]); }
      const report = await session.finish(reason, { answered: savedIds.size, items: items.length, graded_by: 'server' });
      activeExam = null;
      document.body.classList.remove('exam-mode');
      const u = { token: paper.token, reason, report, settings: s, at: Date.now() };
      putUnsent(M.id, u);
      await sendReport(M, u);
    }
  }

  // Sends a finished report to the server. It stays in this browser (UNSENT_KEY) until the
  // server confirms, so a reload or a lost connection does not lose it (TECH-06).
  async function sendReport(M, u) {
    const out = h('div');
    app.replaceChildren(crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test topshirilmoqda…'), out);
    let report = Proctor.fitReport(u.report, MAX_SUBMIT_BYTES);
    const done = (res) => {
      localStorage.removeItem(UNSENT_KEY(M.id));
      localStorage.removeItem(TOKEN_KEY(M.id));
      app.replaceChildren(...examResult(M, Object.assign({ settings: u.settings || {} }, res), res.reason || u.reason, report));
    };
    const failed = (text) => out.replaceChildren(h('div', { class: 'card msg bad' }, text),
      h('div', { class: 'actions' }, h('button', { type: 'button', onclick: send }, 'Qayta yuborish'), ' ',
        h('button', { type: 'button', class: 'secondary', onclick: () => download(reportName(report), JSON.stringify(report, null, 1)) }, 'Hisobotni yuklab olish')));
    async function send() {
      out.replaceChildren(h('p', { class: 'muted' }, 'Natija serverga yuborilmoqda…'));
      for (let i = 0; i < 4; i++) {
        try { return done(await apiExam('submit', { token: u.token, reason: u.reason, report })); } catch (e) {
          if (e.status === 413) { report = Proctor.fitReport(report, Math.floor(MAX_SUBMIT_BYTES / 4)); if (report.events.some((x) => x.snapshot)) continue; report = Proctor.fitReport(report, 0); continue; }
          if (e.status === 401) { localStorage.removeItem(UNSENT_KEY(M.id)); localStorage.removeItem(TOKEN_KEY(M.id)); return failed('Test sessiyasi topilmadi (ehtimol o\'qituvchi urinishni o\'chirgan). Hisobotni yuklab olib o\'qituvchiga bering.'); }
          if (e.status && e.status < 500 && e.status !== 409 && e.status !== 408 && e.status !== 429) return failed(e.message);
          await new Promise((r) => setTimeout(r, 1500 * (i + 1)));
        }
      }
      failed('Natija hali yuborilmadi (internet yoki server javob bermadi). Javoblaringiz serverda saqlangan; hisobot shu brauzerda turibdi. “Qayta yuborish” ni bosing yoki sahifani keyinroq yangilang.');
    }
    await send();
  }

  // ------------------------------------------------------------ teacher: proctoring reports
  // reports of server-graded tests carry no score of their own: the server's grade (added by the
  // teacher panel as server_result) is shown, or a note when it is not there (TECH-12)
  const repScore = (r) => { const x = r.server_result || r.result || {}; return x.score != null ? x : null; };
  const scoreText = (r) => { const x = repScore(r); return x ? `${x.score}/${x.total} (${x.percent}%)` : 'serverda baholangan'; };
  const integrity = (v) => (!v.ok ? `✗ o'zgartirilgan (#${v.broken_at})` : v.unchecked && v.unchecked.length ? `✓ (${v.unchecked.length} ta voqea surati olib tashlangan, tekshirilmadi)` : '✓');
  async function viewProctorReports() {
    const list = [];
    const out = h('div');
    const file = h('input', { type: 'file', accept: '.json,application/json', multiple: true });
    const draw = async () => {
      const rows = [];
      for (const r of list) r._v = r._v || (await Proctor.verify(r));
      rows.push(h('tr', {}, ['Talaba', 'Guruh', 'Modul', 'Urinish', 'Ball', 'Xavf', 'Qoidabuzarlik', 'Yakun', 'Davomiylik', 'Butunlik'].map((x) => h('th', {}, x))));
      list.forEach((r, k) => rows.push(h('tr', { class: r.risk.level === 'yuqori' || !r._v.ok ? 'weak' : '' },
        h('td', {}, h('a', { href: 'javascript:void 0', onclick: () => detail(r) }, r.student.name)), h('td', {}, r.student.group), h('td', {}, r.module), h('td', {}, r.attempt),
        h('td', {}, scoreText(r)), h('td', {}, `${r.risk.level} (${r.risk.score})`),
        h('td', {}, String(r.events.filter((e) => (Proctor.EVENTS[e.type] || [0])[0] >= 2).length)), h('td', {}, r.result.finish_reason),
        h('td', {}, fmtTime(r.result.duration_s)), h('td', {}, integrity(r._v)))));
      out.replaceChildren(list.length ? h('table', { class: 'tbl' }, rows) : h('p', { class: 'muted' }, 'Hisobot yo\'q.'),
        list.length ? h('div', { class: 'actions' }, h('button', { type: 'button', class: 'secondary', onclick: csv }, 'CSV yuklab olish')) : null);
    };
    const csv = () => {
      const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [['student', 'group', 'student_id', 'module', 'attempt', 'score', 'total', 'percent', 'risk', 'risk_score', 'violations', 'finish', 'duration_s', 'integrity'].join(',')];
      list.forEach((r) => lines.push([r.student.name, r.student.group, r.student.id, r.module, r.attempt, (repScore(r) || {}).score, (repScore(r) || {}).total, (repScore(r) || {}).percent, r.risk.level, r.risk.score,
        r.events.filter((e) => (Proctor.EVENTS[e.type] || [0])[0] >= 2).length, r.result.finish_reason, r.result.duration_s, r._v.ok ? 'ok' : 'tampered'].map(q).join(',')));
      download('nazorat_hisobotlari.csv', '﻿' + lines.join('\n'), 'text/csv');
    };
    const detail = (r) => {
      const look = Proctor.lookTotals(r.events), phones = r.events.filter((e) => e.type === 'phone').length;
      const blind = !r.events.some((e) => e.type === 'detector_ready') || r.events.some((e) => e.type === 'detector_off');
      const ev = r.events.map((e) => h('tr', { class: (Proctor.EVENTS[e.type] || [0])[0] >= 2 ? 'weak' : '' }, h('td', {}, fmtTime(e.t)), h('td', {}, Proctor.label(e.type)),
        h('td', { class: 'small mono' }, e.data ? JSON.stringify(e.data) : ''), h('td', {}, e.snapshot ? h('img', { src: e.snapshot, class: 'snap', title: 'Kattalashtirish', onclick: (ev) => ev.target.classList.toggle('big') }) : '')));
      out.replaceChildren(h('button', { type: 'button', class: 'secondary', onclick: draw }, '← Ro\'yxat'),
        h('h2', {}, `${r.student.name} · ${r.student.group} · ${r.module} · ${r.attempt}-urinish`),
        h('p', {}, `Boshlandi: ${new Date(r.started_at).toLocaleString()} · ball ${scoreText(r)} · xavf ${r.risk.level} (${r.risk.score}) · butunlik: ${r._v.ok ? 'tasdiqlandi (' + r.chain.algo + ')' + (r._v.unchecked && r._v.unchecked.length ? `, suratsiz ${r._v.unchecked.length} ta voqea tekshirilmadi` : '') : 'BUZILGAN'}`),
        h('p', {}, `Kadrda telefon: ${phones} marta · uzoq pastga qarash: ${look.look_down.n} marta (jami ${fmtTime(look.look_down.s)}) · uzoq chetga qarash: ${look.look_aside.n} marta (jami ${fmtTime(look.look_aside.s)})`),
        blind ? h('p', { class: 'muted small' }, 'Bu urinishda telefon va nigoh nazorati to\'liq ishlamagan yoki yoqilmagan.') : '',
        h('p', { class: 'muted small' }, r.environment.user_agent),
        h('h3', {}, 'Voqealar'), h('table', { class: 'tbl' }, ev),
        h('h3', {}, 'Saqlangan javoblar'), h('table', { class: 'tbl' }, (r.item_order || Object.keys(r.answers)).map((id, k) => { const a = r.answers[id]; return h('tr', {}, h('td', {}, `${k + 1}. ${id}`), h('td', {}, a ? (a.ok === null ? 'qo\'lda' : a.ok ? '✓' : '✗') : '—'), h('td', { class: 'mono small' }, a ? (a.raw || []).join(' | ') : 'javob yo\'q')); })));
    };
    file.onchange = async () => {
      for (const f of file.files) { try { const r = JSON.parse(await f.text()); if (r.schema === 'tiu-proctor-report/1') list.push(r); } catch (e) { /* skip */ } }
      draw();
    };
    const local = h('button', { type: 'button', class: 'secondary', onclick: () => { savedReports().forEach((r) => list.push(r)); draw(); } }, 'Shu brauzerdagi hisobotlar');
    app.replaceChildren(h('nav', { class: 'crumbs' }, h('a', { href: '#/' }, 'Kurs'), ' / Nazorat hisobotlari'), h('h1', {}, 'Nazorat (proktoring) hisobotlari'),
      h('p', {}, 'Talabalar topshirgan .json hisobotlarni tanlang. Har hisobotning voqealar zanjiri SHA-256 bilan tekshiriladi: fayl qo\'lda tahrirlangan bo\'lsa “o\'zgartirilgan” deb ko\'rsatiladi.'),
      h('div', { class: 'actions' }, file, ' ', local), out);
    draw();
  }

  // a table whose rows turn into cards on a phone (each cell shows its column's name)
  function stackTable(head, rows) {
    const names = [...head.children].map((c) => c.textContent);
    rows.forEach((r) => [...r.children].forEach((c, k) => { c.dataset.label = names[k] || ''; }));
    return h('table', { class: 'tbl stack' }, head, rows);
  }
  function viewReview(M) {
    const rows = M.module.learning_outcomes.map((lo) => {
      const lessons = M.lessons.filter((l) => (l.learning_outcomes || []).includes(lo.id));
      const ids = lessons.flatMap(exIds);
      const tried = ids.filter((i) => progress[i]);
      const firstOk = tried.filter((i) => progress[i].first).length;
      const pct = tried.length ? Math.round((100 * firstOk) / tried.length) : null;
      const weak = lessons.filter((l) => exIds(l).some((i) => progress[i] && !progress[i].first) || exIds(l).some((i) => !progress[i]));
      return { lo, ids, tried, pct, weak };
    });
    app.replaceChildren(crumbs(M, 'Takrorlash'), h('h1', {}, 'Takrorlash tavsiyalari'),
      h('p', { class: 'muted' }, 'Har bir o\'quv natijasi bo\'yicha birinchi urinishdagi to\'g\'ri javoblar ulushi. 70% dan past bo\'lsa — ko\'rsatilgan mikrodarslarni qayta ko\'ring.'),
      stackTable(h('tr', {}, h('th', {}, 'Natija'), h('th', {}, 'Bajarildi'), h('th', {}, '1-urinishda to\'g\'ri'), h('th', {}, 'Tavsiya')),
        rows.map((r) => h('tr', { class: r.pct === null ? '' : r.pct < 70 ? 'weak' : 'good' },
          h('td', {}, h('b', {}, r.lo.id.split('-').pop()), ' ', r.lo.text), h('td', {}, `${r.tried.length}/${r.ids.length}`), h('td', {}, r.pct === null ? '—' : r.pct + '%'),
          h('td', {}, r.pct !== null && r.pct >= 70 && r.tried.length === r.ids.length ? 'Yaxshi' : r.weak.slice(0, 4).map((l) => h('div', {}, h('a', { href: `#/m/${M.id}/l/${l.id}` }, l.title))))))));
  }

  function viewVideo(M) {
    const vid = (M.module.end_of_module || {}).full_video;
    app.replaceChildren(crumbs(M, 'To\'liq video'), h('h1', {}, 'To\'liq asl video'), videoPart(M, vid));
  }

  const notFound = () => app.replaceChildren(h('div', { class: 'card' }, 'Sahifa topilmadi. ', h('a', { href: '#/' }, 'Bosh sahifa')));


  // ------------------------------------------------------------ student account
  // Switched on by the server (an e-mail provider is configured). Registration only with the
  // university address; the confirmation link opens #/verify/<token> and activates the account.
  async function apiStudent(action, body) {
    const r = await fetch(`/api/student?action=${action}`, body ? { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) } : {});
    const j = await r.json().catch(() => ({ error: `HTTP ${r.status}` }));
    if (!r.ok) throw Object.assign(new Error(j.error || `HTTP ${r.status}`), { status: r.status, code: j.code });
    return j;
  }
  let acctCfg = null; // {accounts, login_required, email_domain}
  async function loadAccount() {
    const c = await apiConfig();
    if (!c || !c.accounts) { acctCfg = c ? { accounts: false } : null; account = null; drawAccount(); return; }
    try {
      const me = await apiStudent('me');
      acctCfg = { accounts: me.accounts, login_required: me.login_required, self_signup: me.self_signup, email_domain: me.email_domain };
      account = me.student ? me : null;
      if (account) {
        // checks made offline or before the last reload are still in the queue: count them too
        const q = readJSON(QKEY, null);
        const map = Object.assign({}, me.progress);
        if (q && q.email === me.student.email) for (const e of q.events) {
          if (e.key.startsWith('visit:')) map[e.key] = true;
          else { const p = map[e.key] || { attempts: 0, correct: false, first: null }; p.attempts++; if (p.first === null) p.first = e.ok; p.correct = p.correct || e.ok; map[e.key] = p; }
        }
        useProgress(map);
        if (!me.student.must_change_password) flushProgress();
      } else useProgress(readJSON(PKEY, {}));
    } catch (e) { console.warn('account', e); acctCfg = { accounts: c.accounts, login_required: c.login_required, self_signup: c.self_signup, email_domain: c.email_domain }; }
    drawAccount();
  }
  // after a login: what this browser solved as a guest becomes the account's, once
  async function afterLogin(next) {
    await loadAccount();
    const guest = readJSON(PKEY, {});
    const merge = Object.entries(guest).map(([key, v]) => (v === true ? { key } : { key, attempts: v.attempts, correct: v.correct, first: v.first }));
    if (merge.length && account && !account.student.must_change_password) {
      try { await apiStudent('progress', { merge }); localStorage.removeItem(PKEY); await loadAccount(); } catch (e) { console.warn('merge', e); }
    }
    location.hash = next && /^#\/(m\/|profile|$)/.test(next) ? next : '#/';
    if (location.hash === (next || '#/')) route();
  }
  function drawAccount() {
    const box = document.getElementById('acct');
    if (!box) return;
    if (!acctCfg || !acctCfg.accounts) { box.replaceChildren(); return; }
    box.replaceChildren(account
      ? h('a', { href: '#/profile', class: 'nav-link acct-me', title: account.student.email }, h('span', { class: 'av', 'aria-hidden': 'true' }, (account.student.name || '?').trim().charAt(0).toUpperCase()), h('span', { class: 'nm' }, account.student.name))
      : h('a', { href: '#/login', class: 'nav-link' }, 'Kirish'));
  }
  const hashQuery = () => new URLSearchParams((location.hash.split('?')[1]) || '');
  const authShell = (title, sub, ...kids) => h('div', { class: 'auth' }, h('div', { class: 'card auth-card' },
    h('div', { class: 'auth-logo', 'aria-hidden': 'true' }, '∑'), h('h1', {}, title), sub ? h('p', { class: 'muted' }, sub) : null, ...kids));
  const field = (label, attrs) => { const i = h('input', attrs); return [h('label', { class: 'fld' }, h('span', {}, label), i), i]; };
  const fail = (msg, e) => { msg.className = 'feedback bad'; msg.textContent = e.message; };
  function busy(btn, on) { btn.disabled = on; btn.classList.toggle('busy', on); }

  function viewLogin() {
    if (account) { location.hash = '#/profile'; return; }
    const dom = acctCfg.email_domain;
    const [fE, email] = field('Universitet pochtasi', { type: 'email', placeholder: `ism.familiya@${dom}`, autocomplete: 'username', required: '' });
    const [fP, pw] = field('Parol', { type: 'password', autocomplete: 'current-password', required: '' });
    const msg = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'submit' }, 'Kirish');
    const form = h('form', { class: 'auth-form' }, fE, fP, btn, msg);
    form.onsubmit = async (ev) => {
      ev.preventDefault(); busy(btn, true); msg.className = 'feedback'; msg.textContent = '';
      try { await apiStudent('login', { email: email.value, password: pw.value }); await afterLogin(hashQuery().get('next')); } catch (e) {
        fail(msg, e);
        if (e.code === 'pending') msg.append(' ', h('a', { href: 'javascript:void 0', onclick: async () => { await apiStudent('resend', { email: email.value }).catch(() => {}); msg.className = 'feedback info'; msg.textContent = 'Tasdiqlash xati qayta yuborildi. Pochtangizni (va “Spam” papkasini) tekshiring.'; } }, 'Xatni qayta yuborish'));
      } finally { busy(btn, false); }
    };
    app.replaceChildren(authShell('Kursga kirish', acctCfg.login_required ? 'Darslar va natijalaringiz hisobingizda saqlanadi.' : 'Kirsangiz, natijalaringiz hisobingizda saqlanadi va istalgan qurilmada ko\'rinadi.', form,
      acctCfg.self_signup
        ? h('div', { class: 'auth-links' }, h('a', { href: '#/forgot' }, 'Parolni unutdingizmi?'), h('span', {}, 'Hisobingiz yo\'qmi? ', h('a', { href: '#/register' }, 'Ro\'yxatdan o\'ting')))
        : h('p', { class: 'muted small auth-help' }, 'Login — universitet pochtangiz. Birinchi kirish uchun boshlang\'ich parolni o\'qituvchingiz beradi, keyin uni o\'zingiz almashtirasiz. Parolni unutsangiz yoki hisobingiz topilmasa, o\'qituvchiga murojaat qiling.'),
      acctCfg.login_required ? null : h('p', { class: 'muted small' }, h('a', { href: '#/' }, 'Hozircha kirmasdan davom etish'))));
    email.focus();
  }

  function viewRegister() {
    if (account) { location.hash = '#/profile'; return; }
    const dom = acctCfg.email_domain;
    const [fE, email] = field(`Universitet pochtasi (@${dom})`, { type: 'email', placeholder: `ism.familiya@${dom}`, autocomplete: 'username', required: '' });
    const [fN, name] = field('Familiya Ism', { type: 'text', autocomplete: 'name', required: '' });
    const [fG, group] = field('Guruh', { type: 'text', placeholder: 'masalan, KI-24-01', required: '' });
    const [fS, sid] = field('Talaba ID', { type: 'text', placeholder: 'talaba guvohnomasidagi raqam', required: '' });
    const [fP, pw] = field('Parol (kamida 8 belgi, harf va raqam)', { type: 'password', autocomplete: 'new-password', minlength: '8', required: '' });
    const [fP2, pw2] = field('Parolni takrorlang', { type: 'password', autocomplete: 'new-password', required: '' });
    const msg = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'submit' }, 'Ro\'yxatdan o\'tish');
    const form = h('form', { class: 'auth-form' }, fE, fN, h('div', { class: 'fld-row' }, fG, fS), fP, fP2, btn, msg);
    form.onsubmit = async (ev) => {
      ev.preventDefault(); msg.className = 'feedback'; msg.textContent = '';
      const e = email.value.trim().toLowerCase();
      if (!e.endsWith('@' + dom)) return fail(msg, new Error(`Faqat …@${dom} pochtasi bilan ro'yxatdan o'tiladi.`));
      if (pw.value !== pw2.value) return fail(msg, new Error('Parollar bir xil emas.'));
      busy(btn, true);
      try {
        await apiStudent('register', { email: e, name: name.value, group: group.value, student_id: sid.value, password: pw.value });
        app.replaceChildren(authShell('Pochtangizni tekshiring', null,
          h('p', {}, h('b', {}, e), ' manziliga tasdiqlash xati yuborildi. Xatdagi tugmani bosing — hisobingiz faollashadi va siz avtomatik kirasiz.'),
          h('p', { class: 'muted small' }, 'Xat kelmasa, “Spam” papkasini tekshiring. Havola 48 soat amal qiladi.'),
          resendLink(e)));
      } catch (x) { fail(msg, x); } finally { busy(btn, false); }
    };
    app.replaceChildren(authShell('Ro\'yxatdan o\'tish', `Faqat universitet pochtasi (@${dom}) bilan. Ism, guruh va ID test natijalaringizda ko'rinadi.`, form,
      h('div', { class: 'auth-links' }, h('span', {}, 'Hisobingiz bormi? ', h('a', { href: '#/login' }, 'Kirish')))));
    email.focus();
  }
  function resendLink(email) {
    const m = h('span', { class: 'muted small' });
    let wait = 0;
    const a = h('button', { type: 'button', class: 'secondary' }, 'Xatni qayta yuborish');
    a.onclick = async () => {
      if (Date.now() < wait) { m.textContent = ' Bir daqiqadan keyin qayta urinib ko\'ring.'; return; }
      wait = Date.now() + 60000;
      try { await apiStudent('resend', { email }); m.textContent = ' Yuborildi.'; } catch (e) { m.textContent = ' ' + e.message; }
    };
    return h('div', { class: 'actions' }, a, m);
  }

  async function viewVerify(token) {
    app.replaceChildren(authShell('Hisob tasdiqlanmoqda…', null, h('span', { class: 'spinner' })));
    try {
      const r = await apiStudent('verify', { token });
      if (r.already) {
        await loadAccount();
        app.replaceChildren(authShell('Hisob allaqachon faol', null, h('div', { class: 'actions' }, h('a', { class: 'btn', href: account ? '#/' : '#/login' }, account ? 'Kursga o\'tish' : 'Kirish'))));
        return;
      }
      await afterLogin('#/profile?welcome=1');
    } catch (e) {
      app.replaceChildren(authShell('Tasdiqlab bo\'lmadi', null, h('div', { class: 'feedback bad' }, e.message), h('div', { class: 'actions' }, h('a', { class: 'btn secondary', href: '#/login' }, 'Kirish oynasi'))));
    }
  }

  function viewForgot() {
    const dom = acctCfg.email_domain;
    const [fE, email] = field('Universitet pochtasi', { type: 'email', placeholder: `ism.familiya@${dom}`, autocomplete: 'username', required: '' });
    const msg = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'submit' }, 'Tiklash havolasini yuborish');
    const form = h('form', { class: 'auth-form' }, fE, btn, msg);
    form.onsubmit = async (ev) => {
      ev.preventDefault(); busy(btn, true);
      try { await apiStudent('forgot', { email: email.value }); msg.className = 'feedback ok'; msg.textContent = 'Agar bu pochta bilan faol hisob bo\'lsa, parolni tiklash havolasi yuborildi (2 soat amal qiladi).'; } catch (e) { fail(msg, e); } finally { busy(btn, false); }
    };
    app.replaceChildren(authShell('Parolni tiklash', 'Pochtangizga yangi parol o\'rnatish havolasini yuboramiz.', form, h('div', { class: 'auth-links' }, h('a', { href: '#/login' }, '← Kirish'))));
  }

  function viewReset(token) {
    const [fP, pw] = field('Yangi parol (kamida 8 belgi, harf va raqam)', { type: 'password', autocomplete: 'new-password', required: '' });
    const [fP2, pw2] = field('Yangi parolni takrorlang', { type: 'password', autocomplete: 'new-password', required: '' });
    const msg = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'submit' }, 'Parolni saqlash');
    const form = h('form', { class: 'auth-form' }, fP, fP2, btn, msg);
    form.onsubmit = async (ev) => {
      ev.preventDefault();
      if (pw.value !== pw2.value) return fail(msg, new Error('Parollar bir xil emas.'));
      busy(btn, true);
      try { await apiStudent('reset', { token, password: pw.value }); await afterLogin('#/profile'); } catch (e) { fail(msg, e); } finally { busy(btn, false); }
    };
    app.replaceChildren(authShell('Yangi parol', null, form));
  }


  function noSelfSignup() {
    app.replaceChildren(authShell('Hisoblarni o\'qituvchi ochadi', null,
      h('p', {}, 'Barcha talabalar ro\'yxat bo\'yicha tizimga kiritilgan. Login — universitet pochtangiz, birinchi kirish uchun parolni o\'qituvchingiz beradi.'),
      h('p', { class: 'muted small' }, 'Hisobingiz topilmasa yoki parolni unutgan bo\'lsangiz, o\'qituvchiga murojaat qiling: u parolni boshlang\'ich holatga qaytaradi.'),
      h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/login' }, 'Kirish'))));
  }

  // change the password; the first login with the common password comes here and cannot leave
  function viewPassword() {
    if (!account) { location.hash = '#/login'; return; }
    const forced = !!account.student.must_change_password;
    const [fC, cur] = field(forced ? 'Boshlang\'ich parol (o\'qituvchi bergan)' : 'Joriy parol', { type: 'password', autocomplete: 'current-password', required: '' });
    const [fP, pw] = field('Yangi parol (kamida 8 belgi, harf va raqam)', { type: 'password', autocomplete: 'new-password', required: '' });
    const [fP2, pw2] = field('Yangi parolni takrorlang', { type: 'password', autocomplete: 'new-password', required: '' });
    const msg = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'submit' }, 'Parolni saqlash');
    const form = h('form', { class: 'auth-form' }, fC, fP, fP2, btn, msg);
    form.onsubmit = async (ev) => {
      ev.preventDefault(); msg.className = 'feedback'; msg.textContent = '';
      if (pw.value !== pw2.value) return fail(msg, new Error('Yangi parollar bir xil emas.'));
      busy(btn, true);
      try {
        await apiStudent('change_password', { current: cur.value, password: pw.value });
        await afterLogin(forced ? '#/' : '#/profile');
      } catch (e) { fail(msg, e); } finally { busy(btn, false); }
    };
    const out = h('button', { type: 'button', class: 'secondary' }, 'Chiqish');
    out.onclick = async () => { await apiStudent('logout', {}).catch(() => {}); account = null; useProgress({}); drawAccount(); location.hash = '#/login'; };
    app.replaceChildren(authShell(forced ? 'Yangi parol o\'rnating' : 'Parolni o\'zgartirish',
      forced ? `${account.student.name}, xush kelibsiz! Boshlang'ich parol hammada bir xil, shuning uchun darslarni ochishdan oldin o'zingizning parolingizni o'rnating.` : null,
      form, h('div', { class: 'auth-links' }, forced ? out : h('a', { href: '#/profile' }, '← Profil'))));
    cur.focus();
  }

  async function viewProfile() {
    if (!account) { location.hash = '#/login'; return; }
    const st = account.student;
    const out = h('div', {}, h('p', { class: 'muted' }, 'Yuklanmoqda…'));
    const logout = h('button', { type: 'button', class: 'secondary' }, 'Chiqish');
    logout.onclick = async () => {
      await flushProgress();
      await apiStudent('logout', {}).catch(() => {});
      account = null; useProgress({}); localStorage.removeItem(QKEY);
      Object.keys(localStorage).filter((k) => k.startsWith('tiu-exam-token-') || k === LAST_KEY).forEach((k) => localStorage.removeItem(k));
      drawAccount(); location.hash = acctCfg.login_required ? '#/login' : '#/';
    };
    const welcome = hashQuery().get('welcome');
    app.replaceChildren(...[
      h('nav', { class: 'crumbs' }, h('a', { href: '#/' }, 'Kurs'), ' › Profil'),
      welcome ? h('div', { class: 'feedback ok' }, 'Hisobingiz faollashdi. Endi darslar, mashqlar va test natijalaringiz shu hisobda saqlanadi.') : null,
      h('header', { class: 'mod-head' }, h('div', {}, h('div', { class: 'eyebrow' }, 'Talaba profili'), h('h1', {}, st.name),
        h('div', { class: 'muted' }, `${st.group} · ID ${st.student_id} · ${st.email}`), h('div', { class: 'actions' }, h('a', { class: 'btn', href: '#/' }, 'Kursga qaytish'), h('a', { class: 'btn secondary', href: '#/password' }, 'Parolni o\'zgartirish'), logout))),
      out].filter(Boolean));
    await flushProgress();
    let hist, idx;
    try { [hist, idx] = await Promise.all([apiStudent('history'), getJSON(`${BASE}/index.json`)]); } catch (e) { out.replaceChildren(h('div', { class: 'feedback bad' }, e.message)); return; }
    const byMod = Object.fromEntries(hist.modules.map((m) => [m.module_id, m]));
    const fmt = (t) => (t ? new Date(t).toLocaleString('uz-UZ', { dateStyle: 'short', timeStyle: 'short' }) : '—');
    const mods = idx.modules.filter((m) => m.status === 'ready');
    out.replaceChildren(
      h('h2', {}, 'Mavzular bo\'yicha o\'zlashtirish'),
      stackTable(h('tr', {}, ['Mavzu', 'Ochilgan darslar', 'Yechilgan mashqlar', 'Oxirgi faollik'].map((x) => h('th', {}, x))),
        mods.map((m) => { const p = byMod[m.id] || {}; const pct = m.exercises ? Math.round((100 * (p.exercises_solved || 0)) / m.exercises) : 0;
          return h('tr', {}, h('td', {}, h('a', { href: `#/m/${m.id}` }, `${m.week}. ${m.title}`)), h('td', {}, `${p.lessons_opened || 0} / ${m.lessons}`),
            h('td', {}, `${p.exercises_solved || 0} / ${m.exercises}`, pct ? h('div', { class: 'bar' }, h('div', { style: `width:${pct}%` })) : null), h('td', { class: 'small' }, fmt(p.last_at))); })),
      h('h2', {}, 'Mavzuviy nazorat natijalari'),
      hist.attempts.length ? stackTable(h('tr', {}, ['Mavzu', 'Urinish', 'Natija', 'Boshlangan', 'Yakunlangan'].map((x) => h('th', {}, x))),
        hist.attempts.map((a) => h('tr', { class: a.passed === false ? 'weak' : a.passed ? 'good' : '' }, h('td', {}, a.module), h('td', {}, a.attempt),
          h('td', {}, a.finished_at ? `${a.score} / ${a.total} (${a.percent}%) — ${a.passed ? 'o\'tdi' : 'o\'tmadi'}` : 'davom etmoqda'), h('td', { class: 'small' }, fmt(a.started_at)), h('td', { class: 'small' }, fmt(a.finished_at)))))
        : h('p', { class: 'muted' }, 'Hali test topshirilmagan.'));
  }

  // ------------------------------------------------------------ router
  async function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    // a slide viewer left in full-view mode by the browser's back button must not keep the page locked (TECH-22)
    document.body.style.overflow = '';
    try {
      if (activeExam && (parts[0] !== 'm' || parts[1] !== activeExam.mid || parts[2] !== 'test')) {
        activeExam.session.log('blocked_key', { navigation: location.hash });
        location.hash = `#/m/${activeExam.mid}/test`; return;
      }
      const slow = setTimeout(() => activeExam || app.replaceChildren(h('div', { class: 'loading-page' }, h('span', { class: 'spinner' }), 'Yuklanmoqda…')), 250);
      try { return await dispatch(parts); } finally { clearTimeout(slow); }
    } catch (e) {
      console.error(e);
      app.replaceChildren(h('div', { class: 'card msg bad' }, 'Yuklashda xato: ' + e.message, h('p', { class: 'muted' }, 'Internet aloqasini tekshirib, sahifani yangilang.')));
    }
  }
  const AUTH_ROUTES = ['login', 'register', 'forgot', 'verify', 'reset'];
  async function dispatch(parts) {
    {
      const first = (parts[0] || '').split('?')[0];
      if (acctReady) await acctReady;
      if (acctCfg && acctCfg.accounts) {
        if (first === 'login') return viewLogin();
        if (first === 'register') return acctCfg.self_signup ? viewRegister() : noSelfSignup();
        if (first === 'forgot') return acctCfg.self_signup ? viewForgot() : noSelfSignup();
        if (first === 'verify') return viewVerify(parts[1]);
        if (first === 'reset') return viewReset(parts[1]);
        if (first === 'profile') return await viewProfile();
        if (first === 'password') return viewPassword();
        // the common first password must be changed before anything else opens
        if (account && account.student.must_change_password && first !== 'proctor') { location.replace('#/password'); return; }
        // the course is for logged-in students (switch off with STUDENT_LOGIN_REQUIRED=0)
        if (acctCfg.login_required && !account && first !== 'proctor') { location.replace('#/login?next=' + encodeURIComponent('#/' + parts.join('/'))); return; }
      } else if (AUTH_ROUTES.includes(first) || first === 'profile') return notFound();
      if (!parts.length) return await viewHome();
      if (parts[0] === 'proctor') return await viewProctorReports();
      if (parts[0] !== 'm' || !parts[1]) return notFound();
      const M = await (cache['mod:' + parts[1]] ||= loadModule(parts[1]));
      if (M.videosLoaded && Date.now() - M.videosAt > 20000) { M.videosLoaded = false; loadVideos(M); }
      const [, , what, arg] = parts;
      window.scrollTo(0, 0);
      switch (what) {
        case undefined: return viewModule(M);
        case 'l': return viewLesson(M, arg);
        case 'lecture': return await viewLecture(M, arg);
        case 'formulas': return viewFormulas(M);
        case 'practice': return viewPractice(M);
        case 'glossary': return viewGlossary(M);
        case 'test': return await viewTest(M);
        case 'review': return viewReview(M);
        case 'video': return viewVideo(M);
        default: return notFound();
      }
    }
  }
  window.addEventListener('hashchange', route);
  apiConfig().then((c) => {
    // the badge shows only outside production (static staging copy, or LMS_ENV=staging)
    const tag = document.querySelector('.topbar .stage');
    if (tag) { if (c && c.env === 'production') tag.remove(); else { tag.textContent = c ? c.env : 'staging'; tag.hidden = false; } }
    // the teacher link sits quietly in the footer; on the server it opens the teacher panel
    if (c) { const a = document.querySelector('footer.site a.teacher'); if (a) a.href = 'admin.html'; }
  });
  const acctReady = loadAccount().catch((e) => console.warn(e));
  route();
})();
