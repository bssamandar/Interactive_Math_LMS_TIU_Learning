#!/usr/bin/env python3
"""Build one module package from authoring/<MOD>/*.yaml + original sources.

    python tools/build_module.py M01            # public package + restricted package
    python tools/build_module.py M01 --check    # build into a temp dir and only report

Inputs
  authoring/<MOD>/module.yaml, lessons.yaml, components.yaml, glossary.yaml
  restricted/sources/<MOD>/        original .tex/.pdf (never committed: repo is public)
  restricted/authoring/<MOD>/assessment.yaml   (test items + keys, never committed)

Outputs
  content/modules/<MOD>/           public package (spec §9 file list)
  restricted/build/<MOD>/          restricted package: full slide text of video-only
                                   frames, assessment with keys, control codes
"""
from __future__ import annotations

import argparse
import datetime as dt
import hashlib
import json
import re
import shutil
import subprocess
import sys
from pathlib import Path

import yaml

sys.path.insert(0, str(Path(__file__).resolve().parent))
from lmslib import logic as L  # noqa: E402
from lmslib import predlogic as PL
from lmslib import numexpr as NX  # noqa: E402
from lmslib import sets as ST
from lmslib import funcs as FN  # noqa: E402
from lmslib import algos as AL  # noqa: E402
from lmslib import growth as GR  # noqa: E402
from lmslib import modarith as MA  # noqa: E402
from lmslib import ntheory as NT  # noqa: E402
from lmslib import recursion as RC  # noqa: E402
from lmslib import relations as RL  # noqa: E402
from lmslib import graphs as GH  # noqa: E402
from lmslib.exercises import build_key  # noqa: E402
from lmslib.texlecture import convert_lecture  # noqa: E402
from lmslib.texslides import parse_slides  # noqa: E402

ROOT = Path(__file__).resolve().parent.parent


MOD_WIDGETS = ("divisibility-lab", "divmod-lab", "congruence-lab", "mod-clock", "power-cycle", "zm-table", "check-digit")


def _mod_widget_values(typ: str, p: dict) -> dict:
    """What a module-11 widget shows for its inputs (tools/lmslib/modarith.py = lms/js/modarith.js)."""
    if typ == "divisibility-lab":
        out = {"count": MA.count_multiples(p["n"], p["d"])}
        if p.get("a") is not None:
            out["divides"] = MA.divides(p["a"], p["b"])
        return out
    if typ == "divmod-lab":
        r = MA.divmod_(p["a"], p["d"])
        return {"q": r["q"], "r": r["r"], "trunc_r": MA.trunc(p["a"], p["d"])["r"]}
    if typ == "congruence-lab":
        if not 1 <= int(p["m"]) <= 24:
            raise MA.ModError("m: 1 … 24")
        return {"congruent": MA.congruent(p["a"], p["b"], p["m"]), "class_a": MA.divmod_(p["a"], p["m"])["r"]}
    if typ == "mod-clock":
        m = int(p.get("m", 24))
        if m not in (7, 12, 24) or not 0 <= int(p["start"]) < m:
            raise MA.ModError(f"mod-clock: m ∈ {{7, 12, 24}}, 0 ≤ start < m (got m={m}, start={p['start']})")
        return {"value": MA.clock(p["start"], p["delta"], m)}
    if typ == "power-cycle":
        c = MA.power_cycle(p["a"], p["m"])
        return {"value": MA.powmod(p["a"], p["k"], p["m"]), "period": c["period"], "pre": c["pre"]}
    if typ == "zm-table":
        if not 2 <= int(p["m"]) <= 20:
            raise MA.ModError("m: 2 … 20")
        return {"units": MA.units(p["m"]), "zero_divisors": MA.zero_divisors(p["m"])}
    if typ == "check-digit":
        ds = "".join(ch for ch in str(p["digits"]) if ch.isdigit() or ch in "xX")
        return {"check": MA.isbn10_check(ds)} if len(ds) == 9 else {"valid": MA.isbn10_valid(ds)}
    raise KeyError(typ)


NT_WIDGETS = ("base-converter", "bit-grouping", "binary-arith", "modexp-lab", "prime-sieve", "factor-lab", "euclid-lab", "prime-patterns")


def _nt_widget_values(typ: str, p: dict) -> dict:
    """What a module-12 widget shows for its inputs (tools/lmslib/ntheory.py = lms/js/ntheory.js)."""
    if typ == "base-converter":
        out = {}
        if p.get("n") is not None:
            out["digits"] = NT.to_base(p["n"], p["b"])["digits"]
        if p.get("s") is not None:
            out["value"] = NT.from_base(p["s"], p["from"])
        return out
    if typ == "bit-grouping":
        v = NT.from_base(p["s"], p.get("from", 2))
        return {"bin": NT.to_base(v, 2)["digits"], "oct": NT.to_base(v, 8)["digits"], "hex": NT.to_base(v, 16)["digits"]}
    if typ == "binary-arith":
        if p.get("op", "add") == "add":
            r = NT.bin_add(p["x"], p["y"])
            return {"value": r["sum"], "carries": r["carries"]}
        r = NT.bin_mul(p["x"], p["y"])
        return {"value": r["product"], "shifts": r["shifts"]}
    if typ == "modexp-lab":
        r = NT.modexp(p["b"], p["n"], p["m"])
        return {"value": r["value"], "mults": r["mults"]}
    if typ == "prime-sieve":
        if not 2 <= int(p["n"]) <= 200:
            raise NT.NTError("prime-sieve: n 2 … 200")
        r = NT.sieve(p["n"])
        return {"count": len(r["primes"]), "last_p": r["rounds"][-1]["p"] if r["rounds"] else None}
    if typ == "factor-lab":
        out = {"text": NT.factor(p["n"])["text"], "prime": NT.trial(p["n"])["prime"]}
        if p.get("m") is not None:
            out.update(gcd=NT.gcd(p["n"], p["m"]), lcm=NT.lcm(p["n"], p["m"]))
        return out
    if typ == "euclid-lab":
        e, z = NT.euclid(p["a"], p["b"]), NT.bezout(p["a"], p["b"])
        lo = min(abs(int(p["a"])), abs(int(p["b"])))
        return {"value": e["value"], "divisions": e["divisions"], "s": z["s"], "t": z["t"], "lame": 5 * len(str(lo)) if lo else None}
    if typ == "prime-patterns":
        mode, n = p.get("mode", "poly"), int(p["n"])
        if mode == "poly":
            if not 1 <= n <= 80:
                raise NT.NTError("prime-patterns poly: n 1 … 80")
            first = next((k for k in range(1, n + 1) if not NT.poly41(k)["prime"]), None)
            return {"first_composite": first}
        if mode == "goldbach":
            return {"count": NT.goldbach(n)["count"]}
        if mode == "twins":
            ps = NT.sieve(n)["primes"]
            return {"count": sum(1 for a, b in zip(ps, ps[1:]) if b - a == 2)}
        if mode == "mersenne":
            if not 2 <= n <= 39:
                raise NT.NTError("prime-patterns mersenne: p 2 … 39")
            return {"primes": [q for q in NT.sieve(n)["primes"] if NT.mersenne(q)["prime"]]}
        raise KeyError(mode)
    raise KeyError(typ)


REC_WIDGETS = ("rset-builder", "wff-checker", "tree-builder", "lex-grid", "call-tracer", "fib-tree", "merge-lab")


def _rec_widget_values(typ: str, p: dict) -> dict:
    """What a module-13 widget shows for its inputs (tools/lmslib/recursion.py = lms/js/recursion.js)."""
    if typ == "rset-builder":
        if p.get("mode", "numbers") == "strings":
            alpha = [a for a in re.split(r"[,\s]+", str(p.get("alphabet", "0, 1"))) if a]
            return RC.strings(len(alpha), p.get("steps", 3))
        r = RC.rset(p["base"], p["rule"], p.get("steps", 3), p.get("upto"))
        return {"count": r["count"], "elements": r["elements"], "member": (p["x"] in r["elements"]) if p.get("x") is not None else None}
    if typ == "wff-checker":
        r = RC.wff(p["text"], p.get("kind", "prop"))
        return {"wff": r["wff"], "steps": r["steps"], "depth": r["depth"], "left": r["left"]}
    if typ == "tree-builder":
        return RC.tree(p["text"])
    if typ == "lex-grid":
        return RC.amn(p["m"], p["n"])
    if typ == "call-tracer":
        algo = p.get("algo", "factorial")
        r = RC.run(algo, p)
        calls = r.get("calls", r.get("ncalls"))
        return {"value": r["value"], "calls": calls}
    if typ == "fib-tree":
        return RC.fib(p["n"])
    if typ == "merge-lab":
        if p.get("mode", "merge") == "merge":
            return RC.run("merge", p)
        return RC.run("mergesort", p)
    raise KeyError(typ)


