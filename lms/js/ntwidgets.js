/* Widgets for module 12 (representations of integers, primes, gcd). All arithmetic comes from
 * lms/js/ntheory.js (mirror of tools/lmslib/ntheory.py).
 *   base-converter   n → (…)_b by repeated div/mod (algorithm 1), and (…)_b → decimal by the expansion
 *   bit-grouping     binary ↔ octal (3-bit blocks) ↔ hexadecimal (4-bit blocks)
 *   binary-arith     binary addition with carries (algorithm 2) and multiplication by shifts (algorithm 3)
 *   modexp-lab       fast modular exponentiation (algorithm 5): the table i, a_i, power, x
 *   prime-sieve      the sieve of Eratosthenes step by step (multiples of p crossed from p²)
 *   factor-lab       trial division up to √n, the canonical factorization, gcd/lcm by min/max exponents
 *   euclid-lab       Euclid's algorithm table and the extended algorithm (Bezout coefficients s, t)
 *   prime-patterns   n² − n + 41, Goldbach decompositions, twin primes, Mersenne numbers 2^p − 1
 */
(function (root) {
  'use strict';
  const N = root.NTheory;
  const C = root.Components;
  const { h } = C;
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const intInput = (v, w = 7) => h('input', { type: 'number', class: 'short', step: '1', value: v == null ? '' : String(v), style: `width:${w}em` });
  const textInput = (v, w = 12) => h('input', { class: 'short mono', value: v == null ? '' : String(v), spellcheck: 'false', style: `width:${w}em` });
  const btn = (label, onclick, cls = 'chip') => h('button', { type: 'button', class: cls, onclick }, label);
  const err = (e) => h('div', { class: 'msg err' }, e.message || String(e));
  const neg = (x) => (x < 0 ? `−${-x}` : String(x));
  const par = (x) => (x < 0 ? `(−${-x})` : String(x));
  const live = (inputs, fn) => inputs.forEach((i) => i.addEventListener('input', fn));
  const sub = (n) => String(n).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[+c]);
  const sup = (n) => String(n).replace(/\d/g, (c) => '⁰¹²³⁴⁵⁶⁷⁸⁹'[+c]);
  const sp = (s, k = 4) => { const out = []; for (let i = s.length; i > 0; i -= k) out.unshift(s.slice(Math.max(0, i - k), i)); return out.join(' '); };
  const rep = (s, b) => `(${b === 2 ? sp(s) : s})${sub(b)}`;
  const big = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  const table = (cls, head, rows) => h('div', { class: 'scroll' }, h('table', { class: 'tt ' + cls },
    h('tr', {}, head.map((x) => h('th', {}, x))), rows.map((r) => h('tr', { class: r.cls || '' }, r.cells.map((c) => (c && c.td ? c.td : h('td', {}, c)))))));
  const td = (text, cls) => ({ td: h('td', { class: cls }, text) });
  const baseSel = (v, opts = [2, 3, 8, 10, 16]) => { const sel = h('select', {}, opts.map((b) => h('option', { value: String(b) }, String(b)))); sel.value = String(v); return sel; };

  // ------------------------------------------------------------ base-converter
  function baseConverter(el, cfg) {
    const nIn = intInput(cfg.n ?? 12345), bIn = intInput(cfg.b ?? 8, 4);
    const sIn = textInput(cfg.s ?? '7016'), fIn = intInput(cfg.from ?? 8, 4);
    const out = h('div', {}), out2 = h('div', {});
    const load = (p) => {
      if (p.n != null) { nIn.value = String(p.n); bIn.value = String(p.b); }
      if (p.s != null) { sIn.value = String(p.s); fIn.value = String(p.from); }
      draw();
    };
    function draw() {
      try {
        const n = N.run('to_base', { n: nIn.value, b: bIn.value }) && Number(nIn.value), b = Number(bIn.value);
        const r = N.toBase(n, b);
        const rows = r.steps.map((st, k) => ({ cells: [k === 0 ? `q = ${big(n)}` : big(r.steps[k - 1].q), `= ${b} · ${big(st.q)} + ${st.r}`, td(`a${sub(k)} = ${N.DIG[st.r]}`, 'hl')] }));
        out.replaceChildren(
          r.steps.length ? table('nb', ['q', `q = b·(q div b) + q mod b`, 'raqam'], rows) : h('div', { class: 'qline' }, '0 ning yoyilmasi — 0.'),
          h('div', { class: 'hint' }, 'Qoldiqlar pastdan yuqoriga o‘qiladi: birinchi qoldiq — eng kichik raqam a₀. Jarayon bo‘linma 0 bo‘lganda to‘xtaydi.'),
          h('div', { class: 'verdict ok' }, `${big(n)} = ${rep(r.digits, b)}  —  ${r.digits.length} ta raqam, ${r.steps.length} ta bo‘lish`));
      } catch (e) { out.replaceChildren(err(e)); }
      try {
        const b = Number(fIn.value), s = N.clean(sIn.value).replace(/^0+(?=.)/, ''), v = N.fromBase(s, b), k = s.length;
        const terms = [...s].map((ch, i) => ({ d: N.DIG.indexOf(ch), e: k - 1 - i })).filter((t) => t.d !== 0);
        const expansion = terms.map((t) => (t.e === 0 ? `${t.d}` : `${t.d === 1 ? '' : t.d + '·'}${b}${t.e === 1 ? '' : sup(t.e)}`)).join(' + ') || '0';
        out2.replaceChildren(h('div', { class: 'qline big' }, `${rep(s, b)} = ${expansion}`),
          h('div', { class: 'verdict ok' }, `= ${big(v)}`),
          b === 16 ? h('div', { class: 'hint' }, 'O‘n oltilik raqamlar: A = 10, B = 11, C = 12, D = 13, E = 14, F = 15.') : '');
      } catch (e) { out2.replaceChildren(err(e)); }
    }
    live([nIn, bIn, sIn, fIn], draw);
    el.append(presetsBar(cfg.presets, load),
      h('div', { class: 'qline' }, h('b', {}, 'O‘nlikdan b asosga (1-algoritm): '), h('label', {}, 'n = ', nIn), ' ', h('label', {}, 'b = ', bIn)), out,
      h('div', { class: 'qline' }, h('b', {}, 'b asosdan o‘nlikka (yoyilma): '), h('label', {}, 'raqamlar ', sIn), ' ', h('label', {}, 'asos ', fIn)), out2);
    draw();
  }

  // ------------------------------------------------------------ bit-grouping
  function bitGrouping(el, cfg) {
    const sIn = textInput(cfg.s ?? '11111010111100', 16), bSel = baseSel(cfg.from ?? 2, [2, 8, 16]);
    const out = h('div', {});
    const load = (p) => { sIn.value = p.s; bSel.value = String(p.from ?? 2); draw(); };
    const blocks = (bitsStr, k, toDigit) => h('div', { class: 'blocks' }, N.groups(bitsStr, k).map((g) => h('span', { class: 'blk' }, h('span', { class: 'bits' }, g), h('span', { class: 'dig' }, toDigit(g)))));
    function draw() {
      try {
        const from = Number(bSel.value), v = N.fromBase(sIn.value, from), bits = N.toBase(v, 2).digits;
        const oct = N.toBase(v, 8).digits, hex = N.toBase(v, 16).digits;
        out.replaceChildren(
          h('div', { class: 'qline' }, `Ikkilik: ${rep(bits, 2)}  (${bits.length} bit, o‘nlikda ${big(v)})`),
          h('div', { class: 'qline' }, h('b', {}, 'Uchtalik bloklar → sakkizlik raqamlar (8 = 2³):')), blocks(bits, 3, (g) => String(parseInt(g, 2))),
          h('div', { class: 'verdict ok' }, `= ${rep(oct, 8)}`),
          h('div', { class: 'qline' }, h('b', {}, 'To‘rttalik bloklar → o‘n oltilik raqamlar (16 = 2⁴):')), blocks(bits, 4, (g) => N.DIG[parseInt(g, 2)]),
          h('div', { class: 'verdict ok' }, `= ${rep(hex, 16)}`),
          h('div', { class: 'hint' }, 'Bloklar o‘ngdan ajratiladi; eng chapdagi blok kerak bo‘lsa boshlang‘ich nollar bilan to‘ldiriladi. Teskari yo‘nalishda har bir raqam 3 (yoki 4) bitga almashtiriladi.'));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([sIn], draw); bSel.addEventListener('change', draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'son ', sIn), ' ', h('label', {}, 'asos ', bSel)), out);
    draw();
  }

  // ------------------------------------------------------------ binary-arith
  function binaryArith(el, cfg) {
    const xIn = textInput(cfg.x ?? '10011', 10), yIn = textInput(cfg.y ?? '1101', 10);
    let op = cfg.op || 'add';
    const out = h('div', {});
    const opBtns = { add: btn('qo‘shish (2-algoritm)', () => { op = 'add'; draw(); }), mul: btn('ko‘paytirish (3-algoritm)', () => { op = 'mul'; draw(); }) };
    const load = (p) => { xIn.value = p.x; yIn.value = p.y; if (p.op) op = p.op; draw(); };
    function draw() {
      Object.entries(opBtns).forEach(([k, b]) => b.classList.toggle('on', k === op));
      try {
        const x = N.clean(xIn.value), y = N.clean(yIn.value);
        if (op === 'add') {
          const r = N.binAdd(x, y), n = r.steps.length, w = n + 1;
          const carry = (r.steps[n - 1].c_out ? '1' : ' ') + r.steps.map((st) => (st.c_in ? '1' : ' ')).reverse().join('');
          const col = (s) => s.padStart(w, ' ').split('').join(' ');
          out.replaceChildren(
            h('pre', { class: 'bits col' }, h('span', { class: 'carry' }, col(carry) + '   ← elda'), '\n', col(x.padStart(n, '0')), '\n', col(y.padStart(n, '0')), '   +\n', '─'.repeat(2 * w), '\n', col(r.sum.padStart(w, ' '))),
            table('nb', ['j', 'aⱼ', 'bⱼ', 'c (elda)', 'aⱼ + bⱼ + c', 'sⱼ', 'yangi c = ⌊…/2⌋'],
              r.steps.map((st) => ({ cells: [st.j, st.a, st.b, st.c_in, st.a + st.b + st.c_in, td(st.s, 'hl'), st.c_out] }))),
            h('div', { class: 'verdict ok' }, `${rep(x, 2)} + ${rep(y, 2)} = ${rep(r.sum, 2)}   (${N.fromBase(x, 2)} + ${N.fromBase(y, 2)} = ${N.fromBase(r.sum, 2)})`),
            h('div', { class: 'hint' }, `Har bir o‘rinda 2 ta bit qo‘shish: n = ${n} bit uchun ko‘pi bilan ${2 * n} ta — O(n). Elda paydo bo‘lgan birlar: ${r.carries} ta.`));
        } else {
          const r = N.binMul(x, y);
          out.replaceChildren(
            table('nb', ['j', 'bⱼ', 'cⱼ = a·bⱼ·2ʲ', 'surish'], r.partials.map((c, j) => ({ cells: [j, y[y.length - 1 - j], td(c === '0' ? '0' : rep(c, 2), y[y.length - 1 - j] === '1' ? 'hl' : ''), y[y.length - 1 - j] === '1' ? `${j} o‘rin chapga` : '—'] }))),
            h('div', { class: 'verdict ok' }, `${rep(x, 2)} · ${rep(y, 2)} = ${rep(r.product, 2)}   (${N.fromBase(x, 2)} · ${N.fromBase(y, 2)} = ${N.fromBase(r.product, 2)})`),
            h('div', { class: 'hint' }, `Jami surishlar: ${r.shifts} (ko‘pi bilan 0 + 1 + … + (n − 1) = n(n − 1)/2 — O(n²)); keyin ${r.partials.length} ta qismiy ko‘paytma qo‘shiladi.`));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([xIn, yIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, opBtns.add, ' ', opBtns.mul),
      h('div', { class: 'qline' }, h('label', {}, 'a = (', xIn, ')₂'), ' ', h('label', {}, 'b = (', yIn, ')₂')), out);
    draw();
  }

  // ------------------------------------------------------------ modexp-lab
  function modexpLab(el, cfg) {
    const bIn = intInput(cfg.b ?? 3), nIn = intInput(cfg.n ?? 644), mIn = intInput(cfg.m ?? 645);
    const out = h('div', {});
    const load = (p) => { bIn.value = String(p.b); nIn.value = String(p.n); mIn.value = String(p.m); draw(); };
    function draw() {
      try {
        const b = Number(bIn.value), n = Number(nIn.value), m = Number(mIn.value);
        const r = N.modexp(bIn.value, nIn.value, mIn.value);
        if (n > 1e9) throw new N.NTError('daraja ≤ 10⁹');
        const rows = r.steps.map((st) => ({ cls: st.a ? 'on' : '', cells: [st.i, st.a, `${b}^${2 ** st.i} mod ${m} = ${st.power}`, st.a ? td(`x·power mod ${m} = ${st.x}`, 'hl') : `${st.x} (o‘zgarmaydi)`] }));
        out.replaceChildren(
          h('div', { class: 'qline' }, `${n} = ${rep(r.bits, 2)}: ${b}^${n} = ` + ([...r.bits].reverse().map((a, i) => (a === '1' ? `${b}^${2 ** i}` : null)).filter(Boolean).reverse().join(' · ') || '1')),
          table('nb', ['i', 'aᵢ', 'power = b^(2ⁱ) mod m', 'x'], rows),
          h('div', { class: 'verdict ok' }, `${b}^${n} mod ${m} = ${r.value}`),
          h('div', { class: 'hint' }, `Ko‘paytirishlar (har biridan keyin mod ${m}): ${r.mults} ta — ${r.bits.length} ta kvadratga ko‘tarish va ${[...r.bits].filter((a) => a === '1').length} ta x·power. Oddiy usulda ${Math.max(0, n - 1)} ta ko‘paytirish kerak bo‘lardi.`));
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([bIn, nIn, mIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'b = ', bIn), ' ', h('label', {}, 'n = ', nIn), ' ', h('label', {}, 'm = ', mIn)), out);
    draw();
  }

  // ------------------------------------------------------------ prime-sieve
  function primeSieve(el, cfg) {
    const nIn = intInput(cfg.n ?? 100, 5);
    const grid = h('div', { class: 'sv-grid' }), info = h('div', {}), out = h('div', {});
    let st = null;
    const load = (p) => { nIn.value = String(p.n); reset(); };
    function reset() {
      try {
        const n = Number(nIn.value); if (!(n >= 2 && n <= 200)) throw new N.NTError('n: 2 … 200');
        st = { n, full: N.sieve(n), done: 0 };
        draw();
      } catch (e) { st = null; grid.replaceChildren(); info.replaceChildren(err(e)); out.replaceChildren(); }
    }
    function draw() {
      if (!st) return;
      const mark = {};
      st.full.rounds.slice(0, st.done).forEach((r, k) => { mark[r.p] = 'pr r' + (k % 5); r.crossed.forEach((x) => { mark[x] = 'x r' + (k % 5); }); });
      const finished = st.done === st.full.rounds.length;
      grid.replaceChildren(...Array.from({ length: st.n }, (_, i) => i + 1).map((k) =>
        h('span', { class: 'sv ' + (k === 1 ? 'one' : mark[k] || (finished ? 'pr' : '')) }, String(k))));
      const r = st.full.rounds[st.done - 1], next = st.full.rounds[st.done];
      info.replaceChildren(h('div', { class: 'qline' }, st.done === 0
        ? 'Boshlash: 2 … n yozilgan. „Keyingi qadam” — eng kichik o‘chirilmagan son tub; uning p² dan boshlab karralilari o‘chiriladi.'
        : `${st.done}-qadam: p = ${r.p} tub; ${r.p}² = ${r.p * r.p} dan boshlab ${r.crossed.length} ta karrali o‘chirildi.`),
      finished ? h('div', { class: 'verdict ok' }, `${next ? '' : `Keyingi p uchun p² > ${st.n} — to‘xtaymiz. `}O‘chirilmagan sonlar — ${st.n} dan oshmaydigan barcha tub sonlar: π(${st.n}) = ${st.full.primes.length}.`) : '');
      out.replaceChildren(finished ? h('div', { class: 'qline mono' }, st.full.primes.join(', ')) : '');
    }
    nIn.addEventListener('change', reset);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'n = ', nIn), ' ',
      btn('keyingi qadam', () => { if (st && st.done < st.full.rounds.length) { st.done++; draw(); } }), ' ',
      btn('hammasi', () => { if (st) { st.done = st.full.rounds.length; draw(); } }), ' ', btn('qaytadan', reset)), info, grid, out);
    reset();
  }

  // ------------------------------------------------------------ factor-lab
  function factorLab(el, cfg) {
    const nIn = intInput(cfg.n ?? 7007, 9), mIn = intInput(cfg.m ?? '', 9);
    const out = h('div', {}), out2 = h('div', {});
    const load = (p) => { nIn.value = String(p.n); mIn.value = p.m == null ? '' : String(p.m); draw(); };
    const show = (fs) => fs.map(([p, e]) => (e > 1 ? `${p}${sup(e)}` : String(p))).join(' · ');
    function draw() {
      try {
        const n = Number(nIn.value), t = N.trial(nIn.value);
        const rows = t.tried.map((p) => ({ cls: n % p === 0 ? 'on' : '', cells: [p, n % p === 0 ? td(`${p} | ${n}: ${n} = ${p} · ${n / p}`, 'hl') : `${p} ∤ ${n} (qoldiq ${n % p})`] }));
        const f = N.factor(n);
        // the chain n = p · (n/p) = … of the lecture's procedure
        let m = n; const chain = [];
        for (const [p, e] of f.factors) for (let k = 0; k < e; k++) { if (m !== p) chain.push(`${m} = ${p} · ${m / p}`); m /= p; }
        out.replaceChildren(
          h('div', { class: 'qline' }, `√${n} ≈ ${Math.sqrt(n).toFixed(2)}: tub bo‘luvchini ${t.limit} gacha qidiramiz (2-teorema).`),
          rows.length ? table('nb', ['p', 'sinov'], rows) : h('div', { class: 'qline' }, '√n < 2 — sinash uchun tub son yo‘q.'),
          h('div', { class: 'verdict ' + (t.prime ? 'ok' : 'bad') }, t.prime ? `${n} — tub son: √${n} dan oshmaydigan hech bir tub songa bo‘linmaydi.` : `${n} — murakkab son: ${t.divisor} | ${n}.`),
          !t.prime ? h('div', { class: 'qline' }, chain.join(';  ')) : '',
          h('div', { class: 'verdict ok' }, `Kanonik yoyilma: ${n} = ${show(f.factors)}`));
      } catch (e) { out.replaceChildren(err(e)); }
      try {
        if (String(mIn.value).trim() === '') { out2.replaceChildren(h('div', { class: 'hint' }, 'Ikkinchi sonni kiritsangiz, EKUB va EKUK daraja ko‘rsatkichlari orqali hisoblanadi.')); return; }
        const a = Number(nIn.value), b = Number(mIn.value), fa = N.factor(a).factors, fb = N.factor(b).factors;
        const ps = [...new Set([...fa, ...fb].map((x) => x[0]))].sort((x, y) => x - y);
        const ea = (p) => (fa.find((x) => x[0] === p) || [p, 0])[1], eb = (p) => (fb.find((x) => x[0] === p) || [p, 0])[1];
        const g = N.gcd(a, b), l = N.lcm(a, b);
        out2.replaceChildren(table('nb', ['p', `${a} da`, `${b} da`, 'min (EKUB)', 'max (EKUK)'], ps.map((p) => ({ cells: [p, ea(p), eb(p), td(Math.min(ea(p), eb(p)), 'hl'), Math.max(ea(p), eb(p))] }))),
          h('div', { class: 'verdict ok' }, `gcd(${a}, ${b}) = ${ps.map((p) => `${p}${sup(Math.min(ea(p), eb(p)))}`).join('·')} = ${g};  lcm(${a}, ${b}) = ${ps.map((p) => `${p}${sup(Math.max(ea(p), eb(p)))}`).join('·')} = ${big(l)}`),
          h('div', { class: 'qline' }, `Tekshiruv (5-teorema): gcd · lcm = ${g} · ${big(l)} = ${big(g * l)} = ${a} · ${b}.`));
      } catch (e) { out2.replaceChildren(err(e)); }
    }
    live([nIn, mIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'n = ', nIn), ' ', h('label', {}, 'ikkinchi son (ixtiyoriy) ', mIn)), out, out2);
    draw();
  }

  // ------------------------------------------------------------ euclid-lab
  function euclidLab(el, cfg) {
    const aIn = intInput(cfg.a ?? 252), bIn = intInput(cfg.b ?? 198);
    let ext = !!cfg.extended;
    const out = h('div', {});
    const extBtn = btn('kengaytirilgan algoritm (s, t)', () => { ext = !ext; draw(); });
    const load = (p) => { aIn.value = String(p.a); bIn.value = String(p.b); if (p.extended != null) ext = !!p.extended; draw(); };
    function draw() {
      extBtn.classList.toggle('on', ext);
      try {
        const a = Number(aIn.value), b = Number(bIn.value), E = N.euclid(aIn.value, bIn.value);
        const parts = [table('nb', ['j', 'x', '=', 'y · q + r'], E.rows.map((r, j) => ({ cls: r.r === 0 ? 'last' : '', cells: [j, r.x, '=', td(`${r.y} · ${r.q} + ${r.r}`, r.r === 0 ? '' : 'hl')] }))),
          h('div', { class: 'verdict ok' }, `gcd(${a}, ${b}) = ${E.value} — oxirgi noldan farqli qoldiq; ${E.divisions} ta bo‘lish.`),
          h('div', { class: 'hint' }, 'Har qadamda gcd(x, y) = gcd(y, x mod y) (1-lemma). Lame teoremasi: bo‘lishlar soni O(log b), eng yomon hol — qo‘shni Fibonachchi sonlari.')];
        if (cfg.lame) {
          const lo = Math.min(Math.abs(a), Math.abs(b)), k = String(lo).length;
          if (lo > 0) parts.push(h('div', { class: 'verdict ok' }, `Lame teoremasi (13-mavzu): kichik son ${lo} — ${k} xonali, demak bo‘lishlar soni ≤ 5 · ${k} = ${5 * k}; aslida ${E.divisions} ta.`));
        }
        if (ext) {
          const Z = N.bezout(aIn.value, bIn.value);
          parts.push(table('nb', ['j', 'rⱼ', 'qⱼ₊₁', 'sⱼ', 'tⱼ'], Z.rows.map((r) => ({ cells: [r.j, r.r, r.q == null ? '' : r.q, neg(r.s), neg(r.t)] }))),
            h('div', { class: 'hint' }, 's₀ = 1, s₁ = 0, t₀ = 0, t₁ = 1;  sⱼ = sⱼ₋₂ − qⱼ₋₁·sⱼ₋₁,  tⱼ = tⱼ₋₂ − qⱼ₋₁·tⱼ₋₁.'),
            h('div', { class: 'verdict ok' }, `Bezu: ${Z.value} = ${par(Z.s)} · ${a} + ${par(Z.t)} · ${b}   (tekshiruv: ${Z.s * a} + ${Z.t * b} = ${Z.s * a + Z.t * b})`));
        }
        out.replaceChildren(...parts);
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([aIn, bIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'a = ', aIn), ' ', h('label', {}, 'b = ', bIn), ' ', extBtn), out);
    draw();
  }

  // ------------------------------------------------------------ prime-patterns
  function primePatterns(el, cfg) {
    let mode = cfg.mode || 'poly';
    const nIn = intInput(cfg.n ?? 45, 7);
    const out = h('div', {});
    const names = { poly: 'n² − n + 41', goldbach: 'Goldbax', twins: 'egizak tub sonlar', mersenne: 'Mersenn sonlari' };
    const lab = h('span', {});
    const modeBtns = Object.fromEntries(Object.keys(names).map((k) => [k, btn(names[k], () => { mode = k; nIn.value = String({ poly: 45, goldbach: 28, twins: 100, mersenne: 7 }[k]); draw(); })]));
    const load = (p) => { mode = p.mode || mode; nIn.value = String(p.n); draw(); };
    function draw() {
      Object.entries(modeBtns).forEach(([k, b]) => b.classList.toggle('on', k === mode));
      lab.textContent = { poly: 'n gacha: ', goldbach: 'juft n = ', twins: 'N gacha: ', mersenne: 'p gacha: ' }[mode];
      try {
        const n = Number(nIn.value); if (!Number.isInteger(n)) throw new N.NTError('butun son kiriting');
        if (mode === 'poly') {
          if (n < 1 || n > 80) throw new N.NTError('n: 1 … 80');
          const rows = []; let first = null;
          for (let k = 1; k <= n; k++) { const r = N.poly41(k); if (!r.prime && first == null) first = k; rows.push(h('span', { class: 'sv ' + (r.prime ? 'pr' : 'x bad') , title: r.prime ? 'tub' : N.factor(r.value).text }, `f(${k}) = ${r.value}`)); }
          out.replaceChildren(h('div', { class: 'sv-list' }, rows), first == null
            ? h('div', { class: 'verdict ok' }, `n = 1 … ${n} uchun f(n) ning hammasi tub. Lekin bu barcha n uchun isbot emas!`)
            : h('div', { class: 'verdict bad' }, `Birinchi murakkab qiymat: f(${first}) = ${N.poly41(first).value} = ${N.factor(N.poly41(first).value).text.replace(/\^(\d+)/g, (_, e) => sup(e))} — faraz noto‘g‘ri (bitta kontrmisol yetarli).`));
        } else if (mode === 'goldbach') {
          const r = N.goldbach(n);
          out.replaceChildren(h('div', { class: 'qline mono' }, r.pairs.map(([p, q]) => `${n} = ${p} + ${q}`).join(';   ')),
            h('div', { class: 'verdict ok' }, `${n} ni p ≤ q bo‘lgan ikki tub son yig‘indisi sifatida yozish usullari: ${r.count} ta.`),
            h('div', { class: 'hint' }, 'Goldbax farazi: har bir juft n > 2 — ikki tub son yig‘indisi. 4·10¹⁸ gacha tekshirilgan, lekin isboti yo‘q.'));
        } else if (mode === 'twins') {
          if (n < 3 || n > 10000) throw new N.NTError('N: 3 … 10000');
          const ps = N.sieve(n).primes, tw = []; for (let i = 0; i + 1 < ps.length; i++) if (ps[i + 1] - ps[i] === 2) tw.push(`(${ps[i]}, ${ps[i + 1]})`);
          out.replaceChildren(h('div', { class: 'qline mono' }, tw.join('  ')), h('div', { class: 'verdict ok' }, `${n} gacha egizak tub sonlar juftliklari: ${tw.length} ta.`),
            h('div', { class: 'hint' }, 'Egizak tub sonlar cheksiz ko‘pmi — ochiq muammo. Chjan (2013): orasi 7·10⁷ dan kichik juftliklar cheksiz ko‘p; hozir bu chegara 246.'));
        } else {
          if (n < 2 || n > 39) throw new N.NTError('p: 2 … 39');
          const rows = N.sieve(n).primes.map((p) => { const r = N.mersenne(p); return { cls: r.prime ? 'on' : '', cells: [p, big(r.value), r.prime ? td('tub', 'hl') : td(N.factor(r.value).text.replace(/\^(\d+)/g, (_, e) => sup(e)), 'bad')] }; });
          out.replaceChildren(table('nb', ['p (tub)', '2ᵖ − 1', 'tubmi?'], rows),
            h('div', { class: 'hint' }, 'Agar n tub bo‘lmasa, 2ⁿ − 1 ham tub emas; lekin p tub bo‘lsa ham 2ᵖ − 1 doim tub bo‘lavermaydi.'));
        }
      } catch (e) { out.replaceChildren(err(e)); }
    }
    live([nIn], draw);
    el.append(presetsBar(cfg.presets, load), h('div', {}, Object.values(modeBtns).flatMap((b) => [b, ' '])), h('div', { class: 'qline' }, h('label', {}, lab, nIn)), out);
    draw();
  }

  Object.assign(C.REGISTRY, { 'base-converter': baseConverter, 'bit-grouping': bitGrouping, 'binary-arith': binaryArith, 'modexp-lab': modexpLab, 'prime-sieve': primeSieve, 'factor-lab': factorLab, 'euclid-lab': euclidLab, 'prime-patterns': primePatterns });
})(typeof self !== 'undefined' ? self : this);
