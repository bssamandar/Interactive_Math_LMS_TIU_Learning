"""Propositional logic / Boolean algebra engine used for mathematical validation.

The same grammar is implemented in ``lms/js/logic.js`` for the browser; the
test-suite (tests/test_logic_parity.py) checks that both engines agree.

Two input dialects are supported:

* ``logic``   - mulohazalar mantiqi:  ¬ ∧ ∨ ⊕ → ↔, constants T/F
                 ASCII aliases: ~ ! not, & and, | or, ^ xor, -> =>, <-> <=>
* ``boolean`` - Bul algebrasi:  x' (postfix complement), juxtaposition or · *
                 for product, + for sum, ⊕ for xor, constants 0/1.
                 Variables are single letters in this dialect (xy = x·y).

Operator precedence (logic dialect), highest first, as in lecture table 1.1.8:
    ¬  >  ∧  >  ∨, ⊕  >  →  >  ↔
→ and ↔ are right-associative; ∧, ∨, ⊕ are left-associative.
"""
from __future__ import annotations

import itertools
import re
from dataclasses import dataclass
from typing import Dict, Iterable, List, Optional, Sequence, Tuple, Union

__all__ = [
    "Node", "parse", "evaluate", "variables", "truth_table", "equivalent",
    "is_tautology", "is_contradiction", "is_satisfiable", "satisfying_assignments",
    "to_str", "subformulas", "bitwise", "LogicSyntaxError", "tv", "column", "same_structure",
    "dual", "flatten", "literal", "literal_count", "normal_form_problem",
    "ones_index", "prime_implicants", "essential_primes", "minimal_covers", "minimal_sop", "pattern_term", "covers",
]


class LogicSyntaxError(ValueError):
    pass


@dataclass(frozen=True)
class Node:
    op: str                      # 'var', 'const', 'not', 'and', 'or', 'xor', 'imp', 'iff', 'nand', 'nor'
    args: Tuple["Node", ...] = ()
    name: Optional[str] = None   # variable name
    value: Optional[bool] = None # constant value


# ---------------------------------------------------------------- tokenizer
_LOGIC_TOKENS = [
    ("IFF", r"↔|<->|<=>|\biff\b"),
    ("IMP", r"→|->|=>|\bimplies\b"),
    ("NAND", r"↑|\bnand\b"),
    ("NOR", r"↓|\bnor\b"),
    ("XOR", r"⊕|\^|\bxor\b"),
    ("AND", r"∧|&&|&|\band\b|·|\*"),
    ("OR", r"∨|\|\||\||\bor\b|\+"),
    ("NOT", r"¬|~|!|\bnot\b"),
    ("LP", r"\("),
    ("RP", r"\)"),
    ("CONST", r"\b(?:T|F|1|0)\b"),
    ("VAR", r"[a-zA-Z][a-zA-Z]*(?:_?\d+)?|[a-zA-Z]"),
    ("WS", r"\s+"),
]
_LOGIC_RE = re.compile("|".join(f"(?P<{n}>{p})" for n, p in _LOGIC_TOKENS))

_BOOL_TOKENS = [
    ("XOR", r"⊕"),
    ("NAND", r"\||↑"),      # Sheffer stroke x | y = (xy)'
    ("NOR", r"↓"),          # Peirce arrow  x ↓ y = (x + y)'
    ("OR", r"\+"),
    ("AND", r"·|\*|⋅"),
    ("PRIME", r"'|′|’"),
    ("NOT", r"¬|~"),
    ("LP", r"\("),
    ("RP", r"\)"),
    ("CONST", r"[01]"),
    ("VAR", r"[a-zA-Z](?:_?\d+)?"),
    ("WS", r"\s+"),
]
_BOOL_RE = re.compile("|".join(f"(?P<{n}>{p})" for n, p in _BOOL_TOKENS))


def _tokenize(text: str, dialect: str) -> List[Tuple[str, str]]:
    rx = _LOGIC_RE if dialect == "logic" else _BOOL_RE
    pos, out = 0, []
    text = text.replace(" ", " ").replace(" ", " ")
    while pos < len(text):
        m = rx.match(text, pos)
        if not m:
            raise LogicSyntaxError(f"Noma'lum belgi: {text[pos]!r} (pozitsiya {pos})")
        kind = m.lastgroup
        if kind != "WS":
            out.append((kind, m.group()))
        pos = m.end()
    out.append(("EOF", ""))
    return out


