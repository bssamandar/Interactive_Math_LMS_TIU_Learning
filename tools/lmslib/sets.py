"""Finite-set engine for module 8 (sets and set operations).

Mirrors lms/js/sets.js (parity-tested in tests/test_sets_parity.py).

Values
  int, atom (str), tuple (ordered n-tuple), frozenset (set).  Sets may contain sets.
Syntax
  literals     {1, 2, 3}   {a, b}   {}  ∅   {∅, {∅}}   {1..10}   (1, x)
  builder      {x ∈ S | claim}      claim in the numexpr grammar (tools/lmslib/numexpr.py)
  names        A, B, C, U, A1 …  (upper-case letter + digits) are looked up in env;
               inside a literal an unknown upper-case name is an atom
  operators    complement  A'  Ā  ~A  ¬A  comp(A)        (needs U in env)
               ×  *                    Cartesian product   (binds tightest)
               ∩  &  cap                intersection
               ∪  cup   −  -  \\   ⊕  ^  xor             union, difference, symmetric difference
               (∪ − ⊕ share one level and associate to the left; use brackets when mixing)
  functions    P(S) / 𝒫(S)  power set,   |S|  cardinality (a number)
  relations    =  ≠  ⊆  ⊂  ⊇  ⊃  ∈  ∉    (top level; numbers may be compared: |A| = 8)
Errors raise SetError (a ValueError).
"""
from __future__ import annotations

import itertools
import re
from fractions import Fraction
from typing import Dict, List, Sequence

from . import numexpr as NX


class SetError(ValueError):
    pass


MAX_SIZE = 4096

TOKEN = re.compile(r"\s*(?:(\d+)|([A-Z][0-9]*)(?![A-Za-z])|([a-z][A-Za-z0-9_]*|[A-Z][A-Za-z]+)|(\.\.|…|[{}()\[\],|'∪∩−\-\\⊕^×*&~¬∅=≠⊆⊂⊇⊃∈∉Ā𝒫:])|(<=|>=|<|>|≤|≥))")
WORD_OPS = {"cup": "∪", "cap": "∩", "xor": "⊕", "in": "∈", "notin": "∉", "subseteq": "⊆", "subset": "⊂"}
SYM = {"-": "−", "\\": "−", "^": "⊕", "*": "×", "&": "∩", "¬": "~", ":": "|", "…": "..", "<=": "≤", ">=": "≥"}


def tokenize(src: str, spans: list = None) -> List[str]:
    """Tokens (kind, value). Characters outside the set grammar become ('raw', ch): they are
    allowed only inside the condition of a set builder, which is handed to numexpr as text."""
    src = src.replace("\u0304", "'")            # A + combining macron -> A'
    out, pos = [], 0
    while pos < len(src):
        m = TOKEN.match(src, pos)
        if not m or m.end() == pos:
            while pos < len(src) and src[pos].isspace():
                pos += 1
            if pos >= len(src):
                break
            out.append(("raw", src[pos]))
            if spans is not None:
                spans.append((pos, pos + 1))
            pos += 1
            continue
        if spans is not None:
            spans.append((m.end() - len(m.group(0).lstrip()), m.end()))
        pos = m.end()
        num, name, word, sym, cmp_ = m.groups()
        if num is not None:
            out.append(("num", int(num)))
        elif name is not None:
            out.append(("name", name))
        elif word is not None:
            if word in WORD_OPS:
                out.append(("op", WORD_OPS[word]))
            elif word == "comp":
                out.append(("fn", word))
            else:
                out.append(("atom", word))
        elif sym is not None:
            if sym == "Ā":
                out += [("name", "A"), ("op", "'")]
            elif sym == "𝒫":
                out.append(("fn", "P"))
            else:
                out.append(("op", SYM.get(sym, sym)))
        else:
            out.append(("op", SYM.get(cmp_, cmp_)))
    return out


