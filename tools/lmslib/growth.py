"""Growth of functions (module 10): expressions in one variable (n or x), evaluated in log space so
that 2^(2n), n!, (1.01)^n can be compared at n = 10^200 without overflow.

Mirror: lms/js/growth.js (parity: tests/test_growth_parity.py).

Syntax: + − * / ^, implicit product (2n log n, 8sqrt(n)), n!, parentheses, numbers (1.01 or 1,01),
functions log (base 2, the lecture's convention), ln, sqrt, log10, floor, ceil, abs; "log n" without
parentheses applies log to the next factor ("n log n" = n·log(n), "(log n)^2").

  value(f, x)                 float (may be inf)
  lval(f, x)                  (sign, ln|value|)
  witness_holds(f, g, C, k)   |f(x)| ≤ C|g(x)| (rel "O") or ≥ (rel "Omega") on sample points x > k
  is_big_o(f, g)              f = O(g), decided numerically from ln|f| − ln|g| at x = 10^10 … 10^200
  relation(f, g)              "Theta" | "O" (strictly slower) | "Omega" (strictly faster)
  min_power(f)                least integer d with f = O(x^d)
These numeric decisions are a build-time check of authored keys, not a proof.
"""
from __future__ import annotations

import math
import re
from typing import List, Tuple

LN2 = math.log(2)
FUNCS = {"log", "ln", "sqrt", "log10", "floor", "ceil", "abs"}
_TOK = re.compile(r"\s*(?:(\d+(?:[.,]\d+)?)|([A-Za-z]+)|([-+*/^!()·×√]))")


class GrowthError(ValueError):
    pass


def _tokenize(text: str) -> List[Tuple[str, str]]:
    out, pos, text = [], 0, text.strip()
    while pos < len(text):
        m = _TOK.match(text, pos)
        if not m or m.end() == pos:
            raise GrowthError(f"tushunarsiz belgi: {text[pos:pos + 8]!r}")
        pos = m.end()
        if m.group(1):
            out.append(("NUM", m.group(1).replace(",", ".")))
        elif m.group(2):
            w = m.group(2)
            while w:
                f = next((fn for fn in sorted(FUNCS, key=len, reverse=True) if w.startswith(fn)), None)
                if f:
                    out.append(("FUNC", f))
                    w = w[len(f):]
                elif w[0] in "nx":
                    out.append(("VAR", w[0]))
                    w = w[1:]
                else:
                    raise GrowthError(f"noma'lum nom: {m.group(2)!r} (faqat n yoki x, log, ln, sqrt, …)")
        else:
            s = m.group(3)
            out.append(("FUNC", "sqrt") if s == "√" else ("OP", {"·": "*", "×": "*"}.get(s, s)))
    return out


