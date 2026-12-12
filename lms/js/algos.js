/* Algorithms of module 10 — mirror of tools/lmslib/algos.py (parity: tests/test_algos_parity.py).
 * Positions are 1-indexed as in the lecture's pseudocode.
 */
(function (root) {
  'use strict';
  class AlgoError extends Error {}
  const nums = (a) => { if (!Array.isArray(a) || !a.length) throw new AlgoError('ro‘yxat bo‘sh bo‘lmasin'); return a.slice(); };

  function maxTrace(a0) {
    const a = nums(a0); let mx = a[0], updates = 0, comps = 0; const trace = [a[0]];
    for (let i = 1; i < a.length; i++) { comps++; if (mx < a[i]) { mx = a[i]; updates++; } trace.push(mx); }
    return { result: mx, updates, comparisons: comps, trace };
  }
  function linearSearch(x, a0) {
    const a = nums(a0); let i = 1, comps = 0;
    while (i <= a.length) { comps++; if (x === a[i - 1]) break; i++; }
    return { location: i <= a.length ? i : 0, comparisons: comps };
  }
  function binarySearch(x, a0) {
    const a = nums(a0);
    for (let k = 0; k + 1 < a.length; k++) if (a[k] >= a[k + 1]) throw new AlgoError('binar qidiruv uchun ro‘yxat qat’iy o‘sish tartibida bo‘lsin');
    let i = 1, j = a.length; const mids = [], steps = [];
    while (i < j) {
      const m = Math.floor((i + j) / 2); mids.push(m);
      const right = x > a[m - 1]; steps.push({ i, j, m, am: a[m - 1], right });
      if (right) i = m + 1; else j = m;
    }
    return { location: x === a[i - 1] ? i : 0, mids, steps, comparisons: mids.length + 1 };
  }
  function inversions(a) { let c = 0; for (let p = 0; p < a.length; p++) for (let q = p + 1; q < a.length; q++) if (a[p] > a[q]) c++; return c; }
  function bubbleSort(a0) {
    const a = nums(a0), n = a.length; let comps = 0, swaps = 0; const passes = [], swapsPerPass = [], log = [];
    for (let i = 1; i < n; i++) {
      let sw = 0;
      for (let j = 0; j < n - i; j++) {
        comps++; const did = a[j] > a[j + 1];
        if (did) { [a[j], a[j + 1]] = [a[j + 1], a[j]]; sw++; }
        log.push({ pass: i, j: j + 1, swapped: did, list: a.slice() });
      }
      swaps += sw; swapsPerPass.push(sw); passes.push(a.slice());
    }
    return { result: a, comparisons: comps, swaps, passes, swaps_per_pass: swapsPerPass, log };
  }
  function insertionSort(a0) {
    const a = nums(a0); const steps = [], places = []; let comps = 0;
    for (let j = 1; j < a.length; j++) {
      let i = 0;
      for (;;) { comps++; if (a[j] > a[i]) i++; else break; }
      const m = a[j];
      for (let k = 0; k < j - i; k++) a[j - k] = a[j - k - 1];
      a[i] = m; places.push(i + 1); steps.push(a.slice());
    }
    return { result: a, comparisons: comps, steps, places };
  }
  function stringMatch(t, p) {
    if (!p.length || p.length > t.length) throw new AlgoError('andoza bo‘sh bo‘lmasin va matndan uzun bo‘lmasin');
    const n = t.length, m = p.length, shifts = [], rows = []; let comps = 0;
    for (let s = 0; s <= n - m; s++) {
      let j = 1;
      while (j <= m) { comps++; if (t[s + j - 1] !== p[j - 1]) break; j++; }
      rows.push({ s, matched: j - 1, ok: j > m });
      if (j > m) shifts.push(s);
    }
    return { shifts, comparisons: comps, rows };
  }
  function coinsOf(coins) {
    const c = coins.map((x) => parseInt(x, 10));
    if (!c.length || c.some((x) => !(x > 0)) || new Set(c).size !== c.length) throw new AlgoError('tanga nominallari har xil musbat butun sonlar bo‘lsin');
    return c.sort((x, y) => y - x);
  }
  function change(coins, n0) {
    const c = coinsOf(coins); let rest = n0; const d = [];
    for (const ci of c) { const k = Math.floor(rest / ci); d.push(k); rest -= k * ci; }
    return { coins: c, counts: d, total: d.reduce((s, v) => s + v, 0), rest, paid: n0 - rest };
  }
  function optimalChange(coins, n) {
    const c = coinsOf(coins); const best = [0], how = [null];
    for (let v = 1; v <= n; v++) {
      best[v] = null; how[v] = null;
      for (const ci of c) if (ci <= v && best[v - ci] !== null && (best[v] === null || best[v - ci] + 1 < best[v])) { best[v] = best[v - ci] + 1; how[v] = ci; }
    }
    if (best[n] === null) return { coins: c, counts: null, total: null };
    const cnt = {}; c.forEach((ci) => { cnt[ci] = 0; }); let v = n;
    while (v) { cnt[how[v]]++; v -= how[v]; }
    return { coins: c, counts: c.map((ci) => cnt[ci]), total: best[n] };
  }
  function greedyFails(coins, upto) {
    const out = [];
    for (let v = 1; v <= upto; v++) { const g = change(coins, v), o = optimalChange(coins, v); if (o.total !== null && (g.rest || g.total > o.total)) out.push(v); }
    return out;
  }
  const RULES = ['earliest_end', 'earliest_start', 'shortest'];
  function talksOf(talks) {
    return talks.map((t) => { const s = +t.s, e = +t.e; if (!(e > s)) throw new AlgoError(`${t.name}: tugash vaqti boshlanishdan keyin bo‘lsin`); return { name: String(t.name), s, e }; });
  }
  function schedule(talks, rule = 'earliest_end') {
    if (!RULES.includes(rule)) throw new AlgoError(`noma‘lum mezon: ${rule}`);
    const ts = talksOf(talks);
    const key = { earliest_end: (t) => [t.e, t.s], earliest_start: (t) => [t.s, t.e], shortest: (t) => [t.e - t.s, t.s] }[rule];
    const order = ts.slice().sort((a, b) => { const ka = key(a), kb = key(b); return ka[0] - kb[0] || ka[1] - kb[1]; });
    const chosen = [];
    for (const t of order) if (chosen.every((u) => t.e <= u.s || u.e <= t.s)) chosen.push(t);
    return chosen.sort((a, b) => a.s - b.s).map((t) => t.name);
  }
  function maxCompatible(talks) {
    const ts = talksOf(talks), n = ts.length; let best = 0;
    for (let mask = 1; mask < (1 << n); mask++) {
      const sub = ts.filter((_, i) => mask & (1 << i));
      if (sub.length <= best) continue;
      let ok = true;
      for (let a = 0; a < sub.length && ok; a++) for (let b = a + 1; b < sub.length; b++) if (!(sub[a].e <= sub[b].s || sub[b].e <= sub[a].s)) { ok = false; break; }
      if (ok) best = sub.length;
    }
    return best;
  }
  function run(algo, chk) {
    if (algo === 'max') return maxTrace(chk.list);
    if (algo === 'linear') return linearSearch(chk.x, chk.list);
    if (algo === 'binary') return binarySearch(chk.x, chk.list);
    if (algo === 'bubble') { const r = bubbleSort(chk.list); delete r.log; return { ...r, inversions: inversions(chk.list) }; }
    if (algo === 'insertion') return insertionSort(chk.list);
    if (algo === 'match') return stringMatch(chk.text, chk.pattern);
    if (algo === 'change') { const g = change(chk.coins, chk.n), o = optimalChange(chk.coins, chk.n); return { ...g, optimal: o.total }; }
    if (algo === 'schedule') { const ch = schedule(chk.talks, chk.rule || 'earliest_end'); return { chosen: ch, count: ch.length, optimal: maxCompatible(chk.talks) }; }
    throw new AlgoError(`noma‘lum algoritm: ${algo}`);
  }
  const api = { AlgoError, maxTrace, linearSearch, binarySearch, inversions, bubbleSort, insertionSort, stringMatch, change, optimalChange, greedyFails, RULES, schedule, maxCompatible, run };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Algos = api;
})(typeof self !== 'undefined' ? self : this);
