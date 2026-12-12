/* Widgets for module 9 (functions, sequences and sums). Numbers come from lms/js/numexpr.js,
 * the mirror of tools/lmslib/numexpr.py; finite-function logic mirrors tools/lmslib/funcs.py.
 *   function-mapper   arrow diagram A → B (optionally A → B → C): click an element of A, then
 *                     one of B; shows whether it is a function, its range, f(S), injective /
 *                     surjective / bijective (with the witness) and the inverse or f ∘ g
 *   floor-ceil        ⌊x⌋ and ⌈x⌉ on a number line, plus a tester for identities in x (and y)
 *   sequence-lab      a recurrence (p = a(n−1), q = a(n−2)) iterated, compared with a closed form
 *   sum-lab           Σ written out term by term, its value, and a closed formula for comparison
 */
(function (root) {
  'use strict';
  const N = root.NumExpr;
  const C = root.Components;
  const { h } = C;
  const SVG = 'http://www.w3.org/2000/svg';
  const s = (tag, attrs, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v); kids.forEach((k) => e.append(k)); return e; };
  const show = (v) => (typeof v === 'boolean' ? (v ? 'T' : 'F') : String(N.show(v)));
  const textInput = (v, cls = 'formula') => h('input', { class: cls, value: v == null ? '' : String(v), spellcheck: 'false' });
  const numInput = (v, w = 5) => h('input', { type: 'number', class: 'short', value: String(v), style: `width:${w}em` });
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const str = (x) => String(x);
  const setText = (xs) => (xs.length ? `{${xs.join(', ')}}` : '∅');

  // ------------------------------------------------------------ finite functions (mirror of funcs.py)
  function props(A, B, f) {
    const missing = A.filter((a) => !(a in f));
    const outside = A.filter((a) => a in f && !B.includes(f[a]));
    if (missing.length || outside.length) return { function: false, missing, outside };
    const seen = {}; let clash = null;
    A.forEach((a) => { const b = f[a]; if (b in seen && !clash) clash = [seen[b], a, b]; else if (!(b in seen)) seen[b] = a; });
    const unreached = B.filter((b) => !(b in seen));
    return { function: true, injective: !clash, surjective: !unreached.length, bijective: !clash && !unreached.length, clash, unreached };
  }
  const image = (A, f, order) => { const out = []; A.forEach((a) => { if (a in f && !out.includes(f[a])) out.push(f[a]); }); return order ? order.filter((b) => out.includes(b)) : out; };

  function functionMapper(el, cfg) {
    let A, B, Cc, g, f, S, sel = null;
    const load = (p) => {
      A = (p.A || []).map(str); B = (p.B || []).map(str); Cc = p.C ? p.C.map(str) : null;
      g = {}; Object.entries(p.map || {}).forEach(([k, v]) => { g[str(k)] = str(v); });
      f = {}; Object.entries(p.f || {}).forEach(([k, v]) => { f[str(k)] = str(v); });
      S = p.S ? p.S.map(str) : null; sel = null;
    };
    load(cfg);
    const fig = h('div', { class: 'diagram' }), out = h('div', { class: 'qlab' });
    const hint = h('div', { class: 'hint' }, Cc
      ? 'Chap ustundagi elementni, keyin o‘rta ustundagini bosing (g strelkasi); o‘rta ustundagini, keyin o‘ngdagini bosing (f strelkasi).'
      : 'Aniqlanish sohasidagi elementni, keyin qiymatlar sohasidagi elementni bosing — strelka qo‘yiladi (eskisi almashadi).');
    const clear = h('button', { type: 'button', class: 'chip', onclick: () => { g = {}; f = {}; sel = null; draw(); } }, 'strelkalarni o‘chirish');
    el.append(presetsBar(cfg.presets, (p) => { load(p); draw(); }), hint, fig, h('div', {}, clear), out);

    function draw() {
      const cols = Cc ? [A, B, Cc] : [A, B];
      const names = Cc ? ['A', 'B', 'C'] : ['A', 'B'];
      const rows = Math.max(...cols.map((c) => c.length), 1);
      const nodeW = cols.map((c) => Math.max(28, ...c.map((x) => 8 * String(x).length + 14)));   // pill width per column
      const gap = Cc ? 150 : 170, X = [];
      nodeW.forEach((w, i) => { X.push(i ? X[i - 1] + nodeW[i - 1] / 2 + gap + w / 2 : w / 2 + 24); });
      const W = X[X.length - 1] + nodeW[nodeW.length - 1] / 2 + 24, H = 50 + rows * 40;
      const yOf = (i, n) => 40 + (rows - n) * 20 + i * 40;
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'fmap' });
      svg.append(s('defs', {}, s('marker', { id: 'fmar', viewBox: '0 0 10 10', refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: 'auto-start-reverse' }, s('path', { d: 'M0,0 L10,5 L0,10 z', fill: '#334155' }))));
      cols.forEach((c, ci) => {
        svg.append(s('ellipse', { cx: X[ci], cy: H / 2 + 6, rx: nodeW[ci] / 2 + 18, ry: H / 2 - 12, fill: '#f8fafc', stroke: '#94a3b8' }));
        svg.append(s('text', { x: X[ci], y: 16, 'text-anchor': 'middle', class: 'fmap-n' }, names[ci]));
      });
      const arrow = (c1, y1, c2, y2, cls) => svg.append(s('line', { x1: X[c1] + nodeW[c1] / 2, y1, x2: X[c2] - nodeW[c2] / 2 - 3, y2, class: 'fmap-a ' + (cls || ''), 'marker-end': 'url(#fmar)' }));
      A.forEach((a, i) => { if (a in g && B.includes(g[a])) arrow(0, yOf(i, A.length), 1, yOf(B.indexOf(g[a]), B.length)); });
      if (Cc) B.forEach((b, i) => { if (b in f && Cc.includes(f[b])) arrow(1, yOf(i, B.length), 2, yOf(Cc.indexOf(f[b]), Cc.length), 'f2'); });
      cols.forEach((c, ci) => c.forEach((x, i) => {
        const on = sel && sel[0] === ci && sel[1] === x;
        const inS = ci === 0 && S && S.includes(x);
        const y = yOf(i, c.length), w = nodeW[ci];
        const node = s('g', { class: 'fmap-e' + (on ? ' on' : '') + (inS ? ' ins' : ''), tabindex: 0 },
          s('rect', { x: X[ci] - w / 2, y: y - 14, width: w, height: 28, rx: 14 }), s('text', { x: X[ci], y: y + 5, 'text-anchor': 'middle' }, x));
        node.addEventListener('click', () => pick(ci, x));
        svg.append(node);
      }));
      fig.replaceChildren(svg);
      report();
    }
    function pick(ci, x) {
      if (sel && sel[0] === ci - 1) {
        if (ci === 1) g[sel[1]] = x; else f[sel[1]] = x;
        sel = null;
      } else sel = (ci === cols().length - 1) ? null : [ci, x];
      draw();
    }
    const cols = () => (Cc ? [A, B, Cc] : [A, B]);
    function verdictFor(name, D, R, m) {
      const p = props(D, R, m), lines = [];
      if (!p.function) {
        lines.push(h('div', { class: 'verdict bad' }, `${name} funksiya emas: ` +
          [p.missing.length ? `${p.missing.join(', ')} dan strelka chiqmagan` : '', p.outside.length ? `${p.outside.join(', ')} ning qiymati sohadan tashqarida` : ''].filter(Boolean).join('; ') + '.'));
        return { p, lines };
      }
      const im = image(D, m, R);
      lines.push(h('div', { class: 'qline mono' }, `o‘zgarish sohasi ${name}(${name === 'f' && Cc ? 'B' : 'A'}) = ${setText(im)}`));
      lines.push(h('div', { class: 'qline' }, p.injective ? `✔ inyektiv: har bir qiymatga ko‘pi bilan bitta strelka.`
        : `✘ inyektiv emas: ${name}(${p.clash[0]}) = ${name}(${p.clash[1]}) = ${p.clash[2]}.`));
      lines.push(h('div', { class: 'qline' }, p.surjective ? `✔ syuryektiv: o‘zgarish sohasi = qiymatlar sohasi.`
        : `✘ syuryektiv emas: ${p.unreached.join(', ')} ga hech qanday strelka kelmaydi.`));
      lines.push(h('div', { class: 'verdict ' + (p.bijective ? 'ok' : '') }, p.bijective ? `${name} — biyeksiya, teskarisi mavjud.` : `${name} biyeksiya emas — teskarisi yo‘q.`));
      return { p, lines };
    }
    function report() {
      out.replaceChildren();
      const vg = verdictFor(Cc ? 'g' : 'f', A, B, g);
      out.append(...vg.lines);
      if (!Cc && vg.p.function && S) out.append(h('div', { class: 'qline mono big' }, `S = ${setText(S)}:  f(S) = ${setText(image(S, g, B))}`));
      if (!Cc && vg.p.bijective) {
        out.append(h('table', { class: 'grid2 seqtab' }, h('tr', {}, h('th', {}, 'y'), ...B.map((b) => h('td', {}, b))),
          h('tr', {}, h('th', {}, 'f⁻¹(y)'), ...B.map((b) => h('td', {}, A.find((a) => g[a] === b))))));
      }
      if (Cc) {
        const vf = verdictFor('f', B, Cc, f);
        out.append(h('hr'), ...vf.lines);
        if (vg.p.function && vf.p.function) {
          out.append(h('div', { class: 'lbl' }, '(f ∘ g)(a) = f(g(a)) — avval g, keyin f:'),
            h('table', { class: 'grid2 seqtab' }, h('tr', {}, h('th', {}, 'a'), ...A.map((a) => h('td', {}, a))),
              h('tr', {}, h('th', {}, 'g(a)'), ...A.map((a) => h('td', {}, g[a]))),
              h('tr', {}, h('th', {}, 'f(g(a))'), ...A.map((a) => h('td', { class: 'cell-t' }, f[g[a]])))));
        }
      }
    }
    draw();
  }

  // ------------------------------------------------------------ floor-ceil
  function floorCeil(el, cfg) {
    const xin = textInput(cfg.x ?? '3.1', 'short mono');
    const ident = textInput(cfg.identity || '');
    const line = h('div', { class: 'diagram' }), info = h('div', { class: 'qlab' }), msg = h('div', { class: 'msg' }), res = h('div', { class: 'qlab' });
    xin.addEventListener('input', () => drawX()); ident.addEventListener('input', () => drawId());
    el.append(presetsBar(cfg.presets, (p) => { if (p.x != null) { xin.value = p.x; drawX(); } if (p.identity != null) { ident.value = p.identity; drawId(); } }),
      h('div', { class: 'lbl' }, 'x = ', xin, h('span', { class: 'hint' }, ' (o‘nli kasr, kasr yoki ifoda: -0.5, 7/3, 2^10/8)')), line, info,
      h('label', { class: 'lbl' }, 'Tenglik yoki tengsizlikni sinash (x, y o‘zgaruvchilari; floor(), ceil()):'), ident, msg, res);
    function drawX() {
      info.replaceChildren(); line.replaceChildren();
      let x;
      try { x = N.evaluate(xin.value); if (typeof x === 'boolean') throw new Error('son kiriting'); } catch (e) { info.append(h('div', { class: 'msg err' }, e.message)); return; }
      const fl = N.evaluate('floor(x)', { x }), ce = N.evaluate('ceil(x)', { x });
      const lo = Number(N.show(fl)) - 2, hi = Number(N.show(ce)) + 2, W = 560, H = 70;
      const px = (v) => 20 + (v - lo) / (hi - lo) * (W - 40);
      const xv = Number(x.n) / Number(x.d);
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'numline' });
      svg.append(s('line', { x1: 10, y1: 40, x2: W - 10, y2: 40, stroke: '#334155' }));
      for (let k = lo; k <= hi; k++) {
        svg.append(s('line', { x1: px(k), y1: 34, x2: px(k), y2: 46, stroke: '#334155' }));
        svg.append(s('text', { x: px(k), y: 62, 'text-anchor': 'middle', class: 'tick' }, String(k)));
      }
      const fx = Number(N.show(fl)), cx = Number(N.show(ce));
      svg.append(s('circle', { cx: px(fx), cy: 40, r: 7, class: 'fl' }), s('circle', { cx: px(cx), cy: 40, r: 7, class: 'ce' }));
      svg.append(s('line', { x1: px(xv), y1: 18, x2: px(xv), y2: 40, stroke: '#dc2626', 'stroke-width': 2 }), s('text', { x: px(xv), y: 13, 'text-anchor': 'middle', class: 'xl' }, 'x'));
      line.append(svg);
      info.append(h('div', { class: 'qline mono big' }, `⌊x⌋ = ${show(fl)}   ⌈x⌉ = ${show(ce)}   (x = ${show(x)})`),
        h('div', { class: 'qline' }, fx === cx ? 'x butun son: ⌊x⌋ = ⌈x⌉ = x.' : `⌊x⌋ — x dan chapdagi eng yaqin butun son (ko‘k), ⌈x⌉ — o‘ngdagi (yashil); ⌈x⌉ − ⌊x⌋ = 1.`),
        h('div', { class: 'qline mono' }, `⌊−x⌋ = ${show(N.evaluate('floor(-x)', { x }))} = −⌈x⌉,   ⌈−x⌉ = ${show(N.evaluate('ceil(-x)', { x }))} = −⌊x⌋`));
    }
    function drawId() {
      msg.textContent = ''; res.replaceChildren();
      if (!ident.value.trim()) return;
      let node;
      try { node = N.parse(ident.value); const extra = N.freeVars(node).filter((v) => v !== 'x' && v !== 'y'); if (extra.length) throw new Error(`faqat x va y o‘zgaruvchilari: ${extra.join(', ')} ortiqcha`); }
      catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      const hasY = N.freeVars(node).includes('y');
      const xs = []; for (let k = -36; k <= 36; k++) xs.push({ n: BigInt(k), d: 12n });
      const ys = hasY ? xs.filter((_, i) => i % 3 === 0) : [null];
      let tried = 0, bad = null;
      try {
        outer: for (const xv of xs) for (const yv of ys) {
          const env = hasY ? { x: xv, y: yv } : { x: xv };
          const r = N.evaluate(node, env);
          if (typeof r !== 'boolean') throw new Error('tenglik yoki tengsizlik yozing (=, ≤, <)');
          tried++;
          if (!r) { bad = env; break outer; }
        }
      } catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      if (bad) res.append(h('div', { class: 'verdict bad' }, `Kontrmisol: ${Object.entries(bad).map(([k, v]) => `${k} = ${show(v)}`).join(', ')} — tasdiq yolg‘on.`));
      else res.append(h('div', { class: 'verdict ok' }, `${tried} ta qiymatda (qadam 1/12, −3 … 3) bajarildi.`),
        h('div', { class: 'hint' }, 'Bu isbot emas: hamma x uchun isbotlash kerak (masalan, x = n + ε, 0 ≤ ε < 1 deb hollarga ajratish).'));
    }
    drawX(); drawId();
  }

  // ------------------------------------------------------------ sequence-lab
  function sequenceLab(el, cfg) {
    const rule = textInput(cfg.rule), init = textInput((cfg.init || []).join(', '), 'short mono'), closed = textInput(cfg.closed || '');
    const start = numInput(cfg.start ?? 0, 4), count = numInput(cfg.count ?? 10, 4);
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [rule, init, closed, start, count].forEach((x) => x.addEventListener('input', () => draw()));
    el.append(presetsBar(cfg.presets, (p) => { rule.value = p.rule; init.value = (p.init || []).join(', '); closed.value = p.closed || ''; start.value = p.start ?? 0; count.value = p.count ?? 10; draw(); }),
      h('label', { class: 'lbl' }, 'Rekurrent qoida aₙ = … (p = aₙ₋₁, q = aₙ₋₂, n — indeks):'), rule,
      h('div', { class: 'lbl' }, 'Boshlang‘ich hadlar: ', init, '   birinchi indeks: ', start, '   hadlar soni: ', count),
      h('label', { class: 'lbl' }, 'Yopiq formula (taxmin, n orqali; ixtiyoriy):'), closed, msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      let terms = [], cl = null; const st = Math.trunc(Number(start.value)) || 0, cnt = Math.min(Math.max(Math.trunc(Number(count.value)) || 0, 1), 40);
      try {
        const rn = N.parse(rule.value);
        const extra = N.freeVars(rn).filter((v) => !['p', 'q', 'n'].includes(v)); if (extra.length) throw new Error(`qoidada faqat p, q, n: ${extra.join(', ')} ortiqcha`);
        terms = init.value.split(',').map((x) => x.trim()).filter(Boolean).map((x) => N.evaluate(x));
        if (!terms.length) throw new Error('kamida bitta boshlang‘ich had kiriting');
        if (N.freeVars(rn).includes('q') && terms.length < 2) throw new Error('q (aₙ₋₂) ishlatilgani uchun ikkita boshlang‘ich had kerak');
        while (terms.length < cnt) {
          const n = st + terms.length;
          const env = { n, p: terms[terms.length - 1] }; if (terms.length >= 2) env.q = terms[terms.length - 2];
          const v = N.evaluate(rn, env); if (typeof v === 'boolean') throw new Error('qoida son qaytarsin');
          if (v.n.toString().length > 60) throw new Error('hadlar juda katta bo‘lib ketdi — hadlar sonini kamaytiring');
          terms.push(v);
        }
        terms = terms.slice(0, cnt);
        if (closed.value.trim()) { cl = N.parse(closed.value); const ex2 = N.freeVars(cl).filter((v) => v !== 'n'); if (ex2.length) throw new Error(`yopiq formulada faqat n: ${ex2.join(', ')} ortiqcha`); }
      } catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      let firstBad = null;
      const rows = terms.map((t, i) => {
        const n = st + i; let c = null, ok = null;
        if (cl) { c = N.evaluate(cl, { n }); ok = show(c) === show(t); if (!ok && firstBad === null) firstBad = n; }
        return { n, t, c, ok };
      });
      out.append(h('table', { class: 'grid2 seqtab' },
        h('tr', {}, h('th', {}, 'n'), ...rows.map((r) => h('td', {}, String(r.n)))),
        h('tr', {}, h('th', {}, 'aₙ'), ...rows.map((r) => h('td', { class: 'mono' }, show(r.t)))),
        cl ? h('tr', {}, h('th', {}, 'formula'), ...rows.map((r) => h('td', { class: 'mono ' + (r.ok ? 'cell-t' : 'cell-f') }, show(r.c)))) : ''));
      const vals = rows.map((r) => Number(r.t.n) / Number(r.t.d)), mx = Math.max(...vals.map(Math.abs), 1e-9);
      const W = Math.max(rows.length * 26, 200), H = 90, svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'bars' });
      const hasNeg = vals.some((v) => v < 0), base = hasNeg ? H / 2 : H - 2, room = hasNeg ? H / 2 - 4 : H - 6;   // all ≥ 0: baseline at the bottom
      svg.append(s('line', { x1: 0, y1: base, x2: W, y2: base, stroke: '#cbd5e1' }));
      vals.forEach((v, i) => { const hh = Math.abs(v) / mx * room; svg.append(s('rect', { x: i * 26 + 4, y: v >= 0 ? base - hh : base, width: 18, height: Math.max(hh, 1), class: v >= 0 ? 'pos' : 'neg' })); });
      out.append(svg);
      if (cl) out.append(h('div', { class: 'verdict ' + (firstBad === null ? 'ok' : 'bad') }, firstBad === null
        ? `Formula ko‘rsatilgan ${rows.length} ta hadning hammasida to‘g‘ri. Isbot — matematik induksiya bilan.`
        : `n = ${firstBad} da formula rekurrent qoidadan farq qiladi.`));
    }
    draw();
  }

  // ------------------------------------------------------------ sum-lab
  function sumLab(el, cfg) {
    const v = cfg.var || 'k';
    const body = textInput(cfg.body), lo = numInput(cfg.from ?? 1, 5), hi = numInput(cfg.to ?? 5, 5), closed = textInput(cfg.closed || '');
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [body, lo, hi, closed].forEach((x) => x.addEventListener('input', () => draw()));
    el.append(presetsBar(cfg.presets, (p) => { body.value = p.body; lo.value = p.from; hi.value = p.to; closed.value = p.closed || ''; draw(); }),
      h('label', { class: 'lbl' }, `Yig‘indi hadi (${v} orqali):`), body,
      h('div', { class: 'lbl' }, `${v} = `, lo, ' dan ', hi, ' gacha'),
      h('label', { class: 'lbl' }, 'Yopiq formula (n — yuqori chegara, m — quyi chegara; ixtiyoriy):'), closed, msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      const a = Math.trunc(Number(lo.value)), b = Math.trunc(Number(hi.value));
      let terms = [], total, cv = null;
      try {
        if (!Number.isFinite(a) || !Number.isFinite(b)) throw new Error('chegaralarni kiriting');
        if (b - a > 2000) throw new Error('ko‘pi bilan 2000 ta had');
        const bn = N.parse(body.value); const extra = N.freeVars(bn).filter((x) => x !== v); if (extra.length) throw new Error(`hadda faqat ${v}: ${extra.join(', ')} ortiqcha`);
        for (let k = a; k <= b; k++) terms.push(N.evaluate(bn, { [v]: k }));
        if (terms.some((t) => typeof t === 'boolean')) throw new Error('had son bo‘lsin');
        total = N.evaluate(`sum(${v}, ${a}, ${b}, ${body.value})`);
        if (closed.value.trim()) cv = N.evaluate(closed.value, { n: b, m: a });
      } catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      const shown = terms.length <= 12 ? terms.map(show) : [...terms.slice(0, 5).map(show), '…', ...terms.slice(-3).map(show)];
      out.append(h('div', { class: 'qline mono big' }, `Σ(${v}=${a}..${b}) ${body.value} = ${terms.length ? shown.join(' + ').replace(/\+ -/g, '− ') : '0 (bo‘sh yig‘indi)'} = ${show(total)}`),
        h('div', { class: 'qline' }, `Hadlar soni: ${Math.max(b - a + 1, 0)} (${b} − ${a} + 1).`),
        h('div', { class: 'qline mono hint' }, `Python: sum(${body.value.replace(/\^/g, '**')} for ${v} in range(${a}, ${b + 1}))`));
      if (cv !== null) out.append(h('div', { class: 'verdict ' + (show(cv) === show(total) ? 'ok' : 'bad') },
        show(cv) === show(total) ? `Formula: ${show(cv)} — mos keldi.` : `Formula ${show(cv)} beradi, yig‘indi esa ${show(total)} — mos emas.`));
    }
    draw();
  }

  Object.assign(C.REGISTRY, { 'function-mapper': functionMapper, 'floor-ceil': floorCeil, 'sequence-lab': sequenceLab, 'sum-lab': sumLab });
})(typeof self !== 'undefined' ? self : this);
