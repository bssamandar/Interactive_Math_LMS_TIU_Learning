"""Graphs, graph models and trees (module 15).

Mirrors lms/js/graphs.js (parity-tested in tests/test_graphs_parity.py).

Text formats
  vertices     {a, b, c}   1..6   a, b, c          (integers or words such as a, S1, x2)
  edges        {p, q}, {p, q}, (q, r), {r, r}      {x, y} — undirected edge, (x, y) — directed arc (yoy);
                                                   a repeated edge is a multiple edge, {x, x} / (x, x) is a loop
  rooted tree  a: b f g; b: c; c: d e               "parent: children" (children in their order);
                                                   the root is the only vertex that is nobody's child
  program      S1: a := 0; S2: b := 1; S3: c := a + 1      (one assignment per statement; ";" or new line)
Vertices are kept as canonical strings; integers are ordered by value and come before words.
Errors raise GraphError (a ValueError).
"""
from __future__ import annotations

import re
from typing import Dict, List, Optional, Sequence, Tuple

MAX_V = 16
MAX_E = 40
_INT = re.compile(r"^[-+−]?[0-9]{1,9}$")
_ELEM = re.compile(r"^[A-Za-z0-9_]+$")
_SAFE = 2 ** 53 - 1

TYPE_NAMES = {
    "simple": "oddiy graf",
    "multigraph": "multigraf",
    "pseudograph": "psevdograf",
    "simple_digraph": "oddiy yo'naltirilgan graf",
    "digraph": "yo'naltirilgan graf (sirtmoqli)",
    "directed_multigraph": "yo'naltirilgan multigraf",
    "mixed": "aralash graf",
}


class GraphError(ValueError):
    pass


# ---------------------------------------------------------------- parsing and display
def _elem(tok) -> str:
    t = str(tok).strip().replace("−", "-")
    if not t:
        raise GraphError("bo'sh uch nomi")
    if _INT.match(t):
        return str(int(t))
    if not _ELEM.match(t):
        raise GraphError(f"noto'g'ri uch nomi: {str(tok).strip()}")
    return t


def _key(e: str):
    return (0, int(e), "") if _INT.match(e) else (1, 0, e)


def _sorted(xs) -> List[str]:
    return sorted(set(xs), key=_key)


def show_set(xs: Sequence[str]) -> str:
    return "{" + ", ".join(_sorted(xs)) + "}" if xs else "∅"


def vertices(text) -> List[str]:
    if isinstance(text, (list, tuple)):
        toks = [str(x) for x in text]
    else:
        s = str(text).strip()
        if s in ("∅", "{}", ""):
            return []
        s = s.strip("{}").strip()
        m = re.match(r"^([-+−]?[0-9]{1,9})\s*\.\.\s*([-+−]?[0-9]{1,9})$", s)
        if m:
            lo, hi = int(m.group(1).replace("−", "-")), int(m.group(2).replace("−", "-"))
            if hi < lo:
                raise GraphError("oraliq bo'sh")
            if hi - lo + 1 > MAX_V:
                raise GraphError(f"ko'pi bilan {MAX_V} ta uch")
            return [str(i) for i in range(lo, hi + 1)]
        toks = [t for t in re.split(r"[,\s]+", s) if t]
    out = _sorted(_elem(t) for t in toks)
    if len(out) > MAX_V:
        raise GraphError(f"ko'pi bilan {MAX_V} ta uch")
    return out


Edge = Tuple[str, str, str]      # (kind "u" | "d", x, y); an undirected edge keeps x ≤ y


_EDGE_RE = re.compile(r"([{(])\s*([^{}(),\s]+)\s*,\s*([^{}(),\s]+)\s*([})])")


