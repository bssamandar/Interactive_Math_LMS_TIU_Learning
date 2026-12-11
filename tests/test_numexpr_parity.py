"""lms/js/numexpr.js must agree with tools/lmslib/numexpr.py on every expression and claim
the content uses (widgets compute live in the browser, keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import numexpr as N  # noqa: E402

EXPRS = ["n^2 + n + 1", "prime(n^2 - n + 11)", "sum(i, 1, n, i^2)", "prod(i, 1, n, 2i)", "n! / (n - 2)!", "2^n ≥ n^2 + 1",
         "5 | n^5 - n", "sumsq(n, 2)", "sumsq(n + 1, 2)", "ceil(n / 4)", "floor(-n / 3)", "mod(-n, 4)", "gcd(n, 12)", "abs(3 - n)",
         "min(n, 3) + max(n, 3)", "square(n^2 + 2n + 1)", "odd(n) → odd(n^2)", "¬even(n) ∨ n = 2", "n ≠ 4 ∧ n <= 9",
         "2^-n", "(n + 1)(n - 1) = n² - 1", "n³ - n", "3n + 2", "2(n - 1) + 1", "1/(n(n + 1))", "sum(i, 1, n, 1/(i(i+1)))",
         "n / (n - 3)", "0^-1", "(-2)^3", "-2^2", "2ab + a + b", "k(k+1)(k+2)/3", "x1 + x2",
         "floor(2.7n)", "ceil(n - 0.25)", "1.05^n", "floor(n / 2.5) + 0.125", "0.5 + 0.25 = 0.75"]
ENVS = [{"n": v} for v in (-3, 0, 1, 3, 4, 7, 12)]
BAD = ["n +", "sum(i, 1, n)", "prime(", "2 ** 3", "n $ 2"]


def corpus():
    items = [{"f": f, "env": {**e, "a": 2, "b": 5, "k": 3, "x1": 1, "x2": 4}} for f in EXPRS for e in ENVS] + [{"f": f} for f in BAD]
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        comps = json.loads((mod / "interactive_components.json").read_text())["components"]
        for c in comps:
            cfg = c.get("config", {})
            if c["type"] not in ("conjecture-tester", "induction-lab", "pigeonhole"):
                continue
            for p in [cfg] + list(cfg.get("presets") or []):
                for k in ("claim", "show", "lhs", "rhs", "term"):
                    if isinstance(p.get(k), str):
                        v = p.get("var", cfg.get("var", "n"))
                        for x in range(p.get("from", 0), p.get("from", 0) + 12):
                            items.append({"f": p[k], "env": {v: x}})
    return items


def py(it):
    try:
        r = {"free": N.free_vars(it["f"])}
        if "env" in it:
            r["val"] = N.to_json_value(N.evaluate(it["f"], it["env"]))
        return r
    except N.NumError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_numexpr_agree():
    items = corpus()
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_numexpr_runner.js")], input=json.dumps(items),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(items, js) if py(it) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert N.first_false("prime(n^2 + n + 41)", "n", 0, 60) == 40
    assert N.least_base("2^n < n!", "n", 1, 40) == 4
    assert all(N.holds_range("sum(i, 1, n, 2i - 1) = n^2", "n", 1, 30))
    assert N.identical("k(k + 1)/2 + (k + 1)", "(k + 1)(k + 2)/2")
    assert not N.identical("k + 1", "k + 2")
