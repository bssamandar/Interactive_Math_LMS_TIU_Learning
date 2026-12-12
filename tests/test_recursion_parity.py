"""lms/js/recursion.js must agree with tools/lmslib/recursion.py (widgets compute in the browser,
keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import recursion as R  # noqa: E402

# neutral systematic cases (no video-only slide problems here)
CASES = [{"fn": "factorial", "n": n} for n in (0, 1, 3, 7, 18, 19, -1, "4")] + \
        [{"fn": "power", "a": a, "n": n} for a in (-3, 0, 2, 10) for n in (0, 1, 4, 9)] + \
        [{"fn": "gcd", "a": a, "b": b} for a, b in ((0, 4), (3, 4), (6, 21), (21, 34), (9, 9), (12, 7), (14, 30))] + \
        [{"fn": "mpower", "b": b, "n": n, "m": m} for b in (2, 5, 12) for n in (0, 1, 6, 9, 31, 100) for m in (2, 11, 101)] + \
        [{"fn": "mpower", "b": 0, "n": 3, "m": 5}, {"fn": "mpower", "b": 3, "n": 3, "m": 1}] + \
        [{"fn": "lsearch", "x": x, "list": l} for x in (0, 5, 9) for l in ([5], [1, 5, 9, 5], "9 8 7", [])] + \
        [{"fn": f, "x": x, "list": l} for f in ("bsearch", "bsearch_full") for x in (1, 4, 6, 13, 20)
         for l in ([1], [1, 4, 6, 13], list(range(2, 21, 2)), [3, 3])] + \
        [{"fn": "fib", "n": n} for n in (0, 1, 2, 5, 9, 20, 70, 71)] + \
        [{"fn": f, "a": a, "b": b} for f in ("merge", "merge_full") for a, b in (([], [1]), ([1, 1], [1]), ([2, 9], [3, 4, 5]), ([1, 2], []), ([5, 1], [2]))] + \
        [{"fn": f, "list": l} for f in ("mergesort", "mergesort_full") for l in ([1], [2, 1], [3, 1, 2], [9, 8, 7, 6, 5, 4, 3, 2], "4 1 3 9 7", [])] + \
        [{"fn": "strings", "s": s, "k": k} for s in (1, 2, 3, 26) for k in (0, 1, 2, 4)] + \
        [{"fn": f, "text": t, "kind": k} for f in ("wff", "wff_full") for t, k in (
            ("p", "prop"), ("T", "prop"), ("(¬p)", "prop"), ("¬p", "prop"), ("(p ∧ q)", "prop"), ("(p & (q -> r1))", "prop"),
            ("((p ∨ q) ↔ (¬F))", "prop"), ("(p ∧ q ∨ r)", "prop"), ("p ∧ q", "prop"), ("(p)", "prop"), ("((p))", "prop"),
            ("(p <-> q)", "prop"), ("(p ¬ q)", "prop"), ("", "prop"), ("(x + 3)", "arith"), ("((x * y) ↑ 2)", "arith"),
            ("(x - (3 / 0))", "arith"), ("x 3 +", "arith"), ("(x + )", "arith"), ("12", "arith"), ("(ab + 1)", "arith"),
            ("(p ∧ q)", "logic"))] + \
        [{"fn": "tree", "text": t} for t in (".", "•", "(. .)", "((. .) .)", "((. .), (. (. .)))", "(.)", "(. . .)", "x", "")] + \
        [{"fn": "rset", "base": b, "rule": r, "steps": s, "upto": u, "x": x} for b, r, s, u, x in (
            ([2], "x + y", 3, None, 8), ([0], "x + 5", 4, None, 15), ([1], "2*x", 5, 20, 3), ([1, 2], "x*y", 2, 100, 4),
            ([5], "x/2", 1, None, None), ([1], "z", 1, None, None), ([1], "x - 2", 3, 4, -3))] + \
        [{"fn": "amn", "m": m, "n": n} for m, n in ((0, 0), (3, 0), (0, 4), (2, 5), (-1, 0))] + \
        [{"fn": "nope"}]


def py(it):
    try:
        if it["fn"] == "merge_full":
            return R.merge(it["a"], it["b"])
        if it["fn"] == "mergesort_full":
            return R.mergesort(it["list"])
        if it["fn"] == "wff_full":
            return R.wff(it["text"], it["kind"])
        if it["fn"] == "bsearch_full":
            return R.bsearch(it["x"], it["list"])
        return R.run(it["fn"], it)
    except R.RecError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_recursion_agree():
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_recursion_runner.js")], input=json.dumps(CASES),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(CASES, js) if json.loads(json.dumps(py(it))) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert [R.factorial(4)["value"], R.factorial(4)["returns"]] == [24, [1, 1, 2, 6, 24]]          # 13.2 MISOL 1
    assert R.gcd(5, 8)["pairs"] == [[5, 8], [3, 5], [2, 3], [1, 2], [0, 1]]                         # 13.2 MISOL 3
    r = R.mpower(2, 5, 3)                                                                          # 13.2 MISOL 4
    assert r["chain"] == [5, 2, 1, 0] and r["returns"] == [1, 2, 1, 2]
    assert R.merge([2, 3, 5, 6], [1, 4])["comparisons"] == 4                                        # 13.2 MISOL 10
    assert R.mergesort([8, 2, 4, 6, 9, 7, 10, 1, 5, 3])["depth"] == 4                               # 13.2 MISOL 9
    assert R.mergesort(list(range(8, 0, -1)))["comparisons"] <= 8 * 3 - 8 + 1                       # theorem 3
    assert R.fib(4)["additions"] == 4 and R.fib(4)["iter_additions"] == 3                           # 13.2.3
    assert R.wff("((p ∨ q) → (q ∧ F))")["wff"]                                                     # 13.1 MISOL 8
    assert not R.wff("p ¬ ∧ q")["wff"] and not R.wff("x 3 +", "arith")["wff"]                        # 13.1 MISOL 8, 9
    assert R.rset([3], "x + y", 2)["levels"] == [[3], [6], [9, 12]]                                 # 13.1 MISOL 5
    assert all(R.amn(m, n)["value"] == R.amn(m, n)["formula"] for m in range(6) for n in range(6))  # 13.1 MISOL 13
