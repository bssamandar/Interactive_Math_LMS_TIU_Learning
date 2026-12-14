/* Staging LMS viewer. Static: reads the generated module packages from
 * content/modules/ and, when present locally, the restricted assessment from
 * restricted/build/ (never published). Progress is kept in localStorage.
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
 *   #/m/M01/qa                 QA + math errors report (for reviewers)
 *   #/proctor                  teacher: verify and review proctoring reports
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
    const [module, lessons, exercises, components, glossary, videos, slides] = await Promise.all([
      getJSON(`${d}/module.json`), getJSON(`${d}/micro_lessons.json`), getJSON(`${d}/exercises.json`),
      getJSON(`${d}/interactive_components.json`), getJSON(`${d}/glossary.json`), getJSON(`${d}/video_segments.json`),
      getJSON(`${d}/slides_manifest.json`),
    ]);
    const exById = Object.fromEntries(exercises.exercises.map((e) => [e.id, e]));
    const icById = Object.fromEntries((components.components || []).map((c) => [c.id, c]));
    const vidById = Object.fromEntries(videos.segments.map((v) => [v.video_id, v]));
    if (videos.full) vidById[videos.full.video_id] = videos.full;
    const slideById = Object.fromEntries((slides.frames || []).filter((f) => f.id).map((f) => [f.id, f]));
    // videos attached by the teacher in the admin panel (stored in the database)
    if (await apiConfig()) {
      try {
        const r = await fetch(`/api/public?action=videos&module=${id}`);
        if (r.ok) for (const v of (await r.json()).videos) vidById[v.video_id] = Object.assign({}, vidById[v.video_id], { video_id: v.video_id, status: 'ready', url: v.url, kind: v.kind, title: v.title });
      } catch (e) { console.warn('videos', e); }
    }
    return { id, dir: d, module, lessons: lessons.lessons, exercises: exercises.exercises, exById, icById, vidById, slideById, glossary: glossary.terms };
  }

  // ------------------------------------------------------------ progress
  const PKEY = 'tiu-lms-progress-v1';
  const progress = JSON.parse(localStorage.getItem(PKEY) || '{}');
  const save = () => localStorage.setItem(PKEY, JSON.stringify(progress));
  function record(exId, ok) {
    const p = progress[exId] || { attempts: 0, correct: false, first: null };
    p.attempts++; if (p.first === null) p.first = ok; p.correct = p.correct || ok;
    progress[exId] = p; save();
  }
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
  }
  window.renderMath = renderMath;
  const md = (text, tag = 'div', cls = '') => { const e = h(tag, { class: ('md ' + cls).trim() }, text); return e; };

  // ------------------------------------------------------------ views
  let apiCfgSync = null;
  async function viewHome() {
    apiCfgSync = await apiConfig();
    const idx = await getJSON(`${BASE}/index.json`);
    app.replaceChildren(
      h('header', { class: 'hero' }, h('h1', {}, idx.course), h('p', {}, idx.department), apiCfgSync && apiCfgSync.env === 'production' ? null : h('p', { class: 'muted' }, 'Staging ko\'rinishi — ishlab chiqarishga import faqat egasining yakuniy tasdig\'idan keyin.')),
      h('div', { class: 'grid' }, idx.modules.map((m) => h('a', { class: 'card mod ' + (m.status || ''), href: m.status === 'ready' ? `#/m/${m.id}` : null },
        h('div', { class: 'week' }, `${m.week}-hafta`), h('h3', {}, m.title),
        h('div', { class: 'muted' }, m.status === 'ready' ? `${m.lessons} mikrodars · ${m.exercises} mashq` : m.status === 'in_preparation' ? 'Tayyorlanmoqda' : 'Manbalar kutilmoqda')))));
  }

  function crumbs(M, ...rest) {
    return h('nav', { class: 'crumbs' }, h('a', { href: '#/' }, 'Kurs'), ' / ', h('a', { href: `#/m/${M.id}` }, `${M.module.week}-hafta: ${M.module.title}`), ...rest.flatMap((r) => [' / ', r]));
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
    app.replaceChildren(
      crumbs(M),
      h('header', { class: 'mod-head' }, h('h1', {}, mod.title), h('div', { class: 'muted' }, `${mod.lecturer} · ${mod.course}`),
        h('div', { class: 'bar' }, h('div', { style: `width:${Math.round((100 * done) / M.lessons.length)}%` })), h('div', { class: 'muted' }, `${done} / ${M.lessons.length} mikrodars tugallandi`)),
      h('section', {}, h('h2', {}, 'O\'quv natijalari'), h('ul', {}, mod.learning_outcomes.map((o) => h('li', {}, h('b', {}, o.id.split('-').pop() + ': '), o.text)))),
      h('section', {}, h('h2', {}, 'Mikrodarslar'), path),
      h('section', { class: 'eom' }, h('h2', {}, 'Modul yakuni'), h('div', { class: 'grid small' },
        tile(`#/m/${M.id}/lecture`, 'Xulosa: to\'liq ma\'ruza', 'Asl ma\'ruza matni (o\'zgartirilmagan)'),
        tile(`#/m/${M.id}/formulas`, 'Asosiy formulalar', `${(eom.key_formulas || []).length} ta`),
        tile(`#/m/${M.id}/practice`, 'Amaliyot va mustaqil ish', `${(eom.practice || []).length} mashq`),
        tile(`#/m/${M.id}/test`, 'Mavzuviy nazorat', 'Yakuniy test'),
        tile(`#/m/${M.id}/review`, 'Takrorlash tavsiyalari', 'Natijalaringiz bo\'yicha'),
        tile(`#/m/${M.id}/glossary`, 'Glossariy', `${M.glossary.length} atama`),
        tile(`#/m/${M.id}/video`, 'To\'liq asl video', videoStatus(M, eom.full_video)),
        tile(`#/m/${M.id}/qa`, 'Sifat hisoboti (ekspertlar uchun)', 'QA + matematik xatolar'))));
  }
  const tile = (href, title, sub) => h('a', { class: 'card tile', href }, h('b', {}, title), h('div', { class: 'muted' }, sub));
  const videoStatus = (M, vid) => { const v = M.vidById[vid]; return v && v.status === 'ready' ? 'Mavjud' : 'Video yuklanishi kutilmoqda'; };

  function youtubeEmbed(url) {
    try {
      const u = new URL(url);
      const id = u.hostname.endsWith('youtu.be') ? u.pathname.slice(1) : u.searchParams.get('v') || (u.pathname.match(/\/(?:embed|shorts|live)\/([\w-]+)/) || [])[1];
      return id ? `https://www.youtube-nocookie.com/embed/${id}?rel=0` : null;
    } catch (e) { return null; }
  }
  function videoPart(M, vid) {
    const v = M.vidById[vid];
    if (v && v.status === 'ready' && v.kind === 'youtube') {
      const src = youtubeEmbed(v.url);
      if (src) return h('div', { class: 'video yt' }, h('iframe', { src, title: v.title || vid, allow: 'accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen', allowfullscreen: '', loading: 'lazy', referrerpolicy: 'strict-origin-when-cross-origin' }));
    }
    if (v && v.status === 'ready') {
      const src = v.url || `${M.dir}/${v.mp4}`;
      const video = h('video', { controls: '', preload: 'metadata', src, poster: v.poster ? `${M.dir}/${v.poster}` : null });
      if (v.subtitles) for (const s of v.subtitles) video.append(h('track', { kind: 'subtitles', src: `${M.dir}/${s.src}`, srclang: s.lang, label: s.label || s.lang }));
      return h('div', { class: 'video' }, video);
    }
    return h('div', { class: 'video placeholder' }, h('div', {}, '▶'), h('div', {}, `Video: ${vid}`), h('div', { class: 'muted' }, 'Bu qism videosi hali qo\'shilmagan. Hozircha nazariya, slaydlar va mashqlar bilan davom eting.'));
  }

  function slideCard(M, fr) {
    const full = M.slideById[fr.id] || {};
    const img = fr.image ? h('img', { src: `${M.dir}/${fr.image}`, alt: fr.title, loading: 'lazy' }) : null;
    return h('figure', { class: 'slide' + (fr.video_only ? ' vonly' : '') }, img || h('div', { class: 'slide-text' },
      h('b', {}, fr.title || '(sarlavhasiz)'),
      fr.video_only ? h('div', { class: 'muted' }, 'Bu slayd faqat videoda ko\'rsatiladi.') : h('div', { class: 'md small' }, (full.text || '').slice(0, 900))),
    h('figcaption', {}, `${fr.id}${fr.student_pdf_frame ? ` · talaba PDF: ${fr.student_pdf_frame}-kadr` : ''}`));
  }

  const PART_TITLES = { theory: 'Qisqa nazariya (ma\'ruzadan)', slides: 'Slaydlar', video: 'Video', formulas: 'Formulalar', worked_example: 'Ishlangan misol', interactive: 'Interaktiv vizualizatsiya', exercises: 'Mashqlar', summary: 'Xulosa', next: 'Keyingi qadam' };

  function viewLesson(M, lid) {
    const l = M.lessons.find((x) => x.id === lid);
    if (!l) return notFound();
    progress['visit:' + l.id] = true; save();
    const body = h('div', { class: 'lesson' });
    body.append(h('h1', {}, l.title), h('div', { class: 'objective' }, h('b', {}, 'Maqsad: '), md(l.objective, 'span')));
    if (l.student_instructions) body.append(h('div', { class: 'note' }, l.student_instructions));
    const nextLesson = M.lessons.find((x) => x.order === l.order + 1);
    for (const p of l.parts) {
      const sec = h('section', { class: 'part part-' + p.kind }, h('h2', {}, PART_TITLES[p.kind] || p.kind));
      switch (p.kind) {
        case 'theory':
          p.items.forEach((it) => sec.append(h('div', { class: 'theory' }, md(it.markdown), h('a', { class: 'src', href: `#/m/${M.id}/lecture/${it.ref}` }, `manba: ${it.ref}`))));
          break;
        case 'slides': sec.append(h('div', { class: 'slides' }, p.frames.map((f) => slideCard(M, f)))); break;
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
    }
    const prev = M.lessons.find((x) => x.order === l.order - 1);
    app.replaceChildren(crumbs(M, l.title), body, h('nav', { class: 'pager' },
      prev ? h('a', { href: `#/m/${M.id}/l/${prev.id}` }, '← ' + prev.title) : h('span'),
      nextLesson ? h('a', { href: `#/m/${M.id}/l/${nextLesson.id}` }, nextLesson.title + ' →') : h('span')));
    renderMath(app);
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

  function examRules(s, cfg) {
    return [
      cfg.fullscreen && 'Test to\'liq ekran rejimida o\'tadi; undan chiqish qayd etiladi.',
      'Boshqa tab, oyna yoki ilovaga o\'tish, nusxa olish/qo\'yish, o\'ng tugma, chop etish qayd etiladi va bloklanadi.',
      cfg.webcam !== 'off' && `Veb-kamera ${cfg.webcam === 'required' ? 'majburiy' : 'ixtiyoriy'}: yuz yo'qligi yoki kadrda bir nechta odam brauzerning o'zida aniqlanadi. Video hech qayerga yuborilmaydi va yozilmaydi; faqat qoidabuzarlik paytida kichik surat hisobotga qo'shiladi.`,
      cfg.microphone !== 'off' && 'Mikrofon: faqat ovoz darajasi o\'lchanadi (gapirish aniqlanadi), ovoz yozilmaydi.',
      `Vaqt: ${s.time_limit_min || '—'} daqiqa. Sahifani yangilash vaqtni to'xtatmaydi.`,
      cfg.max_violations > 0 && `${cfg.max_violations} ta jiddiy qoidabuzarlikdan keyin test avtomatik topshiriladi.`,
      cfg.away_autosubmit_s > 0 && `Test oynasidan ${cfg.away_autosubmit_s} soniyadan ko'p chiqib ketilsa, test avtomatik topshiriladi.`,
      'Test natijasi va nazorat hisoboti o\'qituvchiga topshiriladi; yakuniy qarorni o\'qituvchi qabul qiladi.',
    ].filter(Boolean);
  }
  const TOKEN_KEY = (mid) => 'tiu-exam-token-' + mid;

  function examResult(M, res, reason, report) {
    const why = { submit: 'Siz testni topshirdingiz.', timeout: 'Vaqt tugadi — test avtomatik topshirildi.', violations: 'Qoidabuzarliklar chegarasidan oshdi — test avtomatik topshirildi.', away: 'Test oynasidan uzoq vaqt chiqib ketildi — test avtomatik topshirildi.', teacher: 'Testni o\'qituvchi yakunladi.' }[reason] || reason;
    const s = res.settings || {};
    return [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test yakunlandi'),
      h('div', { class: 'card msg ' + (reason === 'submit' || reason === 'timeout' ? '' : 'bad') }, why),
      res.score != null ? h('div', { class: 'score' }, `Ball: ${res.score} / ${res.total} (${res.percent}%) — ${res.passed ? 'o\'tdi' : 'o\'tmadi'}${s.pass_percent ? ` · chegarasi ${s.pass_percent}%` : ''}`) : null,
      report ? h('p', {}, 'Nazorat xavfi: ', h('b', { class: 'risk-' + report.risk.level.replace(/\W/g, '') }, report.risk.level), ` (${report.risk.score} ball).`) : null,
      h('div', { class: 'note' }, 'Natija va nazorat hisoboti o\'qituvchiga yuborildi.')];
  }

  async function viewTestServer(M) {
    const head = [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Mavzuviy nazorat')];
    if (activeExam && activeExam.mid === M.id) return;
    const token = localStorage.getItem(TOKEN_KEY(M.id));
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
    const name = h('input', { type: 'text', placeholder: 'Familiya Ism', autocomplete: 'name' });
    const group = h('input', { type: 'text', placeholder: 'Guruh', class: 'short' });
    const sid = h('input', { type: 'text', placeholder: 'Talaba ID', class: 'short' });
    const code = info.needs_code ? h('input', { type: 'text', placeholder: 'Kirish kodi', class: 'short', autocomplete: 'off' }) : null;
    const agree = h('input', { type: 'checkbox' });
    const msg = h('div', { class: 'feedback' });
    const startBtn = h('button', { type: 'button' }, 'Kamerani yoqish va testni boshlash');
    startBtn.onclick = async () => {
      if (!name.value.trim() || !group.value.trim() || !sid.value.trim()) { msg.className = 'feedback warn'; msg.textContent = 'Ism-familiya, guruh va talaba ID ni kiriting.'; return; }
      if (code && !code.value.trim()) { msg.className = 'feedback warn'; msg.textContent = 'O\'qituvchi bergan kirish kodini kiriting.'; return; }
      if (!agree.checked) { msg.className = 'feedback warn'; msg.textContent = 'Nazorat shartlariga rozilik bering.'; return; }
      startBtn.disabled = true; msg.className = 'feedback info'; msg.textContent = 'Kamera va yuz aniqlash yuklanmoqda…';
      const student = { name: name.value.trim(), group: group.value.trim(), id: sid.value.trim() };
      runExam(M, null, cfg, student, null, msg, startBtn, { start: () => apiExam('start', { module: M.id, student, access_code: code ? code.value.trim() : null }) });
    };
    app.replaceChildren(...head,
      h('div', { class: 'card proctor-intro' },
        h('h2', {}, 'Nazorat qoidalari'), h('ul', {}, examRules(s, cfg).map((r) => h('li', {}, r))),
        h('p', { class: 'muted small' }, 'Diqqat: brauzer nazorati telefon yoki ikkinchi kompyuterni ko\'ra olmaydi. Tizim qoidabuzarlikni oldini oladi va belgilaydi; shubhali holatlarni o\'qituvchi ko\'rib chiqadi.'),
        h('div', { class: 'form-row' }, name, group, sid, code),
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
    app.replaceChildren(...head,
      h('div', { class: 'card proctor-intro' },
        h('h2', {}, 'Nazorat qoidalari'), h('ul', {}, rules.map((r) => h('li', {}, r))),
        h('p', { class: 'muted small' }, 'Diqqat: brauzer nazorati telefon yoki ikkinchi kompyuterni ko\'ra olmaydi. Tizim qoidabuzarlikni oldini oladi va belgilaydi; shubhali holatlarni o\'qituvchi ko\'rib chiqadi.'),
        h('div', { class: 'form-row' }, name, group, sid),
        h('label', { class: 'opt' }, agree, ' Qoidalar bilan tanishdim va kamera nazoratiga roziman.'),
        h('div', { class: 'muted' }, `Urinishlar: ${used} / ${max}`),
        h('div', { class: 'actions' }, startBtn), msg));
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
    if (!session.camera.ok) {
      session.stop(); localStorage.removeItem('tiu-proctor-active-v1');
      if (!remote) { const a = JSON.parse(localStorage.getItem(AKEY) || '{}'); a[M.id] = Math.max(0, (a[M.id] || 1) - 1); localStorage.setItem(AKEY, JSON.stringify(a)); }
      if (msg) { msg.className = 'feedback bad'; msg.textContent = `Kamera ishlamadi (${session.camera.error}). Bu test uchun kamera majburiy: brauzerda kameraga ruxsat bering va qayta urinib ko'ring.`; }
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

    const sec = h('section');
    const savedIds = new Set(paper ? paper.saved : Object.keys(session.state.answers));
    const onAnswer = paper ? async (id, value, raw) => {
      let r;
      try { r = await apiExam('answer', { token: paper.token, item: id, value }); } catch (e) { if (e.status === 409) finish('timeout'); throw e; }
      if (!r.saved) return null;
      savedIds.add(id); session.saveAnswer(id, null, raw);
      return r;
    } : null;
    items.forEach((it, k) => {
      const wrap = h('div', { class: 'exam-item' }, h('div', { class: 'muted small' }, `${k + 1}-savol · ${it.points || 0} ball`, savedIds.has(it.id) ? ' · avval saqlangan javob bor' : ''));
      sec.append(wrap);
      Exercises.render(wrap, Object.assign({ level: 'test', feedback: { correct: '', incorrect: '' }, seed }, it),
        { dialect: M.module.dialect, renderMath, exam: true, onAnswer, onResult: (id, ok, raw) => session.saveAnswer(id, ok, raw) });
    });
    const total = items.reduce((a, i) => a + (i.points || 0), 0);
    // server mode: the server's deadline, corrected for this computer's clock
    const deadline = paper ? (paper.deadline_at ? Date.parse(paper.deadline_at) + (Date.now() - Date.parse(paper.server_now)) : 0) : session.state.t0 + (s.time_limit_min || 0) * 60000;
    const confirmBox = h('div', { class: 'actions' });
    const submitBtn = h('button', { type: 'button' }, 'Testni topshirish');
    submitBtn.onclick = () => {
      const n = paper ? savedIds.size : Object.keys(session.state.answers).length;
      confirmBox.replaceChildren(h('span', {}, `${n} / ${items.length} savolga javob saqlangan. Topshirasizmi? `),
        h('button', { type: 'button', onclick: () => finish('submit') }, 'Ha, topshiraman'), ' ',
        h('button', { type: 'button', class: 'secondary', onclick: () => confirmBox.replaceChildren() }, 'Bekor qilish'));
    };
    const fsCover = h('div', { class: 'proctor-cover' }, h('div', { class: 'card' }, h('h2', {}, 'Test to\'liq ekranda davom etadi'),
      h('p', {}, 'Savollar faqat to\'liq ekran rejimida ko\'rinadi. To\'liq ekrandan chiqish qoidabuzarlik sifatida qayd etiladi.'),
      h('button', { type: 'button', onclick: () => session.requestFullscreen() }, 'To\'liq ekranga o\'tish')));
    const tick = () => {
      if (finishing) return;
      if (deadline && s.time_limit_min) { const left = Math.round((deadline - Date.now()) / 1000); timerEl.textContent = '⏱ ' + fmtTime(left); timerEl.classList.toggle('bad', left < 120); if (left <= 0) return finish('timeout'); }
      else timerEl.textContent = '⏱ ' + fmtTime(session.elapsed());
      fsCover.classList.toggle('on', cfg.fullscreen && !session.isFull());
    };
    const timer = setInterval(tick, 500);
    const bar = h('div', { class: 'proctor-bar' }, h('span', {}, `${M.id} · ${session.state.student.name} · ${attempt}-urinish`), timerEl, violEl, faceEl, camBox);
    app.replaceChildren(bar, h('h1', {}, 'Mavzuviy nazorat'), sec, h('div', { class: 'actions' }, submitBtn), confirmBox, fsCover, toast);
    renderMath(app); tick(); updViol();

    async function finish(reason) {
      if (finishing) return; finishing = true; clearInterval(timer);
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
      const report = await session.finish(reason, { answered: savedIds.size, items: items.length, graded_by: 'server' });
      keepReport(report);
      activeExam = null;
      document.body.classList.remove('exam-mode');
      const out = h('div');
      app.replaceChildren(crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Test topshirilmoqda…'), out);
      const send = async () => {
        out.replaceChildren(h('p', { class: 'muted' }, 'Natija serverga yuborilmoqda…'));
        for (let i = 0; i < 4; i++) {
          try {
            const res = await apiExam('submit', { token: paper.token, reason, report });
            localStorage.removeItem(TOKEN_KEY(M.id));
            app.replaceChildren(...examResult(M, Object.assign({ settings: s }, res), res.reason || reason, report));
            return;
          } catch (e) { if (e.status && e.status < 500) { out.replaceChildren(h('div', { class: 'card msg bad' }, e.message)); return; } await new Promise((r) => setTimeout(r, 1500 * (i + 1))); }
        }
        out.replaceChildren(h('div', { class: 'card msg bad' }, 'Internet aloqasi yo\'q: natija hali yuborilmadi. Javoblaringiz serverda saqlangan.'),
          h('div', { class: 'actions' }, h('button', { type: 'button', onclick: send }, 'Qayta yuborish'), ' ',
            h('button', { type: 'button', class: 'secondary', onclick: () => download(reportName(report), JSON.stringify(report, null, 1)) }, 'Hisobotni yuklab olish')));
      };
      await send();
    }
  }

  // ------------------------------------------------------------ teacher: proctoring reports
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
        h('td', {}, `${r.result.score}/${r.result.total} (${r.result.percent}%)`), h('td', {}, `${r.risk.level} (${r.risk.score})`),
        h('td', {}, String(r.events.filter((e) => (Proctor.EVENTS[e.type] || [0])[0] >= 2).length)), h('td', {}, r.result.finish_reason),
        h('td', {}, fmtTime(r.result.duration_s)), h('td', {}, r._v.ok ? '✓' : `✗ o'zgartirilgan (#${r._v.broken_at})`))));
      out.replaceChildren(list.length ? h('table', { class: 'tbl' }, rows) : h('p', { class: 'muted' }, 'Hisobot yo\'q.'),
        list.length ? h('div', { class: 'actions' }, h('button', { type: 'button', class: 'secondary', onclick: csv }, 'CSV yuklab olish')) : null);
    };
    const csv = () => {
      const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
      const lines = [['student', 'group', 'student_id', 'module', 'attempt', 'score', 'total', 'percent', 'risk', 'risk_score', 'violations', 'finish', 'duration_s', 'integrity'].join(',')];
      list.forEach((r) => lines.push([r.student.name, r.student.group, r.student.id, r.module, r.attempt, r.result.score, r.result.total, r.result.percent, r.risk.level, r.risk.score,
        r.events.filter((e) => (Proctor.EVENTS[e.type] || [0])[0] >= 2).length, r.result.finish_reason, r.result.duration_s, r._v.ok ? 'ok' : 'tampered'].map(q).join(',')));
      download('nazorat_hisobotlari.csv', '﻿' + lines.join('\n'), 'text/csv');
    };
    const detail = (r) => {
      const ev = r.events.map((e) => h('tr', { class: (Proctor.EVENTS[e.type] || [0])[0] >= 2 ? 'weak' : '' }, h('td', {}, fmtTime(e.t)), h('td', {}, Proctor.label(e.type)),
        h('td', { class: 'small mono' }, e.data ? JSON.stringify(e.data) : ''), h('td', {}, e.snapshot ? h('img', { src: e.snapshot, class: 'snap' }) : '')));
      out.replaceChildren(h('button', { type: 'button', class: 'secondary', onclick: draw }, '← Ro\'yxat'),
        h('h2', {}, `${r.student.name} · ${r.student.group} · ${r.module} · ${r.attempt}-urinish`),
        h('p', {}, `Boshlandi: ${new Date(r.started_at).toLocaleString()} · ball ${r.result.score}/${r.result.total} · xavf ${r.risk.level} (${r.risk.score}) · butunlik: ${r._v.ok ? 'tasdiqlandi (' + r.chain.algo + ')' : 'BUZILGAN'}`),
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
      h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'Natija'), h('th', {}, 'Bajarildi'), h('th', {}, '1-urinishda to\'g\'ri'), h('th', {}, 'Tavsiya')),
        rows.map((r) => h('tr', { class: r.pct === null ? '' : r.pct < 70 ? 'weak' : 'good' },
          h('td', {}, h('b', {}, r.lo.id.split('-').pop()), ' ', r.lo.text), h('td', {}, `${r.tried.length}/${r.ids.length}`), h('td', {}, r.pct === null ? '—' : r.pct + '%'),
          h('td', {}, r.pct !== null && r.pct >= 70 && r.tried.length === r.ids.length ? 'Yaxshi' : r.weak.slice(0, 4).map((l) => h('div', {}, h('a', { href: `#/m/${M.id}/l/${l.id}` }, l.title))))))));
  }

  async function viewQA(M) {
    const [qa, me] = await Promise.all([getJSON(`${M.dir}/qa_report.json`), getJSON(`${M.dir}/math_errors_report.json`)]);
    const list = (arr, f) => h('ul', {}, (arr || []).map((x) => h('li', {}, f(x))));
    app.replaceChildren(crumbs(M, 'Sifat hisoboti'), h('h1', {}, 'Sifat hisoboti'),
      h('p', {}, JSON.stringify(qa.summary)),
      h('h2', {}, `Xatolar (${(qa.errors || []).length})`), list(qa.errors, (x) => typeof x === 'string' ? x : JSON.stringify(x)),
      h('h2', {}, `Ogohlantirishlar (${(qa.warnings || []).length})`), list(qa.warnings, (x) => typeof x === 'string' ? x : JSON.stringify(x)),
      h('h2', {}, 'Yetishmayotgan kontent'), list(qa.missing_content, (x) => typeof x === 'string' ? x : `${x.what}: ${x.impact || ''}`),
      h('h2', {}, 'Matematik va notatsion topilmalar'), h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'ID'), h('th', {}, 'Turi'), h('th', {}, 'Joyi'), h('th', {}, 'Tavsif')),
        (me.findings || []).map((f) => h('tr', {}, h('td', {}, f.id), h('td', {}, f.category || f.severity || ''), h('td', {}, f.location ? Object.values(f.location).flat().join(', ') : ''), h('td', { class: 'md' }, f.finding || '')))),
      h('h2', {}, 'Avtomatik tekshiruvlar'), h('table', { class: 'tbl' }, (qa.checks || []).map((c) => h('tr', { class: c.status === 'pass' ? '' : 'weak' }, h('td', {}, c.status === 'pass' ? '✓' : '✗'), h('td', {}, c.check), h('td', {}, c.detail || '')))));
    renderMath(app);
  }

  function viewVideo(M) {
    const vid = (M.module.end_of_module || {}).full_video;
    app.replaceChildren(crumbs(M, 'To\'liq video'), h('h1', {}, 'To\'liq asl video'), videoPart(M, vid));
  }

  const notFound = () => app.replaceChildren(h('div', { class: 'card' }, 'Sahifa topilmadi. ', h('a', { href: '#/' }, 'Bosh sahifa')));

  // ------------------------------------------------------------ router
  async function route() {
    const parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    try {
      if (activeExam && (parts[0] !== 'm' || parts[1] !== activeExam.mid || parts[2] !== 'test')) {
        activeExam.session.log('blocked_key', { navigation: location.hash });
        location.hash = `#/m/${activeExam.mid}/test`; return;
      }
      if (!parts.length) return await viewHome();
      if (parts[0] === 'proctor') return await viewProctorReports();
      if (parts[0] !== 'm' || !parts[1]) return notFound();
      const M = await (cache['mod:' + parts[1]] ||= loadModule(parts[1]));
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
        case 'qa': return await viewQA(M);
        case 'video': return viewVideo(M);
        default: return notFound();
      }
    } catch (e) {
      console.error(e);
      app.replaceChildren(h('div', { class: 'card msg bad' }, 'Yuklashda xato: ' + e.message, h('p', { class: 'muted' }, 'Sahifani statik server orqali oching: python3 -m http.server (repo ildizida), so\'ng /lms/ ga kiring.')));
    }
  }
  window.addEventListener('hashchange', route);
  apiConfig().then((c) => {
    // the badge shows only outside production (static staging copy, or LMS_ENV=staging)
    const tag = document.querySelector('.topbar .stage');
    if (tag) { if (c && c.env === 'production') tag.remove(); else { tag.textContent = c ? c.env : 'staging'; tag.hidden = false; } }
    if (c) { const a = document.querySelector('.topbar a[href="#/proctor"]'); if (a) { a.href = 'admin.html'; a.textContent = 'O\'qituvchi paneli'; } }
  });
  route();
})();
