"""Recursive definitions, structural induction and recursive algorithms (module 13).

Mirrored by lms/js/recursion.js (parity-tested in tests/test_recursion_parity.py), so a widget in the
browser and the build-time checker always compute the same values.  All integers stay below 2^53.

  factorial(n)            {value, calls, mults, chain: [n, …, 0], returns: [0!, 1!, …]}   algorithm 1
  power(a, n)             {value, calls, mults, chain, returns}                          algorithm 2
  gcd(a, b)               {value, pairs: [[a, b], …, [0, g]], calls}    0 <= a < b      algorithm 3
  mpower(b, n, m)         {value, chain: [n, …, 0], returns (bottom-up), calls}          algorithm 4
  lsearch(x, a)           {value: position or 0, calls}                                  algorithm 5
  bsearch(x, a)           {value, calls: [{i, j, m}]}   a sorted increasingly            algorithm 6
  fib(n)                  {value, additions: f(n+1) - 1, calls, iter_additions}          algorithms 7, 8
  merge(a, b)             {value, comparisons, rows: [{l1, l2, out, cmp}]}                algorithm 10
  mergesort(a)            {value, comparisons, depth, merges, levels, merge_levels}      algorithm 9
  strings(s, k)           {exact: s^k strings of length k, upto: strings of length <= k}
  wff(text, kind)         {wff, left, right, steps, depth, parts, error}   kind prop | arith (examples 8, 9)
  tree(text)              {n, h, leaves, internal, bound}   full binary trees: "." or "•" = one vertex,
                          "(T1 T2)" or "(T1, T2)" = T1·T2
  rset(base, rule, steps) {levels: [[new elements of step k]], elements}   rule in x, y (numexpr)
  amn(m, n)               the lecture's a_{m,n} (example 13): {value, formula}
"""
import re
from typing import Dict, List

LIMIT = 2 ** 53


class RecError(ValueError):
    pass


def _int(x, name="son") -> int:
    if isinstance(x, bool):
        raise RecError(f"{name} butun son bo'lishi kerak")
    if isinstance(x, int):
        v = x
    elif isinstance(x, str) and re.fullmatch(r"\s*[+-]?\d+\s*", x.replace("−", "-")):
        v = int(x.replace("−", "-"))
    else:
        raise RecError(f"{name} butun son bo'lishi kerak: {x!r}")
    if abs(v) >= LIMIT:
        raise RecError(f"{name} juda katta")
    return v


def _nonneg(x, name="son") -> int:
    v = _int(x, name)
    if v < 0:
        raise RecError(f"{name} manfiy bo'lmasligi kerak")
    return v


def _ints(xs, name="ro'yxat") -> List[int]:
    if isinstance(xs, str):
        xs = [t for t in re.split(r"[,\s;]+", xs.strip()) if t]
    if not isinstance(xs, (list, tuple)):
        raise RecError(f"{name}: sonlar ro'yxati kerak")
    if len(xs) > 64:
        raise RecError(f"{name}: ko'pi bilan 64 ta element")
    return [_int(x, name) for x in xs]


def _chk(v):
    if abs(v) >= LIMIT:
        raise RecError("natija juda katta")
    return v


# ---------------------------------------------------------------- algorithms 1-4
def factorial(n) -> Dict:
    n = _nonneg(n, "n")
    if n > 18:
        raise RecError("n ko'pi bilan 18")
    returns, v = [1], 1
    for k in range(1, n + 1):
        v *= k
        returns.append(v)
    return {"value": v, "calls": n + 1, "mults": n, "chain": list(range(n, -1, -1)), "returns": returns}


def power(a, n) -> Dict:
    a, n = _int(a, "a"), _nonneg(n, "n")
    if a == 0:
        raise RecError("a noldan farqli bo'lishi kerak")
    if n > 60:
        raise RecError("n ko'pi bilan 60")
    returns, v = [1], 1
    for _ in range(n):
        v = _chk(v * a)
        returns.append(v)
    return {"value": v, "calls": n + 1, "mults": n, "chain": list(range(n, -1, -1)), "returns": returns}


