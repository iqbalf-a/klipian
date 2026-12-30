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

    def test_a_waiting_send_shows_its_time(self):
        self.meta()
        when = int(time.time()) + 3600
        self.queue(when=when)
        row = schedule.with_missing_flags(schedule.load_clips())[0]
        self.assertEqual((row["sends"], row["sendsAt"]), ({"facebook": "queued"}, {"facebook": when}))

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

    def test_facebook_completed_and_repost(self):
        self.meta()
        start = [dict(video_id="vid", upload_url="https://rupload.facebook.com/video-upload/vid"), {"success": True}, {"success": True}]
        self.net.side_effect = [*start, {"status": {"publishing_phase": {"status": "completed"}}}]
        jobs.process(self.queue())
        self.assertEqual(jobs.view("c")["facebook"]["state"], "done")
        with self.assertRaises(social.Problem):
            self.queue()
        schedule.mark_uploads(["c"], "facebook", "none")
        self.assertEqual(jobs.view("c"), {})
        self.net.side_effect = [*start, {"status": {"processing_phase": {"status": "error", "error": {"message": "Bad ratio"}}}}]
        jobs.process(self.queue())
        self.assertEqual(jobs.view("c")["facebook"]["state"], "failed")
        self.assertIn("Bad ratio", jobs.view("c")["facebook"]["message"])

    def test_reel_length(self):
        self.meta()
        for seconds, platform, ok in ((2, "facebook", False), (90.4, "facebook", True), (175, "facebook", False),
                                      (175, "instagram", True), (901, "instagram", False)):
            jobs.probe.return_value = MediaInfo("sample", seconds, 720, 1280, 30, True)
            with self.subTest(seconds=seconds, platform=platform):
                if ok:
                    self.queue(platform)
                else:
                    with self.assertRaisesRegex(social.Problem, "seconds"):
                        self.queue(platform)

    def test_localhost_login_returns_on_loopback(self):
        self.redirect = "http://localhost:5177/ui/social-return.html"
        url = self.login("meta").replace("localhost", "127.0.0.1")
        with self.assertRaisesRegex(social.Problem, "does not match"):
            social.finish("meta", url.replace("5177", "9999"))
        self.net.side_effect = [{"access_token": "u"}, {"access_token": "l"},
                                {"data": [{"id": "fb", "name": "Page", "access_token": "p"}]}]
        self.assertEqual(len(social.finish("meta", url)["pages"]), 1)
        self.assertEqual(self.net.call_args_list[0].kwargs["form"]["redirect_uri"], self.redirect)

    def test_reason_keeps_words_and_hides_credentials(self):
        meta = json.dumps({"error": {"message": "Bad token tok-1 EAAabcdefghijklmnop", "code": 190}})
        self.assertEqual(social.reason(meta, ["tok-1", None, ""]), " Bad token [hidden] [hidden] · 190")
        self.assertEqual(social.reason('{"error":"invalid_grant","error_description":"Expired"}'), " invalid_grant · Expired")
        self.assertEqual(social.reason("<html>"), "")
        self.assertEqual(social.reason("[]"), "")

    def test_tiktok_inbox_and_refresh(self):
        self.tiktok()
        self.net.side_effect = [dict(access_token="next", refresh_token="new", expires_in=3600),
                                {"data": {"publish_id": "post", "upload_url": "https://open-upload.tiktokapis.com/file"}},
                                {}, {"data": {"status": "SEND_TO_USER_INBOX"}}]
        with patch.object(time, "time", return_value=time.time() + 4000):
            jobs.process(self.queue("tiktok"))
        self.assertEqual(social.read("social-tiktok")["account"]["refresh"], "new")
        self.assertEqual(jobs.view("c")["tiktok"]["state"], "inbox")
        self.assertEqual(schedule.with_missing_flags(schedule.load_clips())[0]["sends"], {"tiktok": "inbox"})
        self.assertEqual(schedule.uploads_of(schedule.get_row("c"))["tiktok"]["state"], "none")
        self.assertEqual(self.net.call_args_list[-2].kwargs["headers"]["Content-Range"], "bytes 0-5/6")

    def test_tiktok_dropped_connection_resends_only_the_chunk(self):
        def refused(status):
            exc = social.Problem("HTTP")
            exc.http = status
            return exc
        drop = social.Interrupted("dropped")
        init = {"data": {"publish_id": "post", "upload_url": "https://open-upload.tiktokapis.com/file"}}
        self.file.write_bytes(b"x" * (11 * 1024 * 1024))
        self.tiktok()
        self.net.reset_mock()
        self.net.side_effect = [init, drop, {}, refused(503), drop, refused(416), drop, {"data": {"status": "SEND_TO_USER_INBOX"}}]
        jobs.process(self.queue("tiktok"))
        self.assertEqual(jobs.view("c")["tiktok"]["state"], "inbox")
        sent = [c.kwargs["headers"]["Content-Range"] for c in self.net.call_args_list if c.kwargs.get("method") == "PUT"]
        a, b = "bytes 0-5242879/11534336", "bytes 5242880-11534335/11534336"
        self.assertEqual(sent, [a, a, b, b, b])

        jobs.handle(dict(action="clear", platform="tiktok", clip="c"))
        self.net.reset_mock()
        self.net.side_effect = [init, *[drop] * 4]
        jobs.process(self.queue("tiktok"))
        self.assertIn("was not sent", jobs.view("c")["tiktok"]["message"])
        jobs.handle(dict(action="clear", platform="tiktok", clip="c"))
        self.net.reset_mock()
        self.net.side_effect = [init, refused(416)]
        jobs.process(self.queue("tiktok"))
        self.assertEqual(jobs.view("c")["tiktok"]["state"], "failed")
        jobs.handle(dict(action="clear", platform="tiktok", clip="c"))
        self.net.reset_mock()
        self.net.side_effect = drop
        jobs.process(self.queue("tiktok"))
        self.net.assert_called_once()                    # opening a new upload is never repeated

    def test_tiktok_direct_box_alone_and_granted_scope(self):
        self.tiktok()
        blank = dict(client="", secret="", redirect=self.redirect)
        self.assertNotIn("video.publish", social.begin("tiktok", dict(blank, direct=False))["url"])
        def again(scope):
            start = social.begin("tiktok", dict(blank, direct=True))
            self.assertIn("video.publish", start["url"])
            self.net.side_effect = [dict(access_token="a", refresh_token="r", expires_in=3600, scope=scope),
                                    {"data": {"user": dict(open_id="tt", display_name="Tik")}}]
            return social.finish("tiktok", self.redirect + "?code=abc&state=" + start["state"])["tiktok"]["direct"]
        self.assertTrue(again("user.info.basic,video.upload,video.publish"))
        self.assertFalse(again("user.info.basic,video.upload"))
        start = social.begin("tiktok", dict(blank, direct=True))
        with self.assertRaisesRegex(social.Problem, "access_denied"):
            social.finish("tiktok", self.redirect + "?error=access_denied&state=" + start["state"])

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

    def test_open_folder_of_a_clip(self):
        server = ThreadingHTTPServer(("127.0.0.1", 0), Handler)
        self.addCleanup(server.server_close)
        threading.Thread(target=server.serve_forever, daemon=True).start()
        self.addCleanup(server.shutdown)
        with patch("klipian.server_render.subprocess.Popen") as opened:
            for clip, expected in (("missing", 404), ("c", 200)):
                conn = HTTPConnection(*server.server_address, timeout=5)
                conn.request("POST", "/api/open-folder", json.dumps({"clip": clip}),
                             {"X-Klipian-Profile": "test", "Content-Type": "application/json"})
                reply = conn.getresponse()
                self.assertEqual(reply.status, expected, reply.read())
                conn.close()
        opened.assert_called_once()
        self.assertIn("manual", str(opened.call_args.args[0]))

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
