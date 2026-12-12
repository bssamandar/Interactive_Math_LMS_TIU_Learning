"""lms/js/modarith.js must agree with tools/lmslib/modarith.py (widgets compute in the browser,
keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import modarith as M  # noqa: E402

# neutral systematic cases (no video-only slide problems here)
CASES = [{"fn": f, "a": a, "d": d} for f in ("divmod", "trunc") for a in range(-40, 41, 3) for d in (1, 2, 5, 7, 12)] + \
        [{"fn": "trunc", "a": a, "d": d} for a in (-17, 17, 0, -5) for d in (-5, 5, -3, 0)] + \
        [{"fn": "divmod", "a": 5, "d": d} for d in (0, -2)] + \
        [{"fn": "divides", "a": a, "b": b} for a in (-4, 1, 3, 6, 0) for b in (-12, 0, 7, 18)] + \
        [{"fn": "count_multiples", "n": n, "d": d} for n in (-3, 0, 1, 50, 999) for d in (1, 4, 13)] + \
        [{"fn": "congruent", "a": a, "b": b, "m": m} for a in (-9, 0, 14) for b in (-1, 5, 29) for m in (1, 3, 5, 10)] + \
        [{"fn": "residue_class", "a": a, "m": m, "lo": lo, "hi": hi} for a in (-2, 3, 40) for m in (4, 9) for lo, hi in ((-30, 30), (5, 6), (0, 100))] + \
        [{"fn": "clock", "start": s, "delta": d, "m": m} for s in (0, 9, 23) for d in (-50, 0, 37, 500) for m in (7, 12, 24)] + \
        [{"fn": "powmod", "a": a, "k": k, "m": m} for a in (-3, 2, 10, 13) for k in (0, 1, 9, 64, 1000) for m in (1, 9, 11, 100)] + \
        [{"fn": "power_cycle", "a": a, "m": m} for a in (0, 2, 3, 6, 10, -4) for m in (1, 9, 10, 12, 13)] + \
        [{"fn": "power_from_cycle", "a": a, "k": k, "m": m} for a in (2, 6, 10) for k in (0, 1, 2, 5, 77) for m in (9, 12, 14)] + \
        [{"fn": "table", "m": m, "op": op, "i": 3, "j": 4} for m in (1, 5, 6, 10) for op in ("+", "*", "-")] + \
        [{"fn": f, "a": a, "m": m} for f in ("add_inverse", "mul_inverse") for a in (0, 1, 4, 9, -3) for m in (1, 6, 10, 11)] + \
        [{"fn": f, "m": m} for f in ("units", "zero_divisors") for m in (1, 2, 6, 9, 12, 13)] + \
        [{"fn": "solve_linear", "a": a, "b": b, "m": m} for a in (0, 4, 5) for b in (0, 2, 3) for m in (6, 10, 11)] + \
        [{"fn": "isbn10_check", "digits": d} for d in ("0-07-288008", "123456789", "000000000", "12345678")] + \
        [{"fn": "isbn10_valid", "digits": d} for d in ("0-07-288008-2", "0-07-288008-3", "012345678X", "1234567890")] + \
        [{"fn": "weekday", "start": s, "days": d} for s in (0, 3, 6) for d in (-10, 0, 100, 365)] + \
        [{"fn": "nope"}, {"fn": "divmod", "a": "x", "d": 3}, {"fn": "divmod", "a": "−7", "d": "2"}]


def py(it):
    try:
        if it["fn"] == "power_from_cycle":
            return {"value": M.power_from_cycle(it["a"], it["k"], it["m"])}
        return M.run(it["fn"], it)
    except M.ModError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_modarith_agree():
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_modarith_runner.js")], input=json.dumps(CASES),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(CASES, js) if json.loads(json.dumps(py(it))) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert M.divmod_(101, 11) == {"q": 9, "r": 2}                 # MISOL 3
    assert M.divmod_(-11, 3) == {"q": -4, "r": 1}                 # MISOL 4
    assert M.trunc(-17, 5)["r"] == -2 and M.divmod_(-17, 5)["r"] == 3   # S12: C/Java vs mathematics
    assert M.count_multiples(100, 7) == 14                         # MISOL 2
    assert M.congruent(17, 5, 6) and not M.congruent(24, 14, 6)    # MISOL 5
    assert M.powmod(M.powmod(19, 3, 31), 4, 23) == 2               # MISOL 7
    assert M.power_cycle(3, 7)["period"] == 6 and M.power_from_cycle(3, 100, 7) == M.powmod(3, 100, 7) == 4   # S21
    assert M.isbn10_check("0-07-288008") == 2                      # S28
    assert M.mul_inverse(2, 6) is None                             # 11.2.2: 2 has no inverse mod 6
