"""python -m unittest tests.test_motion_render_to : a Motion render is saved in the profile chosen on the Render step (ian 2026-12-09)."""
import tempfile
import unittest
from unittest import mock

from klipian import motion, paths, profiles, schedule


class RenderTo(unittest.TestCase):
    def setUp(self):
        paths.use_workspace(tempfile.mkdtemp())
        self.a, self.b = profiles.create("Satu")["id"], profiles.create("Dua")["id"]

    def _as(self, pid):
        token = paths.set_profile(pid)
        self.addCleanup(paths._profile.reset, token)

    def _row(self, pid, title):
        token = paths.set_profile(pid)
        try:
            return schedule.add_file_row(title, f"{title}.mp4", None)[0]
        finally:
            paths._profile.reset(token)

    def test_the_target(self):
        self._as(self.a)
        self.assertEqual(motion.render_target(None), self.a)                 # the tab's profile by default
        self.assertEqual(motion.render_target(self.b), self.b)
        for bad in (paths.GUEST, paths.ADMIN, "nope", "../x"):
            with self.assertRaises(motion.MotionError):
                motion.render_target(bad)

    def test_the_guest_renders_only_into_the_guest(self):
        profiles.ensure_dirs(paths.GUEST)
        self._as(paths.GUEST)
        self.assertEqual(motion.render_target(None), paths.GUEST)
        with self.assertRaises(motion.MotionError):
            motion.render_target(self.a)
        self.assertEqual(motion.list_all_projects(), [])                     # the Guest keeps to its own videos

    def test_a_render_moved_to_another_profile_trashes_the_old_row(self):
        self._as(self.a)
        r1 = self._row(self.a, "satu")
        self.assertEqual(motion._drop_old_render({"rowId": r1, "profile": self.a}, self.b), "")
        self.assertIsNone(motion._row_in(self.a, r1))                       # gone from Satu's Clips (kept in its trash, Undo)
        r2 = self._row(self.a, "dua")
        self.assertEqual(motion._drop_old_render({"rowId": r2, "profile": self.a}, self.a), "")   # the same profile: untouched
        self.assertIsNotNone(motion._row_in(self.a, r2))

    def test_a_scheduled_or_uploaded_row_stays(self):
        self._as(self.a)
        r = self._row(self.a, "tiga")
        schedule.mark_uploads([r], "youtube", "scheduled", "2026-12-20", "10:00")
        note = motion._drop_old_render({"rowId": r, "profile": self.a}, self.b)
        self.assertIn("stays in", note)
        self.assertIsNotNone(motion._row_in(self.a, r))

    def test_a_profile_can_leave_the_source_links_out(self):
        profiles.update(self.b, {"defaults": {"motionSources": False}})
        facts, story = [{"status": "checked", "sources": ["https://example.org/a"]}], {"post": {"description": "Teks."}}
        for pid, there in ((self.a, True), (self.b, False)):
            token = paths.set_profile(pid)
            try:
                with mock.patch.object(motion, "facts_of", return_value=facts):
                    row = schedule.get_row(motion._add_clip_row({"id": "x", "title": "Judul"}, story, "judul.mp4")[0])
            finally:
                paths._profile.reset(token)
            for field in ("description", "tiktokCaption"):
                self.assertIn("Teks.", row[field])
                self.assertEqual("example.org" in row[field] or "Sumber" in row[field], there)
        profiles.update(self.b, {"defaults": {"motionSources": True}})       # ticked again on the settings form
        self.assertNotIn("motionSources", profiles.defaults(self.b))


if __name__ == "__main__":
    unittest.main()
