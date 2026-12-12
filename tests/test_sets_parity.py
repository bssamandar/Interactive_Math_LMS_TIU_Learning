"""lms/js/sets.js must agree with tools/lmslib/sets.py on every set expression the content uses
(widgets compute live in the browser, keys are computed at build time).
The corpus is neutral: it must not reuse the video-only (V-slide) test problems."""
import json
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]
import sys; sys.path.insert(0, str(ROOT / "tools"))  # noqa: E702
from lmslib import sets as S  # noqa: E402

ENV = {"U": "{0..12}", "A": "{0, 2, 4, 6, 8}", "B": "{1, 2, 3, 5, 8}", "C": "{3, 6, 9, 12}"}
EXPRS = ["A ∪ B", "A ∩ B ∩ C", "A − B", "B \\ A", "A ⊕ C", "A'", "(A ∩ C)'", "A' ∪ C'", "A − (B ∪ C)", "(A − B) − C",
         "A ∪ B ∩ C", "|A ⊕ B|", "|A| + 1 = 6", "A ∩ B ⊆ A", "C ⊂ C", "C ⊆ C", "3 ∈ C", "4 ∉ C", "{2, 8} = A ∩ B",
         "P({1, x})", "|P({1, 2, 3, 4})|", "P(∅)", "P({{∅}})", "{0, 1} × {p, q}", "{1} × {2} × {3, 4}", "(0, p) ∈ {0, 1} × {p, q}",
         "(p, 0) ∈ {0, 1} × {p, q}", "{x ∈ {-6..6} | x^2 ≤ 5}", "{x ∈ U | odd(x)}", "{x ∈ U | 4 | x}", "{∅, {∅}}", "|{a, {a}, {a, {a}}}|",
         "{b, a, b, c} = {c, a, b}", "{Toshkent, 3, z}", "{1, 2, .., 5}", "{(1, 2), (2, 1)}", "{{1, 2}, {2, 1}}", "∅ ⊆ A", "{∅} ⊆ A",
         "comp(A ∪ C)", "~B", "A cup B", "A cap C", "A & B", "A ^ B", "A * {z}", "{N, Z, Q}"]
BAD = ["A ∪", "{1, 2", "A'' '", "D ∪ A", "|A", "P(A) ∪ 3", "{x ∈ {a, b} | x > 1}", "A ⊆ 3", "{1..5000}"]
IDENT = [("(A ∪ B)'", "A' ∩ B'"), ("(A ∩ B)'", "A' ∪ B'"), ("A − B", "A ∩ B'"), ("A ⊕ B", "(A − B) ∪ (B − A)"),
         ("A ∪ (B ∩ C)", "(A ∪ B) ∩ (A ∪ C)"), ("A ∪ (B ∩ C)", "(A ∪ B) ∩ C"), ("A − (B − C)", "(A − B) − C"),
         ("A ∪ (A ∩ B)", "A"), ("A ∩ A'", "∅"), ("A ∪ A'", "U"), ("(A')'", "A"), ("A ⊕ A", "∅")]
VARS = [["A", "B"], ["A", "B", "C"]]


def corpus():
    items = [{"f": f, "env": ENV} for f in EXPRS] + [{"f": f, "env": ENV} for f in BAD]
    items += [{"f": a, "ident": b} for a, b in IDENT]
    items += [{"f": a, "env": ENV, "vars": v} for a, _ in IDENT for v in VARS if set(S.set_vars(a)) <= set(v)]
    for mod in sorted((ROOT / "content" / "modules").glob("M*")):
        comps = json.loads((mod / "interactive_components.json").read_text())["components"]
        for c in comps:
            cfg = c.get("config", {})
            if c["type"] not in ("venn-lab", "set-calculator"):
                continue
            env = cfg.get("sets") or {}
            for p in [cfg] + list(cfg.get("presets") or []):
                for k in ("expr", "compare"):
                    if isinstance(p.get(k), str) and p[k].strip():
                        items.append({"f": p[k], "env": {**env, **(p.get("sets") or {})}})
    return items


def py(it):
    try:
        if "ident" in it:
            return {"ident": S.identical(it["f"], it["ident"])}
        r = {"val": S.show(S.value(it["f"], it.get("env") or {}))}
        if "vars" in it:
            r["regions"] = S.regions(it["f"], it["vars"])
        return r
    except S.SetError:
        return {"error": "error"}


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_python_and_js_sets_agree():
    items = corpus()
    js = json.loads(subprocess.run(["node", str(ROOT / "tests" / "js_sets_runner.js")], input=json.dumps(items),
                                   capture_output=True, text=True, check=True).stdout)
    bad = [(it, py(it), j) for it, j in zip(items, js) if py(it) != j]
    assert not bad, bad[:3]


def test_basic_facts():
    assert S.show(S.value("P({{∅}})")) == "{∅, {{∅}}}"
    assert S.value("|{1, 2} × {p, q, r}|") == 6
    assert S.identical("(A ∪ B)'", "A' ∩ B'") and not S.identical("(A ∪ B)'", "A' ∪ B'")
    assert S.regions("A ⊕ B", ["A", "B"]) == ["10", "01"]
