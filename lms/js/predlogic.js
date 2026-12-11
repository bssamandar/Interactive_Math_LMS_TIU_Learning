/* Predicate logic engine for the browser (module 6: predikatlar va kvantorlar).
 * Mirror of tools/lmslib/predlogic.py — same grammar, evaluation and fingerprint
 * structures. Parity is checked by tests/test_predlogic_parity.py (runs this file under Node).
 *
 * Quantifiers bind tighter than connectives (∀x P(x) ∧ Q(x) = (∀x P(x)) ∧ Q(x));
 * ¬ ∀ ∃ ∃!  >  ∧  >  ∨, ⊕  >  →  >  ↔ ; → and ↔ right-associative.
 */
(function (root) {
  'use strict';

  class PredSyntaxError extends Error {}

  const TOKENS = [
    ['WS', '\\s+'],
    ['EX1', '∃!|\\bexists!'],
    ['ALL', '∀|\\bforall\\b'],
    ['EX', '∃|\\bexists\\b'],
    ['IFF', '↔|<->|⇔'],
    ['IMP', '→|->|⇒'],
    ['NE', '≠|!='],
    ['LE', '≤|<='],
    ['GE', '≥|>='],
    ['LT', '<'],
    ['GT', '>'],
    ['EQ', '='],
    ['NOT', '¬|~|!'],
    ['AND', '∧|&'],
    ['OR', '∨|\\|'],
    ['XOR', '⊕'],
    ['PRED', '[A-Z][0-9]*(?=\\s*\\()'],
    ['TRUE', '⊤|\\bT\\b'],
    ['FALSE', '⊥|\\bF\\b'],
    ['NUM', '\\d+(?:\\.\\d+)?'],
    ['VAR', '[a-z][0-9]*'],
    ['PLUS', '\\+'],
    ['MINUS', '-|−'],
    ['TIMES', '\\*|·|⋅'],
    ['DIV', '/'],
    ['POW', '\\^'],
    ['SQ', '²'],
    ['LP', '\\('],
    ['RP', '\\)'],
    ['COMMA', ','],
  ];
  const RX = new RegExp(TOKENS.map(([, p]) => `(${p})`).join('|'), 'y');
  const ARITH = new Set(['PLUS', 'MINUS', 'TIMES', 'DIV', 'POW', 'SQ']);
  const REL = { EQ: '=', NE: '≠', LT: '<', GT: '>', LE: '≤', GE: '≥' };

  function tokenize(text) {
    const out = [];
    let i = 0;
    while (i < text.length) {
      RX.lastIndex = i;
      const m = RX.exec(text);
      if (!m) throw new PredSyntaxError(`tushunarsiz belgi: '${text[i]}'`);
      const k = m.slice(1).findIndex((g) => g !== undefined);
      if (TOKENS[k][0] !== 'WS') out.push([TOKENS[k][0], m[0]]);
      i = RX.lastIndex;
    }
    out.push(['END', '']);
    return out;
  }

  class Parser {
    constructor(text) { this.t = tokenize(text); this.i = 0; }
    peek(k = 0) { return this.t[this.i + k][0]; }
    take(kind) {
      const tok = this.t[this.i];
      if (kind && tok[0] !== kind) throw new PredSyntaxError(`kutilgan: ${kind}, topildi: ${tok[1] || 'oxir'}`);
      this.i++;
      return tok;
    }
    formula() { return this.iff(); }
    iff() { const a = this.imp(); if (this.peek() === 'IFF') { this.take(); return ['iff', a, this.iff()]; } return a; }
    imp() { const a = this.disj(); if (this.peek() === 'IMP') { this.take(); return ['imp', a, this.imp()]; } return a; }
    disj() {
      let a = this.conj();
      while (this.peek() === 'OR' || this.peek() === 'XOR') { const op = this.take()[0] === 'OR' ? 'or' : 'xor'; a = [op, a, this.conj()]; }
      return a;
    }
    conj() { let a = this.unary(); while (this.peek() === 'AND') { this.take(); a = ['and', a, this.unary()]; } return a; }
    unary() {
      const k = this.peek();
      if (k === 'NOT') { this.take(); return ['not', this.unary()]; }
      if (k === 'ALL' || k === 'EX' || k === 'EX1') {
        this.take();
        const v = this.take('VAR')[1];
        const q = { ALL: 'all', EX: 'ex', EX1: 'ex1' }[k];
        if (this.peek() in REL) {
          const op = REL[this.take()[0]];
          const bound = ['rel', op, ['var', v], this.term()];
          const body = this.unary();
          return q === 'all' ? ['all', v, ['imp', bound, body]] : [q, v, ['and', bound, body]];
        }
        return [q, v, this.unary()];
      }
      return this.atom();
    }
    atom() {
      const k = this.peek();
      if (k === 'TRUE') { this.take(); return ['const', true]; }
      if (k === 'FALSE') { this.take(); return ['const', false]; }
      if (k === 'PRED') {
        const name = this.take()[1];
        this.take('LP');
        const args = [this.term()];
        while (this.peek() === 'COMMA') { this.take(); args.push(this.term()); }
        this.take('RP');
        return ['pred', name, args];
      }
      if (k === 'LP') {
        const save = this.i;
        this.take();
        try {
          const f = this.formula();
          this.take('RP');
          if (!(this.peek() in REL) && !ARITH.has(this.peek())) return f;
        } catch (e) { if (!(e instanceof PredSyntaxError)) throw e; }
        this.i = save;
      }
      const save = this.i;
      const t = this.term();
      if (this.peek() in REL) { const op = REL[this.take()[0]]; return ['rel', op, t, this.term()]; }
      if (t[0] === 'var' && this.i === save + 1) return ['pred', t[1], []];
      throw new PredSyntaxError('taqqoslash belgisi (=, <, …) kutilgan');
    }
    term() {
      let a = this.prod();
      while (this.peek() === 'PLUS' || this.peek() === 'MINUS') { const op = this.take()[0] === 'PLUS' ? '+' : '-'; a = ['op', op, a, this.prod()]; }
      return a;
    }
    prod() {
      let a = this.signed();
      for (;;) {
        const k = this.peek();
        if (k === 'TIMES' || k === 'DIV') { const op = this.take()[0] === 'TIMES' ? '*' : '/'; a = ['op', op, a, this.signed()]; }
        else if (k === 'NUM' || k === 'VAR' || (k === 'LP' && this.lpIsTerm())) a = ['op', '*', a, this.power()];
        else return a;
      }
    }
    lpIsTerm() {
      const save = this.i;
      try { this.take('LP'); this.term(); this.take('RP'); return true; } catch (e) { if (!(e instanceof PredSyntaxError)) throw e; return false; } finally { this.i = save; }
    }
    signed() { if (this.peek() === 'MINUS') { this.take(); return ['neg', this.signed()]; } return this.power(); }
    power() {
      const a = this.base();
      if (this.peek() === 'SQ') { this.take(); return ['op', '^', a, ['num', 2]]; }
      if (this.peek() === 'POW') { this.take(); return ['op', '^', a, this.signed()]; }
      return a;
    }
    base() {
      const [k, s] = this.t[this.i];
      if (k === 'NUM') { this.take(); return ['num', Number(s)]; }
      if (k === 'VAR') { this.take(); return ['var', s]; }
      if (k === 'LP') { this.take(); const a = this.term(); this.take('RP'); return a; }
      throw new PredSyntaxError(`son yoki o'zgaruvchi kutilgan, topildi: ${s || 'oxir'}`);
    }
  }

  function parse(text) {
    if (typeof text !== 'string' || !text.trim()) throw new PredSyntaxError("bo'sh ifoda");
    const p = new Parser(text);
    const f = p.formula();
    if (p.peek() !== 'END') throw new PredSyntaxError(`ortiqcha belgi: ${p.t[p.i][1]}`);
    return f;
  }
  const as = (f) => (typeof f === 'string' ? parse(f) : f);
  const BIN = new Set(['and', 'or', 'xor', 'imp', 'iff']);
  const Q = new Set(['all', 'ex', 'ex1']);

  function freeVars(f) {
    f = as(f);
    const out = [];
    const term = (t, bound) => {
      if (t[0] === 'var') { if (!bound.has(t[1]) && !out.includes(t[1])) out.push(t[1]); }
      else if (t[0] === 'op') { term(t[2], bound); term(t[3], bound); }
      else if (t[0] === 'neg') term(t[1], bound);
    };
    const walk = (n, bound) => {
      const k = n[0];
      if (Q.has(k)) walk(n[2], new Set([...bound, n[1]]));
      else if (k === 'not') walk(n[1], bound);
      else if (BIN.has(k)) { walk(n[1], bound); walk(n[2], bound); }
      else if (k === 'pred') n[2].forEach((a) => term(a, bound));
      else if (k === 'rel') { term(n[2], bound); term(n[3], bound); }
    };
    walk(f, new Set());
    return out;
  }

  function sortObj(o) { const r = {}; Object.keys(o).sort().forEach((k) => { r[k] = o[k]; }); return r; }

  function signature(f) {
    f = as(f);
    const preds = {};
    let arith = false;
    const walk = (n) => {
      const k = n[0];
      if (Q.has(k)) walk(n[2]);
      else if (k === 'not') walk(n[1]);
      else if (BIN.has(k)) { walk(n[1]); walk(n[2]); }
      else if (k === 'pred') {
        if (n[1] in preds && preds[n[1]] !== n[2].length) throw new PredSyntaxError(`${n[1]} predikati turli sondagi argument bilan ishlatilgan`);
        preds[n[1]] = n[2].length;
      } else if (k === 'rel') arith = true;
    };
    walk(f);
    return { preds: sortObj(preds), arith };
  }

  function termVal(t, env) {
    const k = t[0];
    if (k === 'num') return t[1];
    if (k === 'var') {
      if (!(t[1] in env)) throw new PredSyntaxError(`${t[1]} o'zgaruvchisi bog'lanmagan (kvantor yo'q)`);
      return env[t[1]];
    }
    if (k === 'neg') return -termVal(t[1], env);
    const a = termVal(t[2], env), b = termVal(t[3], env);
    switch (t[1]) {
      case '+': return a + b;
      case '-': return a - b;
      case '*': return a * b;
      case '/': return b === 0 ? NaN : a / b;
      default: { const r = a ** b; return Number.isFinite(r) ? r : NaN; }
    }
  }
  function rel(op, a, b) {
    switch (op) {
      case '=': return a === b;
      case '≠': return a !== b;
      case '<': return a < b;
      case '>': return a > b;
      case '≤': return a <= b;
      default: return a >= b;
    }
  }

  function evaluate(f, domain, preds = {}, env0 = {}) {
    f = as(f);
    const ev = (n, env) => {
      switch (n[0]) {
        case 'const': return n[1];
        case 'not': return !ev(n[1], env);
        case 'and': return ev(n[1], env) && ev(n[2], env);
        case 'or': return ev(n[1], env) || ev(n[2], env);
        case 'xor': return ev(n[1], env) !== ev(n[2], env);
        case 'imp': return !ev(n[1], env) || ev(n[2], env);
        case 'iff': return ev(n[1], env) === ev(n[2], env);
        case 'all': return domain.every((d) => ev(n[2], { ...env, [n[1]]: d }));
        case 'ex': return domain.some((d) => ev(n[2], { ...env, [n[1]]: d }));
        case 'ex1': return domain.filter((d) => ev(n[2], { ...env, [n[1]]: d })).length === 1;
        case 'pred':
          if (!(n[1] in preds)) throw new PredSyntaxError(`${n[1]} predikati aniqlanmagan`);
          return !!preds[n[1]](...n[2].map((a) => termVal(a, env)));
        case 'rel': return rel(n[1], termVal(n[2], env), termVal(n[3], env));
        default: throw new PredSyntaxError('noma\'lum tugun ' + n[0]);
      }
    };
    return ev(f, { ...env0 });
  }

  function define(defs) {
    const out = {};
    Object.entries(defs || {}).forEach(([name, d]) => {
      const node = parse(d.def), args = d.args;
      out[name] = (...vals) => evaluate(node, [], {}, Object.fromEntries(args.map((a, i) => [a, vals[i]])));
    });
    return out;
  }
  const value = (f, domain, defs, env) => evaluate(f, domain, define(defs), env);

  // ---------------------------------------------------------------- fingerprints
  const STRUCT_DOMAINS = [[0], [0, 1], [0, 1, 2]];
  const ARITH_DOMAINS = [[-3, -2, -1, 0, 1, 2, 3], [1, 2, 3, 4], [-4, -3, -2, -1], [0, 1], [2, 3, 4, 5], [-1, 0],
    [-2], [0], [1], [3], [-1.5, -0.5, 0.5, 1.5], [0.5, 2], [-2, 2], [1, 3, 5]];
  const MAX_ENUM_BITS = 8, SAMPLES = 64, ARITH_SAMPLES = 8;

  // seed arithmetic is done with BigInt to match Python's unbounded ints exactly
  function xorshift(seed) {
    let x = Number(BigInt(seed) & 0xFFFFFFFFn) || 0x9E3779B9;
    x >>>= 0;
    return () => {
      x ^= x << 13; x >>>= 0;
      x ^= x >>> 17; x >>>= 0;
      x ^= x << 5; x >>>= 0;
      return (x >>> 7) & 1;
    };
  }
  function tuples(n, arity) {
    let out = [[]];
    for (let k = 0; k < arity; k++) out = out.flatMap((t) => Array.from({ length: n }, (_, i) => [...t, i]));
    return out;
  }
  function interpretations(sigPreds, domain, sample, seed) {
    const n = domain.length;
    const slots = Object.entries(sigPreds).flatMap(([p, a]) => tuples(n, a).map((t) => [p, t]));
    const bits = slots.length;
    let masks;
    if (bits <= MAX_ENUM_BITS) masks = Array.from({ length: 2 ** bits }, (_, m) => Array.from({ length: bits }, (_, i) => (m >> i) & 1));
    else {
      const g = xorshift(BigInt(seed) * 2654435761n + BigInt(bits));
      masks = Array.from({ length: sample }, () => Array.from({ length: bits }, () => g()));
    }
    return masks.map((mask) => {
      const tables = Object.fromEntries(Object.keys(sigPreds).map((p) => [p, new Set()]));
      slots.forEach(([p, t], i) => { if (mask[i]) tables[p].add(t.map((j) => domain[j]).join('|')); });
      return Object.fromEntries(Object.entries(tables).map(([p, tab]) => [p, (...a) => tab.has(a.join('|'))]));
    });
  }
  function structures(sig) {
    const out = [];
    const np = Object.keys(sig.preds).length;
    if (np || !sig.arith) STRUCT_DOMAINS.forEach((d, k) => interpretations(sig.preds, d, SAMPLES, k + 1).forEach((p) => out.push([d, p])));
    if (sig.arith) ARITH_DOMAINS.forEach((d, k) => interpretations(sig.preds, d, np ? ARITH_SAMPLES : 1, 101 + k).forEach((p) => out.push([d, p])));
    return out;
  }
  function fingerprint(f, sig) {
    f = as(f);
    const fv = freeVars(f);
    if (fv.length) throw new PredSyntaxError(`bog'lanmagan o'zgaruvchi: ${fv.join(', ')}`);
    sig = sig || signature(f);
    return structures(sig).map(([d, p]) => (evaluate(f, d, p) ? 'T' : 'F')).join('');
  }
  function mergeSig(a, b) {
    const preds = { ...a.preds };
    Object.entries(b.preds).forEach(([k, v]) => {
      if (k in preds && preds[k] !== v) throw new PredSyntaxError(`${k} predikati turli sondagi argument bilan ishlatilgan`);
      preds[k] = v;
    });
    return { preds: sortObj(preds), arith: a.arith || b.arith };
  }
  function equivalent(f, g) {
    f = as(f); g = as(g);
    const sig = mergeSig(signature(f), signature(g));
    return fingerprint(f, sig) === fingerprint(g, sig);
  }

  // ---------------------------------------------------------------- display
  const PREC = { iff: 1, imp: 2, or: 3, xor: 3, and: 4 };
  const SYM = { iff: ' ↔ ', imp: ' → ', or: ' ∨ ', xor: ' ⊕ ', and: ' ∧ ' };
  const fmtNum = (v) => (Number.isInteger(v) ? String(v) : String(v));
  function tstr(t, ctx = 0) {
    if (t[0] === 'num') return fmtNum(t[1]);
    if (t[0] === 'var') return t[1];
    if (t[0] === 'neg') return '-' + tstr(t[1], 3);
    const p = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 }[t[1]];
    const s = tstr(t[2], p) + { '+': ' + ', '-': ' - ', '*': '·', '/': '/', '^': '^' }[t[1]] + tstr(t[3], p + ('-/^'.includes(t[1]) ? 1 : 0));
    return p < ctx ? `(${s})` : s;
  }
  function toStr(f, ctx = 0) {
    f = as(f);
    const k = f[0];
    if (k === 'const') return f[1] ? 'T' : 'F';
    if (k === 'pred') return f[1] + (f[2].length ? `(${f[2].map((a) => tstr(a)).join(', ')})` : '');
    if (k === 'rel') return `${tstr(f[2])} ${f[1]} ${tstr(f[3])}`;
    if (k === 'not') { const inner = toStr(f[1], 9); return '¬' + (f[1][0] === 'rel' ? `(${inner})` : inner); }
    if (Q.has(k)) {
      const q = { all: '∀', ex: '∃', ex1: '∃!' }[k], body = f[2];
      let inner = toStr(body, 9);
      if (body[0] === 'rel') inner = `(${inner})`;
      return Q.has(body[0]) ? `${q}${f[1]}${inner}` : `${q}${f[1]} ${inner}`;
    }
    const p = PREC[k], ra = k === 'imp' || k === 'iff';
    const s = toStr(f[1], p + (ra ? 1 : 0)) + SYM[k] + toStr(f[2], p + (ra ? 0 : 1));
    return p < ctx || ctx === 9 ? `(${s})` : s;
  }
  function subst(n, v, d) {
    const term = (t) => (t[0] === 'var' && t[1] === v ? ['num', d] : t[0] === 'op' ? ['op', t[1], term(t[2]), term(t[3])] : t[0] === 'neg' ? ['neg', term(t[1])] : t);
    const k = n[0];
    if (Q.has(k)) return n[1] === v ? n : [k, n[1], subst(n[2], v, d)];
    if (k === 'not') return ['not', subst(n[1], v, d)];
    if (BIN.has(k)) return [k, subst(n[1], v, d), subst(n[2], v, d)];
    if (k === 'pred') return ['pred', n[1], n[2].map(term)];
    if (k === 'rel') return ['rel', n[1], term(n[2]), term(n[3])];
    return n;
  }
  function expand(f, domain) {
    f = as(f);
    if (f[0] !== 'all' && f[0] !== 'ex') return toStr(f);
    return domain.map((d) => toStr(subst(f[2], f[1], d), 9)).join(f[0] === 'all' ? ' ∧ ' : ' ∨ ');
  }

  const api = { PredSyntaxError, parse, evaluate, toStr, freeVars, signature, fingerprint, equivalent, value, define,
    expand, subst, structures, mergeSig, STRUCT_DOMAINS, ARITH_DOMAINS };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.PredLogic = api;
})(typeof self !== 'undefined' ? self : this);
