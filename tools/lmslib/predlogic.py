"""Predicate logic engine (module 6: predikatlar va kvantorlar).

Mirrored by ``lms/js/predlogic.js``; tests/test_predlogic_parity.py checks that
both engines parse, evaluate and fingerprint formulas identically.

Grammar (highest precedence first; quantifiers bind tighter than connectives,
as in the lecture: ∀x P(x) ∧ Q(x) = (∀x P(x)) ∧ Q(x)):
    ¬ φ | ∀x φ | ∃x φ | ∃!x φ | ∀x<t φ (restricted: ∀x (x<t → φ), ∃x (x<t ∧ φ))
    ∧   >   ∨, ⊕   >   →  (right)   >   ↔ (right)
Atoms:
    P(t, …)        predicate (capital letter + optional digits)
    p              propositional letter (a lone lowercase letter used as a formula)
    t1 ρ t2        ρ ∈ {=, ≠, <, >, ≤, ≥}; terms use numbers, variables
                   (one lowercase letter + optional digits), + - * · / ^ ², and
                   juxtaposition for products (xy = x·y, 2x = 2·x)
    T, F, ⊤, ⊥     constants
ASCII aliases: forall / exists / exists!, ~ !, &, |, ->, <->, !=, <=, >=.

Equivalence of two closed formulas is decided by *fingerprints*: the truth
values over a fixed, deterministic list of finite structures (domains {0},
{0,1}, {0,1,2} with every – or, when there are too many, a pseudo-random
sample of – interpretations of the predicates; plus numeric domains when the
formula compares numbers). Equal fingerprints = "equivalent on every tested
structure"; this is the same test the browser runs on student answers.
"""
from __future__ import annotations

import re
from typing import Callable, Dict, List, Optional, Sequence, Tuple, Union

__all__ = ["PredSyntaxError", "parse", "evaluate", "to_str", "free_vars", "signature", "fingerprint",
           "equivalent", "value", "expand", "STRUCT_DOMAINS", "ARITH_DOMAINS"]


from .logic import LogicSyntaxError


class PredSyntaxError(LogicSyntaxError):
    pass


Node = tuple  # ('all'|'ex'|'ex1', v, f) ('not', f) (bin, a, b) ('pred', name, [terms]) ('rel', op, a, b) ('const', bool)
# terms: ('num', value) ('var', name) ('op', '+|-|*|/|^', a, b) ('neg', a)

_TOKENS = [
    ("WS", r"\s+"),
    ("EX1", r"∃!|\bexists!"),
    ("ALL", r"∀|\bforall\b"),
    ("EX", r"∃|\bexists\b"),
    ("IFF", r"↔|<->|⇔"),
    ("IMP", r"→|->|⇒"),
    ("NE", r"≠|!="),
    ("LE", r"≤|<="),
    ("GE", r"≥|>="),
    ("LT", r"<"),
    ("GT", r">"),
    ("EQ", r"="),
    ("NOT", r"¬|~|!"),
    ("AND", r"∧|&"),
    ("OR", r"∨|\|"),
    ("XOR", r"⊕"),
    ("PRED", r"[A-Z][0-9]*(?=\s*\()"),
    ("TRUE", r"⊤|\bT\b"),
    ("FALSE", r"⊥|\bF\b"),
    ("NUM", r"\d+(?:\.\d+)?"),
    ("VAR", r"[a-z][0-9]*"),
    ("PLUS", r"\+"),
    ("MINUS", r"-|−"),
    ("TIMES", r"\*|·|⋅"),
    ("DIV", r"/"),
    ("POW", r"\^"),
    ("SQ", r"²"),
    ("LP", r"\("),
    ("RP", r"\)"),
    ("COMMA", r","),
]
_RX = re.compile("|".join(f"(?P<{n}>{p})" for n, p in _TOKENS))
_ARITH = {"PLUS", "MINUS", "TIMES", "DIV", "POW", "SQ"}
_REL = {"EQ": "=", "NE": "≠", "LT": "<", "GT": ">", "LE": "≤", "GE": "≥"}


