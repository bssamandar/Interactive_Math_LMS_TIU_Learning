/* Widgets for module 8 (sets). Values come from lms/js/sets.js — the mirror of
 * tools/lmslib/sets.py used by the build.
 *   venn-lab             2–3 sets: shades the regions of a set expression, its membership table,
 *                        and (optionally) a second expression — equal shading ⇔ identity
 *   set-calculator       concrete sets: result of an expression, |…| and bit strings over U
 *   inclusion-exclusion  |A ∪ B| = |A| + |B| − |A ∩ B| with the counts drawn in a Venn diagram
 */
(function (root) {
  'use strict';
  const S = root.Sets;
  const C = root.Components;
  const { h } = C;
  const textInput = (v) => h('input', { class: 'formula', value: v || '', spellcheck: 'false' });
  const numInput = (v, w = 5) => h('input', { type: 'number', class: 'short', value: String(v), style: `width:${w}em` });
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const SVGNS = 'http://www.w3.org/2000/svg';

  // geometry of the diagrams (shared with inclusion-exclusion)
  const W = 340, H = 220;
  const CIRCLES = {
    2: [{ x: 125, y: 112, r: 72 }, { x: 215, y: 112, r: 72 }],
    3: [{ x: 135, y: 88, r: 62 }, { x: 205, y: 88, r: 62 }, { x: 170, y: 148, r: 62 }],
  };
  const inside = (c, x, y) => (x - c.x) ** 2 + (y - c.y) ** 2 <= c.r * c.r;
  const codeAt = (cs, x, y) => cs.map((c) => (inside(c, x, y) ? '1' : '0')).join('');

  // a point inside each region (centroid of a coarse pixel sample)
  function anchors(cs) {
    const acc = {};
    for (let y = 6; y < H - 6; y += 3) for (let x = 6; x < W - 6; x += 3) {
      const k = codeAt(cs, x, y); (acc[k] = acc[k] || { x: 0, y: 0, n: 0 }); acc[k].x += x; acc[k].y += y; acc[k].n++;
    }
    const out = {};
    for (const [k, v] of Object.entries(acc)) out[k] = { x: v.x / v.n, y: v.y / v.n };
    if (out['0'.repeat(cs.length)]) out['0'.repeat(cs.length)] = { x: 26, y: H - 16 };
    return out;
  }

  function vennCanvas(names, shaded, color) {
    const cs = CIRCLES[names.length];
    const cv = h('canvas', { width: W * 2, height: H * 2, class: 'venn', style: `width:${W}px;height:${H}px` });
    const g = cv.getContext && cv.getContext('2d');
    if (!g) return cv;
    g.scale(2, 2);
    const img = g.createImageData(W * 2, H * 2);
    const [r, gg, b] = color || [96, 165, 250];
    const set = new Set(shaded);
    for (let py = 0; py < H * 2; py++) for (let px = 0; px < W * 2; px++) {
      const k = codeAt(cs, px / 2, py / 2), i = (py * W * 2 + px) * 4;
      if (set.has(k)) { img.data[i] = r; img.data[i + 1] = gg; img.data[i + 2] = b; img.data[i + 3] = 150; }
    }
    g.putImageData(img, 0, 0);
    g.lineWidth = 1.5; g.strokeStyle = '#334155';
    g.strokeRect(1, 1, W - 2, H - 2);
    g.font = '600 15px system-ui, sans-serif'; g.fillStyle = '#0f172a';
    g.fillText('U', 8, 18);
    cs.forEach((c, i) => {
      g.beginPath(); g.arc(c.x, c.y, c.r, 0, 2 * Math.PI); g.stroke();
      const w = g.measureText(names[i]).width;
      let lx = names.length === 3 && i === 2 ? c.x - w / 2 : c.x + (i === 0 ? -c.r * 0.75 : c.r * 0.6);
      if (i === 0 && w > 16) lx = Math.max(4, c.x - c.r * 0.6 - w);  // long labels must not run into the lens
      const ly = names.length === 3 && i === 2 ? c.y + c.r + 15 > H ? c.y + c.r - 6 : c.y + c.r + 14 : c.y - c.r + 4;
      g.fillText(names[i], lx, ly);
    });
    return cv;
  }

  function placeElements(cv, names, env) {
    const g = cv.getContext && cv.getContext('2d');
    if (!g || !env) return;
    const cs = CIRCLES[names.length], an = anchors(cs);
    const u = env.U && S.isSet(env.U) ? env.U.v : [];
    const all = u.slice();
    names.forEach((n) => { if (env[n] && S.isSet(env[n])) env[n].v.forEach((x) => { if (!all.some((y) => S.show(y) === S.show(x))) all.push(x); }); });
    const byRegion = {};
    for (const x of all) {
      const k = names.map((n) => (env[n] && env[n].v.some((y) => S.show(y) === S.show(x)) ? '1' : '0')).join('');
      (byRegion[k] = byRegion[k] || []).push(S.show(x));
    }
    g.font = '12px ui-monospace, monospace'; g.fillStyle = '#1e293b';
    for (const [k, xs] of Object.entries(byRegion)) {
      const a = an[k]; if (!a) continue;
      const per = k === '0'.repeat(names.length) ? 12 : 3;
      xs.slice(0, 24).forEach((t, i) => {
        const row = Math.floor(i / per), col = i % per;
        const x0 = k === '0'.repeat(names.length) ? a.x + col * 24 : a.x - (Math.min(per, xs.length) - 1) * 11 + col * 22;
        g.fillText(t, x0 - 4, a.y + 4 + (row - (k === '0'.repeat(names.length) ? 0 : Math.floor((Math.min(xs.length, 24) - 1) / per) / 2)) * 14);
      });
    }
  }

  function tableOf(names, exprs) {
    const rows = [];
    const cols = exprs.map((e) => S.membershipTable(e, names)[1]);
    const nrows = 2 ** names.length;
    for (let i = 0; i < nrows; i++) {
      const bits = cols[0][i][0];
      rows.push(h('tr', {}, bits.map((b) => h('td', {}, b ? '1' : '0')), cols.map((c) => h('td', { class: c[i][1] ? 'on' : '' }, c[i][1] ? '1' : '0'))));
    }
    return h('table', { class: 'tt mtable' }, h('thead', {}, h('tr', {}, names.map((n) => h('th', {}, n)), exprs.map((e) => h('th', {}, e)))), h('tbody', {}, rows));
  }

  // ------------------------------------------------------------ venn-lab
  function vennLab(el, cfg) {
    const names = cfg.names || ['A', 'B'];
    let env = null;
    try { env = cfg.sets ? S.envOf(cfg.sets) : null; } catch (e) { env = null; }
    const expr = textInput(cfg.expr), cmpIn = textInput(cfg.compare || '');
    const useCmp = 'compare' in cfg || (cfg.presets || []).some((p) => 'compare' in p);
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [expr, cmpIn].forEach((x) => x.addEventListener('input', () => draw()));
    const apply = (p) => { expr.value = p.expr; cmpIn.value = p.compare || ''; draw(); };
    el.append(presetsBar(cfg.presets, apply),
      h('label', { class: 'lbl' }, `Ifoda (${names.join(', ')}; ∪ ∩ − ⊕, to'ldiruvchi: A'):`), expr,
      useCmp ? h('label', { class: 'lbl' }, 'Solishtirish uchun ikkinchi ifoda (ixtiyoriy):') : '', useCmp ? cmpIn : '', msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      const exprs = [expr.value];
      if (useCmp && cmpIn.value.trim()) exprs.push(cmpIn.value);
      let regs;
      try {
        regs = exprs.map((e) => {
          const extra = S.setVars(e).filter((v) => !names.includes(v));
          if (extra.length) throw new Error(`${extra.join(', ')} to'plami diagrammada yo'q`);
          return S.regions(e, names);
        });
      } catch (e) { msg.textContent = e.message; return; }
      const pics = exprs.map((e, i) => {
        const cv = vennCanvas(names, regs[i], i ? [251, 191, 36] : null);
        placeElements(cv, names, env);
        return h('figure', { class: 'vennfig' }, cv, h('figcaption', {}, e));
      });
      out.append(h('div', { class: 'vennrow' }, pics));
      if (env) {
        exprs.forEach((e) => {
          try { const v = S.value(e, env); out.append(h('div', { class: 'qline mono' }, `${e} = ${S.show(v)}`, S.isSet(v) ? `   (|…| = ${v.v.length})` : '')); } catch (err) { out.append(h('div', { class: 'qline' }, err.message)); }
        });
      }
      out.append(tableOf(names, exprs));
      if (exprs.length === 2) {
        const same = S.identical(exprs[0], exprs[1]);
        out.append(h('div', { class: 'verdict ' + (same ? 'ok' : 'bad') }, same
          ? 'Bo‘yalgan sohalar va mansublik ustunlari bir xil — bu to‘plam ayniyati (har qanday to‘plamlar uchun).'
          : 'Sohalar farq qiladi — ayniyat emas. Ustunlari farq qilgan qator kontrmisol beradi.'));
      }
    }
    draw();
  }

  // ------------------------------------------------------------ set-calculator
  function setCalculator(el, cfg) {
    const names = Object.keys(cfg.sets || {});
    const inputs = {}; names.forEach((n) => { inputs[n] = textInput(cfg.sets[n]); });
    const expr = textInput(cfg.expr);
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [expr, ...Object.values(inputs)].forEach((x) => x.addEventListener('input', () => draw()));
    const apply = (p) => {
      expr.value = p.expr;
      Object.entries(p.sets || {}).forEach(([k, v]) => { if (inputs[k]) inputs[k].value = v; });
      draw();
    };
    el.append(presetsBar(cfg.presets, apply),
      h('div', { class: 'setgrid' }, names.map((n) => h('label', { class: 'lbl setrow' }, h('span', { class: 'mono' }, `${n} = `), inputs[n]))),
      h('label', { class: 'lbl' }, 'Ifoda (∪ ∩ − ⊕ ×, A\', P(A), |A|, ⊆, ∈):'), expr, msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      const raw = {}; names.forEach((n) => { raw[n] = inputs[n].value; });
      let env, v;
      try { env = S.envOf(raw); } catch (e) { msg.textContent = 'To‘plamlarda xato: ' + e.message; return; }
      try { v = S.value(expr.value, env); } catch (e) { msg.textContent = e.message; return; }
      out.append(h('div', { class: 'qline mono big' }, `${expr.value} = ${S.show(v)}`));
      if (S.isSet(v)) out.append(h('div', { class: 'qline' }, `Elementlar soni: |…| = ${v.v.length}`));
      if (cfg.bits && env.U && S.isSet(env.U)) {
        const order = env.U.v;
        const rows = names.filter((n) => n !== 'U' && S.isSet(env[n])).map((n) => [n, env[n]]);
        if (S.isSet(v)) rows.push(['natija', v]);
        const fits = rows.every(([, s]) => s.v.every((x) => order.some((y) => S.show(y) === S.show(x))));
        if (fits) {
          out.append(h('table', { class: 'tt bitstab' },
            h('thead', {}, h('tr', {}, h('th', {}, ''), order.map((x) => h('th', {}, S.show(x))))),
            h('tbody', {}, rows.map(([n, s]) => h('tr', { class: n === 'natija' ? 'cur' : '' }, h('th', {}, n), [...S.bitsOf(s, order)].map((b) => h('td', { class: b === '1' ? 'on' : '' }, b)))))));
        } else out.append(h('div', { class: 'hint' }, 'Bit satri faqat U ning qismto‘plamlari uchun chiqariladi.'));
      }
    }
    draw();
  }

  // ------------------------------------------------------------ inclusion-exclusion
  function inclusionExclusion(el, cfg) {
    const lab = cfg.labels || { A: 'A', B: 'B', item: 'element' };
    const tIn = numInput(cfg.total ?? ''), aIn = numInput(cfg.a), bIn = numInput(cfg.b), abIn = numInput(cfg.ab);
    let labels = lab;
    const msg = h('div', { class: 'msg' }), out = h('div', { class: 'qlab' });
    [tIn, aIn, bIn, abIn].forEach((x) => x.addEventListener('input', () => draw()));
    const apply = (p) => { tIn.value = p.total ?? ''; aIn.value = p.a; bIn.value = p.b; abIn.value = p.ab; labels = p.labels || lab; draw(); };
    el.append(presetsBar(cfg.presets, apply),
      h('div', { class: 'lbl' }, '|U| = ', tIn, '  |A| = ', aIn, '  |B| = ', bIn, '  |A ∩ B| = ', abIn), msg, out);
    function draw() {
      msg.textContent = ''; out.replaceChildren();
      const a = Math.trunc(+aIn.value), b = Math.trunc(+bIn.value), ab = Math.trunc(+abIn.value);
      const hasT = tIn.value.trim() !== '', t = Math.trunc(+tIn.value);
      if (![a, b, ab].every((x) => Number.isFinite(x) && x >= 0)) { msg.textContent = 'Sonlar manfiy bo‘lmagan butun son bo‘lsin.'; return; }
      if (ab > Math.min(a, b)) { msg.textContent = '|A ∩ B| ≤ min(|A|, |B|) bo‘lishi kerak.'; return; }
      const u = a + b - ab;
      if (hasT && u > t) { msg.textContent = `|A ∪ B| = ${u} > |U| = ${t}: bunday sonlar bo‘lishi mumkin emas.`; return; }
      const cs = CIRCLES[2];
      const cv = vennCanvas([labels.A, labels.B], ['11'], [167, 139, 250]);
      const g = cv.getContext && cv.getContext('2d');
      if (g) {
        g.font = '600 16px system-ui, sans-serif'; g.fillStyle = '#0f172a';
        g.fillText(String(a - ab), cs[0].x - 40, cs[0].y + 5);
        g.fillText(String(ab), (cs[0].x + cs[1].x) / 2 - 8, cs[0].y + 5);
        g.fillText(String(b - ab), cs[1].x + 22, cs[1].y + 5);
        if (hasT) g.fillText(String(t - u), W - 40, H - 14);
      }
      out.append(cv,
        h('div', { class: 'qline mono' }, `|A| + |B| = ${a} + ${b} = ${a + b}  — kesishmadagi ${ab} ta ${labels.item || 'element'} ikki marta sanaldi`),
        h('div', { class: 'qline mono big' }, `|A ∪ B| = ${a} + ${b} − ${ab} = ${u}`),
        h('div', { class: 'qline' }, `Faqat ${labels.A}: ${a - ab};  faqat ${labels.B}: ${b - ab};  ikkalasi: ${ab}.`),
        hasT ? h('div', { class: 'verdict ok' }, `Hech biriga tegishli emas: |U| − |A ∪ B| = ${t} − ${u} = ${t - u}.`) : '');
    }
    draw();
  }

  Object.assign(C.REGISTRY, { 'venn-lab': vennLab, 'set-calculator': setCalculator, 'inclusion-exclusion': inclusionExclusion });
})(typeof self !== 'undefined' ? self : this);
