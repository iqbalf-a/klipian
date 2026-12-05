"""B107 check of klipian/pack_check.py: a new ricks3 video passes its solids to makeCast (act.ts then refuses anyone standing in or walking through a thing or a person);
the videos made before B107 are not asked."""
import unittest
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc


def solid_lines(name: str, cast: str) -> list[str]:
    return [l for l in pc.ricks3_lines(folder(name, cast), 8.4) if "B107" in l]


class SolidsTest(unittest.TestCase):
    def test_new_video_needs_solids(self):
        cast = CAST + "\nexport const cast = makeCast(members, tracks);\n"
        self.assertEqual(len(solid_lines("new-video", cast)), 1)
        self.assertEqual(solid_lines("new-video", cast.replace("makeCast(members, tracks)", "makeCast(members, tracks, SOLIDS)")), [])

    def test_old_video_not_asked(self):
        self.assertEqual(solid_lines("ibu-kos-yang-selalu-memasukkan", CAST + "\nexport const cast = makeCast(members, tracks);\n"), [])


if __name__ == "__main__":
    unittest.main()