def _tokenize(text: str) -> List[Tuple[str, str]]:
    out, i = [], 0
    while i < len(text):
        m = _RX.match(text, i)
        if not m:
            raise PredSyntaxError(f"tushunarsiz belgi: {text[i]!r}")
        if m.lastgroup != "WS":
            out.append((m.lastgroup, m.group()))
        i = m.end()
    out.append(("END", ""))
    return out


class _P:
    def __init__(self, text: str):
        self.t, self.i = _tokenize(text), 0

    def peek(self, k=0):
        return self.t[self.i + k][0]

    def take(self, kind=None):
        tok = self.t[self.i]
        if kind and tok[0] != kind:
            raise PredSyntaxError(f"kutilgan: {kind}, topildi: {tok[1] or 'oxir'}")
        self.i += 1
        return tok

    # formulas ---------------------------------------------------------------
    def formula(self):
        return self.iff()

    def iff(self):
        a = self.imp()
        if self.peek() == "IFF":
            self.take()
            return ("iff", a, self.iff())
        return a

    def imp(self):
        a = self.disj()
        if self.peek() == "IMP":
            self.take()
            return ("imp", a, self.imp())
        return a

    def disj(self):
        a = self.conj()
        while self.peek() in ("OR", "XOR"):
            op = "or" if self.take()[0] == "OR" else "xor"
            a = (op, a, self.conj())
        return a

    def conj(self):
        a = self.unary()
        while self.peek() == "AND":
            self.take()
            a = ("and", a, self.unary())
        return a

    def unary(self):
        k = self.peek()
        if k == "NOT":
            self.take()
            return ("not", self.unary())
        if k in ("ALL", "EX", "EX1"):
            self.take()
            v = self.take("VAR")[1]
            q = {"ALL": "all", "EX": "ex", "EX1": "ex1"}[k]
            if self.peek() in _REL:                       # restricted quantifier ∀x>0 φ
                op = _REL[self.take()[0]]
                bound = ("rel", op, ("var", v), self.term())
                body = self.unary()
                if q == "all":
                    return ("all", v, ("imp", bound, body))
                return (q, v, ("and", bound, body))
            return (q, v, self.unary())
        return self.atom()

    def atom(self):
        k = self.peek()
        if k == "TRUE":
            self.take()
            return ("const", True)
        if k == "FALSE":
            self.take()
            return ("const", False)
        if k == "PRED":
            name = self.take()[1]
            self.take("LP")
            args = [self.term()]
            while self.peek() == "COMMA":
                self.take()
                args.append(self.term())
            self.take("RP")
            return ("pred", name, args)
        if k == "LP":
            # "(" may open a formula or a term: try the formula; a following relation or
            # arithmetic operator means the bracket was a term, e.g. (x + 1)^2 > 0
            save = self.i
            self.take()
            try:
                f = self.formula()
                self.take("RP")
                if self.peek() not in _REL and self.peek() not in _ARITH:
                    return f
            except PredSyntaxError:
                pass
            self.i = save
        # relation t1 ρ t2, or a propositional letter
        save = self.i
        t = self.term()
        if self.peek() in _REL:
            op = _REL[self.take()[0]]
            return ("rel", op, t, self.term())
        if t[0] == "var" and self.i == save + 1:
            return ("pred", t[1], [])
        raise PredSyntaxError("taqqoslash belgisi (=, <, …) kutilgan")

    # terms ------------------------------------------------------------------
    def term(self):
        a = self.prod()
        while self.peek() in ("PLUS", "MINUS"):
            op = "+" if self.take()[0] == "PLUS" else "-"
            a = ("op", op, a, self.prod())
        return a

    def prod(self):
        a = self.signed()
        while True:
            k = self.peek()
            if k in ("TIMES", "DIV"):
                op = "*" if self.take()[0] == "TIMES" else "/"
                a = ("op", op, a, self.signed())
            elif k in ("NUM", "VAR") or (k == "LP" and self._lp_is_term()):
                a = ("op", "*", a, self.power())
            else:
                return a

    def _lp_is_term(self):
        # juxtaposed "(" is a product only when the bracket holds a term, e.g. 2(x+1)
        save = self.i
        try:
            self.take("LP")
            self.term()
            self.take("RP")
            return True
        except PredSyntaxError:
            return False
        finally:
            self.i = save

    def signed(self):
        if self.peek() == "MINUS":
            self.take()
            return ("neg", self.signed())
        return self.power()

    def power(self):
        a = self.base()
        if self.peek() == "SQ":
            self.take()
            return ("op", "^", a, ("num", 2))
        if self.peek() == "POW":
            self.take()
            return ("op", "^", a, self.signed())
        return a

    def base(self):
        k, s = self.t[self.i]
        if k == "NUM":
            self.take()
            return ("num", float(s) if "." in s else int(s))
        if k == "VAR":
            self.take()
            return ("var", s)
        if k == "LP":
            self.take()
            a = self.term()
            self.take("RP")
            return a
        raise PredSyntaxError(f"son yoki o'zgaruvchi kutilgan, topildi: {s or 'oxir'}")


