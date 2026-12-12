/* Widgets for module 10 (algorithms and growth of functions). Algorithms come from lms/js/algos.js
 * (mirror of tools/lmslib/algos.py), growth from lms/js/growth.js (mirror of tools/lmslib/growth.py).
 *   algo-tracer        step-by-step trace of max / linear / binary search / bubble / insertion sort
 *   string-matcher     naive string matcher: every shift s, matched characters, valid shifts
 *   greedy-change      cashier's algorithm vs the fewest coins; amounts where greedy is not optimal
 *   lecture-scheduler  greedy talk scheduling by three criteria vs the true maximum
 *   growth-lab         functions on a log₂ scale, values and running times at a chosen n
 *   witness-tester     |f(x)| ≤ C|g(x)| for x > k (or ≥ for Ω): graph and a counterexample search
 */
(function (root) {
  'use strict';
  const A = root.Algos, G = root.Growth;
  const C = root.Components;
  const { h } = C;
  const SVG = 'http://www.w3.org/2000/svg';
  const s = (tag, attrs, ...kids) => { const e = document.createElementNS(SVG, tag); for (const [k, v] of Object.entries(attrs || {})) e.setAttribute(k, v); kids.forEach((k) => e.append(k)); return e; };
  const presetsBar = (list, apply) => h('div', { class: 'presets' }, (list || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => apply(p) }, p.label)));
  const textInput = (v, cls = 'formula') => h('input', { class: cls, value: v == null ? '' : String(v), spellcheck: 'false' });
  const numInput = (v, w = 5, step = 'any') => h('input', { type: 'number', class: 'short', step, value: String(v), style: `width:${w}em` });
  const btn = (label, onclick, cls = 'chip') => h('button', { type: 'button', class: cls, onclick }, label);
  const parseList = (str) => str.split(/[,;\s]+/).filter(Boolean).map((t) => { const v = Number(t.replace(',', '.')); if (!isFinite(v)) throw new A.AlgoError(`son emas: ${t}`); return v; });
  const err = (e) => h('div', { class: 'msg err' }, e.message || String(e));

  // ------------------------------------------------------------ algo-tracer
  const MODES = {
    max: '1-Algoritm: eng katta element', linear: '2-Algoritm: chiziqli qidiruv', binary: '3-Algoritm: binar qidiruv',
    bubble: '4-Algoritm: pufakchali saralash', insertion: '5-Algoritm: kiritish saralashi',
  };
  function cells(list, mark = {}) {
    return h('div', { class: 'arr' }, list.map((v, i) => h('div', { class: 'arr-c ' + (mark[i + 1] || '') }, h('span', { class: 'arr-i' }, String(i + 1)), h('span', { class: 'arr-v' }, String(v)))));
  }
  function traceSteps(mode, list, x) {
    // each step: {list, mark: {pos: class}, text}
    const out = [];
    if (mode === 'max') {
      let mx = list[0];
      out.push({ list, mark: { 1: 'cur' }, text: `max := a₁ = ${mx}` });
      for (let i = 2; i <= list.length; i++) {
        const up = mx < list[i - 1];
        out.push({ list, mark: { [i]: up ? 'hit' : 'cur' }, text: `i = ${i}: max < a${sub(i)} ⇔ ${mx} < ${list[i - 1]} — ${up ? `ha, max := ${list[i - 1]}` : 'yo‘q, max o‘zgarmaydi'}` });
        if (up) mx = list[i - 1];
      }
      const r = A.maxTrace(list);
      out.push({ list, mark: {}, text: `return max = ${r.result}; taqqoslashlar: ${r.comparisons}, yangilanishlar: ${r.updates}.`, done: true });
    } else if (mode === 'linear') {
      for (let i = 1; i <= list.length; i++) {
        const eq = x === list[i - 1];
        out.push({ list, mark: { [i]: eq ? 'hit' : 'cur' }, text: `i = ${i}: x = ${x}, a${sub(i)} = ${list[i - 1]} — ${eq ? 'teng, to‘xtaymiz' : 'teng emas, i := i + 1'}` });
        if (eq) break;
      }
      const r = A.linearSearch(x, list);
      out.push({ list, mark: r.location ? { [r.location]: 'hit' } : {}, text: `location = ${r.location}; taqqoslashlar: ${r.comparisons}.`, done: true });
    } else if (mode === 'binary') {
      const r = A.binarySearch(x, list);
      r.steps.forEach((st) => {
        const mark = {}; for (let p = st.i; p <= st.j; p++) mark[p] = 'rng'; mark[st.m] = 'cur';
        out.push({ list, mark, text: `i = ${st.i}, j = ${st.j}: m = ⌊(${st.i} + ${st.j})/2⌋ = ${st.m}, a${sub(st.m)} = ${st.am}; x ${st.right ? '>' : '≤'} a${sub(st.m)} ⇒ ${st.right ? `i := ${st.m + 1}` : `j := ${st.m}`}` });
      });
      const i = r.steps.length ? (r.steps[r.steps.length - 1].right ? r.steps[r.steps.length - 1].m + 1 : r.steps[r.steps.length - 1].i) : 1;
      out.push({ list, mark: { [i]: r.location ? 'hit' : 'cur' }, text: `i = j = ${i}: x ${r.location ? '=' : '≠'} a${sub(i)} ⇒ location = ${r.location}. m qiymatlari: ${r.mids.join(', ') || '—'}.`, done: true });
    } else if (mode === 'bubble') {
      const r = A.bubbleSort(list); let prev = list.slice();
      r.log.forEach((st) => {
        out.push({ list: st.list, mark: { [st.j]: st.swapped ? 'hit' : 'cur', [st.j + 1]: st.swapped ? 'hit' : 'cur' }, text: `${st.pass}-o‘tish, j = ${st.j}: ${prev[st.j - 1]} va ${prev[st.j]} — ${st.swapped ? 'o‘rin almashdi' : 'joyida qoladi'}` });
        prev = st.list;
      });
      out.push({ list: r.result, mark: {}, text: `Natija: ${r.result.join(', ')}. Taqqoslashlar: ${r.comparisons}, almashtirishlar: ${r.swaps} (o‘tishlar bo‘yicha ${r.swaps_per_pass.join(' + ')}); inversiyalar: ${A.inversions(list)}.`, done: true });
    } else if (mode === 'insertion') {
      const r = A.insertionSort(list);
      out.push({ list, mark: { 1: 'rng' }, text: 'Saralangan qism: birinchi element.' });
      r.steps.forEach((st, k) => {
        const j = k + 2, mark = {}; for (let p = 1; p <= j; p++) mark[p] = 'rng'; mark[r.places[k]] = 'hit';
        out.push({ list: st, mark, text: `j = ${j}: a${sub(j)} saralangan qismdagi ${r.places[k]}-o‘ringa qo‘yildi.` });
      });
      out.push({ list: r.result, mark: {}, text: `Natija: ${r.result.join(', ')}.`, done: true });
    }
    return out;
  }
  const SUBS = '₀₁₂₃₄₅₆₇₈₉';
  const sub = (n) => String(n).split('').map((d) => SUBS[+d] || d).join('');

  function algoTracer(el, cfg) {
    let mode = cfg.mode || 'max';
    const listIn = textInput((cfg.list || []).join(', ')), xIn = numInput(cfg.x == null ? 0 : cfg.x, 5);
    const xWrap = h('label', {}, ' x = ', xIn);
    const title = h('div', { class: 'qline' }), view = h('div', {}), log = h('ol', { class: 'tracelog' });
    let steps = [], at = 0;
    const load = (p) => { if (p.mode) mode = p.mode; listIn.value = (p.list || []).join(', '); if (p.x != null) xIn.value = String(p.x); reset(); };
    function reset() {
      title.textContent = MODES[mode] || mode;
      xWrap.style.display = mode === 'linear' || mode === 'binary' ? '' : 'none';
      try { steps = traceSteps(mode, parseList(listIn.value), Number(xIn.value)); at = 0; draw(); } catch (e) { steps = []; view.replaceChildren(err(e)); log.replaceChildren(); }
    }
    function draw() {
      const st = steps[at];
      view.replaceChildren(cells(st.list, st.mark), h('div', { class: 'qline' + (st.done ? ' verdict ok' : '') }, st.text));
      log.replaceChildren(...steps.slice(0, at + 1).map((x) => h('li', {}, x.text)));
    }
    const next = () => { if (at < steps.length - 1) { at++; draw(); } };
    const all = () => { if (steps.length) { at = steps.length - 1; draw(); } };
    listIn.addEventListener('change', reset); xIn.addEventListener('change', reset);
    el.append(presetsBar(cfg.presets, load), title, h('div', { class: 'qline' }, h('label', {}, 'Ro‘yxat: ', listIn), xWrap),
      h('div', {}, btn('keyingi qadam ▶', next), ' ', btn('oxirigacha ⏭', all), ' ', btn('qaytadan ↺', reset)), view,
      h('details', {}, h('summary', {}, 'Iz (trace)'), log));
    reset();
  }

  // ------------------------------------------------------------ string-matcher
  function stringMatcher(el, cfg) {
    const tIn = textInput(cfg.text || ''), pIn = textInput(cfg.pattern || '', 'short');
    const out = h('div', {});
    const load = (p) => { tIn.value = p.text; pIn.value = p.pattern; draw(); };
    function draw() {
      const t = tIn.value, p = pIn.value;
      let r; try { r = A.stringMatch(t, p); } catch (e) { out.replaceChildren(err(e)); return; }
      const rows = r.rows.map((row) => {
        const line = [...t].map((ch, i) => {
          let cls = 'sm-c';
          if (i >= row.s && i < row.s + p.length) {
            const j = i - row.s;
            cls += j < row.matched ? ' ok' : j === row.matched ? ' bad' : ' pend';
          }
          return h('span', { class: cls }, ch);
        });
        return h('div', { class: 'sm-row' }, h('span', { class: 'sm-s' }, `s = ${row.s}:`), ...line,
          h('span', { class: 'sm-note' + (row.ok ? ' ok' : '') }, row.ok ? '  ✓ to‘g‘ri siljish' : `  ${row.matched + 1}-belgida mos emas`));
      });
      out.replaceChildren(h('div', { class: 'sm' }, rows),
        h('div', { class: 'verdict ' + (r.shifts.length ? 'ok' : '') }, r.shifts.length ? `To‘g‘ri siljishlar: s = ${r.shifts.join(', ')}` : 'Andoza matnda uchramaydi.'),
        h('div', { class: 'hint' }, `Jami ${r.rows.length} ta siljish (s = 0 … n − m = ${t.length - p.length}), ${r.comparisons} ta belgi taqqoslandi.`));
    }
    tIn.addEventListener('input', draw); pIn.addEventListener('input', draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'Matn T: ', tIn), ' ', h('label', {}, 'andoza P: ', pIn)), out);
    draw();
  }

  // ------------------------------------------------------------ greedy-change
  function greedyChange(el, cfg) {
    const cIn = textInput((cfg.coins || [25, 10, 5, 1]).join(', '), 'short'), nIn = numInput(cfg.n || 67, 6, 1);
    const out = h('div', {}), fails = h('div', {});
    const load = (p) => { cIn.value = p.coins.join(', '); if (p.n != null) nIn.value = String(p.n); fails.replaceChildren(); draw(); };
    const fmt = (c, d) => c.map((ci, i) => (d[i] ? `${d[i]}×${ci}` : null)).filter(Boolean).join(' + ') || '—';
    function draw() {
      let coins, n; try { coins = parseList(cIn.value); n = parseInt(nIn.value, 10); if (!(n > 0) || n > 100000) throw new A.AlgoError('n — musbat butun son (≤ 100 000)'); } catch (e) { out.replaceChildren(err(e)); return; }
      let g, o; try { g = A.change(coins, n); o = A.optimalChange(coins, n); } catch (e) { out.replaceChildren(err(e)); return; }
      const steps = []; let rest = n;
      g.coins.forEach((ci, i) => { for (let k = 0; k < g.counts[i]; k++) { steps.push(`${rest} − ${ci} = ${rest - ci}`); rest -= ci; } });
      out.replaceChildren(
        h('div', { class: 'qline mono' }, steps.length ? steps.join(';  ') : '—'),
        h('div', { class: 'qline' }, h('b', {}, 'Kassir (ochko‘z): '), `${fmt(g.coins, g.counts)} — ${g.total} ta tanga` + (g.rest ? `, ${g.rest} sent berilmay qoldi` : '')),
        h('div', { class: 'qline' }, h('b', {}, 'Eng kam tanga: '), o.total === null ? 'bu summani berib bo‘lmaydi' : `${fmt(o.coins, o.counts)} — ${o.total} ta tanga`),
        h('div', { class: 'verdict ' + (!g.rest && g.total === o.total ? 'ok' : 'bad') }, !g.rest && g.total === o.total ? 'Ochko‘z tanlov bu summa uchun optimal.' : 'Ochko‘z tanlov bu summa uchun optimal EMAS — kontrmisol!'));
    }
    const scan = () => {
      try {
        const coins = parseList(cIn.value), f = A.greedyFails(coins, 200);
        fails.replaceChildren(h('div', { class: 'qline' }, f.length ? `1…200 oralig‘ida ochko‘z algoritm optimal bo‘lmagan summalar (${f.length} ta): ${f.slice(0, 30).join(', ')}${f.length > 30 ? ', …' : ''}` : '1…200 oralig‘ida ochko‘z algoritm har doim eng kam tanga beradi (bu isbot emas, faqat sinov).'));
      } catch (e) { fails.replaceChildren(err(e)); }
    };
    cIn.addEventListener('change', () => { fails.replaceChildren(); draw(); }); nIn.addEventListener('input', draw);
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'Nominallar: ', cIn), ' ', h('label', {}, 'n = ', nIn), ' sent'), out,
      h('div', {}, btn('ochko‘z yutqazadigan summalarni qidirish (1…200)', scan)), fails);
    draw();
  }

  // ------------------------------------------------------------ lecture-scheduler
  const RULE_NAMES = { earliest_start: 'eng erta boshlanuvchi', shortest: 'eng qisqa', earliest_end: 'eng erta tugaydigan' };
  const hhmm = (t) => `${Math.floor(t)}:${String(Math.round((t % 1) * 60)).padStart(2, '0')}`;
  function lectureScheduler(el, cfg) {
    let talks = cfg.talks || [], rule = cfg.rule || 'earliest_start';
    const fig = h('div', { class: 'diagram' }), out = h('div', {}), ruleBar = h('div', { class: 'presets' });
    const load = (p) => { talks = p.talks; if (p.rule) rule = p.rule; draw(); };
    function draw() {
      ruleBar.replaceChildren(...A.RULES.map((r) => h('button', { type: 'button', class: 'chip' + (r === rule ? ' on' : ''), onclick: () => { rule = r; draw(); } }, RULE_NAMES[r])));
      let chosen, best; try { chosen = A.schedule(talks, rule); best = A.maxCompatible(talks); } catch (e) { out.replaceChildren(err(e)); return; }
      const t0 = Math.floor(Math.min(...talks.map((t) => +t.s))), t1 = Math.ceil(Math.max(...talks.map((t) => +t.e)));
      const W = 560, L = 70, rowH = 30, H = 34 + talks.length * rowH, X = (t) => L + (t - t0) / (t1 - t0 || 1) * (W - L - 16);
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'sched' });
      for (let t = t0; t <= t1; t++) { svg.append(s('line', { x1: X(t), y1: 18, x2: X(t), y2: H - 4, class: 'sched-g' })); svg.append(s('text', { x: X(t), y: 13, 'text-anchor': 'middle', class: 'sched-t' }, `${t}:00`)); }
      talks.forEach((t, i) => {
        const on = chosen.includes(String(t.name)), y = 24 + i * rowH;
        svg.append(s('text', { x: 4, y: y + 15, class: 'sched-t' }, `${t.name}-ma’ruza`));
        svg.append(s('rect', { x: X(+t.s), y, width: Math.max(2, X(+t.e) - X(+t.s)), height: 20, rx: 4, class: 'sched-b' + (on ? ' on' : '') }));
        svg.append(s('text', { x: (X(+t.s) + X(+t.e)) / 2, y: y + 14, 'text-anchor': 'middle', class: 'sched-l' }, `${hhmm(+t.s)}–${hhmm(+t.e)}`));
      });
      fig.replaceChildren(svg);
      out.replaceChildren(h('div', { class: 'qline' }, `Mezon „${RULE_NAMES[rule]}”: tanlangan ma’ruzalar — ${chosen.join(', ')} (${chosen.length} ta). Eng ko‘pi: ${best} ta.`),
        h('div', { class: 'verdict ' + (chosen.length === best ? 'ok' : 'bad') }, chosen.length === best ? 'Bu jadval uchun mezon optimal natija berdi.' : 'Bu mezon optimal emas — bu jadval kontrmisol.'));
    }
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'hint' }, 'Ochko‘z mezonni tanlang: har qadamda tanlanganlar bilan ustma-ust tushmaydigan, mezon bo‘yicha eng yaxshi ma’ruza qo‘shiladi.'), ruleBar, fig, out);
    draw();
  }

  // ------------------------------------------------------------ growth-lab
  const COLORS = ['#2563eb', '#dc2626', '#059669', '#d97706', '#7c3aed', '#db2777', '#0891b2', '#4b5563'];
  function fmtBig(L) {      // [s, a] (natural log) → readable
    if (L[0] === 0) return '0';
    const log10 = L[1] / Math.LN10;
    if (log10 < 6) { const v = L[0] * Math.exp(L[1]); return Math.abs(v - Math.round(v)) < 1e-6 ? Math.round(v).toLocaleString('uz') : v.toPrecision(4); }
    if (log10 < 1e6) { const e = Math.floor(log10), m = Math.pow(10, log10 - e); return `${L[0] < 0 ? '−' : ''}${m.toFixed(2)}·10^${e}`; }
    return `≈ 10^(${(log10).toExponential(2)})`;
  }
  function fmtTime(L) {
    if (L[0] === 0) return '0 s';
    const lg = L[1] / Math.LN10;
    if (lg < -6) return `${+(Math.exp(L[1]) * 1e9).toPrecision(3)} ns`;
    if (lg < -3) return `${+(Math.exp(L[1]) * 1e6).toPrecision(3)} µs`;
    if (lg < 0) return `${+(Math.exp(L[1]) * 1e3).toPrecision(3)} ms`;
    const sec = Math.exp(L[1]);
    if (lg < Math.log10(3600)) return `${sec.toPrecision(3)} s`;
    if (lg < Math.log10(86400 * 365)) return `${(sec / 3600).toPrecision(3)} soat`;
    const years = L[1] / Math.LN10 - Math.log10(86400 * 365);
    return years > 10.14 ? `${fmtBig([1, years * Math.LN10])} yil (koinot yoshidan ko‘p)` : `${fmtBig([1, years * Math.LN10])} yil`;
  }
  function growthLab(el, cfg) {
    let fs = (cfg.functions || []).map((f) => (typeof f === 'string' ? f : f.f));
    const maxIn = numInput(cfg.n_max || 32, 5, 1), nIn = textInput(String(cfg.n || 1000), 'short'), rateIn = textInput(String(cfg.ops_per_second || '1e9'), 'short');
    const fsIn = textInput(fs.join(' ; '));
    const fig = h('div', { class: 'diagram' }), table = h('div', {});
    const load = (p) => { if (p.functions) { fs = p.functions.map((f) => (typeof f === 'string' ? f : f.f)); fsIn.value = fs.join(' ; '); } if (p.n_max) maxIn.value = String(p.n_max); if (p.n) nIn.value = String(p.n); draw(); };
    function draw() {
      fs = fsIn.value.split(';').map((x) => x.trim()).filter(Boolean);
      const nMax = Math.max(2, Math.min(1e6, Number(maxIn.value) || 32));
      const W = 560, H = 300, L = 46, B = 26, T = 10, R = 120;
      const pts = []; const N = 120;
      for (let k = 0; k <= N; k++) pts.push(1 + (nMax - 1) * k / N);
      const series = fs.map((f) => { try { G.parse(f); return pts.map((x) => { try { const v = G.lval(f, x); return v[0] > 0 ? v[1] / Math.LN2 : null; } catch (e) { return null; } }); } catch (e) { return e; } });
      const all = series.filter(Array.isArray).flat().filter((v) => v !== null);
      const yMax = Math.min(Math.max(4, ...all), 64), yMin = Math.max(-2, Math.min(0, ...all));
      const X = (x) => L + (x - 1) / (nMax - 1) * (W - L - R), Y = (y) => T + (yMax - Math.min(y, yMax)) / (yMax - yMin) * (H - T - B);
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'gplot' });
      for (let y = Math.ceil(yMin); y <= yMax; y += Math.max(1, Math.round((yMax - yMin) / 8))) { svg.append(s('line', { x1: L, y1: Y(y), x2: W - R, y2: Y(y), class: 'gp-grid' })); svg.append(s('text', { x: L - 4, y: Y(y) + 4, 'text-anchor': 'end', class: 'gp-t' }, y <= 20 ? String(Math.pow(2, y)) : `2^${y}`)); }
      [1, Math.round(nMax / 4), Math.round(nMax / 2), Math.round(3 * nMax / 4), nMax].forEach((x) => svg.append(s('text', { x: X(x), y: H - 8, 'text-anchor': 'middle', class: 'gp-t' }, String(x))));
      svg.append(s('text', { x: W - R + 4, y: H - 8, class: 'gp-t' }, 'n'));
      series.forEach((ser, i) => {
        if (!Array.isArray(ser)) return;
        let d = ''; ser.forEach((v, k) => { if (v === null) return; d += (d ? 'L' : 'M') + X(pts[k]).toFixed(1) + ',' + Y(v).toFixed(1); });
        svg.append(s('path', { d, class: 'gp-line', stroke: COLORS[i % COLORS.length] }));
        const last = ser.map((v, k) => [v, k]).filter(([v]) => v !== null && v <= yMax).pop();
        if (last) svg.append(s('text', { x: X(pts[last[1]]) + 4, y: Y(last[0]) + 4, class: 'gp-lab', fill: COLORS[i % COLORS.length] }, fs[i]));
      });
      fig.replaceChildren(svg, h('div', { class: 'hint' }, 'Vertikal o‘q logarifmik masshtabda: har bir chiziq qiymatni 2 marta oshiradi (2^64 dan yuqorisi kesilgan).'));
      let n, rate; try { n = Number(nIn.value.replace(',', '.')); rate = Number(rateIn.value); if (!(n >= 1) || !(rate > 0)) throw new Error('n ≥ 1 va tezlik > 0 bo‘lsin'); } catch (e) { table.replaceChildren(err(e)); return; }
      const rows = fs.map((f, i) => {
        if (!Array.isArray(series[i])) return h('tr', {}, h('td', {}, f), h('td', { colspan: 2, class: 'bad' }, series[i].message));
        try { const v = G.lval(f, n); return h('tr', {}, h('td', { style: `color:${COLORS[i % COLORS.length]}` }, f), h('td', {}, fmtBig(v)), h('td', {}, v[0] > 0 ? fmtTime([1, v[1] - Math.log(rate)]) : '—')); } catch (e) { return h('tr', {}, h('td', {}, f), h('td', { colspan: 2 }, e.message)); }
      });
      table.replaceChildren(h('table', { class: 'seqtab' }, h('tr', {}, h('th', {}, 'f(n)'), h('th', {}, `f(${nIn.value})`), h('th', {}, 'vaqt')), ...rows));
    }
    [maxIn, nIn, rateIn, fsIn].forEach((x) => x.addEventListener('change', draw));
    el.append(presetsBar(cfg.presets, load), h('div', { class: 'qline' }, h('label', {}, 'Funksiyalar (; bilan): ', fsIn)),
      h('div', { class: 'qline' }, h('label', {}, 'grafik: 1 ≤ n ≤ ', maxIn), '  ', h('label', {}, 'jadval: n = ', nIn), '  ', h('label', {}, 'amal/soniya: ', rateIn)), fig, table);
    draw();
  }

  // ------------------------------------------------------------ witness-tester
  function witnessTester(el, cfg) {
    const fIn = textInput(cfg.f || ''), gIn = textInput(cfg.g || ''), cIn = textInput(String(cfg.C ?? 1), 'short'), kIn = textInput(String(cfg.k ?? 1), 'short');
    let rel = cfg.rel || 'O';
    const relBar = h('div', { class: 'presets' }), fig = h('div', { class: 'diagram' }), out = h('div', {});
    const load = (p) => { fIn.value = p.f; gIn.value = p.g; cIn.value = String(p.C); kIn.value = String(p.k); if (p.rel) rel = p.rel; draw(); };
    const num = (t) => { const v = Number(String(t).replace(',', '.').replace(/^(\d+)\/(\d+)$/, (m, a, b) => String(a / b))); if (!isFinite(v)) throw new Error(`son emas: ${t}`); return v; };
    function draw() {
      relBar.replaceChildren(...[['O', 'katta-O:  |f| ≤ C|g|'], ['Omega', 'katta-Ω:  |f| ≥ C|g|']].map(([r, t]) => h('button', { type: 'button', class: 'chip' + (r === rel ? ' on' : ''), onclick: () => { rel = r; draw(); } }, t)));
      let Cv, k, f, g;
      try {
        const cs = String(cIn.value).trim(); Cv = /^\d+\/\d+$/.test(cs) ? cs.split('/').reduce((a, b) => a / b) : num(cs); k = num(kIn.value);
        f = G.parse(fIn.value); g = G.parse(gIn.value);
      } catch (e) { out.replaceChildren(err(e)); fig.replaceChildren(); return; }
      const X1 = Math.max(4, k * 3 + 4), W = 560, H = 260, L = 50, B = 26, T = 10, R = 20, N = 160;
      const xs = []; for (let i = 0; i <= N; i++) xs.push(X1 * i / N);
      const fv = xs.map((x) => { try { return Math.abs(G.value(f, x)); } catch (e) { return null; } });
      const gv = xs.map((x) => { try { return Cv * Math.abs(G.value(g, x)); } catch (e) { return null; } });
      const vals = fv.concat(gv).filter((v) => v !== null && isFinite(v));
      const yMax = Math.max(1, ...vals.slice().sort((a, b) => a - b).slice(0, Math.ceil(vals.length * 0.9)));
      const Xs = (x) => L + x / X1 * (W - L - R), Ys = (y) => T + (1 - Math.min(y, yMax * 1.05) / (yMax * 1.05)) * (H - T - B);
      const svg = s('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'gplot' });
      svg.append(s('rect', { x: Xs(Math.max(0, k)), y: T, width: W - R - Xs(Math.max(0, k)), height: H - T - B, class: 'wt-zone' }));
      svg.append(s('line', { x1: L, y1: H - B, x2: W - R, y2: H - B, class: 'gp-axis' }), s('line', { x1: L, y1: T, x2: L, y2: H - B, class: 'gp-axis' }));
      svg.append(s('line', { x1: Xs(k), y1: T, x2: Xs(k), y2: H - B, class: 'wt-k' }), s('text', { x: Xs(k), y: H - 8, 'text-anchor': 'middle', class: 'gp-t' }, `k = ${k}`));
      svg.append(s('text', { x: W - R, y: H - 8, 'text-anchor': 'end', class: 'gp-t' }, `x = ${X1}`));
      const path = (arr, cls) => { let d = '', pen = false; arr.forEach((v, i) => { if (v === null || !isFinite(v) || v > yMax * 1.05) { pen = false; return; } d += (pen ? 'L' : 'M'); pen = true; d += '' + Xs(xs[i]).toFixed(1) + ',' + Ys(v).toFixed(1); }); svg.append(s('path', { d, class: cls })); };
      path(gv, 'gp-line wt-g'); path(fv, 'gp-line wt-f');
      svg.append(s('text', { x: L + 6, y: T + 14, class: 'gp-lab wt-ft' }, '|f(x)|'), s('text', { x: L + 6, y: T + 30, class: 'gp-lab wt-gt' }, `${Cv}·|g(x)|`));
      fig.replaceChildren(svg);
      const r = G.witnessHolds(f, g, Cv, k, rel);
      const relTxt = rel === 'O' ? '≤' : '≥';
      let extra = '';
      if (!r.holds && r.x !== null) { try { extra = ` Masalan, x = ${+r.x.toPrecision(6)} da |f(x)| = ${fmtBig(G.lval(f, r.x))}, C|g(x)| = ${fmtBig([1, Math.log(Cv) + G.lval(g, r.x)[1]])}.`; } catch (e) { /* ignore */ } }
      out.replaceChildren(h('div', { class: 'verdict ' + (r.holds ? 'ok' : 'bad') }, r.holds
        ? `x > ${k} uchun sinalgan barcha nuqtalarda (10^200 gacha) |f(x)| ${relTxt} ${Cv}·|g(x)| bajarildi — C = ${Cv}, k = ${k} guvoh bo‘la oladi.`
        : r.reason || `C = ${Cv}, k = ${k} guvoh emas: tengsizlik buziladigan x topildi.${extra}`),
        h('div', { class: 'hint' }, 'Sinov — isbot emas: guvohlarni ta’rif bo‘yicha tengsizlik bilan asoslang.'));
    }
    [fIn, gIn, cIn, kIn].forEach((x) => x.addEventListener('change', draw));
    el.append(presetsBar(cfg.presets, load), relBar, h('div', { class: 'qline' }, h('label', {}, 'f(x) = ', fIn), ' ', h('label', {}, 'g(x) = ', gIn)),
      h('div', { class: 'qline' }, h('label', {}, 'C = ', cIn), ' ', h('label', {}, 'k = ', kIn)), fig, out);
    draw();
  }

  Object.assign(C.REGISTRY, { 'algo-tracer': algoTracer, 'string-matcher': stringMatcher, 'greedy-change': greedyChange, 'lecture-scheduler': lectureScheduler, 'growth-lab': growthLab, 'witness-tester': witnessTester });
})(typeof self !== 'undefined' ? self : this);
