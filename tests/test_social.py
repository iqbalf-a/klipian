"""Offline provider contracts. Never use real profile data or contact a provider."""
import json
import tempfile
import threading
import time
import unittest
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest.mock import patch
from urllib.parse import parse_qs, urlsplit

from klipian import paths, profiles, schedule, social, social_jobs as jobs
from klipian.models import MediaInfo
from klipian.server import Handler


class SocialTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(paths.use_workspace, paths._workspace_override)
        paths.use_workspace(temp.name)
        self.addCleanup(paths._profile.reset, paths.set_profile(profiles.create("Test")["id"]))
        self.addCleanup(social._pending.clear)
        self.file = Path(paths.OUT_ROOT) / "manual" / "clip.mp4"
        self.file.parent.mkdir(exist_ok=True)
        self.file.write_bytes(b"sample")
        schedule.save_clips([dict(id="c", fileFolder="manual", file="clip.mp4", status="Draft")])
        self.net = self.enterContext(patch.object(social, "call"))
        self.enterContext(patch.object(jobs, "probe", return_value=MediaInfo("sample", 5, 720, 1280, 30, True)))
        self.enterContext(patch.object(social.time, "sleep"))
        self.redirect = "http://127.0.0.1:5177/ui/social-return.html"

    def login(self, name):
        result = social.begin(name, dict(client="client", secret="secret-value", redirect=self.redirect, direct=True))
        self.assertNotIn("secret-value", result["url"])
        self.state = result["state"]
        args = parse_qs(urlsplit(result["url"]).query)
        self.assertEqual(args["state"], [self.state])
        if name == "tiktok":
            self.assertIn("code_challenge", args)
        return self.redirect + "?code=abc&state=" + self.state

    def meta(self):
        url = self.login("meta")
        self.net.side_effect = [{"access_token": "user-token"}, {"access_token": "long-token"}, {"data": [
            {"id": "fb", "name": "Page", "access_token": "page-token",
             "instagram_business_account": {"id": "ig", "username": "handle"}}]}]
        result = social.finish("meta", url)
        self.assertEqual(result["pages"], [dict(id="fb", name="Page", ig_name="handle")])
        with self.assertRaises(social.Problem):
            social.select_page(dict(state=self.state, page="other"))
        result = social.select_page(dict(state=self.state, page="fb"))
        self.assertEqual(result["meta"]["ig_id"], "ig")
        self.assertNotIn("token", json.dumps(result))
        self.assertNotIn("secret-value", json.dumps(result))

    def tiktok(self):
        self.net.side_effect = [dict(access_token="access", refresh_token="refresh", expires_in=3600),
                                {"data": {"user": dict(open_id="tt", display_name="Tik")}}]
        result = social.finish("tiktok", self.login("tiktok"))
        self.assertNotIn("refresh", json.dumps(result))
        self.assertEqual(result["tiktok"]["name"], "Tik")

    def queue(self, platform="facebook", **fields):
        req = dict(platform=platform, clip="c", target={"facebook": "fb", "instagram": "ig", "tiktok": "tt"}[platform])
        stamp = jobs.handle(dict(action="prepare", **req))
        jobs.enqueue({**req, **stamp, **fields})
        return jobs.key("c", platform)

    def test_oauth_isolation_state_and_disconnect(self):
        url = self.login("meta")
        with self.assertRaises(social.Problem):
            social.finish("meta", url + "wrong")
        self.net.assert_not_called()
        self.meta()
        with self.assertRaises(social.Problem):
            social.finish("meta", url)
        paths.set_profile("another")
        self.assertFalse(social.status()["meta"]["configured"])
        paths.set_profile("test")
        self.assertTrue(social.status()["meta"]["configured"])
        jobs.handle(dict(action="disconnect", provider="meta"))
        self.assertFalse(social.status()["meta"]["configured"])

    def test_facebook_and_instagram(self):
        self.meta()
        fb = self.queue()
        with self.assertRaises(social.Problem):
            self.queue()
        self.net.side_effect = [dict(video_id="vid", upload_url="https://rupload.facebook.com/video-upload/vid"),
                                {"success": True}, {"success": True}, {"status": {"publishing_phase": {"status": "complete"}}}]
        jobs.process(fb)
        self.assertEqual(jobs.view("c")["facebook"]["state"], "done")
        self.net.side_effect = [{"id": "container"}, {"success": True}, {"status_code": "FINISHED"}, {"id": "reel"}]
        jobs.process(self.queue("instagram"))
        self.assertEqual(jobs.view("c")["instagram"]["remote"], "reel")
        row = schedule.get_row("c")
        self.assertEqual(row["status"], "Draft")
        self.assertEqual(set(row["uploads"]), {"facebook", "instagram"})

    def test_tiktok_inbox_and_refresh(self):
        self.tiktok()
        self.net.side_effect = [dict(access_token="next", refresh_token="new", expires_in=3600),
                                {"data": {"publish_id": "post", "upload_url": "https://open-upload.tiktokapis.com/file"}},
                                {}, {"data": {"status": "SEND_TO_USER_INBOX"}}]
        with patch.object(time, "time", return_value=time.time() + 4000):
            jobs.process(self.queue("tiktok"))
        self.assertEqual(social.read("social-tiktok")["account"]["refresh"], "new")
        self.assertEqual(jobs.view("c")["tiktok"]["state"], "inbox")
        self.assertEqual(schedule.uploads_of(schedule.get_row("c"))["tiktok"]["state"], "none")
        self.assertEqual(self.net.call_args_list[-2].kwargs["headers"]["Content-Range"], "bytes 0-5/6")

    def test_tiktok_direct_requires_consent(self):
        self.tiktok()
        with self.assertRaises(social.Problem):
            self.queue("tiktok", direct=True)
        self.net.side_effect = [{"data": dict(creator_username="Tik", privacy_level_options=["SELF_ONLY"], max_video_post_duration_sec=60)},
                                {"data": {"publish_id": "post", "upload_url": "https://open-upload.tiktokapis.com/file"}},
                                {}, {"data": {"status": "PUBLISH_COMPLETE"}}]
        jobs.process(self.queue("tiktok", direct=True, privacy="SELF_ONLY", consent=True))
        self.assertEqual(jobs.view("c")["tiktok"]["state"], "done")

    def test_schedule_cancel_and_changed_file(self):
        self.meta()
        key = self.queue(when=time.time() + 600)
        jobs.process(key)
        self.assertEqual(jobs.view("c")["facebook"]["state"], "queued")
        with self.assertRaises(social.Problem):
            jobs.handle(dict(action="disconnect", provider="meta"))
        jobs.handle(dict(action="clear", platform="facebook", clip="c"))
        key = self.queue()
        self.file.write_bytes(b"changed!")
        self.net.reset_mock()
        jobs.process(key)
        self.net.assert_not_called()
        self.assertEqual(jobs.view("c")["facebook"]["state"], "failed")

    def test_page_change_blocks_scheduled_send(self):
        self.meta()
        key = self.queue()
        self.net.side_effect = [{"id": "fb", "instagram_business_account": {"id": "different"}}]
        with self.assertRaises(social.Problem):
            jobs.handle(dict(action="check", provider="meta"))
        cfg = social.read("social-meta")
        cfg["account"]["id"] = "other"
        social.save("social-meta", cfg)
        self.net.reset_mock()
        jobs.process(key)
        self.net.assert_not_called()
        self.assertEqual(jobs.view("c")["facebook"]["state"], "failed")

    def test_interrupted_job_is_not_republished(self):
        self.meta()
        key = self.queue()
        items = jobs.jobs()
        items[key].update(state="running", run="old-session")
        social.save(jobs.QUEUE, items)
        self.net.reset_mock()
        jobs.process(key)
        self.net.assert_not_called()
        self.assertEqual(jobs.view("c")["facebook"]["state"], "failed")

    def test_provider_errors_not_exposed_or_retried(self):
        self.meta()
        self.net.side_effect = RuntimeError("page-token")
        key = self.queue()
        self.net.reset_mock()
        jobs.process(key)
        jobs.process(key)
        self.net.assert_called_once()
        self.assertEqual(jobs.view("c")["facebook"]["state"], "failed")
        self.assertNotIn("page-token", json.dumps(jobs.view("c")))

    def test_http_access(self):
        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.addCleanup(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.shutdown)
        for profile, expected in ((paths.GUEST, 403), ("test", 200)):
            conn = HTTPConnection(*server.server_address, timeout=5)
            conn.request("POST", "/api/social", '{"action":"status"}',
                         {"X-Klipian-Profile": profile, "Content-Type": "application/json"})
            reply = conn.getresponse()
            self.assertEqual(reply.status, expected, reply.read())
            conn.close()