# ---------------------------------------------------------------- parser -> AST (lists)
class _P:
    def __init__(self, src: str):
        self.src = src.replace("\u0304", "'")
        self.spans = []
        self.t = tokenize(self.src, self.spans)
        self.i = 0

    def peek(self, k=0):
        return self.t[self.i + k] if self.i + k < len(self.t) else (None, None)

    def eat(self, v=None):
        tok = self.peek()
        if tok[0] is None:
            raise SetError("ifoda chala tugadi")
        if v is not None and tok[1] != v:
            raise SetError(f"{v!r} kutilgan edi, {tok[1]!r} keldi")
        self.i += 1
        return tok

    def at(self, *vals):
        k, v = self.peek()
        return k == "op" and v in vals

    def parse(self):
        node = self.relation()
        if self.i != len(self.t):
            raise SetError(f"ortiqcha belgi: {self.peek()[1]!r}")
        return node

    def relation(self):
        a = self.level1()
        if self.at("=", "≠", "⊆", "⊂", "⊇", "⊃", "∈", "∉", "<", ">", "≤", "≥"):
            op = self.eat()[1]
            b = self.level1()
            return ["rel", op, a, b]
        return a

    def level1(self):
        a = self.level2()
        while self.at("∪", "−", "⊕"):
            op = self.eat()[1]
            a = [{"∪": "union", "−": "diff", "⊕": "xor"}[op], a, self.level2()]
        return a

    def level2(self):
        a = self.level3()
        while self.at("∩"):
            self.eat()
            a = ["inter", a, self.level3()]
        return a

    def level3(self):
        a = self.unary()
        while self.at("×"):
            self.eat()
            a = ["prod", a, self.unary()]
        return a

    def unary(self):
        if self.at("~"):
            self.eat()
            return ["comp", self.unary()]
        a = self.primary()
        while self.at("'"):
            self.eat()
            a = ["comp", a]
        return a

    def primary(self, in_literal=False):
        k, v = self.peek()
        if k == "op" and v == "−" and self.peek(1)[0] == "num":     # negative number
            self.eat()
            return ["num", -self.eat()[1]]
        if k == "num":
            self.eat()
            return ["num", v]
        if k == "atom":
            self.eat()
            return ["atom", v]
        if k == "name" and v == "P" and self.peek(1) == ("op", "("):
            self.eat()
            self.eat("(")
            a = self.level1()
            self.eat(")")
            return ["power", a]
        if k == "name":
            self.eat()
            return ["name", v, in_literal]
        if k == "fn":
            self.eat()
            self.eat("(")
            a = self.level1()
            self.eat(")")
            return ["power" if v == "P" else "comp", a]
        if k == "op" and v == "∅":
            self.eat()
            return ["set", []]
        if k == "op" and v == "|":
            self.eat()
            a = self.level1()
            self.eat("|")
            return ["card", a]
        if k == "op" and v == "(":
            self.eat()
            a = self.level1()
            if self.at(","):
                items = [a]
                while self.at(","):
                    self.eat()
                    items.append(self.element())
                self.eat(")")
                return ["tuple", items]
            self.eat(")")
            return a
        if k == "op" and v == "{":
            return self.literal()
        raise SetError(f"kutilmagan belgi: {v}" if v is not None else "ifoda chala tugadi")

    def element(self):
        # an element inside {…} or (…): a number, atom, tuple, set, or a set expression
        return self.level1_lit()

    def level1_lit(self):
        save = self.i
        node = self.primary(in_literal=True)
        if self.at("∪", "−", "⊕", "∩", "×", "'"):
            self.i = save
            return self.level1()
        return node

    def literal(self):
        self.eat("{")
        if self.at("}"):
            self.eat()
            return ["set", []]
        # set builder {x ∈ S | claim}
        if self.peek()[0] == "atom" and self.peek(1) == ("op", "∈"):
            j = self.i
            var = self.eat()[1]
            self.eat("∈")
            dom = self.level1()
            if self.at("|"):
                self.eat()
                depth, start = 0, self.i
                while True:
                    k, v = self.peek()
                    if k is None:
                        raise SetError("'}' yetishmaydi")
                    if k == "op" and v == "{":
                        depth += 1
                    if k == "op" and v == "}":
                        if depth == 0:
                            break
                        depth -= 1
                    self.i += 1
                if start == self.i:
                    raise SetError("to'plam quruvchida shart yo'q")
                claim = self.src[self.spans[start][0]:self.spans[self.i - 1][1]]
                self.eat("}")
                return ["builder", var, dom, claim]
            self.i = j
        first = self.element()
        if self.at(".."):
            self.eat()
            last = self.element()
            self.eat("}")
            if first[0] != "num" or last[0] != "num":
                raise SetError("{a..b} faqat butun sonlar uchun")
            return ["range", first[1], last[1]]
        items = [first]
        while self.at(","):
            self.eat()
            if self.at(".."):            # {1, 2, .., 10}
                self.eat()
                self.eat(",")
                last = self.element()
                if not all(x[0] == "num" for x in items) or last[0] != "num":
                    raise SetError("ko'p nuqta faqat butun sonlar uchun")
                items = ["range", items[0][1], last[1]]
                self.eat("}")
                return items
            items.append(self.element())
        self.eat("}")
        return ["set", items]


