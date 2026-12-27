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

    def test_a_new_video_has_the_deep_set(self):   # B210
        def said(name, tone):
            d = folder(name, CAST)
            (d / "index.tsx").write_text("export const V = () => <RicksScene def={{ shots, hits: []" + tone + " }} />;\n", encoding="utf-8")
            return "\n".join(pc.ricks3_look_warnings(d)).count("B210")
        self.assertEqual([said("new-video", ""), said("new-video", ', tone: "deep"'), said("petani-kastuba-yang-mengurung", ""), said(pc.RICKS3_INK_V1[0], "")], [1, 0, 0, 0])

    def test_a_new_video_has_loose_people(self):   # B211
        def said(name, extra):
            d = folder(name, CAST + extra)                                    # the members stand in cast.ts
            (d / "index.tsx").write_text("export const V = () => <RicksScene def={{ shots, hits: [] }} />;\n", encoding="utf-8")
            return "\n".join(pc.ricks3_look_warnings(d)).count("B211")
        self.assertEqual([said("new-video", ""), said("new-video", "const m = { lively: true, loose: true };\n"), said("petani-kastuba-yang-mengurung", "")], [1, 0, 0])

    def test_a_new_video_is_60_fps(self):   # B216
        def said(name, story, fps):
            d = folder(name, CAST)
            (d / "story.json").write_text(story, encoding="utf-8")
            (d / "index.tsx").write_text(f"const FPS = {fps};\nexport const V = () => <RicksScene def={{{{ shots, hits: [] }}}} />;\n", encoding="utf-8")
            return "\n".join(pc.ricks3_look_warnings(d)).count("B216")
        self.assertEqual([said("new-video", '{"fps": 60}', "storyJson.fps"), said("new-video", "{}", "storyJson.fps"), said("new-video", '{"fps": 60}', "30"), said("tukang-jalan-yang-menggergaji-v2", "{}", "30")], [0, 1, 1, 0])

    def test_the_loop_runs_into_frame_0(self):
        def said(name, start, sound):
            d = folder(name, CAST)
            (d / "index.tsx").write_text("export const V = () => <><RicksScene def={def} /><RicksScene def={{ ...def" + start + " }} /></>;\n", encoding="utf-8")
            (d / "sfx.ts").write_text("export const music = { track: 'x'" + sound + " };\n", encoding="utf-8")
            return "\n".join(pc.ricks3_look_warnings(d)).count("B191")
        self.assertEqual(said("new-video", "", ""), 2)
        self.assertEqual(said("new-video", ", start: -2", ", loop: true"), 0)
        self.assertEqual(said(pc.RICKS3_INK_V1[0], "", ""), 0)


if __name__ == "__main__":
    unittest.main()
