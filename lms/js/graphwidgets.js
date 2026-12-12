/* Widgets for module 15 (graphs, graph models and trees). All values come from lms/js/graphs.js
 * (mirror of tools/lmslib/graphs.py).
 *   graph-types       vertices and edges {x, y} / arcs (x, y): the drawing, the three model questions
 *                     (direction, multiple edges, loops) and the graph type of table 15.1.1
 *   precedence-graph  a program of assignments: which statements must run before which, the precedence
 *                     graph and the parallel steps
 *   tree-checker      is an undirected graph a tree (connected, no simple cycle)? a forest? n − 1 edges,
 *                     the cycle that breaks it, and the simple paths between two vertices (theorem 1)
 *   rooted-tree       a rooted tree ("a: b c; b: d") or a tree with a chosen root: parent, children,
 *                     siblings, ancestors, descendants, leaves, internal vertices, levels, height, m-ary
 *   mary-tree         full m-ary trees: n, i, l from one of them (theorem 4), at most m^h leaves and
 *                     h ≥ ⌈log_m l⌉ (theorem 5, corollary 1)
 */
(function (root) {
  'use strict';
  const G = root.Graphs;
  const C = root.Components;
  const { h } = C;
  const SVG = 'http://www.w3.org/2000/svg';
  const s = (tag, attrs, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v); kids.forEach((k) => e.append(k)); return e; };
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const intInput = (v, w = 6) => h('input', { type: 'number', class: 'short', step: '1', value: v == null ? '' : String(v), style: `width:${w}em` });
  const textInput = (v, w = 16, cls = 'short mono') => h('input', { class: cls, value: v == null ? '' : String(v), spellcheck: 'false', style: `width:${w}em` });
  const btn = (label, onclick, cls = 'chip') => h('button', { type: 'button', class: cls, onclick }, label);
  const err = (e) => h('div', { class: 'msg err' }, e.message || String(e));
  const live = (inputs, fn) => inputs.forEach((i) => i.addEventListener('input', fn));
  const table = (cls, head, rows) => h('div', { class: 'scroll' }, h('table', { class: 'tt ' + cls },
    h('tr', {}, head.map((x) => h('th', {}, x))), rows.map((r) => h('tr', { class: r.cls || '' }, r.cells.map((c) => (c && c.td ? c.td : h('td', {}, c)))))));
  const td = (text, cls) => ({ td: h('td', { class: cls || '' }, text) });
  const yes = (b) => td(b ? 'ha' : 'yo‘q', b ? 'ok' : 'bad');
  const plain = (b) => td(b ? 'ha' : 'yo‘q');
  const txt = (x, y, str, cls = 'vlabel') => { const t = s('text', { x, y, 'text-anchor': 'middle', class: cls }); t.textContent = str; return t; };

  // ------------------------------------------------------------ drawing a (multi)graph on a circle
  let gid = 0;
  function drawGraph(V, E, opts = {}) {
    const n = V.length, W = 320, H = 270, cx = W / 2, cy = H / 2 + 4, rad = n <= 1 ? 0 : Math.min(100, 38 + 13 * n), r = 15;
    const id = 'grarrow' + (++gid);
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, class: 'rgraph', role: 'img' });
    g.append(s('defs', {}, s('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', class: 'ahead' }))));
    const P = {};
    V.forEach((a, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(n, 1); P[a] = [cx + rad * Math.cos(t), cy + rad * Math.sin(t)]; });
    const hot = new Set(opts.hot || []);
    // group parallel edges/arcs by the unordered pair, then fan them out
    const groups = new Map();
    E.forEach((e, i) => { const k = [e[1], e[2]].sort().join('\u0000'); if (!groups.has(k)) groups.set(k, []); groups.get(k).push([e, i]); });
    for (const list of groups.values()) {
      list.forEach(([e, i], j) => {
        const [kind, a, b] = e, cls = 'arc' + (hot.has(i) ? ' hot' : '');
        const [x1, y1] = P[a], [x2, y2] = P[b];
        if (a === b) {
          const dx = x1 - cx, dy = y1 - cy, L = Math.hypot(dx, dy) || 1, ux = n <= 1 ? 0 : dx / L, uy = n <= 1 ? -1 : dy / L;
          const rr = 9 + 4 * j, lx = x1 + ux * (r + rr - 2), ly = y1 + uy * (r + rr - 2);
          g.append(s('circle', { cx: lx, cy: ly, r: rr, class: 'loop' + (hot.has(i) ? ' hot' : '') }));
          if (kind === 'd') g.append(s('path', { d: `M${lx + rr} ${ly - 1} l0 2`, class: cls, 'marker-end': `url(#${id})` }));
          return;
        }
        const k = list.length, off = (j - (k - 1) / 2) * 22;
        const flip = a > b ? -1 : 1;           // the same side for both directions of a pair
        const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
        const mx = (x1 + x2) / 2 - uy * off * flip, my = (y1 + y2) / 2 + ux * off * flip;
        const sx = x1 + ux * r, sy = y1 + uy * r, ex = x2 - ux * (r + 2), ey = y2 - uy * (r + 2);
        const attrs = { d: `M${sx} ${sy} Q${mx} ${my} ${ex} ${ey}`, class: cls, fill: 'none' };
        if (kind === 'd') attrs['marker-end'] = `url(#${id})`;
        g.append(s('path', attrs));
      });
    }
    V.forEach((a) => {
      const [x, y] = P[a];
      const c = s('circle', { cx: x, cy: y, r, class: 'vtx' + ((opts.mark || {})[a] ? ' ' + opts.mark[a] : '') });
      g.append(c, txt(x, y + 4, a));
    });
    return g;
  }

  // ------------------------------------------------------------ drawing a rooted tree by levels
  function drawTree(t, opts = {}) {
    const kids = t.children, x = {}, depth = t.level_of;
    let next = 0;
    const place = (v) => { if (!kids[v].length) { x[v] = next++; return; } kids[v].forEach(place); x[v] = (x[kids[v][0]] + x[kids[v][kids[v].length - 1]]) / 2; };
    place(t.root);
    const cols = Math.max(next, 1), dxs = Math.max(30, Math.min(54, 300 / cols)), W = Math.max(220, cols * dxs + 40), H = 50 + 56 * t.height + 30;
    const X = (v) => 20 + dxs / 2 + x[v] * dxs + (W - 40 - cols * dxs) / 2, Y = (v) => 28 + 56 * depth[v];
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, class: 'rgraph gtree', role: 'img' });
    for (const v of t.order) for (const c of kids[v]) g.append(s('line', { x1: X(v), y1: Y(v), x2: X(c), y2: Y(c), class: 'arc' }));
    for (let k = 0; k <= t.height; k++) g.append(txt(10, 28 + 56 * k + 4, String(k), 'lvl'));
    for (const v of t.order) {
      const c = s('circle', { cx: X(v), cy: Y(v), r: 13, class: 'vtx' + ((opts.mark || {})[v] ? ' ' + opts.mark[v] : '') + (opts.onPick ? ' click' : '') });
      if (opts.onPick) c.addEventListener('click', () => opts.onPick(v));
      const lab = txt(X(v), Y(v) + 4, v);
      if (opts.onPick) lab.addEventListener('click', () => opts.onPick(v));
      g.append(c, lab);
    }
    return g;
  }

  // ------------------------------------------------------------ graph-types
  const QUESTIONS = [['directed', 'Qirralar yo‘naltirilganmi?'], ['multiple', 'Karrali qirralar bormi?'], ['loops', 'Sirtmoqlar bormi?']];
  function graphTypes(el, cfg) {
    const VIn = textInput(cfg.V || '{a, b, c, d}', 14), EIn = textInput(cfg.E || '', 34);
    const out = h('div', {});
    const load = (p) => { VIn.value = p.V || ''; EIn.value = p.E || ''; draw(); };
    function draw() {
      try {
        const [V, E] = G.graph({ V: VIn.value.trim() ? VIn.value : null, E: EIn.value });
        const c = G.classify(V, E);
        const rows = QUESTIONS.map(([k, q]) => ({ cells: [q, k === 'directed' ? td(c.directed ? (c.undirected ? 'ikkala turdagi qirralar' : 'ha (yoylar)') : 'yo‘q') : plain(c[k]),
          k === 'multiple' ? (c.multi.join(', ') || '') : k === 'loops' ? (c.loops ? c.loop_vertices : '') : ''] }));
        const parts = [h('div', { class: 'relrow' }, drawGraph(V, E)), table('nb', ['savol', 'javob', 'qayerda'], rows),
          h('div', { class: 'verdict ok' }, `Graf turi: ${c.name}. Uchlar n = ${c.n}, qirralar (yoylar) soni ${c.m}.`)];
        if (c.directed) {
          parts.push(table('nb', ['uch', 'chiquvchi yoylar', 'kiruvchi yoylar'], V.map((v) => ({ cells: [v, String(c.out[v]), String(c.in[v])] }))));
        }
        parts.push(h('div', { class: 'hint' }, `Qirra — {x, y}, yoy — (x, y); takrorlangan qirra karrali, {x, x} — sirtmoq. ${c.n} uchli oddiy grafda ko‘pi bilan n(n − 1)/2 = ${c.n * (c.n - 1) / 2} ta qirra bo‘ladi.`));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([VIn, EIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'V = ', VIn)), h('div', { class: 'qline' }, h('label', {}, 'E = ', EIn)), out);
    draw();
  }

  // ------------------------------------------------------------ precedence-graph
  function precedenceGraph(el, cfg) {
    let mode = cfg.mode || 'flow', pick = cfg.s || null;
    const PIn = h('textarea', { class: 'mono', rows: 4, spellcheck: 'false', style: 'width:100%' });
    PIn.value = cfg.P || '';
    const out = h('div', {});
    const modeBtns = { flow: btn('o‘qilgan qiymatlar bo‘yicha', () => { mode = 'flow'; draw(); }), full: btn('+ qayta yozish tartibi', () => { mode = 'full'; draw(); }) };
    const load = (p) => { PIn.value = p.P || ''; mode = p.mode || 'flow'; pick = p.s || null; draw(); };
    function layered(r, direct, layerOf) {
      const L = r.layers.length, rows = r.layers.map((x) => (x === '∅' ? [] : x.slice(1, -1).split(', ')));
      const W = 320, H = 40 + 64 * (L - 1) + 30;
      const pos = {};
      rows.forEach((row, k) => row.forEach((v, j) => { pos[v] = [W * (j + 1) / (row.length + 1), H - 28 - 64 * k]; }));
      const id = 'grarrow' + (++gid);
      const g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, class: 'rgraph', role: 'img' });
      g.append(s('defs', {}, s('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', class: 'ahead' }))));
      const before = new Set(pick && r.before[pick] !== '∅' ? r.before[pick].slice(1, -1).split(', ') : []);
      for (const b of r.labels) {
        for (const a of direct[b]) {
          const [x1, y1] = pos[a], [x2, y2] = pos[b], dx = x2 - x1, dy = y2 - y1, Ln = Math.hypot(dx, dy) || 1, ux = dx / Ln, uy = dy / Ln;
          g.append(s('line', { x1: x1 + ux * 16, y1: y1 + uy * 16, x2: x2 - ux * 18, y2: y2 - uy * 18, class: 'arc' + (pick && (b === pick || before.has(b)) && before.has(a) ? ' hot' : ''), 'marker-end': `url(#${id})` }));
        }
      }
      for (const v of r.labels) {
        const [x, y] = pos[v];
        const c = s('circle', { cx: x, cy: y, r: 16, class: 'vtx click' + (v === pick ? ' sel' : before.has(v) ? ' anc' : '') });
        c.addEventListener('click', () => { pick = pick === v ? null : v; draw(); });
        const t = txt(x, y + 4, v); t.addEventListener('click', () => { pick = pick === v ? null : v; draw(); });
        g.append(c, t);
      }
      rows.forEach((row, k) => g.append(txt(14, H - 28 - 64 * k + 4, `${k + 1}`, 'lvl')));
      return g;
    }
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      try {
        const P = G.program(PIn.value);
        const r = G.precedence(PIn.value, mode);
        if (pick && !(pick in r.before)) pick = null;
        const direct = r._direct;
        const rows = P.map(([lab, w, rd]) => ({ cls: lab === pick ? 'on' : '', cells: [lab, td(`${w} := …`, 'mono'), rd.join(', ') || '—', td(r.direct[lab], 'mono'), td(r.before[lab], 'mono')] }));
        const parts = [h('div', { class: 'relrow' }, layered(r, direct, r._layer)),
          table('nb', ['operator', 'yozadi', 'o‘qiydi', 'bevosita bog‘liq', 'oldin bajarilishi shart'], rows),
          h('div', { class: 'verdict ok' }, `Parallel bajarishda ${r.steps} bosqich yetarli: ` + r.layers.map((x, k) => `${k + 1}) ${x}`).join('; ') + '.')];
        if (pick) parts.push(h('div', { class: 'verdict' }, `${pick} dan oldin bajarilishi shart: ${r.before[pick]}.`));
        parts.push(h('div', { class: 'hint' }, mode === 'flow'
          ? 'Yoy Sⱼ → Sᵢ: Sᵢ o‘qiydigan o‘zgaruvchining qiymatini oxirgi marta Sⱼ yozgan (ma’ruzadagi 8-misol shunday chizilgan). Operatorni bosing — undan oldin bajarilishi shart bo‘lganlar ajratiladi.'
          : 'Qo‘shimcha: bir o‘zgaruvchini qayta yozuvchi operator uni oldin yozgan va o‘qigan operatorlardan keyin bajarilishi kerak — aks holda natija o‘zgaradi.'));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([PIn], draw);
    el.append(presetsBar(cfg.presets, load), PIn, h('div', {}, modeBtns.flow, ' ', modeBtns.full), out);
    draw();
  }

  // ------------------------------------------------------------ tree-checker
  function treeChecker(el, cfg) {
    const VIn = textInput(cfg.V || '', 14), EIn = textInput(cfg.E || '', 34), uIn = textInput(cfg.u ?? '', 3), vIn = textInput(cfg.v ?? '', 3);
    const out = h('div', {});
    const load = (p) => { VIn.value = p.V || ''; EIn.value = p.E || ''; uIn.value = p.u ?? ''; vIn.value = p.v ?? ''; draw(); };
    function draw() {
      try {
        const [V, E] = G.graph({ V: VIn.value.trim() ? VIn.value : null, E: EIn.value });
        const t = G.tree(V, E);
        const hot = [];
        if (t.cycle) {
          const cy = t.cycle.split(', ');
          for (let k = 0; k + 1 < cy.length; k++) {
            const a = cy[k], b = cy[k + 1], j = E.findIndex((e, i) => !hot.includes(i) && ((e[1] === a && e[2] === b) || (e[1] === b && e[2] === a)));
            if (j >= 0) hot.push(j);
          }
        }
        const rows = [{ cells: ['bog‘langanmi?', yes(t.connected), t.connected ? '' : `komponentlar: ${t.components}`] },
          { cells: ['oddiy sikl yo‘qmi?', yes(t.acyclic), t.cycle ? `sikl: ${t.cycle}` : ''] },
          { cells: ['qirralar soni n − 1 mi?', yes(t.m === t.n - 1), `${t.m} ta qirra, n − 1 = ${t.n - 1}`] }];
        const parts = [h('div', { class: 'relrow' }, drawGraph(V, E, { hot })), table('nb', ['shart', '', ''], rows),
          h('div', { class: 'verdict ' + (t.tree ? 'ok' : '') }, (t.tree ? 'Daraxt' : t.forest ? 'O‘rmon (daraxt emas)' : 'Daraxt emas') + ': ' + t.reason + '.')];
        if (uIn.value.trim() && vIn.value.trim()) {
          const p = G.simplePaths(V, E, uIn.value, vIn.value);
          parts.push(h('div', { class: 'verdict' }, `${uIn.value.trim()} dan ${vIn.value.trim()} ga oddiy yo‘llar soni: ${p.value}` + (p.value ? ' — ' + p.paths.map((x) => '‹' + x + '›').join('  ') : '') +
            (t.tree ? ' (daraxtda yo‘l doim yagona — 1-teorema).' : '.')));
        }
        parts.push(h('div', { class: 'hint' }, 'Daraxt — bog‘langan, oddiy sikli yo‘q yo‘naltirilmagan graf. Sikl qizil rangda. Yo‘llarni ko‘rish uchun ikki uchni kiriting.'));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([VIn, EIn, uIn, vIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'V = ', VIn)), h('div', { class: 'qline' }, h('label', {}, 'E = ', EIn)),
      h('div', { class: 'qline' }, h('label', {}, 'yo‘l: ', uIn), ' → ', vIn), out);
    draw();
  }

  // ------------------------------------------------------------ rooted-tree
  const RELS = [['parent', 'ota-onasi'], ['children', 'farzandlari'], ['siblings', 'aka-ukalari'], ['ancestors', 'ajdodlari'], ['descendants', 'avlodlari'], ['level', 'darajasi']];
  function rootedTree(el, cfg) {
    let mode = cfg.T != null || cfg.E == null ? 'spec' : 'graph', pick = cfg.v || null;
    const TIn = textInput(cfg.T || '', 34), VIn = textInput(cfg.V || '', 14), EIn = textInput(cfg.E || '', 34), rIn = textInput(cfg.root || '', 3);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { spec: btn('ota-ona: farzandlar', () => { mode = 'spec'; draw(); }), graph: btn('daraxt + ildiz', () => { mode = 'graph'; draw(); }) };
    const load = (p) => {
      if (p.T != null) { mode = 'spec'; TIn.value = p.T; } else { mode = 'graph'; VIn.value = p.V || ''; EIn.value = p.E || ''; rIn.value = p.root || ''; }
      pick = p.v || null; draw();
    };
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      form.replaceChildren(...(mode === 'spec' ? [h('div', { class: 'qline' }, h('label', {}, 'T = ', TIn))]
        : [h('div', { class: 'qline' }, h('label', {}, 'V = ', VIn), '   ', h('label', {}, 'ildiz: ', rIn)), h('div', { class: 'qline' }, h('label', {}, 'E = ', EIn))]));
      try {
        const chk = mode === 'spec' ? { T: TIn.value } : { V: VIn.value.trim() ? VIn.value : null, E: EIn.value, root: rIn.value.trim() || undefined };
        const t = G.run('rtree', chk);
        if (pick && !(pick in t.children)) pick = null;
        const mark = {};
        const parts = [];
        if (pick) {
          const rel = (w) => G.run('rel', { ...chk, v: pick, what: w });
          const set = (w) => { const v = rel(w).value; return v === '∅' ? [] : v.slice(1, -1).split(', '); };
          set('ancestors').forEach((x) => { mark[x] = 'anc'; });
          set('descendants').forEach((x) => { mark[x] = 'desc'; });
          set('siblings').forEach((x) => { mark[x] = 'sib'; });
          mark[pick] = 'sel';
          parts.push(table('nb', ['', pick], RELS.map(([w, name]) => ({ cells: [`${pick} ning ${name}`, td(w === 'parent' && pick === t.root ? '— (ildiz)' : String(rel(w).value), 'mono')] }))));
          if (mode === 'graph') parts.push(h('div', {}, btn(`${pick} ni ildiz qilish`, () => { rIn.value = pick; draw(); })));
        }
        const fullTxt = t.full ? (t.full_m === 2 ? 'ha, to‘la binar daraxt' : `ha, to‘la ${t.full_m}-ar daraxt`) : (t.internal_count ? `yo‘q (ichki uchlarda farzandlar soni har xil)` : 'bitta uch');
        const sum = table('nb', ['', ''], [
          { cells: ['ildiz', t.root] }, { cells: ['barglar', td(`${t.leaves} — ${t.leaf_count} ta`, 'mono')] },
          { cells: ['ichki uchlar', td(`${t.internal} — ${t.internal_count} ta`, 'mono')] },
          { cells: ['darajalar', td(t.levels.map((x, k) => `${k}: ${x}`).join('   '), 'mono')] },
          { cells: ['balandlik h', String(t.height)] },
          { cells: ['m-ar daraxt (eng kichik m)', String(t.m_min || '—')] }, { cells: ['to‘la m-ar daraxtmi?', fullTxt] },
          { cells: ['muvozanatlashganmi?', t.balanced ? 'ha (barglar h yoki h − 1 darajada)' : 'yo‘q'] },
          { cells: ['uchlar va qirralar', `n = ${t.n}, qirralar n − 1 = ${t.m}`] }]);
        out.replaceChildren(h('div', { class: 'relrow' }, drawTree(t, { mark, onPick: (v) => { pick = pick === v ? null : v; draw(); } }), sum), ...parts,
          h('div', { class: 'hint' }, 'Uchni bosing: u sariq, ajdodlari ko‘k, avlodlari yashil, aka-ukalari pushti rangda. Chapdagi raqamlar — darajalar.'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([TIn, VIn, EIn, rIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.spec, ' ', modeBtns.graph), form, out);
    draw();
  }

  // ------------------------------------------------------------ mary-tree
  const GIVEN = { n: 'uchlar soni n', i: 'ichki uchlar soni i', l: 'barglar soni l' };
  function maryTree(el, cfg) {
    let mode = cfg.mode || 'mary', given = ['n', 'i', 'l'].find((k) => cfg[k] != null) || 'i';
    const mIn = intInput(cfg.m ?? 2, 5), xIn = intInput(cfg[given] ?? 3, 8), hIn = intInput(cfg.h ?? 3, 5), lIn = intInput(cfg.l ?? 10, 8);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { mary: btn('to‘la m-ar: n, i, l', () => { mode = 'mary'; draw(); }), bound: btn('balandlik va barglar', () => { mode = 'bound'; draw(); }) };
    const gBtns = Object.fromEntries(Object.keys(GIVEN).map((k) => [k, btn(k, () => { given = k; draw(); })]));
    const load = (p) => {
      mode = p.mode || 'mary'; if (p.m != null) mIn.value = String(p.m);
      const g = ['n', 'i', 'l'].find((k) => p[k] != null);
      if (mode === 'mary' && g) { given = g; xIn.value = String(p[g]); }
      if (p.h != null) hIn.value = String(p.h);
      if (mode === 'bound' && p.l != null) lIn.value = String(p.l);
      draw();
    };
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      Object.entries(gBtns).forEach(([k, b]) => b.classList.toggle('on', k === given));
      form.replaceChildren(mode === 'mary'
        ? h('div', { class: 'qline' }, h('label', {}, 'm = ', mIn), '   berilgan: ', gBtns.n, ' ', gBtns.i, ' ', gBtns.l, '   ', h('label', {}, GIVEN[given] + ' = ', xIn))
        : h('div', { class: 'qline' }, h('label', {}, 'm = ', mIn), '   ', h('label', {}, 'balandlik h = ', hIn), '   ', h('label', {}, 'barglar l = ', lIn)));
      try {
        if (mode === 'mary') {
          const r = G.mary(mIn.value, given, xIn.value);
          const parts = [h('div', { class: 'steps mono' }, r.steps.map((x) => h('div', {}, x)))];
          if (r.valid) {
            parts.push(table('nb', ['n (uchlar)', 'i (ichki uchlar)', 'l (barglar)', 'qirralar n − 1'], [{ cells: [String(r.n), String(r.i), String(r.l), String(r.edges)] }]),
              h('div', { class: 'verdict ok' }, `Tekshiruv: n = i + l = ${r.i} + ${r.l} = ${r.n}; n = m·i + 1 = ${mIn.value}·${r.i} + 1.`));
          } else parts.push(h('div', { class: 'verdict' }, r.reason + '.'));
          parts.push(h('div', { class: 'hint' }, 'To‘la m-ar daraxtda har bir ichki uchning aynan m ta farzandi bor: n = m·i + 1 (3-teorema) va n = i + l (4-teorema).'));
          out.replaceChildren(...parts);
        } else {
          const m = mIn.value, b = G.leafBound(m, hIn.value);
          const parts = [h('div', { class: 'verdict ok' }, `Balandligi ${hIn.value} bo‘lgan ${m}-ar daraxtda ko‘pi bilan m^h = ${m}^${hIn.value} = ${b.value} ta barg bor (5-teorema).`)];
          if (Number(m) >= 2) {
            const q = G.minHeight(m, lIn.value);
            parts.push(h('div', { class: 'verdict ok' }, `${lIn.value} bargli ${m}-ar daraxtning balandligi kamida ⌈log_${m} ${lIn.value}⌉ = ${q.value}` +
              (q.value ? `, chunki ${m}^${q.value - 1} = ${q.low} < ${lIn.value} ≤ ${q.high} = ${m}^${q.value}` : '') + ' (1-natija).'));
          }
          parts.push(h('div', { class: 'hint' }, 'To‘la va muvozanatlashgan m-ar daraxtda balandlik aynan ⌈log_m l⌉ ga teng.'));
          out.replaceChildren(...parts);
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([mIn, xIn, hIn, lIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.mary, ' ', modeBtns.bound), form, out);
    draw();
  }

  Object.assign(C.REGISTRY, { 'graph-types': graphTypes, 'precedence-graph': precedenceGraph, 'tree-checker': treeChecker, 'rooted-tree': rootedTree, 'mary-tree': maryTree });
})(typeof self !== 'undefined' ? self : this);
