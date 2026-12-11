#!/usr/bin/env python3
"""Build every authored module and write content/modules/index.json (the LMS course registry).

Usage: python3 tools/build_all.py [--only M01 M02]
Exit code is non-zero if any module build reports errors.
"""
from __future__ import annotations

import argparse
import json
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_module  # noqa: E402

COURSE = "Diskret tuzilmalar va sonlar nazariyasi"
DEPARTMENT = "Aniq fanlar va raqamli texnologiyalar kafedrasi"
WEEKS = 15


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--only", nargs="*")
    args = ap.parse_args()
    out, rout = ROOT / "content" / "modules", ROOT / "restricted" / "build"
    authored = sorted(p.name for p in (ROOT / "authoring").iterdir() if p.is_dir() and (p / "module.yaml").exists())
    failed = []
    for mid in authored:
        if args.only and mid not in args.only:
            continue
        qa = build_module.build(mid, out, rout)
        print(mid, json.dumps(qa["summary"], ensure_ascii=False))
        if qa["summary"]["errors"]:
            failed.append(mid)
    modules = []
    for week in range(1, WEEKS + 1):
        mid = f"M{week:02d}"
        mj = out / mid / "module.json"
        if mj.exists():
            m = json.loads(mj.read_text())
            modules.append({"id": mid, "week": m["week"], "title": m["title"], "status": "ready",
                            "lessons": len(m["lessons"]), "exercises": m["stats"].get("exercises"),
                            "qa": m["stats"].get("qa")})
        else:
            has_src = (ROOT / "restricted" / "sources" / mid).is_dir() or (ROOT / "authoring" / mid).is_dir()
            modules.append({"id": mid, "week": week, "title": f"{week}-mavzu", "status": "in_preparation" if has_src else "pending_sources"})
    (out / "index.json").write_text(json.dumps({"course": COURSE, "department": DEPARTMENT, "modules": modules},
                                               ensure_ascii=False, indent=2) + "\n")
    if failed:
        print("FAILED:", ", ".join(failed), file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main())
