"""Finite functions and recurrences (module 9: functions, sequences, sums).

A finite function is given as a dict {argument: value} over a domain list A and a codomain
list B (elements are strings or ints, compared as strings).  Recurrences use numexpr
(tools/lmslib/numexpr.py): in the rule, p = a(n-1), q = a(n-2), n = index.
The browser widgets in lms/js/funcwidgets.js compute the same things.
"""
from fractions import Fraction
from typing import Dict, List, Sequence
from . import numexpr as NX


class FuncError(ValueError):
    pass


def _s(x) -> str:
    return str(x)


def check_function(A: Sequence, B: Sequence, f: Dict) -> List[str]:
    """Problems that keep f from being a function A → B (empty list = it is one)."""
    A, B = [_s(a) for a in A], [_s(b) for b in B]
    fm = {_s(k): _s(v) for k, v in f.items()}
    errs = [f"{a} ning qiymati yo'q" for a in A if a not in fm]
    errs += [f"{k} aniqlanish sohasida emas" for k in fm if k not in A]
    errs += [f"f({k}) = {v} qiymatlar sohasida emas" for k, v in fm.items() if v not in B]
    return errs


def image(f: Dict, S: Sequence = None) -> List[str]:
    fm = {_s(k): _s(v) for k, v in f.items()}
    keys = fm.keys() if S is None else [_s(s) for s in S]
    out = []
    for k in keys:
        if k not in fm:
            raise FuncError(f"{k} aniqlanish sohasida emas")
        if fm[k] not in out:
            out.append(fm[k])
    return out


def props(A: Sequence, B: Sequence, f: Dict) -> Dict[str, bool]:
    if check_function(A, B, f):
        return {"function": False, "injective": False, "surjective": False, "bijective": False}
    fm = {_s(k): _s(v) for k, v in f.items()}
    vals = [fm[_s(a)] for a in A]
    inj = len(set(vals)) == len(vals)
    sur = set(_s(b) for b in B) <= set(vals)
    return {"function": True, "injective": inj, "surjective": sur, "bijective": inj and sur}


def inverse(A, B, f: Dict) -> Dict[str, str]:
    p = props(A, B, f)
    if not p["bijective"]:
        raise FuncError("teskari funksiya faqat biyeksiya uchun mavjud")
    return {_s(v): _s(k) for k, v in f.items()}


def compose(f: Dict, g: Dict) -> Dict[str, str]:
    """(f ∘ g)(a) = f(g(a))."""
    fm = {_s(k): _s(v) for k, v in f.items()}
    out = {}
    for a, b in g.items():
        if _s(b) not in fm:
            raise FuncError(f"f({b}) aniqlanmagan: f ∘ g mavjud emas")
        out[_s(a)] = fm[_s(b)]
    return out


def sequence(rule: str, init: Sequence, start: int = 0, count: int = 10):
    """Terms a_start, a_start+1, … of a recurrence; init gives the first len(init) terms."""
    terms = [Fraction(NX.value(str(x))) for x in init]
    node = NX.parse(rule)
    while len(terms) < count:
        n = start + len(terms)
        env = {"n": n, "p": terms[-1]}
        if len(terms) >= 2:
            env["q"] = terms[-2]
        terms.append(NX.evaluate(node, env))
    return terms[:count]


def term(rule: str, init: Sequence, k: int, start: int = 0):
    return sequence(rule, init, start, k - start + 1)[k - start]


def closed_matches(rule: str, init: Sequence, closed: str, start: int = 0, count: int = 15) -> bool:
    seq = sequence(rule, init, start, count)
    node = NX.parse(closed)
    return all(NX.evaluate(node, {"n": start + i}) == t for i, t in enumerate(seq))
