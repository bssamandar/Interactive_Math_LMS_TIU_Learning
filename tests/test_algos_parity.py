"""lms/js/algos.js must agree with tools/lmslib/algos.py on every input the content uses
(widgets trace live in the browser, keys are computed at build time)."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import algos as A  # noqa: E402

# neutral cases (no video-only slide problems here)
CASES = [{"algo": "max", "list": l} for l in ([5, 2, 9, 4, 11, 7], [3], [-4, -9, -1], [2, 2, 2], [6, 1, 8, 8, 3])] + \
        [{"algo": "linear", "x": x, "list": [7, 3, 12, 5, 9]} for x in (7, 5, 9, 4)] + \
        [{"algo": "binary", "x": x, "list": [1, 3, 4, 5, 6, 8, 9, 11]} for x in (1, 4, 9, 11, 7, 0, 12)] + \
        [{"algo": "binary", "x": 3, "list": [1, 3, 3]}, {"algo": "linear", "x": 1, "list": []}] + \
        [{"algo": "bubble", "list": l} for l in ([3, 2, 4, 1, 5], [6, 2, 3, 1, 5, 4], [1, 2, 3], [5, 4, 3, 2, 1])] + \
        [{"algo": "insertion", "list": l} for l in ([3, 2, 4, 1, 5], [6, 2, 3, 1, 5, 4], [2, 1])] + \
        [{"algo": "match", "text": t, "pattern": p} for t, p in (("eceyeye", "eye"), ("11001011", "101"), ("CATCACAGAGA", "CAG"), ("aaaa", "aa"), ("ab", "abc"))] + \
        [{"algo": "change", "coins": c, "n": n} for c, n in (([25, 10, 5, 1], 67), ([25, 10, 1], 30), ([25, 10, 5, 1], 99), ([4, 3, 1], 6), ([5, 2], 3))] + \
        [{"algo": "greedy_fails", "coins": c, "upto": 60} for c in ([25, 10, 5, 1], [25, 10, 1], [4, 3, 1])] + \
        [{"algo": "schedule", "rule": r, "talks": t} for r in A.RULES for t in (
            [{"name": "1", "s": 8, "e": 12}, {"name": "2", "s": 9, "e": 10}, {"name": "3", "s": 11, "e": 12}],
            [{"name": "1", "s": 8, "e": 9.25}, {"name": "2", "s": 9, "e": 10}, {"name": "3", "s": 9.75, "e": 11}],
            [{"name": "A", "s": 1, "e": 3}, {"name": "B", "s": 2, "e": 5}, {"name": "C", "s": 3, "e": 4}, {"name": "D", "s": 4, "e": 7}, {"name": "E", "s": 5, "e": 6}])]


def corpus():
    items = list(CASES)
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        comps = json.loads((mod / "interactive_components.json").read_text())["components"]
        for c in comps:
            cfg = c.get("config", {})
            for p in [cfg] + list(cfg.get("presets") or []):
                if c["type"] == "algo-tracer" and p.get("list"):
                    items.append({"algo": p.get("mode", cfg.get("mode")), "list": p["list"], "x": p.get("x", cfg.get("x"))})
                if c["type"] == "string-matcher" and p.get("text"):
                    items.append({"algo": "match", "text": p["text"], "pattern": p["pattern"]})
                if c["type"] == "greedy-change" and p.get("coins"):
                    items.append({"algo": "change", "coins": p["coins"], "n": p.get("n", cfg.get("n", 1))})
                if c["type"] == "lecture-scheduler" and p.get("talks"):
                    items += [{"algo": "schedule", "rule": r, "talks": p["talks"]} for r in A.RULES]
    return items


def py(it):
    try:
        if it["algo"] == "greedy_fails":
            return A.greedy_fails(it["coins"], it["upto"])
        return A.run(it["algo"], it)
    except A.AlgoError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_algos_agree():
    items = corpus()
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_algos_runner.js")], input=json.dumps(items),
                                   capture_output=True, text=True, check=True).stdout)
    norm = lambda v: json.loads(json.dumps(v))  # noqa: E731  (floats/ints as JSON sees them)
    bad = [(it, py(it), j) for it, j in zip(items, js) if norm(py(it)) != j]
    assert not bad, bad[:3]


def test_lecture_facts():
    assert A.max_trace([8, 4, 11, 3, 10])["result"] == 11
    r = A.binary_search(19, [1, 2, 3, 5, 6, 7, 8, 10, 12, 13, 15, 16, 18, 19, 20, 22])
    assert r["location"] == 14 and len(r["mids"]) == 4
    b = A.bubble_sort([3, 2, 4, 1, 5])
    assert (b["comparisons"], b["swaps"]) == (10, 4) == (10, A.inversions([3, 2, 4, 1, 5]))
    assert A.string_match("eceyeye", "eye")["shifts"] == [2, 4]
    assert A.change([25, 10, 5, 1], 67)["total"] == 6
    assert A.change([25, 10, 1], 30)["total"] == 6 and A.optimal_change([25, 10, 1], 30)["total"] == 3
    assert A.greedy_fails([25, 10, 5, 1], 500) == []          # Teorema 1 on 1..500
