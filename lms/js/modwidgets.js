/* Widgets for module 11 (division and modular arithmetic). All arithmetic comes from
 * lms/js/modarith.js (mirror of tools/lmslib/modarith.py).
 *   divisibility-lab   multiples of d up to n on a number line (⌊n/d⌋ of them) and an a | b tester
 *   divmod-lab         a = dq + r, 0 ≤ r < d on a number line; mathematical mod vs the % of languages
 *   congruence-lab     the m residue classes on an interval; a ≡ b (mod m) ⇔ m | (a − b)
 *   mod-clock          (start + Δ) mod m on a dial: 12- and 24-hour clocks, days of the week
 *   power-cycle        a¹, a², … mod m repeat; a^k mod m through k reduced by the period
 *   zm-table           +_m and ·_m tables of Z_m, inverses and zero divisors
 *   check-digit        ISBN-10: Σ i·xᵢ ≡ 0 (mod 11), the check digit and error detection
 */
(function (root) {
  'use strict';
  const M = root.ModArith;
  const C = root.Components;
  const { h } = C;
  const SVG = 'http://www.w3.org/2000/svg';
  const s = (tag, attrs, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v); kids.forEach((k) => e.append(k)); return e; };
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const intInput = (v, w = 6) => h('input', { type: 'number', class: 'short', step: '1', value: String(v), style: `width:${w}em` });
  const textInput = (v, cls = 'short') => h('input', { class: cls, value: v == null ? '' : String(v), spellcheck: 'false' });
  const btn = (label, onclick, cls = 'chip') => h('button', { type: 'button', class: cls, onclick }, label);
  const err = (e) => h('div', { class: 'msg err' }, e.message || String(e));
  const neg = (x) => (x < 0 ? `−${-x}` : String(x));
  const par = (x) => (x < 0 ? `(−${-x})` : String(x));
  const val = (inp) => M.divmod(inp.value, 1) && Number(String(inp.value).trim());   // throws ModError on non-integers
  const live = (inputs, fn) => inputs.forEach((i) => i.addEventListener('input', fn));

  // number line: integers lo..hi, `marks` = {x: class}, optional arcs [{from, to, cls, label}]
  function numberLine(lo, hi, marks, arcs = [], labelEvery = null) {
    const W = 620, H = 92, L = 18, R = 18, Y = 58, n = hi - lo;
    const X = (x) => L + (x - lo) / Math.max(1, n) * (W - L - R);
    const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: '100%', class: 'nl' });
    svg.append(s('line', { x1: L - 8, y1: Y, x2: W - R + 8, y2: Y, class: 'nl-axis' }));
    const step = labelEvery || (n <= 30 ? 1 : n <= 80 ? 5 : n <= 200 ? 10 : Math.ceil(n / 200) * 10);
    for (let x = lo; x <= hi; x++) {
      const m = marks[x];
      if (n <= 120 || m) svg.append(s('line', { x1: X(x), y1: Y - 4, x2: X(x), y2: Y + 4, class: 'nl-tick' }));
      if (m) svg.append(s('circle', { cx: X(x), cy: Y, r: n <= 60 ? 5 : 3.5, class: 'nl-dot ' + m }));
      if (x % step === 0 || x === lo || x === hi || (m && m.includes('lab'))) svg.append(s('text', { x: X(x), y: Y + 20, 'text-anchor': 'middle', class: 'nl-t' + (m ? ' ' + m : '') }, neg(x)));
    }
    arcs.forEach((a) => {
      const x1 = X(a.from), x2 = X(a.to), top = Y - 14 - Math.min(26, Math.abs(x2 - x1) / 4);
      svg.append(s('path', { d: `M${x1},${Y - 6} Q${(x1 + x2) / 2},${top} ${x2},${Y - 6}`, class: 'nl-arc ' + (a.cls || '') }));
      if (a.label) svg.append(s('text', { x: (x1 + x2) / 2, y: top + 2, 'text-anchor': 'middle', class: 'nl-at ' + (a.cls || '') }, a.label));
    });
    return svg;
  }

  // ------------------------------------------------------------ divisibility-lab
  function divisibilityLab(el, cfg) {
    const nIn = intInput(cfg.n ?? 100), dIn = intInput(cfg.d ?? 7), aIn = intInput(cfg.a ?? 3), bIn = intInput(cfg.b ?? 12);
    const out = h('div', {}), out2 = h('div', {});
    const load = (p) => { for (const [k, i] of [['n', nIn], ['d', dIn], ['a', aIn], ['b', bIn]]) if (p[k] != null) i.value = String(p[k]); draw(); };
    function draw() {
      try {
        const n = val(nIn), d = val(dIn); if (n < 1 || n > 100000) throw new M.ModError('n: 1 … 100 000');
        const k = M.countMultiples(n, d), marks = {};
        const hi = Math.min(n, 120); for (let x = d; x <= hi; x += d) marks[x] = 'hit';
        marks[0] = marks[0] || ''; if (n <= 120) marks[n] = (marks[n] || 'end') + ' lab';
        out.replaceChildren(numberLine(0, hi, marks),
          h('div', { class: 'qline' }, k ? `${d} ga karralilar: ${k > 3 ? `${d}, ${2 * d}, …, ${k * d}` : Array.from({ length: k }, (_, i) => (i + 1) * d).join(', ')} — bular d·k ko‘rinishida, 0 < k ≤ n/d = ${n}/${d} = ${(n / d).toFixed(2).replace(/\.?0+$/, '')}.` : `${n} dan oshmaydigan ${d} ga karrali musbat son yo‘q (d > n).`),
          h('div', { class: 'verdict ok' }, `n dan oshmaydigan ${d} ga karrali musbat sonlar soni: ⌊${n}/${d}⌋ = ${k}`),
          n > 120 ? h('div', { class: 'hint' }, 'Chizmada faqat 0 … 120 qismi ko‘rsatilgan.') : '');
      } catch (e) { out.replaceChildren(err(e)); }
      try {
        const a = val(aIn), b = val(bIn), yes = M.divides(a, b);
        out2.replaceChildren(h('div', { class: 'verdict ' + (yes ? 'ok' : 'bad') }, yes
          ? `${neg(a)} | ${neg(b)}: ${neg(b)} = ${neg(a)} · ${par(b / a)} — c = ${neg(b / a)} butun son.`
          : `${neg(a)} ∤ ${neg(b)}: ${neg(b)} / ${par(a)} = ${(b / a).toFixed(3).replace(/\.?0+$/, '')} butun emas (qoldiq ${M.divmod(b, Math.abs(a)).r}).`));
      } catch (e) { out2.replaceChildren(err(e)); }
    }
    live([nIn, dIn, aIn, bIn], draw);
    el.append(presetsBar(cfg.presets, load),
      h('div', { class: 'qline' }, h('label', {}, 'n = ', nIn), ' ', h('label', {}, 'd = ', dIn)), out,
      h('div', { class: 'qline' }, h('b', {}, 'a | b tekshiruvchisi: '), h('label', {}, 'a = ', aIn), ' ', h('label', {}, 'b = ', bIn)), out2);
    draw();
  }

  // ------------------------------------------------------------ divmod-lab
  function divmodLab(el, cfg) {
    const aIn = intInput(cfg.a ?? 101), dIn = intInput(cfg.d ?? 11);
    const out = h('div', {});
    const load = (p) => { aIn.value = String(p.a); dIn.value = String(p.d); draw(); };
    function draw() {
      try {
        const a = val(aIn), d = val(dIn); const { q, r } = M.divmod(a, d), t = M.trunc(a, d);
        if (Math.abs(a) > 1e9) throw new M.ModError('|a| ≤ 10⁹');
        const lo = Math.min(0, q * d) - d, hi = Math.max(0, a, q * d) + d, marks = {};
        if (hi - lo <= 400) {
          for (let x = Math.ceil(lo / d) * d; x <= hi; x += d) marks[x] = 'mul';
          marks[q * d] = 'mul lab'; marks[a] = (r ? 'hit' : 'mul hit') + ' lab'; marks[0] = (marks[0] || 'zero') + ' lab';
        }
        const arcs = hi - lo <= 400 ? [{ from: q * d, to: a, cls: 'r', label: r ? `r = ${r}` : '' }] : [];
        const fig = hi - lo <= 400 ? numberLine(lo, hi, marks, arcs, d <= 12 && hi - lo <= 60 ? d : null) : h('div', { class: 'hint' }, 'Sonlar katta — chizma ko‘rsatilmaydi.');
        const rows = [['Matematika: a mod d', r], ['Python: a % d', r], ['C, C++, Java, JavaScript: a % d', t.r]];
        out.replaceChildren(fig,
          h('div', { class: 'qline big' }, `${neg(a)} = ${d} · ${par(q)} + ${r},   0 ≤ ${r} < ${d}`),
          h('div', { class: 'qline' }, `q = ${neg(a)} div ${d} = ⌊${neg(a)}/${d}⌋ = ${neg(q)},   r = ${neg(a)} mod ${d} = ${neg(a)} − ${d}·${par(q)} = ${r}` + (r === 0 ? `   ⇒   ${d} | ${neg(a)}` : '')),
          h('table', { class: 'tt dm' }, h('tr', {}, h('th', {}, 'Qayerda'), h('th', {}, 'natija')),
            rows.map(([k, v]) => h('tr', {}, h('td', {}, k), h('td', { class: v < 0 ? 'bad' : '' }, neg(v))))),
          t.r !== r ? h('div', { class: 'verdict bad' }, `C/Java bo‘linmani nolga qarab yaxlitlaydi (${neg(t.q)}), shuning uchun qoldiq ${neg(t.r)} chiqadi. Tuzatish: ((a % d) + d) % d = ${r}.`)
            : h('div', { class: 'verdict ok' }, 'Bu holda barcha tillar matematik mod bilan bir xil natija beradi.'),
          a >= 0 ? h('div', { class: 'hint' }, `Sodda divmod protsedurasi (r := r − d takrorlanadi) bu yerda ${q} marta ayiradi.`) : '');
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([aIn, dIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'a = ', aIn), ' ', h('label', {}, 'd = ', dIn), ' (d > 0)'), out);
    draw();
  }

  // ------------------------------------------------------------ congruence-lab
  function congruenceLab(el, cfg) {
    const mIn = intInput(cfg.m ?? 4, 5), loIn = intInput(cfg.lo ?? -8, 5), hiIn = intInput(cfg.hi ?? 12, 5), aIn = intInput(cfg.a ?? 17, 6), bIn = intInput(cfg.b ?? 5, 6);
    const out = h('div', {}), test = h('div', {});
    const load = (p) => { for (const [k, i] of [['m', mIn], ['lo', loIn], ['hi', hiIn], ['a', aIn], ['b', bIn]]) if (p[k] != null) i.value = String(p[k]); draw(); };
    function draw() {
      let m, a, b;
      try {
        m = val(mIn); a = val(aIn); b = val(bIn); const lo = val(loIn), hi = val(hiIn);
        if (m < 1 || m > 24) throw new M.ModError('m: 1 … 24'); if (hi < lo || hi - lo > 200) throw new M.ModError('oraliq: lo ≤ hi, uzunligi ≤ 200');
        const ra = M.divmod(a, m).r, rb = M.divmod(b, m).r;
        const rows = []; for (let c = 0; c < m; c++) rows.push(h('tr', { class: c === ra || c === rb ? 'sel' : '' }, h('td', { class: 'cls' }, `[${c}]`),
          h('td', { class: 'mono' }, '…, ', M.residueClass(c, m, lo, hi).map((x, i, arr) => h('span', { class: x === a || x === b ? 'hl' : '' }, neg(x) + (i < arr.length - 1 ? ', ' : ''))), ', …')));
        out.replaceChildren(h('table', { class: 'tt cg' }, rows), h('div', { class: 'hint' }, `${m} modul bo‘yicha rosa ${m} ta sinf; ular kesishmaydi va birgalikda butun sonlarning hammasini qoplaydi.`));
        const diff = a - b, yes = M.congruent(a, b, m);
        test.replaceChildren(h('div', { class: 'verdict ' + (yes ? 'ok' : 'bad') }, yes
          ? `${neg(a)} − ${par(b)} = ${neg(diff)} va ${m} | ${neg(diff)}  ⇒  ${neg(a)} ≡ ${neg(b)} (mod ${m}).  Tekshirish: ${neg(a)} mod ${m} = ${ra} = ${neg(b)} mod ${m}.`
          : `${neg(a)} − ${par(b)} = ${neg(diff)} va ${m} ∤ ${neg(diff)}  ⇒  ${neg(a)} ≢ ${neg(b)} (mod ${m}).  Qoldiqlar: ${ra} ≠ ${rb}.`));
      } catch (e) { out.replaceChildren(err(e)); test.replaceChildren(); }
    }
    live([mIn, loIn, hiIn, aIn, bIn], draw);
    el.append(presetsBar(cfg.presets, load),
      h('div', { class: 'qline' }, h('label', {}, 'm = ', mIn), ' ', h('label', {}, 'oraliq: ', loIn), ' … ', hiIn),
      h('div', { class: 'qline' }, h('b', {}, 'a ≡ b (mod m)? '), h('label', {}, 'a = ', aIn), ' ', h('label', {}, 'b = ', bIn)), test, out);
    draw();
  }

  // ------------------------------------------------------------ mod-clock
  const DAY_SHORT = ['Du', 'Se', 'Chor', 'Pay', 'Ju', 'Sha', 'Ya'];
  function modClock(el, cfg) {
    let m = cfg.m ?? 24;
    const sIn = intInput(cfg.start ?? 8, 5), dIn = intInput(cfg.delta ?? 145, 7);
    const modeBar = h('div', { class: 'presets' }), fig = h('div', {}), out = h('div', {});
    const MODES = [[12, '12 soatlik soat'], [24, '24 soatlik soat'], [7, 'hafta kunlari']];
    const label = (v) => (m === 7 ? DAY_SHORT[v] : m === 12 && v === 0 ? '12' : String(v));
    const name = (v) => (m === 7 ? `${v} (${M.WEEKDAYS[v]})` : m === 12 ? `${v === 0 ? 12 : v}:00` : `${v}:00`);
    const load = (p) => { if (p.m) m = p.m; sIn.value = String(p.start); dIn.value = String(p.delta); draw(); };
    function draw() {
      modeBar.replaceChildren(...MODES.map(([k, t]) => btn(t, () => { m = k; draw(); }, 'chip' + (k === m ? ' on' : ''))));
      try {
        const st = val(sIn), dl = val(dIn); if (st < 0 || st >= m) throw new M.ModError(`boshlang‘ich qiymat 0 … ${m - 1} bo‘lsin` + (m === 7 ? ' (Du = 0, …, Ya = 6)' : m === 12 ? ' (12:00 = 0)' : ''));
        const res = M.clock(st, dl, m), dm = M.divmod(dl, m);
        const W = 260, R = 100, cx = 130, cy = 130, svg = s('svg', { viewBox: `0 0 ${W} ${W}`, width: W, height: W, class: 'clock' });
        svg.append(s('circle', { cx, cy, r: R + 14, class: 'clk-face' }));
        const P = (v, rr) => { const t = -Math.PI / 2 + 2 * Math.PI * v / m; return [cx + rr * Math.cos(t), cy + rr * Math.sin(t)]; };
        for (let v = 0; v < m; v++) { const [x, y] = P(v, R); svg.append(s('text', { x, y: y + 5, 'text-anchor': 'middle', class: 'clk-n' + (v === st ? ' st' : '') + (v === res ? ' res' : '') }, label(v))); }
        const [x1, y1] = P(st, R - 26), [x2, y2] = P(res, R - 26);
        svg.append(s('line', { x1: cx, y1: cy, x2: x1, y2: y1, class: 'clk-hand st' }), s('line', { x1: cx, y1: cy, x2: x2, y2: y2, class: 'clk-hand res' }), s('circle', { cx, cy, r: 4, class: 'clk-c' }));
        fig.replaceChildren(svg);
        out.replaceChildren(
          h('div', { class: 'qline' }, `Δ = ${neg(dl)} = ${m} · ${par(dm.q)} + ${dm.r}` + (m === 7 ? `: ${Math.abs(dm.q)} ta to‘liq hafta ${dl < 0 ? 'orqaga' : 'oldinga'} va ${dm.r} kun` : `: to‘liq aylanishlar tashlab yuboriladi, ${dm.r} qoladi`)),
          h('div', { class: 'qline big' }, `(${st} + ${par(dl)}) mod ${m} = ${neg(st + dl)} mod ${m} = ${res}`),
          h('div', { class: 'verdict ok' }, `Javob: ${name(res)}`));
      } catch (e) { fig.replaceChildren(); out.replaceChildren(err(e)); }
    }
    live([sIn, dIn], draw);
    el.append(presetsBar(cfg.presets, load), modeBar, h('div', { class: 'qline' }, h('label', {}, 'boshlang‘ich: ', sIn), ' ', h('label', {}, 'Δ (soat yoki kun; orqaga — manfiy) = ', dIn)),
      h('div', { class: 'clk-wrap' }, fig, out));
    draw();
  }

  // ------------------------------------------------------------ power-cycle
  function powerCycle(el, cfg) {
    const aIn = intInput(cfg.a ?? 3, 5), mIn = intInput(cfg.m ?? 7, 5), kIn = intInput(cfg.k ?? 100, 7);
    const out = h('div', {});
    const load = (p) => { aIn.value = String(p.a); mIn.value = String(p.m); kIn.value = String(p.k); draw(); };
    function draw() {
      try {
        const a = val(aIn), m = val(mIn), k = val(kIn);
        if (m < 1 || m > 1000) throw new M.ModError('m: 1 … 1000'); if (k < 0 || k > 1e12) throw new M.ModError('k: 0 … 10¹²');
        const c = M.powerCycle(a, m), res = M.powmod(a, k, m);
        const cells = c.powers.map((v, i) => h('td', { class: i >= c.pre ? 'cyc' : '' }, String(v)));
        const heads = c.powers.map((_, i) => h('th', {}, `${a}^${i + 1}`));
        let how;
        if (k === 0) how = `${a}^0 = 1 (mod ${m} da ${1 % m}).`;
        else if (k <= c.pre) how = `k = ${k} sikldan oldin: jadvaldan ${a}^${k} ≡ ${res}.`;
        else {
          const j = (k - 1 - c.pre) % c.period + c.pre + 1;
          how = c.pre === 0
            ? `Davr ${c.period}: ${k} = ${c.period} · ${Math.floor((k - 1) / c.period)} + ${j}  ⇒  ${a}^${k} ≡ ${a}^${j} ≡ ${res} (mod ${m}).`
            : `${c.pre} ta qiymatdan keyin davr ${c.period}: ${a}^${k} ≡ ${a}^${j} ≡ ${res} (mod ${m}).`;
        }
        out.replaceChildren(h('div', { class: 'scroll' }, h('table', { class: 'tt pc' }, h('tr', {}, heads), h('tr', {}, cells))),
          h('div', { class: 'hint' }, `Ko‘k kataklar — takrorlanadigan sikl (davr ${c.period}). Har bir qadamda oldingi qoldiq ${a} ga ko‘paytiriladi va yana ${m} ga bo‘linadi (2-xulosa).`),
          h('div', { class: 'qline' }, how), h('div', { class: 'verdict ok' }, `${a}^${k} mod ${m} = ${res}`));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([aIn, mIn, kIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'a = ', aIn), ' ', h('label', {}, 'm = ', mIn), ' ', h('label', {}, 'k = ', kIn)), out);
    draw();
  }

  // ------------------------------------------------------------ zm-table
  function zmTable(el, cfg) {
    let op = cfg.op || '*';
    const mIn = intInput(cfg.m ?? 5, 4);
    const opBar = h('div', { class: 'presets' }), out = h('div', {});
    const load = (p) => { mIn.value = String(p.m); if (p.op) op = p.op; draw(); };
    function draw() {
      opBar.replaceChildren(btn('qo‘shish +ₘ', () => { op = '+'; draw(); }, 'chip' + (op === '+' ? ' on' : '')), btn('ko‘paytirish ·ₘ', () => { op = '*'; draw(); }, 'chip' + (op === '*' ? ' on' : '')));
      try {
        const m = val(mIn); if (m < 2 || m > 20) throw new M.ModError('m: 2 … 20');
        const t = M.table(m, op), sym = op === '+' ? '+' : '·';
        const cls = (i, j, v) => (op === '*' ? (v === 1 ? 'one' : v === 0 && i && j ? 'zd' : '') : (v === 0 ? 'one' : ''));
        const tab = h('table', { class: 'tt zm' }, h('tr', {}, h('th', {}, `${sym}${sub(m)}`), t.map((_, j) => h('th', {}, String(j)))),
          t.map((row, i) => h('tr', {}, h('th', {}, String(i)), row.map((v, j) => h('td', { class: cls(i, j, v) }, String(v))))));
        let info;
        if (op === '+') info = [h('div', { class: 'qline' }, `Qarama-qarshi elementlar (a +${sub(m)} (m − a) = 0): `, Array.from({ length: m }, (_, a) => `${a} ↔ ${M.addInverse(a, m)}`).join(',  ')),
          h('div', { class: 'hint' }, 'Yashil — 0 natijalar: har bir satrda rosa bitta, ya’ni har bir elementning qarama-qarshisi bor.')];
        else {
          const u = M.units(m), z = M.zeroDivisors(m);
          info = [h('div', { class: 'qline' }, `Teskarisi bor elementlar: ${u.map((a) => `${a}⁻¹ = ${M.mulInverse(a, m)}`).join(',  ') || '—'}`),
            h('div', { class: 'qline' }, z.length ? `Teskarisi yo‘q (nolning bo‘luvchilari, qizil 0): ${[0].concat(z).filter((x, i, a) => a.indexOf(x) === i).join(', ')}` : `Teskarisi yo‘q faqat 0 — har bir a ≠ 0 ning teskarisi bor (m = ${m}).`),
            h('div', { class: 'hint' }, 'Yashil — 1 natijalar (a · b = 1 — o‘zaro teskari); qizil — noldan farqli sonlar ko‘paytmasi 0.')];
        }
        out.replaceChildren(h('div', { class: 'scroll' }, tab), ...info);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([mIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'm = ', mIn)), opBar, out);
    draw();
  }
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((d) => SUBS[+d] || d).join('');

  // ------------------------------------------------------------ check-digit
  function checkDigit(el, cfg) {
    const dIn = textInput(cfg.digits || '0-07-288008', 'formula');
    const out = h('div', {}), demo = h('div', {});
    const load = (p) => { dIn.value = p.digits; demo.replaceChildren(); draw(); };
    const parse = () => String(dIn.value).split('').filter((ch) => /[0-9xX]/.test(ch)).map((ch) => (/[xX]/.test(ch) ? 10 : Number(ch)));
    const show = (ds) => ds.map((x) => (x === 10 ? 'X' : String(x))).join('');
    function draw() {
      try {
        const ds = parse();
        if (ds.length !== 9 && ds.length !== 10) throw new M.ModError(`9 ta (nazorat raqamini topish) yoki 10 ta (tekshirish) raqam kiriting; hozir ${ds.length} ta`);
        const full = ds.length === 10 ? ds : ds.concat([M.isbn10Check(ds)]);
        const tab = h('table', { class: 'tt isbn' }, h('tr', {}, h('th', {}, 'i'), full.map((_, i) => h('th', {}, String(i + 1)))),
          h('tr', {}, h('th', {}, 'xᵢ'), full.map((x, i) => h('td', { class: i === 9 && ds.length === 9 ? 'hl' : '' }, x === 10 ? 'X' : String(x)))),
          h('tr', {}, h('th', {}, 'i·xᵢ'), full.map((x, i) => h('td', {}, String((i + 1) * x)))));
        const s9 = ds.slice(0, 9).reduce((t, x, i) => t + (i + 1) * x, 0);
        if (ds.length === 9) {
          const c = M.isbn10Check(ds);
          out.replaceChildren(tab, h('div', { class: 'qline' }, `Σ i·xᵢ (i = 1…9) = ${s9} ≡ ${s9 % 11} (mod 11); 10 ≡ −1 bo‘lgani uchun ${s9 % 11} − x₁₀ ≡ 0  ⇒  x₁₀ = ${c}${c === 10 ? ' (X deb yoziladi)' : ''}.`),
            h('div', { class: 'verdict ok' }, `To‘liq raqam: ${show(full)}`));
        } else {
          const S = M.isbn10Sum(ds), ok = S % 11 === 0;
          out.replaceChildren(tab, h('div', { class: 'verdict ' + (ok ? 'ok' : 'bad') }, `Σ i·xᵢ = ${S} ≡ ${S % 11} (mod 11) — ${ok ? 'raqam to‘g‘ri' : 'XATO: nazorat sharti bajarilmadi'}.`));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    const mutate = (kind) => {
      const ds = parse(); if (ds.length < 9) return;
      const full = ds.length === 10 ? ds.slice() : ds.concat([M.isbn10Check(ds)]);
      const bad = full.slice();
      if (kind === 'digit') bad[2] = (bad[2] + 1) % 10;
      else { let i = full.findIndex((x, k) => k < 8 && x !== full[k + 1]); if (i < 0) i = 3; [bad[i], bad[i + 1]] = [bad[i + 1], bad[i]]; }
      const S = M.isbn10Sum(bad);
      demo.replaceChildren(h('div', { class: 'qline' }, `${kind === 'digit' ? '3-raqam o‘zgardi' : 'Qo‘shni ikki raqam o‘rin almashdi'}: ${show(full)} → ${show(bad)}`),
        h('div', { class: 'verdict ' + (S % 11 ? 'ok' : 'bad') }, `Σ i·xᵢ = ${S} ≡ ${S % 11} (mod 11) — ${S % 11 ? 'xato aniqlandi' : 'xato sezilmadi'}.`));
    };
    dIn.addEventListener('input', () => { demo.replaceChildren(); draw(); });
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'ISBN-10 raqamlari: ', dIn)), out,
      h('div', {}, btn('bitta raqamni buzish', () => mutate('digit')), ' ', btn('qo‘shni raqamlarni almashtirish', () => mutate('swap'))), demo);
    draw();
  }

  Object.assign(C.REGISTRY, { 'divisibility-lab': divisibilityLab, 'divmod-lab': divmodLab, 'congruence-lab': congruenceLab, 'mod-clock': modClock, 'power-cycle': powerCycle, 'zm-table': zmTable, 'check-digit': checkDigit });
})(typeof self !== 'undefined' ? self : this);
