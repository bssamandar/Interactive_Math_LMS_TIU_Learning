"""lms/js/growth.js must agree with tools/lmslib/growth.py (values in log space, numeric decisions)."""
import json
import math
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import growth as G  # noqa: E402

EXPRS = ["x^2 + 2x + 1", "n log n", "n^(5/2)", "8sqrt(n)", "(log n)^2", "1,1^n", "n!", "log(n! + 1)", "3^(n+2)", "3^(2n)",
         "3x^8 + 10x^7 + 221x^2 + 1444", "x^19 - 18x^4 - 10112", "-x^99 + 40001x^98 + 100003x", "(x + 1)log(x^2 + 1) + 3x^2",
         "3n log(n!) + (n^2 + 3)log n", "√n", "ln x", "log10(x)", "floor(x/2)", "ceil(x)", "abs(3 - x)", "(x^2 + 1)/(x + 1)",
         "2^x + 17", "x^4/2", "1000 log n", "n^2/1000000", "(n!)^2", "n^99 + n^98", "10^n", "(-2)^x", "1/(x - 3)"]
BAD = ["n +", "y^2", "log(", "2 ** 3"]
PAIRS = [("x^2 + 2x + 1", "x^2"), ("7x^2", "x^3"), ("x^3", "7x^2"), ("n^2", "n"), ("n!", "n^n"), ("3^(n+2)", "3^n"), ("3^(2n)", "3^n"),
         ("3x^2 + 8x log x", "x^2"), ("2^n", "3^n"), ("3^n", "2^n"), ("1.1^n", "n^2"), ("(log n)^2", "8sqrt(n)"),
         ("log(n + 1)", "log n"), ("2^x + 17", "3^x"), ("x log x", "x^2"), ("1", "log n"), ("x^3", "x^2 + x^4"),
         ("n 2^n", "2^n"), ("n^2 2^n", "3^n"), ("2^n + n^5", "2^n")]
WIT = [("x^2 + 2x + 1", "x^2", 4, 1, "O"), ("x^2 + 2x + 1", "x^2", 3, 1, "O"), ("x^2 + 2x + 1", "x^2", 3, 2, "O"),
       ("7x^2", "x^3", 1, 7, "O"), ("7x^2", "x^3", 1, 6, "O"), ("8x^3 + 5x^2 + 7", "x^3", 8, 1, "Omega"),
       ("3x^2 + 8x log x", "x^2", 11, 1, "O"), ("3x^2 + 8x log x", "x^2", 3, 1, "Omega"), ("n^2", "n", 100, 1, "O")]


def items():
    out = [{"op": "lval", "f": f, "x": x} for f in EXPRS for x in (2, 5, 16, 1e6, 1e100)] + [{"op": "lval", "f": f, "x": 3} for f in BAD]
    out += [{"op": "relation", "f": a, "g": b} for a, b in PAIRS]
    out += [{"op": "witness", "f": f, "g": g, "C": C, "k": k, "rel": r} for f, g, C, k, r in WIT]
    out += [{"op": "min_power", "f": f} for f in ("2x^3 + x^2 log x", "3x^3 + (log x)^4", "(x^4 + 5 log x)/(x^4 + 1)", "(x^3 + 5 log x)/(x^4 + 1)")]
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        for c in json.loads((mod / "interactive_components.json").read_text())["components"]:
            cfg = c.get("config", {})
            if c["type"] in ("growth-lab", "witness-tester"):
                for p in [cfg] + list(cfg.get("presets") or []):
                    for f in (p.get("functions") or []) + [p[k] for k in ("f", "g") if isinstance(p.get(k), str)]:
                        out += [{"op": "lval", "f": f.get("f") if isinstance(f, dict) else f, "x": x} for x in (2, 10, 1000)]
    return out


def py(it):
    try:
        if it["op"] == "lval":
            return list(G.lval(it["f"], it["x"]))
        if it["op"] == "witness":
            return G.witness_holds(it["f"], it["g"], it["C"], it["k"], it["rel"])["holds"]
        if it["op"] == "relation":
            return G.relation(it["f"], it["g"])
        return G.min_power(it["f"])
    except G.GrowthError:
        return {"error": "error"}


def same(a, b):
    if isinstance(a, list) and isinstance(b, list):
        if a[0] != b[0]:
            return False
        x, y = a[1], b[1]
        if x is None or y is None:       # -inf travels as null through JSON
            return x is None and y is None or (x == -math.inf or y == -math.inf)
        return abs(x - y) <= 1e-9 * max(1.0, abs(x))
    return a == b


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_growth_agree():
    its = items()
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_growth_runner.js")], input=json.dumps(its),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(its, js) if not same(py(it), j)]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert G.witness_holds("x^2 + 2x + 1", "x^2", 4, 1)["holds"] and not G.witness_holds("x^2 + 2x + 1", "x^2", 3, 1)["holds"]
    assert G.relation("x^3", "7x^2") == "Omega" and G.relation("3x^2 + 8x log x", "x^2") == "Theta"
    assert G.strictly_increasing_order(["1", "log n", "n", "n log n", "n^2", "2^n", "n!"])
    assert G.strictly_increasing_order(["(log n)^2", "8sqrt(n)", "2n log n", "n^2", "1.1^n", "n!"])
    assert [G.relation(f, "x^" + d) for f, d in (("3x^8 + 10x^7 + 221x^2 + 1444", "8"), ("x^19 - 18x^4 - 10112", "19"),
                                                  ("-x^99 + 40001x^98 + 100003x", "99"))] == ["Theta"] * 3
    # a polynomial factor of an exponential is not lost in floating point
    assert G.relation("n 2^n", "2^n") == "Omega" and G.relation("2^(n+1)", "2^n") == "Theta" and not G.is_big_o("n^2 2^n", "2^n")