def parse(text: str) -> Node:
    if not isinstance(text, str) or not text.strip():
        raise PredSyntaxError("bo'sh ifoda")
    p = _P(text)
    f = p.formula()
    if p.peek() != "END":
        raise PredSyntaxError(f"ortiqcha belgi: {p.t[p.i][1]}")
    return f


def _as(f):
    return parse(f) if isinstance(f, str) else f


# ---------------------------------------------------------------- inspection
def free_vars(f) -> List[str]:
    f, out = _as(f), []

    def term(t, bound):
        if t[0] == "var" and t[1] not in bound and t[1] not in out:
            out.append(t[1])
        elif t[0] == "op":
            term(t[2], bound), term(t[3], bound)
        elif t[0] == "neg":
            term(t[1], bound)

    def walk(n, bound):
        k = n[0]
        if k in ("all", "ex", "ex1"):
            walk(n[2], bound | {n[1]})
        elif k == "not":
            walk(n[1], bound)
        elif k in ("and", "or", "xor", "imp", "iff"):
            walk(n[1], bound), walk(n[2], bound)
        elif k == "pred":
            for a in n[2]:
                term(a, bound)
        elif k == "rel":
            term(n[2], bound), term(n[3], bound)
    walk(f, frozenset())
    return out


def signature(f) -> Dict:
    """{'preds': {name: arity}, 'arith': bool} — arith = the formula compares numbers."""
    f, preds, arith = _as(f), {}, [False]

    def walk(n):
        k = n[0]
        if k in ("all", "ex", "ex1"):
            walk(n[2])
        elif k == "not":
            walk(n[1])
        elif k in ("and", "or", "xor", "imp", "iff"):
            walk(n[1]), walk(n[2])
        elif k == "pred":
            if n[1] in preds and preds[n[1]] != len(n[2]):
                raise PredSyntaxError(f"{n[1]} predikati turli sondagi argument bilan ishlatilgan")
            preds[n[1]] = len(n[2])
        elif k == "rel":
            arith[0] = True
    walk(f)
    return {"preds": dict(sorted(preds.items())), "arith": arith[0]}


# ---------------------------------------------------------------- evaluation
def _num(x):
    return int(x) if isinstance(x, float) and x.is_integer() and abs(x) < 2 ** 52 else x


