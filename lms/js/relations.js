/* Binary relations on finite sets and equivalence relations of module 14 — mirror of
 * tools/lmslib/relations.py (parity: tests/test_relations_parity.py). Elements are canonical strings.
 */
(function (root) {
  'use strict';
  class RelError extends Error {}
  const NX = () => root.NumExpr || (typeof require !== 'undefined' ? require('./numexpr.js') : null);
  const MAX_ELEMS = 12, MAX_POWER = 64;
  const INT = /^[-+−]?[0-9]{1,9}$/, ELEM = /^[A-Za-z0-9_]+$/;
  const PAIR = /\(\s*([^(),\s]+)\s*,\s*([^(),\s]+)\s*\)/g;

  // ---------------------------------------------------------------- parsing and display
  function elem(tok) {
    const t = String(tok).trim().replace(/−/g, '-');
    if (!t) throw new RelError("bo'sh element");
    if (INT.test(t)) return String(Number(t));
    if (t === 'λ' || t === 'lambda') return 'λ';
    if (!ELEM.test(t)) throw new RelError(`noto'g'ri element: ${String(tok).trim()}`);
    return t;
  }
  const isInt = (e) => INT.test(e);
  function cmp(a, b) {
    const ia = isInt(a), ib = isInt(b);
    if (ia && ib) return Number(a) - Number(b);
    if (ia !== ib) return ia ? -1 : 1;
    return a < b ? -1 : a > b ? 1 : 0;
  }
  const pcmp = (p, q) => cmp(p[0], q[0]) || cmp(p[1], q[1]);
  const uniq = (xs) => [...new Set(xs)];
  const pk = (a, b) => a + '\u0000' + b;

  function elems(text) {
    let toks;
    if (Array.isArray(text)) toks = text.map(String);
    else {
      let s = String(text).trim();
      if (s === '∅' || s === '{}') return [];
      s = s.replace(/^[{}]+|[{}]+$/g, '').trim();
      const m = /^([-+−]?[0-9]{1,9})\s*\.\.\s*([-+−]?[0-9]{1,9})$/.exec(s);
      if (m) {
        const lo = Number(m[1].replace(/−/g, '-')), hi = Number(m[2].replace(/−/g, '-'));
        if (hi < lo) throw new RelError("oraliq bo'sh");
        if (hi - lo + 1 > MAX_ELEMS) throw new RelError(`to'plamda ko'pi bilan ${MAX_ELEMS} ta element`);
        const o = []; for (let i = lo; i <= hi; i++) o.push(String(i)); return o;
      }
      toks = s.split(/[,\s]+/).filter(Boolean);
    }
    const out = uniq(toks.map(elem)).sort(cmp);
    if (out.length > MAX_ELEMS) throw new RelError(`to'plamda ko'pi bilan ${MAX_ELEMS} ta element`);
    return out;
  }

  function pairs(text) {
    let ps;
    if (Array.isArray(text)) ps = text.map(([a, b]) => [elem(String(a)), elem(String(b))]);
    else {
      const s = String(text).trim();
      if (s === '∅' || s === '{}' || s === '') return [];
      const rest = s.replace(PAIR, '');
      if (rest.replace(/[{},\s]/g, '')) throw new RelError("munosabat (x, y) juftliklaridan iborat bo'lishi kerak");
      ps = [...s.matchAll(PAIR)].map((m) => [elem(m[1]), elem(m[2])]);
    }
    const seen = new Set(), out = [];
    for (const p of ps) { const k = pk(p[0], p[1]); if (!seen.has(k)) { seen.add(k); out.push(p); } }
    out.sort(pcmp);
    if (out.length > MAX_ELEMS * MAX_ELEMS) throw new RelError('munosabat juda katta');
    return out;
  }

  function blocks(text) {
    if (Array.isArray(text)) return text.map(elems);
    let s = String(text).trim();
    if (s.startsWith('{{') && s.endsWith('}}')) s = s.slice(1, -1);
    const found = [...s.matchAll(/\{([^{}]*)\}|∅/g)].map((m) => (m[1] === undefined ? '' : m[1]));
    if (s.replace(/\{[^{}]*\}|∅|[,\s]/g, '')) throw new RelError("qism to'plamlar {…}, {…} ko'rinishida yozilsin");
    if (!found.length) throw new RelError("qism to'plamlar yo'q");
    return found.map((b) => (b.trim() ? elems(b) : []));
  }

  const showSet = (xs) => (xs.length ? '{' + xs.join(', ') + '}' : '∅');
  const show = (R) => (R.length ? '{' + R.map(([a, b]) => `(${a}, ${b})`).join(', ') + '}' : '∅');
  const showBlocks = (bs) => bs.map(showSet).join(', ');

  function matrixPairs(A, rows) {
    A = elems(A);
    const rs = String(rows).split(/[/;\n]/).filter((r) => r.trim()).map((r) => r.replace(/\s/g, ''));
    if (rs.length !== A.length || rs.some((r) => r.length !== A.length || /[^01]/.test(r)))
      throw new RelError(`matritsa ${A.length}×${A.length} o'lchamli, 0 va 1 lardan iborat bo'lishi kerak`);
    const out = [];
    A.forEach((a, i) => A.forEach((b, j) => { if (rs[i][j] === '1') out.push([a, b]); }));
    return out;
  }
  function toMatrix(A, R) {
    A = elems(A); const S = new Set(pairs(R).map((p) => pk(p[0], p[1])));
    return A.map((a) => A.map((b) => (S.has(pk(a, b)) ? '1' : '0')).join('')).join('/');
  }
  function rulePairs(A, rule, B) {
    A = elems(A); const Bs = B !== undefined && B !== null ? elems(B) : A;
    if (A.concat(Bs).some((x) => !isInt(x))) throw new RelError('qoida faqat butun sonlar to\'plamida');
    const out = [];
    for (const x of A) for (const y of Bs) {
      let v;
      try { v = NX().value(String(rule).replace(/−/g, '-'), { a: Number(x), b: Number(y) }); } catch (e) {
        if (e instanceof NX().NumError) throw new RelError(`qoida: ${e.message}`); throw e;
      }
      if (typeof v !== 'boolean') throw new RelError("qoida rost/yolg'on bo'lishi kerak (masalan a ≤ b)");
      if (v) out.push([x, y]);
    }
    return out;
  }
  function rel(chk, key = 'R') {
    if (chk[key] !== undefined && chk[key] !== null) return pairs(chk[key]);
    if (key === 'R' && chk.matrix != null) return matrixPairs(chk.A, chk.matrix);
    if (key === 'R' && chk.rule != null) return rulePairs(chk.A, chk.rule);
    throw new RelError(`${key} berilmagan`);
  }
  function checkIn(A, R) {
    const S = new Set(A);
    for (const [a, b] of R) if (!S.has(a) || !S.has(b)) throw new RelError(`(${a}, ${b}) juftligi A × A da emas`);
  }

  // ---------------------------------------------------------------- properties
  function props(A, R) {
    A = elems(A); R = pairs(R); checkIn(A, R);
    const S = new Set(R.map((p) => pk(p[0], p[1]))), has = (a, b) => S.has(pk(a, b));
    const out = {};
    const set = (k, w) => { out[k] = w === null; out['why_' + k] = w || ''; };
    const first = (xs) => (xs.length ? xs[0] : null);
    let w = null;
    for (const a of A) if (!has(a, a)) { w = `(${a}, ${a}) ∉ R`; break; }
    set('reflexive', w); w = null;
    for (const a of A) if (has(a, a)) { w = `(${a}, ${a}) ∈ R`; break; }
    set('irreflexive', w); w = null;
    for (const [a, b] of R) if (!has(b, a)) { w = `(${a}, ${b}) ∈ R, (${b}, ${a}) ∉ R`; break; }
    set('symmetric', w); w = null;
    for (const [a, b] of R) if (a !== b && has(b, a)) { w = `(${a}, ${b}), (${b}, ${a}) ∈ R, ${a} ≠ ${b}`; break; }
    set('antisymmetric', w); w = null;
    for (const [a, b] of R) if (has(b, a)) { w = a !== b ? `(${a}, ${b}), (${b}, ${a}) ∈ R` : `(${a}, ${a}) ∈ R`; break; }
    set('asymmetric', w); w = null;
    outer: for (const [a, b] of R) for (const [b2, c] of R) if (b2 === b && !has(a, c)) { w = `(${a}, ${b}), (${b}, ${c}) ∈ R, (${a}, ${c}) ∉ R`; break outer; }
    set('transitive', w);
    void first;
    out.equivalence = out.reflexive && out.symmetric && out.transitive;
    out.value = out.equivalence;
    out.props = [['reflexive', 'R'], ['symmetric', 'S'], ['antisymmetric', 'AS'], ['transitive', 'T']]
      .filter(([k]) => out[k]).map(([, t]) => t).join(',') || '-';
    out.size = R.length;
    out.matrix = A.map((a) => A.map((b) => (has(a, b) ? '1' : '0')).join('')).join('/');
    return out;
  }

  // ---------------------------------------------------------------- operations
  function compose(R, S) {
    R = pairs(R); S = pairs(S);
    const paths = [], got = new Map();
    for (const [a, b] of R) for (const [b2, c] of S) if (b2 === b) { paths.push(`${a}→${b}→${c}`); got.set(pk(a, c), [a, c]); }
    const v = [...got.values()].sort(pcmp);
    return { value: show(v), size: v.length, paths, pairs: v.map((p) => [p[0], p[1]]) };
  }
  function power(R, n) {
    n = Number(n);
    if (!Number.isInteger(n) || n < 1 || n > MAX_POWER) throw new RelError(`n 1 dan ${MAX_POWER} gacha`);
    R = pairs(R);
    let cur = R; const seq = [show(R)];
    for (let k = 0; k < n - 1; k++) { cur = pairs(compose(cur, R).pairs); seq.push(show(cur)); }
    return { value: show(cur), size: cur.length, powers: seq };
  }
  function setop(R1, R2, op) {
    const a = pairs(R1), b = pairs(R2);
    const ka = new Set(a.map((p) => pk(...p))), kb = new Set(b.map((p) => pk(...p)));
    op = { cup: '∪', cap: '∩', '-': '−', minus: '−', xor: '⊕', '^': '⊕' }[op] || op;
    let v;
    if (op === '∪') v = a.concat(b.filter((p) => !ka.has(pk(...p))));
    else if (op === '∩') v = a.filter((p) => kb.has(pk(...p)));
    else if (op === '−') v = a.filter((p) => !kb.has(pk(...p)));
    else if (op === '⊕') v = a.filter((p) => !kb.has(pk(...p))).concat(b.filter((p) => !ka.has(pk(...p))));
    else throw new RelError(`noma'lum amal ${op}`);
    v.sort(pcmp);
    return { value: show(v), size: v.length };
  }
  function inverse(R) { const v = pairs(pairs(R).map(([a, b]) => [b, a])); return { value: show(v), size: v.length }; }
  function complement(A, R, B) {
    A = elems(A); const Bs = B !== undefined && B !== null ? elems(B) : A;
    const S = new Set(pairs(R).map((p) => pk(...p))), v = [];
    for (const a of A) for (const b of Bs) if (!S.has(pk(a, b))) v.push([a, b]);
    return { value: show(v), size: v.length };
  }
  function classesOf(A, has) {
    const seen = new Set(), out = [];
    for (const a of A) {
      if (seen.has(a)) continue;
      const c = A.filter((b) => has(a, b));
      c.forEach((x) => seen.add(x)); out.push(c);
    }
    return out;
  }
  function closure(A, R, kind = 'e') {
    A = elems(A); R = pairs(R); checkIn(A, R);
    const S = new Map(R.map((p) => [pk(...p), p]));
    const add = (a, b) => { const k = pk(a, b); if (S.has(k)) return false; S.set(k, [a, b]); return true; };
    if (!['r', 's', 't', 'e'].includes(kind)) throw new RelError('closure turi: r, s, t yoki e');
    if (kind === 'r' || kind === 'e') A.forEach((a) => add(a, a));
    if (kind === 's' || kind === 'e') [...S.values()].forEach(([a, b]) => add(b, a));
    if (kind === 't' || kind === 'e') {
      let changed = true;
      while (changed) {
        changed = false;
        const cur = [...S.values()];
        for (const [a, b] of cur) for (const [b2, c] of cur) if (b2 === b && add(a, c)) changed = true;
      }
    }
    const v = [...S.values()].sort(pcmp);
    const out = { value: show(v), size: v.length, added: v.length - R.length };
    if (kind === 'e') { const cs = classesOf(A, (a, b) => S.has(pk(a, b))); out.classes = showBlocks(cs); out.count = cs.length; }
    return out;
  }
  function classes(A, R) {
    const p = props(A, R);
    if (!p.equivalence) {
      const miss = [['reflexive', p.why_reflexive], ['symmetric', p.why_symmetric], ['transitive', p.why_transitive]]
        .filter(([k]) => !p[k]).map(([, w]) => w);
      throw new RelError('ekvivalentlik munosabati emas: ' + miss.join('; '));
    }
    A = elems(A); const S = new Set(pairs(R).map((q) => pk(...q)));
    const cs = classesOf(A, (a, b) => S.has(pk(a, b)));
    return { value: showBlocks(cs), count: cs.length, sizes: cs.map((c) => c.length) };
  }
  function eqclass(A, R, a) {
    classes(A, R);
    a = elem(String(a)); A = elems(A);
    const S = new Set(pairs(R).map((q) => pk(...q)));
    if (!A.includes(a)) throw new RelError(`${a} ∉ A`);
    const c = A.filter((b) => S.has(pk(a, b)));
    return { value: showSet(c), size: c.length };
  }
  function partition(S, bs) {
    S = elems(S); bs = blocks(bs);
    const where = new Map(); let reason = '';
    outer: for (let i = 0; i < bs.length; i++) {
      const b = bs[i];
      if (!b.length) { reason = `${i + 1}-qism to'plam bo'sh`; break; }
      for (const x of b) {
        if (!S.includes(x)) { reason = `${x} ∉ S`; break outer; }
        if (where.has(x)) { reason = `${x} ikki qism to'plamda (${where.get(x) + 1}- va ${i + 1}-)`; break outer; }
        where.set(x, i);
      }
    }
    if (!reason) { const miss = S.filter((x) => !where.has(x)); if (miss.length) reason = `${miss[0]} hech bir qism to'plamda yo'q`; }
    const out = { value: !reason, reason, blocks: bs.length };
    if (!reason) {
      const v = []; bs.forEach((b) => b.forEach((x) => b.forEach((y) => v.push([x, y]))));
      v.sort(pcmp); out.pairs = show(v); out.size = v.length;
    }
    return out;
  }

  // ---------------------------------------------------------------- counting
  const TRANSITIVE = [1, 2, 13, 171, 3994, 154303, 9415189];
  const BELL = [1, 1, 2, 5, 15, 52, 203, 877, 4140, 21147, 115975];
  function count(n, kind = 'all', m) {
    n = Number(n);
    if (!Number.isInteger(n) || n < 0 || n > 7) throw new RelError('n 0 dan 7 gacha');
    const d = n, off = n * (n - 1), half = off / 2;
    let v;
    if (kind === 'from') {
      m = Number(m);
      if (!Number.isInteger(m) || m < 0 || m * n > 52) throw new RelError("m·n ko'pi bilan 52");
      v = 2 ** (m * n);
    } else if (kind === 'transitive') {
      if (n > 6) throw new RelError('tranzitiv munosabatlar soni n ≤ 6 uchun');
      v = TRANSITIVE[n];
    } else {
      const table = {
        all: 2 ** (n * n), reflexive: 2 ** off, irreflexive: 2 ** off, symmetric: 2 ** (d + half),
        antisymmetric: 2 ** d * 3 ** half, asymmetric: 3 ** half, refsym: 2 ** half,
        neither: n > 0 ? 2 ** (n * n) - 2 * 2 ** off : 0, equivalence: BELL[n],
      };
      if (!(kind in table)) throw new RelError(`noma'lum tur ${kind}`);
      v = table[kind];
    }
    return { value: v };
  }
  function cong(a, m, lo = -10, hi = 10) {
    a = Number(a); m = Number(m); lo = Number(lo); hi = Number(hi);
    if (m < 1) throw new RelError("m musbat bo'lishi kerak");
    if (hi - lo > 200) throw new RelError('oraliq juda katta');
    const md = (x) => ((x % m) + m) % m, r = md(a), xs = [];
    for (let x = lo; x <= hi; x++) if (md(x) === r) xs.push(x);
    return { value: xs.join(', '), rep: r, list: xs };
  }

  // ---------------------------------------------------------------- dispatcher
  function need(chk, ...ks) { for (const k of ks) if (chk[k] === undefined) throw new RelError(`${k} berilmagan`); }
  function run(fn, chk) {
    switch (fn) {
      case 'props': need(chk, 'A'); return props(chk.A, rel(chk));
      case 'compose': return compose(rel(chk), rel(chk, 'S'));
      case 'power': need(chk, 'n'); return power(rel(chk), chk.n);
      case 'setop': need(chk, 'op'); return setop(rel(chk, 'R1'), rel(chk, 'R2'), chk.op);
      case 'inverse': return inverse(rel(chk));
      case 'complement': need(chk, 'A'); return complement(chk.A, rel(chk), chk.B);
      case 'closure': need(chk, 'A'); return closure(chk.A, rel(chk), chk.type || 'e');
      case 'classes': need(chk, 'A'); return classes(chk.A, rel(chk));
      case 'eqclass': need(chk, 'A', 'a'); return eqclass(chk.A, rel(chk), chk.a);
      case 'partition': need(chk, 'S', 'blocks'); return partition(chk.S, chk.blocks);
      case 'count': need(chk, 'n'); return count(chk.n, chk.type || 'all', chk.m);
      case 'cong': need(chk, 'a', 'm'); return cong(chk.a, chk.m, chk.lo ?? -10, chk.hi ?? 10);
      case 'rule': { need(chk, 'A', 'rule'); const R = rulePairs(chk.A, chk.rule, chk.B); return { value: show(R), size: R.length }; }
      case 'matrix': { need(chk, 'A'); const R = rel(chk); return { value: toMatrix(chk.A, R), size: R.length, pairs: show(R) }; }
    }
    throw new RelError(`noma'lum funksiya ${fn}`);
  }

  const api = { RelError, elems, pairs, blocks, show, showSet, showBlocks, matrixPairs, toMatrix, rulePairs, props,
    compose, power, setop, inverse, complement, closure, classes, eqclass, partition, count, cong, run, cmp };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Relations = api;
})(typeof window !== 'undefined' ? window : globalThis);
