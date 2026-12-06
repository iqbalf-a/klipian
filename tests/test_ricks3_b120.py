"""B120 check of klipian/pack_check.py: every person of a new ricks3 video says their role (src/ricks3/roles.ts); the videos made before B120 are not asked."""
import unittest
from tests.test_ricks3_b86 import CAST, folder
from klipian import pack_check as pc

PEOPLE = 'import type { Person } from "../../src/ricks3/draw.ts";\nexport const ANI: Person = { skin: "#ffffff", hair: "cepak", hairColor: "#222", shirt: "#fff", shirt2: "#2b3a5c", garment: "service", pants: "#2b3a5c", shoe: "#333", build: "normal"%s };\n'


def role_lines(name: str, extra: str) -> list[str]:
    d = folder(name, CAST)
    (d / "people.ts").write_text(PEOPLE % extra, encoding="utf-8")
    return [l for l in pc.ricks3_lines(d, 8.4) if "B120" in l]


class RoleTest(unittest.TestCase):
    def test_new_video_needs_a_role(self):
        self.assertEqual(len(role_lines("new-video", "")), 1)
        self.assertIn("ANI", role_lines("new-video", "")[0])
        self.assertEqual(role_lines("new-video", ', role: "satpam", hat: "police", badge: true'), [])

    def test_old_video_not_asked(self):
        self.assertEqual(role_lines("penjual-kelapa-muda-yang-membu", ""), [])


if __name__ == "__main__":
    unittest.main()
