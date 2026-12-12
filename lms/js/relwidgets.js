/* Widgets for module 14 (relations and equivalence relations). All values come from lms/js/relations.js
 * (mirror of tools/lmslib/relations.py).
 *   relation-lab        a relation on A as pairs, a rule in a, b or a 0–1 matrix: digraph, matrix (click to
 *                       toggle), the four properties (+ irreflexive, asymmetric) with a counterexample each
 *   compose-lab         S ∘ R with every path a → b → c, and the powers R¹ … Rⁿ
 *   eq-classes          is R an equivalence on A? its classes [a]; otherwise what is missing and the smallest
 *                       equivalence containing R
 *   partition-lab       is a collection of subsets a partition of S? the equivalence it defines (pairs, matrix)
 *   congruence-classes  the congruence classes [0]ₘ … [m−1]ₘ on an interval of integers
 */
(function (root) {
  'use strict';
  const RL = root.Relations;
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
  const td = (text, cls, attrs) => ({ td: h('td', { class: cls || '', ...(attrs || {}) }, text) });
  const PALETTE = ['#dbeafe', '#dcfce7', '#fef3c7', '#fce7f3', '#ede9fe', '#cffafe', '#fee2e2', '#e5e7eb', '#d9f99d', '#fde68a', '#bae6fd', '#fbcfe8'];

  // directed graph of a relation on A: nodes on a circle, loops above the node, arrows with a marker
  let gid = 0;
  function digraph(A, R, color) {
    const n = A.length, W = 300, H = 260, cx = W / 2, cy = H / 2 + 6, rad = n <= 1 ? 0 : Math.min(98, 40 + 14 * n), r = 15;
    const id = 'relarrow' + (++gid);
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, class: 'rgraph', role: 'img' });
    g.append(s('defs', {}, s('marker', { id, viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', class: 'ahead' }))));
    const P = {};
    A.forEach((a, i) => { const t = -Math.PI / 2 + (2 * Math.PI * i) / Math.max(n, 1); P[a] = [cx + rad * Math.cos(t), cy + rad * Math.sin(t)]; });
    const has = new Set(R.map(([a, b]) => a + '\u0000' + b));
    for (const [a, b] of R) {
      const [x1, y1] = P[a], [x2, y2] = P[b];
      if (a === b) {
        const dx = x1 - cx, dy = y1 - cy, L = Math.hypot(dx, dy) || 1, ux = n <= 1 ? 0 : dx / L, uy = n <= 1 ? -1 : dy / L;
        const lx = x1 + ux * (r + 9), ly = y1 + uy * (r + 9);
        g.append(s('circle', { cx: lx, cy: ly, r: 10, class: 'loop' }));
        continue;
      }
      const dx = x2 - x1, dy = y2 - y1, L = Math.hypot(dx, dy) || 1, ux = dx / L, uy = dy / L;
      const both = has.has(b + '\u0000' + a), off = both ? 5 : 0, nx = -uy * off, ny = ux * off;
      g.append(s('line', { x1: x1 + ux * r + nx, y1: y1 + uy * r + ny, x2: x2 - ux * (r + 2) + nx, y2: y2 - uy * (r + 2) + ny, class: 'arc', 'marker-end': `url(#${id})` }));
    }
    A.forEach((a) => {
      const [x, y] = P[a];
      g.append(s('circle', { cx: x, cy: y, r, class: 'vtx', style: color && color[a] ? `fill:${color[a]}` : '' }));
      const t = s('text', { x, y: y + 4, 'text-anchor': 'middle', class: 'vlabel' }); t.textContent = a; g.append(t);
    });
    return g;
  }

  // 0–1 matrix; onToggle(a, b) makes the cells clickable
  function matrixView(A, R, onToggle, color) {
    const S = new Set(R.map(([a, b]) => a + '\u0000' + b));
    const head = h('tr', {}, h('th', {}, 'R'), A.map((b) => h('th', {}, b)));
    const rows = A.map((a) => h('tr', {}, h('th', {}, a), A.map((b) => {
      const on = S.has(a + '\u0000' + b);
      const attrs = { class: 'mcell' + (on ? ' on' : '') + (a === b ? ' diag' : ''), title: `(${a}, ${b})` };
      if (color && on && color[a] && color[a] === color[b]) attrs.style = `background:${color[a]}`;
      if (onToggle) { attrs.onclick = () => onToggle(a, b); attrs.class += ' click'; }
      return h('td', attrs, on ? '1' : '0');
    })));
    return h('div', { class: 'scroll' }, h('table', { class: 'tt rmatrix' }, head, rows));
  }

  const PROPS = [['reflexive', 'refleksiv'], ['symmetric', 'simmetrik'], ['antisymmetric', 'antisimmetrik'], ['transitive', 'tranzitiv']];
  const EXTRA = [['irreflexive', 'irrefleksiv'], ['asymmetric', 'asimmetrik']];
  function propsTable(p, extra) {
    const rows = PROPS.concat(extra ? EXTRA : []).map(([k, name]) => ({ cls: p[k] ? 'on' : '', cells: [name, td(p[k] ? '✓ ha' : '✗ yo‘q', p[k] ? 'ok' : 'bad'), td(p[k] ? '' : p['why_' + k], 'mono')] }));
    return table('nb', ['xossa', '', 'qarshi misol'], rows);
  }

  // ------------------------------------------------------------ relation-lab
  function relationLab(el, cfg) {
    let mode = cfg.rule ? 'rule' : 'pairs', extra = !!cfg.extra;
    const AIn = textInput(cfg.A || '{1, 2, 3, 4}', 12), RIn = textInput(cfg.R || '', 30), ruleIn = textInput(cfg.rule || 'a ≤ b', 14);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { pairs: btn('juftliklar', () => setMode('pairs')), rule: btn('qoida (a, b)', () => setMode('rule')) };
    const extraBtn = btn('irrefleksiv / asimmetrik', () => { extra = !extra; draw(); });
    function setMode(m) {
      if (m === 'pairs' && mode === 'rule') { try { RIn.value = RL.show(RL.rulePairs(AIn.value, ruleIn.value)); } catch (e) { /* keep */ } }
      mode = m; draw();
    }
    const load = (p) => {
      if (p.A) AIn.value = p.A;
      if (p.rule) { mode = 'rule'; ruleIn.value = p.rule; } else if (p.matrix) { mode = 'pairs'; try { RIn.value = RL.show(RL.matrixPairs(p.A || AIn.value, p.matrix)); } catch (e) { RIn.value = ''; } } else { mode = 'pairs'; RIn.value = p.R || '∅'; }
      if (p.extra != null) extra = !!p.extra;
      draw();
    };
    function toggle(a, b) {
      const R = RL.pairs(RIn.value), k = R.findIndex(([x, y]) => x === a && y === b);
      if (k >= 0) R.splice(k, 1); else R.push([a, b]);
      mode = 'pairs'; RIn.value = RL.show(RL.pairs(R)); draw();
    }
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      extraBtn.classList.toggle('on', extra);
      form.replaceChildren(h('div', { class: 'qline' }, h('label', {}, 'A = ', AIn), '   ',
        mode === 'pairs' ? h('label', {}, 'R = ', RIn) : h('label', {}, '(a, b) ∈ R ⇔ ', ruleIn)));
      try {
        const A = RL.elems(AIn.value);
        const R = mode === 'pairs' ? RL.pairs(RIn.value) : RL.rulePairs(AIn.value, ruleIn.value);
        const p = RL.props(A, R);
        const verdict = p.equivalence ? 'R — ekvivalentlik munosabati (refleksiv, simmetrik, tranzitiv).'
          : `R da ${R.length} ta juftlik; ${PROPS.filter(([k]) => p[k]).map(([, n]) => n).join(', ') || 'to‘rt xossaning hech biri yo‘q'}.`;
        out.replaceChildren(
          h('div', { class: 'relrow' }, digraph(A, R), matrixView(A, R, toggle)),
          mode === 'rule' ? h('div', { class: 'mono small' }, 'R = ' + RL.show(R)) : '',
          propsTable(p, extra), h('div', { class: 'verdict ' + (p.equivalence ? 'ok' : '') }, verdict),
          h('div', { class: 'hint' }, 'Matritsa katagini bosing — juftlik qo‘shiladi yoki olib tashlanadi. Refleksiv: diagonal to‘liq 1; simmetrik: matritsa diagonalga nisbatan simmetrik; grafda sirtmoq — (a, a) juftligi.'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([AIn, RIn, ruleIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.pairs, ' ', modeBtns.rule, ' ', extraBtn), form, out);
    draw();
  }

  // ------------------------------------------------------------ compose-lab
  function composeLab(el, cfg) {
    let mode = cfg.mode || 'compose';
    const RIn = textInput(cfg.R || '', 28), SIn = textInput(cfg.S || '', 28), nIn = intInput(cfg.n ?? 3, 4);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { compose: btn('kompozitsiya S ∘ R', () => { mode = 'compose'; draw(); }), power: btn('darajalar Rⁿ', () => { mode = 'power'; draw(); }) };
    const load = (p) => { if (p.mode) mode = p.mode; if (p.R != null) RIn.value = p.R; if (p.S != null) SIn.value = p.S; if (p.n != null) nIn.value = String(p.n); draw(); };
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      form.replaceChildren(h('div', { class: 'qline' }, h('label', {}, 'R = ', RIn)),
        mode === 'compose' ? h('div', { class: 'qline' }, h('label', {}, 'S = ', SIn)) : h('div', { class: 'qline' }, h('label', {}, 'n = ', nIn)));
      try {
        if (mode === 'compose') {
          const r = RL.compose(RIn.value, SIn.value);
          out.replaceChildren(
            table('nb', ['(a, b) ∈ R', '(b, c) ∈ S', 'yo‘l', 'natija'], r.paths.map((pth) => { const [a, b, c] = pth.split('→'); return { cells: [`(${a}, ${b})`, `(${b}, ${c})`, td(pth, 'mono'), `(${a}, ${c})`] }; })),
            h('div', { class: 'verdict ok' }, `S ∘ R = ${r.value}  —  ${r.size} ta juftlik.`),
            h('div', { class: 'hint' }, 'Avval R, keyin S: R dagi juftlikning ikkinchi elementi S dagi juftlikning birinchi elementiga teng bo‘lsa, (a, c) hosil bo‘ladi. Bitta (a, c) bir necha yo‘l bilan chiqishi mumkin.'));
        } else {
          const r = RL.power(RIn.value, nIn.value);
          const sup = (k) => String(k).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]);
          out.replaceChildren(table('nb', ['daraja', 'juftliklar', 'soni'], r.powers.map((x, i) => ({ cells: ['R' + sup(i + 1), td(x, 'mono'), RL.pairs(x).length] }))),
            h('div', { class: 'verdict ok' }, `R${sup(Number(nIn.value))} = ${r.value}`),
            h('div', { class: 'hint' }, 'R¹ = R, Rⁿ⁺¹ = Rⁿ ∘ R. (a, b) ∈ Rⁿ ⇔ a dan b ga R bo‘ylab aynan n qadamli yo‘l bor.'));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([RIn, SIn, nIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.compose, ' ', modeBtns.power), form, out);
    draw();
  }

  // ------------------------------------------------------------ eq-classes
  function eqClasses(el, cfg) {
    let mode = cfg.rule ? 'rule' : 'pairs', showClosure = false;
    const AIn = textInput(cfg.A || '0..7', 12), RIn = textInput(cfg.R || '', 30), ruleIn = textInput(cfg.rule || 'mod(a - b, 4) = 0', 16);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { pairs: btn('juftliklar', () => { mode = 'pairs'; draw(); }), rule: btn('qoida (a, b)', () => { mode = 'rule'; draw(); }) };
    const load = (p) => { if (p.A) AIn.value = p.A; if (p.rule) { mode = 'rule'; ruleIn.value = p.rule; } else { mode = 'pairs'; RIn.value = p.R || '∅'; } showClosure = false; draw(); };
    function chips(blocks, color) { return h('div', { class: 'classes' }, blocks.map((b) => h('span', { class: 'cls', style: `background:${color[b[0]]}` }, `[${b[0]}] = ${RL.showSet(b)}`))); }
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      form.replaceChildren(h('div', { class: 'qline' }, h('label', {}, 'A = ', AIn), '   ',
        mode === 'pairs' ? h('label', {}, 'R = ', RIn) : h('label', {}, '(a, b) ∈ R ⇔ ', ruleIn)));
      try {
        const A = RL.elems(AIn.value);
        const R = mode === 'pairs' ? RL.pairs(RIn.value) : RL.rulePairs(AIn.value, ruleIn.value);
        const p = RL.props(A, R);
        const parts = [];
        if (p.equivalence) {
          const blocks = RL.blocks(RL.classes(A, R).value), color = {};
          blocks.forEach((b, i) => b.forEach((x) => (color[x] = PALETTE[i % PALETTE.length])));
          parts.push(h('div', { class: 'verdict ok' }, `Ekvivalentlik munosabati: ${blocks.length} ta ekvivalentlik sinfi. Ular A ning bo‘linishini hosil qiladi.`),
            chips(blocks, color), h('div', { class: 'relrow' }, digraph(A, R, color), matrixView(A, R, null, color)));
        } else {
          const miss = PROPS.filter(([k]) => k !== 'antisymmetric' && !p[k]).map(([k, name]) => `${name} emas: ${p['why_' + k]}`);
          parts.push(h('div', { class: 'verdict bad' }, 'Ekvivalentlik munosabati emas — sinflar aniqlanmaydi.'), h('ul', {}, miss.map((m) => h('li', { class: 'mono' }, m))),
            h('div', { class: 'relrow' }, digraph(A, R), matrixView(A, R)),
            h('div', {}, btn(showClosure ? 'yopish' : 'R ni o‘z ichiga olgan eng kichik ekvivalentlik', () => { showClosure = !showClosure; draw(); })));
          if (showClosure) {
            const c = RL.closure(A, R, 'e'), blocks = RL.blocks(c.classes), color = {};
            blocks.forEach((b, i) => b.forEach((x) => (color[x] = PALETTE[i % PALETTE.length])));
            parts.push(h('div', { class: 'verdict ok' }, `${c.added} ta juftlik qo‘shildi (refleksiv, simmetrik va tranzitiv yopilma): ${blocks.length} ta sinf.`), chips(blocks, color),
              h('div', { class: 'mono small' }, c.value));
          }
        }
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([AIn, RIn, ruleIn], () => { showClosure = false; draw(); });
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.pairs, ' ', modeBtns.rule), form, out);
    draw();
  }

  // ------------------------------------------------------------ partition-lab
  function partitionLab(el, cfg) {
    const SIn = textInput(cfg.S || '1..6', 12), BIn = textInput(cfg.blocks || '', 30);
    const out = h('div', {});
    const load = (p) => { if (p.S) SIn.value = p.S; if (p.blocks != null) BIn.value = p.blocks; draw(); };
    function draw() {
      try {
        const S = RL.elems(SIn.value), r = RL.partition(SIn.value, BIn.value), bs = RL.blocks(BIn.value);
        const rows = bs.map((b, i) => ({ cells: [`A${String(i + 1).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[+c])}`, td(RL.showSet(b), 'mono'), b.length, b.length * b.length] }));
        const parts = [table('nb', ['qism to‘plam', 'elementlar', '|Aᵢ|', '|Aᵢ|²'], rows)];
        if (r.value) {
          const color = {}; bs.forEach((b, i) => b.forEach((x) => (color[x] = PALETTE[i % PALETTE.length])));
          const R = RL.pairs(r.pairs);
          parts.push(h('div', { class: 'verdict ok' }, `Bo‘linish: qism to‘plamlar bo‘sh emas, o‘zaro kesishmaydi, birlashmasi S. Mos ekvivalentlik munosabatida ${r.size} ta juftlik (Σ |Aᵢ|²).`),
            h('div', { class: 'relrow' }, digraph(S, R, color), matrixView(S, R, null, color)), h('div', { class: 'mono small' }, 'R = ' + r.pairs));
        } else {
          parts.push(h('div', { class: 'verdict bad' }, `Bo‘linish emas: ${r.reason}.`));
        }
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([SIn, BIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'S = ', SIn), '   ', h('label', {}, 'qism to‘plamlar: ', BIn)), out);
    draw();
  }

  // ------------------------------------------------------------ congruence-classes
  function congruenceClasses(el, cfg) {
    const mIn = intInput(cfg.m ?? 4, 4), loIn = intInput(cfg.lo ?? -8, 5), hiIn = intInput(cfg.hi ?? 11, 5), aIn = intInput(cfg.a ?? '', 5);
    const out = h('div', {});
    const load = (p) => { if (p.m != null) mIn.value = String(p.m); if (p.lo != null) loIn.value = String(p.lo); if (p.hi != null) hiIn.value = String(p.hi); aIn.value = p.a == null ? '' : String(p.a); draw(); };
    function draw() {
      try {
        const m = Number(mIn.value), lo = Number(loIn.value), hi = Number(hiIn.value);
        if (!Number.isInteger(m) || m < 2 || m > 12) throw new RL.RelError('m 2 dan 12 gacha');
        if (!Number.isInteger(lo) || !Number.isInteger(hi) || hi < lo) throw new RL.RelError('oraliqni to‘g‘ri kiriting');
        const a = aIn.value === '' ? null : Number(aIn.value);
        const ra = a == null ? null : RL.cong(a, m, lo, hi).rep;
        const rows = [];
        for (let r = 0; r < m; r++) {
          const c = RL.cong(r, m, lo, hi);
          rows.push({ cls: r === ra ? 'on' : '', cells: [`[${r}]${String(m).replace(/\d/g, (x) => '₀₁₂₃₄₅₆₇₈₉'[+x])}`, td('{…, ' + c.list.map((x) => (x === a ? `‹${x}›` : x)).join(', ') + ', …}', 'mono'), `${r} + ${m}k`] });
        }
        const parts = [table('nb', ['sinf', `[${lo}; ${hi}] dagi elementlari`, 'umumiy ko‘rinish'], rows)];
        if (a != null) parts.push(h('div', { class: 'verdict ok' }, `${a} = ${m} · ${(a - ra) / m < 0 ? '(' + (a - ra) / m + ')' : (a - ra) / m} + ${ra}, demak ${a} ∈ [${ra}]${String(m).replace(/\d/g, (x) => '₀₁₂₃₄₅₆₇₈₉'[+x])} (qoldiq a mod m manfiy bo‘lmaydi).`));
        parts.push(h('div', { class: 'hint' }, `m modul bo‘yicha taqqoslash sinflari ${m} ta; har bir butun son aynan bittasiga tegishli — bu butun sonlar to‘plamining bo‘linishi.`));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([mIn, loIn, hiIn, aIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'm = ', mIn), '   ', h('label', {}, 'oraliq: ', loIn, ' … ', hiIn), '   ', h('label', {}, 'son a = ', aIn)), out);
    draw();
  }

  Object.assign(C.REGISTRY, { 'relation-lab': relationLab, 'compose-lab': composeLab, 'eq-classes': eqClasses, 'partition-lab': partitionLab, 'congruence-classes': congruenceClasses });
})(typeof self !== 'undefined' ? self : this);
