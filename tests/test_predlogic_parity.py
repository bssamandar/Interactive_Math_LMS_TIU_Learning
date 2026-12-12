"""lms/js/predlogic.js must agree with tools/lmslib/predlogic.py (display, signature,
fingerprints and values) on every predicate formula the content uses."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import predlogic as P  # noqa: E402

HANDWRITTEN = [
    {"f": "∀x∃y (x+y=1)"}, {"f": "∃y∀x (x · y = 0)"}, {"f": "∃z∀x∀y (x-y=z)"}, {"f": "¬∀x (x^2>2x)"}, {"f": "∃x (x^2 ≤ 2x)"},
    {"f": "∀x (A(x) → B(x))"}, {"f": "∃x (A(x) ∧ C(x))"}, {"f": "¬∀x (R(x) → S(x))"}, {"f": "∃x (R(x) ∧ ¬S(x))"},
    {"f": "∀x∃y (L(x,y) ∧ ∀z ((z ≠ y) → ¬L(x,z)))"}, {"f": "∀x∃!y L(x,y)"}, {"f": "∀x P(x) ∧ Q(x)"}, {"f": "∀x<0 (x² > 0)"},
    {"f": "∀x (xy = 1)"}, {"f": "∀x∃y (xy = 2)"}, {"f": "∀x (x³ ≥ x)"}, {"f": "∀x (x/2 < x)"}, {"f": "∃x (2x - 1 = 0)"}, {"f": "∃x (x^-1 = 2)"},
    {"f": "∀x ((x+1)^2 > 0)"}, {"f": "∃x (x / 0 = 1)"}, {"f": "∀x∀y (P(x,y) ↔ P(y,x))"}, {"f": "∀x (P(x) ⊕ Q(x)) → ∃x R(x)"},
    {"f": "p ∧ ∃x P(x) → q"}, {"f": "∀x (P(x) ∨ Q(x)) ∧ ∀x (R(x) → ¬P(x))"}, {"f": "∀x∀y∀z (P(x,y) ∧ P(y,z) → P(x,z))"},
    {"f": "∀x P(x)", "domain": [1, 2, 3, 4], "defs": {"P": {"args": ["x"], "def": "x^3 < 20"}}},
    {"f": "∃x (x^3 > 20)", "domain": [1, 2, 3, 4]}, {"f": "∃!x (x^2 = 4)", "domain": [-2, -1, 0, 1, 2]},
    {"f": "Q(5, 1) ∧ ¬Q(2, 2)", "domain": [0], "defs": {"Q": {"args": ["x", "y"], "def": "x = y + 4"}}},
    {"f": "∀x ∃y (x < y)", "domain": [0.5, 1.5, 2]}, {"f": "∀x (x ≠"}, {"f": "P(x"}, {"f": "x + 1"},
]


def corpus():
    items = list(HANDWRITTEN)
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        if json.loads((mod / "module.json").read_text()).get("dialect") != "predicate":
            continue
        for ex in json.loads((mod / "exercises.json").read_text())["exercises"]:
            for k in ("formula", "answer"):
                if isinstance(ex.get(k), str) and ex["type"] == "formula_input":
                    items.append({"f": ex[k]})
            for o in ex.get("options", []):
                if o.get("formula"):
                    items.append({"f": o["formula"]})
        for c in json.loads((mod / "interactive_components.json").read_text())["components"]:
            for f in (c.get("config", {}).get("presets") or []):
                if isinstance(f, str):
                    items.append({"f": f})
    seen, out = set(), []
    for it in items:
        key = json.dumps(it, sort_keys=True, ensure_ascii=False)
        if key not in seen:
            seen.add(key)
            out.append(it)
    return out


def py(it):
    try:
        r = {"str": P.to_str(it["f"]), "sig": P.signature(it["f"]), "free": P.free_vars(it["f"])}
        if not r["free"]:
            r["fp"] = P.fingerprint(it["f"])
        if it.get("domain"):
            r["val"] = P.value(it["f"], it["domain"], it.get("defs") or {})
        return r
    except P.PredSyntaxError:
        return {"error": "syntax"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_predicate_engines_agree():
    items = corpus()
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_predlogic_runner.js")], input=json.dumps(items),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it["f"], py(it), j) for it, j in zip(items, js) if py(it) != j]
    assert not bad, bad[:3]


def test_lecture_identities():
    assert P.equivalent("¬∀x P(x)", "∃x ¬P(x)")
    assert P.equivalent("¬∃x P(x)", "∀x ¬P(x)")
    assert P.equivalent("∀x (P(x) ∧ Q(x))", "∀x P(x) ∧ ∀x Q(x)")
    assert not P.equivalent("∀x (P(x) ∨ Q(x))", "∀x P(x) ∨ ∀x Q(x)")
    assert P.equivalent("∃x (P(x) ∨ Q(x))", "∃x P(x) ∨ ∃x Q(x)")
    assert not P.equivalent("∀x∃y P(x,y)", "∃y∀x P(x,y)")
    assert P.equivalent("∀x∃!y L(x,y)", "∀x∃y (L(x,y) ∧ ∀z (z ≠ y → ¬L(x,z)))")
    assert P.value("∀x P(x)", [1, 2, 3, 4], {"P": {"args": ["x"], "def": "x^3 < 20"}}) is False