def edges(text) -> List[Edge]:
    """'{p, q}, (q, r), {r, r}' → list of edges in the given order (repeats kept)."""
    s = str(text).strip()
    if s in ("∅", "{}", ""):
        return []
    if s.startswith("{{") and s.endswith("}}") or s.startswith("{(") and s.endswith(")}"):
        s = s[1:-1]
    out: List[Edge] = []
    for o, a, b, c in _EDGE_RE.findall(s):
        if (o == "{") != (c == "}"):
            raise GraphError("qirra {x, y}, yoy (x, y) ko'rinishida yozilsin")
        x, y = _elem(a), _elem(b)
        if o == "{":
            if _key(y) < _key(x):
                x, y = y, x
            out.append(("u", x, y))
        else:
            out.append(("d", x, y))
    if re.sub(r"[,\s]", "", _EDGE_RE.sub("", s)):
        raise GraphError("qirralar {x, y} (yo'naltirilmagan) yoki (x, y) (yoy) ko'rinishida yozilsin")
    if len(out) > MAX_E:
        raise GraphError(f"ko'pi bilan {MAX_E} ta qirra")
    return out


def show_edge(e: Edge) -> str:
    return ("{%s, %s}" if e[0] == "u" else "(%s, %s)") % (e[1], e[2])


def _graph(chk) -> Tuple[List[str], List[Edge]]:
    E = edges(chk.get("E", ""))
    ends = [v for e in E for v in e[1:]]
    if chk.get("V") is not None:
        V = vertices(chk["V"])
        if not V:
            raise GraphError("uchlar to'plami bo'sh bo'lmasligi kerak")
        bad = [v for v in ends if v not in V]
        if bad:
            raise GraphError(f"qirra oxiri {bad[0]} uchlar to'plamida yo'q")
    else:
        V = _sorted(ends)
        if not V:
            raise GraphError("uchlar to'plami bo'sh bo'lmasligi kerak")
        if len(V) > MAX_V:
            raise GraphError(f"ko'pi bilan {MAX_V} ta uch")
    return V, E


# ---------------------------------------------------------------- graph types (table 15.1.1)
def classify(V, E) -> Dict:
    V = vertices(V) if not isinstance(V, list) else V
    seen: Dict[Edge, int] = {}
    for e in E:
        seen[e] = seen.get(e, 0) + 1
    directed = any(e[0] == "d" for e in E)
    undirected = any(e[0] == "u" for e in E)
    loops = _sorted(e[1] for e in E if e[1] == e[2])
    multi = [show_edge(e) + (" ×%d" % k) for e, k in sorted(seen.items(), key=lambda t: (t[0][0], _key(t[0][1]), _key(t[0][2])))
             if k > 1 and e[1] != e[2]]
    multiple = any(k > 1 for e, k in seen.items())          # a repeated loop also counts as a multiple edge
    if directed and undirected:
        t = "mixed"
    elif directed:
        t = "directed_multigraph" if multiple else ("digraph" if loops else "simple_digraph")
    else:
        t = "pseudograph" if loops else ("multigraph" if multiple else "simple")
    outd = {v: 0 for v in V}
    ind = {v: 0 for v in V}
    for e in E:
        if e[0] == "d":
            outd[e[1]] += 1
            ind[e[2]] += 1
    return {"value": t, "type": t, "name": TYPE_NAMES[t], "n": len(V), "m": len(E),
            "directed": directed, "undirected": undirected, "multiple": multiple, "loops": bool(loops),
            "loop_vertices": show_set(loops), "multi": multi,
            "arcs": sum(1 for e in E if e[0] == "d"), "out": outd, "in": ind}


