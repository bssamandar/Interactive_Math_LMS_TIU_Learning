"""Server-side grading (lms/js/grading.js) accepts every key answer and the
student copy of an exam item (publicItem) carries no key."""
import glob
import shutil
import subprocess
from pathlib import Path

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.mark.skipif(not shutil.which("node"), reason="node not installed")
def test_grading_accepts_keys_and_hides_them():
    files = sorted(glob.glob(str(ROOT / "content/modules/M*/exercises.json")))
    files += sorted(glob.glob(str(ROOT / "restricted/build/M*/assessment.json")))  # only where the restricted build exists
    r = subprocess.run(["node", str(ROOT / "tests/js_grading_runner.js"), *files], capture_output=True, text=True)
    assert r.returncode == 0, r.stdout[-2000:] + r.stderr[-2000:]
