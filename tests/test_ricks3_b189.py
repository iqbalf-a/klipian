"""B189: the glide of a ricks3 shot list (time, hold, distance); B190: a new video without the ink look or a glide gets a WARN, an older one does not."""
import unittest
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

FACE = '{ from: 2.8, target: "face",'


def glide(cast: str) -> str:
    return "\n".join(l for l in pc.ricks3_lines(folder("new-video", cast), 8.4) if "B189" in l or "too fast" in l)


class B189(unittest.TestCase):
    def test_a_glide_with_a_hold_passes(self):
        self.assertEqual(glide(CAST.replace(FACE, FACE + " glide: 0.6,")), "")

    def test_a_short_hold_fails(self):
        self.assertIn("held only 0.60 s", glide(CAST.replace(FACE, FACE + " glide: 0.8,")))

    def test_too_quick_too_far_and_first_fail(self):
        self.assertIn("takes 0.20 s", glide(CAST.replace(FACE, FACE + " glide: 0.2,")))
        self.assertIn("farther is a cut", glide(CAST.replace('target: "solo",', 'target: "solo", glide: 0.5,')))
        self.assertIn("first shot", glide(CAST.replace('target: "aerial",', 'target: "aerial", glide: 0.5,')))

    def test_new_videos_are_told_older_ones_not(self):
        for name, want in (("new-video", ["B189", "B190"]), (pc.RICKS3_INK_V1[0], [])):
            d = folder(name, CAST)
            (d / "index.tsx").write_text("export const V = () => <RicksScene def={{ shots, hits: [] }} />;\n", encoding="utf-8")
            out = "\n".join(pc.ricks3_look_warnings(d))
            self.assertEqual([b for b in ("B189", "B190") if b in out], want)


if __name__ == "__main__":
    unittest.main()
