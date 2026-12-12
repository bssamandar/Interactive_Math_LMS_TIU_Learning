/* Graphs, graph models and trees of module 15 — mirror of tools/lmslib/graphs.py
 * (parity: tests/test_graphs_parity.py). Vertices are canonical strings.
 */
(function (root) {
  'use strict';
  class GraphError extends Error {}
  const MAX_V = 16, MAX_E = 40, SAFE = Number.MAX_SAFE_INTEGER;
  const INT = /^[-+−]?[0-9]{1,9}$/, ELEM = /^[A-Za-z0-9_]+$/;
  const TYPE_NAMES = {
    simple: 'oddiy graf',
    multigraph: 'multigraf',
    pseudograph: 'psevdograf',
    simple_digraph: "oddiy yo'naltirilgan graf",
    digraph: "yo'naltirilgan graf (sirtmoqli)",
    directed_multigraph: "yo'naltirilgan multigraf",
    mixed: 'aralash graf',
  };

  // ---------------------------------------------------------------- parsing and display
  function elem(tok) {
    const t = String(tok).trim().replace(/−/g, '-');
    if (!t) throw new GraphError("bo'sh uch nomi");
    if (INT.test(t)) return String(Number(t));
    if (!ELEM.test(t)) throw new GraphError(`noto'g'ri uch nomi: ${String(tok).trim()}`);
    return t;
  }
  const isInt = (e) => INT.test(e);
  function cmp(a, b) {
    const ia = isInt(a), ib = isInt(b);
    if (ia && ib) return Number(a) - Number(b);
    if (ia !== ib) return ia ? -1 : 1;
    return a < b ? -1 : a > b ? 1 : 0;
  }
  const sorted = (xs) => [...new Set(xs)].sort(cmp);
  const showSet = (xs) => (xs.length ? '{' + sorted(xs).join(', ') + '}' : '∅');
  const showList = (xs) => (xs.length ? '{' + xs.join(', ') + '}' : '∅');

  function vertices(text) {
    let toks;
    if (Array.isArray(text)) toks = text.map(String);
    else {
      let s = String(text).trim();
      if (s === '∅' || s === '{}' || s === '') return [];
      s = s.replace(/^[{}]+|[{}]+$/g, '').trim();
      const m = /^([-+−]?[0-9]{1,9})\s*\.\.\s*([-+−]?[0-9]{1,9})$/.exec(s);
      if (m) {
        const lo = Number(m[1].replace(/−/g, '-')), hi = Number(m[2].replace(/−/g, '-'));
        if (hi < lo) throw new GraphError("oraliq bo'sh");
        if (hi - lo + 1 > MAX_V) throw new GraphError(`ko'pi bilan ${MAX_V} ta uch`);
        const out = [];
        for (let i = lo; i <= hi; i++) out.push(String(i));
        return out;
      }
      toks = s.split(/[,\s]+/).filter(Boolean);
    }
    const out = sorted(toks.map(elem));
    if (out.length > MAX_V) throw new GraphError(`ko'pi bilan ${MAX_V} ta uch`);
    return out;
  }

  const EDGE = /([{(])\s*([^{}(),\s]+)\s*,\s*([^{}(),\s]+)\s*([})])/g;
  function edges(text) {
    let s = String(text ?? '').trim();
    if (s === '∅' || s === '{}' || s === '') return [];
    if ((s.startsWith('{{') && s.endsWith('}}')) || (s.startsWith('{(') && s.endsWith(')}'))) s = s.slice(1, -1);
    const out = [];
    for (const m of s.matchAll(EDGE)) {
      const [, o, a, b, c] = m;
      if ((o === '{') !== (c === '}')) throw new GraphError("qirra {x, y}, yoy (x, y) ko'rinishida yozilsin");
      let x = elem(a), y = elem(b);
      if (o === '{') {
        if (cmp(y, x) < 0) [x, y] = [y, x];
        out.push(['u', x, y]);
      } else out.push(['d', x, y]);
    }
    if (s.replace(EDGE, '').replace(/[,\s]/g, '')) throw new GraphError("qirralar {x, y} (yo'naltirilmagan) yoki (x, y) (yoy) ko'rinishida yozilsin");
    if (out.length > MAX_E) throw new GraphError(`ko'pi bilan ${MAX_E} ta qirra`);
    return out;
  }
  const showEdge = (e) => (e[0] === 'u' ? `{${e[1]}, ${e[2]}}` : `(${e[1]}, ${e[2]})`);

  function graph(chk) {
    const E = edges(chk.E ?? '');
    const ends = E.flatMap((e) => [e[1], e[2]]);
    let V;
    if (chk.V !== undefined && chk.V !== null) {
      V = vertices(chk.V);
      if (!V.length) throw new GraphError("uchlar to'plami bo'sh bo'lmasligi kerak");
      const bad = ends.filter((v) => !V.includes(v));
      if (bad.length) throw new GraphError(`qirra oxiri ${bad[0]} uchlar to'plamida yo'q`);
    } else {
      V = sorted(ends);
      if (!V.length) throw new GraphError("uchlar to'plami bo'sh bo'lmasligi kerak");
      if (V.length > MAX_V) throw new GraphError(`ko'pi bilan ${MAX_V} ta uch`);
    }
    return [V, E];
  }
  const asV = (V) => (Array.isArray(V) ? V : vertices(V));

  // ---------------------------------------------------------------- graph types (table 15.1.1)
  function classify(V, E) {
    V = asV(V);
    const seen = new Map();
    for (const e of E) { const k = e.join('\u0000'); seen.set(k, [e, (seen.get(k)?.[1] || 0) + 1]); }
    const directed = E.some((e) => e[0] === 'd'), undirected = E.some((e) => e[0] === 'u');
    const loops = sorted(E.filter((e) => e[1] === e[2]).map((e) => e[1]));
    const entries = [...seen.values()].sort((p, q) => (p[0][0] < q[0][0] ? -1 : p[0][0] > q[0][0] ? 1 : 0) || cmp(p[0][1], q[0][1]) || cmp(p[0][2], q[0][2]));
    const multi = entries.filter(([e, k]) => k > 1 && e[1] !== e[2]).map(([e, k]) => showEdge(e) + ` ×${k}`);
    const multiple = entries.some(([, k]) => k > 1);
    let t;
    if (directed && undirected) t = 'mixed';
    else if (directed) t = multiple ? 'directed_multigraph' : (loops.length ? 'digraph' : 'simple_digraph');
    else t = loops.length ? 'pseudograph' : (multiple ? 'multigraph' : 'simple');
    const out = {}, inn = {};
    for (const v of V) { out[v] = 0; inn[v] = 0; }
    for (const e of E) if (e[0] === 'd') { out[e[1]]++; inn[e[2]]++; }
    return { value: t, type: t, name: TYPE_NAMES[t], n: V.length, m: E.length, directed, undirected, multiple,
      loops: loops.length > 0, loop_vertices: showSet(loops), multi, arcs: E.filter((e) => e[0] === 'd').length, out, in: inn };
  }

  function nat(x, name, hi) {
    const s = String(x).trim().replace(/−/g, '-');
    if (!/^-?[0-9]{1,16}$/.test(s)) throw new GraphError(`${name} — butun son bo'lishi kerak`);
    const v = Number(s);
    if (v < 0) throw new GraphError(`${name} manfiy bo'lmasligi kerak`);
    if (hi !== undefined && v > hi) throw new GraphError(`${name} ko'pi bilan ${hi}`);
    return v;
  }
  function pairsCount(n) { n = nat(n, 'n', 1e6); return { value: n * (n - 1) / 2 }; }

  // ---------------------------------------------------------------- connectivity, cycles, trees
  function adjOf(V, E) {
    const adj = {};
    for (const v of V) adj[v] = [];
    E.forEach(([, x, y], i) => { adj[x].push([y, i]); if (x !== y) adj[y].push([x, i]); });
    return adj;
  }
  function components(V, E) {
    const adj = adjOf(V, E), seen = new Set(), out = [];
    for (const v of V) {
      if (seen.has(v)) continue;
      const comp = [], stack = [v];
      seen.add(v);
      while (stack.length) {
        const u = stack.pop();
        comp.push(u);
        for (const [w] of adj[u]) if (!seen.has(w)) { seen.add(w); stack.push(w); }
      }
      out.push(sorted(comp));
    }
    return out;
  }
  function cycle(V, E) {
    for (const [, x, y] of E) if (x === y) return [x, x];
    const seen = new Set();
    for (const [, x, y] of E) { const k = x + '\u0000' + y; if (seen.has(k)) return [x, y, x]; seen.add(k); }
    const adj = adjOf(V, E), parent = new Map();
    const nbrs = (u) => [...adj[u]].sort((p, q) => cmp(p[0], q[0]));
    for (const s of V) {
      if (parent.has(s)) continue;
      parent.set(s, null);
      const stack = [[s, nbrs(s), 0]];
      while (stack.length) {
        const top = stack[stack.length - 1];
        const [u, list] = top;
        if (top[2] >= list.length) { stack.pop(); continue; }
        const [w, ei] = list[top[2]++];
        const pu = parent.get(u);
        if (pu !== null && pu[1] === ei) continue;
        if (parent.has(w)) {
          const path = [u];
          while (path[path.length - 1] !== w) path.push(parent.get(path[path.length - 1])[0]);
          path.reverse();
          return path.concat([w]);
        }
        parent.set(w, [u, ei]);
        stack.push([w, nbrs(w), 0]);
      }
    }
    return null;
  }
  function tree(V, E) {
    if (E.some((e) => e[0] === 'd')) throw new GraphError("daraxt — yo'naltirilmagan graf: qirralarni {x, y} ko'rinishida yozing");
    V = asV(V);
    const comps = components(V, E), cyc = cycle(V, E);
    const connected = comps.length === 1, acyclic = cyc === null;
    let reason;
    if (connected && acyclic) reason = `bog'langan va sikl yo'q: daraxt (${V.length} uch, ${E.length} = ${V.length} − 1 qirra)`;
    else if (acyclic) reason = `sikl yo'q, lekin bog'lanmagan (${comps.length} komponent): o'rmon, ${E.length} = ${V.length} − ${comps.length} qirra`;
    else if (!connected) reason = `bog'lanmagan (${comps.length} komponent) va sikl bor: ` + cyc.join(', ');
    else reason = 'sikl bor: ' + cyc.join(', ');
    return { value: connected && acyclic, tree: connected && acyclic, forest: acyclic && !connected, acyclic, connected,
      n: V.length, m: E.length, count: comps.length, components: comps.map(showSet).join(', '),
      cycle: cyc ? cyc.join(', ') : null, reason };
  }
  function simplePaths(V, E, u, v, limit = 500) {
    if (E.some((e) => e[0] === 'd')) throw new GraphError("yo'llar yo'naltirilmagan graf uchun hisoblanadi");
    V = asV(V);
    u = elem(u); v = elem(v);
    if (!V.includes(u) || !V.includes(v)) throw new GraphError("uch grafda yo'q");
    const a0 = adjOf(V, E), adj = {};
    for (const x of V) adj[x] = sorted(a0[x].map((p) => p[0]));
    const out = [];
    const go = (path) => {
      if (out.length > limit) return;
      const x = path[path.length - 1];
      if (x === v) { out.push([...path]); return; }
      for (const w of adj[x]) if (!path.includes(w)) { path.push(w); go(path); path.pop(); }
    };
    go([u]);
    if (out.length > limit) throw new GraphError("yo'llar juda ko'p");
    return { value: out.length, paths: out.map((p) => p.join(', ')) };
  }

  // ---------------------------------------------------------------- rooted trees
  function childrenSpec(text) {
    const s = String(text).trim();
    if (!s) throw new GraphError("daraxt bo'sh");
    const kids = {}, order = [];
    for (const part of s.split(/[;\n]/).filter((p) => p.trim())) {
      const at = part.indexOf(':');
      if (at < 0) throw new GraphError("har bir qism „ota-ona: farzandlar” ko'rinishida bo'lsin (masalan, a: b c)");
      const p = elem(part.slice(0, at));
      const cs = part.slice(at + 1).trim().split(/[,\s]+/).filter(Boolean).map(elem);
      if (p in kids) throw new GraphError(`${p} ning farzandlari ikki marta yozilgan`);
      kids[p] = cs;
      for (const x of [p, ...cs]) if (!order.includes(x)) order.push(x);
    }
    const parent = {};
    for (const [p, cs] of Object.entries(kids)) {
      for (const c of cs) {
        if (c === p) throw new GraphError(`${p} o'zining farzandi bo'la olmaydi`);
        if (c in parent) throw new GraphError(`${c} ning ota-onasi ikkita: ${parent[c]} va ${p}`);
        parent[c] = p;
      }
    }
    const roots = order.filter((x) => !(x in parent));
    if (roots.length !== 1) throw new GraphError(roots.length ? "ildiz aniq emas: aynan bitta uch hech kimning farzandi bo'lmasligi kerak" : 'sikl bor: har bir uchning ota-onasi bor');
    if (order.length > MAX_V) throw new GraphError(`ko'pi bilan ${MAX_V} ta uch`);
    const seen = new Set([roots[0]]), stack = [roots[0]];
    while (stack.length) { const x = stack.pop(); for (const c of kids[x] || []) { seen.add(c); stack.push(c); } }
    if (seen.size !== order.length) throw new GraphError("sikl bor: ba'zi uchlar ildizdan yetib bo'lmaydi");
    for (const x of order) if (!(x in kids)) kids[x] = [];
    return [roots[0], kids, order];
  }
  function reroot(V, E, r) {
    const t = tree(V, E);
    if (!t.tree) throw new GraphError('graf daraxt emas: ' + t.reason);
    V = asV(V);
    r = elem(r);
    if (!V.includes(r)) throw new GraphError(`${r} uchi grafda yo'q`);
    const adj = adjOf(V, E), kids = {};
    for (const v of V) kids[v] = [];
    const order = [r], q = [r], seen = new Set([r]);
    while (q.length) {
      const x = q.shift();
      for (const [w] of [...adj[x]].sort((p, q2) => cmp(p[0], q2[0]))) {
        if (!seen.has(w)) { seen.add(w); kids[x].push(w); order.push(w); q.push(w); }
      }
    }
    return [r, kids, order];
  }
  function rooted(chk) {
    if (chk.T !== undefined && chk.T !== null) return childrenSpec(chk.T);
    const [V, E] = graph(chk);
    return reroot(V, E, chk.root ?? V[0]);
  }
  function spec(r, kids) {
    const out = [], q = [r];
    while (q.length) {
      const x = q.shift();
      if (kids[x] && kids[x].length) { out.push(`${x}: ` + kids[x].join(' ')); q.push(...kids[x]); }
    }
    return out.length ? out.join('; ') : `${r}:`;
  }
  function rtree(r, kids) {
    const parent = {};
    for (const [p, cs] of Object.entries(kids)) for (const c of cs) parent[c] = p;
    const level = { [r]: 0 }, q = [r], bfs = [];
    while (q.length) {
      const x = q.shift();
      bfs.push(x);
      for (const c of kids[x]) { level[c] = level[x] + 1; q.push(c); }
    }
    const h = Math.max(...Object.values(level));
    const leaves = bfs.filter((x) => !kids[x].length), internal = bfs.filter((x) => kids[x].length);
    const degs = [...new Set(internal.map((x) => kids[x].length))].sort((a, b) => a - b);
    const mmax = degs.length ? degs[degs.length - 1] : 0;
    const full = degs.length === 1;
    const levels = [];
    for (let k = 0; k <= h; k++) levels.push(showSet(bfs.filter((x) => level[x] === k)));
    const levelOf = {}, children = {};
    for (const x of bfs) { levelOf[x] = level[x]; children[x] = [...kids[x]]; }
    return { root: r, n: bfs.length, m: bfs.length - 1, height: h, value: h, leaves: showSet(leaves), internal: showSet(internal),
      leaf_count: leaves.length, internal_count: internal.length, m_min: mmax, full, full_m: full ? degs[0] : null,
      binary: mmax <= 2, balanced: leaves.every((x) => level[x] >= h - 1), levels, level_of: levelOf, parent, children,
      spec: spec(r, kids), order: bfs };
  }
  function relative(r, kids, order, v, what) {
    v = elem(v);
    if (!(v in kids)) throw new GraphError(`${v} uchi daraxtda yo'q`);
    const parent = {};
    for (const [p, cs] of Object.entries(kids)) for (const c of cs) parent[c] = p;
    const desc = (x) => kids[x].flatMap((c) => [c, ...desc(c)]);
    switch (what) {
      case 'parent': if (v === r) throw new GraphError("ildizning ota-onasi yo'q"); return { value: parent[v] };
      case 'children': return { value: showSet(kids[v]), count: kids[v].length };
      case 'siblings': { const sib = v === r ? [] : kids[parent[v]].filter((c) => c !== v); return { value: showSet(sib), count: sib.length }; }
      case 'ancestors': {
        const a = []; let x = v;
        while (x !== r) { x = parent[x]; a.push(x); }
        return { value: showSet(a), count: a.length, path: [v, ...a].reverse().join(', ') };
      }
      case 'descendants': { const d = desc(v); return { value: showSet(d), count: d.length }; }
      case 'subtree': { const d = [v, ...desc(v)]; return { value: showSet(d), count: d.length, spec: spec(v, kids) }; }
      case 'level': { let lv = 0, x = v; while (x !== r) { x = parent[x]; lv++; } return { value: lv }; }
    }
    throw new GraphError(`noma'lum so'rov ${what}`);
  }

  // ---------------------------------------------------------------- full m-ary trees (theorems 3–5)
  function mary(m, given, x) {
    m = nat(m, 'm', 1000);
    x = nat(x, given, 1e9);
    if (m < 2) throw new GraphError("m kamida 2 bo'lishi kerak");
    let n, i, l, ok, why, steps;
    if (given === 'i') {
      n = m * x + 1; i = x; l = (m - 1) * x + 1;
      steps = [`n = m·i + 1 = ${m}·${x} + 1 = ${n}`, `l = (m − 1)·i + 1 = ${m - 1}·${x} + 1 = ${l}`];
      ok = true; why = null;
    } else if (given === 'n') {
      n = x;
      ok = n >= 1 && (n - 1) % m === 0;
      i = ok ? (n - 1) / m : null;
      l = ok ? n - i : null;
      steps = [`i = (n − 1)/m = ${n - 1}/${m}` + (ok ? ` = ${i}` : ' — butun emas'),
        `l = ((m − 1)·n + 1)/m = ${(m - 1) * n + 1}/${m}` + (ok ? ` = ${l}` : '')];
      why = ok ? null : `n − 1 = ${n - 1} soni ${m} ga bo'linmaydi: bunday to'la ${m}-ar daraxt yo'q`;
    } else if (given === 'l') {
      l = x;
      ok = l >= 1 && (l - 1) % (m - 1) === 0;
      i = ok ? (l - 1) / (m - 1) : null;
      n = ok ? m * i + 1 : null;
      steps = [`i = (l − 1)/(m − 1) = ${l - 1}/${m - 1}` + (ok ? ` = ${i}` : ' — butun emas'),
        `n = (m·l − 1)/(m − 1) = ${m * l - 1}/${m - 1}` + (ok ? ` = ${n}` : '')];
      why = ok ? null : `l − 1 = ${l - 1} soni m − 1 = ${m - 1} ga bo'linmaydi: bunday to'la ${m}-ar daraxt yo'q`;
    } else throw new GraphError("berilgan kattalik n, i yoki l bo'lishi kerak");
    if (given === 'n' && x < 1) why = 'daraxtda kamida bitta uch bor';
    return { value: ok, valid: ok, n, i, l, edges: ok ? n - 1 : null, steps, reason: why };
  }
  function leafBound(m, h) {
    m = nat(m, 'm', 1000); h = nat(h, 'h', 200);
    if (m < 1) throw new GraphError("m kamida 1 bo'lishi kerak");
    let v = 1;
    for (let k = 0; k < h; k++) { v *= m; if (v > SAFE) throw new GraphError('son juda katta'); }
    return { value: v };
  }
  function minHeight(m, l) {
    m = nat(m, 'm', 1000); l = nat(l, 'l', 1e12);
    if (m < 2 || l < 1) throw new GraphError("m ≥ 2 va l ≥ 1 bo'lishi kerak");
    let h = 0, p = 1;
    while (p < l) { p *= m; h++; }
    return { value: h, low: h ? p / m : 0, high: p };
  }
  function sortBound(n) {
    n = nat(n, 'n', 20);
    let f = 1n;
    for (let k = 2n; k <= BigInt(n); k++) f *= k;
    let h = 0, p = 1n;
    while (p < f) { p *= 2n; h++; }
    return { value: h, factorial: f.toString() };
  }
  function canon(adj, r, parent) {
    return '(' + adj[r].filter((c) => c !== parent).map((c) => canon(adj, c, r)).sort().join('') + ')';
  }
  function freeCanon(n, es) {
    const adj = {};
    for (let i = 0; i < n; i++) adj[i] = [];
    for (const [a, b] of es) { adj[a].push(b); adj[b].push(a); }
    const deg = {};
    for (let i = 0; i < n; i++) deg[i] = adj[i].length;
    let layer = [];
    for (let i = 0; i < n; i++) if (deg[i] <= 1) layer.push(i);
    let left = n;
    while (left > 2) {
      left -= layer.length;
      const nxt = [];
      for (const x of layer) for (const y of adj[x]) { deg[y]--; if (deg[y] === 1) nxt.push(y); }
      layer = nxt;
    }
    return layer.map((c) => canon(adj, c, undefined)).sort()[0];
  }
  function treeCount(n) {
    n = nat(n, 'n', 10);
    if (n < 1) throw new GraphError("n kamida 1 bo'lishi kerak");
    let trees = new Map([['()', []]]);
    for (let k = 2; k <= n; k++) {
      const nxt = new Map();
      for (const es of trees.values()) {
        for (let v = 0; v < k - 1; v++) {
          const e2 = es.concat([[v, k - 1]]);
          const c = freeCanon(k, e2);
          if (!nxt.has(c)) nxt.set(c, e2);
        }
      }
      trees = nxt;
    }
    return { value: trees.size, trees: [...trees.keys()].sort().map((c) => trees.get(c).map(([a, b]) => `${a}-${b}`).join(';')) };
  }

  // ---------------------------------------------------------------- precedence graphs (example 8)
  function program(text) {
    const parts = String(text).split(/[;\n]/).map((p) => p.trim()).filter(Boolean);
    if (!parts.length) throw new GraphError("dastur bo'sh");
    if (parts.length > MAX_V) throw new GraphError(`ko'pi bilan ${MAX_V} ta operator`);
    const out = [];
    parts.forEach((p, idx) => {
      const k = idx + 1;
      const m = /^(?:([A-Za-z][A-Za-z0-9_]*)\s*:(?!=))?\s*([A-Za-z_][A-Za-z0-9_]*)\s*:?=\s*(.+)$/.exec(p);
      if (!m) throw new GraphError(`operator „${p}” — „S${k}: x := ifoda” ko'rinishida bo'lsin`);
      const label = m[1] || `S${k}`;
      if (out.some((o) => o[0] === label)) throw new GraphError(`${label} nomi takrorlangan`);
      out.push([label, m[2], [...new Set(m[3].match(/[A-Za-z_][A-Za-z0-9_]*/g) || [])]]);
    });
    return out;
  }
  function precedence(text, mode = 'flow') {
    const P = program(text), labels = P.map((p) => p[0]), direct = {};
    for (const l of labels) direct[l] = [];
    P.forEach(([li, wi, ri], i) => {
      const deps = [];
      for (const v of ri) for (let j = i - 1; j >= 0; j--) if (P[j][1] === v) { deps.push(j); break; }
      if (mode === 'full') {
        for (let j = i - 1; j >= 0; j--) if (P[j][1] === wi) { deps.push(j); break; }
        for (let j = i - 1; j >= 0; j--) { if (P[j][2].includes(wi)) deps.push(j); if (P[j][1] === wi) break; }
      } else if (mode !== 'flow') throw new GraphError('rejim flow yoki full');
      direct[li] = [...new Set(deps)].sort((a, b) => a - b).map((j) => labels[j]);
    });
    const before = {};
    for (const li of labels) {
      const acc = new Set(), stack = [...direct[li]];
      while (stack.length) { const x = stack.pop(); if (!acc.has(x)) { acc.add(x); stack.push(...direct[x]); } }
      before[li] = labels.filter((l) => acc.has(l));
    }
    const layer = {};
    for (const li of labels) layer[li] = 1 + Math.max(0, ...direct[li].map((x) => layer[x]));
    const steps = Math.max(...Object.values(layer));
    const layers = [];
    for (let k = 1; k <= steps; k++) layers.push(labels.filter((l) => layer[l] === k));
    const d = {}, b = {};
    for (const l of labels) { d[l] = showList(direct[l]); b[l] = showList(before[l]); }
    const arcs = labels.flatMap((y) => before[y].map((x) => `(${x}, ${y})`));
    return { labels, direct: d, before: b, arcs, arc_count: arcs.length,
      direct_arcs: labels.flatMap((y) => direct[y].map((x) => `(${x}, ${y})`)), layers: layers.map(showList), steps,
      _direct: direct, _layer: layer };
  }

  // ---------------------------------------------------------------- dispatcher
  function need(chk, ...ks) { for (const k of ks) if (chk[k] === undefined) throw new GraphError(`${k} berilmagan`); }
  function run(fn, chk) {
    switch (fn) {
      case 'classify': { const [V, E] = graph(chk); return classify(V, E); }
      case 'arcs_from': case 'arcs_to': {
        const [V, E] = graph(chk);
        need(chk, 'v');
        const v = elem(chk.v);
        if (!V.includes(v)) throw new GraphError(`${v} uchi grafda yo'q`);
        const k = fn === 'arcs_from' ? 1 : 2;
        return { value: E.filter((e) => e[0] === 'd' && e[k] === v).length };
      }
      case 'pairs': need(chk, 'n'); return pairsCount(chk.n);
      case 'tree': { const [V, E] = graph(chk); return tree(V, E); }
      case 'paths': { const [V, E] = graph(chk); need(chk, 'u', 'v'); return simplePaths(V, E, chk.u, chk.v); }
      case 'rtree': return rtree(...rooted(chk));
      case 'rel': { const t = rooted(chk); need(chk, 'v', 'what'); return relative(...t, chk.v, chk.what); }
      case 'mary': {
        const g = ['n', 'i', 'l'].filter((k) => chk[k] !== undefined);
        if (g.length !== 1) throw new GraphError("n, i yoki l dan aynan bittasi berilsin");
        need(chk, 'm');
        return mary(chk.m, g[0], chk[g[0]]);
      }
      case 'leaf_bound': need(chk, 'm', 'h'); return leafBound(chk.m, chk.h);
      case 'min_height': need(chk, 'm', 'l'); return minHeight(chk.m, chk.l);
      case 'sort_bound': need(chk, 'n'); return sortBound(chk.n);
      case 'tree_count': need(chk, 'n'); return treeCount(chk.n);
      case 'prec': {
        need(chk, 'P');
        const r = precedence(chk.P, chk.mode || 'flow');
        delete r._direct; delete r._layer;
        if (chk.s !== undefined) {
          const s = String(chk.s).trim();
          if (!(s in r.before)) throw new GraphError(`${s} operatori yo'q`);
          return { ...r, value: r.before[s], direct_value: r.direct[s] };
        }
        return r;
      }
    }
    throw new GraphError(`noma'lum funksiya ${fn}`);
  }

  const api = { GraphError, TYPE_NAMES, vertices, edges, showEdge, showSet, classify, components, tree, simplePaths,
    childrenSpec, reroot, rtree, relative, spec, mary, leafBound, minHeight, sortBound, treeCount, program, precedence,
    run, cmp, graph };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Graphs = api;
})(typeof window !== 'undefined' ? window : globalThis);