REL_WIDGETS = ("relation-lab", "compose-lab", "eq-classes", "partition-lab", "congruence-classes")


def _rel_widget_values(typ: str, p: dict) -> dict:
    """What a module-14 widget shows for its inputs (tools/lmslib/relations.py = lms/js/relations.js)."""
    if typ == "relation-lab":
        return RL.run("props", p)
    if typ == "compose-lab":
        if p.get("mode", "compose") == "compose":
            return RL.run("compose", p)
        return RL.run("power", p)
    if typ == "eq-classes":
        r = RL.run("props", p)
        out = {"equivalence": r["equivalence"], "size": r["size"]}
        if r["equivalence"]:
            out["classes"] = RL.run("classes", p)["value"]
            out["count"] = RL.run("classes", p)["count"]
        else:
            c = RL.run("closure", {**p, "type": "e"})
            out["closure_classes"], out["added"] = c["classes"], c["added"]
        return out
    if typ == "partition-lab":
        return RL.run("partition", p)
    if typ == "congruence-classes":
        m = int(p["m"])
        if m < 2 or m > 12:
            raise RL.RelError("m 2 dan 12 gacha")
        out = {"classes": [RL.cong(r, m, p.get("lo", -8), p.get("hi", 11))["list"] for r in range(m)]}
        if p.get("a") is not None:
            out["rep"] = RL.cong(p["a"], m)["rep"]
        return out
    raise KeyError(typ)


GR_WIDGETS = ("graph-types", "precedence-graph", "tree-checker", "rooted-tree", "mary-tree")