def _term(t, env):
    k = t[0]
    if k == "num":
        return t[1]
    if k == "var":
        if t[1] not in env:
            raise PredSyntaxError(f"{t[1]} o'zgaruvchisi bog'lanmagan (kvantor yo'q)")
        return env[t[1]]
    if k == "neg":
        return _num(-_term(t[1], env))
    a, b = _term(t[2], env), _term(t[3], env)
    op = t[1]
    if op == "+":
        return _num(a + b)
    if op == "-":
        return _num(a - b)
    if op == "*":
        return _num(a * b)
    if op == "/":
        return float("nan") if b == 0 else _num(a / b)
    try:
        r = float(a) ** b
        return _num(r) if isinstance(r, float) else float("nan")
    except (OverflowError, ZeroDivisionError, ValueError):
        return float("nan")


def _rel(op, a, b):
    if op == "=":
        return a == b
    if op == "≠":
        return a != b
    if op == "<":
        return a < b
    if op == ">":
        return a > b
    if op == "≤":
        return a <= b
    return a >= b


def evaluate(f, domain: Sequence, preds: Dict[str, Callable] = None, env: Dict = None) -> bool:
    """Truth value of f over a finite domain. preds: name -> callable(*args) -> bool."""
    f, preds = _as(f), preds or {}

    def ev(n, env):
        k = n[0]
        if k == "const":
            return n[1]
        if k == "not":
            return not ev(n[1], env)
        if k == "and":
            return ev(n[1], env) and ev(n[2], env)
        if k == "or":
            return ev(n[1], env) or ev(n[2], env)
        if k == "xor":
            return ev(n[1], env) != ev(n[2], env)
        if k == "imp":
            return (not ev(n[1], env)) or ev(n[2], env)
        if k == "iff":
            return ev(n[1], env) == ev(n[2], env)
        if k == "all":
            return all(ev(n[2], {**env, n[1]: d}) for d in domain)
        if k == "ex":
            return any(ev(n[2], {**env, n[1]: d}) for d in domain)
        if k == "ex1":
            return sum(1 for d in domain if ev(n[2], {**env, n[1]: d})) == 1
        if k == "pred":
            if n[1] not in preds:
                raise PredSyntaxError(f"{n[1]} predikati aniqlanmagan")
            return bool(preds[n[1]](*[_term(a, env) for a in n[2]]))
        if k == "rel":
            return _rel(n[1], _term(n[2], env), _term(n[3], env))
        raise PredSyntaxError(f"noma'lum tugun {k}")
    return ev(f, dict(env or {}))


def define(defs: Dict[str, Dict]) -> Dict[str, Callable]:
    """{'P': {'args': ['x'], 'def': 'x^2 < 10'}} -> callables (definitions are arithmetic formulas)."""
    out = {}
    for name, d in (defs or {}).items():
        node, args = parse(d["def"]), d["args"]
        out[name] = (lambda node, args: lambda *vals: evaluate(node, [], {}, dict(zip(args, vals))))(node, args)
    return out


def value(f, domain: Sequence, defs: Dict[str, Dict] = None, env: Dict = None) -> bool:
    return evaluate(f, domain, define(defs), env)


# ---------------------------------------------------------------- fingerprints
STRUCT_DOMAINS = [[0], [0, 1], [0, 1, 2]]
ARITH_DOMAINS = [[-3, -2, -1, 0, 1, 2, 3], [1, 2, 3, 4], [-4, -3, -2, -1], [0, 1], [2, 3, 4, 5], [-1, 0],
                 [-2], [0], [1], [3], [-1.5, -0.5, 0.5, 1.5], [0.5, 2], [-2, 2], [1, 3, 5]]
MAX_ENUM_BITS = 8
SAMPLES = 64
ARITH_SAMPLES = 8


def _xorshift(seed: int):
    x = seed & 0xFFFFFFFF or 0x9E3779B9
    while True:
        x ^= (x << 13) & 0xFFFFFFFF
        x ^= x >> 17
        x ^= (x << 5) & 0xFFFFFFFF
        yield (x >> 7) & 1


