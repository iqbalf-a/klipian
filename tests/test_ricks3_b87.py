"""B87 set-look checks of klipian/pack_check.py: PBR materials and a look "v1" pin fail in a new video, noise textures warn, the pre-B87 videos are grandfathered."""
import unittest
from pathlib import Path
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

WORLD_OK = 'import { flatPlanks } from "../../src/ricks3/flat.ts";\nexport const W = () => <mesh><boxGeometry /><meshToonMaterial color="#f2a23a" /></mesh>;\n'
WORLD_PBR = 'export const W = () => <mesh><boxGeometry /><meshStandardMaterial color="#b87a45" roughness={0.8} /></mesh>;\n'
NOISE = 'const t = painted(256, 256, (c) => { for (let i = 0; i < 900; i++) { c.fillRect(rnd(i) * 256, rnd(i + 9) * 256, 3, 3); } });\n'
PIN = 'const d = { seconds: 8, look: "v1" };\n'


def video(name: str, **files: str) -> Path:
    d = folder(name, CAST)
    for f, txt in files.items():
        (d / f).write_text(txt, encoding="utf-8")
    return d


class B87(unittest.TestCase):
    def test_clean_new_video_passes(self):
        self.assertEqual([l for l in pc.ricks3_lines(video("new-video", **{"world.tsx": WORLD_OK}), 8.4) if "B87" in l], [])

    def test_pbr_material_fails(self):
        out = "\n".join(pc.ricks3_lines(video("new-video", **{"world.tsx": WORLD_PBR}), 8.4))
        self.assertIn("B87", out)
        self.assertIn("meshStandardMaterial", out)

    def test_v1_pin_fails(self):
        self.assertIn('pins look "v1"', "\n".join(pc.ricks3_lines(video("new-video", **{"index.tsx": PIN}), 8.4)))

    def test_pre_b87_videos_are_grandfathered(self):
        for slug in pc.RICKS3_LOOK_V1:
            self.assertEqual([l for l in pc.ricks3_lines(video(slug, **{"world.tsx": WORLD_PBR, "index.tsx": PIN}), 8.4) if "B87" in l], [])

    def test_noise_texture_warns(self):
        self.assertEqual(len(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": NOISE}))), 1)
        self.assertEqual(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": WORLD_OK})), [])


if __name__ == "__main__":
    unittest.main()
