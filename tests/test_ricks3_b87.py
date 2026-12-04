"""Set-look checks of klipian/pack_check.py. B99: a new ricks3 video uses the "rich" set (Poly Haven materials) and pins no older look; B100: its world has a ground that
runs past every frame (PHGround); B87's noise-texture WARN stays; the videos made before B87 (v1) and under B87 (toon-line) are grandfathered."""
import unittest
from pathlib import Path
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

WORLD_OK = ('import { PHGround } from "../../src/ricks3/stage.tsx";\n'
            'export const W = () => <group><PHGround ph="leafy_grass" /><RBox ph="kitchen_wood" size={[1, 1, 1]} pos={[0, 0.5, 0]} /></group>;\n')
WORLD_FLAT = 'export const W = () => <mesh><boxGeometry /><meshToonMaterial color="#f2a23a" /></mesh>;\n'
WORLD_NO_GROUND = 'export const W = () => <RBox ph="kitchen_wood" size={[1, 1, 1]} pos={[0, 0.5, 0]} />;\n'
NOISE = 'const t = painted(256, 256, (c) => { for (let i = 0; i < 900; i++) { c.fillRect(rnd(i) * 256, rnd(i + 9) * 256, 3, 3); } });\n'


def video(name: str, **files: str) -> Path:
    d = folder(name, CAST)
    for f, txt in files.items():
        (d / f).write_text(txt, encoding="utf-8")
    return d


def look_lines(d: Path) -> list[str]:
    return [l for l in pc.ricks3_lines(d, 8.4) if "B99" in l or "B100" in l]


class B99(unittest.TestCase):
    def test_rich_world_with_ground_passes(self):
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": WORLD_OK})), [])

    def test_flat_world_fails(self):
        out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_FLAT})))
        self.assertIn("no Poly Haven material", out)
        self.assertIn("B100", out)

    def test_no_ground_fails(self):
        out = look_lines(video("new-video", **{"world.tsx": WORLD_NO_GROUND}))
        self.assertEqual(len(out), 1)
        self.assertIn("PHGround", out[0])

    def test_older_look_pin_fails(self):
        for look in ("v1", "toon-line"):
            out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_OK, "index.tsx": f'const d = {{ seconds: 8, look: "{look}" }};\n'})))
            self.assertIn(f'pins look "{look}"', out)

    def test_older_videos_are_grandfathered(self):
        for slug in pc.RICKS3_LOOK_V1 + pc.RICKS3_LOOK_TOON:
            self.assertEqual(look_lines(video(slug, **{"world.tsx": WORLD_FLAT, "index.tsx": 'const d = { look: "v1" };\n'})), [])

    def test_noise_texture_warns(self):
        self.assertEqual(len(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": NOISE}))), 1)
        self.assertEqual(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": WORLD_OK})), [])


if __name__ == "__main__":
    unittest.main()