def _tuples(n: int, arity: int) -> List[Tuple[int, ...]]:
    out = [()]
    for _ in range(arity):
        out = [t + (i,) for t in out for i in range(n)]
    return out


def _interpretations(sig_preds: Dict[str, int], domain: Sequence, sample: int, seed: int):
    n = len(domain)
    slots = [(p, t) for p, a in sig_preds.items() for t in _tuples(n, a)]
    bits = len(slots)
    if bits <= MAX_ENUM_BITS:
        masks = [[(m >> i) & 1 for i in range(bits)] for m in range(2 ** bits)]
    else:
        g = _xorshift(seed * 2654435761 + bits)
        masks = [[next(g) for _ in range(bits)] for _ in range(sample)]
    for mask in masks:
        tables = {p: set() for p in sig_preds}
        for (p, t), b in zip(slots, mask):
            if b:
                tables[p].add(tuple(domain[i] for i in t))
        yield {p: (lambda tab: lambda *a: tuple(a) in tab)(tab) for p, tab in tables.items()}


def structures(sig: Dict):
    """The fixed list of (domain, preds) used for fingerprints of formulas with this signature."""
    out = []
    if sig["preds"] or not sig["arith"]:
        for k, d in enumerate(STRUCT_DOMAINS):
            out += [(d, p) for p in _interpretations(sig["preds"], d, SAMPLES, k + 1)]
    if sig["arith"]:
        for k, d in enumerate(ARITH_DOMAINS):
            out += [(d, p) for p in _interpretations(sig["preds"], d, ARITH_SAMPLES if sig["preds"] else 1, 101 + k)]
    return out


def fingerprint(f, sig: Dict = None) -> str:
    f = _as(f)
    if free_vars(f):
        raise PredSyntaxError(f"bog'lanmagan o'zgaruvchi: {', '.join(free_vars(f))}")
    sig = sig or signature(f)
    return "".join("T" if evaluate(f, d, p) else "F" for d, p in structures(sig))


def merge_sig(a: Dict, b: Dict) -> Dict:
    preds = dict(a["preds"])
    for k, v in b["preds"].items():
        if preds.get(k, v) != v:
            raise PredSyntaxError(f"{k} predikati turli sondagi argument bilan ishlatilgan")
        preds[k] = v
    return {"preds": dict(sorted(preds.items())), "arith": a["arith"] or b["arith"]}


def equivalent(f, g) -> bool:
    f, g = _as(f), _as(g)
    sig = merge_sig(signature(f), signature(g))
    return fingerprint(f, sig) == fingerprint(g, sig)


# ---------------------------------------------------------------- display
_PREC = {"iff": 1, "imp": 2, "or": 3, "xor": 3, "and": 4}
_SYM = {"iff": " ↔ ", "imp": " → ", "or": " ∨ ", "xor": " ⊕ ", "and": " ∧ "}


def _tstr(t, ctx=0):
    k = t[0]
    if k == "num":
        return str(_num(t[1]))
    if k == "var":
        return t[1]
    if k == "neg":
        return "-" + _tstr(t[1], 3)
    p = {"+": 1, "-": 1, "*": 2, "/": 2, "^": 3}[t[1]]
    s = _tstr(t[2], p) + {"+": " + ", "-": " - ", "*": "·", "/": "/", "^": "^"}[t[1]] + _tstr(t[3], p + (t[1] in "-/^"))
    return f"({s})" if p < ctx else s