def parse(src: str):
    if not isinstance(src, str) or not src.strip():
        raise SetError("bo'sh ifoda")
    return _P(src).parse()


# ---------------------------------------------------------------- values
def _key(v):
    """Total order used for canonical display: numbers, atoms, tuples, sets."""
    if isinstance(v, bool):
        raise SetError("mantiqiy qiymat element bo'la olmaydi")
    if isinstance(v, int):
        return (0, v)
    if isinstance(v, str):
        return (1, v)
    if isinstance(v, tuple):
        return (2, len(v), tuple(_key(x) for x in v))
    if isinstance(v, frozenset):
        return (3, len(v), tuple(sorted(_key(x) for x in v)))
    raise SetError(f"noma'lum qiymat {v!r}")


def show(v) -> str:
    if isinstance(v, bool):
        return "T" if v else "F"
    if isinstance(v, int):
        return str(v)
    if isinstance(v, str):
        return v
    if isinstance(v, tuple):
        return "(" + ", ".join(show(x) for x in v) + ")"
    if isinstance(v, frozenset):
        if not v:
            return "∅"
        return "{" + ", ".join(show(x) for x in sorted(v, key=_key)) + "}"
    raise SetError(f"noma'lum qiymat {v!r}")


def _as_set(v, what="amal"):
    if not isinstance(v, frozenset):
        raise SetError(f"{what}: to'plam kerak, {show(v)} keldi")
    return v


def _check_size(s):
    if len(s) > MAX_SIZE:
        raise SetError(f"to'plam juda katta (>{MAX_SIZE})")
    return s


def evaluate(node, env: Dict = None):
    env = env or {}
    if isinstance(node, str):
        node = parse(node)
    op = node[0]
    if op == "num":
        return node[1]
    if op == "atom":
        return node[1]
    if op == "name":
        if node[1] in env:
            return env[node[1]]
        if node[2]:                     # inside a literal: just a symbol
            return node[1]
        raise SetError(f"{node[1]} to'plami berilmagan")
    if op == "set":
        return frozenset(evaluate(x, env) for x in node[1])
    if op == "range":
        a, b = node[1], node[2]
        if b - a > MAX_SIZE:
            raise SetError("oraliq juda katta")
        return frozenset(range(a, b + 1))
    if op == "tuple":
        return tuple(evaluate(x, env) for x in node[1])
    if op == "builder":
        dom = _as_set(evaluate(node[2], env), "to'plam quruvchi")
        out = []
        for x in dom:
            if not isinstance(x, int):
                raise SetError("to'plam quruvchida soha butun sonlardan iborat bo'lsin")
            try:
                ok = NX.evaluate(node[3], {node[1]: x})
            except NX.NumError as e:
                raise SetError(str(e))
            if not isinstance(ok, bool):
                raise SetError("shart rost/yolg'on qiymat bermadi")
            if ok:
                out.append(x)
        return frozenset(out)
    if op == "card":
        return len(_as_set(evaluate(node[1], env), "|…|"))
    if op == "comp":
        if "U" not in env:
            raise SetError("to'ldiruvchi uchun universal to'plam U kerak")
        return _as_set(env["U"], "U") - _as_set(evaluate(node[1], env), "to'ldiruvchi")
    if op == "power":
        s = sorted(_as_set(evaluate(node[1], env), "P(…)"), key=_key)
        if len(s) > 12:
            raise SetError("P(S): |S| ≤ 12")
        return frozenset(frozenset(c) for r in range(len(s) + 1) for c in itertools.combinations(s, r))
    if op in ("union", "inter", "diff", "xor"):
        a = _as_set(evaluate(node[1], env), op)
        b = _as_set(evaluate(node[2], env), op)
        return _check_size({"union": a | b, "inter": a & b, "diff": a - b, "xor": a ^ b}[op])
    if op == "prod":
        a = evaluate(node[1], env)
        b = _as_set(evaluate(node[2], env), "×")
        a = _as_set(a, "×")
        # A × B × C gives triples, not nested pairs
        flat = node[1][0] == "prod"
        if len(a) * len(b) > MAX_SIZE:
            raise SetError("Dekart ko'paytma juda katta")
        return frozenset((x + (y,)) if flat else (x, y) for x in a for y in b)
    if op == "rel":
        r, a, b = node[1], evaluate(node[2], env), evaluate(node[3], env)
        if r == "=":
            return a == b
        if r == "≠":
            return a != b
        if r in ("<", ">", "≤", "≥"):
            if not (isinstance(a, int) and isinstance(b, int)):
                raise SetError(f"{r} faqat sonlar uchun")
            return {"<": a < b, ">": a > b, "≤": a <= b, "≥": a >= b}[r]
        if r in ("∈", "∉"):
            s = _as_set(b, r)
            return (a in s) == (r == "∈")
        a, b = _as_set(a, r), _as_set(b, r)
        return {"⊆": a <= b, "⊂": a < b, "⊇": a >= b, "⊃": a > b}[r]
    raise SetError(f"noma'lum tugun {op}")


