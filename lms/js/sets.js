/* Finite-set engine (module 8). Same grammar and results as tools/lmslib/sets.py
 * (parity-tested in tests/test_sets_parity.py).
 * Values: number (integer), string (atom), {t:'tup', v:[…]}, {t:'set', v:[…sorted, unique]}.
 * API: Sets.SetError, parse, evaluate, value(src, env), envOf(obj), show, same(a, b),
 *      setVars(node), membershipTable(src, vars), regions(src, vars), identical(a, b), bitsOf(set, order)
 */
(function (root) {
  'use strict';
  const NX = root.NumExpr || (typeof require !== 'undefined' ? require('./numexpr.js') : null);
  class SetError extends Error {}
  const MAX_SIZE = 4096;

  const TOKEN = /\s*(?:(\d+)|([A-Z][0-9]*)(?![A-Za-z])|([a-z][A-Za-z0-9_]*|[A-Z][A-Za-z]+)|(\.\.|…|[{}()\[\],|'∪∩−\-\\⊕^×*&~¬∅=≠⊆⊂⊇⊃∈∉Ā:]|𝒫)|(<=|>=|<|>|≤|≥))/y;
  const WORD_OPS = { cup: '∪', cap: '∩', xor: '⊕', in: '∈', notin: '∉', subseteq: '⊆', subset: '⊂' };
  const SYM = { '-': '−', '\\': '−', '^': '⊕', '*': '×', '&': '∩', '¬': '~', ':': '|', '…': '..', '<=': '≤', '>=': '≥' };

  function tokenize(src, spans) {
    const out = []; let pos = 0;
    while (pos < src.length) {
      TOKEN.lastIndex = pos;
      const m = TOKEN.exec(src);
      if (!m || m.index !== pos || TOKEN.lastIndex === pos) {
        while (pos < src.length && /\s/.test(src[pos])) pos++;
        if (pos >= src.length) break;
        const ch = String.fromCodePoint(src.codePointAt(pos));
        out.push(['raw', ch]); if (spans) spans.push([pos, pos + ch.length]);
        pos += ch.length; continue;
      }
      const end = TOKEN.lastIndex;
      if (spans) spans.push([end - m[0].trimStart().length, end]);
      pos = end;
      const [, num, name, word, sym, cmp] = m;
      if (num !== undefined) out.push(['num', Number(num)]);
      else if (name !== undefined) out.push(['name', name]);
      else if (word !== undefined) {
        if (word in WORD_OPS) out.push(['op', WORD_OPS[word]]);
        else if (word === 'comp') out.push(['fn', 'comp']);
        else out.push(['atom', word]);
      } else if (sym !== undefined) {
        if (sym === 'Ā') out.push(['name', 'A'], ['op', "'"]);
        else if (sym === '𝒫') out.push(['fn', 'P']);
        else out.push(['op', SYM[sym] || sym]);
      } else out.push(['op', SYM[cmp] || cmp]);
    }
    return out;
  }

  function parse(src) {
    if (typeof src !== 'string' || !src.trim()) throw new SetError("bo'sh ifoda");
    src = src.replace(/̄/g, "'");
    const spans = [], t = tokenize(src, spans); let i = 0;
    const peek = (k = 0) => t[i + k] || [null, null];
    const eat = (v) => {
      const tok = peek();
      if (tok[0] === null) throw new SetError('ifoda chala tugadi');
      if (v !== undefined && tok[1] !== v) throw new SetError(`'${v}' kutilgan edi, '${tok[1]}' keldi`);
      i++; return tok;
    };
    const at = (...vs) => peek()[0] === 'op' && vs.includes(peek()[1]);

    function relation() {
      const a = level1();
      if (at('=', '≠', '⊆', '⊂', '⊇', '⊃', '∈', '∉', '<', '>', '≤', '≥')) { const op = eat()[1]; return ['rel', op, a, level1()]; }
      return a;
    }
    function level1() {
      let a = level2();
      while (at('∪', '−', '⊕')) { const op = eat()[1]; a = [{ '∪': 'union', '−': 'diff', '⊕': 'xor' }[op], a, level2()]; }
      return a;
    }
    function level2() { let a = level3(); while (at('∩')) { eat(); a = ['inter', a, level3()]; } return a; }
    function level3() { let a = unary(); while (at('×')) { eat(); a = ['prod', a, unary()]; } return a; }
    function unary() {
      if (at('~')) { eat(); return ['comp', unary()]; }
      let a = primary(false);
      while (at("'")) { eat(); a = ['comp', a]; }
      return a;
    }
    function primary(inLit) {
      const [k, v] = peek();
      if (k === 'op' && v === '−' && peek(1)[0] === 'num') { eat(); return ['num', -eat()[1]]; }
      if (k === 'num') { eat(); return ['num', v]; }
      if (k === 'atom') { eat(); return ['atom', v]; }
      if (k === 'name' && v === 'P' && peek(1)[0] === 'op' && peek(1)[1] === '(') { eat(); eat('('); const a = level1(); eat(')'); return ['power', a]; }
      if (k === 'name') { eat(); return ['name', v, inLit]; }
      if (k === 'fn') { eat(); eat('('); const a = level1(); eat(')'); return [v === 'P' ? 'power' : 'comp', a]; }
      if (k === 'op' && v === '∅') { eat(); return ['set', []]; }
      if (k === 'op' && v === '|') { eat(); const a = level1(); eat('|'); return ['card', a]; }
      if (k === 'op' && v === '(') {
        eat(); const a = level1();
        if (at(',')) { const items = [a]; while (at(',')) { eat(); items.push(element()); } eat(')'); return ['tuple', items]; }
        eat(')'); return a;
      }
      if (k === 'op' && v === '{') return literal();
      throw new SetError(v !== null ? `kutilmagan belgi: ${v}` : 'ifoda chala tugadi');
    }
    function element() {
      const save = i; const node = primary(true);
      if (at('∪', '−', '⊕', '∩', '×', "'")) { i = save; return level1(); }
      return node;
    }
    function literal() {
      eat('{');
      if (at('}')) { eat(); return ['set', []]; }
      if (peek()[0] === 'atom' && peek(1)[0] === 'op' && peek(1)[1] === '∈') {
        const j = i; const v = eat()[1]; eat('∈'); const dom = level1();
        if (at('|')) {
          eat(); let depth = 0; const start = i;
          for (;;) {
            const [k2, v2] = peek();
            if (k2 === null) throw new SetError("'}' yetishmaydi");
            if (k2 === 'op' && v2 === '{') depth++;
            if (k2 === 'op' && v2 === '}') { if (depth === 0) break; depth--; }
            i++;
          }
          if (start === i) throw new SetError("to'plam quruvchida shart yo'q");
          const claim = src.slice(spans[start][0], spans[i - 1][1]);
          eat('}');
          return ['builder', v, dom, claim];
        }
        i = j;
      }
      const first = element();
      if (at('..')) {
        eat(); const last = element(); eat('}');
        if (first[0] !== 'num' || last[0] !== 'num') throw new SetError('{a..b} faqat butun sonlar uchun');
        return ['range', first[1], last[1]];
      }
      const items = [first];
      while (at(',')) {
        eat();
        if (at('..')) {
          eat(); eat(','); const last = element();
          if (!items.every((x) => x[0] === 'num') || last[0] !== 'num') throw new SetError("ko'p nuqta faqat butun sonlar uchun");
          eat('}'); return ['range', items[0][1], last[1]];
        }
        items.push(element());
      }
      eat('}');
      return ['set', items];
    }
    const node = relation();
    if (i !== t.length) throw new SetError(`ortiqcha belgi: '${peek()[1]}'`);
    return node;
  }

  // ------------------------------------------------------------ values
  const isSet = (v) => v && typeof v === 'object' && v.t === 'set';
  const isTup = (v) => v && typeof v === 'object' && v.t === 'tup';
  function rank(v) { return typeof v === 'number' ? 0 : typeof v === 'string' ? 1 : isTup(v) ? 2 : 3; }
  function cmp(a, b) {
    const ra = rank(a), rb = rank(b);
    if (ra !== rb) return ra - rb;
    if (ra === 0) return a - b;
    if (ra === 1) return a < b ? -1 : a > b ? 1 : 0;
    if (a.v.length !== b.v.length) return a.v.length - b.v.length;
    for (let k = 0; k < a.v.length; k++) { const c = cmp(a.v[k], b.v[k]); if (c) return c; }
    return 0;
  }
  function mkSet(items) {
    const s = items.slice().sort(cmp); const out = [];
    for (const x of s) if (!out.length || cmp(out[out.length - 1], x) !== 0) out.push(x);
    if (out.length > MAX_SIZE) throw new SetError(`to'plam juda katta (>${MAX_SIZE})`);
    return { t: 'set', v: out };
  }
  const has = (s, x) => s.v.some((y) => cmp(x, y) === 0);
  function show(v) {
    if (typeof v === 'boolean') return v ? 'T' : 'F';
    if (typeof v === 'number' || typeof v === 'string') return String(v);
    if (isTup(v)) return '(' + v.v.map(show).join(', ') + ')';
    if (isSet(v)) return v.v.length ? '{' + v.v.map(show).join(', ') + '}' : '∅';
    throw new SetError("noma'lum qiymat");
  }
  function asSet(v, what) { if (!isSet(v)) throw new SetError(`${what}: to'plam kerak, ${show(v)} keldi`); return v; }

  function evaluate(node, env) {
    env = env || {};
    if (typeof node === 'string') node = parse(node);
    const op = node[0];
    switch (op) {
      case 'num': case 'atom': return node[1];
      case 'name':
        if (node[1] in env) return env[node[1]];
        if (node[2]) return node[1];
        throw new SetError(`${node[1]} to'plami berilmagan`);
      case 'set': return mkSet(node[1].map((x) => evaluate(x, env)));
      case 'range': {
        if (node[2] - node[1] > MAX_SIZE) throw new SetError('oraliq juda katta');
        const a = []; for (let x = node[1]; x <= node[2]; x++) a.push(x); return mkSet(a);
      }
      case 'tuple': return { t: 'tup', v: node[1].map((x) => evaluate(x, env)) };
      case 'builder': {
        const dom = asSet(evaluate(node[2], env), "to'plam quruvchi"); const out = [];
        const claim = NX.parse(node[3]);
        for (const x of dom.v) {
          if (typeof x !== 'number') throw new SetError("to'plam quruvchida soha butun sonlardan iborat bo'lsin");
          let ok;
          try { ok = NX.evaluate(claim, { [node[1]]: x }); } catch (e) { throw new SetError(e.message); }
          if (typeof ok !== 'boolean') throw new SetError("shart rost/yolg'on qiymat bermadi");
          if (ok) out.push(x);
        }
        return mkSet(out);
      }
      case 'card': return asSet(evaluate(node[1], env), '|…|').v.length;
      case 'comp': {
        if (!('U' in env)) throw new SetError("to'ldiruvchi uchun universal to'plam U kerak");
        const u = asSet(env.U, 'U'), a = asSet(evaluate(node[1], env), "to'ldiruvchi");
        return mkSet(u.v.filter((x) => !has(a, x)));
      }
      case 'power': {
        const s = asSet(evaluate(node[1], env), 'P(…)').v;
        if (s.length > 12) throw new SetError('P(S): |S| ≤ 12');
        const out = [];
        for (let m = 0; m < (1 << s.length); m++) out.push(mkSet(s.filter((_, k) => m & (1 << k))));
        return mkSet(out);
      }
      case 'union': case 'inter': case 'diff': case 'xor': {
        const a = asSet(evaluate(node[1], env), op), b = asSet(evaluate(node[2], env), op);
        if (op === 'union') return mkSet(a.v.concat(b.v));
        if (op === 'inter') return mkSet(a.v.filter((x) => has(b, x)));
        if (op === 'diff') return mkSet(a.v.filter((x) => !has(b, x)));
        return mkSet(a.v.filter((x) => !has(b, x)).concat(b.v.filter((x) => !has(a, x))));
      }
      case 'prod': {
        const a = asSet(evaluate(node[1], env), '×'), b = asSet(evaluate(node[2], env), '×');
        const flat = node[1][0] === 'prod';
        if (a.v.length * b.v.length > MAX_SIZE) throw new SetError("Dekart ko'paytma juda katta");
        const out = [];
        for (const x of a.v) for (const y of b.v) out.push({ t: 'tup', v: flat ? x.v.concat([y]) : [x, y] });
        return mkSet(out);
      }
      case 'rel': {
        const r = node[1], a = evaluate(node[2], env), b = evaluate(node[3], env);
        const eq = () => typeof a === typeof b && (typeof a !== 'object' ? a === b : cmp(a, b) === 0 && rank(a) === rank(b));
        if (r === '=') return eq();
        if (r === '≠') return !eq();
        if (['<', '>', '≤', '≥'].includes(r)) {
          if (typeof a !== 'number' || typeof b !== 'number') throw new SetError(`${r} faqat sonlar uchun`);
          return { '<': a < b, '>': a > b, '≤': a <= b, '≥': a >= b }[r];
        }
        if (r === '∈' || r === '∉') return has(asSet(b, r), a) === (r === '∈');
        const A = asSet(a, r), Bs = asSet(b, r);
        const sub = (x, y) => x.v.every((e) => has(y, e));
        return { '⊆': sub(A, Bs), '⊂': sub(A, Bs) && A.v.length < Bs.v.length, '⊇': sub(Bs, A), '⊃': sub(Bs, A) && Bs.v.length < A.v.length }[r];
      }
    }
    throw new SetError(`noma'lum tugun ${op}`);
  }

  function envOf(obj) {
    const out = {};
    for (const [k, v] of Object.entries(obj || {})) out[k] = typeof v === 'string' ? evaluate(parse(v), out) : v;
    return out;
  }
  const value = (src, env) => evaluate(parse(src), envOf(env));
  const same = (a, b, env) => { const e = envOf(env); return show(evaluate(parse(a), e)) === show(evaluate(parse(b), e)); };

  function setVars(node) {
    if (typeof node === 'string') node = parse(node);
    const acc = new Set();
    (function walk(n) {
      if (n[0] === 'name' && !n[2]) acc.add(n[1]);
      for (const x of n.slice(1)) if (Array.isArray(x)) { if (typeof x[0] === 'string') walk(x); else x.forEach((y) => Array.isArray(y) && walk(y)); }
    })(node);
    acc.delete('U');
    return [...acc].sort();
  }
  function member(n, bits) {
    switch (n[0]) {
      case 'name': return n[1] === 'U' ? true : bits[n[1]];
      case 'set': if (!n[1].length) return false; break;
      case 'comp': return !member(n[1], bits);
      case 'union': return member(n[1], bits) || member(n[2], bits);
      case 'inter': return member(n[1], bits) && member(n[2], bits);
      case 'diff': return member(n[1], bits) && !member(n[2], bits);
      case 'xor': return member(n[1], bits) !== member(n[2], bits);
    }
    throw new SetError("a'zolik jadvali faqat ∪, ∩, −, ⊕, to'ldiruvchi, ∅ va U uchun");
  }
  function membershipTable(src, vars) {
    const node = typeof src === 'string' ? parse(src) : src;
    const vs = vars && vars.length ? vars : setVars(node);
    const rows = [];
    for (let m = 0; m < (1 << vs.length); m++) {
      // same order as itertools.product([True, False]): first variable changes slowest, True first
      const bits = {}, row = [];
      vs.forEach((v, k) => { const b = !((m >> (vs.length - 1 - k)) & 1); bits[v] = b; row.push(b); });
      rows.push([row, member(node, bits)]);
    }
    return [vs, rows];
  }
  const regions = (src, vars) => membershipTable(src, vars)[1].filter((r) => r[1]).map((r) => r[0].map((b) => (b ? '1' : '0')).join(''));
  function identical(a, b) {
    const vs = [...new Set(setVars(a).concat(setVars(b)))].sort();
    if (!vs.length) return show(value(a, {})) === show(value(b, {}));
    const ta = membershipTable(a, vs)[1], tb = membershipTable(b, vs)[1];
    return ta.every((r, k) => r[1] === tb[k][1]);
  }
  const bitsOf = (s, order) => order.map((x) => (has(s, x) ? '1' : '0')).join('');

  const api = { SetError, parse, evaluate, value, envOf, show, same, setVars, member, membershipTable, regions, identical, bitsOf, isSet, tokenize };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Sets = api;
})(typeof window !== 'undefined' ? window : globalThis);
