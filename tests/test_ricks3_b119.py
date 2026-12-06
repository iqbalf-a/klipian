"""B119 check of klipian/pack_check.py: a new ricks3 video's scene sets `underfoot` (small things round the people's feet); the videos made before B119 are not asked."""
import unittest
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

INDEX = 'import { RicksScene, type SceneDef } from "../../src/ricks3/Scene.tsx";\nconst def: SceneDef = { seconds: 8.4, cast, shots, parts: []%s };\n'


def foot_lines(name: str, extra: str) -> list[str]:
    d = folder(name, CAST)
    (d / "index.tsx").write_text(INDEX % extra, encoding="utf-8")
    return [l for l in pc.ricks3_lines(d, 8.4) if "B119" in l]


class UnderfootTest(unittest.TestCase):
    def test_new_video_needs_underfoot(self):
        self.assertEqual(len(foot_lines("new-video", "")), 1)
        self.assertEqual(foot_lines("new-video", ', underfoot: "grass"'), [])
        self.assertEqual(foot_lines("new-video", ', underfoot: [{ kind: "soil", who: ["ani"] }]'), [])

    def test_old_video_not_asked(self):
        self.assertEqual(foot_lines("penjual-berondong-yang-memangg", ""), [])


if __name__ == "__main__":
    unittest.main()