def gcd(a, b) -> Dict:
    a, b = _nonneg(a, "a"), _nonneg(b, "b")
    if not a < b:
        raise RecError("3-algoritm a < b ni talab qiladi")
    pairs = [[a, b]]
    while a != 0:
        a, b = b % a, a
        pairs.append([a, b])
    return {"value": b, "pairs": pairs, "calls": len(pairs)}


def mpower(b, n, m) -> Dict:
    b, n, m = _int(b, "b"), _nonneg(n, "n"), _int(m, "m")
    if b <= 0:
        raise RecError("b musbat bo'lishi kerak")
    if m < 2:
        raise RecError("m >= 2 bo'lishi kerak")
    if m > 2 ** 26:
        raise RecError("m juda katta")
    chain = [n]
    while chain[-1] > 0:
        chain.append(chain[-1] // 2)
    returns = []
    for k in reversed(chain):
        if k == 0:
            v = 1
        elif k % 2 == 0:
            v = returns[-1] ** 2 % m
        else:
            v = (returns[-1] ** 2 % m * (b % m)) % m
        returns.append(v)
    return {"value": returns[-1], "chain": chain, "returns": returns, "calls": len(chain)}


# ---------------------------------------------------------------- algorithms 5, 6
def lsearch(x, a) -> Dict:
    x, a = _int(x, "x"), _ints(a)
    if not a:
        raise RecError("ro'yxat bo'sh")
    for i, v in enumerate(a, 1):
        if v == x:
            return {"value": i, "calls": i}
    return {"value": 0, "calls": len(a)}


def bsearch(x, a) -> Dict:
    x, a = _int(x, "x"), _ints(a)
    if not a:
        raise RecError("ro'yxat bo'sh")
    if any(p >= q for p, q in zip(a, a[1:])):
        raise RecError("ro'yxat qat'iy o'sish tartibida bo'lishi kerak")
    i, j, calls = 1, len(a), []
    while True:
        m = (i + j) // 2
        calls.append({"i": i, "j": j, "m": m})
        if x == a[m - 1]:
            return {"value": m, "calls": calls, "ncalls": len(calls)}
        if x < a[m - 1] and i < m:
            j = m - 1
        elif x > a[m - 1] and j > m:
            i = m + 1
        else:
            return {"value": 0, "calls": calls, "ncalls": len(calls)}


# ---------------------------------------------------------------- algorithms 7, 8
def fib(n) -> Dict:
    n = _nonneg(n, "n")
    if n > 70:
        raise RecError("n ko'pi bilan 70")
    f = [0, 1]
    while len(f) < n + 2:
        f.append(f[-1] + f[-2])
    return {"value": f[n], "additions": f[n + 1] - 1, "calls": 2 * f[n + 1] - 1, "iter_additions": max(n - 1, 0)}


# ---------------------------------------------------------------- algorithms 9, 10
def _sorted_check(a, name):
    if any(p > q for p, q in zip(a, a[1:])):
        raise RecError(f"{name} kamaymaydigan tartibda bo'lishi kerak")


def merge(a, b) -> Dict:
    a, b = _ints(a, "1-ro'yxat"), _ints(b, "2-ro'yxat")
    _sorted_check(a, "1-ro'yxat")
    _sorted_check(b, "2-ro'yxat")
    l1, l2, out, rows, comps = list(a), list(b), [], [], 0
    while l1 and l2:
        cmp = [l1[0], l2[0]] if l1[0] <= l2[0] else [l2[0], l1[0]]
        rows.append({"l1": list(l1), "l2": list(l2), "out": list(out), "cmp": cmp})
        comps += 1
        out.append(l1.pop(0) if l1[0] <= l2[0] else l2.pop(0))
    rows.append({"l1": list(l1), "l2": list(l2), "out": list(out), "cmp": None})
    out += l1 + l2
    if l1 or l2:
        rows.append({"l1": [], "l2": [], "out": list(out), "cmp": None})
    return {"value": out, "comparisons": comps, "rows": rows}


def mergesort(a) -> Dict:
    a = _ints(a)
    if not a:
        raise RecError("ro'yxat bo'sh")
    levels: List[List[List[int]]] = []
    merge_levels: List[List[Dict]] = []

    def ms(lst, d):
        while len(levels) <= d:
            levels.append([])
        levels[d].append(list(lst))
        if len(lst) <= 1:
            return list(lst), 0
        m = len(lst) // 2
        s1, c1 = ms(lst[:m], d + 1)
        s2, c2 = ms(lst[m:], d + 1)
        r = merge(s1, s2)
        while len(merge_levels) <= d:
            merge_levels.append([])
        merge_levels[d].append({"left": s1, "right": s2, "out": r["value"], "comparisons": r["comparisons"]})
        return r["value"], c1 + c2 + r["comparisons"]

    out, comps = ms(a, 0)
    merges = sum(len(x) for x in merge_levels)
    return {"value": out, "comparisons": comps, "depth": len(levels) - 1, "merges": merges,
            "levels": levels, "merge_levels": merge_levels}


# ---------------------------------------------------------------- strings, sets
def strings(s, k) -> Dict:
    s, k = _nonneg(s, "alifbo hajmi"), _nonneg(k, "k")
    if s < 1:
        raise RecError("alifbo bo'sh bo'lmasligi kerak")
    if k > 40:
        raise RecError("k ko'pi bilan 40")
    return {"exact": _chk(s ** k), "upto": _chk(sum(s ** i for i in range(k + 1)))}


def rset(base, rule, steps=3, upto=None) -> Dict:
    """Elements of a recursively defined set of integers after `steps` applications of the rule.
    The rule is a numexpr expression in x (and optionally y); upto bounds the listed elements."""
    from . import numexpr as NX
    base = _ints(base, "bazis")
    steps = _nonneg(steps, "qadamlar")
    if steps > 6:
        raise RecError("qadamlar ko'pi bilan 6")
    try:
        return _rset(NX, base, rule, steps, upto)
    except NX.NumError as e:
        raise RecError(str(e))


def _rset(NX, base, rule, steps, upto) -> Dict:
    node = NX.parse(str(rule))
    extra = set(NX.free_vars(node)) - {"x", "y"}
    if extra:
        raise RecError(f"qoidada faqat x va y: {sorted(extra)} ortiqcha")
    two = "y" in NX.free_vars(node)
    cap = _int(upto, "chegara") if upto is not None else None
    have = sorted(set(v for v in base if cap is None or abs(v) <= cap))
    levels = [list(have)]
    for _ in range(steps):
        if len(have) > (80 if two else 2000):
            raise RecError("elementlar juda ko'p — chegarani yoki qadamlar sonini kamaytiring")
        new, seen = set(), set(have)
        for x in have:
            for y in (have if two else [None]):
                env = {"x": x} if y is None else {"x": x, "y": y}
                v = NX.evaluate(node, env)
                if isinstance(v, bool) or getattr(v, "denominator", 1) != 1:
                    raise RecError("qoida butun son qaytarishi kerak")
                v = int(v)
                if cap is not None and abs(v) > cap:
                    continue
                if v not in seen:
                    new.add(_chk(v))
        levels.append(sorted(new))
        have = sorted(set(have) | new)
    return {"levels": levels, "elements": have, "count": len(have)}


# ---------------------------------------------------------------- well-formed formulae
_PROP_OPS = {"∧": "∧", "&": "∧", "∨": "∨", "|": "∨", "→": "→", "->": "→", "↔": "↔", "<->": "↔"}
_NEG = {"¬", "~", "!"}
_ARITH_OPS = {"+": "+", "-": "−", "−": "−", "*": "*", "/": "/", "↑": "↑", "^": "↑"}


def _tokens(text: str, kind: str) -> List[str]:
    s, out, i = str(text), [], 0
    while i < len(s):
        c = s[i]
        if c.isspace():
            i += 1
            continue
        if s.startswith("<->", i):
            out.append("<->"); i += 3; continue  # noqa: E702
        if s.startswith("->", i) and kind == "prop":
            out.append("->"); i += 2; continue  # noqa: E702
        if kind == "prop" and re.match(r"[a-z]", c):
            m = re.match(r"[a-z]\d*", s[i:])
            out.append(m.group(0)); i += len(m.group(0)); continue  # noqa: E702
        if kind == "arith" and c.isdigit():
            m = re.match(r"\d+", s[i:])
            out.append(m.group(0)); i += len(m.group(0)); continue  # noqa: E702
        if kind == "arith" and re.match(r"[a-z]", c):
            out.append(c); i += 1; continue  # noqa: E702
        out.append(c)
        i += 1
    return out


def wff(text, kind="prop") -> Dict:
    if kind not in ("prop", "arith"):
        raise RecError("kind: prop yoki arith")
    s = str(text)
    if len(s) > 300:
        raise RecError("formula juda uzun")
    toks = _tokens(s, kind)
    left, right = s.count("("), s.count(")")
    pos = [0]
    parts: List[str] = []

    def atom(t):
        if kind == "prop":
            return t in ("T", "F") or re.fullmatch(r"[a-z]\d*", t) is not None
        return re.fullmatch(r"\d+|[a-z]", t) is not None

    def peek():
        return toks[pos[0]] if pos[0] < len(toks) else None

    def parse():
        """returns (text, depth) of the formula starting at pos, or raises RecError"""
        t = peek()
        if t is None:
            raise RecError("formula kutilgan joyda satr tugadi")
        if t != "(":
            if atom(t):
                pos[0] += 1
                shown = {"T": "𝐓", "F": "𝐅"}.get(t, t) if kind == "prop" else t
                return shown, 0
            raise RecError(f"„{t}” bu yerda turishi mumkin emas")
        pos[0] += 1
        if kind == "prop" and peek() in _NEG:
            pos[0] += 1
            e, d = parse()
            if peek() != ")":
                raise RecError("(¬E) dan keyin „)” kerak")
            pos[0] += 1
            out = f"(¬{e})"
            parts.append(out)
            return out, d + 1
        e, d1 = parse()
        op = peek()
        ops = _PROP_OPS if kind == "prop" else _ARITH_OPS
        if op not in ops:
            raise RecError("ikki formula orasida amal belgisi kerak" if op not in (None, ")") else "amal belgisi yetishmaydi")
        pos[0] += 1
        f, d2 = parse()
        if peek() != ")":
            raise RecError("„)” yetishmaydi" if peek() is None else f"„{peek()}” o'rnida „)” kerak")
        pos[0] += 1
        out = f"({e} {ops[op]} {f})"
        parts.append(out)
        return out, 1 + max(d1, d2)

    try:
        _, depth = parse()
        if pos[0] != len(toks):
            raise RecError(f"formula tugagandan keyin ortiqcha belgi: „{toks[pos[0]]}”")
        return {"wff": True, "left": left, "right": right, "steps": len(parts), "depth": depth, "parts": parts, "error": None}
    except RecError as e:
        return {"wff": False, "left": left, "right": right, "steps": None, "depth": None, "parts": [], "error": str(e)}


# ---------------------------------------------------------------- full binary trees
def _tree_parse(text: str):
    s = re.sub(r"[\s,]+", " ", str(text).replace("•", ".")).strip()
    if len(s) > 400:
        raise RecError("daraxt yozuvi juda uzun")
    toks = re.findall(r"\(|\)|\.|\S", s)
    pos = [0]

    def node():
        t = toks[pos[0]] if pos[0] < len(toks) else None
        if t == ".":
            pos[0] += 1
            return None
        if t == "(":
            pos[0] += 1
            a = node()
            b = node()
            if pos[0] >= len(toks) or toks[pos[0]] != ")":
                raise RecError("to'la binar daraxt: (T₁ T₂) — aynan ikkita qism-daraxt va „)”")
            pos[0] += 1
            return (a, b)
        raise RecError("daraxt yozuvi: „.” (bitta uch) yoki (T₁ T₂)" if t is None else f"kutilmagan belgi „{t}”")

    t = node()
    if pos[0] != len(toks):
        raise RecError("daraxt yozuvidan keyin ortiqcha belgi")
    return t


def tree(text) -> Dict:
    t = _tree_parse(text)

    def walk(x):
        if x is None:
            return 1, 0, 1
        n1, h1, l1 = walk(x[0])
        n2, h2, l2 = walk(x[1])
        return 1 + n1 + n2, 1 + max(h1, h2), l1 + l2

    n, h, leaves = walk(t)
    return {"n": n, "h": h, "leaves": leaves, "internal": n - leaves, "bound": 2 ** (h + 1) - 1}


# ---------------------------------------------------------------- generalized induction (example 13)
def amn(m, n) -> Dict:
    m, n = _nonneg(m, "m"), _nonneg(n, "n")
    if m > 1000 or n > 1000:
        raise RecError("m, n ko'pi bilan 1000")
    # computed by the recursion itself, in lexicographic order
    a = 0
    for _ in range(m):
        a += 1                      # a_{k,0} = a_{k-1,0} + 1
    for k in range(1, n + 1):
        a += k                      # a_{m,k} = a_{m,k-1} + k
    return {"value": a, "formula": m + n * (n + 1) // 2}


# ---------------------------------------------------------------- dispatcher
def run(fn: str, chk: Dict) -> Dict:
    g = chk.get
    if fn == "factorial":
        return factorial(g("n"))
    if fn == "power":
        return power(g("a"), g("n"))
    if fn == "gcd":
        return gcd(g("a"), g("b"))
    if fn == "mpower":
        return mpower(g("b"), g("n"), g("m"))
    if fn == "lsearch":
        return lsearch(g("x"), g("list"))
    if fn == "bsearch":
        r = bsearch(g("x"), g("list"))
        return {"value": r["value"], "ncalls": r["ncalls"], "mids": [c["m"] for c in r["calls"]]}
    if fn == "fib":
        return fib(g("n"))
    if fn == "merge":
        r = merge(g("a"), g("b"))
        return {"value": r["value"], "comparisons": r["comparisons"]}
    if fn == "mergesort":
        r = mergesort(g("list"))
        return {k: r[k] for k in ("value", "comparisons", "depth", "merges")}
    if fn == "strings":
        return strings(g("s"), g("k"))
    if fn == "wff":
        # the formula may come as `formula` (exercise items/options) or `text`; the dialect as wff_kind
        kind = g("wff_kind") or (g("kind") if g("kind") in ("prop", "arith") else "prop")
        r = wff(g("formula") if g("formula") is not None else g("text"), kind)
        return {"value": r["wff"], "left": r["left"], "right": r["right"], "steps": r["steps"], "depth": r["depth"]}
    if fn == "tree":
        return tree(g("text"))
    if fn == "rset":
        r = rset(g("base"), g("rule"), g("steps") if g("steps") is not None else 3, g("upto"))
        return {"elements": r["elements"], "count": r["count"], "levels": r["levels"],
                "member": (_int(g("x"), "x") in r["elements"]) if g("x") is not None else None}
    if fn == "amn":
        return amn(g("m"), g("n"))
    raise RecError(f"noma'lum funksiya: {fn}")
