"""python -m unittest tests.test_motion_register : a -create run finds the project ian made for the topic by the slug, even when the story renamed it."""
import tempfile
import unittest

from klipian import motion, paths, profiles
from klipian.motion_register import slug_of_topic

TOPIC = "Ibu Kos yang Selalu Memasukkan Sendok Logam ke Panci Sup yang Keasinan"


class SlugOfTopic(unittest.TestCase):
    def test_brief_slug_and_numbered_slug_match(self):
        self.assertTrue(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukkan"))
        self.assertTrue(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukk-2"))

    def test_other_topic_does_not_match(self):
        self.assertFalse(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukkan-2"))
        self.assertFalse(slug_of_topic("Kenapa bau tanah setelah hujan", "ibu-kos-yang-selalu-memasukkan"))


class AllProfiles(unittest.TestCase):
    def test_the_list_holds_every_profile_with_its_name(self):          # B138: the Motion list is not one profile's
        paths.use_workspace(tempfile.mkdtemp())
        a, b = profiles.create("Satu")["id"], profiles.create("Dua")["id"]
        made = {}
        for pid in (a, b):
            token = paths.set_profile(pid)
            try:
                made[pid] = motion.create(f"topik {pid}", 40)["id"]
            finally:
                paths._profile.reset(token)
        token = paths.set_profile(a)
        try:
            rows = {p["id"]: (p["profile"], p["profileName"]) for p in motion.list_all_projects()}
            self.assertEqual(rows, {made[a]: (a, "Satu"), made[b]: (b, "Dua")})
            self.assertEqual([p["id"] for p in motion.list_projects()], [made[a]])      # the rest of klipian still sees one profile
        finally:
            paths._profile.reset(token)


if __name__ == "__main__":
    unittest.main()