def to_str(f, ctx: int = 0) -> str:
    f = _as(f)
    k = f[0]
    if k == "const":
        return "T" if f[1] else "F"
    if k == "pred":
        return f[1] + (f"({', '.join(_tstr(a) for a in f[2])})" if f[2] else "")
    if k == "rel":
        return f"{_tstr(f[2])} {f[1]} {_tstr(f[3])}"
    if k == "not":
        inner = to_str(f[1], 9)
        return "¬" + (f"({inner})" if f[1][0] == "rel" else inner)
    if k in ("all", "ex", "ex1"):
        q = {"all": "∀", "ex": "∃", "ex1": "∃!"}[k]
        body = f[2]
        inner = to_str(body, 9)
        if body[0] == "rel":
            inner = f"({inner})"
        return f"{q}{f[1]} {inner}" if body[0] not in ("all", "ex", "ex1") else f"{q}{f[1]}{inner}"
    p = _PREC[k]
    right_assoc = k in ("imp", "iff")
    a = to_str(f[1], p + (1 if right_assoc else 0))
    b = to_str(f[2], p + (0 if right_assoc else 1))
    s = a + _SYM[k] + b
    return f"({s})" if p < ctx or (ctx == 9) else s


def expand(f, domain: Sequence) -> str:
    """∀x φ over {a, b} -> φ(a) ∧ φ(b); ∃ -> ∨ (outermost quantifier only), for display."""
    f = _as(f)
    if f[0] not in ("all", "ex"):
        return to_str(f)
    v, body = f[1], f[2]
    parts = [to_str(_subst(body, v, d), 9) for d in domain]
    return (" ∧ " if f[0] == "all" else " ∨ ").join(parts)


def _subst(n, v, d):
    def term(t):
        if t[0] == "var" and t[1] == v:
            return ("num", d)
        if t[0] == "op":
            return ("op", t[1], term(t[2]), term(t[3]))
        if t[0] == "neg":
            return ("neg", term(t[1]))
        return t
    k = n[0]
    if k in ("all", "ex", "ex1"):
        return n if n[1] == v else (k, n[1], _subst(n[2], v, d))
    if k == "not":
        return ("not", _subst(n[1], v, d))
    if k in ("and", "or", "xor", "imp", "iff"):
        return (k, _subst(n[1], v, d), _subst(n[2], v, d))
    if k == "pred":
        return ("pred", n[1], [term(a) for a in n[2]])
    if k == "rel":
        return ("rel", n[1], term(n[2]), term(n[3]))
    return n


# ---------------------------------------------------------------- forms
def ops(f) -> set:
    """Node kinds used: quantifiers all/ex/ex1, connectives not/and/or/xor/imp/iff."""
    f, out = _as(f), set()

    def walk(n):
        k = n[0]
        if k in ("all", "ex", "ex1"):
            out.add(k), walk(n[2])
        elif k == "not":
            out.add(k), walk(n[1])
        elif k in ("and", "or", "xor", "imp", "iff"):
            out.add(k), walk(n[1]), walk(n[2])
    walk(f)
    return out


def neg_atoms(f) -> bool:
    """True when every ¬ stands directly before an atom (predicate or comparison)."""
    f = _as(f)

    def ok(n):
        k = n[0]
        if k == "not":
            return n[1][0] in ("pred", "rel", "const")
        if k in ("all", "ex", "ex1"):
            return ok(n[2])
        if k in ("and", "or", "xor", "imp", "iff"):
            return ok(n[1]) and ok(n[2])
        return True
    return ok(f)


def quantifiers(f) -> List[str]:
    """Sorted multiset of quantifier kinds (restricted quantifiers are already desugared)."""
    f, out = _as(f), []

    def walk(n):
        k = n[0]
        if k in ("all", "ex", "ex1"):
            out.append(k), walk(n[2])
        elif k == "not":
            walk(n[1])
        elif k in ("and", "or", "xor", "imp", "iff"):
            walk(n[1]), walk(n[2])
    walk(f)
    return sorted(out)


def equivalent_on(f, g, domain: Sequence) -> bool:
    """Same value for every interpretation of the predicates over this one finite domain."""
    f, g = _as(f), _as(g)
    sig = merge_sig(signature(f), signature(g))
    return all(evaluate(f, domain, p) == evaluate(g, domain, p) for p in _interpretations(sig["preds"], domain, 4096, 7))
