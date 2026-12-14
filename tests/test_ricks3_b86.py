"""B86 camera checks of klipian/pack_check.py: frame() shots are read and pass, a hand-written one-shot-per-sentence list fails, es balok is grandfathered."""
import json, tempfile, unittest
from pathlib import Path
from klipian import pack_check as pc

CAST = '''import { V, frame, orbit, tiltTo, dolly, type Shot } from "../../src/ricks3/core.ts";
const SOLO = V(-1.1, 0, 1.0), TOP = { pos: V(0.3, 0.8, 0.9), h: 0.3 }, GROUP = V(2.0, 0, 1.1);
const solo = frame(SOLO, "medium", "eye");
export const shots: Shot[] = [
  { from: 0, target: "aerial", a: frame({ pos: V(0.5, 0, 1), h: 2.2 }, "aerial", "high"), b: dolly(frame({ pos: V(0.5, 0, 1), h: 2.2 }, "aerial", "high"), 0.04) },
  { from: 1.4, target: "solo", a: solo, b: dolly(solo, 0.12) },
  { from: 2.8, target: "face", a: frame(SOLO, "close", "eye"), b: dolly(frame(SOLO, "close", "eye"), 0.08) },
  { from: 4.2, target: "table", a: frame(TOP, "insert", "top", { w: 1.0 }) },
  { from: 5.6, target: "group", a: frame(GROUP, "wide", "low"), b: dolly(frame(GROUP, "wide", "low"), 0.1) },
  { from: 7.0, target: "tilt", a: solo, b: tiltTo(solo, V(-0.3, 0.95, 0.9)) },
];
'''

def folder(name: str, cast: str) -> Path:
    d = Path(tempfile.mkdtemp()) / name
    d.mkdir()
    (d / "cast.ts").write_text(cast, encoding="utf-8")
    (d / "words.json").write_text(json.dumps([]), encoding="utf-8")
    (d / "story.json").write_text(json.dumps({"beats": [{"dur": 8.4}]}), encoding="utf-8")
    return d

class B86(unittest.TestCase):
    def test_frame_shots_pass(self):
        out = pc.ricks3_lines(folder("new-video", CAST), 8.4)
        self.assertEqual([l for l in out if "B86" in l or "cannot read" in l], [], out)

    def test_no_target_and_flat_angles_fail(self):
        flat = CAST.replace(', target: "aerial"', "").replace('"top"', '"eye"').replace('"aerial", "high"', '"aerial", "eye"')
        out = "\n".join(pc.ricks3_lines(folder("new-video", flat), 8.4))
        self.assertIn("no `target`", out)
        self.assertIn("no top-down", out)

    def test_grandfathered(self):
        flat = CAST.replace('"top"', '"eye"').replace(', target: "aerial"', "")
        self.assertEqual([l for l in pc.ricks3_lines(folder("penjual-es-balok-yang-mengubur", flat), 8.4) if "B86" in l], [])

    def test_lens_is_read(self):
        wide = CAST.replace('import { V, frame,', 'import { V, lens, frame,').replace('a: solo, b: dolly(solo, 0.12)', 'a: lens(solo, 60), b: lens(dolly(solo, 0.12), 60)')
        out = pc.ricks3_lines(folder("new-video", wide), 8.4)
        self.assertEqual([l for l in out if "B86" in l or "cannot read" in l], [], out)

    def test_steep_medium_fails(self):
        steep = CAST.replace('frame(SOLO, "close", "eye")', 'frame(SOLO, "medium", "high")')
        self.assertIn("steep", "\n".join(pc.ricks3_lines(folder("new-video", steep), 8.4)))

    def test_apostrophe_in_a_comment(self):
        # the chicken video: "// Rohim's trough" in the shot list read as a string start, so the list ran on into world.tsx
        self.assertEqual(pc._balanced("[1, // Rohim's\n 2]", 0, "[", "]"), 18)
        self.assertEqual(pc._balanced('["a]"]', 0, "[", "]"), 6)

if __name__ == "__main__":
    unittest.main()