class _P:
    def __init__(self, text):
        self.t, self.i = _tokenize(text), 0

    def peek(self):
        return self.t[self.i] if self.i < len(self.t) else ("EOF", "")

    def take(self, v=None):
        tok = self.peek()
        if v is not None and tok[1] != v:
            raise GrowthError(f"'{v}' kutilgan edi")
        self.i += 1
        return tok

    def parse(self):
        n = self.expr()
        if self.peek()[0] != "EOF":
            raise GrowthError(f"ortiqcha belgi: '{self.peek()[1]}'")
        return n

    def expr(self):
        a = self.term()
        while self.peek() in (("OP", "+"), ("OP", "-")):
            op = self.take()[1]
            a = ("bin", op, a, self.term())
        return a

    def starts(self):
        tok = self.peek()
        return tok[0] in ("NUM", "VAR", "FUNC") or tok == ("OP", "(")

    def term(self):
        a = self.unary()
        while True:
            tok = self.peek()
            if tok in (("OP", "*"), ("OP", "/")):
                self.take()
                a = ("bin", tok[1], a, self.unary())
            elif self.starts():
                a = ("bin", "*", a, self.power())
            else:
                return a

    def unary(self):
        if self.peek() == ("OP", "-"):
            self.take()
            return ("neg", self.unary())
        if self.peek() == ("OP", "+"):
            self.take()
            return self.unary()
        return self.power()

    def power(self):
        a = self.postfix()
        if self.peek() == ("OP", "^"):
            self.take()
            return ("bin", "^", a, self.unary())
        return a

    def postfix(self):
        a = self.primary()
        while self.peek() == ("OP", "!"):
            self.take()
            a = ("fact", a)
        return a

    def primary(self):
        tok = self.take()
        if tok[0] == "NUM":
            return ("num", float(tok[1]))
        if tok[0] == "VAR":
            return ("var",)
        if tok[0] == "FUNC":
            if self.peek() == ("OP", "("):
                self.take()
                arg = self.expr()
                self.take(")")
            else:
                arg = self.postfix()     # "log n", "log n!" (no power: "log n^2" is an error-prone reading)
            return ("call", tok[1], arg)
        if tok == ("OP", "("):
            n = self.expr()
            self.take(")")
            return n
        raise GrowthError(f"kutilmagan belgi: '{tok[1] or 'oxiri'}'")


def parse(text: str):
    return _P(text).parse()


def _as(f):
    return parse(f) if isinstance(f, str) else f


# ---- log-space numbers: (s, a) means s·e^a, s ∈ {−1, 0, 1}
ZERO = (0, -math.inf)


def _L(v: float):
    if v == 0:
        return ZERO
    return (1 if v > 0 else -1, math.log(abs(v)))


def _real(L) -> float:
    s, a = L
    if s == 0:
        return 0.0
    if a > 709:
        return s * math.inf
    v = s * math.exp(a)
    r = round(v)
    return float(r) if abs(v - r) <= 1e-9 * max(1.0, abs(v)) else v     # exp(ln 5) = 4.999… → 5


def _add(p, q):
    if p[0] == 0:
        return q
    if q[0] == 0:
        return p
    hi, lo = (p, q) if p[1] >= q[1] else (q, p)
    d = lo[1] - hi[1]
    if hi[0] == lo[0]:
        return (hi[0], hi[1] + math.log1p(math.exp(d)))
    if d == 0:
        return ZERO
    return (hi[0], hi[1] + math.log1p(-math.exp(d)))


def _ev(n, x):
    t = n[0]
    if t == "num":
        return _L(n[1])
    if t == "var":
        return x
    if t == "neg":
        s, a = _ev(n[1], x)
        return (-s, a)
    if t == "fact":
        v = _real(_ev(n[1], x))
        if v < 0 or v == math.inf:
            raise GrowthError("faktorial argumenti manfiy bo'lmasin")
        return (1, math.lgamma(math.floor(v) + 1))
    if t == "call":
        name, L = n[1], _ev(n[2], x)
        if name in ("log", "ln", "log10"):
            if L[0] <= 0:
                raise GrowthError(f"{name} argumenti musbat bo'lsin")
            v = L[1] / {"log": LN2, "ln": 1.0, "log10": math.log(10)}[name]
            return _L(v)
        if name == "sqrt":
            if L[0] < 0:
                raise GrowthError("ildiz ostidagi ifoda manfiy")
            return L if L[0] == 0 else (1, L[1] / 2)
        if name == "abs":
            return (abs(L[0]), L[1])
        v = _real(L)
        if abs(v) > 1e15:
            return L
        return _L(math.floor(v) if name == "floor" else math.ceil(v))
    op, p, q = n[1], _ev(n[2], x), _ev(n[3], x)
    if op == "+":
        return _add(p, q)
    if op == "-":
        return _add(p, (-q[0], q[1]))
    if op == "*":
        return (p[0] * q[0], p[1] + q[1]) if p[0] and q[0] else ZERO
    if op == "/":
        if q[0] == 0:
            raise GrowthError("nolga bo'lish")
        return (p[0] * q[0], p[1] - q[1]) if p[0] else ZERO
    # power p^q
    e = _real(q)
    if p[0] == 0:
        if e <= 0:
            raise GrowthError("0 ning musbat bo'lmagan darajasi")
        return ZERO
    if p[0] < 0:
        if e != math.floor(e) or abs(e) > 1e15:
            raise GrowthError("manfiy sonning kasr darajasi")
        return ((-1 if int(e) % 2 else 1), p[1] * e)
    if e in (math.inf, -math.inf):
        raise GrowthError("daraja juda katta")
    return (1, p[1] * e)


