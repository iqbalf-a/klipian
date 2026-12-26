"""The Styles page lists every look `-create` knows, and every file it names exists."""
import re
import unittest
from pathlib import Path

from klipian import motion_brief

ROOT = Path(__file__).resolve().parent.parent
PAGE = (ROOT / "ui/js/remotion/page-styles.js").read_text(encoding="utf-8")


class StylesTest(unittest.TestCase):
    def test_every_look_is_listed_with_its_design_file(self):
        rows = re.findall(r'look: "(\w+)".*?design: "([^"]+)", token: "([^"]+)"', PAGE)
        self.assertEqual({look for look, _, _ in rows}, set(motion_brief.LOOKS))
        for look, design, _ in rows:
            self.assertTrue((ROOT / "remotion" / design).is_file(), design)
            self.assertTrue((ROOT / "ui/img/looks" / f"{look}.mp4").is_file(), look)

    def test_drafts_and_samples_exist(self):
        files = re.findall(r'file: "([^"]+)"', PAGE)
        self.assertEqual(sum(f.startswith("draft-") for f in files), 4)
        for name in files:
            self.assertTrue((ROOT / "ui/img/looks" / name).is_file(), name)
