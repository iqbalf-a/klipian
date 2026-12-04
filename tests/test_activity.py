"""activity.running(): the topbar's "N running" list, one profile at a time, finished jobs and batch sub-jobs left out."""
import unittest

from klipian import activity, claude_api, jobs, motion, ytdl


class RunningTest(unittest.TestCase):
    def setUp(self):
        self.saved = (dict(jobs.JOBS), dict(motion._JOBS), dict(ytdl._JOBS), dict(claude_api._JOBS))
        for reg in (jobs.JOBS, motion._JOBS, ytdl._JOBS, claude_api._JOBS):
            reg.clear()

    def tearDown(self):
        for reg, old in zip((jobs.JOBS, motion._JOBS, ytdl._JOBS, claude_api._JOBS), self.saved):
            reg.clear()
            reg.update(old)

    def test_lists_only_this_profiles_live_jobs(self):
        jobs.JOBS.update({
            "r1": {"state": "running", "profile": "a", "total": 1, "current": "Bau Keparat", "percent": 64.4},
            "t1": {"state": "queued", "profile": "a", "key": "k", "video": "ep1.mp4", "percent": 0},
            "sp": {"state": "running", "profile": "a", "turns": [], "video": "ep1.mp4"},
            "b1": {"state": "running", "profile": "a", "items": [{}, {"percent": 30}, {}], "index": 1, "current": "Hook"},
            "b1s": {"state": "running", "profile": "a", "total": 1, "mirror": {"batch": "b1", "index": 1}},
            "old": {"state": "done", "profile": "a", "total": 1},
            "other": {"state": "running", "profile": "b", "total": 1},
        })
        ytdl._JOBS["d1"] = {"state": "running", "profile": "a", "title": None, "videoId": "xyz", "percent": 12}
        claude_api._JOBS["c1"] = {"state": "running", "profile": "a", "message": "Reading the transcript"}
        claude_api._JOBS["c2"] = {"state": "done", "profile": "a"}
        got = activity.running("a")
        self.assertEqual([(j["kind"], j["label"]) for j in got], [
            ("Render", "Bau Keparat"), ("Transcribe", "ep1.mp4"), ("Speakers", "ep1.mp4"), ("Render", "Hook (2 of 3)"),
            ("Download", "xyz"), ("Claude", "Reading the transcript")])
        self.assertEqual(got[0]["percent"], 64)
        self.assertEqual(got[1]["state"], "queued")
        self.assertEqual(got[3]["percent"], 30)
        self.assertEqual(activity.running("b")[0]["kind"], "Render")
        self.assertEqual(activity.running("c"), [])

    def test_motion_job_named_by_its_id_when_the_project_is_gone(self):
        motion._JOBS[("a", "zz-no-such-project")] = {"state": "running", "profile": "a", "kind": "render", "id": "zz-no-such-project", "percent": 50}
        self.assertEqual(activity.running("a"), [{"kind": "Motion render", "label": "zz-no-such-project", "state": "running",
                                                  "percent": 50, "href": "/create-motion"}])

    def test_register_job_tags_the_profile(self):
        jobs._register_job("x1", {"state": "running", "total": 1})
        self.assertIn("profile", jobs.JOBS["x1"])


if __name__ == "__main__":
    unittest.main()
