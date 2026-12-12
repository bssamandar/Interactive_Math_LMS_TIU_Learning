/* Exercise widgets. Every exercise type that tools/lmslib/exercises.py can
 * validate has a renderer here. Checking reuses the build-time key, and for
 * formula answers the Logic engine (same grammar as the validator), so a
 * student's equivalent-but-differently-written answer is still accepted.
 *
 * Exercises.render(el, ex, {dialect, onResult(id, correct), renderMath(el)})
 */
(function (root) {
  'use strict';
  const L = root.Logic;
  const { h, formulaInput } = root.Components;

  const norm = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');
  const tvNorm = (s) => {
    const x = norm(s).toUpperCase();
    if (['T', '1', 'R', 'ROST', 'TRUE'].includes(x)) return 'T';
    if (['F', '0', 'Y', 'YOLG\'ON', 'FALSE'].includes(x)) return 'F';
    return x;
  };
  const shuffle = (arr, seed) => {
    const a = arr.slice(); let s = seed || 7;
    for (let i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = Math.floor((s / 233280) * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  };
  const seedOf = (id) => [...id].reduce((a, c) => a + c.charCodeAt(0), 0);

  function opsOf(node, acc = new Set()) {
    if (node.op !== 'var' && node.op !== 'const') acc.add(node.op);
    node.args.forEach((a) => opsOf(a, acc));
    return acc;
  }

  // Each builder returns {el, check(): {ok, msg?} | null (incomplete)}
  const B = {};

  B.mcq = B.multi = function (ex) {
    const multi = ex.type === 'multi';
    const name = 'q-' + ex.id;
    const inputs = ex.options.map((o, i) => h('input', { type: multi ? 'checkbox' : 'radio', name, value: i }));
    // display order is shuffled deterministically per exercise; values keep the original index
    const order = ex.shuffle === false ? ex.options.map((_, i) => i) : shuffle(ex.options.map((_, i) => i), seedOf(ex.id) + (ex.seed || 0));
    const el = h('div', { class: 'opts' }, order.map((i) => h('label', { class: 'opt' }, inputs[i], h('span', { class: 'md' }, ex.options[i].text))));
    return {
      el,
      check() {
        const chosen = inputs.filter((x) => x.checked).map((x) => +x.value);
        if (!chosen.length) return null;
        const want = ex.key.correct.slice().sort();
        const ok = chosen.length === want.length && chosen.sort().every((v, i) => v === want[i]);
        inputs.forEach((x, i) => x.parentElement.classList.toggle('should', !ok ? false : want.includes(i)));
        let msg = null;
        if (!ok) { const o = ex.options[chosen.find((c) => !want.includes(c))]; if (o && o.why) msg = o.why; }
        return { ok, msg };
      },
    };
  };

  B.true_false = function (ex) {
    const name = 'q-' + ex.id;
    const t = h('input', { type: 'radio', name, value: 'true' }), f = h('input', { type: 'radio', name, value: 'false' });
    return {
      el: h('div', { class: 'opts inline' }, h('label', { class: 'opt' }, t, ' To\'g\'ri'), h('label', { class: 'opt' }, f, ' Noto\'g\'ri')),
      check() { if (!t.checked && !f.checked) return null; return { ok: t.checked === ex.key.answer }; },
    };
  };

  B.numeric = function (ex) {
    const inp = h('input', { type: 'text', inputmode: 'decimal', class: 'short' });
    return { el: h('div', {}, inp), check() { if (!norm(inp.value)) return null; return { ok: Number(inp.value.replace(',', '.').replace(/−/g, '-').replace(/\s/g, '')) === Number(ex.key.answer) }; } };
  };

  // sets (module 8): the typed set is evaluated by lms/js/sets.js and compared as a value
  B.set_input = function (ex) {
    const S = root.Sets;
    const inp = h('input', { type: 'text', class: 'formula', placeholder: '{1, 2, 3}', spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, 'To‘plamni figurali qavsda yozing: {1, 2, 3}, bo‘sh to‘plam — ∅ yoki {}, juftlik — (1, a).')),
      check() {
        if (!norm(inp.value)) return null;
        let node, v;
        try { node = S.parse(inp.value); } catch (e) { return { ok: false, msg: 'Yozuvda xato: ' + e.message }; }
        if (!ex.key.allow_expr) {
          const ops = JSON.stringify(node).match(/"(union|inter|diff|xor|comp|power|prod|builder|card|rel)"/);
          const names = S.setVars(node).filter((n) => n in (ex.key.env || {}));
          if (ops || names.length) return { ok: false, msg: 'Natijani elementlari bilan yozing (amal belgilarisiz).' };
        }
        try { v = S.value(inp.value, ex.key.env || {}); } catch (e) { return { ok: false, msg: e.message }; }
        return { ok: S.show(v) === ex.key.answer };
      },
    };
  };

  B.control_code = function (ex) {
    const inp = h('input', { type: 'text', class: 'short' });
    return { el: h('div', {}, inp), check() { if (!norm(inp.value)) return null; return { ok: norm(inp.value).toUpperCase() === norm(ex.key.answer).toUpperCase() }; } };
  };

  B.bitwise = function (ex) {
    const inp = h('input', { type: 'text', class: 'mono', placeholder: ex.x.replace(/[01]/g, '_') });
    return {
      el: h('div', {}, h('pre', { class: 'bits' }, `  ${ex.x}\n${ex.op.padEnd(2)}${ex.y}`), inp),
      check() { if (!norm(inp.value)) return null; return { ok: inp.value.replace(/\s/g, '') === ex.key.answer.replace(/\s/g, '') }; },
    };
  };

  // number representations (module 12): a digit string in base key.base; "(30071)_8" and spaces are accepted
  B.base_input = function (ex) {
    const N = root.NTheory;
    const inp = h('input', { type: 'text', class: 'mono', placeholder: `(…)${subscript(ex.key.base)}`, spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, ex.key.base === 16 ? 'Raqamlar: 0–9, A–F. Bo‘sh joy qo‘yish mumkin.' : `Faqat 0 … ${ex.key.base - 1} raqamlari. Bo‘sh joy qo‘yish mumkin.`)),
      check() {
        let v = norm(inp.value);
        if (!v) return null;
        v = v.replace(/^\((.*)\)\s*(_\{?\d+\}?|[₀-₉]+)?$/, '$1');
        const d = N.clean(v).replace(/^0+(?=.)/, '');
        try { N.fromBase(d, ex.key.base); } catch (e) { return { ok: false, msg: e.message }; }
        return { ok: d === ex.key.answer };
      },
    };
  };
  function subscript(n) { return String(n).replace(/\d/g, (c) => '₀₁₂₃₄₅₆₇₈₉'[+c]); }

  // recursion (module 13): a list of integers in order, "1, 2, 3" (spaces or ; also separate)
  B.list_input = function (ex) {
    const inp = h('input', { type: 'text', class: 'mono', placeholder: '1, 2, 3', spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, 'Sonlarni tartib bilan vergul bilan ajratib yozing.')),
      check() {
        const v = norm(inp.value).replace(/−/g, '-');
        if (!v) return null;
        const toks = v.replace(/^[[({]|[\])}]$/g, '').split(/[,;\s]+/).filter(Boolean);
        if (toks.some((t) => !/^[+-]?\d+$/.test(t))) return { ok: false, msg: 'Faqat butun sonlarni vergul bilan ajratib yozing.' };
        const got = toks.map(Number), want = ex.key.answer;
        if (got.length !== want.length) return { ok: false, msg: `${want.length} ta son kutilgan, ${got.length} ta yozildi.` };
        return { ok: got.every((x, i) => x === want[i]) };
      },
    };
  };

  // full binary trees (module 13): "." is one vertex, (T1 T2) is T1·T2; the tree must meet key.require
  const TREE_NAMES = { n: 'uchlar soni n(T)', h: 'balandlik h(T)', leaves: 'barglar soni', internal: 'ichki uchlar soni' };
  B.tree_input = function (ex) {
    const R = root.Recursion;
    const inp = h('input', { type: 'text', class: 'mono', placeholder: '((. .) .)', spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, '„.” — bitta uch, (T₁ T₂) — ildiz va ikki qism-daraxt. Masalan: (. .) — 3 ta uch.')),
      check() {
        if (!norm(inp.value)) return null;
        let t;
        try { t = R.tree(inp.value); } catch (e) { return { ok: false, msg: e.message }; }
        const bad = Object.entries(ex.key.require).filter(([k, v]) => t[k] !== v);
        if (bad.length) return { ok: false, msg: bad.map(([k, v]) => `${TREE_NAMES[k]} ${t[k]}, ${v} emas`).join('; ') + '.' };
        return { ok: true };
      },
    };
  };

  // well-formed formulae (module 13): checked by the recursive definition, then against key.require
  const WFF_NAMES = { steps: 'rekursiv qadamlar soni', depth: 'chuqurlik', left: 'chap qavslar soni' };
  B.wff_input = function (ex) {
    const R = root.Recursion;
    const inp = h('input', { type: 'text', class: 'formula', placeholder: ex.key.kind === 'arith' ? '((x + 3) * y)' : '((p ∧ q) → r)', spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, ex.key.kind === 'arith'
        ? 'Har bir amalni qavsga oling: (F + G). Amallar: + - * / ^ (↑).'
        : 'Har bir amalni qavsga oling: (¬E), (E ∧ F). Klaviaturada: ~ yoki ! (¬), & (∧), | (∨), -> (→), <-> (↔).')),
      check() {
        if (!norm(inp.value)) return null;
        const r = R.wff(inp.value, ex.key.kind);
        if (!r.wff) return { ok: false, msg: 'To‘g‘ri tuzilgan formula emas: ' + r.error };
        for (const [k, v] of Object.entries(ex.key.require)) {
          if (k === 'uses') { const miss = v.filter((u) => !inp.value.includes(u) && !(u === '¬' && /[~!]/.test(inp.value)) && !(u === '∧' && inp.value.includes('&')) && !(u === '∨' && inp.value.includes('|')) && !(u === '→' && /(^|[^<])->/.test(inp.value)) && !(u === '↔' && inp.value.includes('<->'))); if (miss.length) return { ok: false, msg: `Formulada ${miss.join(', ')} qatnashishi kerak.` }; } else if (r[k] !== v) return { ok: false, msg: `${WFF_NAMES[k]} ${r[k]}, ${v} emas.` };
        }
        return { ok: true };
      },
    };
  };

  // canonical factorization (module 12): p^e·q·… ; every factor must be prime and the product must be n
  B.factor_input = function (ex) {
    const N = root.NTheory;
    const inp = h('input', { type: 'text', class: 'mono', placeholder: '2^3·5·7', spellcheck: 'false' });
    return {
      el: h('div', {}, inp, h('div', { class: 'hint' }, 'Ko‘paytuvchilarni · yoki * bilan ajrating, darajani ^ bilan yozing: 2^3·5·7.')),
      check() {
        const v = norm(inp.value).replace(/\\cdot|×/g, '·').replace(/\*/g, '·').replace(/\s/g, '').replace(/(\d)[xX](?=\d)/g, '$1·');
        if (!v) return null;
        const exps = new Map();
        for (const tok of v.split('·')) {
          const m = tok.match(/^(\d+)(?:\^\{?(\d+)\}?)?$/);
          if (!m) return { ok: false, msg: `„${tok}” — ko‘paytuvchini p yoki p^e ko‘rinishida yozing.` };
          const p = Number(m[1]), e = m[2] ? Number(m[2]) : 1;
          if (!N.isPrime(p)) return { ok: false, msg: `${p} tub son emas — uni ham ko‘paytuvchilarga ajrating.` };
          exps.set(p, (exps.get(p) || 0) + e);
        }
        let prod = 1;
        for (const [p, e] of exps) prod *= p ** e;
        if (prod !== ex.key.n) return { ok: false, msg: `Ko‘paytma ${prod}, ${ex.key.n} emas.` };
        return { ok: true };
      },
    };
  };

  // predicate logic (module 6): compare truth values over the key's fixed list of finite structures
  function predCheck(val, key) {
    const P = root.PredLogic;
    let node;
    try { node = P.parse(val); } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
    const fv = P.freeVars(node);
    if (fv.length) return { ok: false, msg: `${fv.join(', ')} o'zgaruvchisi kvantor bilan bog'lanmagan.` };
    let sig;
    try { sig = P.signature(node); } catch (e) { return { ok: false, msg: e.message }; }
    const extra = Object.keys(sig.preds).filter((p) => !(p in key.sig.preds));
    if (extra.length) return { ok: false, msg: `Bu masalada ${extra.join(', ')} predikati yo'q.` };
    const wrongArity = Object.keys(sig.preds).filter((p) => sig.preds[p] !== key.sig.preds[p]);
    if (wrongArity.length) return { ok: false, msg: `${wrongArity[0]} predikati ${key.sig.preds[wrongArity[0]]} ta argumentli.` };
    const QN = { ex1: '∃!', all: '∀', ex: '∃', not: '¬', and: '∧', or: '∨', imp: '→', iff: '↔', xor: '⊕' };
    const used = new Set(); (function walk(n) { if (n[0] in QN) used.add(n[0]); (n[0] === 'not' ? [n[1]] : ['all', 'ex', 'ex1'].includes(n[0]) ? [n[2]] : ['and', 'or', 'xor', 'imp', 'iff'].includes(n[0]) ? [n[1], n[2]] : []).forEach(walk); })(node);
    const bad = (key.forbid_ops || []).filter((o) => used.has(o));
    if (bad.length) return { ok: false, msg: `Bu masalada ${bad.map((o) => QN[o] || o).join(', ')} belgisidan foydalanish mumkin emas.` };
    let fp;
    try { fp = P.fingerprint(node, key.sig); } catch (e) { return { ok: false, msg: e.message }; }
    if (fp !== key.fingerprint) return { ok: false };
    if (key.quantifiers) {
      const qs = []; (function walk(n) { if (['all', 'ex', 'ex1'].includes(n[0])) { qs.push(n[0]); walk(n[2]); } else if (n[0] === 'not') walk(n[1]); else if (['and', 'or', 'xor', 'imp', 'iff'].includes(n[0])) { walk(n[1]); walk(n[2]); } })(node);
      if (qs.sort().join() !== key.quantifiers.join()) return { ok: false, msg: 'Qiymatlari mos, lekin kvantorlar tarkibi kutilganidan farq qiladi: masaladagi har bir kvantorni (∀ / ∃) yozing.' };
    }
    if (key.form === 'neg_atoms') {
      const ok = (function f(n) { return n[0] === 'not' ? ['pred', 'rel', 'const'].includes(n[1][0]) : ['all', 'ex', 'ex1'].includes(n[0]) ? f(n[2]) : ['and', 'or', 'xor', 'imp', 'iff'].includes(n[0]) ? f(n[1]) && f(n[2]) : true; })(node);
      if (!ok) return { ok: false, msg: 'Ifoda ekvivalent, lekin inkor belgisi hali kvantor yoki qavs oldida turibdi: uni predikat oldigacha olib kiring.' };
    }
    return { ok: true };
  }

  B.formula_input = function (ex, ctx) {
    let val = '';
    const fi = formulaInput('', (v) => { val = v; }, ex.key.dialect || ctx.dialect);
    if (ex.key.dialect === 'predicate') return { el: fi.el, check() { return norm(val) ? predCheck(val, ex.key) : null; } };
    return {
      el: fi.el,
      check() {
        if (!norm(val)) return null;
        let node;
        try { node = L.parse(val, ctx.dialect); } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
        const extra = L.variables(node).filter((v) => !ex.key.variables.includes(v));
        if (extra.length) return { ok: false, msg: `Bu masalada ${extra.join(', ')} o'zgaruvchisi yo'q.` };
        const bad = (ex.key.forbid_ops || []).filter((o) => opsOf(node).has(o));
        if (bad.length) return { ok: false, msg: `Bu masalada ${bad.map((o) => L.SYM[o] || o).join(', ')} amalidan foydalanish mumkin emas.` };
        if ((ex.key.match || 'equivalent') === 'structure') return { ok: L.sameStructure(node, ex.key.answer, ctx.dialect) };
        const col = L.column(node, ex.key.variables, ctx.dialect).map(L.tv);
        const dc = new Set(ex.key.dont_care_rows || []);
        if (!col.every((v, i) => dc.has(i) || v === ex.key.column[i])) return { ok: false };
        if (ex.key.form) { const p = L.normalFormProblem(node, ex.key.variables, ex.key.form, ctx.dialect); if (p) return { ok: false, msg: 'Qiymatlar to\'g\'ri, lekin ' + p + '.' }; }
        if (ex.key.max_literals != null && L.literalCount(node) > ex.key.max_literals) return { ok: false, msg: `Ifoda ekvivalent, lekin hali soddalashtirish mumkin (ko'pi bilan ${ex.key.max_literals} ta harf qatnashishi kerak).` };
        return { ok: true };
      },
    };
  };

  B.parenthesize = function (ex, ctx) {
    let val = '';
    const fi = formulaInput('', (v) => { val = v; }, ctx.dialect);
    return {
      el: fi.el,
      check() {
        if (!norm(val)) return null;
        try {
          const n = L.parse(val, ctx.dialect);
          if (!L.sameStructure(n, ex.key.structure, ctx.dialect)) return { ok: false };
          // Require explicit brackets: the written form must contain them, not rely on precedence.
          const need = (ex.key.structure.match(/\(/g) || []).length;
          const have = (val.match(/\(/g) || []).length;
          return have >= need ? { ok: true } : { ok: false, msg: 'Tuzilma to\'g\'ri, lekin barcha qavslarni yozing.' };
        } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
      },
    };
  };

  B.assignment_value = function (ex) {
    const name = 'q-' + ex.id;
    const btn = (v, label) => h('label', { class: 'opt' }, h('input', { type: 'radio', name, value: v }), ' ' + label);
    const el = h('div', { class: 'opts inline' }, btn('T', 'T (1)'), btn('F', 'F (0)'));
    return {
      el,
      check() { const c = el.querySelector('input:checked'); if (!c) return null; return { ok: c.value === ex.key.answer }; },
    };
  };

  B.assignment = function (ex, ctx) {
    const env = {};
    const fixed = ex.key.fixed || {};
    const row = h('div', { class: 'assign' });
    ex.variables.forEach((v) => {
      if (v in fixed) { env[v] = fixed[v] === 'T'; row.append(h('span', { class: 'var fixed' }, `${v} = ${fixed[v]}`)); return; }
      env[v] = null;
      const b = h('button', { type: 'button', class: 'var' }, `${v} = ?`);
      b.onclick = () => { env[v] = env[v] === null ? true : !env[v]; b.textContent = `${v} = ${ctx.dialect === 'boolean' ? (env[v] ? 1 : 0) : L.tv(env[v])}`; };
      row.append(b);
    });
    return {
      el: h('div', {}, row, h('div', { class: 'hint' }, 'Qiymatni almashtirish uchun bosing.')),
      check() {
        if (Object.values(env).some((x) => x === null)) return null;
        const results = ex.formulas.map((f) => L.evaluate(f, env, ctx.dialect));
        const ok = results.every(Boolean);
        return { ok, msg: ok ? null : 'Bajarilmagan shart: ' + ex.formulas.filter((_, i) => !results[i]).join(', ') };
      },
    };
  };

  B.truth_table = function (ex, ctx) {
    const k = ex.key, bits = ctx.dialect === 'boolean';
    const table = h('table', { class: 'tt' });
    table.append(h('tr', {}, k.variables.map((v) => h('th', {}, v)), k.columns.map((c) => h('th', {}, c.label))));
    const cells = [];
    k.rows.forEach((r, i) => {
      const tr = h('tr', {}, r.map((x) => h('td', { class: 'given' }, bits ? (x === 'T' ? '1' : '0') : x)));
      k.columns.forEach((c, j) => {
        const b = h('button', { type: 'button', class: 'cell' }, '·');
        b.dataset.v = '';
        b.onclick = () => { b.dataset.v = b.dataset.v === 'T' ? 'F' : 'T'; b.textContent = bits ? (b.dataset.v === 'T' ? '1' : '0') : b.dataset.v; b.classList.remove('bad'); };
        cells.push({ b, want: c.values[i] });
        tr.append(h('td', {}, b));
      });
      table.append(tr);
    });
    return {
      el: h('div', { class: 'scroll' }, table, h('div', { class: 'hint' }, 'Katakni bosib qiymatni tanlang.')),
      check() {
        if (cells.some((c) => !c.b.dataset.v)) return null;
        let wrong = 0;
        cells.forEach((c) => { const bad = c.b.dataset.v !== c.want; c.b.classList.toggle('bad', bad); wrong += bad; });
        return { ok: wrong === 0, msg: wrong ? `${wrong} ta katak noto'g'ri (qizil bilan belgilandi).` : null };
      },
    };
  };

  B.classify = function (ex) {
    const sels = ex.items.map(() => h('select', {}, h('option', { value: '' }, '—'), ex.categories.map((c) => h('option', { value: c }, c))));
    return {
      el: h('table', { class: 'classify' }, ex.items.map((it, i) => h('tr', {}, h('td', { class: 'md' }, it.text), h('td', {}, sels[i])))),
      check() {
        if (sels.some((s) => !s.value)) return null;
        let wrong = 0;
        sels.forEach((s, i) => { const bad = s.value !== ex.key.answers[i]; s.classList.toggle('bad', bad); wrong += bad; });
        return { ok: !wrong, msg: wrong ? `${wrong} ta element noto'g'ri tasniflandi.` : null };
      },
    };
  };

  B.order_steps = function (ex) {
    let order = shuffle(ex.steps.map((_, i) => i), seedOf(ex.id) + (ex.seed || 0));
    const list = h('ol', { class: 'order' });
    const draw = () => {
      list.replaceChildren(...order.map((si, pos) => h('li', { 'data-si': si },
        h('span', { class: 'md' }, ex.steps[si].text || ('$' + (ex.steps[si].latex || ex.steps[si].expr) + '$')),
        h('span', { class: 'mv' },
          h('button', { type: 'button', disabled: pos === 0 ? 'disabled' : null, onclick: () => { [order[pos - 1], order[pos]] = [order[pos], order[pos - 1]]; draw(); } }, '↑'),
          h('button', { type: 'button', disabled: pos === order.length - 1 ? 'disabled' : null, onclick: () => { [order[pos + 1], order[pos]] = [order[pos], order[pos + 1]]; draw(); } }, '↓')))));
      if (root.renderMath) root.renderMath(list);
    };
    draw();
    return { el: list, check() { return { ok: order.every((v, i) => v === ex.key.order[i]) }; } };
  };

  B.equivalence_chain = function (ex, ctx) {
    // Student writes intermediate steps; each consecutive pair must be equivalent and the last must be the target.
    const steps = ex.key.steps, start = steps[0], target = steps[steps.length - 1];
    const box = h('div', { class: 'chain' });
    const lines = [];
    const add = () => { const fi = formulaInput('', () => {}, ctx.dialect); lines.push(fi.input); box.insertBefore(h('div', { class: 'chain-step' }, '≡ ', fi.el), addBtn); };
    const addBtn = h('button', { type: 'button', class: 'secondary', onclick: add }, '+ qadam');
    box.append(h('div', { class: 'chain-step given' }, start), addBtn, h('div', { class: 'chain-step given' }, '≡ ' + target));
    add();
    return {
      el: box,
      check() {
        const exprs = [start, ...lines.map((l) => l.value).filter((v) => norm(v)), target];
        if (exprs.length < 3) return null;
        for (let i = 0; i + 1 < exprs.length; i++) {
          try { if (!L.equivalent(exprs[i], exprs[i + 1], ctx.dialect)) return { ok: false, msg: `${i + 1}-o'tish ekvivalent emas: ${exprs[i]}  ⇏  ${exprs[i + 1]}` }; } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
        }
        return { ok: true };
      },
    };
  };

  B.project = function (ex) {
    return {
      el: h('div', { class: 'project' }, h('div', { class: 'hint' }, 'Baholash mezonlari:'), h('ul', {}, (ex.rubric || []).map((r) => h('li', {}, r))),
        h('textarea', { rows: 5, placeholder: 'Qoralama yoki havola (o\'qituvchi tekshiradi)' })),
      check() { return { ok: true, manual: true }; },
    };
  };

  const LEVELS = { identify: 'Aniqlash', apply: 'Qo\'llash', solve: 'Yechish', error_analysis: 'Xatoni tahlil qilish', transfer: 'Ko\'chirish' };

  // what the student entered, for the proctoring report (values only, no key)
  function rawAnswer(card) {
    return [...card.querySelectorAll('input,select,textarea,button[data-v]')].map((x) => {
      if (x.tagName === 'BUTTON') return x.textContent;
      if (x.type === 'radio' || x.type === 'checkbox') return x.checked ? (x.closest('label') || x).textContent.trim() : null;
      return x.value;
    }).filter((v) => v !== null && v !== '');
  }

  function render(el, ex, ctx) {
    const builder = B[ex.type];
    const head = h('div', { class: 'ex-head' }, h('span', { class: 'badge lvl-' + ex.level }, LEVELS[ex.level] || ex.level), h('span', { class: 'ex-id' }, ex.id));
    const prompt = h('div', { class: 'md prompt' }, ex.prompt);
    const fig = ex.circuit && root.Components ? h('div', { class: 'diagram' }, root.Components.circuitDiagram(ex.circuit, null)) : null;
    if (!builder) { el.append(h('div', { class: 'card ex' }, head, prompt, h('div', { class: 'msg warn' }, `"${ex.type}" turi uchun vidjet yo'q.`))); return; }
    const w = builder(ex, ctx);
    const fb = h('div', { class: 'feedback' });
    const btn = h('button', { type: 'button' }, ctx.exam ? 'Javobni saqlash' : 'Tekshirish');
    btn.onclick = () => {
      const r = w.check();
      if (!r) { fb.className = 'feedback warn'; fb.textContent = 'Avval javobni to\'liq kiriting.'; return; }
      if (ctx.exam) {
        // exam mode: never reveal correctness; keep the raw answer for the teacher's report
        card.querySelectorAll('.should,.bad').forEach((x) => x.classList.remove('should', 'bad'));
        fb.className = 'feedback info';
        fb.replaceChildren(h('div', {}, 'Javob saqlandi. Testni topshirgunga qadar o\'zgartirishingiz mumkin.'));
        if (r.msg && /^Sintaksis/.test(r.msg)) fb.append(h('div', { class: 'detail' }, r.msg));
        card.classList.add('saved');
        if (ctx.onResult) ctx.onResult(ex.id, r.manual ? null : r.ok, rawAnswer(card));
        return;
      }
      fb.className = 'feedback ' + (r.manual ? 'info' : r.ok ? 'ok' : 'bad');
      fb.replaceChildren(h('div', { class: 'md' }, r.manual ? 'Loyiha o\'qituvchi tomonidan baholanadi.' : r.ok ? ex.feedback.correct : ex.feedback.incorrect));
      if (r.msg) fb.append(h('div', { class: 'detail' }, r.msg));
      if (ctx.renderMath) ctx.renderMath(fb);
      if (!r.manual && ctx.onResult) ctx.onResult(ex.id, r.ok);
    };
    const card = h('div', { class: 'card ex', id: ex.id }, head, prompt, fig, w.el, h('div', { class: 'actions' }, btn), fb);
    el.append(card);
    if (ctx.renderMath) ctx.renderMath(card);
  }

  root.Exercises = { render, BUILDERS: B, LEVELS };
})(typeof self !== 'undefined' ? self : this);
