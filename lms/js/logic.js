/* Propositional logic / Boolean algebra engine for the browser.
 * Mirror of tools/lmslib/logic.py (same grammar, precedence and row order).
 * Parity is checked by tests/test_logic_parity.py (runs this file under Node).
 *
 * Precedence (logic dialect), highest first:  ¬  >  ∧  >  ∨, ⊕  >  →  >  ↔
 * → and ↔ are right-associative.
 */
(function (root) {
  'use strict';

  class LogicSyntaxError extends Error {}

  const LOGIC_TOKENS = [
    ['IFF', /^(↔|<->|<=>|iff\b)/],
    ['IMP', /^(→|->|=>|implies\b)/],
    ['NAND', /^(↑|nand\b)/],
    ['NOR', /^(↓|nor\b)/],
    ['XOR', /^(⊕|\^|xor\b)/],
    ['AND', /^(∧|&&|&|and\b|·|\*)/],
    ['OR', /^(∨|\|\||\||or\b|\+)/],
    ['NOT', /^(¬|~|!|not\b)/],
    ['LP', /^\(/],
    ['RP', /^\)/],
    ['CONST', /^(T|F|1|0)(?![A-Za-z0-9_])/],
    ['VAR', /^[a-zA-Z][a-zA-Z]*(?:_?\d+)?/],
    ['WS', /^\s+/],
  ];
  const BOOL_TOKENS = [
    ['XOR', /^⊕/],
    ['NAND', /^(\||↑)/],
    ['NOR', /^↓/],
    ['OR', /^\+/],
    ['AND', /^(·|\*|⋅)/],
    ['PRIME', /^('|′|’)/],
    ['NOT', /^(¬|~)/],
    ['LP', /^\(/],
    ['RP', /^\)/],
    ['CONST', /^[01]/],
    ['VAR', /^[a-zA-Z](?:_?\d+)?/],
    ['WS', /^\s+/],
  ];

  function tokenize(text, dialect) {
    const table = dialect === 'boolean' ? BOOL_TOKENS : LOGIC_TOKENS;
    text = text.replace(/[  ]/g, ' ');
    const out = [];
    let pos = 0;
    while (pos < text.length) {
      const rest = text.slice(pos);
      let matched = false;
      for (const [kind, rx] of table) {
        // word-operators must not be the prefix of a longer identifier
        const m = rest.match(rx);
        if (m) {
          if (kind !== 'WS') out.push([kind, m[0]]);
          pos += m[0].length;
          matched = true;
          break;
        }
      }
      if (!matched) throw new LogicSyntaxError(`Noma'lum belgi: '${text[pos]}' (pozitsiya ${pos})`);
    }
    out.push(['EOF', '']);
    return out;
  }

  const N = (op, args = [], extra = {}) => Object.assign({ op, args }, extra);

  function parse(text, dialect = 'logic') {
    const t = tokenize(text, dialect);
    let i = 0;
    const peek = () => t[i][0];
    const take = (kind) => {
      const tok = t[i];
      if (kind && tok[0] !== kind) throw new LogicSyntaxError(`'${kind}' kutilgan edi, '${tok[1] || 'oxir'}' topildi`);
      i++;
      return tok;
    };
    // logic dialect
    function lIff() { const l = lImp(); if (peek() === 'IFF') { take(); return N('iff', [l, lIff()]); } return l; }
    function lImp() { const l = lOr(); if (peek() === 'IMP') { take(); return N('imp', [l, lImp()]); } return l; }
    function lOr() {
      let n = lAnd();
      while (['OR', 'XOR', 'NOR'].includes(peek())) {
        const k = take()[0];
        n = N({ OR: 'or', XOR: 'xor', NOR: 'nor' }[k], [n, lAnd()]);
      }
      return n;
    }
    function lAnd() {
      let n = lNot();
      while (['AND', 'NAND'].includes(peek())) { const k = take()[0]; n = N(k === 'AND' ? 'and' : 'nand', [n, lNot()]); }
      return n;
    }
    function lNot() { if (peek() === 'NOT') { take(); return N('not', [lNot()]); } return lAtom(); }
    function lAtom() {
      const [k, v] = t[i];
      if (k === 'LP') { take(); const n = lIff(); take('RP'); return n; }
      if (k === 'CONST') { take(); return N('const', [], { value: v === 'T' || v === '1' }); }
      if (k === 'VAR') { take(); return N('var', [], { name: v }); }
      throw new LogicSyntaxError(`Kutilmagan belgi: '${v || 'ifoda oxiri'}'`);
    }
    // boolean dialect
    function bSum() {
      let n = bProd();
      while (['OR', 'XOR', 'NAND', 'NOR'].includes(peek())) { const k = take()[0]; n = N({ OR: 'or', XOR: 'xor', NAND: 'nand', NOR: 'nor' }[k], [n, bProd()]); }
      return n;
    }
    function bProd() {
      let n = bPost();
      for (;;) {
        if (peek() === 'AND') { take(); n = N('and', [n, bPost()]); }
        else if (['VAR', 'CONST', 'LP', 'NOT'].includes(peek())) n = N('and', [n, bPost()]);
        else return n;
      }
    }
    function bPost() {
      let n;
      if (peek() === 'NOT') { take(); n = N('not', [bPost()]); } else n = bAtom();
      while (peek() === 'PRIME') { take(); n = N('not', [n]); }
      return n;
    }
    function bAtom() {
      const [k, v] = t[i];
      if (k === 'LP') { take(); const n = bSum(); take('RP'); return n; }
      if (k === 'CONST') { take(); return N('const', [], { value: v === '1' }); }
      if (k === 'VAR') { take(); return N('var', [], { name: v }); }
      throw new LogicSyntaxError(`Kutilmagan belgi: '${v || 'ifoda oxiri'}'`);
    }
    const node = dialect === 'boolean' ? bSum() : lIff();
    if (peek() !== 'EOF') throw new LogicSyntaxError(`Ortiqcha belgi: '${t[i][1]}'`);
    return node;
  }

  const asNode = (f, d) => (typeof f === 'string' ? parse(f, d) : f);

  function evaluate(f, env, dialect = 'logic') {
    const n = asNode(f, dialect);
    switch (n.op) {
      case 'var':
        if (!(n.name in env)) throw new Error(`'${n.name}' o'zgaruvchiga qiymat berilmagan`);
        return !!env[n.name];
      case 'const': return !!n.value;
      case 'not': return !evaluate(n.args[0], env);
    }
    const a = evaluate(n.args[0], env), b = evaluate(n.args[1], env);
    switch (n.op) {
      case 'and': return a && b;
      case 'or': return a || b;
      case 'xor': return a !== b;
      case 'imp': return !a || b;
      case 'iff': return a === b;
      case 'nand': return !(a && b);
      case 'nor': return !(a || b);
    }
    throw new Error(n.op);
  }

  const varKey = (v) => { const m = v.match(/^([a-zA-Z]+)_?(\d*)/); return m ? [m[1], parseInt(m[2] || '0', 10)] : [v, 0]; };
  const cmpVar = (a, b) => { const x = varKey(a), y = varKey(b); return x[0] < y[0] ? -1 : x[0] > y[0] ? 1 : x[1] - y[1]; };

  function variables(f, dialect = 'logic') {
    const n = asNode(f, dialect), seen = [];
    (function walk(x) { if (x.op === 'var' && !seen.includes(x.name)) seen.push(x.name); x.args.forEach(walk); })(n);
    return seen.sort(cmpVar);
  }

  function* assignments(vars, order = 'textbook') {
    const k = vars.length;
    for (let i = 0; i < (1 << k); i++) {
      const env = {};
      vars.forEach((v, j) => {
        const bit = (i >> (k - 1 - j)) & 1;
        env[v] = order === 'textbook' ? bit === 0 : bit === 1; // textbook: T first
      });
      yield env;
    }
  }

  const SYM = { not: '¬', and: '∧', or: '∨', xor: '⊕', imp: '→', iff: '↔', nand: '↑', nor: '↓' };
  const PREC = { iff: 1, imp: 2, or: 3, xor: 3, nor: 3, and: 4, nand: 4, not: 5, var: 6, const: 6 };

  const BPREC = { or: 1, xor: 1, nand: 1, nor: 1, and: 2, not: 3, var: 4, const: 4 };
  const BSYM = { or: ' + ', xor: ' ⊕ ', nand: ' | ', nor: ' ↓ ' };
  // Boolean-algebra notation, parsed back to the same tree by the boolean dialect (mirror of logic.py _bool_str)
  function boolStr(n, fullParens) {
    const binary = (c) => !['var', 'const', 'not'].includes(c.op);
    function s(x) {
      if (x.op === 'var') return x.name;
      if (x.op === 'const') return x.value ? '1' : '0';
      if (x.op === 'not') { const c = x.args[0], inner = s(c); return ['var', 'const', 'not'].includes(c.op) ? inner + "'" : `(${inner})'`; }
      if (!(x.op in BPREC)) throw new Error(`operator ${x.op} has no Boolean-algebra notation`);
      const [l, r] = x.args, p = BPREC[x.op];
      let ls = s(l), rs = s(r);
      if (fullParens || x.op === 'nand' || x.op === 'nor') { if (binary(l)) ls = `(${ls})`; if (binary(r)) rs = `(${rs})`; }
      else {
        if (BPREC[l.op] < p || (BPREC[l.op] === p && l.op !== x.op)) ls = `(${ls})`;
        if (BPREC[r.op] <= p && binary(r)) rs = `(${rs})`;
      }
      if (x.op === 'and') return ls + (l.op === 'const' || r.op === 'const' ? '·' : '') + rs;
      return ls + BSYM[x.op] + rs;
    }
    return s(n);
  }

  function toStr(f, fullParens = false, dialect = 'logic') {
    const n = asNode(f, dialect);
    if (dialect === 'boolean') return boolStr(n, fullParens);
    function s(x, top) {
      if (x.op === 'var') return x.name;
      if (x.op === 'const') return x.value ? 'T' : 'F';
      if (x.op === 'not') {
        const inner = s(x.args[0]);
        if (fullParens && !['var', 'const'].includes(x.args[0].op)) return '¬' + inner;
        return '¬' + (PREC[x.args[0].op] >= PREC.not ? inner : `(${inner})`);
      }
      const [l, r] = x.args, sym = SYM[x.op];
      if (fullParens) { const body = `${s(l)} ${sym} ${s(r)}`; return top ? body : `(${body})`; }
      let ls = s(l), rs = s(r);
      const p = PREC[x.op], ra = x.op === 'imp' || x.op === 'iff';
      const clarify = ['or', 'xor', 'nor'].includes(x.op);
      if (PREC[l.op] < p || (ra && PREC[l.op] === p) || (PREC[l.op] === p && l.op !== x.op) || (clarify && ['and', 'nand'].includes(l.op))) ls = `(${ls})`;
      if (PREC[r.op] < p || (!ra && PREC[r.op] === p) || (PREC[r.op] === p && r.op !== x.op) || (clarify && ['and', 'nand'].includes(r.op))) rs = `(${rs})`;
      return `${ls} ${sym} ${rs}`;
    }
    return s(n, true);
  }

  const key = (n) => JSON.stringify(n);

  function subformulas(f, dialect = 'logic') {
    const n = asNode(f, dialect), out = [], keys = new Set();
    (function walk(x) {
      x.args.forEach(walk);
      if (x.op !== 'var' && x.op !== 'const' && !keys.has(key(x))) { keys.add(key(x)); out.push(x); }
    })(n);
    return out;
  }

  function truthTable(f, vars = null, dialect = 'logic', order = 'textbook') {
    const n = asNode(f, dialect), vs = vars || variables(n), cols = subformulas(n), rows = [];
    for (const env of assignments(vs, order)) rows.push({ env, columns: cols.map((c) => evaluate(c, env)), value: evaluate(n, env) });
    return { variables: vs, columns: cols.map((c) => toStr(c, false, dialect)), columnNodes: cols, rows };
  }

  function column(f, vars, dialect = 'logic', order = 'textbook') {
    const n = asNode(f, dialect), out = [];
    for (const env of assignments(vars, order)) out.push(evaluate(n, env));
    return out;
  }

  function equivalent(f, g, dialect = 'logic') {
    const a = asNode(f, dialect), b = asNode(g, dialect);
    const vs = [...new Set([...variables(a), ...variables(b)])].sort(cmpVar);
    for (const env of assignments(vs)) if (evaluate(a, env) !== evaluate(b, env)) return false;
    return true;
  }
  const isTautology = (f, d = 'logic') => { const n = asNode(f, d); for (const e of assignments(variables(n))) if (!evaluate(n, e)) return false; return true; };
  const isContradiction = (f, d = 'logic') => { const n = asNode(f, d); for (const e of assignments(variables(n))) if (evaluate(n, e)) return false; return true; };

  function satisfyingAssignments(formulas, dialect = 'logic', vars = null) {
    const nodes = formulas.map((f) => asNode(f, dialect));
    const vs = vars || [...new Set(nodes.flatMap((n) => variables(n)))].sort(cmpVar);
    const out = [];
    for (const env of assignments(vs)) if (nodes.every((n) => evaluate(n, env))) out.push(env);
    return out;
  }

  const sameStructure = (f, g, d = 'logic') => key(asNode(f, d)) === key(asNode(g, d));

  function bitwise(x, y, op) {
    const xs = x.replace(/ /g, ''), ys = y.replace(/ /g, '');
    if (xs.length !== ys.length || /[^01]/.test(xs + ys)) throw new Error('bit strings must be equal length and contain only 0/1');
    const fn = { OR: (a, b) => a | b, AND: (a, b) => a & b, XOR: (a, b) => a ^ b }[op.toUpperCase()];
    let k = 0, out = '';
    for (const ch of x) out += ch === ' ' ? ' ' : String(fn(+xs[k], +ys[k++]));
    return out;
  }

  // ---- Boolean-algebra helpers (module 3), mirror of logic.py
  const flatten = (n, op) => (n.op === op ? n.args.flatMap((a) => flatten(a, op)) : [n]);
  const literal = (n) => (n.op === 'var' ? [n.name, true] : n.op === 'not' && n.args[0].op === 'var' ? [n.args[0].name, false] : null);
  const literalCount = (f, d = 'logic') => { const n = asNode(f, d); return (n.op === 'var' ? 1 : 0) + n.args.reduce((a, c) => a + literalCount(c), 0); };
  function normalFormProblem(f, vars, form, dialect = 'boolean') {
    const n = asNode(f, dialect), want = [...vars].sort(cmpVar).join(',');
    const full = (t, op) => { const ls = flatten(t, op).map(literal); return ls.every(Boolean) && ls.map((l) => l[0]).sort(cmpVar).join(',') === want; };
    if (form === 'minterm') return full(n, 'and') ? null : "javob minterm emas: har bir o'zgaruvchi aynan bir marta (o'zi yoki komplementi) qatnashgan ko'paytma bo'lishi kerak";
    if (form === 'maxterm') return full(n, 'or') ? null : "javob maksterm emas: har bir o'zgaruvchi aynan bir marta (o'zi yoki komplementi) qatnashgan yig'indi bo'lishi kerak";
    if (form === 'minterm_sum' || form === 'maxterm_product') {
      const [outer, inner, name] = form === 'minterm_sum' ? ['or', 'and', "mintermlar yig'indisi (DNSh)"] : ['and', 'or', "makstermlar ko'paytmasi (KNSh)"];
      const terms = flatten(n, outer);
      if (!terms.every((t) => full(t, inner))) return `javob ${name} ko'rinishida emas: har bir hadda barcha o'zgaruvchilar bittadan qatnashishi kerak`;
      const keys = terms.map((t) => flatten(t, inner).map(literal).sort((a, b) => cmpVar(a[0], b[0])).map((l) => (l[1] ? '' : '~') + l[0]).join(''));
      if (new Set(keys).size !== keys.length) return "bir xil had ikki marta yozilgan (idempotentlik: x + x = x)";
      return null;
    }
    if (form === 'sop') {
      if (n.op === 'const') return null;
      for (const t of flatten(n, 'or')) {
        const ls = flatten(t, 'and').map(literal);
        if (!ls.every(Boolean)) return "javob ko'paytmalar yig'indisi emas: har bir had literallar ko'paytmasi bo'lishi kerak (qavslarsiz)";
        if (new Set(ls.map((l) => l[0])).size !== ls.length) return "bir hadda bitta o'zgaruvchi ikki marta qatnashgan";
      }
      return null;
    }
    throw new Error('unknown form ' + form);
  }

  // ---------------------------------------------------------------- minimisation (Karnaugh / Quine–McCluskey)
  const bin = (i, n) => i.toString(2).padStart(n, '0');
  function onesIndex(f, vars, dialect = 'boolean') {
    const nd = asNode(f, dialect), n = vars.length, out = [];
    for (let i = 0; i < 2 ** n; i++) {
      const env = {}; vars.forEach((v, k) => { env[v] = ((i >> (n - 1 - k)) & 1) === 1; });
      if (evaluate(nd, env, dialect)) out.push(i);
    }
    return out;
  }
  function combine(a, b) {
    const d = []; for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) d.push(i);
    if (d.length === 1 && a[d[0]] !== '-' && b[d[0]] !== '-') return a.slice(0, d[0]) + '-' + a.slice(d[0] + 1);
    return null;
  }
  const covers = (p, m, n) => { const b = bin(m, n); for (let i = 0; i < n; i++) if (p[i] !== '-' && p[i] !== b[i]) return false; return true; };
  const patternLiterals = (p) => [...p].filter((c) => c !== '-').length;
  const patternTerm = (p, vars) => vars.map((v, i) => (p[i] === '-' ? '' : v + (p[i] === '1' ? '' : "'"))).join('') || '1';
  function primeImplicants(ones, n, dc = []) {
    let cur = new Set([...ones, ...dc].map((i) => bin(i, n)));
    const primes = new Set();
    while (cur.size) {
      const nxt = new Set(), used = new Set(), lst = [...cur].sort();
      for (let i = 0; i < lst.length; i++) for (let j = i + 1; j < lst.length; j++) {
        const c = combine(lst[i], lst[j]); if (c) { nxt.add(c); used.add(lst[i]); used.add(lst[j]); }
      }
      lst.forEach((x) => { if (!used.has(x)) primes.add(x); });
      cur = nxt;
    }
    return [...primes].filter((p) => ones.some((m) => covers(p, m, n))).sort();
  }
  function essentialPrimes(primes, ones, n) {
    const ess = [];
    for (const m of ones) { const c = primes.filter((p) => covers(p, m, n)); if (c.length === 1 && !ess.includes(c[0])) ess.push(c[0]); }
    return ess.sort();
  }
  function minimalCovers(ones, n, dc = []) {
    if (!ones.length) return [[]];
    const primes = primeImplicants(ones, n, dc), ess = essentialPrimes(primes, ones, n);
    const restM = ones.filter((m) => !ess.some((p) => covers(p, m, n))), restP = primes.filter((p) => !ess.includes(p));
    let best = null, sols = [];
    const cmp = (a, b) => (a[0] - b[0]) || (a[1] - b[1]);
    for (let k = 0; k <= restP.length; k++) {
      const rec = (start, combo) => {
        if (combo.length === k) {
          if (restM.every((m) => combo.some((p) => covers(p, m, n)))) {
            const cov = [...ess, ...combo].sort(), cost = [cov.reduce((a, p) => a + patternLiterals(p), 0), cov.length];
            if (!best || cmp(cost, best) < 0) { best = cost; sols = [cov]; } else if (cmp(cost, best) === 0) sols.push(cov);
          }
          return;
        }
        for (let i = start; i < restP.length; i++) rec(i + 1, [...combo, restP[i]]);
      };
      rec(0, []);
    }
    return sols;
  }
  function minimalSop(f, vars, dialect = 'boolean', dc = []) {
    const n = vars.length, ones = onesIndex(f, vars, dialect).filter((m) => !dc.includes(m));
    const primes = primeImplicants(ones, n, dc), covs = minimalCovers(ones, n, dc);
    return { ones, primes, essential: essentialPrimes(primes, ones, n), covers: covs,
      min_literals: covs[0].reduce((a, p) => a + patternLiterals(p), 0), min_terms: covs[0].length,
      expressions: covs.map((c) => c.map((p) => patternTerm(p, vars)).join(' + ') || '0') };
  }

  const tv = (b) => (b ? 'T' : 'F');

  const api = { LogicSyntaxError, tokenize, parse, evaluate, variables, assignments, toStr, subformulas, truthTable, column,
    equivalent, isTautology, isContradiction, satisfyingAssignments, sameStructure, bitwise, tv, SYM,
    literalCount, normalFormProblem, onesIndex, primeImplicants, essentialPrimes, minimalCovers, minimalSop, patternTerm, covers };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Logic = api;
})(typeof self !== 'undefined' ? self : this);
