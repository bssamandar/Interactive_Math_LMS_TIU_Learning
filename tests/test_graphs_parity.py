"""lms/js/graphs.js must agree with tools/lmslib/graphs.py (widgets compute in the browser,
keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import graphs as G  # noqa: E402

# neutral systematic cases and lecture examples (no video-only slide problems here)
T4 = "a: b f g; b: c; c: d e; g: h i j; h: k; j: l m"           # lecture figure 15.2.4
GRAPHS = [("1..4", "{1,2},{2,3},{3,4},{4,1}"), ("{a,b,c}", "{a,b},{a,b}"), ("{a,b,c}", "{a,a},{b,c}"),
          ("{a,b,c}", "(a,b),(b,a)"), ("{a,b,c}", "(a,b),(a,b),(c,c)"), ("{a,b,c}", "(a,a),(b,c)"),
          ("{a,b,c}", "(a,b),{b,c}"), ("1..3", ""), ("1..3", "∅"), ("{x}", "{x,x},{x,x}"), (None, "{p,q},{q,r}"),
          ("1..3", "{1,4}"), ("1..3", "{1,2"), ("1..3", "[1,2]"), ("1..3", "{1,2)"), ("{}", "{1,2}"),
          ("{a1, b_2, 7, -3}", "{7,-3},(a1,b_2)"), ("1..20", "")]
TREES = [("1..5", "{1,2},{1,3},{3,4},{3,5}"), ("1..5", "{1,2},{2,3},{3,1},{4,5}"), ("1..6", "{1,2},{3,4},{5,6}"),
         ("{a,b,c,d,e}", "{a,b},{b,e},{e,d},{d,a},{b,c}"), ("{a,b}", "{a,b},{a,b}"), ("{a}", ""), ("{a,b}", ""),
         ("{a,b,c}", "{a,a},{b,c},{a,b}"), ("1..7", "{1,2},{2,3},{3,4},{4,5},{5,6},{6,7},{7,2}"), ("1..3", "(1,2),(2,3)"),
         ("1..8", "{1,2},{1,3},{2,4},{2,5},{3,6},{6,7},{6,8}")]
CASES = [{"fn": "classify", "V": v, "E": e} for v, e in GRAPHS] + \
        [{"fn": "tree", "V": v, "E": e} for v, e in TREES] + \
        [{"fn": "paths", "V": "1..5", "E": "{1,2},{2,3},{3,1},{3,4},{4,5},{2,4}", "u": u, "v": w} for u, w in ((1, 5), (1, 1), (5, 3), (1, 9))] + \
        [{"fn": "paths", "V": v, "E": e, "u": "1", "v": "4"} for v, e in TREES[:3]] + \
        [{"fn": "arcs_from", "V": "{1234, 9876, 6666}", "E": "(1234,9876),(1234,9876),(9876,1234),(6666,1234)", "v": x} for x in ("1234", "9876", "5")] + \
        [{"fn": "arcs_to", "V": "{p, q}", "E": "(p,q),(p,q),(q,q)", "v": "q"}, {"fn": "arcs_from", "E": "(p,q)"}] + \
        [{"fn": "pairs", "n": n} for n in (0, 1, 2, 6, 10, 1000, -1, "x", 10 ** 7)] + \
        [{"fn": "rtree", "T": t} for t in (T4, "r:", "r: a b; a: c d; b: e f", "r: a; a: b; b: c", "a: b; b: a", "a: b; c: d",
                                           "a: b c; b: c", "a: a", "a b c", "x: y z; x: w", "", "1: 2 3; 3: 4 5 6")] + \
        [{"fn": "rtree", "V": "{a,b,c,d,e,f,g}", "E": "{a,b},{a,f},{b,c},{b,d},{d,e},{f,g}", "root": r} for r in ("a", "c", "g", "z")] + \
        [{"fn": "rtree", "V": "1..4", "E": "{1,2},{2,3},{3,1},{3,4}", "root": 1}, {"fn": "rtree", "V": "1..3", "E": "{1,2},{2,3}"}] + \
        [{"fn": "rel", "T": T4, "v": v, "what": w} for v in ("a", "c", "h", "m", "g", "z")
         for w in ("parent", "children", "siblings", "ancestors", "descendants", "subtree", "level", "uncle")] + \
        [{"fn": "mary", "m": m, k: x} for m, k, x in ((4, "l", 100), (2, "i", 1000), (5, "i", 100), (3, "l", 76), (3, "l", 85),
                                                       (10, "i", 10000), (2, "n", 7), (2, "n", 8), (3, "n", 1), (3, "n", 0),
                                                       (1, "n", 5), (2, "l", 1), (4, "x", 3), (7, "i", 0), (2, "i", 10 ** 10))] + \
        [{"fn": "mary", "m": 2}, {"fn": "mary", "m": 2, "n": 3, "l": 2}] + \
        [{"fn": "leaf_bound", "m": m, "h": h} for m, h in ((2, 4), (2, 0), (1, 9), (10, 3), (0, 2), (7, 30), (2, 52), (2, 53))] + \
        [{"fn": "min_height", "m": m, "l": l} for m, l in ((2, 100), (2, 1), (2, 2), (3, 28), (3, 27), (10, 10 ** 6), (1, 5), (2, 0))] + \
        [{"fn": "sort_bound", "n": n} for n in (0, 1, 2, 3, 4, 5, 10, 18, 20, 21)] + \
        [{"fn": "tree_count", "n": n} for n in (1, 2, 3, 4, 5, 6, 7, 8, 0, 11)] + \
        [{"fn": "prec", "P": "S1: a:=0; S2: b:=1; S3: c:=a+1; S4: d:=b+a; S5: e:=d+1; S6: e:=c+d", "s": s, "mode": md}
         for s in ("S4", "S5", "S7") for md in ("flow", "full")] + \
        [{"fn": "prec", "P": "S1: x:=0; S2: x:=x+1; S3: y:=2; S4: z:=y; S5: x:=x+2; S6: y:=x+z; S7: z:=4", "mode": md}
         for md in ("flow", "full", "odd")] + \
        [{"fn": "prec", "P": p} for p in ("a := 1\nb := a * 2\nc := a + b", "x = 3; y = x", "S1: 1 := a", "", "A: x:=1; A: y:=2",
                                          "T1: p := 2; T2: q := p; T3: r := q + p; T4: p := r")] + \
        [{"fn": "nope"}, {"fn": "classify"}, {"fn": "tree", "V": "1..3"}]


def py(it):
    try:
        return G.run(it["fn"], it)
    except G.GraphError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_graphs_agree():
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_graphs_runner.js")], input=json.dumps(CASES),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(CASES, js) if json.loads(json.dumps(py(it))) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    t = G.run("rtree", {"T": T4})                                                                       # 15.2 MISOL 2, 9
    assert (t["internal"], t["leaves"], t["height"]) == ("{a, b, c, g, h, j}", "{d, e, f, i, k, l, m}", 3)
    assert t["levels"] == ["{a}", "{b, f, g}", "{c, h, i, j}", "{d, e, k, l, m}"]
    assert G.run("rel", {"T": T4, "v": "e", "what": "ancestors"})["value"] == "{a, b, c}"
    assert G.run("rel", {"T": T4, "v": "b", "what": "descendants"})["value"] == "{c, d, e}"
    assert (t["full"], t["m_min"]) == (False, 3)                                                       # 15.2.6-3
    r = G.run("mary", {"m": 4, "l": 100})                                                               # 15.2 MISOL 8
    assert (r["n"], r["i"]) == (133, 33)
    assert G.run("pairs", {"n": 6})["value"] == 15                                                       # 15.1 MISOL 13
    p = G.run("prec", {"P": "S1: a:=0; S2: b:=1; S3: c:=a+1; S4: d:=b+a; S5: e:=d+1; S6: e:=c+d", "s": "S5"})
    assert p["value"] == "{S1, S2, S4}" and p["arc_count"] == 10                                         # 15.1 MISOL 8, 15.1.7-rasm
    assert [G.run("tree_count", {"n": n})["value"] for n in (3, 4, 5)] == [1, 2, 3]                     # 15.2.6-5
    assert G.run("classify", {"V": "{1,2,3}", "E": "(1,2),(2,1),(2,3)"})["type"] == "simple_digraph"   # 15.1.9-3 b)
    assert G.run("min_height", {"m": 2, "l": 100})["value"] == 7                                          # 15.2.6-12
