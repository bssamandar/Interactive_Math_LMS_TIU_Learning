#!/usr/bin/env python3
"""Render each student-visible slide (its final overlay step) from the rendered deck PDF.

    python3 tools/render_slides.py M02 [--dpi 200] [--quality 80]

The deck PDF is the video build; page numbers are derived from the parsed .tex (overlay
counts, section dividers) and the total is checked against the PDF before anything is written.
Video-only frames (V-slides) are never rendered. Output: content/modules/<MOD>/presentations/slides/<ID>.webp
(about 1260x709 px at 200 dpi: sharp on retina screens and smaller than the old 110 dpi PNGs; needs `cwebp`).
"""
from __future__ import annotations

import argparse
import subprocess
import sys
import tempfile
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
from lmslib.texslides import parse_slides  # noqa: E402


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("module")
    ap.add_argument("--dpi", type=int, default=200)
    ap.add_argument("--quality", type=int, default=80)
    a = ap.parse_args()
    meta = yaml.safe_load((ROOT / "authoring" / a.module / "module.yaml").read_text())
    src = ROOT / "restricted" / "sources" / a.module
    pdf = meta["sources"].get("slides_pdf")
    if not pdf or not (src / pdf).exists():
        print("no rendered slides PDF for this module", file=sys.stderr)
        return 2
    parsed = parse_slides((src / meta["sources"]["slides_tex"]).read_text(encoding="utf-8"), a.module)
    info = subprocess.run(["pdfinfo", str(src / pdf)], capture_output=True, text=True, check=True).stdout
    pages = int(next(l.split()[-1] for l in info.splitlines() if l.startswith("Pages:")))
    if pages != parsed["video_pages"]:
        print(f"page count mismatch: PDF {pages}, parsed {parsed['video_pages']} — not rendering", file=sys.stderr)
        return 1
    out = ROOT / "content" / "modules" / a.module / "presentations" / "slides"
    out.mkdir(parents=True, exist_ok=True)
    page = n = 0
    for f in parsed["frames"]:
        page += f["overlays"]
        if f["video_only"] or not f.get("id"):
            continue
        with tempfile.TemporaryDirectory() as tmp:
            stem = Path(tmp) / f["id"]
            subprocess.run(["pdftoppm", "-png", "-r", str(a.dpi), "-f", str(page), "-l", str(page), "-singlefile",
                            str(src / pdf), str(stem)], check=True)
            subprocess.run(["cwebp", "-quiet", "-q", str(a.quality), "-m", "6", f"{stem}.png", "-o", str(out / f"{f['id']}.webp")], check=True)
        (out / f"{f['id']}.png").unlink(missing_ok=True)
        n += 1
    print(f"{a.module}: rendered {n} slides to {out.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
