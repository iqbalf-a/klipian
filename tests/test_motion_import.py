"""python -m unittest tests.test_motion_import : the zip checks (no Node needed) and one round trip of a real video of each look (needs Node + npm install)."""
import io
import json
import shutil
import tempfile
import unittest
import zipfile
from pathlib import Path

from klipian import motion, motion_import, motion_pack, paths


def _zip(files: dict[str, bytes]) -> str:
    f = Path(tempfile.mkdtemp()) / "v.zip"
    with zipfile.ZipFile(f, "w") as z:
        for k, v in files.items():
            z.writestr(k, v)
    return str(f)


OK = {"my-video/index.tsx": b"x", "my-video/story.json": b"{}", "my-video/meta.json": b"{}"}


class ZipChecks(unittest.TestCase):
    def bad(self, files):
        with self.assertRaises(motion.MotionError):
            with zipfile.ZipFile(_zip(files)) as z:
                motion_import._members(z)

    def test_good(self):
        with zipfile.ZipFile(_zip(OK)) as z:
            self.assertEqual(motion_import._members(z)[0], "my-video")

    def test_not_a_zip_is_a_message(self):
        f = Path(tempfile.mkdtemp()) / "x.zip"
        f.write_bytes(b"not a zip")
        for fn in (motion_import.check_zip, lambda z: motion_import.import_for_project("anything", z)):
            with self.assertRaises(motion.MotionError):
                fn(str(f))

    def test_bad(self):
        self.bad({**OK, "my-video/../evil.ts": b"x"})
        self.bad({**OK, "/abs/x.ts": b"x"})
        self.bad({**OK, "my-video/run.exe": b"x"})
        self.bad({**OK, "other/index.tsx": b"x"})
        self.bad({"My_Video/index.tsx": b"x", "My_Video/story.json": b"{}", "My_Video/meta.json": b"{}"})
        self.bad({k: v for k, v in OK.items() if "meta" not in k})


class ZipRoute(unittest.TestCase):
    def test_option_forces_voice_first(self):
        o = motion.normalize_options({"maker": "zip", "flow": "picture"})
        self.assertEqual((o["maker"], o["flow"]), ("zip", "voice"))
        self.assertEqual(motion.normalize_options({})["maker"], "claude-code")
        with self.assertRaises(motion.MotionError):
            motion.normalize_options({"maker": "nope"})

    def test_brief_says_zip_mode(self):
        paths.use_workspace(tempfile.mkdtemp())
        p = motion.create("kenapa langit biru", 40, options={"maker": "zip", "look": "2d"})
        text = motion.build_brief(motion.load(p["id"]))
        self.assertIn("Zip mode", text)
        self.assertIn("Stage 1 delivers no zip", text)
        plain = motion.create("kenapa laut biru", 40)
        self.assertNotIn("Zip mode", motion.build_brief(motion.load(plain["id"])))


class RoundTrip(unittest.TestCase):
    def test_each_look(self):
        ok, why = motion._node.ready()
        if not ok:
            self.skipTest(why)
        paths.use_workspace(tempfile.mkdtemp())
        for look, slug in motion_pack.EXAMPLES.items():
            src = motion.videos_root() / slug
            new = f"zz-test-{look}".replace("2d", "twod")
            buf = io.BytesIO()
            with zipfile.ZipFile(buf, "w") as z:
                for f in src.iterdir():
                    if f.is_file() and f.suffix in motion_import.ALLOWED:
                        z.write(f, f"{new}/{f.name}")
            zp = Path(tempfile.mkdtemp()) / f"{new}.zip"
            zp.write_bytes(buf.getvalue())
            try:
                with self.assertRaises(motion.MotionError):           # a copy of a video that exists breaks the uniqueness rules: refused, nothing left behind
                    motion_import.import_zip(str(zp))
                self.assertFalse((motion.videos_root() / new).exists())
                real, motion_import._style_check = motion_import._style_check, lambda s: []
                try:
                    r = motion_import.import_zip(str(zp))
                    self.assertEqual(r["slug"], new)
                    self.assertTrue(r["created"])
                    with self.assertRaises(motion.MotionError):       # a second import of the same slug is refused
                        motion_import.import_zip(str(zp))
                finally:
                    motion_import._style_check = real
            finally:
                shutil.rmtree(motion.videos_root() / new, ignore_errors=True)

    def test_import_for_project(self):
        ok, why = motion._node.ready()
        if not ok:
            self.skipTest(why)
        paths.use_workspace(tempfile.mkdtemp())
        slug = motion_pack.EXAMPLES["iso"]
        src = motion.videos_root() / slug
        story = json.loads((src / "story.json").read_text(encoding="utf-8"))
        near = min(motion.DURATIONS, key=lambda d: abs(d - float(story["duration"])))
        p = motion.create("uji import zip", near, options={"maker": "zip"})
        new = "zz-test-for-project"
        zp = Path(tempfile.mkdtemp()) / f"{new}.zip"
        with zipfile.ZipFile(zp, "w") as z:
            for f in src.iterdir():
                if f.is_file() and f.suffix in motion_import.ALLOWED:
                    z.write(f, f"{new}/{f.name}")
        real, motion_import._style_check = motion_import._style_check, lambda s: ["FLAG demo"]
        try:
            r = motion_import.import_for_project(p["id"], str(zp))
            self.assertTrue(r["ok"])
            self.assertEqual((r["slug"], r["warnings"]), (new, ["FLAG demo"]))
            self.assertEqual(motion.load(p["id"])["composition"], new)
            motion_import.import_for_project(p["id"], str(zp))           # its own folder is replaced, not refused
            other = motion.create("lain", near, options={"maker": "zip"})
            with self.assertRaises(motion.MotionError):                    # a folder of another project is refused
                motion_import.import_for_project(other["id"], str(zp))
        finally:
            motion_import._style_check = real
            shutil.rmtree(motion.videos_root() / new, ignore_errors=True)

    def test_pack(self):
        out = motion_pack.build(Path(tempfile.mkdtemp()) / "p.zip")
        with zipfile.ZipFile(out) as z:
            names = z.namelist()
        for need in ("HOW-TO.md", "DESIGN.md", "src/catalog.ts", "templates/video/index.tsx"):
            self.assertIn(need, names)
        for look in motion_pack.EXAMPLES:
            self.assertTrue(any(n.startswith(f"examples/{look}/") for n in names), look)


if __name__ == "__main__":
    unittest.main()
