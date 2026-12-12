/* Divisibility and modular arithmetic of module 11 — mirror of tools/lmslib/modarith.py
 * (parity: tests/test_modarith_parity.py). a div d, a mod d need d > 0; 0 <= r < d always.
 */
(function (root) {
  'use strict';
  class ModError extends Error {}
  const WEEKDAYS = ['dushanba', 'seshanba', 'chorshanba', 'payshanba', 'juma', 'shanba', 'yakshanba'];

  function int(x, name = 'son') {
    if (typeof x === 'number' && Number.isInteger(x)) return x;
    if (typeof x === 'string') {
      const s = x.trim().replace(/−/g, '-').replace(/ /g, '');
      if (/^[+-]?\d+$/.test(s)) return Number(s);
    }
    throw new ModError(`${name} butun son bo'lishi kerak: ${JSON.stringify(x)}`);
  }
  function pos(m, name = 'modul') { m = int(m, name); if (m <= 0) throw new ModError(`${name} musbat butun son bo'lishi kerak`); return m; }
  const md = (a, m) => ((a % m) + m) % m;               // floor remainder for m > 0

  function divmod(a, d) { a = int(a); d = pos(d, "bo'luvchi"); const r = md(a, d); return { q: (a - r) / d, r }; }
  function trunc(a, d) {
    a = int(a); d = int(d, "bo'luvchi"); if (d === 0) throw new ModError("nolga bo'lib bo'lmaydi");
    let q = Math.floor(Math.abs(a) / Math.abs(d)); if ((a < 0) !== (d < 0)) q = -q;
    return { q: q === 0 ? 0 : q, r: a - d * q };
  }
  function divides(a, b) { a = int(a); b = int(b); if (a === 0) throw new ModError('a | b da a ≠ 0 bo‘lishi kerak'); return b % a === 0; }
  function countMultiples(n, d) { n = int(n); d = pos(d, 'd'); return n >= 1 ? Math.floor(n / d) : 0; }
  function congruent(a, b, m) { return md(int(a) - int(b), pos(m)) === 0; }
  function residueClass(a, m, lo, hi) {
    a = int(a); m = pos(m); lo = int(lo); hi = int(hi);
    if (hi - lo > 100000) throw new ModError('oraliq juda katta');
    const out = []; for (let x = lo + md(a - lo, m); x <= hi; x += m) out.push(x); return out;
  }
  function clock(start, delta, m) { return md(int(start) + int(delta), pos(m)); }
  function powmod(a, k, m) {
    a = int(a); k = int(k, 'daraja'); m = pos(m); if (k < 0) throw new ModError("daraja manfiy bo'lmasligi kerak");
    let B = BigInt(md(a, m)), K = BigInt(k), M = BigInt(m), r = 1n % M;
    while (K > 0n) { if (K & 1n) r = (r * B) % M; B = (B * B) % M; K >>= 1n; }
    return Number(r);
  }
  function powerCycle(a, m) {
    a = int(a); m = pos(m); if (m > 100000) throw new ModError('modul juda katta');
    const seen = new Map(), powers = []; let x = md(a, m); const A = BigInt(a), M = BigInt(m);
    while (!seen.has(x)) { seen.set(x, powers.length); powers.push(x); x = Number(((BigInt(x) * A) % M + M) % M); }
    const pre = seen.get(x); return { powers, pre, period: powers.length - pre };
  }
  function powerFromCycle(a, k, m) {
    k = int(k, 'daraja'); if (k === 0) return 1 % pos(m);
    const c = powerCycle(a, m); if (k <= c.pre) return c.powers[k - 1];
    return c.powers[c.pre + ((k - 1 - c.pre) % c.period)];
  }
  function table(m, op) {
    m = pos(m); if (m > 40) throw new ModError('jadval uchun m ≤ 40');
    if (op !== '+' && op !== '*') throw new ModError('amal + yoki * bo‘lishi kerak');
    const t = []; for (let i = 0; i < m; i++) { const row = []; for (let j = 0; j < m; j++) row.push(op === '+' ? (i + j) % m : (i * j) % m); t.push(row); }
    return t;
  }
  function addInverse(a, m) { return md(-int(a), pos(m)); }
  function mulInverse(a, m) { m = pos(m); a = md(int(a), m); for (let x = 0; x < m; x++) if ((a * x) % m === 1 % m) return x; return null; }
  function units(m) { m = pos(m); const u = []; for (let a = 0; a < m; a++) if (mulInverse(a, m) !== null) u.push(a); return u; }
  function zeroDivisors(m) { m = pos(m); const z = []; for (let a = 1; a < m; a++) { for (let b = 1; b < m; b++) if ((a * b) % m === 0) { z.push(a); break; } } return z; }
  function solveLinear(a, b, m) { a = int(a); b = int(b); m = pos(m); if (m > 100000) throw new ModError('modul juda katta'); const s = []; for (let x = 0; x < m; x++) if (md(a * x - b, m) === 0) s.push(x); return s; }
  function digits(s, n) {
    let ds;
    if (Array.isArray(s)) ds = s.map((c) => (String(c).toUpperCase() === 'X' ? 10 : int(c, 'raqam')));
    else ds = String(s).split('').filter((ch) => /[0-9xX]/.test(ch)).map((ch) => (/[xX]/.test(ch) ? 10 : Number(ch)));
    if (ds.length !== n) throw new ModError(`${n} ta raqam kerak (berilgan: ${ds.length})`);
    const head = n === 10 ? ds.slice(0, 9) : ds;
    if (head.some((x) => x < 0 || x > 9) || (n === 10 && !(ds[9] >= 0 && ds[9] <= 10))) throw new ModError('raqamlar 0…9 (oxirgisi X = 10 bo‘lishi mumkin)');
    return ds;
  }
  function isbn10Check(d9) { return digits(d9, 9).reduce((s, x, i) => s + (i + 1) * x, 0) % 11; }
  function isbn10Sum(s) { return digits(s, 10).reduce((t, x, i) => t + (i + 1) * x, 0); }
  function isbn10Valid(s) { return isbn10Sum(s) % 11 === 0; }
  function weekday(start, days) { return md(int(start) + int(days), 7); }

  function run(fn, c) {
    if (fn === 'divmod') return divmod(c.a, c.d);
    if (fn === 'trunc') return trunc(c.a, c.d);
    if (fn === 'divides') return { value: divides(c.a, c.b) };
    if (fn === 'count_multiples') return { value: countMultiples(c.n, c.d) };
    if (fn === 'congruent') return { value: congruent(c.a, c.b, c.m) };
    if (fn === 'residue_class') { const cls = residueClass(c.a, c.m, c.lo, c.hi); return { members: cls, count: cls.length }; }
    if (fn === 'clock') return { value: clock(c.start, c.delta, c.m) };
    if (fn === 'powmod') return { value: powmod(c.a, c.k, c.m) };
    if (fn === 'power_cycle') return powerCycle(c.a, c.m);
    if (fn === 'table') { const t = table(c.m, c.op); return { table: t, value: t[int(c.i ?? 0) % t.length][int(c.j ?? 0) % t.length] }; }
    if (fn === 'add_inverse') return { value: addInverse(c.a, c.m) };
    if (fn === 'mul_inverse') return { value: mulInverse(c.a, c.m) };
    if (fn === 'units') { const u = units(c.m); return { members: u, count: u.length }; }
    if (fn === 'zero_divisors') { const z = zeroDivisors(c.m); return { members: z, count: z.length }; }
    if (fn === 'solve_linear') { const s = solveLinear(c.a, c.b, c.m); return { members: s, count: s.length }; }
    if (fn === 'isbn10_check') return { value: isbn10Check(c.digits) };
    if (fn === 'isbn10_valid') return { value: isbn10Valid(c.digits), sum: isbn10Sum(c.digits) };
    if (fn === 'weekday') return { value: weekday(c.start, c.days) };
    throw new ModError(`noma‘lum funksiya: ${fn}`);
  }
  const api = { ModError, WEEKDAYS, divmod, trunc, divides, countMultiples, congruent, residueClass, clock, powmod, powerCycle, powerFromCycle, table, addInverse, mulInverse, units, zeroDivisors, solveLinear, isbn10Check, isbn10Sum, isbn10Valid, weekday, run };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.ModArith = api;
})(typeof self !== 'undefined' ? self : this);
