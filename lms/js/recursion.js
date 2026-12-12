/* Recursive definitions, structural induction and recursive algorithms of module 13 — mirror of
 * tools/lmslib/recursion.py (parity: tests/test_recursion_parity.py). Integers stay below 2^53.
 */
(function (root) {
  'use strict';
  class RecError extends Error {}
  const LIMIT = 2 ** 53;
  const NX = () => root.NumExpr || (typeof require !== 'undefined' ? require('./numexpr.js') : null);

  function int(x, name = 'son') {
    let v;
    if (typeof x === 'number' && Number.isInteger(x)) v = x;
    else if (typeof x === 'string' && /^\s*[+-]?\d+\s*$/.test(x.replace(/−/g, '-'))) v = Number(x.replace(/−/g, '-').trim());
    else throw new RecError(`${name} butun son bo'lishi kerak: ${JSON.stringify(x)}`);
    if (Math.abs(v) >= LIMIT) throw new RecError(`${name} juda katta`);
    return v;
  }
  function nonneg(x, name = 'son') { const v = int(x, name); if (v < 0) throw new RecError(`${name} manfiy bo'lmasligi kerak`); return v; }
  function ints(xs, name = "ro'yxat") {
    if (typeof xs === 'string') xs = xs.trim().split(/[,\s;]+/).filter(Boolean);
    if (!Array.isArray(xs)) throw new RecError(`${name}: sonlar ro'yxati kerak`);
    if (xs.length > 64) throw new RecError(`${name}: ko'pi bilan 64 ta element`);
    return xs.map((x) => int(x, name));
  }
  const chk = (v) => { if (Math.abs(v) >= LIMIT) throw new RecError('natija juda katta'); return v; };
  const range = (a, b) => { const o = []; for (let i = a; i >= b; i--) o.push(i); return o; };

  // ---------------------------------------------------------------- algorithms 1-4
  function factorial(n) {
    n = nonneg(n, 'n'); if (n > 18) throw new RecError("n ko'pi bilan 18");
    const returns = [1]; let v = 1;
    for (let k = 1; k <= n; k++) { v *= k; returns.push(v); }
    return { value: v, calls: n + 1, mults: n, chain: range(n, 0), returns };
  }
  function power(a, n) {
    a = int(a, 'a'); n = nonneg(n, 'n');
    if (a === 0) throw new RecError("a noldan farqli bo'lishi kerak");
    if (n > 60) throw new RecError("n ko'pi bilan 60");
    const returns = [1]; let v = 1;
    for (let k = 0; k < n; k++) { v = chk(v * a); returns.push(v); }
    return { value: v, calls: n + 1, mults: n, chain: range(n, 0), returns };
  }
  function gcd(a, b) {
    a = nonneg(a, 'a'); b = nonneg(b, 'b');
    if (!(a < b)) throw new RecError('3-algoritm a < b ni talab qiladi');
    const pairs = [[a, b]];
    while (a !== 0) { [a, b] = [b % a, a]; pairs.push([a, b]); }
    return { value: b, pairs, calls: pairs.length };
  }
  function mpower(b, n, m) {
    b = int(b, 'b'); n = nonneg(n, 'n'); m = int(m, 'm');
    if (b <= 0) throw new RecError("b musbat bo'lishi kerak");
    if (m < 2) throw new RecError("m >= 2 bo'lishi kerak");
    if (m > 2 ** 26) throw new RecError('m juda katta');
    const chain = [n];
    while (chain[chain.length - 1] > 0) chain.push(Math.floor(chain[chain.length - 1] / 2));
    const returns = [];
    [...chain].reverse().forEach((k) => {
      const p = returns[returns.length - 1];
      let v;
      if (k === 0) v = 1;
      else if (k % 2 === 0) v = (p * p) % m;
      else v = (((p * p) % m) * (b % m)) % m;
      returns.push(v);
    });
    return { value: returns[returns.length - 1], chain, returns, calls: chain.length };
  }

  // ---------------------------------------------------------------- algorithms 5, 6
  function lsearch(x, a) {
    x = int(x, 'x'); a = ints(a);
    if (!a.length) throw new RecError("ro'yxat bo'sh");
    for (let i = 1; i <= a.length; i++) if (a[i - 1] === x) return { value: i, calls: i };
    return { value: 0, calls: a.length };
  }
  function bsearch(x, a) {
    x = int(x, 'x'); a = ints(a);
    if (!a.length) throw new RecError("ro'yxat bo'sh");
    for (let k = 1; k < a.length; k++) if (a[k - 1] >= a[k]) throw new RecError("ro'yxat qat'iy o'sish tartibida bo'lishi kerak");
    let i = 1, j = a.length; const calls = [];
    for (;;) {
      const m = Math.floor((i + j) / 2);
      calls.push({ i, j, m });
      if (x === a[m - 1]) return { value: m, calls, ncalls: calls.length };
      if (x < a[m - 1] && i < m) j = m - 1;
      else if (x > a[m - 1] && j > m) i = m + 1;
      else return { value: 0, calls, ncalls: calls.length };
    }
  }

  // ---------------------------------------------------------------- algorithms 7, 8
  function fib(n) {
    n = nonneg(n, 'n'); if (n > 70) throw new RecError("n ko'pi bilan 70");
    const f = [0, 1];
    while (f.length < n + 2) f.push(f[f.length - 1] + f[f.length - 2]);
    return { value: f[n], additions: f[n + 1] - 1, calls: 2 * f[n + 1] - 1, iter_additions: Math.max(n - 1, 0) };
  }

  // ---------------------------------------------------------------- algorithms 9, 10
  function sortedCheck(a, name) { for (let k = 1; k < a.length; k++) if (a[k - 1] > a[k]) throw new RecError(`${name} kamaymaydigan tartibda bo'lishi kerak`); }
  function merge(a, b) {
    a = ints(a, "1-ro'yxat"); b = ints(b, "2-ro'yxat");
    sortedCheck(a, "1-ro'yxat"); sortedCheck(b, "2-ro'yxat");
    const l1 = [...a], l2 = [...b], out = [], rows = []; let comps = 0;
    while (l1.length && l2.length) {
      const cmp = l1[0] <= l2[0] ? [l1[0], l2[0]] : [l2[0], l1[0]];
      rows.push({ l1: [...l1], l2: [...l2], out: [...out], cmp });
      comps += 1;
      out.push(l1[0] <= l2[0] ? l1.shift() : l2.shift());
    }
    rows.push({ l1: [...l1], l2: [...l2], out: [...out], cmp: null });
    const rest = l1.length || l2.length;
    out.push(...l1, ...l2);
    if (rest) rows.push({ l1: [], l2: [], out: [...out], cmp: null });
    return { value: out, comparisons: comps, rows };
  }
  function mergesort(a) {
    a = ints(a);
    if (!a.length) throw new RecError("ro'yxat bo'sh");
    const levels = [], mergeLevels = [];
    const ms = (lst, d) => {
      while (levels.length <= d) levels.push([]);
      levels[d].push([...lst]);
      if (lst.length <= 1) return [[...lst], 0];
      const m = Math.floor(lst.length / 2);
      const [s1, c1] = ms(lst.slice(0, m), d + 1), [s2, c2] = ms(lst.slice(m), d + 1);
      const r = merge(s1, s2);
      while (mergeLevels.length <= d) mergeLevels.push([]);
      mergeLevels[d].push({ left: s1, right: s2, out: r.value, comparisons: r.comparisons });
      return [r.value, c1 + c2 + r.comparisons];
    };
    const [out, comps] = ms(a, 0);
    const merges = mergeLevels.reduce((s, x) => s + x.length, 0);
    return { value: out, comparisons: comps, depth: levels.length - 1, merges, levels, merge_levels: mergeLevels };
  }

  // ---------------------------------------------------------------- strings, sets
  function strings(s, k) {
    s = nonneg(s, 'alifbo hajmi'); k = nonneg(k, 'k');
    if (s < 1) throw new RecError("alifbo bo'sh bo'lmasligi kerak");
    if (k > 40) throw new RecError("k ko'pi bilan 40");
    let up = 0; for (let i = 0; i <= k; i++) up += s ** i;
    return { exact: chk(s ** k), upto: chk(up) };
  }
  function rset(base, rule, steps = 3, upto = null) {
    const N = NX();
    base = ints(base, 'bazis'); steps = nonneg(steps, 'qadamlar');
    if (steps > 6) throw new RecError("qadamlar ko'pi bilan 6");
    try {
      const node = N.parse(String(rule));
      const fv = N.freeVars(node), extra = fv.filter((v) => v !== 'x' && v !== 'y').sort();
      if (extra.length) throw new RecError(`qoidada faqat x va y: ${JSON.stringify(extra)} ortiqcha`);
      const two = fv.includes('y');
      const cap = upto != null ? int(upto, 'chegara') : null;
      let have = [...new Set(base.filter((v) => cap === null || Math.abs(v) <= cap))].sort((p, q) => p - q);
      const levels = [[...have]];
      for (let s = 0; s < steps; s++) {
        if (have.length > (two ? 80 : 2000)) throw new RecError("elementlar juda ko'p — chegarani yoki qadamlar sonini kamaytiring");
        const seen = new Set(have), nw = new Set();
        for (const x of have) {
          for (const y of (two ? have : [null])) {
            const v = N.evaluate(node, y === null ? { x } : { x, y });
            if (typeof v === 'boolean' || v.d !== 1n) throw new RecError('qoida butun son qaytarishi kerak');
            const iv = Number(v.n);
            if (cap !== null && Math.abs(iv) > cap) continue;
            if (!seen.has(iv)) nw.add(chk(iv));
          }
        }
        const sorted = [...nw].sort((p, q) => p - q);
        levels.push(sorted);
        have = [...new Set([...have, ...sorted])].sort((p, q) => p - q);
      }
      return { levels, elements: have, count: have.length };
    } catch (e) {
      if (e instanceof RecError) throw e;
      if (N.NumError && e instanceof N.NumError) throw new RecError(e.message);
      throw e;
    }
  }

  // ---------------------------------------------------------------- well-formed formulae
  const PROP_OPS = { '∧': '∧', '&': '∧', '∨': '∨', '|': '∨', '→': '→', '->': '→', '↔': '↔', '<->': '↔' };
  const NEG = new Set(['¬', '~', '!']);
  const ARITH_OPS = { '+': '+', '-': '−', '−': '−', '*': '*', '/': '/', '↑': '↑', '^': '↑' };
  function tokens(s, kind) {
    const out = []; let i = 0;
    const chars = [...s];
    const at = (k, w) => chars.slice(k, k + w.length).join('') === w;
    while (i < chars.length) {
      const c = chars[i];
      if (/\s/.test(c)) { i++; continue; }
      if (at(i, '<->')) { out.push('<->'); i += 3; continue; }
      if (kind === 'prop' && at(i, '->')) { out.push('->'); i += 2; continue; }
      if (kind === 'prop' && /[a-z]/.test(c)) { let t = c; i++; while (i < chars.length && /\d/.test(chars[i])) t += chars[i++]; out.push(t); continue; }
      if (kind === 'arith' && /\d/.test(c)) { let t = ''; while (i < chars.length && /\d/.test(chars[i])) t += chars[i++]; out.push(t); continue; }
      if (kind === 'arith' && /[a-z]/.test(c)) { out.push(c); i++; continue; }
      out.push(c); i++;
    }
    return out;
  }
  function wff(text, kind = 'prop') {
    if (kind !== 'prop' && kind !== 'arith') throw new RecError('kind: prop yoki arith');
    const s = String(text);
    if ([...s].length > 300) throw new RecError('formula juda uzun');
    const toks = tokens(s, kind);
    const left = [...s].filter((c) => c === '(').length, right = [...s].filter((c) => c === ')').length;
    let pos = 0; const parts = [];
    const atom = (t) => (kind === 'prop' ? (t === 'T' || t === 'F' || /^[a-z]\d*$/.test(t)) : /^(\d+|[a-z])$/.test(t));
    const peek = () => (pos < toks.length ? toks[pos] : null);
    const parse = () => {
      const t = peek();
      if (t === null) throw new RecError('formula kutilgan joyda satr tugadi');
      if (t !== '(') {
        if (atom(t)) { pos++; return [kind === 'prop' ? ({ T: '𝐓', F: '𝐅' }[t] || t) : t, 0]; }
        throw new RecError(`„${t}” bu yerda turishi mumkin emas`);
      }
      pos++;
      if (kind === 'prop' && NEG.has(peek())) {
        pos++;
        const [e, d] = parse();
        if (peek() !== ')') throw new RecError('(¬E) dan keyin „)” kerak');
        pos++;
        const out = `(¬${e})`; parts.push(out); return [out, d + 1];
      }
      const [e, d1] = parse();
      const op = peek(), ops = kind === 'prop' ? PROP_OPS : ARITH_OPS;
      if (!(op in ops) || op === null) throw new RecError(op !== null && op !== ')' ? 'ikki formula orasida amal belgisi kerak' : 'amal belgisi yetishmaydi');
      pos++;
      const [f, d2] = parse();
      if (peek() !== ')') throw new RecError(peek() === null ? '„)” yetishmaydi' : `„${peek()}” o'rnida „)” kerak`);
      pos++;
      const out = `(${e} ${ops[op]} ${f})`; parts.push(out); return [out, 1 + Math.max(d1, d2)];
    };
    try {
      const [, depth] = parse();
      if (pos !== toks.length) throw new RecError(`formula tugagandan keyin ortiqcha belgi: „${toks[pos]}”`);
      return { wff: true, left, right, steps: parts.length, depth, parts, error: null };
    } catch (e) {
      if (!(e instanceof RecError)) throw e;
      return { wff: false, left, right, steps: null, depth: null, parts: [], error: e.message };
    }
  }

  // ---------------------------------------------------------------- full binary trees
  function treeParse(text) {
    const s = String(text).replace(/•/g, '.').replace(/[\s,]+/g, ' ').trim();
    if ([...s].length > 400) throw new RecError('daraxt yozuvi juda uzun');
    const toks = s.match(/\(|\)|\.|\S/gu) || [];
    let pos = 0;
    const node = () => {
      const t = pos < toks.length ? toks[pos] : null;
      if (t === '.') { pos++; return null; }
      if (t === '(') {
        pos++;
        const a = node(), b = node();
        if (pos >= toks.length || toks[pos] !== ')') throw new RecError('to\'la binar daraxt: (T₁ T₂) — aynan ikkita qism-daraxt va „)”');
        pos++;
        return [a, b];
      }
      throw new RecError(t === null ? 'daraxt yozuvi: „.” (bitta uch) yoki (T₁ T₂)' : `kutilmagan belgi „${t}”`);
    };
    const t = node();
    if (pos !== toks.length) throw new RecError('daraxt yozuvidan keyin ortiqcha belgi');
    return t;
  }
  function tree(text) {
    const t = treeParse(text);
    const walk = (x) => {
      if (x === null) return [1, 0, 1];
      const [n1, h1, l1] = walk(x[0]), [n2, h2, l2] = walk(x[1]);
      return [1 + n1 + n2, 1 + Math.max(h1, h2), l1 + l2];
    };
    const [n, h, leaves] = walk(t);
    return { n, h, leaves, internal: n - leaves, bound: 2 ** (h + 1) - 1 };
  }

  // ---------------------------------------------------------------- generalized induction (example 13)
  function amn(m, n) {
    m = nonneg(m, 'm'); n = nonneg(n, 'n');
    if (m > 1000 || n > 1000) throw new RecError("m, n ko'pi bilan 1000");
    let a = 0;
    for (let k = 0; k < m; k++) a += 1;
    for (let k = 1; k <= n; k++) a += k;
    return { value: a, formula: m + (n * (n + 1)) / 2 };
  }

  // ---------------------------------------------------------------- dispatcher
  function run(fn, c) {
    switch (fn) {
      case 'factorial': return factorial(c.n);
      case 'power': return power(c.a, c.n);
      case 'gcd': return gcd(c.a, c.b);
      case 'mpower': return mpower(c.b, c.n, c.m);
      case 'lsearch': return lsearch(c.x, c.list);
      case 'bsearch': { const r = bsearch(c.x, c.list); return { value: r.value, ncalls: r.ncalls, mids: r.calls.map((q) => q.m) }; }
      case 'fib': return fib(c.n);
      case 'merge': { const r = merge(c.a, c.b); return { value: r.value, comparisons: r.comparisons }; }
      case 'mergesort': { const r = mergesort(c.list); return { value: r.value, comparisons: r.comparisons, depth: r.depth, merges: r.merges }; }
      case 'strings': return strings(c.s, c.k);
      case 'wff': { const kind = c.wff_kind || (['prop', 'arith'].includes(c.kind) ? c.kind : 'prop'); const r = wff(c.formula != null ? c.formula : c.text, kind); return { value: r.wff, left: r.left, right: r.right, steps: r.steps, depth: r.depth }; }
      case 'tree': return tree(c.text);
      case 'rset': {
        const r = rset(c.base, c.rule, c.steps != null ? c.steps : 3, c.upto != null ? c.upto : null);
        return { elements: r.elements, count: r.count, levels: r.levels, member: c.x != null ? r.elements.includes(int(c.x, 'x')) : null };
      }
      case 'amn': return amn(c.m, c.n);
      default: throw new RecError(`noma'lum funksiya: ${fn}`);
    }
  }

  const api = { RecError, factorial, power, gcd, mpower, lsearch, bsearch, fib, merge, mergesort, strings, rset, wff, tree, treeParse, amn, run };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Recursion = api;
})(typeof self !== 'undefined' ? self : this);
