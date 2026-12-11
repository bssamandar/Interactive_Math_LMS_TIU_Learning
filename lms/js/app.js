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
 */
(function () {
  'use strict';
  const { h, mount } = Components;
  const BASE = (window.LMS_CONTENT_BASE || '../content/modules').replace(/\/$/, '');
  const RESTRICTED = (window.LMS_RESTRICTED_BASE || '../restricted/build').replace(/\/$/, '');
  const app = document.getElementById('app');
  const cache = {};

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
  async function viewHome() {
    const idx = await getJSON(`${BASE}/index.json`);
    app.replaceChildren(
      h('header', { class: 'hero' }, h('h1', {}, idx.course), h('p', {}, idx.department), h('p', { class: 'muted' }, 'Staging ko\'rinishi — ishlab chiqarishga import faqat egasining yakuniy tasdig\'idan keyin.')),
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

  function videoPart(M, vid) {
    const v = M.vidById[vid];
    if (v && v.status === 'ready') {
      const src = `${M.dir}/${v.mp4}`;
      const video = h('video', { controls: '', preload: 'metadata', src, poster: v.poster ? `${M.dir}/${v.poster}` : null });
      if (v.subtitles) for (const s of v.subtitles) video.append(h('track', { kind: 'subtitles', src: `${M.dir}/${s.src}`, srclang: s.lang, label: s.label || s.lang }));
      return h('div', { class: 'video' }, video);
    }
    return h('div', { class: 'video placeholder' }, h('div', {}, '▶'), h('div', {}, `Video: ${vid}`), h('div', { class: 'muted' }, 'O\'qituvchi videosi hali yuklanmagan (pending owner upload). Taymkodlar o\'ylab topilmaydi.'));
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

  async function viewTest(M) {
    const restricted = await getJSON(`${RESTRICTED}/${M.id}/assessment.json`, true);
    const head = [crumbs(M, 'Mavzuviy nazorat'), h('h1', {}, 'Mavzuviy nazorat')];
    if (!restricted) {
      const bp = await getJSON(`${M.dir}/assessment.json`);
      app.replaceChildren(...head, h('div', { class: 'note' }, 'Test savollari himoyalangan omborda saqlanadi va bu ochiq nashrda ko\'rsatilmaydi. Quyida faqat test tuzilmasi (blueprint).'),
        h('table', { class: 'tbl' }, h('tr', {}, h('th', {}, 'ID'), h('th', {}, 'Turi'), h('th', {}, 'Ball'), h('th', {}, 'Manba')), bp.items.map((i) => h('tr', {}, h('td', {}, i.id), h('td', {}, i.type), h('td', {}, i.points), h('td', {}, i.source_slide)))));
      return;
    }
    const s = restricted.settings || {};
    const sec = h('section');
    let score = 0; const got = {};
    const total = restricted.items.reduce((a, i) => a + (i.points || 0), 0);
    const scoreEl = h('div', { class: 'score' });
    const upd = () => { score = Object.entries(got).reduce((a, [id, ok]) => a + (ok ? (restricted.items.find((i) => i.id === id).points || 0) : 0), 0); scoreEl.textContent = `Ball: ${score} / ${total} (o'tish chegarasi ${s.pass_percent || 60}%)`; };
    restricted.items.forEach((it) => Exercises.render(sec, Object.assign({ level: 'test', feedback: { correct: 'Qabul qilindi.', incorrect: 'Javob noto\'g\'ri.' } }, it),
      { dialect: M.module.dialect, renderMath, onResult: (id, ok) => { if (!(id in got)) { got[id] = ok; upd(); } } }));
    upd();
    app.replaceChildren(...head, h('div', { class: 'note warn' }, `STAGING: himoyalangan test mahalliy restricted/ papkadan yuklandi. Vaqt: ${s.time_limit_min || '—'} daqiqa · urinishlar: ${s.attempts || '—'}`), scoreEl, sec);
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
      if (!parts.length) return await viewHome();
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
  route();
})();
