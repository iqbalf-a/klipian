"""B124 and B126 checks of klipian/pack_check.py (check.py of the skill zips, so an AI that cannot render or run styleCheck learns them): at most one woman
among the people with a role, two men beside her; a narration that names a night time sets `time: "night"` (a WARN, "semalam" is not a night word)."""
import json
import unittest
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

MAN = 'export const {n}: Person = {{ role: "warga", skin: "#ffffff", hair: "cepak", shirt: "#fff", build: "normal" }};\n'
WOMAN = 'export const {n}: Person = {{ role: "warga", skin: "#ffffff", hair: "bob", lashes: true, shirt: "#fff", build: "normal" }};\n'


def women_lines(*people: str) -> list[str]:
    d = folder("new-video", CAST)
    (d / "people.ts").write_text('import type { Person } from "../../src/ricks3/draw.ts";\n' + "".join(t.format(n=f"P{i}") for i, t in enumerate(people)), encoding="utf-8")
    return [l for l in pc.ricks3_lines(d, 8.4) if "B124" in l]


def time_lines(narration: str, night: bool = False) -> list[str]:
    d = folder("new-video", CAST)
    (d / "story.json").write_text(json.dumps({"beats": [{"dur": 8.4, "narration": narration}]}), encoding="utf-8")
    if night:
        (d / "index.tsx").write_text('const mainDef: SceneDef = { seconds: 8.4, time: "night" };\n', encoding="utf-8")
    return [l for l in pc.ricks3_lines(d, 8.4) if "B126" in l]


class WomenTest(unittest.TestCase):
    def test_one_woman_beside_two_men(self):
        self.assertEqual(women_lines(MAN, MAN, WOMAN), [])

    def test_two_women_or_too_few_men(self):
        self.assertEqual(len(women_lines(MAN, MAN, MAN, WOMAN, WOMAN)), 1)
        self.assertEqual(len(women_lines(MAN, WOMAN)), 1)


class TimeTest(unittest.TestCase):
    def test_night_word_needs_night_scene(self):
        out = time_lines("Jam empat subuh, Karyo sudah menyalakan tungku.")
        self.assertEqual(len(out), 1)
        self.assertTrue(out[0].startswith("WARN") and "subuh" in out[0])
        self.assertEqual(time_lines("Jam empat subuh, Karyo sudah menyalakan tungku.", night=True), [])

    def test_day_story_and_semalam_pass(self):
        self.assertEqual(time_lines("Pagi itu Sapto menyiram lantainya. Semalam hujan turun."), [])


if __name__ == "__main__":
    unittest.main()
