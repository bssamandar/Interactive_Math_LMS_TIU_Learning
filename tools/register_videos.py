#!/usr/bin/env python3
"""Register videos the owner cut and uploaded. Facts come only from the files themselves.

    python3 tools/register_videos.py M01 [--hls] [--timecodes owner_timecodes.csv]

* Looks for content/modules/<MOD>/videos/<MOD>-VID-NN.mp4 (one per segment) and <MOD>-VID-FULL.mp4.
* ffprobe → duration, codecs, resolution; SHA-256 of the file. Nothing is estimated.
* --hls     also writes videos/hls/<VID>/index.m3u8 (6 s segments, stream copy when possible).
* --timecodes CSV with columns video_id,start,end (seconds or HH:MM:SS.mmm) typed by the owner.
              They describe where each segment sits in the full original video; they are stored
              with source "owner" and are never computed or guessed by this tool.
* Subtitles: videos are matched with subtitles/<VID>.vtt when present.
Writes authoring/<MOD>/videos.yaml; rebuild the module afterwards (tools/build_all.py).
"""
from __future__ import annotations

import argparse
import csv
import hashlib
import json
import subprocess
import sys
from pathlib import Path

import yaml

ROOT = Path(__file__).resolve().parents[1]


def tc_seconds(s: str) -> float:
    s = s.strip()
    if ":" not in s:
        return float(s)
    parts = [float(x) for x in s.split(":")]
    while len(parts) < 3:
        parts.insert(0, 0.0)
    h, m, sec = parts
    return h * 3600 + m * 60 + sec


def sha256(p: Path) -> str:
    h = hashlib.sha256()
    with p.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def probe(p: Path) -> dict:
    out = subprocess.run(["ffprobe", "-v", "error", "-show_format", "-show_streams", "-of", "json", str(p)],
                         capture_output=True, text=True, check=True).stdout
    j = json.loads(out)
    v = next((s for s in j["streams"] if s["codec_type"] == "video"), {})
    a = next((s for s in j["streams"] if s["codec_type"] == "audio"), {})
    return {"duration": round(float(j["format"]["duration"]), 3), "video_codec": v.get("codec_name"),
            "width": v.get("width"), "height": v.get("height"), "audio_codec": a.get("codec_name"),
            "bit_rate": int(j["format"].get("bit_rate", 0) or 0)}


def make_hls(src: Path, dst_dir: Path, codecs: dict) -> None:
    dst_dir.mkdir(parents=True, exist_ok=True)
    copy = codecs.get("video_codec") == "h264" and codecs.get("audio_codec") in ("aac", None)
    enc = ["-c", "copy"] if copy else ["-c:v", "libx264", "-crf", "20", "-preset", "medium", "-c:a", "aac", "-b:a", "160k"]
    subprocess.run(["ffmpeg", "-y", "-v", "error", "-i", str(src), *enc, "-f", "hls", "-hls_time", "6",
                    "-hls_playlist_type", "vod", "-hls_segment_filename", str(dst_dir / "seg_%04d.ts"),
                    str(dst_dir / "index.m3u8")], check=True)


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("module")
    ap.add_argument("--hls", action="store_true")
    ap.add_argument("--timecodes")
    args = ap.parse_args()
    mod = args.module
    mdir = ROOT / "content" / "modules" / mod
    vids_dir = mdir / "videos"
    cut = json.loads((mdir / "video_cut_manifest.json").read_text())
    reg_path = ROOT / "authoring" / mod / "videos.yaml"
    reg = yaml.safe_load(reg_path.read_text()) if reg_path.exists() else {}
    videos = reg.get("videos") or {}

    expected = [c["video_id"] for c in cut["segments"]] + [f"{mod}-VID-FULL"]
    found = 0
    for vid in expected:
        f = vids_dir / f"{vid}.mp4"
        if not f.exists():
            continue
        found += 1
        info = probe(f)
        entry = videos.get(vid, {})
        entry.update({"status": "ready", "file": f"videos/{vid}.mp4", "duration": info["duration"],
                      "sha256": sha256(f), "probe": info})
        vtt = mdir / "subtitles" / f"{vid}.vtt"
        if vtt.exists():
            entry["subtitles"] = [{"src": f"subtitles/{vid}.vtt", "lang": "uz", "label": "O'zbekcha"}]
        if args.hls:
            make_hls(f, vids_dir / "hls" / vid, info)
            entry["hls"] = f"videos/hls/{vid}/index.m3u8"
        videos[vid] = entry
        print(f"{vid}: {info['duration']} s, {info['video_codec']}/{info['audio_codec']} {info['width']}x{info['height']}")
    if args.timecodes:
        with open(args.timecodes, newline="", encoding="utf-8") as fh:
            for row in csv.DictReader(fh):
                start, end = tc_seconds(row["start"]), tc_seconds(row["end"])
                if end <= start:
                    print(f"{row['video_id']}: end <= start, ignored", file=sys.stderr)
                    continue
                videos.setdefault(row["video_id"], {"status": "pending_owner_upload"})["timecodes"] = {
                    "start": start, "end": end, "source": "owner"}
    missing = [v for v in expected if v not in videos or videos[v].get("status") != "ready"]
    reg = {"module": mod, "note": "Generated by tools/register_videos.py from real files; do not type durations by hand.",
           "videos": videos}
    reg_path.write_text(yaml.safe_dump(reg, allow_unicode=True, sort_keys=True), encoding="utf-8")
    print(f"registered {found} file(s); still missing: {', '.join(missing) or 'none'}")
    print(f"wrote {reg_path.relative_to(ROOT)} — now run: python3 tools/build_all.py --only {mod}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