def pairs_count(n) -> Dict:
    n = _nat(n, "n", 10 ** 6)
    return {"value": n * (n - 1) // 2}


def _nat(x, name, hi=None) -> int:
    s = str(x).strip().replace("−", "-")
    if not re.match(r"^-?[0-9]{1,16}$", s):
        raise GraphError(f"{name} — butun son bo'lishi kerak")
    v = int(s)
    if v < 0:
        raise GraphError(f"{name} manfiy bo'lmasligi kerak")
    if hi is not None and v > hi:
        raise GraphError(f"{name} ko'pi bilan {hi}")
    return v


# ---------------------------------------------------------------- connectivity, cycles, trees
def _adj(V, E):
    adj = {v: [] for v in V}
    for i, (k, x, y) in enumerate(E):
        adj[x].append((y, i))
        if x != y:
            adj[y].append((x, i))
    return adj


def components(V, E) -> List[List[str]]:
    adj, seen, out = _adj(V, E), set(), []
    for v in V:
        if v in seen:
            continue
        comp, stack = [], [v]
        seen.add(v)
        while stack:
            u = stack.pop()
            comp.append(u)
            for w, _ in adj[u]:
                if w not in seen:
                    seen.add(w)
                    stack.append(w)
        out.append(_sorted(comp))
    return out


def _cycle(V, E) -> Optional[List[str]]:
    """A simple cycle (closed, first = last vertex) of the undirected multigraph, or None."""
    for (k, x, y) in E:
        if x == y:
            return [x, x]
    seen: Dict[Tuple[str, str], int] = {}
    for (k, x, y) in E:
        if (x, y) in seen:
            return [x, y, x]
        seen[(x, y)] = 1
    adj = _adj(V, E)
    parent: Dict[str, Optional[Tuple[str, int]]] = {}
    for s in V:
        if s in parent:
            continue
        parent[s] = None
        stack = [(s, iter(sorted(adj[s], key=lambda t: _key(t[0]))))]
        while stack:
            u, it = stack[-1]
            nxt = next(it, None)
            if nxt is None:
                stack.pop()
                continue
            w, ei = nxt
            if parent[u] is not None and parent[u][1] == ei:
                continue
            if w in parent:
                # back edge u–w: the cycle is w … u w along the tree path
                path = [u]
                while path[-1] != w:
                    path.append(parent[path[-1]][0])
                path.reverse()
                return path + [w]
            parent[w] = (u, ei)
            stack.append((w, iter(sorted(adj[w], key=lambda t: _key(t[0])))))
    return None


def tree(V, E) -> Dict:
    if any(e[0] == "d" for e in E):
        raise GraphError("daraxt — yo'naltirilmagan graf: qirralarni {x, y} ko'rinishida yozing")
    V = vertices(V) if not isinstance(V, list) else V
    comps = components(V, E)
    cyc = _cycle(V, E)
    connected = len(comps) == 1
    acyclic = cyc is None
    if connected and acyclic:
        reason = f"bog'langan va sikl yo'q: daraxt ({len(V)} uch, {len(E)} = {len(V)} − 1 qirra)"
    elif acyclic:
        reason = f"sikl yo'q, lekin bog'lanmagan ({len(comps)} komponent): o'rmon, {len(E)} = {len(V)} − {len(comps)} qirra"
    elif not connected:
        reason = f"bog'lanmagan ({len(comps)} komponent) va sikl bor: " + ", ".join(cyc)
    else:
        reason = "sikl bor: " + ", ".join(cyc)
    return {"value": connected and acyclic, "tree": connected and acyclic, "forest": acyclic and not connected,
            "acyclic": acyclic, "connected": connected, "n": len(V), "m": len(E), "count": len(comps),
            "components": ", ".join(show_set(c) for c in comps), "cycle": ", ".join(cyc) if cyc else None,
            "reason": reason}


def simple_paths(V, E, u, v, limit=500) -> Dict:
    """All simple paths from u to v in an undirected graph (each edge used as a separate edge)."""
    if any(e[0] == "d" for e in E):
        raise GraphError("yo'llar yo'naltirilmagan graf uchun hisoblanadi")
    V = vertices(V) if not isinstance(V, list) else V
    u, v = _elem(u), _elem(v)
    if u not in V or v not in V:
        raise GraphError("uch grafda yo'q")
    adj = {x: _sorted(w for w, _ in ys) for x, ys in _adj(V, E).items()}
    out: List[List[str]] = []

    def go(path):
        if len(out) > limit:
            return
        x = path[-1]
        if x == v:
            out.append(list(path))
            return
        for w in adj[x]:
            if w not in path:
                path.append(w)
                go(path)
                path.pop()

    go([u])
    if len(out) > limit:
        raise GraphError("yo'llar juda ko'p")
    return {"value": len(out), "paths": [", ".join(p) for p in out]}


# ---------------------------------------------------------------- rooted trees
def _children_spec(text) -> Tuple[str, Dict[str, List[str]], List[str]]:
    s = str(text).strip()
    if not s:
        raise GraphError("daraxt bo'sh")
    kids: Dict[str, List[str]] = {}
    order: List[str] = []
    for part in [p for p in re.split(r"[;\n]", s) if p.strip()]:
        if ":" not in part:
            raise GraphError("har bir qism „ota-ona: farzandlar” ko'rinishida bo'lsin (masalan, a: b c)")
        p, ch = part.split(":", 1)
        p = _elem(p)
        cs = [_elem(c) for c in re.split(r"[,\s]+", ch.strip()) if c]
        if p in kids:
            raise GraphError(f"{p} ning farzandlari ikki marta yozilgan")
        kids[p] = cs
        for x in [p] + cs:
            if x not in order:
                order.append(x)
    parent: Dict[str, str] = {}
    for p, cs in kids.items():
        for c in cs:
            if c == p:
                raise GraphError(f"{p} o'zining farzandi bo'la olmaydi")
            if c in parent:
                raise GraphError(f"{c} ning ota-onasi ikkita: {parent[c]} va {p}")
            parent[c] = p
    roots = [x for x in order if x not in parent]
    if len(roots) != 1:
        raise GraphError("ildiz aniq emas: aynan bitta uch hech kimning farzandi bo'lmasligi kerak"
                         if roots else "sikl bor: har bir uchning ota-onasi bor")
    if len(order) > MAX_V:
        raise GraphError(f"ko'pi bilan {MAX_V} ta uch")
    # every vertex must be reachable from the root (no cycle among the others)
    seen, stack = {roots[0]}, [roots[0]]
    while stack:
        x = stack.pop()
        for c in kids.get(x, []):
            seen.add(c)
            stack.append(c)
    if len(seen) != len(order):
        raise GraphError("sikl bor: ba'zi uchlar ildizdan yetib bo'lmaydi")
    for x in order:
        kids.setdefault(x, [])
    return roots[0], kids, order


def _reroot(V, E, root) -> Tuple[str, Dict[str, List[str]], List[str]]:
    t = tree(V, E)
    if not t["tree"]:
        raise GraphError("graf daraxt emas: " + t["reason"])
    V = vertices(V) if not isinstance(V, list) else V
    root = _elem(root)
    if root not in V:
        raise GraphError(f"{root} uchi grafda yo'q")
    adj = _adj(V, E)
    kids: Dict[str, List[str]] = {v: [] for v in V}
    order, q, seen = [root], [root], {root}
    while q:
        x = q.pop(0)
        for w, _ in sorted(adj[x], key=lambda t: _key(t[0])):
            if w not in seen:
                seen.add(w)
                kids[x].append(w)
                order.append(w)
                q.append(w)
    return root, kids, order


def _rooted(chk):
    if chk.get("T") is not None:
        return _children_spec(chk["T"])
    V, E = _graph(chk)
    return _reroot(V, E, chk.get("root", V[0]))


def spec(root, kids, order=None) -> str:
    out, q = [], [root]
    while q:
        x = q.pop(0)
        if kids.get(x):
            out.append(f"{x}: " + " ".join(kids[x]))
            q.extend(kids[x])
    return "; ".join(out) if out else f"{root}:"


def rtree(root, kids, order) -> Dict:
    parent = {c: p for p, cs in kids.items() for c in cs}
    level = {root: 0}
    q = [root]
    bfs = []
    while q:
        x = q.pop(0)
        bfs.append(x)
        for c in kids[x]:
            level[c] = level[x] + 1
            q.append(c)
    h = max(level.values())
    leaves = [x for x in bfs if not kids[x]]
    internal = [x for x in bfs if kids[x]]
    degs = sorted({len(kids[x]) for x in internal})
    mmax = max(degs) if degs else 0
    full = len(degs) == 1
    balanced = all(level[x] >= h - 1 for x in leaves)
    levels = [_sorted(x for x in bfs if level[x] == k) for k in range(h + 1)]
    return {"root": root, "n": len(bfs), "m": len(bfs) - 1, "height": h, "value": h,
            "leaves": show_set(leaves), "internal": show_set(internal),
            "leaf_count": len(leaves), "internal_count": len(internal),
            "m_min": mmax, "full": full, "full_m": degs[0] if full else None, "binary": mmax <= 2,
            "balanced": balanced, "levels": [show_set(l) for l in levels],
            "level_of": {x: level[x] for x in bfs}, "parent": parent, "children": {x: list(kids[x]) for x in bfs},
            "spec": spec(root, kids), "order": bfs}


def relative(root, kids, order, v, what) -> Dict:
    v = _elem(v)
    if v not in kids:
        raise GraphError(f"{v} uchi daraxtda yo'q")
    parent = {c: p for p, cs in kids.items() for c in cs}

    def desc(x):
        out = []
        for c in kids[x]:
            out.append(c)
            out.extend(desc(c))
        return out

    if what == "parent":
        if v == root:
            raise GraphError("ildizning ota-onasi yo'q")
        return {"value": parent[v]}
    if what == "children":
        return {"value": show_set(kids[v]), "count": len(kids[v])}
    if what == "siblings":
        sib = [] if v == root else [c for c in kids[parent[v]] if c != v]
        return {"value": show_set(sib), "count": len(sib)}
    if what == "ancestors":
        a, x = [], v
        while x != root:
            x = parent[x]
            a.append(x)
        return {"value": show_set(a), "count": len(a), "path": ", ".join(reversed([v] + a))}
    if what == "descendants":
        d = desc(v)
        return {"value": show_set(d), "count": len(d)}
    if what == "subtree":
        d = [v] + desc(v)
        return {"value": show_set(d), "count": len(d), "spec": spec(v, kids)}
    if what == "level":
        lv, x = 0, v
        while x != root:
            x = parent[x]
            lv += 1
        return {"value": lv}
    raise GraphError(f"noma'lum so'rov {what}")


# ---------------------------------------------------------------- full m-ary trees (theorems 3–5)
def mary(m, given, x) -> Dict:
    m = _nat(m, "m", 1000)
    x = _nat(x, given, 10 ** 9)
    if m < 2:
        raise GraphError("m kamida 2 bo'lishi kerak")
    if given == "i":
        n, i, l = m * x + 1, x, (m - 1) * x + 1
        steps = [f"n = m·i + 1 = {m}·{x} + 1 = {n}", f"l = (m − 1)·i + 1 = {m - 1}·{x} + 1 = {l}"]
        ok, why = True, None
    elif given == "n":
        n = x
        ok = n >= 1 and (n - 1) % m == 0
        i = (n - 1) // m if ok else None
        l = n - i if ok else None
        steps = [f"i = (n − 1)/m = {n - 1}/{m}" + (f" = {i}" if ok else " — butun emas"),
                 f"l = ((m − 1)·n + 1)/m = {(m - 1) * n + 1}/{m}" + (f" = {l}" if ok else "")]
        why = None if ok else f"n − 1 = {n - 1} soni {m} ga bo'linmaydi: bunday to'la {m}-ar daraxt yo'q"
    elif given == "l":
        l = x
        ok = l >= 1 and (l - 1) % (m - 1) == 0
        i = (l - 1) // (m - 1) if ok else None
        n = m * i + 1 if ok else None
        steps = [f"i = (l − 1)/(m − 1) = {l - 1}/{m - 1}" + (f" = {i}" if ok else " — butun emas"),
                 f"n = (m·l − 1)/(m − 1) = {m * l - 1}/{m - 1}" + (f" = {n}" if ok else "")]
        why = None if ok else f"l − 1 = {l - 1} soni m − 1 = {m - 1} ga bo'linmaydi: bunday to'la {m}-ar daraxt yo'q"
    else:
        raise GraphError("berilgan kattalik n, i yoki l bo'lishi kerak")
    if given == "n" and x < 1:
        why = "daraxtda kamida bitta uch bor"
    return {"value": ok, "valid": ok, "n": n, "i": i, "l": l, "edges": n - 1 if ok else None,
            "steps": steps, "reason": why}


def leaf_bound(m, h) -> Dict:
    m, h = _nat(m, "m", 1000), _nat(h, "h", 200)
    if m < 1:
        raise GraphError("m kamida 1 bo'lishi kerak")
    v = 1
    for _ in range(h):
        v *= m
        if v > _SAFE:
            raise GraphError("son juda katta")
    return {"value": v}


def min_height(m, l) -> Dict:
    """⌈log_m l⌉ — the least h with m^h ≥ l (integers only)."""
    m, l = _nat(m, "m", 1000), _nat(l, "l", 10 ** 12)
    if m < 2 or l < 1:
        raise GraphError("m ≥ 2 va l ≥ 1 bo'lishi kerak")
    h, p = 0, 1
    while p < l:
        p *= m
        h += 1
    return {"value": h, "low": p // m if h else 0, "high": p}


def sort_bound(n) -> Dict:
    """⌈log₂ n!⌉ — the least number of comparisons a comparison sort needs in the worst case."""
    n = _nat(n, "n", 20)
    f = 1
    for k in range(2, n + 1):
        f *= k
    h, p = 0, 1
    while p < f:
        p *= 2
        h += 1
    return {"value": h, "factorial": str(f)}


def _canon(adj, root, parent=None) -> str:
    return "(" + "".join(sorted(_canon(adj, c, root) for c in adj[root] if c != parent)) + ")"


def _free_canon(n, edges_) -> str:
    adj = {i: [] for i in range(n)}
    for a, b in edges_:
        adj[a].append(b)
        adj[b].append(a)
    # centre(s) by repeatedly removing leaves
    deg = {i: len(adj[i]) for i in range(n)}
    layer = [i for i in range(n) if deg[i] <= 1]
    left = n
    while left > 2:
        left -= len(layer)
        nxt = []
        for x in layer:
            for y in adj[x]:
                deg[y] -= 1
                if deg[y] == 1:
                    nxt.append(y)
        layer = nxt
    return min(_canon(adj, c) for c in layer)


def tree_count(n) -> Dict:
    """Number of non-isomorphic (unrooted) trees with n vertices, by growing trees leaf by leaf."""
    n = _nat(n, "n", 10)
    if n < 1:
        raise GraphError("n kamida 1 bo'lishi kerak")
    trees = {"()": []}
    for k in range(2, n + 1):
        nxt = {}
        for es in trees.values():
            for v in range(k - 1):
                e2 = es + [(v, k - 1)]
                c = _free_canon(k, e2)
                if c not in nxt:
                    nxt[c] = e2
        trees = nxt
    return {"value": len(trees), "trees": [";".join(f"{a}-{b}" for a, b in trees[c]) for c in sorted(trees)]}


# ---------------------------------------------------------------- precedence graphs (example 8)
_IDENT = re.compile(r"[A-Za-z_][A-Za-z0-9_]*")


def program(text) -> List[Tuple[str, str, List[str]]]:
    parts = [p.strip() for p in re.split(r"[;\n]", str(text)) if p.strip()]
    if not parts:
        raise GraphError("dastur bo'sh")
    if len(parts) > MAX_V:
        raise GraphError(f"ko'pi bilan {MAX_V} ta operator")
    out = []
    for k, p in enumerate(parts, 1):
        m = re.match(r"^(?:([A-Za-z][A-Za-z0-9_]*)\s*:(?!=))?\s*([A-Za-z_][A-Za-z0-9_]*)\s*:?=\s*(.+)$", p)
        if not m:
            raise GraphError(f"operator „{p}” — „S{k}: x := ifoda” ko'rinishida bo'lsin")
        label = m.group(1) or f"S{k}"
        if any(label == o[0] for o in out):
            raise GraphError(f"{label} nomi takrorlangan")
        reads = list(dict.fromkeys(_IDENT.findall(m.group(3))))
        out.append((label, m.group(2), reads))
    return out


def precedence(text, mode="flow") -> Dict:
    """Arc S_j → S_i when S_j must run before S_i. mode flow: S_i reads a variable last written by S_j
    (this is how the lecture's example 8 is drawn); mode full: also write-after-read and write-after-write."""
    P = program(text)
    labels = [p[0] for p in P]
    direct = {l: [] for l in labels}
    for i, (li, wi, ri) in enumerate(P):
        deps = []
        for var in ri:
            for j in range(i - 1, -1, -1):
                if P[j][1] == var:
                    deps.append(j)
                    break
        if mode == "full":
            for j in range(i - 1, -1, -1):
                if P[j][1] == wi:
                    deps.append(j)
                    break
            for j in range(i - 1, -1, -1):
                if wi in P[j][2]:
                    deps.append(j)
                if P[j][1] == wi:
                    break
        elif mode != "flow":
            raise GraphError("rejim flow yoki full")
        direct[li] = [labels[j] for j in sorted(set(deps))]
    before = {}
    for li in labels:
        acc, stack = set(), list(direct[li])
        while stack:
            x = stack.pop()
            if x not in acc:
                acc.add(x)
                stack.extend(direct[x])
        before[li] = [l for l in labels if l in acc]
    layer = {}
    for li in labels:
        layer[li] = 1 + max([layer[x] for x in direct[li]], default=0)
    steps = max(layer.values())
    layers = [[l for l in labels if layer[l] == k] for k in range(1, steps + 1)]
    arcs_direct = [f"({a}, {b})" for b in labels for a in direct[b]]
    arcs_all = [f"({a}, {b})" for b in labels for a in before[b]]
    return {"labels": labels, "direct": {l: show_list(direct[l]) for l in labels},
            "before": {l: show_list(before[l]) for l in labels},
            "arcs": arcs_all, "arc_count": len(arcs_all), "direct_arcs": arcs_direct,
            "layers": [show_list(x) for x in layers], "steps": steps}


def show_list(xs: Sequence[str]) -> str:
    return "{" + ", ".join(xs) + "}" if xs else "∅"


# ---------------------------------------------------------------- dispatcher
def run(fn: str, chk: Dict) -> Dict:
    try:
        if fn == "classify":
            V, E = _graph(chk)
            return classify(V, E)
        if fn in ("arcs_from", "arcs_to"):
            V, E = _graph(chk)
            v = _elem(chk["v"])
            if v not in V:
                raise GraphError(f"{v} uchi grafda yo'q")
            k = 1 if fn == "arcs_from" else 2
            return {"value": sum(1 for e in E if e[0] == "d" and e[k] == v)}
        if fn == "pairs":
            return pairs_count(chk["n"])
        if fn == "tree":
            V, E = _graph(chk)
            return tree(V, E)
        if fn == "paths":
            V, E = _graph(chk)
            return simple_paths(V, E, chk["u"], chk["v"])
        if fn == "rtree":
            return rtree(*_rooted(chk))
        if fn == "rel":
            return relative(*_rooted(chk), chk["v"], chk["what"])
        if fn == "mary":
            g = [k for k in ("n", "i", "l") if k in chk]
            if len(g) != 1:
                raise GraphError("n, i yoki l dan aynan bittasi berilsin")
            return mary(chk["m"], g[0], chk[g[0]])
        if fn == "leaf_bound":
            return leaf_bound(chk["m"], chk["h"])
        if fn == "min_height":
            return min_height(chk["m"], chk["l"])
        if fn == "sort_bound":
            return sort_bound(chk["n"])
        if fn == "tree_count":
            return tree_count(chk["n"])
        if fn == "prec":
            r = precedence(chk["P"], chk.get("mode", "flow"))
            if "s" in chk:
                s = str(chk["s"]).strip()
                if s not in r["before"]:
                    raise GraphError(f"{s} operatori yo'q")
                r = {**r, "value": r["before"][s], "direct_value": r["direct"][s]}
            return r
    except KeyError as e:
        raise GraphError(f"{fn}: {e.args[0]} berilmagan")
    raise GraphError(f"noma'lum funksiya {fn}")
