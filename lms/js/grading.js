/* Pure answer checking, shared by the browser (lms/js/exercises.js) and the
 * server (api/_lib/grade.js grades thematic-control answers so test keys never
 * reach the student's browser). No DOM here.
 *
 * Grading.grade(ex, value, dialect) -> {ok, msg?, manual?, wrong?, format?} | null (incomplete)
 * format: true = the answer could not be read at all (e.g. "0xC" for a number); the exam does not
 * store such an answer and shows the message, instead of silently scoring it 0
 *
 * value by exercise type:
 *   mcq, multi                 array of chosen option indices (original order)
 *   true_false                 boolean
 *   assignment_value           'T' | 'F'
 *   assignment                 {var: boolean|null}
 *   truth_table                array of 'T'|'F'|'' per answer cell, row by row
 *   classify                   array of chosen category per item ('' = none)
 *   order_steps                array of step indices in the student's order
 *   equivalence_chain          array of intermediate expressions
 *   project                    text (graded by the teacher)
 *   every other type           the typed string
 */
(function (root) {
  'use strict';
  const isNode = typeof module !== 'undefined' && module.exports;
  // static require() calls so serverless bundlers (Vercel nft) include the engines
  const L = () => (isNode ? require('./logic.js') : root.Logic);
  const P = () => (isNode ? require('./predlogic.js') : root.PredLogic);
  const S = () => (isNode ? require('./sets.js') : root.Sets);
  const N = () => (isNode ? require('./ntheory.js') : root.NTheory);
  const R = () => (isNode ? require('./recursion.js') : root.Recursion);

  const norm = (s) => String(s ?? '').trim().replace(/\s+/g, ' ');
  const str = (v) => (typeof v === 'string' ? v : v == null ? '' : String(v));

  function opsOf(node, acc = new Set()) {
    if (node.op !== 'var' && node.op !== 'const') acc.add(node.op);
    node.args.forEach((a) => opsOf(a, acc));
    return acc;
  }

  const G = {};

  G.mcq = G.multi = function (ex, chosen) {
    if (!Array.isArray(chosen) || !chosen.length) return null;
    chosen = chosen.map(Number);
    const want = ex.key.correct.slice().sort();
    const ok = chosen.length === want.length && chosen.slice().sort().every((v, i) => v === want[i]);
    let msg = null;
    if (!ok) { const o = ex.options[chosen.find((c) => !want.includes(c))]; if (o && o.why) msg = o.why; }
    return { ok, msg };
  };

  G.true_false = (ex, v) => (typeof v !== 'boolean' ? null : { ok: v === ex.key.answer });

  // A plain decimal number (TECH-18): optional sign (also the Unicode minus, a space after it is
  // fine: "- 7"), decimal point or comma (a trailing one too: "5."), digits grouped by spaces in
  // threes (1 000 000). Not accepted: 0x…, 1e3, "1 2".
  const DECIMAL = /^[+-]? ?(?:(?:\d{1,3}(?:[ \u00a0\u202f]\d{3})+|\d+)(?:[.,]\d*)?|[.,]\d+)$/;
  function parseDecimal(v) {
    const t = norm(v).replace(/[−–]/g, '-');
    if (!/\d/.test(t) || !DECIMAL.test(t)) return NaN;
    return Number(t.replace(/[ \u00a0\u202f]/g, '').replace(',', '.'));
  }
  G.numeric = function (ex, v) {
    v = str(v);
    if (!norm(v)) return null;
    const x = parseDecimal(v);
    if (!Number.isFinite(x)) return { ok: false, format: true, msg: 'Sonni oddiy o\'nlik ko\'rinishda yozing (masalan: 12, -3, 2,5).' };
    return { ok: x === Number(ex.key.answer) };
  };

  G.set_input = function (ex, v) {
    v = str(v);
    if (!norm(v)) return null;
    let node, val;
    try { node = S().parse(v); } catch (e) { return { ok: false, format: true, msg: 'Yozuvda xato: ' + e.message }; }
    if (!ex.key.allow_expr) {
      const ops = JSON.stringify(node).match(/"(union|inter|diff|xor|comp|power|prod|builder|card|rel)"/);
      const names = S().setVars(node).filter((n) => n in (ex.key.env || {}));
      if (ops || names.length) return { ok: false, msg: 'Natijani elementlari bilan yozing (amal belgilarisiz).' };
    }
    try { val = S().value(v, ex.key.env || {}); } catch (e) { return { ok: false, msg: e.message }; }
    return { ok: S().show(val) === ex.key.answer };
  };

  G.control_code = (ex, v) => (!norm(v) ? null : { ok: norm(v).toUpperCase() === norm(ex.key.answer).toUpperCase() });

  G.bitwise = (ex, v) => (!norm(v) ? null : { ok: str(v).replace(/\s/g, '') === ex.key.answer.replace(/\s/g, '') });

  G.base_input = function (ex, v) {
    v = norm(v);
    if (!v) return null;
    // (…)_k or (…)ₖ: the written base must be the one asked for (TECH-19)
    const m = v.match(/^\((.*)\)\s*(?:_\{?(\d+)\}?|([₀-₉]+))?$/);
    if (m) {
      const sub = m[2] || (m[3] ? [...m[3]].map((c) => '₀₁₂₃₄₅₆₇₈₉'.indexOf(c)).join('') : null);
      if (sub !== null && Number(sub) !== Number(ex.key.base)) return { ok: false, msg: `Javob ${ex.key.base} asosda so'ralgan, siz ${sub} asosni ko'rsatdingiz.` };
      v = m[1];
    }
    const d = N().clean(v).replace(/^0+(?=.)/, '');
    try { N().fromBase(d, ex.key.base); } catch (e) { return { ok: false, format: true, msg: e.message }; }
    return { ok: d === ex.key.answer };
  };

  G.list_input = function (ex, v) {
    v = norm(v).replace(/−/g, '-');
    if (!v) return null;
    const toks = v.replace(/^[[({]|[\])}]$/g, '').split(/[,;\s]+/).filter(Boolean);
    if (toks.some((t) => !/^[+-]?\d+$/.test(t))) return { ok: false, format: true, msg: 'Faqat butun sonlarni vergul bilan ajratib yozing.' };
    const got = toks.map(Number), want = ex.key.answer;
    if (got.length !== want.length) return { ok: false, msg: `${want.length} ta son kutilgan, ${got.length} ta yozildi.` };
    return { ok: got.every((x, i) => x === want[i]) };
  };

  const TREE_NAMES = { n: 'uchlar soni n(T)', h: 'balandlik h(T)', leaves: 'barglar soni', internal: 'ichki uchlar soni' };
  G.tree_input = function (ex, v) {
    if (!norm(v)) return null;
    let t;
    try { t = R().tree(str(v)); } catch (e) { return { ok: false, msg: e.message }; }
    const bad = Object.entries(ex.key.require).filter(([k, x]) => t[k] !== x);
    if (bad.length) return { ok: false, msg: bad.map(([k, x]) => `${TREE_NAMES[k]} ${t[k]}, ${x} emas`).join('; ') + '.' };
    return { ok: true };
  };

  const WFF_NAMES = { steps: 'rekursiv qadamlar soni', depth: 'chuqurlik', left: 'chap qavslar soni' };
  G.wff_input = function (ex, v) {
    v = str(v);
    if (!norm(v)) return null;
    const r = R().wff(v, ex.key.kind);
    if (!r.wff) return { ok: false, msg: 'To‘g‘ri tuzilgan formula emas: ' + r.error };
    for (const [k, x] of Object.entries(ex.key.require)) {
      if (k === 'uses') {
        const miss = x.filter((u) => !v.includes(u) && !(u === '¬' && /[~!]/.test(v)) && !(u === '∧' && v.includes('&')) && !(u === '∨' && v.includes('|')) && !(u === '→' && /(^|[^<])->/.test(v)) && !(u === '↔' && v.includes('<->')));
        if (miss.length) return { ok: false, msg: `Formulada ${miss.join(', ')} qatnashishi kerak.` };
      } else if (r[k] !== x) return { ok: false, msg: `${WFF_NAMES[k]} ${r[k]}, ${x} emas.` };
    }
    return { ok: true };
  };

  G.factor_input = function (ex, v) {
    v = norm(v).replace(/\\cdot|×/g, '·').replace(/\*/g, '·').replace(/\s/g, '').replace(/(\d)[xX](?=\d)/g, '$1·');
    if (!v) return null;
    const exps = new Map();
    for (const tok of v.split('·')) {
      const m = tok.match(/^(\d+)(?:\^\{?(\d+)\}?)?$/);
      if (!m) return { ok: false, msg: `„${tok}” — ko‘paytuvchini p yoki p^e ko‘rinishida yozing.` };
      const p = Number(m[1]), e = m[2] ? Number(m[2]) : 1;
      if (!N().isPrime(p)) return { ok: false, msg: `${p} tub son emas — uni ham ko‘paytuvchilarga ajrating.` };
      exps.set(p, (exps.get(p) || 0) + e);
    }
    let prod = 1;
    for (const [p, e] of exps) prod *= p ** e;
    if (prod !== ex.key.n) return { ok: false, msg: `Ko‘paytma ${prod}, ${ex.key.n} emas.` };
    return { ok: true };
  };

  function predCheck(val, key) {
    let node;
    try { node = P().parse(val); } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
    const fv = P().freeVars(node);
    if (fv.length) return { ok: false, msg: `${fv.join(', ')} o'zgaruvchisi kvantor bilan bog'lanmagan.` };
    let sig;
    try { sig = P().signature(node); } catch (e) { return { ok: false, msg: e.message }; }
    const extra = Object.keys(sig.preds).filter((p) => !(p in key.sig.preds));
    if (extra.length) return { ok: false, msg: `Bu masalada ${extra.join(', ')} predikati yo'q.` };
    const wrongArity = Object.keys(sig.preds).filter((p) => sig.preds[p] !== key.sig.preds[p]);
    if (wrongArity.length) return { ok: false, msg: `${wrongArity[0]} predikati ${key.sig.preds[wrongArity[0]]} ta argumentli.` };
    const QN = { ex1: '∃!', all: '∀', ex: '∃', not: '¬', and: '∧', or: '∨', imp: '→', iff: '↔', xor: '⊕' };
    const used = new Set(); (function walk(n) { if (n[0] in QN) used.add(n[0]); (n[0] === 'not' ? [n[1]] : ['all', 'ex', 'ex1'].includes(n[0]) ? [n[2]] : ['and', 'or', 'xor', 'imp', 'iff'].includes(n[0]) ? [n[1], n[2]] : []).forEach(walk); })(node);
    const bad = (key.forbid_ops || []).filter((o) => used.has(o));
    if (bad.length) return { ok: false, msg: `Bu masalada ${bad.map((o) => QN[o] || o).join(', ')} belgisidan foydalanish mumkin emas.` };
    let fp;
    try { fp = P().fingerprint(node, key.sig); } catch (e) { return { ok: false, msg: e.message }; }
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

  G.formula_input = function (ex, val, dialect) {
    val = str(val);
    if (!norm(val)) return null;
    if (ex.key.dialect === 'predicate') return predCheck(val, ex.key);
    const Lg = L();
    let node;
    try { node = Lg.parse(val, dialect); } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
    const extra = Lg.variables(node).filter((v) => !ex.key.variables.includes(v));
    if (extra.length) return { ok: false, msg: `Bu masalada ${extra.join(', ')} o'zgaruvchisi yo'q.` };
    const bad = (ex.key.forbid_ops || []).filter((o) => opsOf(node).has(o));
    if (bad.length) return { ok: false, msg: `Bu masalada ${bad.map((o) => Lg.SYM[o] || o).join(', ')} amalidan foydalanish mumkin emas.` };
    if ((ex.key.match || 'equivalent') === 'structure') return { ok: Lg.sameStructure(node, ex.key.answer, dialect) };
    const col = Lg.column(node, ex.key.variables, dialect).map(Lg.tv);
    const dc = new Set(ex.key.dont_care_rows || []);
    if (!col.every((v, i) => dc.has(i) || v === ex.key.column[i])) return { ok: false };
    if (ex.key.form) { const p = Lg.normalFormProblem(node, ex.key.variables, ex.key.form, dialect); if (p) return { ok: false, msg: 'Qiymatlar to\'g\'ri, lekin ' + p + '.' }; }
    if (ex.key.max_literals != null && Lg.literalCount(node) > ex.key.max_literals) return { ok: false, msg: `Ifoda ekvivalent, lekin hali soddalashtirish mumkin (ko'pi bilan ${ex.key.max_literals} ta harf qatnashishi kerak).` };
    return { ok: true };
  };

  // the largest number of binary operators standing side by side in one bracket group
  // (or at the top level), i.e. operators whose grouping comes from precedence alone
  const BIN = new Set(['AND', 'OR', 'IMP', 'IFF', 'XOR', 'NAND', 'NOR']);
  function maxOpsPerGroup(text, dialect) {
    const stack = [0];
    let max = 0;
    for (const [kind] of L().tokenize(text, dialect)) {
      if (kind === 'LP') stack.push(0);
      else if (kind === 'RP') { max = Math.max(max, stack.pop()); if (!stack.length) stack.push(0); }
      else if (BIN.has(kind)) stack[stack.length - 1]++;
    }
    return Math.max(max, ...stack);
  }

  G.parenthesize = function (ex, val, dialect) {
    val = str(val);
    if (!norm(val)) return null;
    try {
      const n = L().parse(val, dialect);
      if (!L().sameStructure(n, ex.key.structure, dialect)) return { ok: false };
      // explicit brackets are required: the written form must contain them, not rely on precedence
      const need = (ex.key.structure.match(/\(/g) || []).length;
      const have = (val.match(/\(/g) || []).length;
      if (have < need) return { ok: false, msg: 'Tuzilma to\'g\'ri, lekin barcha qavslarni yozing.' };
      // ...and in the right places (TECH-20): when the key itself gives every binary operation its
      // own brackets, so must the answer; extra outer brackets cannot stand in for missing inner ones
      if (dialect !== 'boolean' && maxOpsPerGroup(ex.key.structure, dialect) <= 1 && maxOpsPerGroup(val, dialect) > 1) return { ok: false, msg: 'Tuzilma to\'g\'ri, lekin har bir amalni alohida qavsga oling.' };
      return { ok: true };
    } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
  };

  G.assignment_value = (ex, v) => (v !== 'T' && v !== 'F' ? null : { ok: v === ex.key.answer });

  G.assignment = function (ex, env, dialect) {
    if (!env || typeof env !== 'object') return null;
    const fixed = ex.key.fixed || {};
    const e = {};
    for (const v of ex.variables) {
      if (v in fixed) e[v] = fixed[v] === 'T';
      else if (typeof env[v] !== 'boolean') return null;
      else e[v] = env[v];
    }
    const results = ex.formulas.map((f) => L().evaluate(f, e, dialect));
    const ok = results.every(Boolean);
    return { ok, msg: ok ? null : 'Bajarilmagan shart: ' + ex.formulas.filter((_, i) => !results[i]).join(', ') };
  };

  G.truth_table = function (ex, cells) {
    const k = ex.key, want = [];
    k.rows.forEach((_, i) => k.columns.forEach((c) => want.push(c.values[i])));
    if (!Array.isArray(cells) || cells.length !== want.length || cells.some((c) => !c)) return null;
    const wrong = want.map((w, i) => (cells[i] !== w ? i : -1)).filter((i) => i >= 0);
    return { ok: !wrong.length, wrong, msg: wrong.length ? `${wrong.length} ta katak noto'g'ri (qizil bilan belgilandi).` : null };
  };

  G.classify = function (ex, answers) {
    if (!Array.isArray(answers) || answers.length !== ex.items.length || answers.some((a) => !a)) return null;
    const wrong = answers.map((a, i) => (a !== ex.key.answers[i] ? i : -1)).filter((i) => i >= 0);
    return { ok: !wrong.length, wrong, msg: wrong.length ? `${wrong.length} ta element noto'g'ri tasniflandi.` : null };
  };

  G.order_steps = function (ex, order) {
    if (!Array.isArray(order) || order.length !== ex.key.order.length) return null;
    return { ok: order.every((v, i) => Number(v) === ex.key.order[i]) };
  };

  G.equivalence_chain = function (ex, lines, dialect) {
    const steps = ex.key.steps, start = steps[0], target = steps[steps.length - 1];
    const exprs = [start, ...(Array.isArray(lines) ? lines : []).map(str).filter((v) => norm(v)), target];
    if (exprs.length < 3) return null;
    for (let i = 0; i + 1 < exprs.length; i++) {
      try { if (!L().equivalent(exprs[i], exprs[i + 1], dialect)) return { ok: false, msg: `${i + 1}-o'tish ekvivalent emas: ${exprs[i]}  ⇏  ${exprs[i + 1]}` }; } catch (e) { return { ok: false, msg: 'Sintaksis xatosi: ' + e.message }; }
    }
    // when the key has intermediate steps, the answer must make real ones (TECH-21): a step that
    // only repeats the previous expression does not count, and at least one step must differ
    // from both the start and the target
    if (steps.length > 2) {
      const shape = (x) => JSON.stringify(L().parse(x, dialect));
      const sh = exprs.map(shape);
      for (let i = 1; i < sh.length - 1; i++) if (sh[i] === sh[i - 1]) return { ok: false, msg: `${i}-qadam oldingi ifodani takrorlaydi; har qadamda bitta qonunni qo'llang.` };
      if (!sh.slice(1, -1).some((x) => x !== sh[0] && x !== sh[sh.length - 1])) return { ok: false, msg: 'Kamida bitta oraliq almashtirish yozing.' };
    }
    return { ok: true };
  };

  G.project = () => ({ ok: true, manual: true });

  function grade(ex, value, dialect) {
    const g = G[ex.type];
    if (!g) return { ok: false, msg: `"${ex.type}" turi tekshirilmaydi.` };
    try { return g(ex, value, dialect || 'logic'); } catch (e) { return { ok: false, msg: 'Tekshirishda xato: ' + e.message }; }
  }

  // What the student needs to see an exam item: everything except the key and
  // answer-bearing fields. Only the key parts that the widgets draw are kept.
  const KEEP_KEY = { formula_input: ['dialect'], base_input: ['base'], assignment: ['fixed'], tree_input: [], wff_input: ['kind'] };
  // whitelist: anything not listed here (answer, key, source, why, ...) is dropped
  const KEEP = ['id', 'type', 'points', 'prompt', 'variables', 'formula', 'formulas', 'env', 'circuit', 'x', 'y', 'op', 'base', 'n', 'categories', 'shuffle', 'level', 'expect_unique'];
  function publicItem(ex) {
    const out = {};
    for (const k of KEEP) if (k in ex) out[k] = ex[k];
    if (Array.isArray(ex.options)) out.options = ex.options.map((o) => ({ text: o.text }));
    if (Array.isArray(ex.items)) out.items = ex.items.map((o) => ({ text: o.text }));
    if (Array.isArray(ex.steps)) out.steps = ex.steps.map((s) => ({ text: s.text, latex: s.latex, expr: s.expr }));
    const key = {};
    for (const k of KEEP_KEY[ex.type] || []) if (ex.key && k in ex.key) key[k] = ex.key[k];
    if (ex.type === 'truth_table' && ex.key) key.variables = ex.key.variables, key.rows = ex.key.rows, key.columns = ex.key.columns.map((c) => ({ label: c.label }));
    if (ex.type === 'equivalence_chain' && ex.key) key.steps = [ex.key.steps[0], ex.key.steps[ex.key.steps.length - 1]];
    out.key = key;
    return out;
  }

  const api = { grade, publicItem, GRADERS: G };
  if (isNode) module.exports = api;
  else root.Grading = api;
})(typeof self !== 'undefined' ? self : this);
