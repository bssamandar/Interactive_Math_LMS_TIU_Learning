"""Binary relations on finite sets and equivalence relations (module 14).

Mirrors lms/js/relations.js (parity-tested in tests/test_relations_parity.py).

Text formats
  set          {1, 2, 3}   {a, b, c}   1..4   (elements: integers, or words/bit strings such as a, x1, 011)
  relation     {(1, 2), (2, 3)}   ∅   {}          (pairs; a pair is (x, y))
  matrix       1100/0110/0011/1001   (rows over the elements of A in their order; "/" ";" or new line)
  rule         a claim in a, b in the numexpr grammar, e.g.  a | b,  a + b <= 3,  mod(a - b, 4) = 0
  partition    {1, 2, 3}, {4, 5}, {6}
Elements are kept as canonical strings; integers are ordered by value and come before words.
Errors raise RelError (a ValueError).
"""
from __future__ import annotations

import re
from typing import Dict, List, Sequence, Tuple

from . import numexpr as NX


class RelError(ValueError):
    pass


MAX_ELEMS = 12
MAX_POWER = 64
_INT = re.compile(r"^[-+−]?[0-9]{1,9}$")
_ELEM = re.compile(r"^[A-Za-z0-9_]+$")

Pair = Tuple[str, str]


# ---------------------------------------------------------------- parsing and display
def _elem(tok: str) -> str:
    t = tok.strip().replace("−", "-")
    if not t:
        raise RelError("bo'sh element")
    if _INT.match(t):
        return str(int(t))
    if t in ("λ", "lambda"):
        return "λ"
    if not _ELEM.match(t):
        raise RelError(f"noto'g'ri element: {tok.strip()}")
    return t


def _key(e: str):
    return (0, int(e), "") if _INT.match(e) else (1, 0, e)


def _pkey(p: Pair):
    return (_key(p[0]), _key(p[1]))


def elems(text) -> List[str]:
    """A finite set: '{1, 2, 3}', '1..4', 'a, b, c' or a list."""
    if isinstance(text, (list, tuple)):
        toks = [str(x) for x in text]
    else:
        s = str(text).strip()
        if s in ("∅", "{}"):
            return []
        s = s.strip("{}").strip()
        m = re.match(r"^([-+−]?[0-9]{1,9})\s*\.\.\s*([-+−]?[0-9]{1,9})$", s)
        if m:
            lo, hi = int(m.group(1).replace("−", "-")), int(m.group(2).replace("−", "-"))
            if hi < lo:
                raise RelError("oraliq bo'sh")
            if hi - lo + 1 > MAX_ELEMS:
                raise RelError(f"to'plamda ko'pi bilan {MAX_ELEMS} ta element")
            return [str(i) for i in range(lo, hi + 1)]
        toks = [t for t in re.split(r"[,\s]+", s) if t]
    out = sorted({_elem(t) for t in toks}, key=_key)
    if len(out) > MAX_ELEMS:
        raise RelError(f"to'plamda ko'pi bilan {MAX_ELEMS} ta element")
    return out


def pairs(text) -> List[Pair]:
    """A relation: '{(1, 2), (2, 3)}' or '∅' or a list of pairs."""
    if isinstance(text, (list, tuple)):
        ps = [(_elem(str(a)), _elem(str(b))) for a, b in text]
    else:
        s = str(text).strip()
        if s in ("∅", "{}", ""):
            return []
        rest = re.sub(r"\(\s*([^(),\s]+)\s*,\s*([^(),\s]+)\s*\)", "", s)
        if re.sub(r"[{},\s]", "", rest):
            raise RelError("munosabat (x, y) juftliklaridan iborat bo'lishi kerak")
        ps = [(_elem(a), _elem(b)) for a, b in re.findall(r"\(\s*([^(),\s]+)\s*,\s*([^(),\s]+)\s*\)", s)]
    out = sorted(set(ps), key=_pkey)
    if len(out) > MAX_ELEMS * MAX_ELEMS:
        raise RelError("munosabat juda katta")
    return out


def blocks(text) -> List[List[str]]:
    """A collection of subsets: '{1, 2}, {3}' (outer braces optional). Order kept, elements sorted."""
    if isinstance(text, (list, tuple)):
        return [elems(b) for b in text]
    s = str(text).strip()
    if s.startswith("{{") and s.endswith("}}"):
        s = s[1:-1]
    found = re.findall(r"\{([^{}]*)\}|∅", s)
    if re.sub(r"\{[^{}]*\}|∅|[,\s]", "", s):
        raise RelError("qism to'plamlar {…}, {…} ko'rinishida yozilsin")
    if not found:
        raise RelError("qism to'plamlar yo'q")
    return [elems(b) if b.strip() else [] for b in found]