def value(src: str, env: Dict = None):
    return evaluate(parse(src), env_of(env))


def env_of(env: Dict = None) -> Dict:
    """Authoring env: {"U": "{1..10}", "A": "{1, 2}"} -> values (strings are parsed)."""
    out = {}
    for k, v in (env or {}).items():
        out[k] = evaluate(parse(v), out) if isinstance(v, str) else v
    return out


def same(a: str, b: str, env: Dict = None) -> bool:
    e = env_of(env)
    return value(a, e) == value(b, e)


# ---------------------------------------------------------------- symbolic (membership tables)
def set_vars(node) -> List[str]:
    if isinstance(node, str):
        node = parse(node)
    acc = set()

    def walk(n):
        if n[0] == "name" and not n[2]:
            acc.add(n[1])
        for x in n[1:]:
            if isinstance(x, list):
                if x and isinstance(x[0], str):
                    walk(x)
                else:
                    for y in x:
                        if isinstance(y, list):
                            walk(y)
    walk(node)
    acc.discard("U")
    return sorted(acc)


def member(node, bits: Dict[str, bool]) -> bool:
    """Is a generic element x in the set expression, given x's membership in each named set?"""
    op = node[0]
    if op == "name":
        if node[1] == "U":
            return True
        return bits[node[1]]
    if op == "set" and not node[1]:
        return False
    if op == "comp":
        return not member(node[1], bits)
    if op == "union":
        return member(node[1], bits) or member(node[2], bits)
    if op == "inter":
        return member(node[1], bits) and member(node[2], bits)
    if op == "diff":
        return member(node[1], bits) and not member(node[2], bits)
    if op == "xor":
        return member(node[1], bits) != member(node[2], bits)
    raise SetError("a'zolik jadvali faqat ∪, ∩, −, ⊕, to'ldiruvchi, ∅ va U uchun")


def membership_table(src, variables: Sequence[str] = None):
    node = parse(src) if isinstance(src, str) else node_or(src)
    vs = list(variables) if variables else set_vars(node)
    rows = []
    for bits in itertools.product([True, False], repeat=len(vs)):
        b = dict(zip(vs, bits))
        rows.append((bits, member(node, b)))
    return vs, rows


def node_or(x):
    return x


def regions(src, variables: Sequence[str]) -> List[str]:
    """Venn regions (as '101' membership strings over `variables`) that the expression covers."""
    _, rows = membership_table(src, variables)
    return ["".join("1" if x else "0" for x in bits) for bits, v in rows if v]


def identical(a: str, b: str) -> bool:
    """Set identity (for all sets and universes) via membership tables."""
    vs = sorted(set(set_vars(a)) | set(set_vars(b)))
    return membership_table(a, vs)[1] == membership_table(b, vs)[1] if vs else value(a, {}) == value(b, {})


def bits_of(s, universe_order: Sequence) -> str:
    return "".join("1" if x in s else "0" for x in universe_order)


def to_json_value(v):
    if isinstance(v, (bool, int)):
        return v
    return show(v)