# ---------------------------------------------------------------- parser
class _Parser:
    def __init__(self, tokens, dialect):
        self.t = tokens
        self.i = 0
        self.d = dialect

    def peek(self):
        return self.t[self.i][0]

    def take(self, kind=None):
        tok = self.t[self.i]
        if kind and tok[0] != kind:
            raise LogicSyntaxError(f"'{kind}' kutilgan edi, '{tok[1] or 'oxir'}' topildi")
        self.i += 1
        return tok

    # logic dialect --------------------------------------------------
    def l_iff(self):
        left = self.l_imp()
        if self.peek() == "IFF":
            self.take()
            return Node("iff", (left, self.l_iff()))
        return left

    def l_imp(self):
        left = self.l_or()
        if self.peek() == "IMP":
            self.take()
            return Node("imp", (left, self.l_imp()))
        return left

    def l_or(self):
        node = self.l_and()
        while self.peek() in ("OR", "XOR", "NOR"):
            k = self.take()[0]
            node = Node({"OR": "or", "XOR": "xor", "NOR": "nor"}[k], (node, self.l_and()))
        return node

    def l_and(self):
        node = self.l_not()
        while self.peek() in ("AND", "NAND"):
            k = self.take()[0]
            node = Node("and" if k == "AND" else "nand", (node, self.l_not()))
        return node

    def l_not(self):
        if self.peek() == "NOT":
            self.take()
            return Node("not", (self.l_not(),))
        return self.l_atom()

    def l_atom(self):
        k, v = self.t[self.i]
        if k == "LP":
            self.take()
            n = self.l_iff()
            self.take("RP")
            return n
        if k == "CONST":
            self.take()
            return Node("const", value=v in ("T", "1"))
        if k == "VAR":
            self.take()
            return Node("var", name=v)
        raise LogicSyntaxError(f"Kutilmagan belgi: '{v or 'ifoda oxiri'}'")

    # boolean dialect ------------------------------------------------
    def b_sum(self):
        node = self.b_prod()
        while self.peek() in ("OR", "XOR", "NAND", "NOR"):
            k = self.take()[0]
            node = Node({"OR": "or", "XOR": "xor", "NAND": "nand", "NOR": "nor"}[k], (node, self.b_prod()))
        return node

    def b_prod(self):
        node = self.b_post()
        while True:
            if self.peek() == "AND":
                self.take()
                node = Node("and", (node, self.b_post()))
            elif self.peek() in ("VAR", "CONST", "LP", "NOT"):
                node = Node("and", (node, self.b_post()))  # juxtaposition
            else:
                return node

    def b_post(self):
        if self.peek() == "NOT":
            self.take()
            node = Node("not", (self.b_post(),))
        else:
            node = self.b_atom()
        while self.peek() == "PRIME":
            self.take()
            node = Node("not", (node,))
        return node

    def b_atom(self):
        k, v = self.t[self.i]
        if k == "LP":
            self.take()
            n = self.b_sum()
            self.take("RP")
            return n
        if k == "CONST":
            self.take()
            return Node("const", value=v == "1")
        if k == "VAR":
            self.take()
            return Node("var", name=v)
        raise LogicSyntaxError(f"Kutilmagan belgi: '{v or 'ifoda oxiri'}'")


def parse(text: str, dialect: str = "logic") -> Node:
    if dialect == "predicate":                      # module 6: delegated to predlogic
        from . import predlogic
        return predlogic.parse(text)
    if dialect not in ("logic", "boolean"):
        raise ValueError("dialect must be 'logic' or 'boolean'")
    p = _Parser(_tokenize(text, dialect), dialect)
    node = p.l_iff() if dialect == "logic" else p.b_sum()
    if p.peek() != "EOF":
        raise LogicSyntaxError(f"Ortiqcha belgi: '{p.t[p.i][1]}'")
    return node


# ---------------------------------------------------------------- semantics
def _as_node(f: Union[str, Node], dialect: str = "logic") -> Node:
    return f if isinstance(f, Node) else parse(f, dialect)


