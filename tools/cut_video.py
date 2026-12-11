#!/usr/bin/env python3
"""Cut segments out of the full original video — only where the owner supplied real timecodes.

    python3 tools/cut_video.py M01 [--accurate]

Reads start/end from content/modules/<MOD>/video_cut_manifest.json (which come from
authoring/<MOD>/videos.yaml, source "owner"). Segments with null timecodes are refused,
never estimated. Default is stream copy (cuts on keyframes, no quality loss); --accurate
re-encodes (libx264 crf 18, aac 192k) for frame-accurate boundaries. The original file is
never modified. Afterwards run tools/register_videos.py to measure the produced files.
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("module")
    ap.add_argument("--accurate", action="store_true")
    args = ap.parse_args()
    mdir = ROOT / "content" / "modules" / args.module
    cut = json.loads((mdir / "video_cut_manifest.json").read_text())
    src = mdir / "videos" / f"{args.module}-VID-FULL.mp4"
    if not src.exists():
        print(f"original video not found: {src.relative_to(ROOT)}", file=sys.stderr)
        return 2
    refused = []
    for c in cut["segments"]:
        if c["start"] is None or c["end"] is None:
            refused.append(c["video_id"])
            continue
        dst = mdir / "videos" / f"{c['video_id']}.mp4"
        enc = ["-c:v", "libx264", "-crf", "18", "-preset", "slow", "-c:a", "aac", "-b:a", "192k"] if args.accurate else ["-c", "copy"]
        subprocess.run(["ffmpeg", "-y", "-v", "error", "-ss", str(c["start"]), "-to", str(c["end"]), "-i", str(src),
                        *enc, "-movflags", "+faststart", str(dst)], check=True)
        print(f"{c['video_id']}: {c['start']}–{c['end']} → {dst.name}")
    if refused:
        print("no owner timecodes (not cut, not guessed): " + ", ".join(refused), file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