def show_set(xs: Sequence[str]) -> str:
    return "{" + ", ".join(xs) + "}" if xs else "∅"


def show(R: Sequence[Pair]) -> str:
    return "{" + ", ".join(f"({a}, {b})" for a, b in R) + "}" if R else "∅"


def show_blocks(bs: Sequence[Sequence[str]]) -> str:
    return ", ".join(show_set(b) for b in bs)


def matrix_pairs(A, rows: str) -> List[Pair]:
    A = elems(A)
    rs = [re.sub(r"\s", "", r) for r in re.split(r"[/;\n]", str(rows)) if r.strip()]
    if len(rs) != len(A) or any(len(r) != len(A) or re.search(r"[^01]", r) for r in rs):
        raise RelError(f"matritsa {len(A)}×{len(A)} o'lchamli, 0 va 1 lardan iborat bo'lishi kerak")
    return [(A[i], A[j]) for i in range(len(A)) for j in range(len(A)) if rs[i][j] == "1"]


def to_matrix(A, R) -> str:
    A, S = elems(A), set(pairs(R))
    return "/".join("".join("1" if (a, b) in S else "0" for b in A) for a in A)


def rule_pairs(A, rule: str, B=None) -> List[Pair]:
    A = elems(A)
    B = elems(B) if B is not None else A
    if any(not _INT.match(x) for x in A + B):
        raise RelError("qoida faqat butun sonlar to'plamida")
    out = []
    for x in A:
        for y in B:
            try:
                v = NX.value(str(rule).replace("−", "-"), {"a": int(x), "b": int(y)})
            except NX.NumError as e:
                raise RelError(f"qoida: {e}")
            if not isinstance(v, bool):
                raise RelError("qoida rost/yolg'on bo'lishi kerak (masalan a ≤ b)")
            if v:
                out.append((x, y))
    return out


def _rel(chk: Dict, key="R") -> List[Pair]:
    if chk.get(key) is not None:
        return pairs(chk[key])
    if key == "R" and chk.get("matrix") is not None:
        return matrix_pairs(chk["A"], chk["matrix"])
    if key == "R" and chk.get("rule") is not None:
        return rule_pairs(chk["A"], chk["rule"])
    raise RelError(f"{key} berilmagan")


def _check_in(A: List[str], R: List[Pair]):
    S = set(A)
    for a, b in R:
        if a not in S or b not in S:
            raise RelError(f"({a}, {b}) juftligi A × A da emas")


# ---------------------------------------------------------------- properties
def props(A, R) -> Dict:
    A, R = elems(A), pairs(R)
    _check_in(A, R)
    S = set(R)
    out: Dict = {}

    def first(gen):
        for w in gen:
            return w
        return None

    w = first(f"({a}, {a}) ∉ R" for a in A if (a, a) not in S)
    out["reflexive"], out["why_reflexive"] = w is None, w or ""
    w = first(f"({a}, {a}) ∈ R" for a in A if (a, a) in S)
    out["irreflexive"], out["why_irreflexive"] = w is None, w or ""
    w = first(f"({a}, {b}) ∈ R, ({b}, {a}) ∉ R" for a, b in R if (b, a) not in S)
    out["symmetric"], out["why_symmetric"] = w is None, w or ""
    w = first(f"({a}, {b}), ({b}, {a}) ∈ R, {a} ≠ {b}" for a, b in R if a != b and (b, a) in S)
    out["antisymmetric"], out["why_antisymmetric"] = w is None, w or ""
    w = first(f"({a}, {b}), ({b}, {a}) ∈ R" if a != b else f"({a}, {a}) ∈ R" for a, b in R if (b, a) in S)
    out["asymmetric"], out["why_asymmetric"] = w is None, w or ""
    w = first(f"({a}, {b}), ({b}, {c}) ∈ R, ({a}, {c}) ∉ R"
              for a, b in R for b2, c in R if b2 == b and (a, c) not in S)
    out["transitive"], out["why_transitive"] = w is None, w or ""
    out["equivalence"] = out["reflexive"] and out["symmetric"] and out["transitive"]
    names = [("reflexive", "R"), ("symmetric", "S"), ("antisymmetric", "AS"), ("transitive", "T")]
    out["value"] = out["equivalence"]
    out["props"] = ",".join(t for k, t in names if out[k]) or "-"
    out["size"] = len(R)
    out["matrix"] = "/".join("".join("1" if (a, b) in S else "0" for b in A) for a in A)
    return out


