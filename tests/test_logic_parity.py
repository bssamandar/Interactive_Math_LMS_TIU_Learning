"""The browser engine (lms/js/logic.js) must agree with the build-time validator
(tools/lmslib/logic.py) on every formula the content uses, otherwise a student could
be marked wrong for an answer the validator accepted."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import logic as L  # noqa: E402

HANDWRITTEN = [
    ("¬p", "logic"), ("p ∧ q ∨ r", "logic"), ("p ∨ q ∧ r", "logic"), ("p → q → r", "logic"), ("p ↔ q ↔ r", "logic"),
    ("¬(p ⊕ q) ↔ (p ↔ q)", "logic"), ("(p ∨ ¬q) → (p ∧ q)", "logic"), ("p -> q <-> ~q -> ~p", "logic"),
    ("p & q | !r", "logic"), ("p ⊕ q ∧ r", "logic"), ("p ↑ q", "logic"), ("p ↓ q", "logic"), ("T ∧ p", "logic"),
    ("x y + x' z", "boolean"), ("(x + y)'", "boolean"), ("x + y z'", "boolean"), ("x'' + 0", "boolean"), ("x y' z + 1 x", "boolean"),
    ("(x | y) | (x | y)", "boolean"), ("x ↓ x", "boolean"), ("(x ⊕ y)'", "boolean"), ("x(y + 0)", "boolean"), ("(x + y)(x + z)", "boolean"),
    ("xyz' + xy'z' + x'yz'", "boolean"), ("xyz' + xy'z' + x'y'z + x'y'z'", "boolean"), ("w'z + wyz' + wx'y", "boolean"),
    ("wxyz + wxyz' + wxy'z' + wx'yz + wx'y'z + wx'y'z' + w'xy'z + w'x'yz + w'x'yz'", "boolean"), ("x ⊕ y ⊕ z", "boolean"), ("xy + x'yz'", "boolean"), ("x'y + x'y", "boolean"), ("x_1'x_2x_3'x_4x_5", "boolean"),
]


def corpus():
    items = list(HANDWRITTEN)
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        dialect = json.loads((mod / "module.json").read_text()).get("dialect", "logic")
        if dialect == "predicate":      # covered by tests/test_predlogic_parity.py
            continue
        for ex in json.loads((mod / "exercises.json").read_text())["exercises"]:
            for k in ("formula", "answer"):
                if isinstance(ex.get(k), str) and ex["type"] in ("formula_input", "parenthesize", "truth_table", "assignment_value"):
                    items.append((ex[k], dialect))
            for f in ex.get("formulas", []):
                items.append((f, dialect))
            for o in ex.get("options", []):
                if o.get("formula"):
                    items.append((o["formula"], dialect))
        for c in json.loads((mod / "interactive_components.json").read_text())["components"]:
            for f in c.get("config", {}).get("presets", []) or []:
                if isinstance(f, str):
                    items.append((f, c["config"].get("dialect", dialect)))
    return sorted(set(items))


def _min(f, vs, d):
    if d != "boolean" or not 1 <= len(vs) <= 4:
        return None
    r = L.minimal_sop(f, vs, d)
    return {"primes": r["primes"], "essential": r["essential"], "covers": r["covers"]}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_engines_agree():
    items = corpus()
    assert len(items) > 30
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_logic_runner.js")],
                                   input=json.dumps([{"f": f, "dialect": d} for f, d in items]),
                                   capture_output=True, text=True, check=True).stdout)
    bad = []
    for (f, d), j in zip(items, js):
        try:
            vs = L.variables(f, d)
            order = "binary" if d == "boolean" else "textbook"
            py = {"str": L.to_str(f, dialect=d), "full": L.to_str(f, True, dialect=d), "vars": vs,
                  "col": [int(b) for b in L.column(f, vs, d, order)], "lits": L.literal_count(f, d),
                  "dnf": (L.normal_form_problem(f, vs, "minterm_sum", d) is None) if d == "boolean" else None,
                  "sop": (L.normal_form_problem(f, vs, "sop", d) is None) if d == "boolean" else None,
                  "min": _min(f, vs, d)}
        except L.LogicSyntaxError:
            py = {"error": True}
        if py != j:
            bad.append((f, d, py, j))
    assert not bad, "\n".join(map(str, bad[:10]))