def evaluate(f: Union[str, Node], env: Dict[str, bool], dialect: str = "logic") -> bool:
    n = _as_node(f, dialect)
    op = n.op
    if op == "var":
        if n.name not in env:
            raise KeyError(f"'{n.name}' o'zgaruvchiga qiymat berilmagan")
        return bool(env[n.name])
    if op == "const":
        return bool(n.value)
    a = [evaluate(x, env) for x in n.args]
    if op == "not":
        return not a[0]
    if op == "and":
        return a[0] and a[1]
    if op == "or":
        return a[0] or a[1]
    if op == "xor":
        return a[0] != a[1]
    if op == "imp":
        return (not a[0]) or a[1]
    if op == "iff":
        return a[0] == a[1]
    if op == "nand":
        return not (a[0] and a[1])
    if op == "nor":
        return not (a[0] or a[1])
    raise ValueError(op)


def variables(f: Union[str, Node], dialect: str = "logic") -> List[str]:
    n = _as_node(f, dialect)
    seen: List[str] = []

    def walk(x: Node):
        if x.op == "var" and x.name not in seen:
            seen.append(x.name)
        for c in x.args:
            walk(c)

    walk(n)
    return sorted(seen, key=_var_key)


def _var_key(v: str):
    m = re.match(r"([a-zA-Z]+)_?(\d*)", v)
    return (m.group(1), int(m.group(2) or 0)) if m else (v, 0)


def assignments(vars_: Sequence[str]) -> Iterable[Dict[str, bool]]:
    """Rows in textbook order: TT..T first, FF..F last (as in tables 1.1.2-1.1.7)."""
    for combo in itertools.product([True, False], repeat=len(vars_)):
        yield dict(zip(vars_, combo))


def assignments_binary(vars_: Sequence[str]) -> Iterable[Dict[str, bool]]:
    """Rows in Boolean-algebra order: 00..0 first, 11..1 last."""
    for combo in itertools.product([False, True], repeat=len(vars_)):
        yield dict(zip(vars_, combo))


OP_SYMBOL = {"not": "¬", "and": "∧", "or": "∨", "xor": "⊕", "imp": "→", "iff": "↔", "nand": "↑", "nor": "↓"}
_PREC = {"iff": 1, "imp": 2, "or": 3, "xor": 3, "nor": 3, "and": 4, "nand": 4, "not": 5, "var": 6, "const": 6}


def to_str(f: Union[str, Node], full_parens: bool = False, dialect: str = "logic") -> str:
    """Canonical text. full_parens=True writes every binary sub-formula in parentheses
    (used for the 'qavslar bilan yozing' exercises)."""
    if dialect == "predicate":
        from . import predlogic
        return predlogic.to_str(f)
    n = _as_node(f, dialect)
    if dialect == "boolean":
        return _bool_str(n, full_parens)

    def s(x: Node, top=False) -> str:
        if x.op == "var":
            return x.name
        if x.op == "const":
            return "T" if x.value else "F"
        if x.op == "not":
            inner = s(x.args[0])
            if full_parens and x.args[0].op not in ("var", "const"):
                return "¬" + inner
            return "¬" + (inner if _PREC[x.args[0].op] >= _PREC["not"] else f"({inner})")
        l, r = x.args
        sym = OP_SYMBOL[x.op]
        if full_parens:
            body = f"{s(l)} {sym} {s(r)}"
            return body if top else f"({body})"
        ls, rs = s(l), s(r)
        p = _PREC[x.op]
        right_assoc = x.op in ("imp", "iff")
        clarify = x.op in ("or", "xor", "nor")  # ∧ inside ∨: brackets for readability (lecture §1.1.5)
        if _PREC[l.op] < p or (right_assoc and _PREC[l.op] == p) or (_PREC[l.op] == p and l.op != x.op) \
                or (clarify and l.op in ("and", "nand")):
            ls = f"({ls})"
        if _PREC[r.op] < p or (not right_assoc and _PREC[r.op] == p) or (_PREC[r.op] == p and r.op != x.op) \
                or (clarify and r.op in ("and", "nand")):
            rs = f"({rs})"
        return f"{ls} {sym} {rs}"

    return s(n, top=True)


_BPREC = {"or": 1, "xor": 1, "nand": 1, "nor": 1, "and": 2, "not": 3, "var": 4, "const": 4}
_BSYM = {"or": " + ", "xor": " ⊕ ", "nand": " | ", "nor": " ↓ "}


