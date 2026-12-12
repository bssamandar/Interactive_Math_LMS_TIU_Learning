/* Integer representations, binary arithmetic, primes and gcd of module 12 — mirror of
 * tools/lmslib/ntheory.py (parity: tests/test_ntheory_parity.py). Integers stay below 2^53;
 * modexp works with BigInt.
 */
(function (root) {
  'use strict';
  class NTError extends Error {}
  const DIG = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const LIMIT = 2 ** 53;

  function int(x, name = 'son') {
    let v;
    if (typeof x === 'number' && Number.isInteger(x)) v = x;
    else if (typeof x === 'string' && /^[+-]?\d+$/.test(x.trim().replace(/−/g, '-').replace(/ /g, ''))) v = Number(x.trim().replace(/−/g, '-').replace(/ /g, ''));
    else throw new NTError(`${name} butun son bo'lishi kerak: ${JSON.stringify(x)}`);
    if (Math.abs(v) >= LIMIT) throw new NTError(`${name} juda katta`);
    return v;
  }
  function nonneg(x, name = 'son') { const v = int(x, name); if (v < 0) throw new NTError(`${name} manfiy bo'lmasligi kerak`); return v; }
  function pos(x, name = 'son') { const v = int(x, name); if (v <= 0) throw new NTError(`${name} musbat bo'lishi kerak`); return v; }
  function base(b) { b = int(b, 'asos'); if (b < 2 || b > 36) throw new NTError("asos 2 … 36 oralig'ida bo'lishi kerak"); return b; }
  const fdiv = (a, b) => Math.floor(a / b);
  function clean(s) { return String(s).toUpperCase().replace(/[   _\t]/g, ''); }

  function fromBase(s, b) {
    b = base(b); s = clean(s);
    if (!s) throw new NTError("raqamlar yo'q");
    let v = 0;
    for (const ch of s) {
      const d = DIG.indexOf(ch);
      if (d < 0 || d >= b) throw new NTError(`'${ch}' — ${b} asosli raqam emas`);
      v = v * b + d;
      if (v >= LIMIT) throw new NTError('son juda katta');
    }
    return v;
  }
  function toBase(n, b) {
    n = nonneg(n); b = base(b);
    if (n === 0) return { digits: '0', steps: [] };
    const steps = [], out = [];
    let q = n;
    while (q !== 0) { steps.push({ q: fdiv(q, b), r: q % b }); out.push(DIG[q % b]); q = fdiv(q, b); }
    return { digits: out.reverse().join(''), steps };
  }
  function convert(s, from, to) { return toBase(fromBase(s, from), to).digits; }
  function groups(s, k) {
    s = clean(s); k = pos(k, 'blok');
    if (!s || /[^01]/.test(s)) throw new NTError("bitlar satri 0 va 1 dan iborat bo'lishi kerak");
    s = '0'.repeat((k - (s.length % k)) % k) + s;
    const out = []; for (let i = 0; i < s.length; i += k) out.push(s.slice(i, i + k)); return out;
  }
  function addBase(x, y, b) { return toBase(fromBase(x, b) + fromBase(y, b), b).digits; }
  function mulBase(x, y, b) {
    const p = fromBase(x, b) * fromBase(y, b);
    if (p >= LIMIT) throw new NTError("ko'paytma juda katta");
    return toBase(p, b).digits;
  }
  function bitsStr(s) {
    s = clean(s);
    if (!s || /[^01]/.test(s)) throw new NTError("ikkilik son 0 va 1 dan iborat bo'lishi kerak");
    if (s.length > 48) throw new NTError("ko'pi bilan 48 bit");
    return s;
  }
  function binAdd(x, y) {
    x = bitsStr(x); y = bitsStr(y);
    const n = Math.max(x.length, y.length); x = x.padStart(n, '0'); y = y.padStart(n, '0');
    let c = 0; const steps = [], s = [];
    for (let j = 0; j < n; j++) {
      const a = +x[n - 1 - j], bb = +y[n - 1 - j], d = fdiv(a + bb + c, 2), sj = a + bb + c - 2 * d;
      steps.push({ j, a, b: bb, c_in: c, s: sj, c_out: d }); s.push(String(sj)); c = d;
    }
    s.push(String(c));
    const sum = s.reverse().join('').replace(/^0+/, '') || '0';
    return { sum, carries: steps.reduce((t, st) => t + st.c_out, 0), steps };
  }
  function binMul(x, y) {
    x = bitsStr(x); y = bitsStr(y);
    const partials = []; let shifts = 0;
    for (let j = 0; j < y.length; j++) {
      if (y[y.length - 1 - j] === '1') { partials.push((x + '0'.repeat(j)).replace(/^0+/, '') || '0'); shifts += j; }
      else partials.push('0');
    }
    let p = 0; for (const c of partials) p += parseInt(c, 2);
    if (p >= LIMIT) throw new NTError("ko'paytma juda katta");
    return { product: p.toString(2), partials, shifts };
  }
  function modexp(b, n, m) {
    b = int(b, 'asos'); n = nonneg(n, 'daraja'); m = pos(m, 'modul');
    const bits = n ? n.toString(2) : '0', M = BigInt(m);
    let x = 1n % M, power = ((BigInt(b) % M) + M) % M, mults = 0; const steps = [];
    [...bits].reverse().forEach((a, i) => {
      if (a === '1') { x = (x * power) % M; mults++; }
      steps.push({ i, a: +a, x: Number(x), power: Number(power) });
      power = (power * power) % M; mults++;
    });
    return { value: Number(x), bits, steps, mults };
  }
  function isPrime(n) {
    n = int(n);
    if (n < 2) return false;
    if (n % 2 === 0) return n === 2;
    for (let d = 3; d * d <= n; d += 2) if (n % d === 0) return false;
    return true;
  }
  function isqrt(n) { let r = Math.floor(Math.sqrt(n)); while (r * r > n) r--; while ((r + 1) * (r + 1) <= n) r++; return r; }
  function trial(n) {
    n = int(n);
    if (n < 2) throw new NTError("n > 1 bo'lishi kerak");
    if (n > 1e12) throw new NTError('n juda katta (≤ 10^12)');
    const lim = isqrt(n), tried = []; let divisor = null;
    for (let p = 2; p <= lim; p++) if (isPrime(p)) { tried.push(p); if (n % p === 0) { divisor = p; break; } }
    return { prime: divisor === null, limit: lim, tried, divisor };
  }
  function factor(n) {
    n = int(n);
    if (n < 2) throw new NTError("n > 1 bo'lishi kerak");
    if (n > 1e12) throw new NTError('n juda katta (≤ 10^12)');
    const out = []; let m = n, p = 2;
    while (p * p <= m) {
      let e = 0; while (m % p === 0) { m /= p; e++; }
      if (e) out.push([p, e]);
      p += p === 2 ? 1 : 2;
    }
    if (m > 1) out.push([m, 1]);
    const text = out.map(([q, e]) => (e > 1 ? `${q}^${e}` : String(q))).join('·');
    return { factors: out, text, omega: out.length, big_omega: out.reduce((t, [, e]) => t + e, 0) };
  }
  function sieve(n) {
    n = int(n);
    if (n < 2 || n > 10000) throw new NTError('n: 2 … 10000');
    const alive = new Array(n + 1).fill(true); alive[0] = alive[1] = false;
    const rounds = [];
    for (let p = 2; p * p <= n; p++) {
      if (!alive[p]) continue;
      const crossed = []; for (let k = p * p; k <= n; k += p) if (alive[k]) crossed.push(k);
      for (const k of crossed) alive[k] = false;
      rounds.push({ p, crossed });
    }
    const primes = []; for (let k = 0; k <= n; k++) if (alive[k]) primes.push(k);
    return { primes, rounds };
  }
  function primePi(n) { n = int(n); return n < 2 ? 0 : sieve(n).primes.length; }
  function gcd(a, b) {
    a = Math.abs(int(a)); b = Math.abs(int(b));
    if (a === 0 && b === 0) throw new NTError('gcd(0, 0) aniqlanmagan');
    while (b) [a, b] = [b, a % b];
    return a;
  }
  function lcm(a, b) {
    a = pos(a, 'a'); b = pos(b, 'b');
    const v = (a / gcd(a, b)) * b;
    if (v >= LIMIT) throw new NTError('son juda katta');
    return v;
  }
  function euclid(a, b) {
    a = nonneg(a, 'a'); b = nonneg(b, 'b');
    if (a === 0 && b === 0) throw new NTError('gcd(0, 0) aniqlanmagan');
    let x = Math.max(a, b), y = Math.min(a, b); const rows = [];
    while (y !== 0) { rows.push({ x, y, q: fdiv(x, y), r: x % y }); [x, y] = [y, x % y]; }
    return { value: x, rows, divisions: rows.length };
  }
  function bezout(a, b) {
    a = nonneg(a, 'a'); b = nonneg(b, 'b');
    if (a === 0 && b === 0) throw new NTError('gcd(0, 0) aniqlanmagan');
    const r = [a, b], s = [1, 0], t = [0, 1], q = [];
    while (r[r.length - 1] !== 0) {
      const L = r.length;
      q.push(fdiv(r[L - 2], r[L - 1])); r.push(r[L - 2] % r[L - 1]);
      s.push(s[L - 2] - q[q.length - 1] * s[L - 1]); t.push(t[L - 2] - q[q.length - 1] * t[L - 1]);
    }
    const n = r.length - 2, rows = [];
    for (let j = 0; j <= n; j++) rows.push({ j, r: r[j], q: j < q.length ? q[j] : null, s: s[j], t: t[j] });
    return { value: r[n], s: s[n], t: t[n], rows };
  }
  function pairwiseCoprime(xs) {
    xs = xs.map((x) => int(x));
    for (let i = 0; i < xs.length; i++) for (let j = i + 1; j < xs.length; j++) if (gcd(xs[i], xs[j]) !== 1) return false;
    return true;
  }
  function phi(n) {
    n = pos(n, 'n'); if (n === 1) return 1;
    let v = n; for (const [p] of factor(n).factors) v = (v / p) * (p - 1); return v;
  }
  function goldbach(n) {
    n = int(n);
    if (n < 4 || n % 2 || n > 100000) throw new NTError("n: 4 … 100000 oralig'idagi juft son");
    const pairs = []; for (let p = 2; p <= n / 2; p++) if (isPrime(p) && isPrime(n - p)) pairs.push([p, n - p]);
    return { pairs, count: pairs.length };
  }
  function mersenne(p) {
    p = int(p); if (p < 1 || p > 52) throw new NTError('p: 1 … 52');
    const v = 2 ** p - 1; return { value: v, prime: v < 1e12 ? isPrime(v) : null };
  }
  function poly41(n) { n = int(n); const v = n * n - n + 41; return { value: v, prime: isPrime(v) }; }
  function bits(n) { return toBase(pos(n, 'n'), 2).digits.length; }

  function run(fn, c) {
    if (fn === 'to_base') { const r = toBase(c.n, c.b); return { value: r.digits, steps: r.steps.length, digits: r.digits.length }; }
    if (fn === 'from_base') return { value: fromBase(c.s, c.b) };
    if (fn === 'convert') return { value: convert(c.s, c.from, c.to) };
    if (fn === 'add_base') return { value: addBase(c.x, c.y, c.b) };
    if (fn === 'mul_base') return { value: mulBase(c.x, c.y, c.b) };
    if (fn === 'bin_add') { const r = binAdd(c.x, c.y); return { value: r.sum, carries: r.carries, c_out: r.steps.map((s) => s.c_out) }; }
    if (fn === 'bin_mul') { const r = binMul(c.x, c.y); return { value: r.product, shifts: r.shifts, partials: r.partials }; }
    if (fn === 'modexp') { const r = modexp(c.b, c.n, c.m); return { value: r.value, bits: r.bits, mults: r.mults, x: r.steps.map((s) => s.x), power: r.steps.map((s) => s.power) }; }
    if (fn === 'is_prime') return { value: isPrime(c.n) };
    if (fn === 'trial') { const r = trial(c.n); return { value: r.prime, limit: r.limit, divisor: r.divisor, tried: r.tried.length, max_tried: r.tried.length ? r.tried[r.tried.length - 1] : null }; }
    if (fn === 'factor') { const r = factor(c.n); return { value: r.text, omega: r.omega, big_omega: r.big_omega, primes: r.factors.map((f) => f[0]), largest: r.factors[r.factors.length - 1][0] }; }
    if (fn === 'sieve') { const r = sieve(c.n); return { members: r.primes, count: r.primes.length, rounds: r.rounds.length, last_p: r.rounds.length ? r.rounds[r.rounds.length - 1].p : null }; }
    if (fn === 'prime_pi') return { value: primePi(c.n) };
    if (fn === 'gcd') return { value: gcd(c.a, c.b) };
    if (fn === 'lcm') return { value: lcm(c.a, c.b) };
    if (fn === 'euclid') { const r = euclid(c.a, c.b); return { value: r.value, divisions: r.divisions, q: r.rows.map((x) => x.q), r: r.rows.map((x) => x.r) }; }
    if (fn === 'bezout') { const r = bezout(c.a, c.b); return { value: r.value, s: r.s, t: r.t }; }
    if (fn === 'pairwise_coprime') return { value: pairwiseCoprime(c.xs) };
    if (fn === 'phi') return { value: phi(c.n) };
    if (fn === 'goldbach') { const r = goldbach(c.n); return { value: r.count, count: r.count, pairs: r.pairs }; }
    if (fn === 'mersenne') return mersenne(c.p);
    if (fn === 'poly41') return poly41(c.n);
    if (fn === 'bits') return { value: bits(c.n) };
    throw new NTError(`noma‘lum funksiya: ${fn}`);
  }
  const api = { NTError, DIG, clean, fromBase, toBase, convert, groups, addBase, mulBase, binAdd, binMul, modexp, isPrime, trial, factor, sieve, primePi, gcd, lcm, euclid, bezout, pairwiseCoprime, phi, goldbach, mersenne, poly41, bits, run };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.NTheory = api;
})(typeof self !== 'undefined' ? self : this);