# ---------------------------------------------------------------- operations
def compose(R, S) -> Dict:
    """S ∘ R = {(a, c) | ∃b: (a, b) ∈ R, (b, c) ∈ S}; paths a→b→c in the order of R, then S."""
    R, S = pairs(R), pairs(S)
    paths, got = [], set()
    for a, b in R:
        for b2, c in S:
            if b2 == b:
                paths.append(f"{a}→{b}→{c}")
                got.add((a, c))
    v = sorted(got, key=_pkey)
    return {"value": show(v), "size": len(v), "paths": paths, "pairs": [list(p) for p in v]}


def power(R, n) -> Dict:
    n = int(n)
    if n < 1 or n > MAX_POWER:
        raise RelError(f"n 1 dan {MAX_POWER} gacha")
    R = pairs(R)
    cur, seq = R, [show(R)]
    for _ in range(n - 1):
        cur = pairs(compose(cur, R)["pairs"])
        seq.append(show(cur))
    return {"value": show(cur), "size": len(cur), "powers": seq}


def setop(R1, R2, op: str) -> Dict:
    a, b = set(pairs(R1)), set(pairs(R2))
    op = {"cup": "∪", "cap": "∩", "-": "−", "minus": "−", "xor": "⊕", "^": "⊕"}.get(op, op)
    if op == "∪":
        v = a | b
    elif op == "∩":
        v = a & b
    elif op == "−":
        v = a - b
    elif op == "⊕":
        v = a ^ b
    else:
        raise RelError(f"noma'lum amal {op}")
    v = sorted(v, key=_pkey)
    return {"value": show(v), "size": len(v)}


def inverse(R) -> Dict:
    v = sorted({(b, a) for a, b in pairs(R)}, key=_pkey)
    return {"value": show(v), "size": len(v)}


def complement(A, R, B=None) -> Dict:
    A = elems(A)
    B = elems(B) if B is not None else A
    S = set(pairs(R))
    v = [(a, b) for a in A for b in B if (a, b) not in S]
    return {"value": show(v), "size": len(v)}


def closure(A, R, kind="e") -> Dict:
    """Smallest reflexive (r), symmetric (s), transitive (t) or equivalence (e) relation containing R."""
    A, R = elems(A), pairs(R)
    _check_in(A, R)
    S = set(R)
    if kind in ("r", "e"):
        S |= {(a, a) for a in A}
    if kind in ("s", "e"):
        S |= {(b, a) for a, b in S}
    if kind in ("t", "e"):
        changed = True
        while changed:
            changed = False
            for a, b in list(S):
                for b2, c in list(S):
                    if b2 == b and (a, c) not in S:
                        S.add((a, c))
                        changed = True
    if kind not in ("r", "s", "t", "e"):
        raise RelError("closure turi: r, s, t yoki e")
    v = sorted(S, key=_pkey)
    out = {"value": show(v), "size": len(v), "added": len(v) - len(R)}
    if kind == "e":
        out["classes"] = show_blocks(_classes(A, set(v)))
        out["count"] = len(_classes(A, set(v)))
    return out


def _classes(A: List[str], S) -> List[List[str]]:
    seen, out = set(), []
    for a in A:
        if a in seen:
            continue
        c = [b for b in A if (a, b) in S]
        seen |= set(c)
        out.append(c)
    return out


def classes(A, R) -> Dict:
    p = props(A, R)
    if not p["equivalence"]:
        miss = [w for k, w in (("reflexive", p["why_reflexive"]), ("symmetric", p["why_symmetric"]),
                               ("transitive", p["why_transitive"])) if not p[k]]
        raise RelError("ekvivalentlik munosabati emas: " + "; ".join(miss))
    A, S = elems(A), set(pairs(R))
    cs = _classes(A, S)
    return {"value": show_blocks(cs), "count": len(cs), "sizes": [len(c) for c in cs]}


def eqclass(A, R, a) -> Dict:
    classes(A, R)
    a = _elem(str(a))
    A, S = elems(A), set(pairs(R))
    if a not in A:
        raise RelError(f"{a} ∉ A")
    c = [b for b in A if (a, b) in S]
    return {"value": show_set(c), "size": len(c)}


