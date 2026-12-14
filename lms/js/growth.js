/* Growth of functions (module 10) — mirror of tools/lmslib/growth.py (parity: tests/test_growth_parity.py).
 * Values are kept in log space [s, a] = s·e^a, so 10^n or n! at n = 10^200 do not overflow.
 * log = base 2 (the lecture's convention); ln, log10, sqrt, floor, ceil, abs; "n log n" = n·log(n).
 */
(function (root) {
  'use strict';
  class GrowthError extends Error {}
  const LN2 = Math.log(2);
  const FUNCS = ['log10', 'floor', 'sqrt', 'ceil', 'abs', 'log', 'ln'];   // longest first
  const TOK = /\s*(?:(\d+(?:[.,]\d+)?)|([A-Za-z]+)|([-+*/^!()·×√]))/y;

  function tokenize(text) {
    const out = []; text = text.trim(); let pos = 0;
    while (pos < text.length) {
      TOK.lastIndex = pos; const m = TOK.exec(text);
      if (!m || TOK.lastIndex === pos) throw new GrowthError(`tushunarsiz belgi: '${text.slice(pos, pos + 8)}'`);
      pos = TOK.lastIndex;
      if (m[1]) out.push(['NUM', m[1].replace(',', '.')]);
      else if (m[2]) {
        let w = m[2];
        while (w) {
          const f = FUNCS.find((fn) => w.startsWith(fn));
          if (f) { out.push(['FUNC', f]); w = w.slice(f.length); } else if (w[0] === 'n' || w[0] === 'x') { out.push(['VAR', w[0]]); w = w.slice(1); } else throw new GrowthError(`noma‘lum nom: '${m[2]}' (faqat n yoki x, log, ln, sqrt, …)`);
        }
      } else {
        const s = m[3];
        if (s === '√') out.push(['FUNC', 'sqrt']); else out.push(['OP', s === '·' || s === '×' ? '*' : s]);
      }
    }
    return out;
  }
  function parse(text) {
    const t = tokenize(text); let i = 0;
    const peek = () => t[i] || ['EOF', ''];
    const is = (a, b) => peek()[0] === a && peek()[1] === b;
    const take = (v) => { const tok = peek(); if (v !== undefined && tok[1] !== v) throw new GrowthError(`'${v}' kutilgan edi`); i++; return tok; };
    const starts = () => ['NUM', 'VAR', 'FUNC'].includes(peek()[0]) || is('OP', '(');
    function expr() { let a = term(); while (is('OP', '+') || is('OP', '-')) { const op = take()[1]; a = ['bin', op, a, term()]; } return a; }
    function term() {
      let a = unary();
      for (;;) {
        if (is('OP', '*') || is('OP', '/')) { const op = take()[1]; a = ['bin', op, a, unary()]; } else if (starts()) a = ['bin', '*', a, power()]; else return a;
      }
    }
    function unary() { if (is('OP', '-')) { take(); return ['neg', unary()]; } if (is('OP', '+')) { take(); return unary(); } return power(); }
    function power() { const a = postfix(); if (is('OP', '^')) { take(); return ['bin', '^', a, unary()]; } return a; }
    function postfix() { let a = primary(); while (is('OP', '!')) { take(); a = ['fact', a]; } return a; }
    function primary() {
      const tok = take();
      if (tok[0] === 'NUM') return ['num', parseFloat(tok[1])];
      if (tok[0] === 'VAR') return ['var'];
      if (tok[0] === 'FUNC') {
        let arg;
        if (is('OP', '(')) { take(); arg = expr(); take(')'); } else arg = postfix();
        return ['call', tok[1], arg];
      }
      if (tok[0] === 'OP' && tok[1] === '(') { const n = expr(); take(')'); return n; }
      throw new GrowthError(`kutilmagan belgi: '${tok[1] || 'oxiri'}'`);
    }
    const n = expr();
    if (peek()[0] !== 'EOF') throw new GrowthError(`ortiqcha belgi: '${peek()[1]}'`);
    return n;
  }
  const as = (f) => (typeof f === 'string' ? parse(f) : f);
  const ZERO = [0, -Infinity];
  const L = (v) => (v === 0 ? ZERO : [v > 0 ? 1 : -1, Math.log(Math.abs(v))]);
  function real([s, a]) {
    if (s === 0) return 0; if (a > 709) return s * Infinity;
    const v = s * Math.exp(a), r = Math.round(v);
    return Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(v)) ? r : v;   // exp(ln 5) = 4.999… → 5
  }
  function add(p, q) {
    if (p[0] === 0) return q; if (q[0] === 0) return p;
    const [hi, lo] = p[1] >= q[1] ? [p, q] : [q, p]; const d = lo[1] - hi[1];
    if (hi[0] === lo[0]) return [hi[0], hi[1] + Math.log1p(Math.exp(d))];
    if (d === 0) return ZERO;
    return [hi[0], hi[1] + Math.log1p(-Math.exp(d))];
  }
  function lgamma(z) {   // Lanczos (g = 7), z > 0; Stirling series for large z
    if (z > 1e7) return (z - 0.5) * Math.log(z) - z + 0.5 * Math.log(2 * Math.PI) + 1 / (12 * z) - 1 / (360 * z * z * z);
    const c = [0.99999999999980993, 676.5203681218851, -1259.1392167224028, 771.32342877765313, -176.61502916214059, 12.507343278686905, -0.13857109526572012, 9.9843695780195716e-6, 1.5056327351493116e-7];
    if (z < 0.5) return Math.log(Math.PI / Math.abs(Math.sin(Math.PI * z))) - lgamma(1 - z);
    z -= 1; let x = c[0]; for (let i = 1; i < 9; i++) x += c[i] / (z + i);
    const t = z + 7.5; return 0.5 * Math.log(2 * Math.PI) + (z + 0.5) * Math.log(t) - t + Math.log(x);
  }
  function ev(n, x) {
    switch (n[0]) {
      case 'num': return L(n[1]);
      case 'var': return x;
      case 'neg': { const [s, a] = ev(n[1], x); return [-s, a]; }
      case 'fact': {
        const v = real(ev(n[1], x));
        if (v < 0 || v === Infinity) throw new GrowthError('faktorial argumenti manfiy bo‘lmasin');
        const k = Math.floor(v);
        if (k <= 20) { let p = 1; for (let i = 2; i <= k; i++) p *= i; return [1, Math.log(p)]; }
        return [1, lgamma(k + 1)];
      }
      case 'call': {
        const name = n[1], v0 = ev(n[2], x);
        if (name === 'log' || name === 'ln' || name === 'log10') {
          if (v0[0] <= 0) throw new GrowthError(`${name} argumenti musbat bo‘lsin`);
          return L(v0[1] / (name === 'log' ? LN2 : name === 'ln' ? 1 : Math.log(10)));
        }
        if (name === 'sqrt') { if (v0[0] < 0) throw new GrowthError('ildiz ostidagi ifoda manfiy'); return v0[0] === 0 ? v0 : [1, v0[1] / 2]; }
        if (name === 'abs') return [Math.abs(v0[0]), v0[1]];
        const v = real(v0); if (Math.abs(v) > 1e15) return v0;
        return L(name === 'floor' ? Math.floor(v) : Math.ceil(v));
      }
      default: {
        const op = n[1], p = ev(n[2], x), q = ev(n[3], x);
        if (op === '+') return add(p, q);
        if (op === '-') return add(p, [-q[0], q[1]]);
        if (op === '*') return p[0] && q[0] ? [p[0] * q[0], p[1] + q[1]] : ZERO;
        if (op === '/') { if (q[0] === 0) throw new GrowthError('nolga bo‘lish'); return p[0] ? [p[0] * q[0], p[1] - q[1]] : ZERO; }
        const e = real(q);
        if (p[0] === 0) { if (e <= 0) throw new GrowthError('0 ning musbat bo‘lmagan darajasi'); return ZERO; }
        if (p[0] < 0) { if (e !== Math.floor(e) || Math.abs(e) > 1e15) throw new GrowthError('manfiy sonning kasr darajasi'); return [Math.abs(e) % 2 === 1 ? -1 : 1, p[1] * e]; }
        if (!isFinite(e)) throw new GrowthError('daraja juda katta');
        return [1, p[1] * e];
      }
    }
  }
  const lval = (f, x) => ev(as(f), Array.isArray(x) ? x : L(x));
  const value = (f, x) => real(lval(f, x));
  const lnAbs = (f, x) => { const [s, a] = lval(f, x); return s === 0 ? -Infinity : a; };

  function witnessHolds(f0, g0, C, k, rel = 'O') {
    const f = as(f0), g = as(g0);
    if (!(C > 0)) return { holds: false, x: null, reason: 'C musbat bo‘lsin' };
    const base = Math.floor(k), xs = [];
    [1e-6, 1e-3, 0.01, 0.1, 0.25, 0.5, 0.75].forEach((d) => xs.push(k + d));
    for (let i = 1; i <= 200; i++) xs.push(base + i);
    for (let i = 1; i < 60; i++) xs.push(base + i + 0.5);
    for (let e = 3; e <= 200; e++) if (Math.pow(10, e) > k) xs.push(Math.pow(10, e));
    const lc = Math.log(C);
    for (const x of xs) {
      let lf, lg;
      try { lf = lnAbs(f, x); lg = lnAbs(g, x); } catch (err) { if (err instanceof GrowthError) continue; throw err; }
      const ok = rel === 'O' ? lf <= lc + lg + 1e-12 : lf + 1e-12 >= lc + lg;
      if (!ok) return { holds: false, x };
    }
    return { holds: true, x: null };
  }
  const PTS = [1e10, 1e20, 1e50, 1e100, 1e200];
  // exponentials (2^x: ln ≈ 7e199 at 1e200) lose a factor x in double precision; then use e^8, e^16, e^32
  const PTS_EXP = [Math.exp(8), Math.exp(16), Math.exp(32)];
  const ratioLogs = (f, g) => {
    const F = as(f), G = as(g), pairs = PTS.map((x) => [lnAbs(F, x), lnAbs(G, x)]);
    if (pairs.some(([a, b]) => Math.max(Math.abs(a), Math.abs(b)) > 1e12)) return PTS_EXP.map((x) => lnAbs(F, x) - lnAbs(G, x));
    return pairs.map(([a, b]) => a - b);
  };
  // 10^50, 10^100, 10^200 double ln x: a ratio growing like a power of log x keeps its increments,
  // a convergent one (1 + 100/log n) loses at least half of them each step
  const unbounded = (r) => { const n = r.length, d1 = r[n - 2] - r[n - 3], d2 = r[n - 1] - r[n - 2]; return d1 > 0 && d2 > 0.05 && d2 >= 0.75 * d1; };
  const isBigO = (f, g) => !unbounded(ratioLogs(f, g));
  function relation(f, g) { const r = ratioLogs(f, g); if (unbounded(r)) return 'Omega'; if (unbounded(r.map((v) => -v))) return 'O'; return 'Theta'; }
  function minPower(f, lo = -3, hi = 30) { for (let d = lo; d <= hi; d++) if (isBigO(f, `x^(${d})`)) return d; return null; }

  const api = { GrowthError, parse, tokenize, lval, value, witnessHolds, isBigO, relation, minPower, lgamma };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Growth = api;
})(typeof self !== 'undefined' ? self : this);
