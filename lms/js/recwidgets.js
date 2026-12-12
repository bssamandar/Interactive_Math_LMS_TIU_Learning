/* Widgets for module 13 (recursive definitions, structural induction, recursive algorithms). All values
 * come from lms/js/recursion.js (mirror of tools/lmslib/recursion.py).
 *   rset-builder    a recursively defined set (integers: basis + rule in x, y) or Σ* (strings), level by level
 *   wff-checker     is a string a well-formed formula (examples 8, 9)? construction order, parentheses
 *   tree-builder    full binary trees written "." / (T1 T2): drawing, n(T), h(T), leaves, 2^(h+1) − 1
 *   lex-grid        a_{m,n} of example 13 computed in lexicographic order, compared with m + n(n+1)/2
 *   call-tracer     algorithms 1–6: recursive calls going down, returned values coming back up
 *   fib-tree        algorithm 7's call tree for f_n, additions of the recursive and the iterative algorithm
 *   merge-lab       algorithm 10 (merging two sorted lists, the table of 13.2.1) and algorithm 9 (merge sort)
 */
(function (root) {
  'use strict';
  const R = root.Recursion;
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
  const sub = (n) => String(n).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[+c]);
  const list = (xs) => xs.join(', ');
  const table = (cls, head, rows) => h('div', { class: 'scroll' }, h('table', { class: 'tt ' + cls },
    h('tr', {}, head.map((x) => h('th', {}, x))), rows.map((r) => h('tr', { class: r.cls || '' }, r.cells.map((c) => (c && c.td ? c.td : h('td', {}, c)))))));
  const td = (text, cls) => ({ td: h('td', { class: cls }, text) });

  // binary tree drawing: nodes [{label, kids: [..]}]; x by in-order position, y by depth
  function drawTree(t, opts = {}) {
    const pos = []; let col = 0, maxD = 0;
    const place = (n, d) => {
      maxD = Math.max(maxD, d);
      const kids = n.kids || [];
      if (!kids.length) { n.x = col++; } else {
        kids.forEach((k) => place(k, d + 1));
        n.x = (kids[0].x + kids[kids.length - 1].x) / 2;
      }
      n.d = d; pos.push(n);
    };
    place(t, 0);
    const dx = opts.dx || 34, dy = opts.dy || 46, r = opts.r || 13;
    const W = Math.max(col, 1) * dx + 20, H = (maxD + 1) * dy + 10;
    const g = s('svg', { viewBox: `0 0 ${W} ${H}`, width: Math.min(W, 760), class: 'rtree', role: 'img' });
    const X = (n) => 10 + dx / 2 + n.x * dx, Y = (n) => 10 + r + n.d * dy;
    pos.forEach((n) => (n.kids || []).forEach((k) => g.append(s('line', { x1: X(n), y1: Y(n), x2: X(k), y2: Y(k), class: 'edge' }))));
    pos.forEach((n) => {
      g.append(s('circle', { cx: X(n), cy: Y(n), r, class: 'node ' + (n.cls || '') }));
      if (n.label != null) { const t2 = s('text', { x: X(n), y: Y(n) + 4, 'text-anchor': 'middle', class: 'nlabel' }); t2.textContent = n.label; g.append(t2); }
    });
    return g;
  }

  // ------------------------------------------------------------ rset-builder
  function rsetBuilder(el, cfg) {
    let mode = cfg.mode || 'numbers';
    const baseIn = textInput(list(cfg.base || [3]), 8), ruleIn = textInput(cfg.rule || 'x + y', 10);
    const alphaIn = textInput(cfg.alphabet || '0, 1', 8), stepsIn = intInput(cfg.steps ?? 3, 4), uptoIn = intInput(cfg.upto ?? '', 6), xIn = intInput(cfg.x ?? '', 6);
    const out = h('div', {}), form = h('div', {});
    const modeBtns = { numbers: btn('butun sonlar to‘plami', () => { mode = 'numbers'; draw(); }), strings: btn('satrlar Σ*', () => { mode = 'strings'; draw(); }) };
    const load = (p) => {
      if (p.mode) mode = p.mode;
      if (p.base) baseIn.value = list(p.base); if (p.rule) ruleIn.value = p.rule; if (p.alphabet) alphaIn.value = p.alphabet;
      stepsIn.value = String(p.steps ?? 3); uptoIn.value = p.upto == null ? '' : String(p.upto); xIn.value = p.x == null ? '' : String(p.x); draw();
    };
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      form.replaceChildren(...(mode === 'numbers'
        ? [h('div', { class: 'qline' }, h('label', {}, 'BAZIS: ', baseIn, ' ∈ S'), '   ', h('label', {}, 'REKURSIV QADAM: x, y ∈ S ⇒ ', ruleIn, ' ∈ S')),
          h('div', { class: 'qline' }, h('label', {}, 'qadamlar: ', stepsIn), '   ', h('label', {}, '|element| ≤ ', uptoIn), '   ', h('label', {}, 'tegishlimi: ', xIn))]
        : [h('div', { class: 'qline' }, h('label', {}, 'Σ = {', alphaIn, '}'), '   ', h('label', {}, 'qadamlar: ', stepsIn)),
          h('div', { class: 'hint' }, 'BAZIS: λ ∈ Σ*.  REKURSIV QADAM: w ∈ Σ*, x ∈ Σ ⇒ wx ∈ Σ*.')]));
      try {
        const k = Number(stepsIn.value);
        if (mode === 'numbers') {
          const r = R.rset(baseIn.value, ruleIn.value, k, uptoIn.value === '' ? null : uptoIn.value);
          const rows = r.levels.map((lv, i) => ({ cells: [i === 0 ? 'bazis' : `${i}-qo‘llanish`, td(lv.length ? list(lv) : '— (yangi element yo‘q)', 'mono')] }));
          const parts = [table('nb', ['qadam', 'yangi elementlar'], rows), h('div', { class: 'verdict ok' }, `${k} qadamdan keyin S da ${r.count} ta element ko‘rindi: ${list(r.elements.slice(0, 40))}${r.count > 40 ? ', …' : ''}`)];
          if (xIn.value !== '') {
            const x = Number(xIn.value), yes = r.elements.includes(x);
            parts.push(h('div', { class: 'verdict ' + (yes ? 'ok' : 'bad') }, yes ? `${x} ∈ S: u ${r.levels.findIndex((lv) => lv.includes(x))}-qadamda hosil bo‘ldi.` : `${x} bu qadamlarda hosil bo‘lmadi. Qadamlar sonini oshirib ko‘ring — yoki S ning tavsifidan foydalanib isbotlang.`));
          }
          parts.push(h('div', { class: 'hint' }, 'Istisno qoidasi: S da bazis va rekursiv qadam bilan hosil bo‘lgan elementlardan boshqa hech narsa yo‘q.'));
          out.replaceChildren(...parts);
        } else {
          const alpha = alphaIn.value.split(/[,\s]+/).filter(Boolean);
          if (!alpha.length) throw new R.RecError('alifbo bo‘sh');
          if (new Set(alpha).size !== alpha.length) throw new R.RecError('alifbo belgilari takrorlanmasin');
          if (!Number.isInteger(k) || k < 0 || k > 8) throw new R.RecError('qadamlar 0 … 8');
          let lev = ['λ']; const rows = [{ cells: ['bazis', td('λ', 'mono'), 1] }];
          for (let i = 1; i <= k; i++) {
            lev = lev.flatMap((w) => alpha.map((x) => (w === 'λ' ? x : w + x)));
            rows.push({ cells: [`${i}-qo‘llanish`, td(lev.length > 32 ? lev.slice(0, 32).join(' ') + ' …' : lev.join(' '), 'mono'), lev.length] });
          }
          const st = R.strings(alpha.length, k);
          out.replaceChildren(table('nb', ['qadam', 'yangi satrlar (uzunligi qadam raqamiga teng)', 'soni'], rows),
            h('div', { class: 'verdict ok' }, `${k}-qo‘llanishda ${st.exact} ta yangi satr; jami (λ bilan) ${st.upto} ta satr.`));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([baseIn, ruleIn, alphaIn, stepsIn, uptoIn, xIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.numbers, ' ', modeBtns.strings), form, out);
    draw();
  }

  // ------------------------------------------------------------ wff-checker
  function wffChecker(el, cfg) {
    let kind = cfg.kind || 'prop';
    const inp = textInput(cfg.text || '((p ∨ q) → (q ∧ F))', 22, 'formula');
    const out = h('div', {});
    const kinds = { prop: btn('mulohazalar mantiqi (8-misol)', () => { kind = 'prop'; draw(); }), arith: btn('amallar va operandlar (9-misol)', () => { kind = 'arith'; draw(); }) };
    const load = (p) => { if (p.kind) kind = p.kind; inp.value = p.text; draw(); };
    function draw() {
      Object.entries(kinds).forEach(([k, b]) => b.classList.toggle('on', k === kind));
      try {
        const r = R.wff(inp.value, kind);
        const parts = [h('div', { class: 'qline' }, `Chap qavslar: ${r.left},  o‘ng qavslar: ${r.right}`)];
        if (r.wff) {
          parts.unshift(h('div', { class: 'verdict ok' }, `To‘g‘ri tuzilgan formula. Rekursiv qadam ${r.steps} marta qo‘llangan, ichma-ichlik chuqurligi ${r.depth}.`));
          if (r.parts.length) parts.push(table('nb', ['qurilish tartibi', 'hosil bo‘lgan formula'], r.parts.map((p, i) => ({ cells: [`${i + 1}-qadam`, td(p, 'mono')] }))));
          else parts.push(h('div', { class: 'hint' }, 'Bu bazis qadamidagi element — rekursiv qadam ishlatilmagan.'));
        } else {
          parts.unshift(h('div', { class: 'verdict bad' }, `To‘g‘ri tuzilgan formula emas: ${r.error}.`));
          if (r.left !== r.right) parts.push(h('div', { class: 'hint' }, 'Qavslar soni teng emas — 11-misolga ko‘ra bu yetarli belgi.'));
          else parts.push(h('div', { class: 'hint' }, 'Qavslar soni teng bo‘lishi zarur, lekin yetarli emas: ta’rif qoidalari bilan qurib bo‘ladimi — shuni tekshiring.'));
        }
        parts.push(h('div', { class: 'hint' }, kind === 'prop'
          ? 'BAZIS: T, F, p, q, … . REKURSIV QADAM: (¬E), (E ∧ F), (E ∨ F), (E → F), (E ↔ F). Klaviaturada: ~ & | -> <->.'
          : 'BAZIS: raqam yoki o‘zgaruvchi. REKURSIV QADAM: (F + G), (F − G), (F * G), (F / G), (F ↑ G); ↑ ni ^ bilan yozish mumkin.'));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([inp], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, kinds.prop, ' ', kinds.arith), h('div', { class: 'qline' }, inp), out);
    draw();
  }

  // ------------------------------------------------------------ tree-builder
  const toNodes = (t) => (t === null ? { kids: [] } : { kids: [toNodes(t[0]), toNodes(t[1])] });
  const toText = (t) => (t === null ? '.' : `(${toText(t[0])} ${toText(t[1])})`);
  function treeBuilder(el, cfg) {
    const inp = textInput(cfg.text || '((. .) .)', 22);
    const out = h('div', {});
    const load = (p) => { inp.value = p.text; draw(); };
    const wrap = (f) => () => { try { inp.value = toText(f(R.treeParse(inp.value))); } catch (e) { /* keep text */ } draw(); };
    const ops = h('div', { class: 'presets' }, btn('T · •', wrap((t) => [t, null])), btn('• · T', wrap((t) => [null, t])), btn('T · T', wrap((t) => [t, t])), btn('• (bazis)', () => { inp.value = '.'; draw(); }));
    function draw() {
      try {
        const t = R.treeParse(inp.value), r = R.tree(inp.value);
        const nodes = toNodes(t);
        const mark = (n) => { n.cls = n.kids.length ? 'inner' : 'leaf'; n.kids.forEach(mark); }; mark(nodes);
        out.replaceChildren(h('div', { class: 'diagram' }, drawTree(nodes, { dx: 28, dy: 40, r: 9 })),
          table('nb', ['n(T)', 'h(T)', 'barglar', 'ichki uchlar', '2^(h(T)+1) − 1'], [{ cells: [r.n, r.h, r.leaves, r.internal, r.bound] }]),
          h('div', { class: 'verdict ok' }, `2-teorema: n(T) = ${r.n} ≤ ${r.bound}${r.n === r.bound ? ' — tenglik: barcha darajalar to‘la' : ''}. Barglar soni ichki uchlardan bitta ko‘p: ${r.leaves} = ${r.internal} + 1.`),
          h('div', { class: 'hint' }, 'h(•) = 0, h(T₁·T₂) = 1 + max(h(T₁), h(T₂));  n(•) = 1, n(T₁·T₂) = 1 + n(T₁) + n(T₂).'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([inp], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'T = ', inp)), ops,
      h('div', { class: 'hint' }, '„.” — bitta uch (bazis), (T₁ T₂) — yangi ildiz, chap qism-daraxt T₁, o‘ng qism-daraxt T₂.'), out);
    draw();
  }

  // ------------------------------------------------------------ lex-grid (example 13)
  function lexGrid(el, cfg) {
    const mIn = intInput(cfg.m ?? 3, 4), nIn = intInput(cfg.n ?? 3, 4);
    const out = h('div', {});
    let step = null;
    const load = (p) => { mIn.value = String(p.m); nIn.value = String(p.n); step = null; draw(); };
    function draw() {
      try {
        const M = Number(mIn.value), N = Number(nIn.value);
        if (!Number.isInteger(M) || !Number.isInteger(N) || M < 0 || N < 0 || M > 6 || N > 6) throw new R.RecError('m, n: 0 … 6');
        const order = []; for (let m = 0; m <= M; m++) for (let n = 0; n <= N; n++) order.push([m, n]);
        const k = step == null ? order.length : step;
        const done = new Set(order.slice(0, k).map(([m, n]) => `${m},${n}`));
        const rows = [];
        for (let m = 0; m <= M; m++) rows.push({ cells: [h('b', {}, `m = ${m}`), ...Array.from({ length: N + 1 }, (_, n) => (done.has(`${m},${n}`) ? td(String(R.amn(m, n).value), (step != null && order[k - 1][0] === m && order[k - 1][1] === n) ? 'hl' : '') : td('·', 'dim')))] });
        const last = k ? order[k - 1] : null;
        const why = !last ? '' : last[0] === 0 && last[1] === 0 ? 'a₀,₀ = 0 (bazis)'
          : last[1] === 0 ? `a${sub(last[0])},₀ = a${sub(last[0] - 1)},₀ + 1 = ${R.amn(last[0], 0).value}` : `a${sub(last[0])},${sub(last[1])} = a${sub(last[0])},${sub(last[1] - 1)} + ${last[1]} = ${R.amn(last[0], last[1]).value}`;
        out.replaceChildren(table('nb', ['', ...Array.from({ length: N + 1 }, (_, n) => `n = ${n}`)], rows),
          h('div', { class: 'verdict ok' }, last ? `${why};  formula: m + n(n + 1)/2 = ${R.amn(last[0], last[1]).formula}` : 'Boshlash uchun „keyingi” tugmasini bosing.'),
          h('div', { class: 'hint' }, 'Qiymatlar leksikografik tartibda hisoblanadi: (0,0) < (0,1) < … < (1,0) < … Har bir yangi qiymat faqat oldin hisoblanganlarga tayanadi.'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([mIn, nIn], () => { step = null; draw(); });
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'm ≤ ', mIn), ' ', h('label', {}, 'n ≤ ', nIn), ' ',
      btn('boshidan', () => { step = 0; draw(); }), ' ', btn('keyingi', () => { const tot = (Number(mIn.value) + 1) * (Number(nIn.value) + 1); step = step == null ? 1 : Math.min(step + 1, tot); draw(); }), ' ', btn('hammasi', () => { step = null; draw(); })), out);
    draw();
  }

  // ------------------------------------------------------------ call-tracer
  const ALGOS = {
    factorial: { name: '1-algoritm: n!', inputs: ['n'] },
    power: { name: '2-algoritm: aⁿ', inputs: ['a', 'n'] },
    gcd: { name: '3-algoritm: gcd(a, b)', inputs: ['a', 'b'] },
    mpower: { name: '4-algoritm: bⁿ mod m', inputs: ['b', 'n', 'm'] },
    lsearch: { name: '5-algoritm: chiziqli qidirish', inputs: ['x', 'list'] },
    bsearch: { name: '6-algoritm: binar qidirish', inputs: ['x', 'list'] },
  };
  function trace(algo, v) {
    // frames: [{call, ret}] in call order (top call first)
    if (algo === 'factorial') {
      const r = R.factorial(v.n);
      const L = r.chain.length;
      return { frames: r.chain.map((k, i) => ({ call: `factorial(${k})`, down: k === 0 ? 'n = 0 — bazis holat' : `factorial(${k - 1}) ni chaqiradi`, how: k === 0 ? '1 qaytaradi' : `${k} · ${r.returns[L - 2 - i]} = ${r.returns[L - 1 - i]}`, ret: r.returns[L - 1 - i] })), value: r.value, extra: `${r.calls} ta chaqiruv, ${r.mults} ta ko‘paytirish` };
    }
    if (algo === 'power') {
      const r = R.power(v.a, v.n);
      const L = r.chain.length;
      return { frames: r.chain.map((k, i) => ({ call: `power(${v.a}, ${k})`, down: k === 0 ? 'n = 0 — bazis holat' : `power(${v.a}, ${k - 1}) ni chaqiradi`, how: k === 0 ? '1 qaytaradi' : `${v.a} · ${r.returns[L - 2 - i]} = ${r.returns[L - 1 - i]}`, ret: r.returns[L - 1 - i] })), value: r.value, extra: `${r.calls} ta chaqiruv, ${r.mults} ta ko‘paytirish` };
    }
    if (algo === 'gcd') {
      const r = R.gcd(v.a, v.b);
      return { frames: r.pairs.map(([a, b]) => ({ call: `gcd(${a}, ${b})`, down: a === 0 ? `a = 0 — bazis holat` : `gcd(${b} mod ${a}, ${a}) = gcd(${b % a}, ${a}) ni chaqiradi`, how: a === 0 ? `${b} qaytaradi` : 'pastdagi natijani o‘zgartirmay qaytaradi', ret: r.value })), value: r.value, extra: `${r.calls} ta chaqiruv` };
    }
    if (algo === 'mpower') {
      const r = R.mpower(v.b, v.n, v.m), m = Number(v.m), b = Number(v.b);
      return {
        frames: r.chain.map((k, i) => {
          const ret = r.returns[r.chain.length - 1 - i], below = i + 1 < r.chain.length ? r.returns[r.chain.length - 2 - i] : null;
          const how = k === 0 ? 'n = 0 ⇒ 1' : k % 2 === 0 ? `juft: ${below}² mod ${m} = ${ret}` : `toq: (${below}² mod ${m} · ${b} mod ${m}) mod ${m} = ${ret}`;
          return { call: `mpower(${b}, ${k}, ${m})`, down: k === 0 ? 'n = 0 — bazis holat' : `${k % 2 === 0 ? 'juft' : 'toq'}: mpower(${b}, ${Math.floor(k / 2)}, ${m}) ni chaqiradi`, how, ret };
        }),
        value: r.value, extra: `${r.calls} ta chaqiruv (n har safar ikki baravar kamayadi)`,
      };
    }
    if (algo === 'lsearch') {
      const a = String(v.list).split(/[,\s;]+/).filter(Boolean).map(Number), r = R.lsearch(v.x, v.list), x = Number(v.x), n = a.length;
      return { frames: Array.from({ length: r.calls }, (_, k) => { const i = k + 1; return { call: `search(${i}, ${n}, ${x})`, how: a[i - 1] === x ? `a${sub(i)} = ${x} ⇒ ${i}` : i === n ? `a${sub(i)} = ${a[i - 1]} ≠ ${x}, i = j ⇒ 0` : `a${sub(i)} = ${a[i - 1]} ≠ ${x} ⇒ search(${i + 1}, ${n}, ${x})`, ret: r.value }; }), value: r.value, extra: `${r.calls} ta chaqiruv` };
    }
    const a = String(v.list).split(/[,\s;]+/).filter(Boolean).map(Number), r = R.bsearch(v.x, v.list), x = Number(v.x);
    return {
      frames: r.calls.map((c, k) => {
        const am = a[c.m - 1];
        const how = x === am ? `a${sub(c.m)} = ${x} ⇒ ${c.m}` : k + 1 < r.calls.length ? (x < am ? `${x} < a${sub(c.m)} = ${am} ⇒ chap yarim` : `${x} > a${sub(c.m)} = ${am} ⇒ o‘ng yarim`) : `${x} ${x < am ? '<' : '>'} a${sub(c.m)} = ${am}, qidirish oralig‘i tugadi ⇒ 0`;
        return { call: `binary search(${c.i}, ${c.j}, ${x}),  m = ${c.m}`, how, ret: r.value };
      }),
      value: r.value, extra: `${r.ncalls} ta chaqiruv`,
    };
  }
  function callTracer(el, cfg) {
    let algo = cfg.algo || 'factorial', step = null, lastTot = 0;
    const vals = { n: cfg.n ?? 4, a: cfg.a ?? 5, b: cfg.b ?? 8, m: cfg.m ?? 3, x: cfg.x ?? 6, list: cfg.list ? list(cfg.list) : '1, 3, 4, 6, 8, 9' };
    const inputs = {}; Object.keys(vals).forEach((k) => { inputs[k] = k === 'list' ? textInput(vals[k], 14) : intInput(vals[k], 5); });
    const form = h('div', { class: 'qline' }), out = h('div', {});
    const algoBtns = Object.fromEntries(Object.entries(ALGOS).map(([k, A]) => [k, btn(A.name, () => { algo = k; step = null; draw(); })]));
    const load = (p) => { if (p.algo) algo = p.algo; Object.keys(vals).forEach((k) => { if (p[k] != null) inputs[k].value = k === 'list' ? list(p[k]) : String(p[k]); }); step = null; draw(); };
    function draw() {
      Object.entries(algoBtns).forEach(([k, b]) => b.classList.toggle('on', k === algo));
      form.replaceChildren(...ALGOS[algo].inputs.flatMap((k) => [h('label', {}, `${k === 'list' ? 'a₁, …, aₙ' : k} = `, inputs[k]), '  ']));
      try {
        const v = {}; ALGOS[algo].inputs.forEach((k) => { v[k] = inputs[k].value; });
        const T = trace(algo, v), F = T.frames, tot = 2 * F.length; lastTot = tot;
        const k = step == null ? tot : step;
        // phase: k ≤ F.length — calls going down; then returns coming up
        const rows = F.map((f, i) => {
          const called = i < k, returned = k > F.length && (F.length - 1 - i) < k - F.length;
          return { cls: (step != null && ((k <= F.length && i === k - 1) || (k > F.length && i === 2 * F.length - k))) ? 'on' : '', cells: [i + 1, td(called ? f.call : '', 'mono'), td(!called ? '' : returned || !f.down ? f.how : f.down, ''), td(returned ? String(f.ret) : '', 'hl')] };
        });
        out.replaceChildren(table('nb', ['chuqurlik', 'chaqiruv', 'nima qiladi', 'qaytargan qiymati'], rows),
          h('div', { class: 'verdict ok' }, k === tot ? `Natija: ${T.value}${algo.endsWith('search') && T.value === 0 ? ' (x ro‘yxatda yo‘q)' : ''};  ${T.extra}.` : k <= F.length ? `Pastga: ${k}-chaqiruv. Bazis holatgacha har bir chaqiruv kichikroq masalani chaqiradi.` : 'Yuqoriga: har bir chaqiruv pastdagi natijadan foydalanib o‘z qiymatini qaytaradi.'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    Object.values(inputs).forEach((i) => i.addEventListener('input', () => { step = null; draw(); }));
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'presets' }, Object.values(algoBtns)), form,
      h('div', { class: 'qline' }, btn('boshidan', () => { step = 0; draw(); }), ' ', btn('keyingi qadam', () => { step = step == null ? 1 : step + 1; if (step >= lastTot) step = null; draw(); }), ' ', btn('hammasi', () => { step = null; draw(); })), out);
    draw();
  }

  // ------------------------------------------------------------ fib-tree
  function fibTree(el, cfg) {
    const nIn = intInput(cfg.n ?? 4, 4);
    const out = h('div', {});
    const load = (p) => { nIn.value = String(p.n); draw(); };
    function draw() {
      try {
        const n = Number(nIn.value), r = R.fib(n);
        const parts = [];
        if (n <= 7) {
          const build = (k) => ({ label: `f${sub(k)}`, cls: k <= 1 ? 'leaf' : 'inner', kids: k <= 1 ? [] : [build(k - 1), build(k - 2)] });
          parts.push(h('div', { class: 'diagram' }, drawTree(build(n), { dx: 30, dy: 40, r: 12 })));
        } else parts.push(h('div', { class: 'hint' }, 'Daraxt n ≤ 7 uchun chiziladi — katta n da u juda keng.'));
        const rows = []; for (let k = Math.max(0, n - 6); k <= n; k++) { const q = R.fib(k); rows.push({ cls: k === n ? 'on' : '', cells: [k, q.value, q.additions, q.iter_additions] }); }
        parts.push(table('nb', ['n', 'fₙ', 'rekursiv: qo‘shishlar (fₙ₊₁ − 1)', 'iterativ: qo‘shishlar (n − 1)'], rows),
          h('div', { class: 'verdict ok' }, `f${sub(n)} = ${r.value}. Rekursiv algoritm ${r.additions} ta qo‘shish va ${r.calls} ta chaqiruv, iterativ algoritm ${r.iter_additions} ta qo‘shish bajaradi.`),
          h('div', { class: 'hint' }, 'Rekursiv daraxtda bir xil qiymatlar (masalan f₂) qayta-qayta hisoblanadi; iterativ usul har bir fₖ ni bir marta topadi.'));
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([nIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'n = ', nIn)), out);
    draw();
  }

  // ------------------------------------------------------------ merge-lab
  function mergeLab(el, cfg) {
    let mode = cfg.mode || 'merge', step = null;
    const aIn = textInput(list(cfg.a || [2, 3, 5, 6]), 12), bIn = textInput(list(cfg.b || [1, 4]), 12), lIn = textInput(list(cfg.list || [8, 2, 4, 6, 9, 7, 10, 1, 5, 3]), 20);
    const form = h('div', { class: 'qline' }), out = h('div', {});
    const modeBtns = { merge: btn('ikki ro‘yxatni qo‘shish (10-algoritm)', () => { mode = 'merge'; step = null; draw(); }), sort: btn('qo‘shib saralash (9-algoritm)', () => { mode = 'sort'; step = null; draw(); }) };
    const load = (p) => { if (p.mode) mode = p.mode; if (p.a) aIn.value = list(p.a); if (p.b) bIn.value = list(p.b); if (p.list) lIn.value = list(p.list); step = null; draw(); };
    const lst = (xs) => (xs.length ? xs.join(' ') : '');
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      form.replaceChildren(...(mode === 'merge' ? [h('label', {}, 'L₁ = ', aIn), '  ', h('label', {}, 'L₂ = ', bIn)] : [h('label', {}, 'L = ', lIn)]));
      try {
        if (mode === 'merge') {
          const r = R.merge(aIn.value, bIn.value), k = step == null ? r.rows.length : Math.min(step, r.rows.length);
          out.replaceChildren(table('nb', ['1-ro‘yxat', '2-ro‘yxat', 'qo‘shilgan ro‘yxat', 'taqqoslash'], r.rows.slice(0, k).map((x) => ({ cells: [td(lst(x.l1), 'mono'), td(lst(x.l2), 'mono'), td(lst(x.out), 'mono'), x.cmp ? `${x.cmp[0]} ≤ ${x.cmp[1]}` : ''] }))),
            h('div', { class: 'verdict ok' }, k === r.rows.length ? `Natija: ${list(r.value)};  ${r.comparisons} ta taqqoslash (1-lemma: ≤ m + n − 1 = ${String(aIn.value).split(/[,\s;]+/).filter(Boolean).length + String(bIn.value).split(/[,\s;]+/).filter(Boolean).length - 1}).` : `${k}-qadam: ikki ro‘yxatning birinchi elementlaridan kichigi qo‘shilgan ro‘yxat oxiriga o‘tadi.`));
        } else {
          const r = R.mergesort(lIn.value);
          const D = r.depth, tot = 2 * D + 1, k = step == null ? tot : Math.min(step, tot);
          const rows = [];
          for (let d = 0; d <= Math.min(k - 1, D); d++) rows.push({ cells: [`bo‘lish ${d}`, td(r.levels[d].map((x) => `[${x.join(' ')}]`).join('  '), 'mono'), ''] });
          for (let j = 0; j < k - 1 - D; j++) { const d = D - 1 - j; const ml = r.merge_levels[d] || []; rows.push({ cls: 'on', cells: [`qo‘shish ${j + 1}`, td(ml.map((x) => `[${x.out.join(' ')}]`).join('  '), 'mono'), ml.reduce((s2, x) => s2 + x.comparisons, 0)] }); }
          out.replaceChildren(table('nb', ['bosqich', 'ro‘yxatlar', 'taqqoslashlar'], rows),
            h('div', { class: 'verdict ok' }, k === tot ? `Saralangan: ${list(r.value)};  jami ${r.comparisons} ta taqqoslash, ${r.merges} ta qo‘shish, bo‘lish daraxtining balandligi ${r.depth}.` : k <= D + 1 ? 'Bo‘lish: har bir ro‘yxat ⌊n/2⌋ va qolgan qismga bo‘linadi.' : 'Qo‘shish: qo‘shni tartiblangan ro‘yxatlar 10-algoritm bilan qo‘shiladi.'),
            h('div', { class: 'hint' }, '3-teorema: n elementli ro‘yxat uchun O(n log n) taqqoslash yetarli (n = 2ᵐ da ≤ n log₂ n).'));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([aIn, bIn, lIn], () => { step = null; draw(); });
    el.append(presetsBar(cfg.presets, load), h('div', {}, modeBtns.merge, ' ', modeBtns.sort), form,
      h('div', { class: 'qline' }, btn('boshidan', () => { step = 1; draw(); }), ' ', btn('keyingi qadam', () => { step = step == null ? 1 : step + 1; draw(); }), ' ', btn('hammasi', () => { step = null; draw(); })), out);
    draw();
  }

  Object.assign(C.REGISTRY, { 'rset-builder': rsetBuilder, 'wff-checker': wffChecker, 'tree-builder': treeBuilder, 'lex-grid': lexGrid, 'call-tracer': callTracer, 'fib-tree': fibTree, 'merge-lab': mergeLab });
})(typeof self !== 'undefined' ? self : this);
