/* Exact rational expressions and claims (module 7) — mirror of tools/lmslib/numexpr.py.
 * Parity with the Python engine is tested in tests/test_numexpr_parity.py.
 * Numbers are exact fractions {n: BigInt, d: BigInt>0}; booleans are JS booleans.
 */
(function (root) {
  'use strict';
  class NumError extends Error {}
  const FUNCS = { sum: 4, prod: 4, abs: 1, floor: 1, ceil: 1, min: 2, max: 2, gcd: 2, mod: 2, prime: 1, square: 1, odd: 1, even: 1, sumsq: 2 };
  const BIG = new Set(['sum', 'prod']);
  const WORDS = { and: '∧', or: '∨', not: '¬' };
  const MAP = { '<=': '≤', '>=': '≥', '!=': '≠', '->': '→', '×': '*', '·': '*', '~': '¬', '&': '∧' };
  const TOK = /\s*(?:(\d+(?:\.\d+)?)|([A-Za-z][A-Za-z]*\d*)|(<=|>=|!=|->|[-+*/^!()=<>,|·×≠≤≥¬∧∨→²³~&]))/y;

  function tokenize(text) {
    const out = []; text = text.trim(); let pos = 0;
    while (pos < text.length) {
      TOK.lastIndex = pos; const m = TOK.exec(text);
      if (!m || TOK.lastIndex === pos) throw new NumError(`tushunarsiz belgi: '${text.slice(pos, pos + 8)}'`);
      pos = TOK.lastIndex;
      if (m[1]) out.push(['NUM', m[1]]);
      else if (m[2]) {
        const w = m[2];
        if (WORDS[w]) out.push(['OP', WORDS[w]]);
        else if (FUNCS[w] !== undefined) out.push(['FUNC', w]);
        else {
          const mm = /^([A-Za-z]+)(\d*)$/.exec(w); const letters = mm[1], digits = mm[2];
          [...letters].forEach((ch, i) => { if (i) out.push(['OP', '*']); out.push(['VAR', ch + (i === letters.length - 1 ? digits : '')]); });
        }
      } else {
        const s = MAP[m[3]] || m[3];
        if (s === '²' || s === '³') out.push(['OP', '^'], ['NUM', s === '²' ? '2' : '3']);
        else out.push(['OP', s]);
      }
    }
    return out;
  }

  function parse(text) {
    const t = tokenize(text); let i = 0;
    const peek = (k = 0) => t[i + k] || ['EOF', ''];
    const is = (ty, v) => peek()[0] === ty && peek()[1] === v;
    const take = (v) => { const tok = peek(); if (v !== undefined && tok[1] !== v) throw new NumError(`'${v}' kutilgan edi, '${tok[1] || 'oxiri'}' topildi`); i++; return tok; };
    const imp = () => { const a = disj(); if (is('OP', '→')) { take(); return ['imp', a, imp()]; } return a; };
    const disj = () => { let a = conj(); while (is('OP', '∨')) { take(); a = ['or', a, conj()]; } return a; };
    const conj = () => { let a = neg(); while (is('OP', '∧')) { take(); a = ['and', a, neg()]; } return a; };
    const neg = () => { if (is('OP', '¬')) { take(); return ['not', neg()]; } return rel(); };
    const rel = () => {
      const a = expr(); const tok = peek();
      if (tok[0] === 'OP' && ['=', '≠', '<', '>', '≤', '≥', '|'].includes(tok[1])) { take(); return ['rel', tok[1], a, expr()]; }
      return a;
    };
    const expr = () => { let a = term(); while (peek()[0] === 'OP' && (peek()[1] === '+' || peek()[1] === '-')) { const op = take()[1]; a = ['bin', op, a, term()]; } return a; };
    const startsPrimary = () => { const tok = peek(); return tok[0] === 'NUM' || tok[0] === 'VAR' || tok[0] === 'FUNC' || (tok[0] === 'OP' && tok[1] === '('); };
    const term = () => {
      let a = factor();
      for (;;) {
        const tok = peek();
        if (tok[0] === 'OP' && (tok[1] === '*' || tok[1] === '/')) { take(); a = ['bin', tok[1], a, factor()]; }
        else if (startsPrimary()) a = ['bin', '*', a, power()];
        else return a;
      }
    };
    const factor = () => { if (is('OP', '-')) { take(); return ['neg', factor()]; } if (is('OP', '+')) { take(); return factor(); } return power(); };
    const power = () => { const a = postfix(); if (is('OP', '^')) { take(); return ['bin', '^', a, factor()]; } return a; };
    const postfix = () => { let a = primary(); while (is('OP', '!')) { take(); a = ['fact', a]; } return a; };
    const primary = () => {
      const tok = take();
      if (tok[0] === 'NUM') { const [ip, fp = ''] = tok[1].split('.'); return ['num', R(BigInt(ip + fp), 10n ** BigInt(fp.length))]; }
      if (tok[0] === 'VAR') return ['var', tok[1]];
      if (tok[0] === 'FUNC') {
        const name = tok[1]; take('('); const args = [imp()];
        while (is('OP', ',')) { take(); args.push(imp()); }
        take(')');
        if (args.length !== FUNCS[name]) throw new NumError(`${name} ${FUNCS[name]} ta argument oladi`);
        if (BIG.has(name)) {
          if (args[0][0] !== 'var') throw new NumError(`${name} ning birinchi argumenti o'zgaruvchi bo'lsin`);
          return ['big', name, args[0][1], args[1], args[2], args[3]];
        }
        return ['call', name, args];
      }
      if (tok[0] === 'OP' && tok[1] === '(') { const n = imp(); take(')'); return n; }
      throw new NumError(`kutilmagan belgi: '${tok[1] || 'oxiri'}'`);
    };
    const n = imp();
    if (peek()[0] !== 'EOF') throw new NumError(`ortiqcha belgi: '${peek()[1]}'`);
    return n;
  }

  // ---- exact rationals
  const babs = (x) => (x < 0n ? -x : x);
  const bgcd = (a, b) => { a = babs(a); b = babs(b); while (b) [a, b] = [b, a % b]; return a; };
  const R = (n, d = 1n) => {
    if (d === 0n) throw new NumError('nolga bo\'lish');
    if (d < 0n) { n = -n; d = -d; }
    const g = bgcd(n, d) || 1n; return { n: n / g, d: d / g };
  };
  const isNum = (v) => v !== null && typeof v === 'object' && typeof v.n === 'bigint';
  const num = (v) => { if (!isNum(v)) throw new NumError('son kutilgan edi'); return v; };
  const int = (v, what = 'butun son') => { num(v); if (v.d !== 1n) throw new NumError(`${what} kutilgan edi`); return v.n; };
  const bool = (v) => { if (typeof v !== 'boolean') throw new NumError('mantiqiy qiymat kutilgan edi'); return v; };
  const add = (a, b) => R(a.n * b.d + b.n * a.d, a.d * b.d);
  const sub = (a, b) => R(a.n * b.d - b.n * a.d, a.d * b.d);
  const mul = (a, b) => R(a.n * b.n, a.d * b.d);
  const div = (a, b) => { if (b.n === 0n) throw new NumError('nolga bo\'lish'); return R(a.n * b.d, a.d * b.n); };
  const cmp = (a, b) => { const x = a.n * b.d - b.n * a.d; return x < 0n ? -1 : x > 0n ? 1 : 0; };
  const floorDiv = (a, b) => { const q = a / b; return (a % b !== 0n && ((a < 0n) !== (b < 0n))) ? q - 1n : q; };
  const isqrt = (n) => { if (n < 2n) return n; let x = BigInt(Math.floor(Math.sqrt(Number(n)))); while (x * x > n) x--; while ((x + 1n) * (x + 1n) <= n) x++; return x; };
  function isPrime(n) {
    if (n < 2n) return false; if (n < 4n) return true; if (n % 2n === 0n) return false;
    for (let d = 3n; d * d <= n; d += 2n) if (n % d === 0n) return false;
    return true;
  }
  function sumsq(x, k) {
    if (x < 0n || k < 0n || x > 100000n || k > 4n) throw new NumError('sumsq: 0 ≤ x ≤ 100000, 0 ≤ k ≤ 4');
    if (k === 0n) return x === 0n;
    const r = isqrt(x);
    for (let a = 0n; a <= r; a++) if (sumsq(x - a * a, k - 1n)) return true;
    return false;
  }
  function pow(a, p) {
    if (babs(p) > 4096n) throw new NumError('daraja ko\'rsatkichi juda katta');
    if (a.n === 0n && p < 0n) throw new NumError('nolga bo\'lish');
    const e = babs(p); const r = R(a.n ** e, a.d ** e);
    return p < 0n ? R(r.d, r.n) : r;
  }
  const toR = (v) => (typeof v === 'boolean' ? v : (isNum(v) ? v : R(BigInt(v))));

  function evaluate(f, env = {}) {
    const node = typeof f === 'string' ? parse(f) : f;
    const e0 = {}; for (const [k, v] of Object.entries(env || {})) e0[k] = toR(v);
    const ev = (n, e) => {
      switch (n[0]) {
        case 'num': return n[1];
        case 'var': if (!(n[1] in e)) throw new NumError(`${n[1]} ning qiymati berilmagan`); return e[n[1]];
        case 'neg': { const a = num(ev(n[1], e)); return R(-a.n, a.d); }
        case 'bin': {
          const a = num(ev(n[2], e)), b = num(ev(n[3], e));
          switch (n[1]) {
            case '+': return add(a, b); case '-': return sub(a, b); case '*': return mul(a, b); case '/': return div(a, b);
            default: return pow(a, int(b, 'butun daraja ko\'rsatkichi'));
          }
        }
        case 'fact': {
          const m = int(ev(n[1], e), 'natural son');
          if (m < 0n || m > 1000n) throw new NumError('faktorial 0..1000 oralig\'ida');
          let r = 1n; for (let i = 2n; i <= m; i++) r *= i; return R(r);
        }
        case 'big': {
          const [, name, v, lo, hi, body] = n;
          const a = int(ev(lo, e)), b = int(ev(hi, e));
          if (b - a > 100000n) throw new NumError('yig\'indi chegarasi juda katta');
          let acc = R(name === 'sum' ? 0n : 1n);
          for (let i = a; i <= b; i++) { const x = num(ev(body, { ...e, [v]: R(i) })); acc = name === 'sum' ? add(acc, x) : mul(acc, x); }
          return acc;
        }
        case 'call': {
          const args = n[2].map((x) => ev(x, e));
          switch (n[1]) {
            case 'abs': { const a = num(args[0]); return R(babs(a.n), a.d); }
            case 'floor': { const a = num(args[0]); return R(floorDiv(a.n, a.d)); }
            case 'ceil': { const a = num(args[0]); return R(-floorDiv(-a.n, a.d)); }
            case 'min': { const a = num(args[0]), b = num(args[1]); return cmp(a, b) <= 0 ? a : b; }
            case 'max': { const a = num(args[0]), b = num(args[1]); return cmp(a, b) >= 0 ? a : b; }
            case 'gcd': return R(bgcd(int(args[0]), int(args[1])));
            case 'mod': { const m = int(args[1]); if (m === 0n) throw new NumError('nolga bo\'lish'); const a = int(args[0]); const mm = babs(m); return R(((a % mm) + mm) % mm); }
            case 'prime': { const a = num(args[0]); return a.d === 1n && isPrime(a.n); }
            case 'square': { const a = num(args[0]); return a.d === 1n && a.n >= 0n && isqrt(a.n) ** 2n === a.n; }
            case 'odd': { const a = int(args[0]); return ((a % 2n) + 2n) % 2n === 1n; }
            case 'even': { const a = int(args[0]); return a % 2n === 0n; }
            case 'sumsq': return sumsq(int(args[0]), int(args[1]));
            default: throw new NumError('unknown function ' + n[1]);
          }
        }
        case 'rel': {
          const a = num(ev(n[2], e)), b = num(ev(n[3], e));
          if (n[1] === '|') {
            if (a.d !== 1n || b.d !== 1n) throw new NumError('bo\'linish faqat butun sonlar uchun');
            return a.n === 0n ? b.n === 0n : b.n % a.n === 0n;
          }
          const c = cmp(a, b);
          return { '=': c === 0, '≠': c !== 0, '<': c < 0, '>': c > 0, '≤': c <= 0, '≥': c >= 0 }[n[1]];
        }
        case 'not': return !bool(ev(n[1], e));
        case 'and': return bool(ev(n[1], e)) && bool(ev(n[2], e));
        case 'or': return bool(ev(n[1], e)) || bool(ev(n[2], e));
        case 'imp': return !bool(ev(n[1], e)) || bool(ev(n[2], e));
        default: throw new NumError('unknown node ' + n[0]);
      }
    };
    return ev(node, e0);
  }

  function freeVars(f) {
    const out = [];
    const walk = (n, bound) => {
      switch (n[0]) {
        case 'var': if (!bound.has(n[1]) && !out.includes(n[1])) out.push(n[1]); break;
        case 'big': walk(n[3], bound); walk(n[4], bound); walk(n[5], new Set([...bound, n[2]])); break;
        case 'neg': case 'fact': case 'not': walk(n[1], bound); break;
        case 'bin': case 'rel': walk(n[2], bound); walk(n[3], bound); break;
        case 'and': case 'or': case 'imp': walk(n[1], bound); walk(n[2], bound); break;
        case 'call': n[2].forEach((a) => walk(a, bound)); break;
        default:
      }
    };
    walk(typeof f === 'string' ? parse(f) : f, new Set());
    return out;
  }

  // JSON-friendly value: integer → Number (or string if huge), fraction → "p/q", bool → bool
  function show(v) {
    if (typeof v === 'boolean') return v;
    if (v.d === 1n) return babs(v.n) <= BigInt(Number.MAX_SAFE_INTEGER) ? Number(v.n) : v.n.toString();
    return `${v.n}/${v.d}`;
  }
  const value = (f, env) => show(evaluate(f, env));
  const holdsRange = (claim, v, lo, hi, env = {}) => { const node = typeof claim === 'string' ? parse(claim) : claim; const out = []; for (let n = lo; n <= hi; n++) out.push(bool(evaluate(node, { ...env, [v]: n }))); return out; };

  const api = { NumError, parse, evaluate, value, show, freeVars, holdsRange, tokenize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NumExpr = api;
})(typeof self !== 'undefined' ? self : this);
