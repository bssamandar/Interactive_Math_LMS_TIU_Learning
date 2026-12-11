"""Exact integer/rational expressions and claims about them (module 7: proofs, induction).

Mirrored by lms/js/numexpr.js (parity-tested in tests/test_numexpr_parity.py), so a widget in
the browser and the build-time checker always compute the same values.

Language
  numbers     12, 0, 1.11 (exact)   variables  n, k, a1        (one letter + optional digits)
  arithmetic  + - * · / ^ ² ³ !         juxtaposition 2k, k(k+1), 2ab = 2·a·b
  functions   sum(i, a, b, body), prod(i, a, b, body), abs, floor, ceil, min, max, gcd, mod(a, m)
  predicates  prime(x), square(x), odd(x), even(x), sumsq(x, k)  (x is a sum of k squares)
  relations   = ≠ < > ≤ ≥ (also != <= >=) and divisibility  d | x
  logic       ¬ ∧ ∨ →  (also ~ & -> and the words not, and, or)
Values are fractions.Fraction or bool.  Errors (division by zero, 0^-1, bad factorial, wrong
types) raise NumError.
"""
from fractions import Fraction
from math import isqrt, gcd as _gcd
import re
from typing import Dict, List, Sequence, Tuple

Node = tuple


class NumError(ValueError):
    pass


FUNCS = {"sum": 4, "prod": 4, "abs": 1, "floor": 1, "ceil": 1, "min": 2, "max": 2, "gcd": 2, "mod": 2,
         "prime": 1, "square": 1, "odd": 1, "even": 1, "sumsq": 2}
BIG = {"sum", "prod"}
BOOL_FUNCS = {"prime", "square", "odd", "even", "sumsq"}
WORDS = {"and": "∧", "or": "∨", "not": "¬"}

_TOK = re.compile(r"\s*(?:(\d+(?:\.\d+)?)|([A-Za-z][A-Za-z]*\d*)|(<=|>=|!=|->|[-+*/^!()=<>,|·×≠≤≥¬∧∨→²³~&]))")


def _tokenize(text: str) -> List[Tuple[str, str]]:
    out, pos = [], 0
    text = text.strip()
    while pos < len(text):
        m = _TOK.match(text, pos)
        if not m or m.end() == pos:
            raise NumError(f"tushunarsiz belgi: {text[pos:pos + 8]!r}")
        pos = m.end()
        if m.group(1):
            out.append(("NUM", m.group(1)))
        elif m.group(2):
            w = m.group(2)
            if w in WORDS:
                out.append(("OP", WORDS[w]))
            elif w in FUNCS:
                out.append(("FUNC", w))
            else:
                # a run of letters is a product of one-letter variables (ab = a·b); trailing digits stay on the last
                mm = re.match(r"([A-Za-z]+)(\d*)$", w)
                letters, digits = mm.group(1), mm.group(2)
                for i, ch in enumerate(letters):
                    if i:
                        out.append(("OP", "*"))
                    out.append(("VAR", ch + (digits if i == len(letters) - 1 else "")))
        else:
            s = m.group(3)
            s = {"<=": "≤", ">=": "≥", "!=": "≠", "->": "→", "×": "*", "·": "*", "~": "¬", "&": "∧"}.get(s, s)
            if s in ("²", "³"):
                out += [("OP", "^"), ("NUM", "2" if s == "²" else "3")]
            else:
                out.append(("OP", s))
    return out