def _gr_widget_values(typ: str, p: dict) -> dict:
    """What a module-15 widget shows for the inputs p (presets are self-contained)."""
    if typ == "graph-types":
        r = GH.run("classify", p)
        return {**r, "pairs": r["n"] * (r["n"] - 1) // 2}
    if typ == "precedence-graph":
        return GH.run("prec", p)
    if typ == "tree-checker":
        r = GH.run("tree", p)
        if p.get("u") is not None and p.get("v") is not None:
            r = {**r, "paths": GH.run("paths", p)["value"]}
        return r
    if typ == "rooted-tree":
        r = GH.run("rtree", p)
        if p.get("v") is not None:
            for w in ("children", "siblings", "ancestors", "descendants", "level") + (() if p["v"] == r["root"] else ("parent",)):
                r = {**r, w: GH.run("rel", {**p, "what": w})["value"]}
        return r
    if typ == "mary-tree":
        if p.get("mode", "mary") == "mary":
            return GH.run("mary", {k: v for k, v in p.items() if k in ("m", "n", "i", "l")})
        out = {"max_leaves": GH.run("leaf_bound", p)["value"]}
        if int(p["m"]) >= 2:
            out["min_height"] = GH.run("min_height", p)["value"]
        return out
    raise KeyError(typ)


def _frac(v):
    """1/4 or 0.25 or 3 (YAML) → float-able number."""
    from fractions import Fraction
    return Fraction(str(v))
PIPELINE = ["SOURCE_INVENTORY", "SOURCE_ALIGNMENT", "VIDEO_TRANSCRIPTION", "SLIDE_MAPPING", "SEMANTIC_SEGMENTATION",
            "VIDEO_CUT_MANIFEST", "VIDEO_PROCESSING", "MICROLESSON_DESIGN", "INTERACTIVE_EXERCISES", "ASSESSMENT",
            "MATHEMATICAL_VALIDATION", "PEDAGOGICAL_REVIEW", "LMS_STAGING", "FINAL_APPROVAL", "PRODUCTION_RELEASE"]
LEVELS = ["identify", "apply", "solve", "error_analysis", "transfer"]


def dump(path: Path, obj) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def sha256(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest()


def norm(s: str) -> str:
    s = s.replace("’", "'").replace("‘", "'").replace("`", "'").replace("ʻ", "'").replace("ʼ", "'")
    s = s.replace("*", "")
    return re.sub(r"\s+", " ", s).strip()


# ------------------------------------------------------------------ lecture slicing
def section_text(md: str, sec_id: str) -> str:
    m = re.search(r'^(#+) .*<a id="' + re.escape(sec_id) + r'"></a>\s*$', md, re.M)
    if not m:
        raise KeyError(sec_id)
    level = len(m.group(1))
    rest = md[m.end():]
    nxt = re.search(r"^#{1,%d} " % level, rest, re.M)
    return rest[: nxt.start()] if nxt else rest


def paragraph(md: str, ref: str) -> str:
    sec, prefix = ref.split("::", 1)
    body = section_text(md, sec)
    paras = [p.strip() for p in re.split(r"\n\s*\n", body) if p.strip()]
    hits = [p for p in paras if norm(p).startswith(norm(prefix))]
    if len(hits) != 1:
        raise KeyError(f"paragraph {ref!r}: {len(hits)} matches")
    return hits[0]


def block(md: str, bid: str) -> str:
    anchor = f'<a id="{bid}"></a>'
    i = md.find(anchor)
    if i < 0:
        raise KeyError(bid)
    rest = md[i + len(anchor):].lstrip("\n")
    lines = rest.split("\n")
    if lines[0].startswith("> "):                          # definition (quote block)
        out = []
        for ln in lines:
            if ln.startswith(">"):
                out.append(ln)
            else:
                break
        return "\n".join(out).strip()
    j = rest.find("\n---")
    k = rest.find('<a id="', 1)
    end = min(x for x in (j, k, len(rest)) if x >= 0)
    if "-FIG-" in bid:                                     # figures: caption line only (drawing is an SVG)
        return lines[0]
    if "-TAB-" in bid:                                     # tables: caption + the table rows, verbatim
        out, started = [lines[0]], False
        for ln in lines[1:]:
            if ln.startswith("|"):
                started = True
                out.append(ln)
            elif started or ln.strip():
                break
            else:
                out.append(ln)
        return "\n".join(out).strip()
    return rest[:end].strip()


# ------------------------------------------------------------------ main build
def build(mod: str, out_root: Path, restricted_root: Path) -> dict:
    A = ROOT / "authoring" / mod
    meta = yaml.safe_load((A / "module.yaml").read_text(encoding="utf-8"))
    lessons_src = yaml.safe_load((A / "lessons.yaml").read_text(encoding="utf-8"))
    comps_src = yaml.safe_load((A / "components.yaml").read_text(encoding="utf-8")) or {}
    gloss_src = yaml.safe_load((A / "glossary.yaml").read_text(encoding="utf-8")) or []
    extra_lesson = A / "math_notes.yaml"
    math_notes = yaml.safe_load(extra_lesson.read_text(encoding="utf-8")) if extra_lesson.exists() else []
    # findings about video-only slides live only in the restricted folder (the repo is public)
    public_restricted = [n["id"] for n in math_notes if n.get("restricted")]
    rnotes = ROOT / "restricted" / "authoring" / mod / "math_notes.yaml"
    if rnotes.exists():
        math_notes += [dict(n, restricted=True) for n in (yaml.safe_load(rnotes.read_text(encoding="utf-8")) or [])]
    errata = _load_errata(mod)
    src_dir = ROOT / "restricted" / "sources" / mod
    rauth = ROOT / "restricted" / "authoring" / mod / "assessment.yaml"
    dialect = meta.get("dialect", "logic")

    out = out_root / mod
    rout = restricted_root / mod
    for d in ["original", "videos", "subtitles", "presentations", "illustrations", "interactive", "assessments"]:
        (out / d).mkdir(parents=True, exist_ok=True)

    qa = {"module": mod, "generated": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
          "checks": [], "errors": [], "warnings": [], "missing_content": [], "limitations": []}

    def check(name, ok, detail=""):
        qa["checks"].append({"check": name, "status": "pass" if ok else "fail", "detail": detail})
        if not ok:
            qa["errors"].append(f"{name}: {detail}")
    check("public math_notes.yaml has no restricted (video-only) findings", not public_restricted,
          f"move to restricted/authoring/{mod}/math_notes.yaml: {public_restricted}")

    # ---- sources ----------------------------------------------------------
    srcs = meta["sources"]
    inventory = []
    for role, fname in srcs.items():
        entry = {"role": role, "file": fname, "present": False}
        if fname and (src_dir / fname).exists():
            p = src_dir / fname
            entry.update(present=True, bytes=p.stat().st_size, sha256=sha256(p), stored="restricted/sources/" + mod + "/" + fname)
        elif fname:
            entry["note"] = "declared but not found in restricted/sources"
        else:
            entry["note"] = "not supplied by the owner yet"
            qa["missing_content"].append({"what": role, "impact": _impact(role)})
        inventory.append(entry)

    slides_tex = (src_dir / srcs["slides_tex"]).read_text(encoding="utf-8")
    lecture_tex = (src_dir / srcs["lecture_tex"]).read_text(encoding="utf-8")
    # owner-approved corrections of mathematical errors (authoring/<MOD>/errata.yaml,
    # restricted/authoring/<MOD>/errata.yaml for video-only slides). The originals stay
    # untouched; corrected copies go to restricted/sources/<MOD>/tuzatilgan/.
    lecture_tex = _apply_errata(lecture_tex, errata, "lecture_tex", check)
    slides_tex = _apply_errata(slides_tex, errata, "slides_tex", check)
    for target, text in (("lecture_tex", lecture_tex), ("slides_tex", slides_tex)):
        if any(e["target"] == target for e in errata):
            (src_dir / "tuzatilgan").mkdir(exist_ok=True)
            (src_dir / "tuzatilgan" / srcs[target]).write_text(text, encoding="utf-8")
    fixed = {e["id"]: e for e in errata}
    for n in math_notes:
        if n["id"] in fixed:
            n["status"] = "fixed"
            n["fix"] = fixed[n["id"]]["why"]
    deck = parse_slides(slides_tex, mod)
    frames = deck["frames"]
    fmap = {f["video_frame"]: f for f in frames if f["video_frame"]}
    md, lix = convert_lecture(lecture_tex, mod)
    lecture_ids = {x["id"] for k in ("sections", "definitions", "examples", "tables", "figures", "exercises") for x in lix[k]}
    lecture_ids |= set(re.findall(r'^# .*<a id="([^"]+)"></a>', md, re.M))     # chapter anchors (…-L-CH3)

    # rendered-deck verification (page count of the video build)
    pdf_pages = None
    if srcs.get("slides_pdf") and (src_dir / srcs["slides_pdf"]).exists():
        info = subprocess.run(["pdfinfo", str(src_dir / srcs["slides_pdf"])], capture_output=True, text=True).stdout
        pdf_pages = int(re.search(r"Pages:\s+(\d+)", info).group(1))
    elif srcs.get("slides_text") and (src_dir / srcs["slides_text"]).exists():
        txt = (src_dir / srcs["slides_text"]).read_text(encoding="utf-8")
        footers = len(re.findall(r"Samiyevich \d+\s*$", txt, re.M))
        plain = sum(1 for f in frames if f["video_frame"] and (f["kind"] == "section_divider" or (f.get("options") or "").startswith("plain")))
        pdf_pages = footers + plain
    if pdf_pages is not None:
        check("slides: overlay pages of the video build match the rendered deck", pdf_pages == deck["video_pages"],
              f"parsed {deck['video_pages']} pages, rendered deck has {pdf_pages}")

    # ---- segments ----------------------------------------------------------
    segs = meta["segments"]
    covered = set()
    seg_of_frame = {}
    for s in segs:
        a, b = s["frames"]
        for n in range(a, b + 1):
            check(f"segment {s['id']}: frame S{n:02d} exists", n in fmap)
            if n in covered:
                qa["errors"].append(f"frame S{n:02d} is in two segments")
            covered.add(n)
            seg_of_frame[n] = s["id"]
        for ref in s.get("lecture", []):
            check(f"segment {s['id']}: lecture ref {ref} exists", ref in lecture_ids)
    missing_frames = sorted(set(fmap) - covered)
    check("every slide frame belongs to exactly one segment", not missing_frames, f"unassigned: {missing_frames}")

    # concept order: what is taught up to each segment
    taught_upto, acc = {}, set()
    for s in segs:
        acc |= set(s.get("teaches", []))
        taught_upto[s["id"]] = set(acc)
        for c in s.get("teaches", []):
            check(f"concept {c} declared", c in meta["concepts"])

    # ---- slide ↔ lecture example/definition alignment (automatic) -----------
    ex_map = meta.get("slide_example_map", {})
    slide_links = []
    for f in frames:
        for bx in f["boxes"]:
            lab = (bx.get("label") or "").strip()
            target = None
            if bx["type"] == "misol" and lab:
                m3 = re.fullmatch(r"(\d+)\.(\d+)\.(\d+)", lab)
                if m3:
                    target = f"{mod}-L-EX-{m3.group(1)}.{m3.group(2)}-{int(m3.group(3)):02d}"
                elif lab.isdigit() and f.get("section"):
                    secl = ex_map.get(str(f["section"]["number"]))
                    if secl:
                        target = f"{mod}-L-EX-{secl}-{int(lab):02d}"
            if target:
                slide_links.append({"slide": f["id"], "box": bx["heading"], "lecture": target, "exists": target in lecture_ids})
    for sl in slide_links:
        if not sl["exists"]:
            qa["warnings"].append(f"slide {sl['slide']} {sl['box']} → {sl['lecture']} not found in lecture")

    # ---- components -----------------------------------------------------------
    components = []
    for cid, c in comps_src.items():
        components.append({"id": cid, **c})
        dump(out / "interactive" / f"{cid}.json", {"id": cid, **c})
        for e in c.get("config", {}).get("presets", []) if isinstance(c.get("config", {}).get("presets"), list) else []:
            fs = (e.get("formulas") or ([e["def"]] if "def" in e else [])) if isinstance(e, dict) else [e]
            for fml in fs:
                try:
                    L.parse(fml, c["config"].get("dialect", dialect))
                except L.LogicSyntaxError as err:
                    qa["errors"].append(f"component {cid}: preset {fml!r}: {err}")
        if c["type"] in ("quantifier-lab", "nested-quantifiers", "predicate-world", "negation-stepper"):
            cfg = c["config"]
            allowed = {"quantifier-lab": {cfg.get("var", "x")}, "nested-quantifiers": {"x", "y"}}.get(c["type"], set())
            fs = [cfg[k] for k in ("def", "initial") if isinstance(cfg.get(k), str)] + [f.get("formula", f) if isinstance(f, dict) else f for f in cfg.get("formulas", [])]
            fs += [p["def"] if isinstance(p, dict) else p for p in cfg.get("presets", [])]
            for fml in fs:
                try:
                    extra = set(PL.free_vars(fml)) - allowed
                    if extra:
                        qa["errors"].append(f"component {cid}: {fml!r} has unbound variables {sorted(extra)}")
                    if c["type"] == "predicate-world":
                        unknown = set(PL.signature(fml)["preds"]) - {p["name"] for p in cfg["predicates"]}
                        if unknown:
                            qa["errors"].append(f"component {cid}: {fml!r} uses undeclared predicates {sorted(unknown)}")
                except PL.PredSyntaxError as err:
                    qa["errors"].append(f"component {cid}: {fml!r}: {err}")
            for f in cfg.get("formulas", []):
                if isinstance(f, dict) and "expect" in f:
                    world = {p["name"]: (lambda s: lambda i: i in s)(set(cfg.get("initial", {}).get(p["name"], []))) for p in cfg["predicates"]}
                    got = PL.evaluate(f["formula"], list(range(len(cfg["individuals"]))), world)
                    check(f"component {cid}: {f['formula']} is {f['expect']} in the initial world", got == f["expect"])
        if c["type"] in ("conjecture-tester", "induction-lab"):
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                v = p_.get("var", cfg.get("var", "n"))
                try:
                    for k in ("claim", "show", "lhs", "rhs"):
                        if isinstance(p_.get(k), str) and p_[k].strip():
                            extra = set(NX.free_vars(p_[k])) - {v}
                            if extra:
                                qa["errors"].append(f"component {cid}: {p_[k]!r} has variables {sorted(extra)} besides {v}")
                    lo, hi = p_.get("from", cfg.get("from", 0)), p_.get("to", cfg.get("to", 20))
                    vals = NX.holds_range(p_["claim"], v, lo, hi)
                    if c["type"] == "induction-lab" and isinstance(p_.get("lhs"), str) and isinstance(p_.get("rhs"), str):
                        # the claim shown must be "lhs ? rhs" for the table to make sense
                        NX.evaluate(p_["lhs"], {v: lo}), NX.evaluate(p_["rhs"], {v: lo})
                    if "expect_first_false" in p_:
                        check(f"component {cid}: first counterexample of {p_['claim']} is {p_['expect_first_false']}",
                              NX.first_false(p_["claim"], v, lo, hi) == p_["expect_first_false"])
                    if "expect_least_base" in p_:
                        check(f"component {cid}: least base of {p_['claim']} is {p_['expect_least_base']}",
                              NX.least_base(p_["claim"], v, lo, hi) == p_["expect_least_base"])
                    if "expect_all" in p_:
                        check(f"component {cid}: {p_['claim']} holds on [{lo}, {hi}] = {p_['expect_all']}", all(vals) == p_["expect_all"])
                except NX.NumError as err:
                    qa["errors"].append(f"component {cid}: {p_.get('claim')!r}: {err}")
        if c["type"] in ("venn-lab", "set-calculator"):
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                env = {**(cfg.get("sets") or {}), **(p_.get("sets") or {})}
                for k in ("expr", "compare"):
                    if not (isinstance(p_.get(k), str) and p_[k].strip()):
                        continue
                    try:
                        if c["type"] == "venn-lab":
                            extra = set(ST.set_vars(p_[k])) - set(cfg["names"])
                            if extra:
                                qa["errors"].append(f"component {cid}: {p_[k]!r} uses sets {sorted(extra)} not drawn")
                            ST.regions(p_[k], cfg["names"])
                        if env:
                            ST.value(p_[k], env)
                    except ST.SetError as err:
                        qa["errors"].append(f"component {cid}: {p_[k]!r}: {err}")
                if "expect" in p_:
                    got = ST.show(ST.value(p_["expr"], env))
                    want = ST.show(ST.value(p_["expect"], env))
                    check(f"component {cid}: {p_['expr']} = {want}", got == want)
                if "expect_identical" in p_:
                    check(f"component {cid}: {p_['expr']} = {p_['compare']} is an identity: {p_['expect_identical']}",
                          ST.identical(p_["expr"], p_["compare"]) == p_["expect_identical"])
        if c["type"] == "function-mapper":
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                A_, B_ = [str(x) for x in p_.get("A", [])], [str(x) for x in p_.get("B", [])]
                if not A_ or not B_:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: A and B must be non-empty")
                    continue
                m = {str(k): str(v) for k, v in (p_.get("map") or {}).items()}
                bad = [k for k in m if k not in A_] + [v for v in m.values() if v not in B_]
                if bad:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: map uses {bad} outside A/B")
                if p_.get("C"):
                    fm = {str(k): str(v) for k, v in (p_.get("f") or {}).items()}
                    bad = [k for k in fm if k not in B_] + [v for v in fm.values() if v not in [str(x) for x in p_["C"]]]
                    if bad:
                        qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: f uses {bad} outside B/C")
                if p_.get("S") and set(map(str, p_["S"])) - set(A_):
                    qa["errors"].append(f"component {cid}: S is not a subset of A")
                if "expect" in p_:
                    got = FN.props(A_, B_, m)
                    check(f"component {cid}: {p_.get('label')} has properties {p_['expect']}",
                          all(got[k] == v for k, v in p_["expect"].items()))
        if c["type"] in ("algo-tracer", "string-matcher", "greedy-change", "lecture-scheduler"):
            cfg = c["config"]
            algo_of = {"string-matcher": "match", "greedy-change": "change", "lecture-scheduler": "schedule"}
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {**{k: v for k, v in cfg.items() if k not in ("presets", "label")}, **p_}
                algo = inp.get("mode") if c["type"] == "algo-tracer" else algo_of[c["type"]]
                try:
                    if c["type"] == "algo-tracer" and algo not in ("max", "linear", "binary", "bubble", "insertion"):
                        raise AL.AlgoError(f"unknown mode {algo}")
                    got = AL.run(algo, inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                    if c["type"] == "lecture-scheduler" and "expect_rules" in p_:
                        for r, n_ in p_["expect_rules"].items():
                            got_n = len(AL.schedule(inp["talks"], r))
                            check(f"component {cid}: {p_.get('label')}: rule {r} picks {n_}", got_n == n_, f"engine {got_n}")
                    if c["type"] == "greedy-change" and "expect_fails_upto_200" in p_:
                        check(f"component {cid}: {p_.get('label')}: greedy is optimal on 1..200 = {not p_['expect_fails_upto_200']}",
                              bool(AL.greedy_fails(inp["coins"], 200)) == p_["expect_fails_upto_200"])
                except (AL.AlgoError, KeyError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in ("growth-lab", "witness-tester"):
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                try:
                    if c["type"] == "growth-lab":
                        fs = [f if isinstance(f, str) else f["f"] for f in (p_.get("functions") or [])]
                        for f in fs:
                            GR.value(f, 2)
                        if p_.get("expect_increasing"):
                            check(f"component {cid}: {p_.get('label', 'config')}: functions listed from slowest to fastest",
                                  GR.strictly_increasing_order(fs))
                    else:
                        if not (p_.get("f") and p_.get("g")):
                            continue
                        r = GR.witness_holds(p_["f"], p_["g"], float(_frac(p_["C"])), float(_frac(p_["k"])), p_.get("rel", cfg.get("rel", "O")))
                        if "expect_holds" in p_:
                            check(f"component {cid}: {p_.get('label', 'config')}: witnesses hold = {p_['expect_holds']}", r["holds"] == p_["expect_holds"])
                except (GR.GrowthError, KeyError, ValueError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in MOD_WIDGETS:
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {**{k: v for k, v in cfg.items() if k not in ("presets", "label", "expect")}, **p_}
                try:
                    got = _mod_widget_values(c["type"], inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                except (MA.ModError, KeyError, TypeError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in NT_WIDGETS:
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {**{k: v for k, v in cfg.items() if k not in ("presets", "label", "expect")}, **p_}
                try:
                    got = _nt_widget_values(c["type"], inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                except (NT.NTError, KeyError, TypeError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in REC_WIDGETS:
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {**{k: v for k, v in cfg.items() if k not in ("presets", "label", "expect")}, **p_}
                try:
                    got = _rec_widget_values(c["type"], inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                except (RC.RecError, KeyError, TypeError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in REL_WIDGETS:
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {**{k: v for k, v in cfg.items() if k not in ("presets", "label", "expect")}, **p_}
                if p_ is not cfg:
                    # a preset gives either pairs, a rule or a matrix: drop the config's other relation inputs
                    for k in ("R", "rule", "matrix"):
                        if k in cfg and k not in p_ and any(x in p_ for x in ("R", "rule", "matrix")):
                            inp.pop(k, None)
                try:
                    got = _rel_widget_values(c["type"], inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                except (RL.RelError, KeyError, TypeError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in GR_WIDGETS:
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                inp = {k: v for k, v in p_.items() if k not in ("presets", "label", "expect", "extra")}
                try:
                    got = _gr_widget_values(c["type"], inp)
                    for k, v in (p_.get("expect") or {}).items():
                        check(f"component {cid}: {p_.get('label', 'config')}: {k} = {v}", got.get(k) == v, f"engine {got.get(k)}")
                except (GH.GraphError, KeyError, TypeError, ValueError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] in ("floor-ceil", "sequence-lab", "sum-lab"):
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                try:
                    if c["type"] == "floor-ceil":
                        if p_.get("x") is not None:
                            NX.evaluate(str(p_["x"]))
                        if p_.get("identity"):
                            node = NX.parse(p_["identity"])
                            extra = set(NX.free_vars(node)) - {"x", "y"}
                            if extra:
                                qa["errors"].append(f"component {cid}: identity uses {sorted(extra)}")
                            if "expect_holds" in p_:
                                from fractions import Fraction as _Fr
                                xs = [_Fr(k, 12) for k in range(-36, 37)]
                                ys = xs[::3] if "y" in NX.free_vars(node) else [None]
                                holds = all(NX.evaluate(node, {"x": x} if y is None else {"x": x, "y": y}) for x in xs for y in ys)
                                check(f"component {cid}: {p_['identity']} holds on the grid = {p_['expect_holds']}", holds == p_["expect_holds"])
                    elif c["type"] == "sequence-lab":
                        st, cnt = int(p_.get("start", cfg.get("start", 0))), int(p_.get("count", cfg.get("count", 10)))
                        seq = FN.sequence(p_["rule"], p_["init"], st, cnt)
                        if "expect_terms" in p_:
                            check(f"component {cid}: first terms of {p_['rule']}", [NX.value(str(t)) for t in seq[:len(p_["expect_terms"])]] == p_["expect_terms"])
                        if p_.get("closed") and "expect_closed" in p_:
                            check(f"component {cid}: closed form {p_['closed']} matches {p_['rule']} = {p_['expect_closed']}",
                                  FN.closed_matches(p_["rule"], p_["init"], p_["closed"], st, cnt) == p_["expect_closed"])
                    else:
                        v = cfg.get("var", "k")
                        tot = NX.value(f"sum({v}, {p_['from']}, {p_['to']}, {p_['body']})")
                        if "expect" in p_:
                            check(f"component {cid}: Σ {p_['body']} ({p_['from']}..{p_['to']}) = {p_['expect']}", tot == p_["expect"])
                        if p_.get("closed") and "expect_closed" in p_:
                            cv = NX.value(p_["closed"], {"n": p_["to"], "m": p_["from"]})
                            check(f"component {cid}: closed form {p_['closed']} = sum: {p_['expect_closed']}", (cv == tot) == p_["expect_closed"])
                except (NX.NumError, FN.FuncError, KeyError) as err:
                    qa["errors"].append(f"component {cid}: {p_.get('label', 'config')}: {err}")
        if c["type"] == "inclusion-exclusion":
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                if "expect_union" in p_:
                    check(f"component {cid}: |A ∪ B| = {p_['a']} + {p_['b']} − {p_['ab']} = {p_['expect_union']}",
                          p_["a"] + p_["b"] - p_["ab"] == p_["expect_union"])
                ok = 0 <= p_["ab"] <= min(p_["a"], p_["b"]) and ("total" not in p_ or p_["a"] + p_["b"] - p_["ab"] <= p_["total"])
                check(f"component {cid}: counts {p_.get('label', '')} are consistent", ok)
        if c["type"] == "pigeonhole":
            cfg = c["config"]
            for p_ in [cfg] + list(cfg.get("presets") or []):
                if "expect" in p_:
                    check(f"component {cid}: ⌈{p_['n']}/{p_['k']}⌉ = {p_['expect']}", -(-p_["n"] // p_["k"]) == p_["expect"])
        if c["type"] in ("karnaugh-map", "quine-mccluskey"):
            cfg = c["config"]
            for fml in [cfg.get("initial")] if cfg.get("initial") else []:
                try:
                    extra = set(L.variables(L.parse(fml, "boolean"))) - set(cfg["variables"])
                    if extra:
                        qa["errors"].append(f"component {cid}: initial uses variables {sorted(extra)} not in config")
                except L.LogicSyntaxError as err:
                    qa["errors"].append(f"component {cid}: initial {fml!r}: {err}")
            n = len(cfg["variables"])
            if c["type"] == "karnaugh-map" and not 2 <= n <= 4:
                qa["errors"].append(f"component {cid}: karnaugh-map supports 2–4 variables")
            if any(not 0 <= m < 2 ** n for m in cfg.get("dont_care", [])):
                qa["errors"].append(f"component {cid}: dont_care minterm out of range")
        if c["type"] == "circuit-sim":
            cfg = c["config"]
            for o in (cfg.get("outputs") or [{"id": cfg["output"], "expected_formula": cfg.get("expected_formula", "")}]):
                check(f"component {cid}: circuit output {o['id']} computes expected formula",
                      _circuit_equivalent(cfg, o["id"], o.get("expected_formula", "")), o.get("expected_formula", ""))
    comp_ids = {c["id"] for c in components}

    # ---- lessons, exercises -------------------------------------------------
    lessons, exercises, restricted_lessons = [], [], []
    level_count = {lv: 0 for lv in LEVELS}
    for order, s in enumerate(segs, 1):
        sid = s["id"]
        src = lessons_src.get(sid)
        if src is None:
            qa["errors"].append(f"no lesson authored for {sid}")
            continue
        lid = sid.replace("-SEG-", "-ML-")
        a, b = s["frames"]
        frame_list = [fmap[n] for n in range(a, b + 1) if n in fmap]
        video_only = bool(s.get("video_only"))
        parts = []
        theory_items = []
        th = src.get("theory") or {}
        # theory keys are applied in authoring order: paragraphs / blocks, optionally repeated
        # as paragraphs_after / blocks_after to interleave lecture text and blocks.
        for key, refs in th.items():
            for ref in refs or []:
                try:
                    if key.startswith("paragraphs"):
                        theory_items.append({"ref": ref.split("::")[0], "origin": "lecture_verbatim", "markdown": paragraph(md, ref)})
                    elif key.startswith("blocks"):
                        theory_items.append({"ref": ref, "origin": "lecture_verbatim", "markdown": block(md, ref)})
                    else:
                        qa["errors"].append(f"{lid}: unknown theory key {key}")
                        break
                except KeyError as e:
                    qa["errors"].append(f"{lid}: {e}")
        if not video_only:
            if not theory_items and not src.get("worked_example"):
                qa["warnings"].append(f"{lid}: no lecture text for this segment (slide-only content)")
            parts.append({"kind": "theory", "items": theory_items})
        slides_part = []
        for f in frame_list:
            ent = {"id": f["id"], "title": f["title"], "video_only": f["video_only"],
                   "student_pdf_frame": f["student_frame"], "image": None}
            img = slide_image(out, f["id"])
            if img and not f["video_only"]:
                ent["image"] = img
            slides_part.append(ent)
        parts.append({"kind": "slides", "frames": slides_part})
        parts.append({"kind": "video", "video_id": f"{mod}-VID-{sid.split('-')[-1]}", "status": "pending_owner_upload"})
        if src.get("formulas"):
            fl = []
            for fo in src["formulas"]:
                if "check" in fo:
                    c_ = fo["check"]
                    if "num_a" in c_:        # algebraic identity, checked at sample points (numexpr)
                        ok = NX.identical(c_["num_a"], c_["num_b"], c_.get("vars"))
                    elif "set_a" in c_:      # set identity, checked by membership tables (sets)
                        ok = ST.identical(c_["set_a"], c_["set_b"])
                    elif "set_claim" in c_:  # claim about concrete sets
                        ok = ST.value(c_["set_claim"], c_.get("env")) is True
                    elif "growth_f" in c_:   # f = O / Ω / Θ (g), decided numerically (growth)
                        from lmslib.exercises import growth_claim
                        ok = growth_claim(c_["growth_f"], c_["growth_g"], c_.get("rel", "O"))
                    elif "witness_f" in c_:  # |f| ≤ C|g| (or ≥) for x > k, sampled (growth)
                        ok = GR.witness_holds(c_["witness_f"], c_["witness_g"], float(_frac(c_["C"])), float(_frac(c_["k"])), c_.get("rel", "O"))["holds"]
                    elif "claim" in c_:      # numeric claim on a range of n
                        ok = all(NX.holds_range(c_["claim"], c_.get("var", "n"), c_["from"], c_["to"]))
                    else:
                        ok = L.equivalent(c_["a"], c_["b"], dialect)
                    check(f"{lid}: formula '{fo['label']}' is verified by the engine", ok)
                fl.append({"latex": fo["latex"], "label": fo["label"], "origin": "authored_from_source",
                           "engine_verified": "check" in fo})
            parts.append({"kind": "formulas", "items": fl})
        if src.get("worked_example"):
            wid = src["worked_example"]
            try:
                parts.append({"kind": "worked_example", "ref": wid, "origin": "lecture_verbatim", "markdown": block(md, wid),
                              "slides": [sl["slide"] for sl in slide_links if sl["lecture"] == wid]})
            except KeyError:
                qa["errors"].append(f"{lid}: worked example {wid} not found")
        if src.get("components"):
            for cid in src["components"]:
                check(f"{lid}: component {cid} defined", cid in comp_ids)
            parts.append({"kind": "interactive", "components": src["components"]})
        ex_ids = []
        for ex in src.get("exercises", []) or []:
            eid = f"{lid}-{ex['id']}"
            key, errs = build_key(ex, dialect)
            for e in errs:
                qa["errors"].append(f"{eid}: {e}")
            req = set(ex.get("requires", []))
            untaught = req - taught_upto[sid] - set(meta.get("prior_concepts", []))
            check(f"{eid}: requires only concepts taught so far", not untaught, f"untaught: {sorted(untaught)}")
            if ex.get("level") in level_count:
                level_count[ex["level"]] += 1
            else:
                qa["errors"].append(f"{eid}: unknown level {ex.get('level')}")
            item = {k: v for k, v in ex.items() if k not in ("id", "check")}
            item.update({"id": eid, "lesson_id": lid, "key": key, "origin": "authored",
                         "engine_validated": ex["type"] in ("truth_table", "parenthesize", "formula_input", "bitwise", "assignment",
                                                            "assignment_value", "equivalence_chain", "order_steps") or bool(ex.get("check")),
                         "source_refs": [f["id"] for f in frame_list] + list(s.get("lecture", []))})
            exercises.append(item)
            ex_ids.append(eid)
        n_ex = len(ex_ids)
        if not video_only and not (2 <= n_ex <= 4):
            qa["warnings"].append(f"{lid}: {n_ex} exercises (standard: 2–4)")
        if ex_ids:
            parts.append({"kind": "exercises", "ids": ex_ids})
        parts.append({"kind": "summary", "origin": "authored", "text": src.get("summary", "")})
        lesson = {
            "id": lid, "segment_id": sid, "order": order, "title": s["title"], "video_only": video_only,
            "objective": src.get("objective"), "learning_outcomes": s.get("objectives", []),
            "concepts": s.get("teaches", []), "slide_range": [f"{mod}-S{a:02d}", f"{mod}-S{b:02d}"],
            "parts": parts, "notes_for_reviewers": src.get("slides_note"),
        }
        if video_only:
            lesson["student_instructions"] = src.get("student_instructions")
        lessons.append(lesson)
    for i, l in enumerate(lessons):
        l["parts"].append({"kind": "next", "lesson_id": lessons[i + 1]["id"] if i + 1 < len(lessons) else None})

    # ---- assessment -----------------------------------------------------------
    blueprint = {"module": mod, "status": "restricted_items", "items": []}
    restricted_assessment = None
    if rauth.exists():
        ra = yaml.safe_load(rauth.read_text(encoding="utf-8"))
        items = []
        for it in ra["items"]:
            key, errs = build_key(it, dialect)
            for e in errs:
                qa["errors"].append(f"assessment {it['id']}: {e}")
            items.append({**{k: v for k, v in it.items() if k != "check"}, "key": key})
            blueprint["items"].append({"id": f"{mod}-AS-{it['id']}", "type": it["type"], "points": it.get("points", 1),
                                       "source_slide": it["source"]["slide"], "band": it["source"].get("band")})
        restricted_assessment = {"module": mod, "settings": ra.get("settings"), "control_codes": ra.get("control_codes"),
                                 "items": [{**x, "id": f"{mod}-AS-{x['id']}"} for x in items]}
        blueprint["settings"] = ra.get("settings")
        blueprint["note"] = ("Savollar matni va kalitlari ochiq repozitoriyda saqlanmaydi (V-slaydlar test manbasi). "
                             "To'liq fayl: restricted/build/" + mod + "/assessment.json")
        check("assessment: every item recomputed by the engine", True, f"{len(items)} items")
    else:
        qa["missing_content"].append({"what": "assessment (restricted/authoring/<MOD>/assessment.yaml)", "impact": "no thematic test"})

    # ---- public slides manifest (video-only frames redacted) -------------------
    pub_frames = []
    for f in frames:
        pf = {k: v for k, v in f.items() if k != "tex_line"}
        pf["segment_id"] = seg_of_frame.get(f["video_frame"])
        img = slide_image(out, f["id"])
        pf["image"] = img if img and not f["video_only"] else None
        if f["video_only"]:
            pf.update({"text": None, "boxes": [{"type": b["type"], "heading": b["heading"].split(" — ")[0]} for b in f["boxes"]],
                       "control_codes": ["<restricted>"] * len(f["control_codes"]), "redacted": True})
        pub_frames.append(pf)
    slides_manifest = {"module": mod, "source": srcs["slides_tex"], "numbering": "video build (\\videotrue); student_frame = \\videofalse build",
                       "video_pages": deck["video_pages"], "student_pages": deck["student_pages"],
                       "rendered_deck_pages": pdf_pages, "frames": pub_frames, "slide_lecture_links": slide_links}

    # ---- alignment -------------------------------------------------------------
    used = set()
    for s in segs:
        used |= set(s.get("lecture", []))
    for l in lessons:
        for p in l["parts"]:
            if p["kind"] == "theory":
                used |= {i["ref"] for i in p["items"]}
            if p["kind"] == "worked_example":
                used.add(p["ref"])
    unmapped = sorted(x["id"] for k in ("definitions", "examples") for x in lix[k] if x["id"] not in used)
    if unmapped:
        qa["warnings"].append(f"lecture definitions/examples not linked to any segment: {unmapped}")
    alignment = {"module": mod, "segments": [], "lecture_index": lix, "slide_lecture_links": slide_links,
                 "unmapped_lecture_blocks": unmapped,
                 "slide_only_content": [{"segment": l["segment_id"], "note": l["notes_for_reviewers"]} for l in lessons if l.get("notes_for_reviewers")]}
    for s, l in zip(segs, lessons):
        alignment["segments"].append({
            "segment_id": s["id"], "lesson_id": l["id"], "title": s["title"],
            "slides": [f"{mod}-S{n:02d}" for n in range(s["frames"][0], s["frames"][1] + 1)],
            "lecture_refs": s.get("lecture", []), "concepts": s.get("teaches", []), "learning_outcomes": s.get("objectives", []),
            "examples": [sl for sl in slide_links if seg_of_frame.get(int(sl["slide"].split("-S")[1])) == s["id"]],
            "video": {"video_id": f"{mod}-VID-{s['id'].split('-')[-1]}", "start": None, "end": None, "status": "pending_owner_upload"},
            "exercises": [p["ids"] for p in l["parts"] if p["kind"] == "exercises"][0] if any(p["kind"] == "exercises" for p in l["parts"]) else [],
            "components": [p["components"] for p in l["parts"] if p["kind"] == "interactive"][0] if any(p["kind"] == "interactive" for p in l["parts"]) else [],
            "video_only": bool(s.get("video_only")),
        })

    # ---- video manifests (no invented timecodes) -----------------------------
    cut = {"module": mod, "original_video": {"id": f"{mod}-VID-FULL", "file": None, "status": "pending_owner_upload",
                                              "note": "Egasi videoni o'zi kesib yuklaydi. Taymkodlar videoni tahlil qilmasdan kiritilmaydi."},
           "policy": {"timecodes": "null until measured from the real file (tools/register_videos.py)", "reencode": "libx264 crf 18 / aac 192k when frame-accurate cut is needed",
                      "outputs": ["mp4 (faststart)", "hls (6 s segments)"]},
           "segments": []}
    vsegs = {"module": mod, "segments": []}
    for s, l in zip(segs, lessons):
        vid = f"{mod}-VID-{s['id'].split('-')[-1]}"
        cut["segments"].append({
            "segment_id": s["id"], "video_id": vid, "title": s["title"], "source_video": f"{mod}-VID-FULL",
            "start": None, "end": None, "duration": None, "status": "pending_owner_upload",
            "slides": [f"{mod}-S{n:02d}" for n in range(s["frames"][0], s["frames"][1] + 1)],
            "lecture_refs": s.get("lecture", []), "learning_outcomes": s.get("objectives", []),
            "transcript": None, "subtitle_file": f"subtitles/{vid}.vtt", "exercise_ids": alignment["segments"][l["order"] - 1]["exercises"],
            "video_only": bool(s.get("video_only")), "access": "restricted" if s.get("video_only") else "public",
        })
        vsegs["segments"].append({"video_id": vid, "segment_id": s["id"], "lesson_id": l["id"], "status": "pending_owner_upload",
                                  "mp4": f"videos/{vid}.mp4", "hls": f"videos/hls/{vid}/index.m3u8", "poster": None,
                                  "duration": None, "sha256": None, "probe": None})

    _apply_video_registry(mod, cut, vsegs, lessons, alignment, check)

    # ---- glossary ---------------------------------------------------------------
    glossary = []
    for i, g in enumerate(gloss_src, 1):
        for r in g.get("refs", []):
            ok = r in lecture_ids or (r.startswith(f"{mod}-S") and int(r.split("-S")[1]) in fmap)
            if not ok:
                qa["errors"].append(f"glossary {g['term']}: ref {r} not found")
        glossary.append({"id": f"{mod}-G{i:02d}", **g})

    # ---- math notes on the sources (separate report) ---------------------------
    math_report = {"module": mod, "policy": "Original sources are NOT modified. Findings are listed here for the owner.",
                   "findings": math_notes}
    for n in math_notes:
        if n.get("verify"):
            v = n["verify"]
            if v["kind"] == "knights_table":
                from lmslib.exercises import knights_solutions
                rows = []
                for env in L.assignments(sorted(v["people"].values())):
                    rows.append({sp: L.tv(L.evaluate(st, env, dialect)) for sp, st in v["statements"].items()} | {k: L.tv(x) for k, x in env.items()})
                n["engine_table"] = rows
                n["engine_solutions"] = [{k: L.tv(x) for k, x in s_.items()} for s_ in knights_solutions(v["statements"], v["people"], dialect)]

    # ---- module.json ------------------------------------------------------------
    stage = {
        "SOURCE_INVENTORY": ("done", "original/README.md"),
        "SOURCE_ALIGNMENT": ("done", "source_alignment.json"),
        "VIDEO_TRANSCRIPTION": ("blocked", "full_transcript.txt — video not uploaded"),
        "SLIDE_MAPPING": ("partial", "slides_manifest.json — slide→segment done; slide→timecode needs video"),
        "SEMANTIC_SEGMENTATION": ("planned", "segments derived from slides; to be confirmed against video"),
        "VIDEO_CUT_MANIFEST": ("planned", "video_cut_manifest.json — timecodes null"),
        "VIDEO_PROCESSING": ("blocked", "videos/ — owner uploads cut files"),
        "MICROLESSON_DESIGN": ("done", "micro_lessons.json"),
        "INTERACTIVE_EXERCISES": ("done", "exercises.json, interactive_components.json"),
        "ASSESSMENT": ("done" if restricted_assessment else "missing", "assessment.json (blueprint) + restricted"),
        "MATHEMATICAL_VALIDATION": ("pending", "qa_report.json"),
        "PEDAGOGICAL_REVIEW": ("pending", "external AI reviewer"),
        "LMS_STAGING": ("done", "lms/ staging viewer"),
        "FINAL_APPROVAL": ("pending", "owner"),
        "PRODUCTION_RELEASE": ("not_started", "only after owner approval"),
    }
    module = {
        "id": mod, "slug": meta["slug"], "week": meta["week"], "title": meta["title"], "course": meta["course"],
        "department": meta.get("department"), "lecturer": meta["lecturer"], "lecture_authors": meta.get("lecture_authors"),
        "language": meta["language"], "textbook_sections": meta.get("textbook_sections"), "dialect": dialect,
        "content_standard_version": "1.0",
        "learning_outcomes": meta["learning_outcomes"], "concepts": meta["concepts"],
        "lessons": [{"id": l["id"], "title": l["title"], "video_only": l["video_only"]} for l in lessons],
        "end_of_module": {
            "summary_lecture": "lecture.md", "key_formulas": [f for l in lessons for p in l["parts"] if p["kind"] == "formulas" for f in p["items"]],
            "practice": [e["id"] for e in exercises if e["level"] in ("solve", "transfer")],
            "independent_work": [e["id"] for e in exercises if e["type"] == "project"],
            "assessment": "assessment.json", "review_recommendations": "computed in the LMS from exercise results per learning outcome",
            "full_video": f"{mod}-VID-FULL",
        },
        "sources": inventory,
        "pipeline": [{"stage": st, "status": stage[st][0], "artifact": stage[st][1]} for st in PIPELINE],
        "files": ["module.json", "source_alignment.json", "lecture.md", "slides_manifest.json", "full_transcript.txt",
                  "video_cut_manifest.json", "video_segments.json", "micro_lessons.json", "exercises.json",
                  "interactive_components.json", "assessment.json", "glossary.json", "qa_report.json", "math_errors_report.json"],
        "stats": {"segments": len(segs), "lessons": len(lessons), "exercises": len(exercises), "exercise_levels": level_count,
                  "components": len(components), "glossary_terms": len(glossary), "slide_frames": len(frames)},
    }

    # ---- final QA bits ------------------------------------------------------------
    for lv, c in level_count.items():
        if c == 0:
            qa["warnings"].append(f"no exercises at level {lv}")
    qa["limitations"] += [
        "Videolar hali yuklanmagan: transkripsiya, slide→taymkod moslash va kesish bajarilmagan; taymkodlar null.",
        "Mikrodars nazariyasi ma'ruzadan so'zma-so'z olingan; slaydlarda bor, ma'ruzada yo'q mazmun 'notes_for_reviewers' da ko'rsatilgan.",
        "Avtomatik matematik tekshiruv formula/jadval/bit/qiymat turidagi kalitlarni qamraydi; matnli variantlar mazmuni pedagogik ekspertizada ko'rilishi kerak.",
    ]
    # public files must not leak restricted material
    public_blob = json.dumps([lessons, exercises, pub_frames, alignment, glossary, components], ensure_ascii=False)
    leaks = []
    if restricted_assessment:
        for cc in restricted_assessment.get("control_codes") or []:
            if cc["code"] in public_blob:
                leaks.append(cc["code"])
    if restricted_assessment:
        for fp in ra.get("fingerprints", []):
            if norm(fp) in norm(public_blob):
                leaks.append(fp)
        # no public exercise may reuse an assessment formula verbatim
        pub_formulas = set()
        for e in exercises:
            for k in ("formula", "answer", "dual_of"):
                if isinstance(e.get(k), str):
                    try:
                        pub_formulas.add(L.to_str(e[k], dialect=dialect))
                    except Exception:
                        pass
            for fml in e.get("formulas", []) or []:
                pub_formulas.add(L.to_str(fml, dialect=dialect))
        for it in ra["items"]:
            for k in ("formula", "dual_of"):
                if isinstance(it.get(k), str) and L.to_str(it[k], dialect=dialect) in pub_formulas:
                    leaks.append(f"assessment formula reused publicly: {it[k]}")
            if it.get("formulas") and {L.to_str(x, dialect=dialect) for x in it["formulas"]} <= pub_formulas:
                leaks.append(f"assessment formula set reused publicly: {it['formulas']}")
    check("public package does not contain video-only slide content or control codes", not leaks, f"leaks: {sorted(set(leaks))[:10]}")
    qa["summary"] = {"errors": len(qa["errors"]), "warnings": len(qa["warnings"]), "checks": len(qa["checks"]),
                     "checks_failed": sum(1 for c in qa["checks"] if c["status"] == "fail")}
    module["pipeline"][PIPELINE.index("MATHEMATICAL_VALIDATION")]["status"] = "pass" if not qa["errors"] else "fail"

    # ---- write public ----------------------------------------------------------
    dump(out / "module.json", module)
    dump(out / "source_alignment.json", alignment)
    lec_fixed = sorted({e["id"] for e in errata if e["target"] == "lecture_tex"})
    (out / "lecture.md").write_text(
        f"<!-- Generated from {srcs['lecture_tex']} by tools/build_module.py. Wording is the source's; do not edit here."
        + (f" Owner-approved corrections applied (authoring/{mod}/errata.yaml): {', '.join(lec_fixed)}." if lec_fixed else "") + " -->\n\n" + md,
        encoding="utf-8")
    dump(out / "slides_manifest.json", slides_manifest)
    (out / "full_transcript.txt").write_text(
        f"# {mod} — to'liq transkript\n# HOLAT: pending_owner_upload\n# Video hali yuklanmagan. Transkript faqat haqiqiy audio asosida yaratiladi\n"
        "# (tools/transcribe.md ga qarang); matematik atamalar slayd va ma'ruza bilan solishtirib tekshiriladi.\n", encoding="utf-8")
    dump(out / "video_cut_manifest.json", cut)
    dump(out / "video_segments.json", vsegs)
    dump(out / "micro_lessons.json", {"module": mod, "lessons": lessons})
    dump(out / "exercises.json", {"module": mod, "exercises": exercises})
    dump(out / "interactive_components.json", {"module": mod, "components": components})
    dump(out / "assessment.json", blueprint)
    dump(out / "assessments" / "blueprint.json", blueprint)
    dump(out / "glossary.json", {"module": mod, "terms": glossary})
    dump(out / "qa_report.json", qa)
    public_findings = []
    for n in math_notes:
        if n.get("restricted"):
            public_findings.append({"id": n["id"], "category": n["category"], "severity": n["severity"], "restricted": True,
                                    **({"status": "fixed"} if n.get("status") == "fixed" else {}),
                                    "location": {"slide_kind": "video_only"},
                                    "finding": "Video-only slayddagi topilma; tafsilotlar cheklangan hisobotda (restricted/build/" + mod + "/math_errors_report.json)."})
        else:
            public_findings.append(n)
    dump(out / "math_errors_report.json", {**math_report, "findings": public_findings,
                                             "counts": {c: sum(1 for n in math_notes if n["category"] == c) for c in sorted({n["category"] for n in math_notes})}})
    (out / "MATH_ERRORS_REPORT.md").write_text(_math_md(mod, public_findings), encoding="utf-8")
    _write_readmes(out, mod, inventory, lix)

    # ---- write restricted ---------------------------------------------------------
    rout.mkdir(parents=True, exist_ok=True)
    dump(rout / "slides_manifest_full.json", {"module": mod, "frames": frames})
    dump(rout / "math_errors_report.json", math_report)
    if restricted_assessment:
        dump(rout / "assessment.json", restricted_assessment)
    dump(rout / "video_only_lessons.json", {"module": mod, "lessons": [
        {"lesson_id": l["id"], "frames": [fmap[n] for n in range(*(lambda a: (a[0], a[1] + 1))(s["frames"]))]}
        for s, l in zip(segs, lessons) if s.get("video_only")]})
    return qa


def _load_errata(mod):
    out = []
    for p in (ROOT / "authoring" / mod / "errata.yaml", ROOT / "restricted" / "authoring" / mod / "errata.yaml"):
        if p.exists():
            for e in yaml.safe_load(p.read_text(encoding="utf-8")) or []:
                assert e.get("target") in ("lecture_tex", "slides_tex") and e.get("find") and "replace" in e and e.get("why"), f"{p}: bad entry {e.get('id')}"
                out.append(e)
    return out


def _apply_errata(text, errata, target, check):
    for e in errata:
        if e["target"] != target:
            continue
        n = text.count(e["find"])
        check(f"errata {e['id']} ({target}) applies exactly once", n == 1, f"found {n} times")
        if n == 1:
            text = text.replace(e["find"], e["replace"])
    return text


def _math_md(mod, findings):
    out = [f"# {mod} — manbalardagi matematik va izchillik topilmalari", "",
           "Asl manbalar o'zgartirilmagan. Egasi tasdiqlagan tuzatishlar (`authoring/<MOD>/errata.yaml`) build vaqtida qo'llanadi;",
           "„tuzatildi” holatidagi topilmalar LMS matnida tuzatilgan. Qolganlari bo'yicha qaror loyiha egasiniki.", "",
           "| ID | Turkum | Darajasi | Holat | Joyi | Topilma | Taklif / tuzatish |", "|---|---|---|---|---|---|---|"]
    for n in findings:
        loc = ", ".join(f"{k}: {v}" for k, v in n.get("location", {}).items())
        st = "tuzatildi" if n.get("status") == "fixed" else "ochiq"
        out.append(f"| {n['id']} | {n['category']} | {n['severity']} | {st} | {loc} | {n['finding'].strip()} | {n.get('fix') or n.get('suggested_fix', '')} |")
    return "\n".join(out) + "\n"


def slide_image(out, fid):
    """Relative path of a rendered slide (WebP preferred, PNG for older renders), or None."""
    for ext in ("webp", "png"):
        if (out / "presentations" / "slides" / f"{fid}.{ext}").exists():
            return f"presentations/slides/{fid}.{ext}"
    return None


def _impact(role):
    return {"slides_pdf": "slayd rasmlari (presentations/slides) yaratilmadi; mikrodarsda slayd matni ko'rsatiladi",
            "syllabus": "sillabus bilan moslash (SOURCE ALIGNMENT 1-band) bajarilmadi",
            "textbook_original": "original darslik paragraflari bilan solishtirish bajarilmadi",
            "video_full": "transkripsiya, taymkodlar, kesish bajarilmadi"}.get(role, "")


def _circuit_equivalent(cfg, out_id=None, formula=None) -> bool:
    from lmslib.exercises import circuit_expr
    try:
        return L.equivalent(circuit_expr(cfg, out_id or cfg["output"]), formula or cfg["expected_formula"])
    except Exception:
        return False


def _apply_video_registry(mod, cut, vsegs, lessons, alignment, check):
    """Merge measured facts from authoring/<mod>/videos.yaml (written by tools/register_videos.py).

    Only values measured from real files (ffprobe) or entered by the owner are used; anything
    absent stays null. A start/end pair is accepted only with source 'owner' or 'measured'."""
    reg_path = ROOT / "authoring" / mod / "videos.yaml"
    if not reg_path.exists():
        return
    reg = yaml.safe_load(reg_path.read_text(encoding="utf-8")) or {}
    vids = reg.get("videos") or {}
    full = vids.get(f"{mod}-VID-FULL")
    if full:
        cut["original_video"].update({k: full.get(k) for k in ("file", "duration", "sha256", "probe") if full.get(k) is not None})
        cut["original_video"]["status"] = full.get("status", "ready")
        vsegs["full"] = {"video_id": f"{mod}-VID-FULL", "status": full.get("status", "ready"), "mp4": full.get("file"),
                         "hls": full.get("hls"), "poster": full.get("poster"), "duration": full.get("duration"),
                         "sha256": full.get("sha256"), "subtitles": full.get("subtitles", [])}
    by_id = {v["video_id"]: v for v in vsegs["segments"]}
    for c in cut["segments"]:
        r = vids.get(c["video_id"])
        if not r:
            continue
        tc = r.get("timecodes") or {}
        if tc.get("start") is not None or tc.get("end") is not None:
            ok = tc.get("source") in ("owner", "measured") and tc.get("start") is not None and tc.get("end") is not None \
                and float(tc["end"]) > float(tc["start"])
            check(f"video {c['video_id']}: timecodes have a real source and end > start", ok, json.dumps(tc))
            if ok:
                c.update({"start": tc["start"], "end": tc["end"], "timecode_source": tc["source"]})
        if r.get("status") == "ready":
            c.update({"status": "ready", "duration": r.get("duration"), "file": r.get("file")})
            v = by_id[c["video_id"]]
            v.update({"status": "ready", "mp4": r.get("file", v["mp4"]), "hls": r.get("hls"), "poster": r.get("poster"),
                      "duration": r.get("duration"), "sha256": r.get("sha256"), "probe": r.get("probe"),
                      "subtitles": r.get("subtitles", [])})
            if r.get("transcript"):
                c["transcript"] = r["transcript"]
    ready = {v["video_id"] for v in vsegs["segments"] if v["status"] == "ready"}
    for l in lessons:
        for p in l["parts"]:
            if p["kind"] == "video" and p["video_id"] in ready:
                p["status"] = "ready"
    for a in alignment["segments"]:
        c = next(x for x in cut["segments"] if x["video_id"] == a["video"]["video_id"])
        a["video"].update({"start": c["start"], "end": c["end"], "status": c["status"]})


def _write_readmes(out: Path, mod, inventory, lix):
    rows = "\n".join(f"| {e['role']} | {e['file'] or '—'} | {'bor' if e['present'] else 'yo‘q'} | {e.get('sha256', '')[:16]} |" for e in inventory)
    (out / "original" / "README.md").write_text(
        f"# {mod} — asl manbalar\n\nAsl fayllar o'zgartirilmaydi va ochiq repozitoriyga qo'yilmaydi (V-slaydlar test manbasi).\n"
        f"Ular `restricted/sources/{mod}/` da saqlanadi; quyida inventar va SHA-256 (o'zgarmaganini tekshirish uchun).\n\n"
        "| Rol | Fayl | Holat | SHA-256 (16) |\n|---|---|---|---|\n" + rows + "\n\n"
        "Ma'ruzada havola qilingan, lekin yuklanmagan rasmlar: " + (", ".join(lix["images_missing"]) or "yo'q") + "\n", encoding="utf-8")
    (out / "videos" / "README.md").write_text(
        f"# {mod} — videolar\n\nHolat: **pending_owner_upload**. Kesilgan fayllar `{mod}-VID-NN.mp4` (NN = segment raqami) nomi bilan shu papkaga qo'yiladi,\n"
        "so'ng `python tools/register_videos.py " + mod + "` ffprobe bilan davomiylik, kodek, SHA-256 ni yozadi va HLS tayyorlaydi.\n"
        "Taymkodlar hech qachon taxmin qilinmaydi.\n", encoding="utf-8")
    (out / "subtitles" / "README.md").write_text(f"# {mod} — subtitrlar\n\nVideo yuklangach, transkript asosida WebVTT (`{mod}-VID-SEG-NN.vtt`) shu yerda bo'ladi.\n", encoding="utf-8")
    pres = out / "presentations" / "README.md"
    pres.write_text(f"# {mod} — taqdimot\n\n`slides/` — talaba versiyasidagi har bir slaydning yakuniy holati (PNG), video-only slaydlarsiz.\n"
                    "Agar papka bo'sh bo'lsa, render qilingan PDF hali berilmagan.\n", encoding="utf-8")
    (out / "illustrations" / "README.md").write_text(f"# {mod} — illyustratsiyalar\n\nMa'ruzadagi TikZ/circuitikz chizmalarining SVG nusxalari (ma'ruza rasm raqamlari bilan).\n", encoding="utf-8")
    (out / "interactive" / "README.md").write_text(f"# {mod} — interaktiv komponentlar\n\nHar bir komponent konfiguratsiyasi alohida JSON; vidjetlar `lms/js/components.js` da.\n", encoding="utf-8")
    (out / "assessments" / "README.md").write_text(f"# {mod} — nazorat\n\n`blueprint.json` — tuzilma (savol turlari, ballar, manba slaydlar). Savollar matni va kalitlari cheklangan papkada.\n", encoding="utf-8")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("module")
    ap.add_argument("--out", default=str(ROOT / "content" / "modules"))
    ap.add_argument("--restricted-out", default=str(ROOT / "restricted" / "build"))
    args = ap.parse_args()
    qa = build(args.module, Path(args.out), Path(args.restricted_out))
    print(json.dumps(qa["summary"], ensure_ascii=False))
    for e in qa["errors"]:
        print("ERROR", e)
    for w in qa["warnings"]:
        print("WARN ", w)
    sys.exit(1 if qa["errors"] else 0)


if __name__ == "__main__":
    main()
