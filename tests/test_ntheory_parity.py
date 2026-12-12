"""lms/js/ntheory.js must agree with tools/lmslib/ntheory.py (widgets compute in the browser,
keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import ntheory as N  # noqa: E402

# neutral systematic cases (no video-only slide problems here)
CASES = [{"fn": "to_base", "n": n, "b": b} for n in (0, 1, 7, 255, 4096, 99999, 123456789) for b in (2, 3, 8, 16, 36)] + \
        [{"fn": "from_base", "s": s, "b": b} for s in ("0", "1 0001", "zz", "7f", "1012", "12345") for b in (2, 3, 8, 16, 36)] + \
        [{"fn": "convert", "s": s, "from": f, "to": t} for s in ("101101", "777", "FACE") for f, t in ((2, 8), (8, 16), (16, 2), (16, 10))] + \
        [{"fn": "groups", "s": s, "k": k} for s in ("1", "101", "1111111", "10a") for k in (3, 4)] + \
        [{"fn": f, "x": x, "y": y, "b": b} for f in ("add_base", "mul_base") for x, y in (("12", "21"), ("7", "1"), ("100", "11")) for b in (3, 8, 16)] + \
        [{"fn": f, "x": x, "y": y} for f in ("bin_add", "bin_mul", "bin_add_full") for x, y in (("1", "1"), ("0", "0"), ("1111", "1"), ("10011", "111"), ("0110", "1001"), ("12", "1"))] + \
        [{"fn": f, "b": b, "n": n, "m": m} for f in ("modexp", "modexp_full") for b in (-2, 0, 2, 7, 123456) for n in (0, 1, 2, 10, 1023, 99999) for m in (1, 13, 1000, 99991)] + \
        [{"fn": f, "n": n} for f in ("is_prime", "trial", "factor", "phi", "bits") for n in (-1, 0, 1, 2, 9, 49, 97, 360, 1001, 65537, 999983, 600851475143, 10 ** 13)] + \
        [{"fn": f, "n": n} for f in ("sieve", "sieve_full", "prime_pi") for n in (1, 2, 10, 30, 97, 120)] + \
        [{"fn": f, "a": a, "b": b} for f in ("gcd", "lcm", "euclid", "bezout", "bezout_full") for a, b in ((0, 0), (0, 9), (9, 0), (12, 18), (18, 12), (13, 8), (100, 75), (1, 1), (987, 610))] + \
        [{"fn": "pairwise_coprime", "xs": xs} for xs in ([2, 3, 5], [6, 35, 11], [4, 9, 10], [7])] + \
        [{"fn": "goldbach", "n": n} for n in (3, 4, 9, 30, 64, 98)] + \
        [{"fn": "mersenne", "p": p} for p in (0, 1, 3, 9, 17, 23, 31, 45)] + \
        [{"fn": "poly41", "n": n} for n in (0, 5, 40, 42, 50)] + \
        [{"fn": "nope"}, {"fn": "to_base", "n": "x", "b": 2}, {"fn": "to_base", "n": "−3", "b": 2}, {"fn": "to_base", "n": 5, "b": 1}]


def py(it):
    try:
        if it["fn"] == "groups":
            return {"value": N.groups(it["s"], it["k"])}
        if it["fn"] == "sieve_full":
            return N.sieve(it["n"])
        if it["fn"] == "bezout_full":
            return N.bezout(it["a"], it["b"])
        if it["fn"] == "modexp_full":
            return N.modexp(it["b"], it["n"], it["m"])
        if it["fn"] == "bin_add_full":
            return N.bin_add(it["x"], it["y"])
        return N.run(it["fn"], it)
    except N.NTError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_ntheory_agree():
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_ntheory_runner.js")], input=json.dumps(CASES),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(CASES, js) if json.loads(json.dumps(py(it))) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert [N.from_base(s, b) for s, b in (("1 0101 1111", 2), ("7016", 8), ("2AE0B", 16))] == [351, 3598, 175627]  # MISOL 1–3
    assert N.to_base(12345, 8)["digits"] == "30071" and N.to_base(177130, 16)["digits"] == "2B3EA"        # MISOL 4, 5
    assert N.to_base(241, 2)["digits"] == "11110001"                                                       # MISOL 6
    assert N.convert("11111010111100", 2, 8) == "37274" and N.convert("11111010111100", 2, 16) == "3EBC"   # MISOL 7
    assert N.bin_add("1110", "1011")["sum"] == "11001" and N.bin_mul("110", "101")["product"] == "11110"    # MISOL 8, 10
    r = N.modexp(3, 644, 645)                                                                              # MISOL 12
    assert r["value"] == 36 and [s["x"] for s in r["steps"]] == [1, 1, 81, 81, 81, 81, 81, 471, 471, 36]
    assert N.trial(101)["prime"] and N.factor(7007)["text"] == "7^2·11·13" and N.prime_pi(100) == 25       # 12.2 MISOL 3, 4
    assert N.euclid(414, 662)["value"] == 2 and N.euclid(414, 662)["divisions"] == 5                       # MISOL 16
    b = N.bezout(252, 198)
    assert (b["value"], b["s"], b["t"]) == (18, 4, -5)                                                     # MISOL 17, 18
    assert N.gcd(120, 500) == 20 and N.poly41(41)["value"] == 41 ** 2 and N.factor(30031)["text"] == "59·509"