class _Parser:
    def __init__(self, text):
        self.t = _tokenize(text)
        self.i = 0

    def peek(self, k=0):
        return self.t[self.i + k] if self.i + k < len(self.t) else ("EOF", "")

    def take(self, val=None):
        tok = self.peek()
        if val is not None and tok[1] != val:
            raise NumError(f"'{val}' kutilgan edi, '{tok[1] or 'oxiri'}' topildi")
        self.i += 1
        return tok

    def parse(self):
        n = self.imp()
        if self.peek()[0] != "EOF":
            raise NumError(f"ortiqcha belgi: '{self.peek()[1]}'")
        return n

    def imp(self):
        a = self.disj()
        if self.peek() == ("OP", "→"):
            self.take()
            return ("imp", a, self.imp())
        return a

    def disj(self):
        a = self.conj()
        while self.peek() == ("OP", "∨"):
            self.take()
            a = ("or", a, self.conj())
        return a

    def conj(self):
        a = self.neg()
        while self.peek() == ("OP", "∧"):
            self.take()
            a = ("and", a, self.neg())
        return a

    def neg(self):
        if self.peek() == ("OP", "¬"):
            self.take()
            return ("not", self.neg())
        return self.rel()

    def rel(self):
        a = self.expr()
        tok = self.peek()
        if tok[0] == "OP" and tok[1] in ("=", "≠", "<", ">", "≤", "≥", "|"):
            self.take()
            return ("rel", tok[1], a, self.expr())
        return a

    def expr(self):
        a = self.term()
        while self.peek()[0] == "OP" and self.peek()[1] in "+-":
            op = self.take()[1]
            a = ("bin", op, a, self.term())
        return a

    def _starts_primary(self):
        tok = self.peek()
        return tok[0] in ("NUM", "VAR", "FUNC") or tok == ("OP", "(")

    def term(self):
        a = self.factor()
        while True:
            tok = self.peek()
            if tok[0] == "OP" and tok[1] in "*/":
                self.take()
                a = ("bin", tok[1], a, self.factor())
            elif self._starts_primary():
                a = ("bin", "*", a, self.power())
            else:
                return a

    def factor(self):
        if self.peek() == ("OP", "-"):
            self.take()
            return ("neg", self.factor())
        if self.peek() == ("OP", "+"):
            self.take()
            return self.factor()
        return self.power()

    def power(self):
        a = self.postfix()
        if self.peek() == ("OP", "^"):
            self.take()
            return ("bin", "^", a, self.factor())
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
            return ("num", Fraction(tok[1]))   # decimals are exact: 1.11 = 111/100
        if tok[0] == "VAR":
            return ("var", tok[1])
        if tok[0] == "FUNC":
            name = tok[1]
            self.take("(")
            args = [self.imp()]
            while self.peek() == ("OP", ","):
                self.take()
                args.append(self.imp())
            self.take(")")
            if len(args) != FUNCS[name]:
                raise NumError(f"{name} {FUNCS[name]} ta argument oladi")
            if name in BIG:
                if args[0][0] != "var":
                    raise NumError(f"{name} ning birinchi argumenti o'zgaruvchi bo'lsin")
                return ("big", name, args[0][1], args[1], args[2], args[3])
            return ("call", name, args)
        if tok == ("OP", "("):
            n = self.imp()
            self.take(")")
            return n
        raise NumError(f"kutilmagan belgi: '{tok[1] or 'oxiri'}'")


def parse(text: str) -> Node:
    return _Parser(text).parse()


def _as(f):
    return parse(f) if isinstance(f, str) else f


def _num(v):
    if isinstance(v, bool) or not isinstance(v, Fraction):
        raise NumError("son kutilgan edi")
    return v


def _int(v, what="butun son"):
    v = _num(v)
    if v.denominator != 1:
        raise NumError(f"{what} kutilgan edi")
    return v.numerator


def _bool(v):
    if not isinstance(v, bool):
        raise NumError("mantiqiy qiymat kutilgan edi")
    return v


def _is_prime(n: int) -> bool:
    if n < 2:
        return False
    if n < 4:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True


def _sumsq(x: int, k: int) -> bool:
    if x < 0 or k < 0 or x > 100000 or k > 4:
        raise NumError("sumsq: 0 ≤ x ≤ 100000, 0 ≤ k ≤ 4")
    if k == 0:
        return x == 0
    r = isqrt(x)
    return any(_sumsq(x - a * a, k - 1) for a in range(r + 1))


