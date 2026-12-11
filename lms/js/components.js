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

  function formulaInput(value, onInput, dialect = 'logic') {
    const inp = h('input', { class: 'formula', value, spellcheck: 'false', autocomplete: 'off' });
    inp.addEventListener('input', () => onInput(inp.value));
    const keys = dialect === 'logic'
      ? OPS_KEYS.map((k) => h('button', { type: 'button', class: 'key', onclick: () => { insertAt(inp, k); onInput(inp.value); } }, k))
      : ["'", '+', '·', '(', ')', '0', '1'].map((k) => h('button', { type: 'button', class: 'key', onclick: () => { insertAt(inp, k); onInput(inp.value); } }, k));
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
      try { tt = L.truthTable(text, null, dialect, dialect === 'boolean' ? 'binary' : 'textbook'); }
      catch (e) { msg.textContent = e.message; msg.className = 'msg err'; return; }
      const bits = dialect === 'boolean';
      const head = h('tr', {}, tt.variables.map((v) => h('th', { class: 'var' }, v)), tt.columns.map((c, i) =>
        h('th', { class: i === tt.columns.length - 1 ? 'final' : '' }, c)));
      const rows = tt.rows.map((r) => h('tr', {}, tt.variables.map((v) => tvCell(r.env[v], bits)), r.columns.map((c) => tvCell(c, bits))));
      const nTrue = tt.rows.filter((r) => r.value).length;
      out.append(h('table', { class: 'tt' }, h('thead', {}, head), h('tbody', {}, rows)));
      const kind = nTrue === tt.rows.length ? 'tavtologiya (har doim rost)' : nTrue === 0 ? 'ziddiyat (har doim yolg‘on)' : 'bajariluvchan';
      msg.className = 'msg';
      msg.textContent = `${tt.variables.length} ta o‘zgaruvchi → ${tt.rows.length} satr. Rost satrlar: ${nTrue}. Ifoda: ${kind}. To‘liq qavslar: ${L.toStr(text, true, dialect)}`;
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
    const all = [{ label: 'asl', formula: cfg.base }, ...cfg.formulas];
    const vars = [...new Set(all.flatMap((f) => L.variables(f.formula)))].sort();
    const cols = all.map((f) => L.column(f.formula, vars));
    const base = cols[0];
    const same = cols.map((c) => c.every((x, i) => x === base[i]));
    const head = h('tr', {}, vars.map((v) => h('th', {}, v)), all.map((f, i) => h('th', { class: same[i] ? 'eq' : 'neq' }, `${f.formula}`, h('br'), h('small', {}, f.label))));
    const rows = [];
    let i = 0;
    for (const env of L.assignments(vars)) {
      rows.push(h('tr', {}, vars.map((v) => tvCell(env[v])), cols.map((c) => tvCell(c[i]))));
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
          rows.push(h('tr', { class: ok.every(Boolean) ? 'cur' : '' }, Object.keys(pz.people).map((p) => h('td', {}, env[pz.people[p]] ? 'ritsar' : 'firibgar')),
            Object.entries(pz.statements).map(([sp, st], i) => h('td', {}, `${L.tv(L.evaluate(st, env))} ${ok[i] ? '✓' : '×'}`))));
        }
        box.append(h('p', { class: 'hint' }, 'Gapiruvchi ritsar bo‘lsa, gapi rost; firibgar bo‘lsa — yolg‘on bo‘lishi kerak. Yashil satr — yechim.'),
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

  // ------------------------------------------------------------ circuit-sim
  function circuitSim(el, cfg) {
    const st = Object.fromEntries(cfg.inputs.map((v) => [v, true]));
    const view = h('div', { class: 'circuit' });
    el.append(view);
    function val(id) {
      if (id in st) return st[id];
      const g = cfg.gates.find((x) => x.id === id);
      const ins = g.in.map(val);
      return { NOT: () => !ins[0], AND: () => ins.every(Boolean), OR: () => ins.some(Boolean), XOR: () => ins.reduce((a, b) => a !== b),
        NAND: () => !ins.every(Boolean), NOR: () => !ins.some(Boolean) }[g.type]();
    }
    function draw() {
      view.innerHTML = '';
      view.append(h('div', { class: 'inputs' }, cfg.inputs.map((v) => h('button', { type: 'button', class: 'bit b' + (st[v] ? 1 : 0), onclick: () => { st[v] = !st[v]; draw(); } }, `${v} = ${st[v] ? 1 : 0}`))));
      view.append(h('div', { class: 'gates' }, cfg.gates.map((g) => h('div', { class: 'gate ' + (val(g.id) ? 'on' : 'off') + (g.id === cfg.output ? ' out' : '') },
        h('b', {}, g.type === 'NOT' ? 'Invertor' : g.type === 'AND' ? 'VA' : g.type === 'OR' ? 'YOKI' : g.type), h('span', {}, ` (${g.in.join(', ')}) → ${g.label} = ${val(g.id) ? 1 : 0}`)))));
      view.append(h('div', { class: 'verdict ' + (val(cfg.output) ? 'good' : 'bad') }, `Chiqish: ${val(cfg.output) ? 1 : 0}`));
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
      const rows = [], minterms = [];
      for (const env of L.assignments(vars, 'binary')) {
        const v = L.evaluate(n, env, 'boolean');
        if (v) minterms.push(vars.map((x) => (env[x] ? x : x + '̄')).join(''));
        rows.push(h('tr', { class: v ? 'cur' : '' }, vars.map((x) => tvCell(env[x], true)), tvCell(v, true)));
      }
      out.append(h('table', { class: 'tt' }, h('tr', {}, vars.map((x) => h('th', {}, x)), h('th', {}, 'F')), rows),
        h('p', {}, h('b', {}, 'Ko‘paytmalar yig‘indisi (minterm yoyilmasi): '), minterms.length ? minterms.join(' + ') : '0'));
    }
    render(fi.input.value);
  }

  const REGISTRY = {
    'truth-table-lab': truthTableLab, 'implication-contract': implicationContract, 'formula-compare': formulaCompare,
    'precedence-tree': precedenceTree, 'bit-calculator': bitCalculator, 'spec-checker': specChecker,
    'boolean-search-venn': booleanSearchVenn, 'puzzle-lab': puzzleLab, 'circuit-sim': circuitSim,
    'equivalence-chain': equivalenceChain, 'bool-function': boolFunction,
  };
  root.Components = { REGISTRY, h, formulaInput, tvCell,
    mount(el, comp) {
      const fn = REGISTRY[comp.type];
      if (!fn) { el.append(h('div', { class: 'msg err' }, `Noma‘lum komponent: ${comp.type}`)); return; }
      fn(el, comp.config || {});
    } };
})(typeof self !== 'undefined' ? self : this);
