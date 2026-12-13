"""B156 shade smooth (klipian/pack_check.py ricks3_smooth, a WARN that styleCheck prints): a round thing under 32 segments, a tube under 64 along or 12 round, a
curve sampled under 32 points and a sharp plain box or cylinder under 0.5 m are flagged; a `lowpoly:` comment (a far thing, a hex nut) and a straight 2-point
tube are not."""
import unittest
from tests.test_ricks3_b87 import WORLD_OK, video
from klipian import pack_check as pc

ROUGH = ('export const W = () => <group>\n'
         '  <Lathe profile={[[0, 0], [0.1, 0.1]]} seg={16} />\n'
         '  <Tube pts={[[0, 0, 0], [0, 0.1, 0.02], [0, 0.2, 0]]} r={0.01} seg={24} />\n'
         '  <mesh><boxGeometry args={[0.2, 0.1, 0.1]} /></mesh>\n'
         '  {lathe([[0, 0], [0.1, 0.1]], 12)}{tube([[0, 0, 0], [0, 1, 0]], 0.02, false, 6)}{shape.getPoints(12)}\n'
         '</group>;\n')
FINE = ('export const W = () => <group>\n'
        '  <Lathe profile={[[0, 0], [0.1, 0.1]]} seg={48} />\n'
        '  <Lathe profile={[[0, 0], [0.1, 0.1]]} seg={6} /> {/* lowpoly: a hex nut */}\n'
        '  <Tube pts={[[0, 0, 0], [1, 0, 0]]} r={0.01} seg={4} />\n'
        '  <mesh><boxGeometry args={[4, 3, 0.2]} /></mesh>\n'
        '  {lathe([[0, 0], [0.1, 0.1]], 32)}{tube([[0, 0, 0], [0, 1, 0]], 0.02, false, 12)}\n'
        '</group>;\n')


class B156(unittest.TestCase):
    def test_rough_parts_warn(self):
        out = pc.ricks3_smooth(video("new-video", **{"world.tsx": WORLD_OK, "props.tsx": ROUGH}))
        self.assertEqual(len(out), 1)
        for bit in ("6 round or sharp", "Lathe seg 16", "Tube seg 24", "a sharp boxGeometry", "lathe 12 segments", "tube 6 round", "getPoints(12)"):
            self.assertIn(bit, out[0])

    def test_smooth_far_and_straight_pass(self):
        self.assertEqual(pc.ricks3_smooth(video("new-video", **{"world.tsx": WORLD_OK, "props.tsx": FINE})), [])

    def test_it_is_a_warning_not_a_fail(self):
        d = video("new-video", **{"world.tsx": WORLD_OK, "props.tsx": ROUGH})
        self.assertFalse(any("B156" in l for l in pc.ricks3_lines(d, 8.4)))
        self.assertTrue(any("B156" in l for l in pc.ricks3_look_warnings(d)))


if __name__ == "__main__":
    unittest.main()