def evaluate(f, env: Dict = None) -> object:
    env = {k: (v if isinstance(v, bool) else Fraction(v)) for k, v in (env or {}).items()}

    def ev(n, e):
        k = n[0]
        if k == "num":
            return n[1]
        if k == "var":
            if n[1] not in e:
                raise NumError(f"{n[1]} ning qiymati berilmagan")
            return e[n[1]]
        if k == "neg":
            return -_num(ev(n[1], e))
        if k == "bin":
            a, b = _num(ev(n[2], e)), _num(ev(n[3], e))
            op = n[1]
            if op == "+":
                return a + b
            if op == "-":
                return a - b
            if op == "*":
                return a * b
            if op == "/":
                if b == 0:
                    raise NumError("nolga bo'lish")
                return a / b
            p = _int(b, "butun daraja ko'rsatkichi")
            if abs(p) > 4096:
                raise NumError("daraja ko'rsatkichi juda katta")
            if a == 0 and p < 0:
                raise NumError("nolga bo'lish")
            return a ** p
        if k == "fact":
            m = _int(ev(n[1], e), "natural son")
            if m < 0 or m > 1000:
                raise NumError("faktorial 0..1000 oralig'ida")
            r = 1
            for i in range(2, m + 1):
                r *= i
            return Fraction(r)
        if k == "big":
            _, name, v, lo, hi, body = n
            lo_, hi_ = _int(ev(lo, e)), _int(ev(hi, e))
            if hi_ - lo_ > 100000:
                raise NumError("yig'indi chegarasi juda katta")
            acc = Fraction(0 if name == "sum" else 1)
            for i in range(lo_, hi_ + 1):
                x = _num(ev(body, {**e, v: Fraction(i)}))
                acc = acc + x if name == "sum" else acc * x
            return acc
        if k == "call":
            name, args = n[1], [ev(a, e) for a in n[2]]
            if name == "abs":
                return abs(_num(args[0]))
            if name == "floor":
                a = _num(args[0])
                return Fraction(a.numerator // a.denominator)
            if name == "ceil":
                a = _num(args[0])
                return Fraction(-((-a.numerator) // a.denominator))
            if name == "min":
                return min(_num(args[0]), _num(args[1]))
            if name == "max":
                return max(_num(args[0]), _num(args[1]))
            if name == "gcd":
                return Fraction(_gcd(_int(args[0]), _int(args[1])))
            if name == "mod":
                m = _int(args[1])
                if m == 0:
                    raise NumError("nolga bo'lish")
                return Fraction(_int(args[0]) % abs(m))
            if name == "prime":
                a = _num(args[0])
                return a.denominator == 1 and _is_prime(a.numerator)
            if name == "square":
                a = _num(args[0])
                return a.denominator == 1 and a.numerator >= 0 and isqrt(a.numerator) ** 2 == a.numerator
            if name in ("odd", "even"):
                a = _int(args[0])
                return (a % 2 == 1) if name == "odd" else (a % 2 == 0)
            if name == "sumsq":
                return _sumsq(_int(args[0]), _int(args[1]))
        if k == "rel":
            a, b = _num(ev(n[2], e)), _num(ev(n[3], e))
            op = n[1]
            if op == "|":
                if a.denominator != 1 or b.denominator != 1:
                    raise NumError("bo'linish faqat butun sonlar uchun")
                return (b == 0) if a == 0 else (b.numerator % a.numerator == 0)
            return {"=": a == b, "≠": a != b, "<": a < b, ">": a > b, "≤": a <= b, "≥": a >= b}[op]
        if k == "not":
            return not _bool(ev(n[1], e))
        if k == "and":
            return _bool(ev(n[1], e)) and _bool(ev(n[2], e))
        if k == "or":
            return _bool(ev(n[1], e)) or _bool(ev(n[2], e))
        if k == "imp":
            return (not _bool(ev(n[1], e))) or _bool(ev(n[2], e))
        raise NumError(f"unknown node {k}")

    return ev(_as(f), env)


def free_vars(f) -> List[str]:
    out = []

    def walk(n, bound):
        k = n[0]
        if k == "var":
            if n[1] not in bound and n[1] not in out:
                out.append(n[1])
        elif k == "big":
            walk(n[3], bound), walk(n[4], bound), walk(n[5], bound | {n[2]})
        elif k in ("neg", "fact", "not"):
            walk(n[1], bound)
        elif k in ("bin", "rel"):
            walk(n[2], bound), walk(n[3], bound)
        elif k in ("and", "or", "imp"):
            walk(n[1], bound), walk(n[2], bound)
        elif k == "call":
            for a in n[2]:
                walk(a, bound)
    walk(_as(f), frozenset())
    return out


def value(f, env: Dict = None):
    """Evaluate and return an int (if integral), a Fraction, or a bool."""
    v = evaluate(f, env)
    if isinstance(v, Fraction) and v.denominator == 1:
        return v.numerator
    return v


def holds_range(claim, var: str, lo: int, hi: int, env: Dict = None) -> List[bool]:
    f = _as(claim)
    return [_bool(evaluate(f, {**(env or {}), var: n})) for n in range(lo, hi + 1)]


def first_false(claim, var: str, lo: int, hi: int, env: Dict = None):
    for n, b in zip(range(lo, hi + 1), holds_range(claim, var, lo, hi, env)):
        if not b:
            return n
    return None


def least_base(claim, var: str, lo: int, hi: int, env: Dict = None):
    """Smallest b in [lo, hi] such that the claim holds for every n in [b, hi]."""
    vals = holds_range(claim, var, lo, hi, env)
    b = None
    for n in range(hi, lo - 1, -1):
        if not vals[n - lo]:
            break
        b = n
    return b


SAMPLE = [-5, -3, -2, -1, 0, 1, 2, 3, 4, 7, 10]


def identical(a, b, variables: Sequence[str] = None) -> bool:
    """a and b agree (as numbers) at every sample point where both are defined (at least 5 points)."""
    fa, fb = _as(a), _as(b)
    vs = list(variables) if variables is not None else sorted(set(free_vars(fa)) | set(free_vars(fb)))
    pts = [{}]
    for v in vs:
        pts = [{**p, v: x} for p in pts for x in (SAMPLE if len(vs) <= 2 else SAMPLE[2:8])]
    agree = 0
    for p in pts:
        try:
            x, y = evaluate(fa, p), evaluate(fb, p)
        except NumError:
            continue
        if x != y:
            return False
        agree += 1
    return agree >= min(5, len(pts))   # closed expressions (no variables) have a single sample point


def to_json_value(v):
    if isinstance(v, bool):
        return v
    if isinstance(v, Fraction):
        if v.denominator != 1:
            return f"{v.numerator}/{v.denominator}"
        return v.numerator if abs(v.numerator) <= 2 ** 53 - 1 else str(v.numerator)   # same as numexpr.js show()
    return v
