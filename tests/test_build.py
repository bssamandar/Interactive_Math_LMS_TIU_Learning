"""Rebuild every authored module into a temp dir: no errors, and nothing restricted leaks into public output."""
import json
import sys
from pathlib import Path

import pytest
import yaml

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))
import build_module  # noqa: E402

MODULES = sorted(p.name for p in (ROOT / "authoring").iterdir() if (p / "module.yaml").exists())
HAVE_SOURCES = (ROOT / "restricted" / "sources").exists()


@pytest.mark.skipif(not HAVE_SOURCES, reason="original sources are kept out of the public repo")
@pytest.mark.parametrize("mid", MODULES)
def test_module_builds_clean_and_does_not_leak(mid, tmp_path):
    qa = build_module.build(mid, tmp_path / "public", tmp_path / "restricted")
    assert qa["summary"]["errors"] == 0, qa["errors"]
    public = tmp_path / "public" / mid
    text = "\n".join(p.read_text(errors="ignore") for p in public.rglob("*") if p.is_file())
    ra = ROOT / "restricted" / "authoring" / mid / "assessment.yaml"
    if ra.exists():
        for fp in yaml.safe_load(ra.read_text()).get("fingerprints", []):
            assert fp not in text, f"restricted fingerprint leaked: {fp!r}"
    # Video-only slide text must not appear in the public slide manifest.
    sm = json.loads((public / "slides_manifest.json").read_text())
    for f in sm["frames"]:
        if f.get("video_only"):
            exposed = f.get("text") or f.get("tables") or any(c != "<restricted>" for c in f.get("control_codes", [])) or any(b.get("text") or b.get("label") for b in f.get("boxes", []))
            assert not exposed, f"video-only frame {f.get('id')} exposes content"
    # Every exercise key in public output was produced by the validator.
    for ex in json.loads((public / "exercises.json").read_text())["exercises"]:
        assert "key" in ex, ex["id"]


def test_committed_content_matches_policy():
    """Runs without sources (e.g. in CI on the public repo): checks the committed packages."""
    for mid in MODULES:
        d = ROOT / "content" / "modules" / mid
        if not d.exists():
            continue
        a = json.loads((d / "assessment.json").read_text())
        for it in a.get("items", []):
            assert not {"key", "answer", "prompt", "options"} & set(it), f"{it['id']} exposes assessment content"
        for v in json.loads((d / "video_segments.json").read_text())["segments"]:
            if v["status"] != "ready":
                assert v["duration"] is None, "timecodes/durations must not be invented"
        cut = json.loads((d / "video_cut_manifest.json").read_text())
        for c in cut.get("cuts", cut.get("segments", [])):
            if c.get("status", "").startswith("pending"):
                assert c.get("start") is None and c.get("end") is None