def lval(f, x: float):
    return _ev(_as(f), _L(x) if not isinstance(x, tuple) else x)


def value(f, x: float) -> float:
    return _real(lval(f, x))


def _ln_abs(f, x):
    s, a = lval(f, x)
    return -math.inf if s == 0 else a


def witness_holds(f, g, C: float, k: float, rel: str = "O") -> dict:
    """Sample x > k (just above k, integers up to k + 200, then up to 10^200). Returns
    {"holds": bool, "x": first failing sample or None}."""
    f, g = _as(f), _as(g)
    if C <= 0:
        return {"holds": False, "x": None, "reason": "C musbat bo'lsin"}
    base = math.floor(k)
    xs = [k + d for d in (1e-6, 1e-3, 0.01, 0.1, 0.25, 0.5, 0.75)] + [base + i for i in range(1, 201)] + [base + i + 0.5 for i in range(1, 60)]
    xs += [10.0 ** e for e in range(3, 201) if 10.0 ** e > k]
    lc = math.log(C)
    for x in xs:
        try:
            lf, lg = _ln_abs(f, x), _ln_abs(g, x)
        except GrowthError:
            continue
        ok = lf <= lc + lg + 1e-12 if rel == "O" else lf + 1e-12 >= lc + lg
        if not ok:
            return {"holds": False, "x": x}
    return {"holds": True, "x": None}


_PTS = [1e10, 1e20, 1e50, 1e100, 1e200]


# Exponentials such as 2^x reach ln|f| ≈ 7·10^199 at 10^200, where a factor x (ln x ≈ 460) is lost in
# double precision (n·2^n would look like Θ(2^n)). When any ln|f|, ln|g| exceeds 1e12 the comparison
# uses these smaller points instead; they still double ln x: e^8, e^16, e^32.
_PTS_EXP = [math.exp(8), math.exp(16), math.exp(32)]


def _ratio_logs(f, g):
    f, g = _as(f), _as(g)
    pairs = [(_ln_abs(f, x), _ln_abs(g, x)) for x in _PTS]
    if any(max(abs(a), abs(b)) > 1e12 for a, b in pairs):
        return [_ln_abs(f, x) - _ln_abs(g, x) for x in _PTS_EXP]
    return [a - b for a, b in pairs]


def _unbounded(r):
    # the points 10^50, 10^100, 10^200 double ln x: a ratio growing like a power of log x (or faster) keeps
    # its increments, a convergent one (1 + 100/log n) loses at least half of them each step
    d1, d2 = r[-2] - r[-3], r[-1] - r[-2]
    return d1 > 0 and d2 > 0.05 and d2 >= 0.75 * d1


def is_big_o(f, g) -> bool:
    return not _unbounded(_ratio_logs(f, g))


def relation(f, g) -> str:
    r = _ratio_logs(f, g)
    if _unbounded(r):
        return "Omega"
    if _unbounded([-v for v in r]):
        return "O"
    return "Theta"


def min_power(f, lo: int = -3, hi: int = 30):
    for d in range(lo, hi + 1):
        if is_big_o(f, f"x^({d})"):
            return d
    return None


def strictly_increasing_order(fs: List[str]) -> bool:
    return all(relation(a, b) == "O" for a, b in zip(fs, fs[1:]))