def partition(S, bs) -> Dict:
    """Is the collection a partition of S?  reason names the first broken condition."""
    S, bs = elems(S), blocks(bs)
    where: Dict[str, int] = {}
    reason = ""
    for i, b in enumerate(bs):
        if not b:
            reason = f"{i + 1}-qism to'plam bo'sh"
            break
        for x in b:
            if x not in S:
                reason = f"{x} ∉ S"
                break
            if x in where:
                reason = f"{x} ikki qism to'plamda ({where[x] + 1}- va {i + 1}-)"
                break
            where[x] = i
        if reason:
            break
    if not reason:
        miss = [x for x in S if x not in where]
        if miss:
            reason = f"{miss[0]} hech bir qism to'plamda yo'q"
    out = {"value": not reason, "reason": reason, "blocks": len(bs)}
    if not reason:
        v = sorted({(x, y) for b in bs for x in b for y in b}, key=_pkey)
        out.update(pairs=show(v), size=len(v))
    return out


# ---------------------------------------------------------------- counting
_TRANSITIVE = [1, 2, 13, 171, 3994, 154303, 9415189]   # relations on n elements that are transitive (n ≤ 6)
_BELL = [1, 1, 2, 5, 15, 52, 203, 877, 4140, 21147, 115975]


def count(n, kind="all", m=None) -> Dict:
    n = int(n)
    if n < 0 or n > 7:
        raise RelError("n 0 dan 7 gacha")
    d, off = n, n * (n - 1)          # diagonal pairs, off-diagonal pairs
    half = off // 2
    if kind == "from":
        m = int(m)
        if m < 0 or m * n > 52:
            raise RelError("m·n ko'pi bilan 52")
        v = 2 ** (m * n)
    else:
        table = {
            "all": 2 ** (n * n),
            "reflexive": 2 ** off,
            "irreflexive": 2 ** off,
            "symmetric": 2 ** (d + half),
            "antisymmetric": 2 ** d * 3 ** half,
            "asymmetric": 3 ** half,
            "refsym": 2 ** half,
            "neither": 2 ** (n * n) - 2 * 2 ** off if n > 0 else 0,
            "equivalence": _BELL[n],
        }
        if kind == "transitive":
            if n > 6:
                raise RelError("tranzitiv munosabatlar soni n ≤ 6 uchun")
            v = _TRANSITIVE[n]
        elif kind in table:
            v = table[kind]
        else:
            raise RelError(f"noma'lum tur {kind}")
    return {"value": v}


def cong(a, m, lo=-10, hi=10) -> Dict:
    """[a]_m ∩ [lo, hi] and the representative a mod m."""
    a, m, lo, hi = int(a), int(m), int(lo), int(hi)
    if m < 1:
        raise RelError("m musbat bo'lishi kerak")
    if hi - lo > 200:
        raise RelError("oraliq juda katta")
    r = a % m
    xs = [x for x in range(lo, hi + 1) if x % m == r]
    return {"value": ", ".join(str(x) for x in xs), "rep": r, "list": xs}


# ---------------------------------------------------------------- dispatcher
def run(fn: str, chk: Dict) -> Dict:
    try:
        if fn == "props":
            return props(chk["A"], _rel(chk))
        if fn == "compose":
            return compose(_rel(chk), _rel(chk, "S"))
        if fn == "power":
            return power(_rel(chk), chk["n"])
        if fn == "setop":
            return setop(_rel(chk, "R1"), _rel(chk, "R2"), chk["op"])
        if fn == "inverse":
            return inverse(_rel(chk))
        if fn == "complement":
            return complement(chk["A"], _rel(chk), chk.get("B"))
        if fn == "closure":
            return closure(chk["A"], _rel(chk), chk.get("type", "e"))
        if fn == "classes":
            return classes(chk["A"], _rel(chk))
        if fn == "eqclass":
            return eqclass(chk["A"], _rel(chk), chk["a"])
        if fn == "partition":
            return partition(chk["S"], chk["blocks"])
        if fn == "count":
            return count(chk["n"], chk.get("type", "all"), chk.get("m"))
        if fn == "cong":
            return cong(chk["a"], chk["m"], chk.get("lo", -10), chk.get("hi", 10))
        if fn == "rule":
            R = rule_pairs(chk["A"], chk["rule"], chk.get("B"))
            return {"value": show(R), "size": len(R)}
        if fn == "matrix":
            R = _rel(chk)
            return {"value": to_matrix(chk["A"], R), "size": len(R), "pairs": show(R)}
    except KeyError as e:
        raise RelError(f"{fn}: {e.args[0]} berilmagan")
    raise RelError(f"noma'lum funksiya {fn}")
