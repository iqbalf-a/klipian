"""python -m unittest tests.test_motion_register : a -create run finds the project ian made for the topic by the slug, even when the story renamed it."""
import json
import tempfile
import unittest
from pathlib import Path

from klipian import motion, paths, profiles
from klipian import motion_register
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


class RegisterEverywhere(unittest.TestCase):
    """B138 (audit-005 #7): -create finds the topic in any profile and never makes a second project for it."""
    def setUp(self):
        root = Path(tempfile.mkdtemp())
        paths.use_workspace(str(root / "ws"))
        self.old_root = motion.VIDEOS_ROOT
        motion.VIDEOS_ROOT = root / "videos"
        self.addCleanup(setattr, motion, "VIDEOS_ROOT", self.old_root)
        (root / "videos" / "uji-slug").mkdir(parents=True)
        (root / "videos" / "uji-slug" / "story.json").write_text(json.dumps({"titles": ["Uji"], "duration": 40, "look": "2d"}), encoding="utf-8")

    def test_a_project_in_another_profile_is_found_there(self):
        other = profiles.create("Lain")["id"]
        home = profiles.create("Rumah")["id"]
        profiles.update(home, {"defaults": {"motionHome": True}})         # new -create videos go to the marked profile (audit-005 #13)
        token = paths.set_profile(other)
        try:
            pid = motion.create("uji topik", 40)["id"]
            p = motion.load(pid)
            p["composition"] = "uji-slug"
            motion.save(p)
        finally:
            paths._profile.reset(token)
        r = motion_register.register("uji-slug")
        self.assertEqual((r["id"], r["created"], r["profile"]), (pid, False, other))
        token = paths.set_profile(home)
        try:
            self.assertEqual(motion.list_projects(), [])                   # nothing made in the home profile
        finally:
            paths._profile.reset(token)

    def test_a_revised_story_replaces_the_one_taken(self):               # the angka video: a revised script's voice was matched to the old beats
        home = profiles.create("Rumah")["id"]
        first = motion_register.register("uji-slug", profile=home)
        story = Path(motion.VIDEOS_ROOT) / "uji-slug" / "story.json"
        story.write_text(json.dumps({"titles": ["Uji"], "duration": 50, "look": "2d"}), encoding="utf-8")
        again = motion_register.register("uji-slug")
        token = paths.set_profile(home)
        try:
            self.assertEqual((again["id"], again["created"]), (first["id"], False))
            self.assertEqual(motion.story_of(first["id"])["duration"], 50)
            self.assertEqual(motion.folder_state(first["id"])["state"], "loaded")
        finally:
            paths._profile.reset(token)

    def test_the_home_is_the_marked_profile_else_the_only_one_else_refused(self):
        a = profiles.create("Satu")["id"]
        self.assertEqual(motion_register.home_profile(), a)                 # the only profile
        b = profiles.create("Dua")["id"]
        with self.assertRaises(motion.MotionError) as e:                    # two and none marked: say how to choose, never guess a name
            motion_register.home_profile()
        self.assertIn("New -create videos go here", str(e.exception))
        profiles.update(b, {"defaults": {"motionHome": True}})
        self.assertEqual(motion_register.home_profile(), b)
        profiles.update(a, {"defaults": {"motionHome": True}})              # one home at a time: the mark leaves b
        self.assertEqual((motion_register.home_profile(), profiles.defaults(b).get("motionHome")), (a, None))
        self.assertEqual(motion_register.home_profile(b), b)                # --profile wins

    def test_a_missing_home_profile_is_refused(self):
        with self.assertRaises(motion.MotionError):
            motion_register.register("uji-slug", profile="tidak-ada")
        from klipian import motion_import
        with self.assertRaises(motion.MotionError):                         # refused before the zip is even read: no folder left behind
            motion_import.import_zip("tidak-ada.zip", profile="tidak-ada")


if __name__ == "__main__":
    unittest.main()
