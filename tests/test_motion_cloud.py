"""Exercise the same Videos request before and after files arrive via git pull."""
import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from klipian import motion, motion_cloud, motion_register, paths, profiles
from klipian.server_motion import MotionRoutes


class Videos(MotionRoutes):
    def _send_json(self, response, status=200):
        assert status == 200
        return response["projects"]


class CloudTopics(unittest.TestCase):
    def setUp(self):
        tmp = tempfile.TemporaryDirectory()
        self.addCleanup(tmp.cleanup)
        self.root = Path(tmp.name)
        self.enterContext(patch.object(paths, "_workspace_override", self.root / "workspace"))
        self.enterContext(patch.object(motion, "VIDEOS_ROOT", self.root / "videos"))
        self.enterContext(patch.object(motion, "status", return_value={}))
        self.enterContext(patch.object(motion, "validate_story", return_value={"ok": True}))
        self.home = profiles.create("Other")["id"]
        profiles.update(self.home, {"defaults": {"motionHome": True}})
        self.addCleanup(paths._profile.reset, paths.set_profile(self.home))
        self.slug = "tombol-undo"
        self.story = {"look": "blocky", "duration": 120, "titles": ["Tombol Undo"]}
        self.list = Videos()._get_motion_projects

    def publish(self, video=True, profile="blok-town"):
        if video:
            folder = motion.videos_root() / self.slug
            folder.mkdir(parents=True, exist_ok=True)
            (folder / "index.tsx").touch()
            path = folder / "story.json"
        else:
            path = self.root / "stories" / (self.slug + ".json")
        motion._write(path, self.story)
        motion_cloud.announce(self.slug, profile)

    def test_pull_after_start_shows_other_profiles_and_skips_guest(self):
        self.assertEqual(self.list(), [])
        profiles.create("Blok Town")
        self.publish()
        token = paths.set_profile(paths.GUEST)
        try:
            self.assertEqual(self.list(), [])
            self.assertFalse((paths.profile_dir("blok-town") / "motion").exists())
        finally:
            paths._profile.reset(token)
        row, = self.list()
        self.assertEqual((row["profile"], row["look"], row["composition"]), ("blok-town", "blocky", self.slug))
        self.assertEqual(paths.current_profile(), self.home)
        self.assertEqual(self.list(), [row])

    def test_unavailable_cloud_profile_uses_local_home_once(self):
        self.publish()
        row, = self.list()
        self.assertEqual((row["profile"], row["composition"]), (self.home, self.slug))
        other = profiles.create("Blok Town")["id"]
        self.addCleanup(paths._profile.reset, paths.set_profile(other))
        self.assertEqual(self.list(), [row])

    def test_global_list_without_motion_home_or_matching_destination(self):
        profiles.update(self.home, {"defaults": {"motionHome": False}})
        profiles.create("Another")
        self.assertIsNone(profiles.motion_home())
        self.publish(False)
        first, = self.list()
        self.story["look"] = "2d"
        self.publish()
        final, = self.list()
        self.assertEqual((final["id"], final["profile"], final["look"]), (first["id"], self.home, "2d"))

    def test_manual_registration_and_deletion_win(self):
        self.publish(profile=self.home)
        pid = motion_register.register(self.slug, profile=self.home)["id"]
        p = motion.load(pid)
        p.update(title="Local", voice={"custom": True})
        motion.save(p)
        before = motion.load(pid)
        self.story["duration"] = 142
        self.publish(profile=self.home)
        self.assertEqual([x["id"] for x in self.list()], [pid])
        self.assertEqual(motion.load(pid), before)
        motion.delete_project(pid)
        self.assertEqual(self.list(), [])

    def test_stage_two_attaches_to_same_id_and_preserves_local_voice(self):
        self.publish(False, None)
        row, = self.list()
        self.assertFalse(row["composition"])
        pid = row["id"]
        p = motion.load(pid)
        p["voice"] = {"custom": True}
        motion.save(p)
        self.story["duration"] = 142
        self.publish(True, None)
        later, = self.list()
        self.assertEqual((later["id"], later["composition"]), (pid, self.slug))
        self.assertEqual(motion.story_of(pid)["duration"], 142)
        self.assertTrue(motion.load(pid)["voice"]["custom"])

    def test_local_story_untouched(self):
        self.publish(False, self.home)
        row, = self.list()
        local = dict(self.story, titles=["Local"])
        motion._accept(row["id"], local)
        self.publish(True, self.home)
        self.assertEqual(len(self.list()), 1)
        self.assertEqual(motion.story_of(row["id"]), local)
        self.assertFalse(motion.load(row["id"])["composition"])

    def test_later_pull_keeps_explicit_destination_even_if_home_differs(self):
        other = profiles.create("Blok Town")["id"]
        self.publish(False, other)
        first, = self.list()
        self.story["titles"] = ["New title"]
        self.publish(True, None)
        final, = self.list()
        self.assertEqual((final["id"], final["profile"], final["composition"]), (first["id"], other, self.slug))

    def test_deleting_a_first_stage_topic_prevents_recreation(self):
        self.publish(False, self.home)
        row, = self.list()
        motion.delete_project(row["id"])
        self.publish(True, self.home)
        self.assertEqual(self.list(), [])

    def test_only_announced_topics_and_valid_destinations(self):
        self.publish(profile=self.home)
        marker = motion_cloud.inbox() / (self.slug + ".json")
        marker.unlink()
        self.assertEqual(self.list(), [])
        marker.write_text("{}", encoding="utf-8")
        self.assertEqual(self.list(), [])
        marker.write_text(json.dumps({"profile": "../other", "stage": "video"}), encoding="utf-8")
        self.assertEqual(self.list(), [])
        with self.assertRaises(ValueError):
            motion_cloud.announce("../bad", self.home)
