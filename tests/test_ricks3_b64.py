"""The offline Motion checker follows mixed walks and runs in the same order as the cast."""
import unittest

from klipian import pack_check as pc


class GaitCheck(unittest.TestCase):
    def check_track(self, beats):
        source = '''
const members = [{ name: "worker", at: [0, 0] }];
const tracks: Record<string, Beat[]> = {
  worker: [BEATS],
};
'''.replace("BEATS", beats)
        return pc.ricks3_walks(pc._R3(source, [{"w": "a", "a": 0}, {"w": "b", "a": 1}]))

    def test_mixed_track(self):
        self.assertEqual(self.check_track('''
          {t: 1, walk: [3.7, 0], dur: 1},
          {t: wa(0), run: [2.6, 0], dur: wa(1) - wa(0), prop: {hand: "l", kind: "helmet"}}
        '''), [])

    def test_limits(self):
        for gait, distance in [("walk", 1.11), ("run", 2.61)]:
            with self.subTest(gait=gait):
                errors = self.check_track(f'{{t: 0, {gait}: [0, {distance}], dur: 1}}')
                self.assertEqual(len(errors), 1)
                self.assertIn(f"FAIL {gait} (B64)", errors[0])

    def test_run_does_not_raise_the_next_walk_limit(self):
        errors = self.check_track('{t: 0, run: [2, 0], dur: 1}, {t: 1, walk: [0, 0], dur: 1}')
        self.assertEqual(len(errors), 1)
        self.assertIn("FAIL walk (B64)", errors[0])