def _bool_str(n: Node, full_parens: bool = False) -> str:
    """Boolean-algebra notation that the boolean dialect parses back to the same tree:
    complement x' (or (…)'), product by juxtaposition (· next to constants), sum +."""
    def s(x: Node, top=False) -> str:
        if x.op == "var":
            return x.name
        if x.op == "const":
            return "1" if x.value else "0"
        if x.op == "not":
            c = x.args[0]
            inner = s(c)
            return inner + "'" if c.op in ("var", "const", "not") else f"({inner})'"
        if x.op not in _BPREC or x.op in ("imp", "iff"):
            raise ValueError(f"operator {x.op} has no Boolean-algebra notation")
        l, r = x.args
        ls, rs = s(l), s(r)
        p = _BPREC[x.op]
        binary = lambda c: c.op not in ("var", "const", "not")
        if full_parens or x.op in ("nand", "nor"):
            ls = f"({ls})" if binary(l) else ls
            rs = f"({rs})" if binary(r) else rs
        else:
            if _BPREC[l.op] < p or (_BPREC[l.op] == p and l.op != x.op):
                ls = f"({ls})"
            if _BPREC[r.op] <= p and binary(r):
                rs = f"({rs})"
        if x.op == "and":
            sep = "·" if "const" in (l.op, r.op) else ""
            return f"{ls}{sep}{rs}"
        return f"{ls}{_BSYM[x.op]}{rs}"
    return s(n, top=True)


def subformulas(f: Union[str, Node], dialect: str = "logic") -> List[Node]:
    """Post-order list of distinct non-variable sub-formulas (columns of a truth table)."""
    n = _as_node(f, dialect)
    out: List[Node] = []

    def walk(x: Node):
        for c in x.args:
            walk(c)
        if x.op not in ("var", "const") and x not in out:
            out.append(x)

    walk(n)
    return out


def truth_table(f: Union[str, Node], vars_: Optional[Sequence[str]] = None, dialect: str = "logic",
                order: str = "textbook") -> Dict:
    n = _as_node(f, dialect)
    vs = list(vars_) if vars_ else variables(n)
    gen = assignments(vs) if order == "textbook" else assignments_binary(vs)
    cols = subformulas(n)
    rows = []
    for env in gen:
        rows.append({
            "env": env,
            "columns": [evaluate(c, env) for c in cols],
            "value": evaluate(n, env),
        })
    return {"variables": vs, "columns": [to_str(c, dialect=dialect) for c in cols], "rows": rows}


def column(f: Union[str, Node], vars_: Sequence[str], dialect: str = "logic", order: str = "textbook") -> List[bool]:
    n = _as_node(f, dialect)
    gen = assignments(vars_) if order == "textbook" else assignments_binary(vars_)
    return [evaluate(n, env) for env in gen]


def equivalent(f: Union[str, Node], g: Union[str, Node], dialect: str = "logic") -> bool:
    if dialect == "predicate":
        from . import predlogic
        return predlogic.equivalent(f, g)
    a, b = _as_node(f, dialect), _as_node(g, dialect)
    vs = sorted(set(variables(a)) | set(variables(b)), key=_var_key)
    return all(evaluate(a, e) == evaluate(b, e) for e in assignments(vs))


def is_tautology(f, dialect="logic") -> bool:
    n = _as_node(f, dialect)
    return all(evaluate(n, e) for e in assignments(variables(n)))


def is_contradiction(f, dialect="logic") -> bool:
    n = _as_node(f, dialect)
    return not any(evaluate(n, e) for e in assignments(variables(n)))


def satisfying_assignments(formulas: Sequence[Union[str, Node]], dialect="logic",
                           vars_: Optional[Sequence[str]] = None) -> List[Dict[str, bool]]:
    nodes = [_as_node(f, dialect) for f in formulas]
    vs = list(vars_) if vars_ else sorted({v for n in nodes for v in variables(n)}, key=_var_key)
    return [e for e in assignments(vs) if all(evaluate(n, e) for n in nodes)]


def is_satisfiable(formulas, dialect="logic") -> bool:
    if isinstance(formulas, (str, Node)):
        formulas = [formulas]
    return bool(satisfying_assignments(formulas, dialect))


def same_structure(f, g, dialect="logic") -> bool:
    """Syntactic identity of parse trees (used for precedence/bracketing answers)."""
    return _as_node(f, dialect) == _as_node(g, dialect)


