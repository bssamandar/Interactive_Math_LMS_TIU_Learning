/* Interactive components (vidjetlar). Each takes (el, config, ctx) and renders into el.
 * All mathematics goes through Logic (lms/js/logic.js) — the same grammar the
 * validator uses — so what the student sees is what was verified.
 */
(function (root) {
  'use strict';
  const L = root.Logic;
  const h = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs || {})) {
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else if (v !== null && v !== undefined && v !== false) e.setAttribute(k, v);
    }
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return e;
  };
  const tvCell = (b, bits) => h('td', { class: b ? 'tv-t' : 'tv-f' }, bits ? (b ? '1' : '0') : (b ? 'T' : 'F'));
  const OPS_KEYS = ['¬', '∧', '∨', '⊕', '→', '↔', '(', ')'];
  const PRED_KEYS = ['∀', '∃', '∃!', '¬', '∧', '∨', '→', '↔', '(', ')', ',', '=', '≠', '<', '>', '≤', '≥', '²'];

  // phone keyboards capitalise, correct and complete words: all three break formulas
  const NO_FIX = { spellcheck: 'false', autocomplete: 'off', autocapitalize: 'none', autocorrect: 'off' };
  function formulaInput(value, onInput, dialect = 'logic') {
    const inp = h('input', Object.assign({ class: 'formula', value }, NO_FIX));
    inp.addEventListener('input', () => onInput(inp.value));
    const keys = dialect === 'predicate'
      ? PRED_KEYS.map((k) => h('button', { type: 'button', class: 'key', onclick: () => { insertAt(inp, k); onInput(inp.value); } }, k))
      : dialect === 'logic'
      ? OPS_KEYS.map((k) => h('button', { type: 'button', class: 'key', onclick: () => { insertAt(inp, k); onInput(inp.value); } }, k))
      : ["'", '+', '·', '⊕', '|', '↓', '(', ')', '0', '1'].map((k) => h('button', { type: 'button', class: 'key', onclick: () => { insertAt(inp, k); onInput(inp.value); } }, k));
    return { el: h('div', { class: 'formula-box' }, inp, h('div', { class: 'keys' }, keys)), input: inp };
  }
  function insertAt(inp, s) {
    const a = inp.selectionStart ?? inp.value.length, b = inp.selectionEnd ?? a;
    inp.value = inp.value.slice(0, a) + s + inp.value.slice(b);
    inp.focus(); inp.selectionStart = inp.selectionEnd = a + s.length;
  }

  // ------------------------------------------------------------ truth-table-lab
  function truthTableLab(el, cfg) {
    const dialect = cfg.dialect || 'logic';
    const out = h('div', { class: 'tt-out' });
    const msg = h('div', { class: 'msg' });
    const fi = formulaInput(cfg.initial || '', render, dialect);
    const presets = h('div', { class: 'presets' }, (cfg.presets || []).map((p) =>
      h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; render(p); } }, p)));
    el.append(presets, fi.el, msg, out);
    function render(text) {
      out.innerHTML = ''; msg.textContent = '';
      if (!text.trim()) return;
      let tt;
      try { tt = L.truthTable(text, null, dialect, 'textbook'); }
      catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      const bits = dialect === 'boolean';
      const head = h('tr', {}, tt.variables.map((v) => h('th', { class: 'var' }, v)), tt.columns.map((c, i) =>
        h('th', { class: i === tt.columns.length - 1 ? 'final' : '' }, c)));
      const rows = tt.rows.map((r) => h('tr', {}, tt.variables.map((v) => tvCell(r.env[v], bits)), r.columns.map((c) => tvCell(c, bits))));
      const nTrue = tt.rows.filter((r) => r.value).length;
      out.append(h('table', { class: 'tt' }, h('thead', {}, head), h('tbody', {}, rows)));
      const kind = nTrue === tt.rows.length ? 'tavtologiya (har doim rost)' : nTrue === 0 ? 'ziddiyat (har doim yolg‘on)'
        : cfg.kind_terms ? 'kontingensiya (ba’zan rost, ba’zan yolg‘on)' : 'bajariluvchan';
      msg.className = 'msg';
      msg.textContent = bits
        ? `${tt.variables.length} ta o‘zgaruvchi → ${tt.rows.length} satr. Funksiya 1 ga teng satrlar: ${nTrue}. To‘liq qavslar: ${L.toStr(text, true, dialect)}`
        : `${tt.variables.length} ta o‘zgaruvchi → ${tt.rows.length} satr. Rost satrlar: ${nTrue}. Ifoda: ${kind}. To‘liq qavslar: ${L.toStr(text, true, dialect)}`;
    }
    render(fi.input.value);
  }

  // ------------------------------------------------------------ implication-contract
  function implicationContract(el, cfg) {
    const state = { p: true, q: true };
    const view = h('div', { class: 'contract' });
    el.append(h('p', { class: 'promise' }, '„' + cfg.promise + '”'), view);
    if (cfg.alt_promise) el.append(h('p', { class: 'hint' }, 'Xuddi shu mantiq: „' + cfg.alt_promise + '”'));
    function draw() {
      view.innerHTML = '';
      const tog = (k, label) => h('label', { class: 'toggle' }, h('input', { type: 'checkbox', checked: state[k] ? 'checked' : null,
        onchange: (e) => { state[k] = e.target.checked; draw(); } }), ` ${k}: ${label} = ${state[k] ? 'T' : 'F'}`);
      const v = L.evaluate('p → q', state);
      const broken = !v;
      view.append(tog('p', cfg.p_label), tog('q', cfg.q_label),
        h('div', { class: 'verdict ' + (broken ? 'bad' : 'good') }, broken ? 'Va‘da BUZILDI ⇒ p → q = F' : 'Va‘da buzilmadi ⇒ p → q = T'),
        h('table', { class: 'tt small' }, h('tr', {}, h('th', {}, 'p'), h('th', {}, 'q'), h('th', {}, 'p → q')),
          [[true, true], [true, false], [false, true], [false, false]].map(([a, b]) =>
            h('tr', { class: a === state.p && b === state.q ? 'cur' : '' }, tvCell(a), tvCell(b), tvCell(L.evaluate('p → q', { p: a, q: b }))))));
    }
    draw();
  }

  // ------------------------------------------------------------ formula-compare
  function formulaCompare(el, cfg) {
    const d = cfg.dialect || 'logic', bits = d === 'boolean';
    const all = [{ label: 'asl', formula: cfg.base }, ...cfg.formulas];
    const vars = [...new Set(all.flatMap((f) => L.variables(f.formula, d)))].sort();
    const cols = all.map((f) => L.column(f.formula, vars, d));
    const base = cols[0];
    const same = cols.map((c) => c.every((x, i) => x === base[i]));
    const head = h('tr', {}, vars.map((v) => h('th', {}, v)), all.map((f, i) => h('th', { class: same[i] ? 'eq' : 'neq' }, `${f.formula}`, h('br'), h('small', {}, f.label))));
    const rows = [];
    let i = 0;
    for (const env of L.assignments(vars)) {
      rows.push(h('tr', {}, vars.map((v) => tvCell(env[v], bits)), cols.map((c) => tvCell(c[i], bits))));
      i++;
    }
    el.append(h('table', { class: 'tt' }, h('thead', {}, head), h('tbody', {}, rows)),
      h('p', { class: 'hint' }, 'Yashil sarlavha — asl formula bilan barcha satrlarda bir xil (ekvivalent); qizil — kamida bitta satrda farq qiladi.'));
  }

  // ------------------------------------------------------------ precedence-tree
  function precedenceTree(el, cfg) {
    const out = h('div', { class: 'tree-out' });
    const msg = h('div', { class: 'msg' });
    const fi = formulaInput(cfg.initial || '', render);
    el.append(h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; render(p); } }, p))), fi.el, msg, out);
    function render(text) {
      out.innerHTML = ''; msg.textContent = '';
      let n;
      try { n = L.parse(text); } catch (e) { msg.className = 'msg err'; msg.textContent = e.message; return; }
      msg.className = 'msg';
      msg.textContent = 'To‘liq qavslar bilan: ' + L.toStr(n, true);
      out.append(drawTree(n));
    }
    function drawTree(n) {
      if (n.op === 'var' || n.op === 'const') return h('div', { class: 'node leaf' }, n.op === 'var' ? n.name : (n.value ? 'T' : 'F'));
      return h('div', { class: 'node' }, h('div', { class: 'op' }, L.SYM[n.op]), h('div', { class: 'kids' }, n.args.map(drawTree)));
    }
    render(fi.input.value);
  }

  // ------------------------------------------------------------ bit-calculator
  function bitCalculator(el, cfg) {
    const st = { x: cfg.x, y: cfg.y };
    const view = h('div', { class: 'bits' });
    el.append(view);
    function row(label, s, key) {
      return h('div', { class: 'bitrow' }, h('span', { class: 'lab' }, label), [...s].map((ch, i) => ch === ' ' ? h('span', { class: 'gap' }) :
        h('button', { type: 'button', class: 'bit b' + ch, onclick: key ? () => { st[key] = st[key].slice(0, i) + (ch === '1' ? '0' : '1') + st[key].slice(i + 1); draw(); } : null }, ch)));
    }
    function draw() {
      view.innerHTML = '';
      view.append(row('x', st.x, 'x'), row('y', st.y, 'y'));
      for (const op of ['OR', 'AND', 'XOR']) view.append(row(op, L.bitwise(st.x, st.y, op)));
      view.append(h('p', { class: 'hint' }, 'Bitni bosib o‘zgartiring. Dasturlashda: x | y, x & y, x ^ y.'));
    }
    draw();
  }

  // ------------------------------------------------------------ spec-checker
  function specChecker(el, cfg) {
    const ta = h('textarea', { rows: 4, class: 'formula', spellcheck: 'false' });
    const out = h('div', {});
    const presets = h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { ta.value = p.formulas.join('\n'); run(); } }, p.label)));
    ta.addEventListener('input', run);
    el.append(presets, h('p', { class: 'hint' }, 'Har bir qatorga bitta spetsifikatsiya (masalan: p ∨ q).'), ta, out);
    if (cfg.presets && cfg.presets[0]) { ta.value = cfg.presets[0].formulas.join('\n'); }
    function run() {
      out.innerHTML = '';
      const fs = ta.value.split('\n').map((s) => s.trim()).filter(Boolean);
      if (!fs.length) return;
      let sols;
      try { sols = L.satisfyingAssignments(fs); } catch (e) { out.append(h('div', { class: 'msg err' }, e.message)); return; }
      const vars = [...new Set(fs.flatMap((f) => L.variables(f)))].sort();
      out.append(h('div', { class: 'verdict ' + (sols.length ? 'good' : 'bad') }, sols.length ? `Ziddiyatsiz: ${sols.length} ta mos qiymatlar to‘plami` : 'Ziddiyatli: barcha spetsifikatsiyalarni rost qiladigan qiymatlar yo‘q'));
      const rows = [];
      for (const env of L.assignments(vars)) {
        const vals = fs.map((f) => L.evaluate(f, env));
        rows.push(h('tr', { class: vals.every(Boolean) ? 'cur' : '' }, vars.map((v) => tvCell(env[v])), vals.map((v) => tvCell(v))));
      }
      out.append(h('table', { class: 'tt' }, h('tr', {}, vars.map((v) => h('th', {}, v)), fs.map((f) => h('th', {}, f))), rows));
    }
    run();
  }

  // ------------------------------------------------------------ boolean-search-venn
  function booleanSearchVenn(el, cfg) {
    const ops = { 'A AND B': (a, b) => a && b, 'A OR B': (a, b) => a || b, 'A NOT B': (a, b) => a && !b, 'B NOT A': (a, b) => b && !a };
    let cur = 'A AND B';
    const svgNS = 'http://www.w3.org/2000/svg';
    const wrap = h('div', { class: 'venn' });
    el.append(h('div', { class: 'presets' }, Object.keys(ops).map((k) => h('button', { type: 'button', class: 'chip', onclick: () => { cur = k; draw(); } }, k))), wrap);
    function draw() {
      wrap.innerHTML = '';
      const svg = document.createElementNS(svgNS, 'svg');
      svg.setAttribute('viewBox', '0 0 300 170');
      const regions = [['10', 90, 'A'], ['01', 210, 'B']];
      // shade by sampling a grid (simple and exact enough for teaching)
      for (let x = 0; x < 300; x += 4) for (let y = 0; y < 170; y += 4) {
        const inA = (x - 115) ** 2 + (y - 85) ** 2 < 70 ** 2, inB = (x - 185) ** 2 + (y - 85) ** 2 < 70 ** 2;
        if (ops[cur](inA, inB)) { const r = document.createElementNS(svgNS, 'rect'); Object.entries({ x, y, width: 4, height: 4, fill: '#34b1c9', opacity: 0.55 }).forEach(([k, v]) => r.setAttribute(k, v)); svg.append(r); }
      }
      for (const [cx, lab, name] of [[115, cfg.a, 'A'], [185, cfg.b, 'B']]) {
        const c = document.createElementNS(svgNS, 'circle'); Object.entries({ cx, cy: 85, r: 70, fill: 'none', stroke: '#12304e', 'stroke-width': 2 }).forEach(([k, v]) => c.setAttribute(k, v)); svg.append(c);
        const t = document.createElementNS(svgNS, 'text'); Object.entries({ x: name === 'A' ? 60 : 200, y: 20, 'font-size': 12 }).forEach(([k, v]) => t.setAttribute(k, v)); t.textContent = `${name} = ${lab}`; svg.append(t);
      }
      wrap.append(svg, h('p', { class: 'hint' }, `So‘rov: ${cur.replace('A', cfg.a).replace('B', cfg.b)} — bo‘yalgan soha natijaga kiradi.`));
      void regions;
    }
    draw();
  }

  // ------------------------------------------------------------ puzzle-lab
  function puzzleLab(el, cfg) {
    for (const pz of cfg.puzzles) {
      const box = h('div', { class: 'puzzle' }, h('h4', {}, pz.title));
      if (pz.kind === 'knights') {
        const vars = Object.values(pz.people).sort();
        const rows = [];
        for (const env of L.assignments(vars)) {
          const ok = Object.entries(pz.statements).map(([sp, st]) => env[pz.people[sp]] === L.evaluate(st, env));
          rows.push(h('tr', { class: ok.every(Boolean) ? 'cur' : '' }, Object.keys(pz.people).map((p) => h('td', {}, env[pz.people[p]] ? 'ritsar' : (pz.knave || 'firibgar'))),
            Object.entries(pz.statements).map(([sp, st], i) => h('td', {}, `${L.tv(L.evaluate(st, env))} ${ok[i] ? '✓' : '×'}`))));
        }
        box.append(h('p', { class: 'hint' }, `Gapiruvchi ritsar bo‘lsa, gapi rost; ${pz.knave || 'firibgar'} bo‘lsa — yolg‘on bo‘lishi kerak. Yashil satr — yechim.`),
          h('table', { class: 'tt' }, h('tr', {}, Object.keys(pz.people).map((p) => h('th', {}, p)), Object.entries(pz.statements).map(([sp, st]) => h('th', {}, `${sp}: ${st}`))), rows));
      } else if (pz.kind === 'chests') {
        const rows = [];
        for (let i = 1; i <= pz.chests; i++) {
          const env = {}; for (let j = 1; j <= pz.chests; j++) env['p' + j] = i === j;
          const vals = pz.inscriptions.map((s) => L.evaluate(s, env));
          const n = vals.filter(Boolean).length;
          rows.push(h('tr', { class: n === 1 ? 'cur' : '' }, h('td', {}, `${i}-sandiqda`), vals.map((v) => tvCell(v)), h('td', {}, n)));
        }
        box.append(h('table', { class: 'tt' }, h('tr', {}, h('th', {}, 'Xazina'), pz.inscriptions.map((s, i) => h('th', {}, `${i + 1}: ${s}`)), h('th', {}, 'Rost yozuvlar')), rows));
      }
      el.append(box);
    }
  }

  // ------------------------------------------------------------ circuit model + diagram (modules 3–4)
  // cfg: {inputs: [x, y], gates: [{id, type: NOT|AND|OR|XOR|NAND|NOR, in: [...], label}], output: id | outputs: [{id, label}]}
  const SVGNS = 'http://www.w3.org/2000/svg';
  const sv = (tag, attrs = {}, ...kids) => {
    const e = document.createElementNS(SVGNS, tag);
    for (const [k, v] of Object.entries(attrs)) if (v !== null && v !== undefined) e.setAttribute(k, v);
    for (const kid of kids.flat()) if (kid !== null && kid !== undefined) e.append(kid.nodeType ? kid : document.createTextNode(String(kid)));
    return e;
  };
  const GATE_FN = { NOT: (a) => !a[0], AND: (a) => a.every(Boolean), OR: (a) => a.some(Boolean), XOR: (a) => a.reduce((p, q) => p !== q),
    NAND: (a) => !a.every(Boolean), NOR: (a) => !a.some(Boolean), BUF: (a) => a[0] };
  const GATE_UZ = { NOT: 'Invertor', AND: 'VA', OR: 'YOKI', XOR: 'XOR', NAND: 'NAND', NOR: 'NOR', BUF: 'BUF' };
  function circuitOutputs(cfg) {
    return cfg.outputs || [{ id: cfg.output, label: cfg.output_label || 'F' }];
  }
  function circuitEval(cfg, env) {
    const memo = {};
    const val = (id) => {
      if (id in env) return env[id];
      if (id in memo) return memo[id];
      const g = cfg.gates.find((x) => x.id === id);
      if (!g) throw new Error('circuit: unknown node ' + id);
      return (memo[id] = GATE_FN[g.type](g.in.map(val)));
    };
    const out = {};
    for (const g of cfg.gates) out[g.id] = val(g.id);
    return out;
  }
  function circuitDiagram(cfg, values) {
    const gates = cfg.gates, byId = Object.fromEntries(gates.map((g) => [g.id, g]));
    const depth = {};
    const d = (id) => { if (cfg.inputs.includes(id)) return 0; if (id in depth) return depth[id]; return (depth[id] = 1 + Math.max(...byId[id].in.map(d))); };
    gates.forEach((g) => d(g.id));
    const maxD = Math.max(1, ...Object.values(depth));
    const cols = Array.from({ length: maxD + 1 }, () => []);
    cols[0] = cfg.inputs.slice();
    gates.forEach((g) => cols[depth[g.id]].push(g.id));
    const GW = 46, colW = 120, rowH = 62, padL = 46, padT = 24;
    const gh = (g) => Math.max(34, 14 * g.in.length + 6);
    const pos = {};
    // barycentric ordering, then stacking
    cols.forEach((c, ci) => {
      if (ci > 0) {
        const bc = (id) => { const ys = byId[id].in.map((s) => (pos[s] ? pos[s].y : 0)); return ys.reduce((a, b) => a + b, 0) / ys.length; };
        c.sort((p, q) => bc(p) - bc(q));
      }
      let y = padT;
      c.forEach((id) => {
        const hgt = ci === 0 ? 0 : gh(byId[id]);
        const want = ci === 0 ? y : Math.max(y, byId[id].in.map((s) => pos[s].y).reduce((a, b) => a + b, 0) / byId[id].in.length - hgt / 2);
        pos[id] = { x: ci === 0 ? padL : padL + ci * colW - GW, y: ci === 0 ? want : want + hgt / 2, h: hgt, top: want };
        y = (ci === 0 ? want : want + hgt) + (ci === 0 ? rowH * 0.75 : 18);
      });
    });
    const outs = circuitOutputs(cfg);
    const labLen = Math.max(...outs.map((o) => (o.label || '').length + (values ? 4 : 0)));
    const W = padL + maxD * colW + 30 + 8 * labLen, H = Math.max(...Object.values(pos).map((p) => (p.top || p.y) + (p.h || 0))) + padT + 10;
    const svg = sv('svg', { viewBox: `0 0 ${W} ${H}`, width: W, height: H, class: 'circuit-svg', role: 'img', 'aria-label': 'Mantiqiy sxema' });
    const wcls = (id) => (values ? (values[id] ? 'wire w1' : 'wire w0') : 'wire');
    const outX = (id) => (cfg.inputs.includes(id) ? pos[id].x : pos[id].x + GW + (/^(NOT|NAND|NOR)$/.test(byId[id].type) ? 8 : 0));
    // wires
    // long wires that would cross a gate in an intermediate column detour along a free lane below the gates
    const colOf = (id) => (cfg.inputs.includes(id) ? 0 : depth[id]);
    const bottom = Math.max(...gates.map((g) => pos[g.id].top + pos[g.id].h));
    let lane = 0;
    const blocked = (y, c0, c1) => gates.some((g) => depth[g.id] > c0 && depth[g.id] < c1 && y > pos[g.id].top - 5 && y < pos[g.id].top + pos[g.id].h + 5);
    function route(sx, sy, c0, c1, mx, ty, tx) {
      if (!blocked(sy, c0, c1)) return `M${sx},${sy} H${mx} V${ty} H${tx}`;
      const ly = bottom + 14 + 12 * lane, jx = sx + 8 + 5 * (lane % 4);
      lane++;
      return `M${sx},${sy} H${jx} V${ly} H${mx} V${ty} H${tx}`;
    }
    // every wire entering a column gets its own vertical channel in the gap before that column
    const chan = {};
    cols.forEach((c, ci) => {
      if (!ci) return;
      const ws = [];
      c.forEach((id) => byId[id].in.forEach((src, k) => ws.push([id, k, pos[src].y])));
      ws.sort((a, b) => a[2] - b[2]);
      const left = padL + (ci - 1) * colW + 12, right = padL + ci * colW - GW - 10;
      ws.forEach((w, i) => { chan[w[0] + ':' + w[1]] = ws.length === 1 ? (left + right) / 2 : left + ((right - left) * i) / (ws.length - 1); });
    });
    gates.forEach((g) => {
      const p = pos[g.id];
      g.in.forEach((src, k) => {
        const ty = p.top + (p.h * (k + 1)) / (g.in.length + 1);
        const sx = outX(src), sy = pos[src].y;
        const inset = g.type === 'OR' || g.type === 'NOR' || g.type === 'XOR' ? 6 : 0;
        const mx = chan[g.id + ':' + k];
        svg.append(sv('path', { d: route(sx, sy, colOf(src), depth[g.id], mx, ty, p.x + inset), class: wcls(src), fill: 'none' }));
        if (cfg.inputs.includes(src) || gates.filter((o) => o.in.includes(src)).length > 1) svg.append(sv('circle', { cx: mx, cy: sy, r: 2.2, class: 'dot' }));
      });
    });
    // inputs
    cfg.inputs.forEach((v) => {
      const p = pos[v];
      svg.append(sv('text', { x: p.x - 8, y: p.y + 4, 'text-anchor': 'end', class: 'pin' }, v + (values ? ` = ${values[v] ? 1 : 0}` : '')));
    });
    // gates
    gates.forEach((g) => {
      const p = pos[g.id], x = p.x, t = p.top, hh = p.h, cy = t + hh / 2;
      const grp = sv('g', { class: 'g ' + (values ? (values[g.id] ? 'on' : 'off') : '') });
      const bubble = () => grp.append(sv('circle', { cx: x + GW + 4, cy, r: 4, class: 'body' }));
      if (g.type === 'NOT' || g.type === 'BUF') {
        grp.append(sv('path', { d: `M${x},${cy - 14} L${x + GW - 4},${cy} L${x},${cy + 14} Z`, class: 'body' }));
        if (g.type === 'NOT') grp.append(sv('circle', { cx: x + GW, cy, r: 4, class: 'body' }));
      } else if (g.type === 'AND' || g.type === 'NAND') {
        grp.append(sv('path', { d: `M${x},${t} H${x + GW / 2} A${GW / 2},${hh / 2} 0 0 1 ${x + GW / 2},${t + hh} H${x} Z`, class: 'body' }));
        if (g.type === 'NAND') bubble();
      } else {
        grp.append(sv('path', { d: `M${x},${t} Q${x + GW * 0.55},${t} ${x + GW},${cy} Q${x + GW * 0.55},${t + hh} ${x},${t + hh} Q${x + 12},${cy} ${x},${t} Z`, class: 'body' }));
        if (g.type === 'XOR') grp.append(sv('path', { d: `M${x - 6},${t} Q${x + 6},${cy} ${x - 6},${t + hh}`, class: 'body', fill: 'none' }));
        if (g.type === 'NOR') bubble();
      }
      if (g.label) grp.append(sv('text', { x: x + GW / 2, y: t - 4, 'text-anchor': 'middle', class: 'glabel' }, g.label));
      svg.append(grp);
    });
    // outputs
    outs.forEach((o) => {
      const sx = outX(o.id), sy = pos[o.id].y;
      const ex = W - 8 * labLen - 14;
      svg.append(sv('path', { d: route(sx, sy, colOf(o.id), maxD + 1, ex - 8, sy, ex), class: wcls(o.id), fill: 'none' }));
      svg.append(sv('text', { x: ex + 4, y: sy + 4, class: 'pin out' }, o.label + (values ? ` = ${values[o.id] ? 1 : 0}` : '')));
    });
    const H2 = Math.max(H, bottom + 14 + 12 * lane + 4);
    svg.setAttribute('viewBox', `0 0 ${W} ${H2}`); svg.setAttribute('height', H2);
    return svg;
  }

  // ------------------------------------------------------------ circuit-sim
  function circuitSim(el, cfg) {
    const st = Object.fromEntries(cfg.inputs.map((v) => [v, cfg.initial ? !!cfg.initial[v] : true]));
    const view = h('div', { class: 'circuit' });
    el.append(view);
    function draw() {
      const vals = Object.assign({}, st, circuitEval(cfg, st));
      view.innerHTML = '';
      view.append(h('div', { class: 'inputs' }, cfg.inputs.map((v) => h('button', { type: 'button', class: 'bit b' + (st[v] ? 1 : 0), onclick: () => { st[v] = !st[v]; draw(); } }, `${v} = ${st[v] ? 1 : 0}`))));
      view.append(h('div', { class: 'diagram' }, circuitDiagram(cfg, vals)));
      view.append(h('div', { class: 'gates' }, cfg.gates.map((g) => h('div', { class: 'gate ' + (vals[g.id] ? 'on' : 'off') },
        h('b', {}, GATE_UZ[g.type] || g.type), h('span', {}, ` (${g.in.map((i) => (cfg.gates.find((q) => q.id === i) || {}).label || i).join(', ')}) → ${g.label || g.id} = ${vals[g.id] ? 1 : 0}`)))));
      view.append(h('div', { class: 'outs' }, circuitOutputs(cfg).map((o) =>
        h('div', { class: 'verdict ' + (vals[o.id] ? 'good' : 'bad') }, `Chiqish ${o.label}: ${vals[o.id] ? 1 : 0}`))));
    }
    draw();
  }

  // ------------------------------------------------------------ karnaugh-map (module 5)
  // Layout as in the lecture: rows/columns in Gray order 1…, 0…: (x | x̄), (wx, wx̄, w̄x̄, w̄x); columns (y | ȳ) or (yz, yz̄, ȳz̄, ȳz).
  const GRAY = { 1: ['1', '0'], 2: ['11', '10', '00', '01'] };
  function kmapLayout(vars) {
    const n = vars.length, nr = Math.floor(n / 2), rv = vars.slice(0, nr), cv = vars.slice(nr);
    const lab = (vs, code) => vs.map((v, i) => (code[i] === '1' ? v : v + "'")).join('');
    return { rv, cv, rows: GRAY[nr] || [''], cols: GRAY[cv.length], lab };
  }
  function karnaughMap(el, cfg) {
    const vars = cfg.variables, n = vars.length, lay = kmapLayout(vars);
    let st = new Array(2 ** n).fill(0);          // 0, 1, 2 (= d)
    const load = (f) => {
      st = new Array(2 ** n).fill(0);
      L.onesIndex(f, vars, 'boolean').forEach((m) => { st[m] = 1; });
      (cfg.dont_care || []).forEach((m) => { st[m] = 2; });
    };
    try { load(cfg.initial || '0'); } catch (e) { /* invalid preset is caught by the build */ }
    const fi = formulaInput(cfg.initial || '', () => {}, 'boolean');
    const msg = h('div', { class: 'hint' });
    const grid = h('div', { class: 'kmap-wrap' }), out = h('div', { class: 'kmap-out' });
    let showSol = !!cfg.show_solution, hi = null;
    const solBtn = h('button', { type: 'button', class: 'toggle' }, '');
    solBtn.onclick = () => { showSol = !showSol; draw(); };
    const loadBtn = h('button', { type: 'button' }, 'Xaritaga joylash');
    loadBtn.onclick = () => { try { load(fi.input.value); msg.textContent = ''; hi = null; draw(); } catch (e) { msg.textContent = 'Sintaksis xatosi: ' + e.message; } };
    const presets = h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; loadBtn.onclick(); } }, p)));
    el.append(presets, fi.el, h('div', { class: 'actions' }, loadBtn, solBtn), msg, grid, out);
    function draw() {
      const ones = [], dc = [];
      st.forEach((v, m) => { if (v === 1) ones.push(m); if (v === 2) dc.push(m); });
            const primes = L.primeImplicants(ones, n, dc), ess = L.essentialPrimes(primes, ones, n);
      const covs = ones.length ? L.minimalCovers(ones, n, dc) : [[]];
      const term = (p) => L.patternTerm(p, vars);
      const tbl = h('table', { class: 'kmap' });
      tbl.append(h('tr', {}, h('th', { class: 'corner' }, `${lay.rv.join('') || ''} \\ ${lay.cv.join('')}`), lay.cols.map((c) => h('th', {}, lay.lab(lay.cv, c)))));
      lay.rows.forEach((r) => {
        tbl.append(h('tr', {}, h('th', {}, lay.rv.length ? lay.lab(lay.rv, r) : ''), lay.cols.map((c) => {
          const m = parseInt(r + c, 2), v = st[m];
          const inHi = hi && L.covers(hi, m, n);
          return h('td', { class: 'kc k' + v + (inHi ? ' hi' : ''), title: lay.lab(lay.rv, r) + lay.lab(lay.cv, c) + ` (m${m})`,
            onclick: () => { st[m] = cfg.allow_dont_care ? (v + 1) % 3 : 1 - (v === 1 ? 1 : 0); hi = null; draw(); } }, v === 2 ? 'd' : String(v));
        })));
      });
      grid.replaceChildren(tbl);
      solBtn.textContent = showSol ? 'Yechimni yashirish' : 'Asosiy implikantlar va minimal ifoda';
      if (!showSol) { out.replaceChildren(h('div', { class: 'hint' }, 'Katakni bosib 1/0' + (cfg.allow_dont_care ? '/d' : '') + ' qiling. Avval bloklarni o‘zingiz toping, so‘ng yechimni oching.')); return; }
      if (!ones.length) { out.replaceChildren(h('div', {}, 'Funksiya aynan 0 ga teng.')); return; }
      out.replaceChildren(
        h('div', {}, h('b', {}, 'Asosiy implikantlar: '), primes.map((p) => h('button', { type: 'button', class: 'chip' + (hi === p ? ' on' : ''), title: 'Blokni xaritada ko‘rsatish',
          onclick: () => { hi = hi === p ? null : p; draw(); } }, term(p) + (ess.includes(p) ? ' ★' : '')))),
        h('div', { class: 'hint' }, '★ — zaruriy asosiy implikant (biror 1 ni faqat u qamrab oladi).'),
        h('div', { class: 'verdict good' }, 'Minimal ifoda: ' + covs.map((c) => c.map(term).join(' + ')).join('   yoki   ')),
        h('div', { class: 'hint' }, `Literallar soni: ${covs[0].reduce((a, p) => a + [...p].filter((ch) => ch !== '-').length, 0)}; DNSh da: ${ones.length * n}.`));
    }
    draw();
  }

  // ------------------------------------------------------------ quine-mccluskey (module 5)
  function quineMcCluskey(el, cfg) {
    // the variable set follows the entered formula (a 3-variable preset is shown with 3 columns);
    // cfg.variables only fixes the order
    let vars = cfg.variables, n = vars.length;
    const fi = formulaInput(cfg.initial || '', () => {}, 'boolean');
    const out = h('div', { class: 'qm' }), msg = h('div', { class: 'hint' });
    const go = h('button', { type: 'button' }, 'Hisoblash');
    const presets = h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; run(); } }, p)));
    el.append(presets, fi.el, h('div', { class: 'actions' }, go), msg, out);
    go.onclick = () => run();
    const ones1 = (p) => [...p].filter((c) => c === '1').length;
    const term = (p) => L.patternTerm(p, vars);
    function run() {
      let ones;
      try {
        const used = L.variables(fi.input.value, 'boolean');
        const order = cfg.variables.filter((v) => used.includes(v));
        vars = order.length === used.length ? order : used;
        n = vars.length;
        ones = L.onesIndex(fi.input.value, vars, 'boolean'); msg.textContent = ''; } catch (e) { msg.textContent = 'Sintaksis xatosi: ' + e.message; return; }
      if (!ones.length) { out.replaceChildren(h('div', {}, 'Funksiya aynan 0.')); return; }
      const bin = (m) => m.toString(2).padStart(n, '0');
      const base = ones.map((m) => bin(m)).sort((a, b) => (ones1(b) - ones1(a)) || (b < a ? -1 : 1));
      let level = base.map((p, i) => ({ p, src: [i + 1], used: false }));
      const levels = [level];
      for (;;) {
        const seen = new Map();
        for (let i = 0; i < level.length; i++) for (let j = i + 1; j < level.length; j++) {
          const a = level[i], b = level[j];
          const d = [...a.p].map((c, k) => (c !== b.p[k] ? k : -1)).filter((k) => k >= 0);
          if (d.length === 1 && a.p[d[0]] !== '-' && b.p[d[0]] !== '-') {
            const p = a.p.slice(0, d[0]) + '-' + a.p.slice(d[0] + 1);
            a.used = b.used = true;
            const src = [...new Set([...a.src, ...b.src])].sort((x, y) => x - y);
            if (!seen.has(p)) seen.set(p, { p, src, used: false });
          }
        }
        if (!seen.size) break;
        level = [...seen.values()];
        levels.push(level);
      }
      const primes = levels.flat().filter((t) => !t.used);
      const ess = L.essentialPrimes(primes.map((t) => t.p), ones, n);
      const covs = L.minimalCovers(ones, n);
      const stepTables = levels.map((lv, k) => h('div', { class: 'qm-step' }, h('b', {}, k === 0 ? 'Mintermlar (1 lar soni bo‘yicha)' : `${k}-qadam`),
        h('table', { class: 'tt' }, h('tr', {}, ['№', 'had', 'satr', ''].map((t) => h('th', {}, t))),
          lv.map((t, i) => h('tr', { class: t.used ? 'used' : 'prime' }, h('td', {}, k === 0 ? String(i + 1) : `(${t.src.join(',')})`),
            h('td', { class: 'mono' }, term(t.p)), h('td', { class: 'mono' }, t.p), h('td', {}, t.used ? '✓ ishlatildi' : 'asosiy'))))));
      const chart = h('table', { class: 'tt qm-chart' }, h('tr', {}, h('th', {}, ''), base.map((b) => h('th', { class: 'mono' }, term(b)))),
        primes.map((t) => h('tr', {}, h('th', { class: 'mono' }, term(t.p) + (ess.includes(t.p) ? ' ★' : '')),
          base.map((b) => h('td', {}, L.covers(t.p, parseInt(b, 2), n) ? 'X' : '')))));
      out.replaceChildren(h('div', { class: 'qm-steps' }, stepTables), h('b', {}, 'Qoplash jadvali'), chart,
        h('div', { class: 'hint' }, '★ — zaruriy: biror ustunda yagona X.'),
        h('div', { class: 'verdict good' }, 'Minimal ifoda: ' + covs.map((c) => c.map(term).join(' + ')).join('   yoki   ')));
    }
    run();
  }

  // ------------------------------------------------------------ binary-adder (module 4): ripple-carry
  function binaryAdder(el, cfg) {
    const n = cfg.bits || 3;
    const st = { x: (cfg.x || '0'.repeat(n)).split('').map(Number), y: (cfg.y || '0'.repeat(n)).split('').map(Number) };
    const view = h('div', { class: 'adder' });
    el.append(view);
    const num = (a) => a.reduce((acc, b) => acc * 2 + b, 0);
    function row(name) {
      return h('div', { class: 'bitrow' }, h('span', { class: 'lbl' }, `${name} =`), st[name].map((b, i) =>
        h('button', { type: 'button', class: 'bit b' + b, title: `${name}${n - 1 - i}`, onclick: () => { st[name][i] = 1 - b; draw(); } }, String(b))),
        h('span', { class: 'hint' }, ` = ${num(st[name])}`));
    }
    function draw() {
      const steps = [];
      let c = 0;
      for (let i = 0; i < n; i++) {
        const xi = st.x[n - 1 - i], yi = st.y[n - 1 - i];
        const half = i === 0;
        const sum = xi + yi + (half ? 0 : c);
        steps.push({ i, xi, yi, cin: half ? null : c, s: sum % 2, cout: sum >> 1, half });
        c = sum >> 1;
      }
      const sbits = [c].concat(steps.slice().reverse().map((t) => t.s));
      view.replaceChildren(row('x'), row('y'),
        h('table', { class: 'tt adder-steps' },
          h('tr', {}, ['razryad', 'jamlovchi', 'kirishlar', 's', 'ko‘chirish'].map((t) => h('th', {}, t))),
          steps.map((t) => h('tr', {}, h('td', {}, String(t.i)), h('td', {}, t.half ? 'yarim' : 'to‘liq'),
            h('td', { class: 'mono' }, t.half ? `x${t.i} + y${t.i} = ${t.xi} + ${t.yi}` : `x${t.i} + y${t.i} + c${t.i - 1} = ${t.xi} + ${t.yi} + ${t.cin}`),
            h('td', {}, `s${t.i} = ${t.s}`), h('td', {}, `c${t.i} = ${t.cout}`)))),
        h('div', { class: 'verdict good' }, `(${sbits.join('')})₂ = ${num(sbits)}  (${num(st.x)} + ${num(st.y)}); s${n} = c${n - 1} = ${c}`),
        h('div', { class: 'hint' }, `${n} bitli qo‘shish: 1 ta yarim va ${n - 1} ta to‘liq jamlovchi.`));
    }
    draw();
  }

  // ------------------------------------------------------------ equivalence-chain (module 2)
  function equivalenceChain(el, cfg) {
    const dialect = cfg.dialect || 'logic';
    const list = h('ol', { class: 'chain' });
    const msg = h('div', { class: 'msg' });
    const add = h('button', { type: 'button', class: 'btn', onclick: () => addStep('') }, '+ qadam');
    el.append(h('p', { class: 'hint' }, cfg.instructions || 'Har bir qatorda oldingisiga ekvivalent ifoda yozing va qo‘llangan qonunni tanlang. Dastur har bir o‘tishni chinlik jadvali bilan tekshiradi.'), list, add, msg);
    const laws = cfg.laws || [];
    function addStep(expr, law) {
      const inp = h('input', { class: 'formula', value: expr, spellcheck: 'false' });
      const sel = h('select', {}, h('option', { value: '' }, '— qonun —'), laws.map((l) => h('option', { value: l, selected: l === law ? 'selected' : null }, l)));
      const st = h('span', { class: 'stepst' });
      inp.addEventListener('input', check); sel.addEventListener('change', check);
      list.append(h('li', {}, inp, list.children.length ? sel : null, st));
      check();
    }
    function check() {
      const items = [...list.children];
      let ok = true;
      items.forEach((li, i) => {
        const st = li.querySelector('.stepst'), v = li.querySelector('input').value;
        st.textContent = '';
        try {
          L.parse(v, dialect);
          if (i > 0) {
            const prev = items[i - 1].querySelector('input').value;
            const eq = L.equivalent(prev, v, dialect);
            st.textContent = eq ? ' ✓ ekvivalent' : ' ✗ oldingi qatorga ekvivalent emas';
            st.className = 'stepst ' + (eq ? 'good' : 'bad');
            ok = ok && eq;
          }
        } catch (e) { st.textContent = ' ' + e.message; st.className = 'stepst bad'; ok = false; }
      });
      const first = items[0] && items[0].querySelector('input').value, last = items.length && items[items.length - 1].querySelector('input').value;
      msg.textContent = '';
      if (ok && cfg.goal && last) {
        try { if (L.toStr(last, false, dialect) === L.toStr(cfg.goal, false, dialect)) msg.textContent = 'Maqsadga yetdingiz: ' + cfg.goal; } catch (e) { /* ignore */ }
      }
      void first;
    }
    (cfg.start ? [cfg.start] : ['']).forEach((s) => addStep(s));
  }

  // ------------------------------------------------------------ bool-function (module 3)
  function boolFunction(el, cfg) {
    const fi = formulaInput(cfg.initial || '', render, 'boolean');
    const out = h('div', {});
    el.append(h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; render(p); } }, p))), fi.el, out);
    function render(text) {
      out.innerHTML = '';
      if (!text.trim()) return;
      let n; try { n = L.parse(text, 'boolean'); } catch (e) { out.append(h('div', { class: 'msg err' }, e.message)); return; }
      const vars = cfg.variables || L.variables(n, 'boolean');
      const rows = [], minterms = [], maxterms = [];
      for (const env of L.assignments(vars, 'textbook')) {
        const v = L.evaluate(n, env, 'boolean');
        if (v) minterms.push(vars.map((x) => (env[x] ? x : x + "'")).join(''));
        else maxterms.push(vars.map((x) => (env[x] ? x + "'" : x)).join(' + '));
        rows.push(h('tr', { class: v ? 'cur' : '' }, vars.map((x) => tvCell(env[x], true)), tvCell(v, true)));
      }
      out.append(h('table', { class: 'tt' }, h('tr', {}, vars.map((x) => h('th', {}, x)), h('th', {}, 'F')), rows),
        h('p', {}, h('b', {}, 'Ko‘paytmalar yig‘indisi (DNSh): '), minterms.length ? minterms.join(' + ') : '0 (mintermlar yo‘q)'),
        cfg.show_maxterms ? h('p', {}, h('b', {}, 'Makstermlar ko‘paytmasi (KNSh): '), maxterms.length ? maxterms.map((m) => `(${m})`).join('') : '1 (makstermlar yo‘q)') : null);
    }
    render(fi.input.value);
  }


  // ------------------------------------------------------------ bool-cube (module 3, 3-kub Q3)
  // F(x,y,z) ni 3-kub uchlarida ko'rsatadi: F = 1 uchlar to'ldirilgan, F = 0 — oq (lecture fig. 3.1.1).
  function boolCube(el, cfg) {
    const svgNS = 'http://www.w3.org/2000/svg';
    const fi = formulaInput(cfg.initial || '', render, 'boolean');
    const pic = h('div', { class: 'cube' }), msg = h('div', { class: 'msg' });
    el.append(h('div', { class: 'presets' }, (cfg.presets || []).map((p) => h('button', { type: 'button', class: 'chip', onclick: () => { fi.input.value = p; render(p); } }, p))),
      fi.el, h('p', { class: 'hint' }, 'O‘zgaruvchilar: x, y, z (uch yonidagi yozuv — xyz).'), pic, msg);
    // oblique projection like the lecture TikZ: x → right, y → depth, z → up
    const P = (x, y, z) => [60 + 150 * x + 70 * y, 220 - 150 * z - 55 * y];
    const el2 = (tag, at) => { const e = document.createElementNS(svgNS, tag); Object.entries(at).forEach(([k, v]) => e.setAttribute(k, v)); return e; };
    function render(text) {
      pic.replaceChildren(); msg.textContent = ''; msg.className = 'msg';
      if (!text.trim()) return;
      let n; try { n = L.parse(text, 'boolean'); } catch (e) { msg.className = 'msg err'; msg.textContent = e.message; return; }
      const extra = L.variables(n, 'boolean').filter((v) => !['x', 'y', 'z'].includes(v));
      if (extra.length) { msg.className = 'msg err'; msg.textContent = 'Faqat x, y, z o‘zgaruvchilaridan foydalaning.'; return; }
      const svg = el2('svg', { viewBox: '0 0 320 260', width: '320', height: '260' });
      for (const a of [0, 1]) for (const b of [0, 1]) {
        [[[0, a, b], [1, a, b]], [[a, 0, b], [a, 1, b]], [[a, b, 0], [a, b, 1]]].forEach(([u, v]) => {
          const [x1, y1] = P(...u), [x2, y2] = P(...v);
          svg.append(el2('line', { x1, y1, x2, y2, stroke: '#9aa4ad', 'stroke-width': 1.5 }));
        });
      }
      const ones = [];
      for (const x of [1, 0]) for (const y of [1, 0]) for (const z of [1, 0]) {
        const v = L.evaluate(n, { x: !!x, y: !!y, z: !!z }, 'boolean');
        const [cx, cy] = P(x, y, z);
        if (v) ones.push(`${x}${y}${z}`);
        svg.append(el2('circle', { cx, cy, r: 8, fill: v ? '#b0205a' : '#fff', stroke: '#222', 'stroke-width': 1.5, class: v ? 'v1' : 'v0' }));
        const t = el2('text', { x: cx + (x ? 10 : -34), y: cy + (z ? -10 : 18), 'font-size': 13 }); t.textContent = `${x}${y}${z}`; svg.append(t);
      }
      pic.append(svg);
      msg.textContent = `F = 1 bo‘lgan uchlar (${ones.length} ta): ${ones.join(', ') || '—'}`;
    }
    render(fi.input.value);
  }

  // ------------------------------------------------------------ queens-board (module 2, n-ferz)
  // Places queens on an n×n board; shows which constraint families Q1..Q5 of the lecture's
  // SAT model are violated. Only n values from cfg.sizes are offered.
  function queensBoard(el, cfg) {
    const sizes = cfg.sizes || [5, 6, 7, 8];
    let n = cfg.n || sizes[sizes.length - 1];
    let Q = new Set((cfg.preset && cfg.preset.n === n ? cfg.preset.cells : []).map((c) => c.join(',')));
    const sel = h('select', {}, sizes.map((k) => h('option', { value: k, selected: k === n ? 'selected' : null }, `${k}×${k}`)));
    const board = h('div', { class: 'qboard' }), out = h('div', { class: 'msg' });
    const presetBtn = cfg.preset ? h('button', { type: 'button', class: 'chip', onclick: () => { n = cfg.preset.n; sel.value = n; Q = new Set(cfg.preset.cells.map((c) => c.join(','))); draw(); } }, cfg.preset.label) : null;
    const clear = h('button', { type: 'button', class: 'chip', onclick: () => { Q.clear(); draw(); } }, 'Tozalash');
    sel.onchange = () => { n = +sel.value; Q.clear(); draw(); };
    el.append(h('div', { class: 'presets' }, sel, presetBtn, clear), board, out);
    function violations() {
      const cells = [...Q].map((s) => s.split(',').map(Number));
      const v = { Q1: [], Q2: 0, Q3: 0, Q45: 0 };
      for (let i = 1; i <= n; i++) if (!cells.some(([r]) => r === i)) v.Q1.push(i);
      for (let a = 0; a < cells.length; a++) for (let b = a + 1; b < cells.length; b++) {
        const [i, j] = cells[a], [k, l] = cells[b];
        if (i === k) v.Q2++; else if (j === l) v.Q3++; else if (i + j === k + l || i - j === k - l) v.Q45++;
      }
      return v;
    }
    function draw() {
      board.replaceChildren();
      board.style.gridTemplateColumns = `repeat(${n}, 2.2em)`;
      const bad = new Set();
      const cells = [...Q].map((s) => s.split(',').map(Number));
      cells.forEach(([i, j], a) => cells.forEach(([k, l], b) => { if (a !== b && (i === k || j === l || i + j === k + l || i - j === k - l)) bad.add(`${i},${j}`); }));
      for (let i = 1; i <= n; i++) for (let j = 1; j <= n; j++) {
        const key = `${i},${j}`;
        board.append(h('button', { type: 'button', class: 'qcell ' + ((i + j) % 2 ? 'dark' : 'light') + (Q.has(key) ? ' q' : '') + (bad.has(key) ? ' hit' : ''), title: `p(${i},${j})`,
          onclick: () => { Q.has(key) ? Q.delete(key) : Q.add(key); draw(); } }, Q.has(key) ? '♛' : ''));
      }
      const v = violations();
      const ok = !v.Q1.length && !v.Q2 && !v.Q3 && !v.Q45;
      out.className = 'msg ' + (ok ? 'good' : '');
      out.replaceChildren(
        h('div', {}, `Q₁ (har qatorda kamida bitta): ${v.Q1.length ? 'buzilgan — bo‘sh qatorlar: ' + v.Q1.join(', ') : 'bajarilgan'}`),
        h('div', {}, `Q₂ (qatorda ko‘pi bilan bitta): ${v.Q2 ? v.Q2 + ' ta juftlik buzadi' : 'bajarilgan'}`),
        h('div', {}, `Q₃ (ustunda ko‘pi bilan bitta): ${v.Q3 ? v.Q3 + ' ta juftlik buzadi' : 'bajarilgan'}`),
        h('div', {}, `Q₄, Q₅ (diagonallar): ${v.Q45 ? v.Q45 + ' ta juftlik buzadi' : 'bajarilgan'}`),
        h('div', { class: 'verdict ' + (ok ? 'ok' : '') }, ok ? `Q = Q₁ ∧ … ∧ Q₅ rost: bu ${n}-ferz masalasining yechimi.` : 'Q yolg‘on.'));
    }
    draw();
  }

  // ------------------------------------------------------------ growth-explorer (module 2, 2^n)
  function growthExplorer(el, cfg) {
    const rate = cfg.rows_per_second || 1e9;
    const inp = h('input', { type: 'range', min: 1, max: cfg.max || 100, value: cfg.initial || 20 });
    const out = h('div', { class: 'msg' });
    const fmt = (x) => (x < 1e6 ? Math.round(x).toLocaleString('uz') : x.toExponential(2).replace('e+', '·10^'));
    const dur = (sec) => sec < 1 ? `${(sec * 1000).toPrecision(2)} ms` : sec < 3600 ? `${sec.toPrecision(3)} s` : sec < 86400 * 365 ? `${(sec / 3600).toPrecision(3)} soat` : `${fmt(sec / (86400 * 365))} yil`;
    function draw() {
      const k = +inp.value, rows = Math.pow(2, k);
      out.replaceChildren(h('div', {}, h('b', {}, `${k} ta o‘zgaruvchi`), ` → 2^${k} = ${fmt(rows)} satr`),
        h('div', { class: 'hint' }, `Sekundiga ${fmt(rate)} satr tekshiradigan kompyuter uchun: ${dur(rows / rate)}`));
    }
    inp.addEventListener('input', draw);
    el.append(inp, out); draw();
  }

  const REGISTRY = {
    'truth-table-lab': truthTableLab, 'implication-contract': implicationContract, 'formula-compare': formulaCompare,
    'precedence-tree': precedenceTree, 'bit-calculator': bitCalculator, 'spec-checker': specChecker,
    'boolean-search-venn': booleanSearchVenn, 'puzzle-lab': puzzleLab, 'circuit-sim': circuitSim,
    'equivalence-chain': equivalenceChain, 'bool-function': boolFunction,
    'queens-board': queensBoard, 'growth-explorer': growthExplorer, 'bool-cube': boolCube, 'binary-adder': binaryAdder, 'karnaugh-map': karnaughMap, 'quine-mccluskey': quineMcCluskey,
  };
  root.Components = { REGISTRY, h, formulaInput, insertAt, NO_FIX, tvCell, circuitDiagram, circuitEval,
    mount(el, comp) {
      const fn = REGISTRY[comp.type];
      if (!fn) { el.append(h('div', { class: 'msg err' }, `Noma‘lum komponent: ${comp.type}`)); return; }
      fn(el, comp.config || {});
    } };
})(typeof self !== 'undefined' ? self : this);
