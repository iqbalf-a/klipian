"""B111: a new ricks3 video writes every sound time from the voice (T and shots of cast.ts), never as a number."""
import tempfile
import unittest
from pathlib import Path

from klipian.pack_check import ricks3_sfx_times


def lines(sfx: str) -> list[str]:
    with tempfile.TemporaryDirectory() as d:
        (Path(d) / "sfx.ts").write_text(sfx, encoding="utf-8")
        return ricks3_sfx_times(Path(d))


class SfxTimes(unittest.TestCase):
    def test_number_times_fail(self):
        self.assertEqual(len(lines('const CUTS = [1.0, 2.5];\nadd(14.55, "tick", "x");\n')), 1)

    def test_voice_times_pass(self):
        self.assertEqual(lines('const CUTS = shots.slice(1).map((s) => s.from);\nadd(T.diam + 0.05, "tick", "x");\nconst add = (t: number) => t;\n'), [])


if __name__ == "__main__":
    unittest.main()