# ---------------------------------------------------------------- bit strings
def bitwise(x: str, y: str, op: str) -> str:
    """Bitwise OR/AND/XOR on bit strings; spaces are kept as group separators."""
    xs, ys = x.replace(" ", ""), y.replace(" ", "")
    if len(xs) != len(ys) or set(xs + ys) - {"0", "1"}:
        raise ValueError("bit strings must be equal length and contain only 0/1")
    f = {"OR": lambda a, b: a | b, "AND": lambda a, b: a & b, "XOR": lambda a, b: a ^ b}[op.upper()]
    raw = "".join(str(f(int(a), int(b))) for a, b in zip(xs, ys))
    # re-insert grouping of x
    out, k = [], 0
    for ch in x:
        if ch == " ":
            out.append(" ")
        else:
            out.append(raw[k]); k += 1
    return "".join(out)


# ---------------------------------------------------------------- Boolean-algebra helpers (module 3)
_DUAL_OP = {"and": "or", "or": "and", "nand": "nor", "nor": "nand"}


def dual(f: Union[str, Node], dialect: str = "boolean") -> Node:
    """Dual of a Boolean expression: + <-> ·, 0 <-> 1 (and | <-> ↓); variables and
    complements stay (lecture 3.1.4). ⊕, →, ↔ have no dual in this course."""
    n = _as_node(f, dialect)

    def d(x: Node) -> Node:
        if x.op == "var":
            return x
        if x.op == "const":
            return Node("const", value=not x.value)
        if x.op == "not":
            return Node("not", (d(x.args[0]),))
        if x.op not in _DUAL_OP:
            raise ValueError(f"dual is not defined for operator {x.op}")
        return Node(_DUAL_OP[x.op], tuple(d(c) for c in x.args))

    return d(n)


def flatten(n: Node, op: str) -> List[Node]:
    """Operands of a chain of the same associative operator (x+y+z -> [x, y, z])."""
    if n.op == op:
        return [c for a in n.args for c in flatten(a, op)]
    return [n]


def literal(n: Node) -> Optional[Tuple[str, bool]]:
    """(name, positive) for a variable or the complement of a variable, else None."""
    if n.op == "var":
        return (n.name, True)
    if n.op == "not" and n.args[0].op == "var":
        return (n.args[0].name, False)
    return None


def literal_count(f: Union[str, Node], dialect: str = "logic") -> int:
    n = _as_node(f, dialect)
    return (1 if n.op == "var" else 0) + sum(literal_count(c) for c in n.args)


def normal_form_problem(f: Union[str, Node], vars_: Sequence[str], form: str, dialect: str = "boolean") -> Optional[str]:
    """None if f has the requested syntactic form over vars_, else a short Uzbek reason.
    form: minterm | maxterm | minterm_sum (DNSh) | maxterm_product (KNSh)."""
    n = _as_node(f, dialect)
    want = sorted(vars_, key=_var_key)

    def full(term: Node, op: str) -> bool:
        lits = [literal(x) for x in flatten(term, op)]
        return all(lits) and sorted((l[0] for l in lits), key=_var_key) == want

    if form == "minterm":
        return None if full(n, "and") else "javob minterm emas: har bir o'zgaruvchi aynan bir marta (o'zi yoki komplementi) qatnashgan ko'paytma bo'lishi kerak"
    if form == "maxterm":
        return None if full(n, "or") else "javob maksterm emas: har bir o'zgaruvchi aynan bir marta (o'zi yoki komplementi) qatnashgan yig'indi bo'lishi kerak"
    if form in ("minterm_sum", "maxterm_product"):
        outer, inner, name = ("or", "and", "mintermlar yig'indisi (DNSh)") if form == "minterm_sum" else ("and", "or", "makstermlar ko'paytmasi (KNSh)")
        terms = flatten(n, outer)
        if not all(full(t, inner) for t in terms):
            return f"javob {name} ko'rinishida emas: har bir hadda barcha o'zgaruvchilar bittadan qatnashishi kerak"
        keys = [tuple(sorted((literal(x) for x in flatten(t, inner)), key=lambda l: _var_key(l[0]))) for t in terms]
        if len(set(keys)) != len(keys):
            return "bir xil had ikki marta yozilgan (idempotentlik: x + x = x)"
        return None
    if form == "sop":
        if n.op == "const":
            return None
        for t in flatten(n, "or"):
            lits = [literal(x) for x in flatten(t, "and")]
            if not all(lits):
                return "javob ko'paytmalar yig'indisi emas: har bir had literallar ko'paytmasi bo'lishi kerak (qavslarsiz)"
            if len({l[0] for l in lits}) != len(lits):
                return "bir hadda bitta o'zgaruvchi ikki marta qatnashgan"
        return None
    raise ValueError(f"unknown form {form}")


