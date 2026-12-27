"""AGENTS.md is the one rule file for every AI agent: every look is in it, every path and check it names exists, and the other agents' files import it."""
import re
import unittest
from pathlib import Path

from klipian import motion_brief, selftest

REPO = Path(__file__).resolve().parent.parent
TEXT = (REPO / "AGENTS.md").read_text(encoding="utf-8")


class AgentsTest(unittest.TestCase):
    def test_every_look_has_its_guide(self):
        rows = re.findall(r"^\| `(\w+)` \| (.+?) \| `(DESIGN-\w+\.md)` \|", TEXT, re.M)
        self.assertEqual([r[0] for r in rows if r[0] not in motion_brief.LOOKS], [])
        self.assertEqual({r[0] for r in rows}, set(motion_brief.LOOKS))
        for look, token, guide in rows:
            self.assertTrue((REPO / "remotion" / guide).is_file(), guide)
            self.assertIn(f"`{motion_brief.LOOK_TOKEN[look]}`", token)

    def test_named_files_exist(self):
        for name in re.findall(r"`((?:klipian|ui|docs|prompts|remotion|tests|\.claude)/[\w./-]+)`", TEXT):
            self.assertTrue((REPO / name).exists(), name)

    def test_named_checks_exist(self):
        known = set(selftest.CHECKS)
        for row in re.findall(r"^\| .+ \| .+ \| `([a-z ]+)` \|$", TEXT, re.M):
            self.assertEqual(set(row.split()) - known, set(), row)

    def test_other_agents_import_it(self):
        for name in ("CLAUDE.md", "GEMINI.md"):
            self.assertIn("\n@AGENTS.md\n", (REPO / name).read_text(encoding="utf-8").replace("\r\n", "\n"), name)
        self.assertLess(len(TEXT.encode()), 32 * 1024)   # Codex reads no more than 32 KiB of these files


if __name__ == "__main__":
    unittest.main()
