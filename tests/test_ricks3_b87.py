"""Set-look checks of klipian/pack_check.py. B99: a new ricks3 video uses the "rich" set (materials made in code, B105) and pins no older look; B100: its world has a ground
that runs past every frame (PHGround); B105: its props are modelled in code (Lathe / Tube / Bevel) and it loads no file; B87's noise-texture WARN stays; the videos made before B87 (v1) and under B87 (toon-line) are grandfathered."""
import unittest
from pathlib import Path
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

WORLD_OK = ('import { PHGround } from "../../src/ricks3/stage.tsx";\n'
            'export const W = () => <group><PHGround ph="grass" /><RBox ph="wood" size={[1, 1, 1]} pos={[0, 0.5, 0]} /><Lathe profile={[[0, 0], [0.1, 0.1]]} /></group>;\n')
WORLD_FLAT = 'export const W = () => <mesh><boxGeometry /><meshToonMaterial color="#f2a23a" /></mesh>;\n'
WORLD_NO_GROUND = 'export const W = () => <group><RBox ph="wood" size={[1, 1, 1]} pos={[0, 0.5, 0]} /><Tube pts={[]} r={0.01} /></group>;\n'
NOISE = 'const t = painted(256, 256, (c) => { for (let i = 0; i < 900; i++) { c.fillRect(rnd(i) * 256, rnd(i + 9) * 256, 3, 3); } });\n'


def video(name: str, **files: str) -> Path:
    d = folder(name, CAST)
    for f, txt in files.items():
        (d / f).write_text(txt, encoding="utf-8")
    return d


def look_lines(d: Path) -> list[str]:
    return [l for l in pc.ricks3_lines(d, 8.4) if "B99" in l or "B100" in l or "B105" in l]


class B99(unittest.TestCase):
    def test_rich_world_with_ground_passes(self):
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": WORLD_OK})), [])

    def test_flat_world_fails(self):
        out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_FLAT})))
        self.assertIn("no real-looking material", out)
        self.assertIn("B100", out)
        self.assertIn("no prop is modelled", out)

    def test_no_ground_fails(self):
        out = look_lines(video("new-video", **{"world.tsx": WORLD_NO_GROUND}))
        self.assertEqual(len(out), 1)
        self.assertIn("PHGround", out[0])

    def test_mostly_primitives_fails(self):
        prims = "".join(f'<Cyl r={{0.1}} h={{0.2}} pos={{[{i}, 0, 0]}} />' for i in range(3))
        out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_OK + f"export const P = () => <group>{prims}</group>;\n"})))
        self.assertIn("4 plain primitives", out)          # 3 cylinders and WORLD_OK's 1 m box against its one Lathe

    def test_small_plain_boxes_count_walls_do_not(self):
        props = "".join(f'<RBox size={{[0.1, 0.02, 0.24]}} pos={{[{i}, 0, 0]}} />' for i in range(2)) + '<RBox size={[5.2, 3.2, 0.12]} pos={[0, 1.6, -2]} />'
        out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_OK + f"export const P = () => <group>{props}</group>;\n"})))
        self.assertIn("3 plain primitives", out)          # two sandals and WORLD_OK's box, not the wall
        ok = WORLD_OK + 'export const P = () => <group><Extrude outline={[[0, 0], [1, 0], [0, 1]]} depth={0.02} /><Blob size={[0.1, 0.1, 0.1]} /></group>;\n'
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": ok})), [])

    def test_made_props_count_as_modelled(self):   # B112: <Made> and the made.tsx builders are modelled shapes
        made = ('import { PHGround } from "../../src/ricks3/stage.tsx";\n'
                'const POT = () => ({ steel: lathe([[0, 0], [0.3, 0.4]]), handle: [tube([[0, 0, 0], [0.1, 0.1, 0]], 0.01)] });\n'
                'export const W = () => <group><PHGround ph="grass" /><RBox ph="wood" size={[4, 0.1, 4]} /><Made id="pot" parts={POT} mat={{}} />'
                '<Cyl r={0.1} h={0.2} /><Cyl r={0.1} h={0.2} /></group>;\n')
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": made})), [])
        self.assertIn("against 1 modelled", "\n".join(look_lines(video("new-video", **{"world.tsx": made.replace('lathe(', 'Q(').replace('tube(', 'Q(').replace('<Made id="pot" parts={POT} mat={{}} />', '<Lathe profile={[]} />')}))))

    def test_sculpted_parts_count_as_modelled(self):   # B113: a part meshed with sculpt() from sdf.ts is a modelled shape
        made = ('import { PHGround } from "../../src/ricks3/stage.tsx";\n'
                'const BUN = () => ({ bread: sculpt(SU(0.02, ell([0, 0.04, 0], [0.06, 0.04, 0.05]), sph([0, 0.06, 0], 0.03)), [[-0.1, -0.02, -0.1], [0.1, 0.12, 0.1]], 70) });\n'
                'export const W = () => <group><PHGround ph="grass" /><RBox ph="wood" size={[4, 0.1, 4]} /><Cyl r={0.1} h={0.2} /></group>;\n')
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": made})), [])

    def test_painted_ground_and_places_count(self):   # B187, B188: a Lawn or a PaintedGround is the ground, the parts of places.tsx are modelled shapes
        mine = 'export const W = () => <group><PaintedGround tones={T} size={[200, 200]} /><Excavator p={[0, 0, -6]} /><Cyl r={0.1} h={0.2} /></group>;\n'
        self.assertEqual(look_lines(video("new-video", **{"world.tsx": mine})), [])
        self.assertIn("no off-stage", "\n".join(look_lines(video("new-video", **{"world.tsx": mine.replace("PaintedGround", "Floor")}))))

    def test_loaded_file_fails(self):
        out = "\n".join(look_lines(video("new-video", **{"world.tsx": WORLD_OK + 'const t = useTexture("wood.jpg");\n'})))
        self.assertIn("no downloaded assets", out)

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
        scene = 'export const V = () => <RicksScene def={{ seconds: 3, cast, shots, parts }} />;\n'   # B114: a scene without the video's sounds
        self.assertIn("B114", "\n".join(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": WORLD_OK, "index.tsx": scene}))))
        self.assertEqual(pc.ricks3_look_warnings(video("new-video", **{"world.tsx": WORLD_OK, "index.tsx": scene.replace("parts }}", "parts, hits: sfx(story), look: \"ink\", tone: \"deep\" }}"), "cast.ts": CAST.replace("target: \"face\",", "target: \"face\", glide: 0.6,") + "\nconst M = { loose: true };\n", "story.json": '{"fps": 60}'})), [])


if __name__ == "__main__":
    unittest.main()