# ------------------------------------------------------------------ minimisation (Karnaugh / Quine–McCluskey)
def ones_index(f: Union[str, Node], vars_: Sequence[str], dialect: str = "boolean") -> List[int]:
    """Row numbers (binary, first variable = most significant bit) where f = 1."""
    n = _as_node(f, dialect)
    out = []
    for i in range(2 ** len(vars_)):
        env = {v: bool((i >> (len(vars_) - 1 - k)) & 1) for k, v in enumerate(vars_)}
        if evaluate(n, env, dialect):
            out.append(i)
    return out


def _combine(a: str, b: str) -> Optional[str]:
    diff = [i for i, (p, q) in enumerate(zip(a, b)) if p != q]
    if len(diff) == 1 and "-" not in (a[diff[0]], b[diff[0]]):
        i = diff[0]
        return a[:i] + "-" + a[i + 1:]
    return None


def prime_implicants(ones: Sequence[int], n: int, dont_care: Sequence[int] = ()) -> List[str]:
    """Quine–McCluskey, step 1: patterns over {0,1,-} (first variable first), sorted."""
    cur = {format(i, f"0{n}b") for i in set(ones) | set(dont_care)}
    primes = set()
    while cur:
        nxt, used = set(), set()
        lst = sorted(cur)
        for i, a in enumerate(lst):
            for b in lst[i + 1:]:
                c = _combine(a, b)
                if c:
                    nxt.add(c); used.add(a); used.add(b)
        primes |= cur - used
        cur = nxt
    # a prime made only of don't-cares is useless
    return sorted(p for p in primes if any(covers(p, m, n) for m in ones))


def covers(pattern: str, m: int, n: int) -> bool:
    bits = format(m, f"0{n}b")
    return all(p == "-" or p == b for p, b in zip(pattern, bits))


def pattern_literals(pattern: str) -> int:
    return sum(1 for p in pattern if p != "-")


def pattern_term(pattern: str, vars_: Sequence[str]) -> str:
    """Boolean-dialect product for a pattern: '1-0' over x,y,z -> "xz'"; all dashes -> "1"."""
    t = "".join(v + ("" if p == "1" else "'") for v, p in zip(vars_, pattern) if p != "-")
    return t or "1"


def essential_primes(primes: Sequence[str], ones: Sequence[int], n: int) -> List[str]:
    ess = []
    for m in ones:
        cov = [p for p in primes if covers(p, m, n)]
        if len(cov) == 1 and cov[0] not in ess:
            ess.append(cov[0])
    return sorted(ess)


def minimal_covers(ones: Sequence[int], n: int, dont_care: Sequence[int] = ()) -> List[List[str]]:
    """All minimum sum-of-products covers: fewest literals, then fewest terms (exact, by search)."""
    if not ones:
        return [[]]
    primes = prime_implicants(ones, n, dont_care)
    ess = essential_primes(primes, ones, n)
    rest_m = [m for m in ones if not any(covers(p, m, n) for p in ess)]
    rest_p = [p for p in primes if p not in ess]
    best, sols = None, []
    for k in range(0, len(rest_p) + 1):
        for combo in itertools.combinations(rest_p, k):
            if all(any(covers(p, m, n) for p in combo) for m in rest_m):
                cov = sorted(ess + list(combo))
                cost = (sum(pattern_literals(p) for p in cov), len(cov))
                if best is None or cost < best:
                    best, sols = cost, [cov]
                elif cost == best:
                    sols.append(cov)
    return sols


def minimal_sop(f: Union[str, Node], vars_: Sequence[str], dialect: str = "boolean", dont_care: Sequence[int] = ()) -> Dict:
    n = len(vars_)
    ones = [m for m in ones_index(f, vars_, dialect) if m not in set(dont_care)]
    primes = prime_implicants(ones, n, dont_care)
    covs = minimal_covers(ones, n, dont_care)
    return {"ones": ones, "primes": primes, "essential": essential_primes(primes, ones, n),
            "covers": covs, "min_literals": sum(pattern_literals(p) for p in covs[0]),
            "min_terms": len(covs[0]),
            "expressions": [" + ".join(pattern_term(p, vars_) for p in c) or "0" for c in covs]}


def tv(b: bool) -> str:
    return "T" if b else "F"
