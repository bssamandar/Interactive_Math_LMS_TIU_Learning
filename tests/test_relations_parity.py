"""lms/js/relations.js must agree with tools/lmslib/relations.py (widgets compute in the browser,
keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import relations as RL  # noqa: E402

# neutral systematic cases and lecture examples (no video-only slide problems here)
RELS = ["∅", "{(1, 1)}", "{(1,2),(2,1)}", "{(1,1),(2,2),(3,3),(4,4)}", "{(1,2),(2,4),(1,4),(3,3)}",
        "{(4,1),(1,4),(2,2),(3,1)}", "{(2,3),(3,2),(2,2),(3,3),(1,1)}", "{(1,3),(3,4),(4,1),(2,2),(4,4)}",
        "{(1, 1), (1, 2), (2, 1), (2, 2), (3, 4), (4, 1), (4, 4)}", "{(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}",
        "{(1,5)}", "{(1 2)}", "{(a,b)}", "(1,2),(2,3)"]
SETS = ["{1,2,3,4}", "1..4", "{4, 3, 2, 1, 1}", "{}", "-2..2", "{a, b, c}", "{x1, 011, 10, 2}", "1..13", "{1,,2}", "{1.5}"]
CASES = [{"fn": "props", "A": "1..4", "R": r} for r in RELS] + \
        [{"fn": "props", "A": a, "R": "∅"} for a in SETS] + \
        [{"fn": "props", "A": "{a,b,c}", "R": "{(a,a),(b,c),(c,b),(a,c)}"},
         {"fn": "props", "A": "-2..2", "rule": "a = b ∨ a = -b"}, {"fn": "props", "A": "1..6", "rule": "a | b"},
         {"fn": "props", "A": "0..5", "rule": "mod(a - b, 3) = 0"}, {"fn": "props", "A": "1..4", "rule": "a + b"},
         {"fn": "props", "A": "1..4", "rule": "a / 0 = 1"}, {"fn": "props", "A": "{a,b}", "rule": "a = b"},
         {"fn": "props", "A": "1..3", "matrix": "110/011/101"}, {"fn": "props", "A": "1..3", "matrix": "11/01"},
         {"fn": "props", "A": "1..2", "matrix": "1 0;0 1"}, {"fn": "props", "R": "∅"}] + \
        [{"fn": "compose", "R": r, "S": s} for r, s in (
            ("{(1,1),(1,4),(2,3),(3,1),(3,4)}", "{(1,0),(2,0),(3,1),(3,2),(4,1)}"), ("∅", "{(1,2)}"),
            ("{(a,b),(b,c)}", "{(b,x),(c,y),(c,x)}"), ("{(2,5),(2,6)}", "{(5,9),(6,9)}"), ("{(1,2)}", "x"))] + \
        [{"fn": "power", "R": r, "n": n} for r in ("{(1,1),(2,1),(3,2),(4,3)}", "{(1,2),(2,1)}", "{(1,2),(2,3),(3,4),(4,5)}", "∅")
         for n in (1, 2, 3, 5, 0, 65)] + \
        [{"fn": "setop", "R1": "{(1,1),(2,2),(3,3)}", "R2": "{(1,1),(1,2),(1,3),(1,4)}", "op": op}
         for op in ("∪", "∩", "−", "⊕", "cup", "^", "?")] + \
        [{"fn": "inverse", "R": r} for r in RELS[:6]] + \
        [{"fn": "complement", "A": "1..3", "R": "{(1,2),(2,3)}"}, {"fn": "complement", "A": "{0,1}", "B": "{a,b}", "R": "{(0,a)}"}] + \
        [{"fn": "closure", "A": a, "R": r, "type": t} for a, r in (("{a,b,c,d,e}", "{(a,b),(a,c),(d,e)}"), ("1..4", "{(1,2),(2,3)}"),
                                                                   ("1..3", "∅"), ("1..2", "{(1,3)}"))
         for t in ("r", "s", "t", "e", "z")] + \
        [{"fn": "classes", "A": "0..3", "R": r} for r in ("{(0,0),(1,1),(2,2),(3,3)}", "{(0,0),(1,1),(1,2),(2,1),(2,2),(3,3)}",
                                                         "{(0,0),(1,1),(1,3),(2,2),(3,1),(3,3),(1,2)}", "{(0,0)}")] + \
        [{"fn": "classes", "A": "-3..3", "rule": "a = b ∨ a = -b"}, {"fn": "classes", "A": "0..11", "rule": "mod(a - b, 4) = 0"},
         {"fn": "eqclass", "A": "-3..3", "rule": "a = b ∨ a = -b", "a": 2}, {"fn": "eqclass", "A": "0..11", "rule": "mod(a - b, 4) = 0", "a": "9"},
         {"fn": "eqclass", "A": "0..3", "R": "{(0,0),(1,1),(2,2),(3,3)}", "a": 7}] + \
        [{"fn": "partition", "S": s, "blocks": b} for s, b in (
            ("1..6", "{1,2,3},{4,5},{6}"), ("1..6", "{{1,2,3},{4,5},{6}}"), ("1..6", "{1, 2}, {2, 3, 4}, {4, 5, 6}"),
            ("1..6", "{1}, {2, 3, 6}, {4}, {5}"), ("1..6", "{1, 4, 5}, {2, 6}"), ("-3..3", "{-3,-1,1,3},{-2,0,2}"),
            ("1..3", "{1,2},{},{3}"), ("1..3", "{1,2},∅,{3}"), ("1..3", "{1,2,3,4}"), ("1..3", "1,2,3"), ("{a,b,c}", "{a},{b,c}"))] + \
        [{"fn": "count", "n": n, "type": t} for n in (0, 1, 2, 4, 5, 7, 8)
         for t in ("all", "reflexive", "irreflexive", "symmetric", "antisymmetric", "asymmetric", "refsym", "neither",
                   "equivalence", "transitive", "bad")] + \
        [{"fn": "count", "n": 4, "type": "from", "m": m} for m in (0, 3, 13, 14)] + \
        [{"fn": "cong", "a": a, "m": m} for a in (0, 4, -7, 13) for m in (1, 2, 6, 7)] + \
        [{"fn": "cong", "a": 3, "m": 0}, {"fn": "cong", "a": 3, "m": 4, "lo": 0, "hi": 500}, {"fn": "cong", "a": 1, "m": 4, "lo": -8, "hi": 9}] + \
        [{"fn": "matrix", "A": "1..4", "R": "{(1,1),(1,2),(1,3),(1,4),(2,2),(2,4),(3,3),(4,4)}"}, {"fn": "matrix", "A": "1..2", "R": "{(1,3)}"},
         {"fn": "rule", "A": "0..4", "B": "0..3", "rule": "a + b = 4"}, {"fn": "rule", "A": "1..3", "rule": "a < b"},
         {"fn": "rule", "A": "{a}", "rule": "a = b"}, {"fn": "rule", "A": "1..3"},
         {"fn": "nope"}, {"fn": "eqclass", "A": "1..2"}]


def py(it):
    try:
        return RL.run(it["fn"], it)
    except RL.RelError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_relations_agree():
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_relations_runner.js")], input=json.dumps(CASES),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(CASES, js) if json.loads(json.dumps(py(it))) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    A = "{1,2,3,4}"
    R7 = ["{(1,1),(1,2),(2,1),(2,2),(3,4),(4,1),(4,4)}", "{(1,1),(1,2),(2,1)}",
          "{(1,1),(1,2),(1,4),(2,1),(2,2),(3,3),(4,1),(4,4)}", "{(2,1),(3,1),(3,2),(4,1),(4,2),(4,3)}",
          "{(1,1),(1,2),(1,3),(1,4),(2,2),(2,3),(2,4),(3,3),(3,4),(4,4)}", "{(3,4)}"]
    assert [RL.props(A, r)["props"] for r in R7] == ["-", "S", "R,S", "AS,T", "R,AS,T", "AS,T"]     # 14.1 MISOL 7, 10, 13
    assert RL.run("props", {"A": "1..4", "rule": "a | b"})["size"] == 8                               # 14.1 MISOL 4
    assert RL.compose("{(1,1),(1,4),(2,3),(3,1),(3,4)}", "{(1,0),(2,0),(3,1),(3,2),(4,1)}")["value"] == \
        "{(1, 0), (1, 1), (2, 1), (2, 2), (3, 0), (3, 1)}"                                            # 14.1 MISOL 20
    assert RL.power("{(1,1),(2,1),(3,2),(4,3)}", 3)["value"] == "{(1, 1), (2, 1), (3, 1), (4, 1)}"    # 14.1 MISOL 22
    assert RL.count(5, "reflexive")["value"] == 2 ** 20                                                # 14.1 MISOL 16
    assert RL.partition("1..6", "{1,2,3},{4,5},{6}")["size"] == 14                                     # 14.2 MISOL 13
    assert RL.cong(1, 4, -7, 9)["list"] == [-7, -3, 1, 5, 9]                                           # 14.2 MISOL 9
    assert RL.closure("{a,b,c,d,e}", "{(a,b),(a,c),(d,e)}")["classes"] == "{a, b, c}, {d, e}"          # 14.2.5-55
