"""POST /api/restart: refused when it would lose something, otherwise the server stops with the restart mark."""
import json
import os
import subprocess
import tempfile
import threading
import unittest
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from unittest.mock import patch

from klipian import activity, jobs, paths, profiles, server, social, youtube


class RestartTest(unittest.TestCase):
    def setUp(self):
        temp = tempfile.TemporaryDirectory()
        self.addCleanup(temp.cleanup)
        self.addCleanup(paths.use_workspace, paths._workspace_override)
        paths.use_workspace(temp.name)
        self.pid = profiles.create("Test")["id"]
        self.srv = ThreadingHTTPServer(("127.0.0.1", 0), server.Handler)
        self.srv.restart = False
        self.addCleanup(self.srv.server_close)
        self.loop = threading.Thread(target=self.srv.serve_forever, daemon=True)
        self.loop.start()
        self.addCleanup(self.srv.shutdown)

    def post(self, code=0, **env):
        conn = HTTPConnection(*self.srv.server_address, timeout=10)
        self.addCleanup(conn.close)
        with patch.dict(os.environ, env), patch.object(server.subprocess, "run", return_value=subprocess.CompletedProcess([], code)):
            conn.request("POST", "/api/restart", "{}", {"Content-Type": "application/json"})
            reply = conn.getresponse()
            return reply.status, json.loads(reply.read())

    def test_refusals_leave_it_running(self):
        with patch.dict(os.environ):
            os.environ.pop("KLIPIAN_CAN_RESTART", None)
            self.assertEqual(self.post()[0], 409)
        with patch.dict(jobs.JOBS, {"x": {"state": "running", "profile": self.pid, "total": 1}}):
            status, body = self.post(KLIPIAN_CAN_RESTART="1")
            self.assertEqual(status, 409)
            self.assertIn("Render", body["error"])
        self.assertEqual(self.post(code=1, KLIPIAN_CAN_RESTART="1")[0], 409)
        self.assertFalse(self.srv.restart)
        self.assertTrue(self.loop.is_alive())

    def test_restarts_when_idle(self):
        self.assertEqual(self.post(KLIPIAN_CAN_RESTART="1")[0], 200)
        self.loop.join(5)
        self.assertFalse(self.loop.is_alive())
        self.assertTrue(self.srv.restart)

    def test_uploads_count_as_busy(self):
        self.assertEqual(activity.busy(), [])
        with patch.object(youtube, "_BUSY_ROWS", {(self.pid, "c")}):
            self.assertEqual(activity.busy(), ["YouTube upload"])
        token = paths.set_profile(self.pid)
        from klipian import social_jobs
        social.save(social_jobs.QUEUE, {"k": {"state": "running", "run": social_jobs.RUN}})
        paths._profile.reset(token)
        self.assertEqual(activity.busy(), ["Social upload"])
