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
        while self.peek() in ("OR", "XOR"):
            k = self.take()[0]
            node = Node("or" if k == "OR" else "xor", (node, self.b_prod()))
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
    n = _as_node(f, dialect)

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
    return {"variables": vs, "columns": [to_str(c) for c in cols], "rows": rows}


def column(f: Union[str, Node], vars_: Sequence[str], dialect: str = "logic", order: str = "textbook") -> List[bool]:
    n = _as_node(f, dialect)
    gen = assignments(vars_) if order == "textbook" else assignments_binary(vars_)
    return [evaluate(n, env) for env in gen]


def equivalent(f: Union[str, Node], g: Union[str, Node], dialect: str = "logic") -> bool:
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


def tv(b: bool) -> str:
    return "T" if b else "F"
