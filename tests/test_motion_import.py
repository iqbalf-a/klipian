"""python -m unittest tests.test_motion_import : the zip checks (no Node needed) and one round trip of a real video of each look (needs Node + npm install)."""
import io
import json
import shutil
import tempfile
import unittest
import unittest.mock
import zipfile
from pathlib import Path
from unittest.mock import patch

from klipian import motion, motion_import, motion_pack, paths, profiles


def setUpModule():
    """Every mkdtemp() of this file lands in one folder that is removed at the end: a skill zip is up to 0.5 GB."""
    tmp = tempfile.TemporaryDirectory()
    unittest.addModuleCleanup(tmp.cleanup)
    unittest.enterModuleContext(patch.object(tempfile, "tempdir", tmp.name))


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

    def test_reuse_fail_can_be_accepted_but_a_must_cannot(self):
        reuse = "FAIL   B48/B60: the sound names (31 distinct): REUSED from the recent videos: stamp (1: penjual-es-puter-yang-menabur)"
        musts = "FAIL   B16: the \"Intip yuk!\" sting is missing"
        with self.assertRaises(motion.MotionError) as cm:               # refused, with what the page needs to offer the choice
            motion_import.style_verdict([reuse, "FLAG x"], force=False)
        self.assertTrue(cm.exception.extra["overridable"])
        self.assertEqual(cm.exception.extra["fails"], [reuse])
        self.assertIn("ONLY", cm.exception.extra["fix"])
        out = motion_import.style_verdict([reuse, "FLAG x"], force=True)  # accepted: kept as a warning
        self.assertEqual(out, ["ACCEPTED " + reuse, "FLAG x"])
        for force in (False, True):                                       # a must of the channel is never accepted
            with self.assertRaises(motion.MotionError) as cm:
                motion_import.style_verdict([reuse, musts], force=force)
            self.assertNotIn("overridable", cm.exception.extra)

    def test_a_crashed_style_check_is_not_a_pass(self):
        import subprocess
        run = lambda out, err="", code=1: unittest.mock.patch("subprocess.run", return_value=subprocess.CompletedProcess([], code, stdout=out, stderr=err))
        with unittest.mock.patch.object(motion._node, "ready", return_value=(True, "")), unittest.mock.patch.object(motion._node, "exe", return_value="node"):
            with run("", "Error: ENOENT: no such file or directory, scandir 'sfx\\music'"), self.assertRaises(motion.MotionError) as cm:   # a crash exits 1 with no FAIL line
                motion_import._style_check("zz")
            self.assertIn("did not finish", str(cm.exception))
            with run("PASS   a\nFLAG   b\n\nsummary: 1 pass, 0 fail, 1 flag"):                                                         # a finished check with only a FLAG passes
                self.assertEqual(motion_import._style_check("zz"), ["FLAG   b"])

    def test_bad(self):
        self.bad({**OK, "my-video/../evil.ts": b"x"})
        self.bad({**OK, "/abs/x.ts": b"x"})
        self.bad({**OK, "my-video/run.exe": b"x"})
        self.bad({**OK, "other/index.tsx": b"x"})
        self.bad({"My_Video/index.tsx": b"x", "My_Video/story.json": b"{}", "My_Video/meta.json": b"{}"})
        self.bad({k: v for k, v in OK.items() if "meta" not in k})


class ZipRoute(unittest.TestCase):
    def test_flow_of_the_zip_route(self):
        for look in ("2d", "iso", "text", "ricks"):                       # B88: every look is voice first, the new default
            self.assertEqual(motion.normalize_options({"maker": "zip", "look": look})["flow"], "voice")
        self.assertEqual(motion.normalize_options({})["flow"], "voice")
        self.assertEqual(motion.options_of({"options": {"maker": "zip", "look": "2d"}})["flow"], "picture")      # a project saved before B88 keeps its order
        self.assertEqual(motion.options_of({"options": {"maker": "zip", "look": "ricks"}})["flow"], "voice")     # (ricks was voice first already)
        self.assertEqual(motion.options_of({"options": {"maker": "zip", "look": "2d", "flow": "voice"}})["flow"], "voice")
        self.assertEqual(motion.normalize_options({})["maker"], "claude-code")
        with self.assertRaises(motion.MotionError):
            motion.normalize_options({"maker": "nope"})

    def test_zip_route_with_no_look_is_2d(self):
        paths.use_workspace(tempfile.mkdtemp())
        self.assertEqual(motion.create("kenapa langit biru", 40, options={"maker": "zip"})["options"]["look"], "2d")   # B138: no look named = 2d, every route

    def test_brief_says_zip_mode(self):
        paths.use_workspace(tempfile.mkdtemp())
        p = motion.create("kenapa langit biru", 40, options={"maker": "zip", "look": "2d"})
        text = motion.build_brief(motion.load(p["id"]))
        self.assertIn("Zip mode", text)
        self.assertNotIn("One shot", text)                              # B88: every look waits for the voice, one brief, two parts, the wav attached in between
        self.assertIn("PART A", text)
        self.assertIn("PART B", text)
        self.assertIn("kit/timewav.py", text)
        self.assertNotIn("voice-kit.zip", text)
        old = motion.load(motion.create("kenapa langit biru", 40, options={"maker": "zip", "look": "2d"})["id"])
        old["options"]["flow"] = "picture"                              # a project made before B88 stays one shot
        old_text = motion.build_brief(old)
        self.assertIn("One shot", old_text)
        self.assertNotIn("PART A", old_text)
        plain = motion.create("kenapa laut biru", 40)
        self.assertNotIn("Zip mode", motion.build_brief(motion.load(plain["id"])))


class RoundTrip(unittest.TestCase):
    def test_each_look(self):
        ok, why = motion._node.ready()
        if not ok:
            self.skipTest(why)
        paths.use_workspace(tempfile.mkdtemp())
        profiles.create("klipian intip")                                   # the profile a new -create video goes to must exist (audit-005 #7)
        recent = motion_pack._recent_used().split("## Videos (newest first)")[1].split("##")[0]      # the uniqueness rules look at the 10 newest videos only (B42, B60)
        for look, slugs in motion_pack.EXAMPLES.items():
            slug = slugs[0]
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
                if slug in recent and look not in ("horor", "mini", "blocky"):   # horror, mini and blocky have no set kind, sound names or faces to compare (B42 is judged by eye); any other copy of a recent video breaks the uniqueness rules: refused, nothing left behind
                    with self.assertRaises(motion.MotionError):
                        motion_import.import_zip(str(zp))
                    self.assertFalse((motion.videos_root() / new).exists())
                real, motion_import._style_check = motion_import._style_check, lambda s, f=False: []
                try:
                    r = motion_import.import_zip(str(zp))
                    self.assertEqual(r["slug"], new)
                    self.assertTrue(r["created"])
                    with self.assertRaises(motion.MotionError):       # a second import of the same slug is refused
                        motion_import.import_zip(str(zp))
                finally:
                    motion_import._style_check = real
            finally:
                motion_import._remove(motion.videos_root() / new)       # retries, and fails loudly: a half-removed folder (no story.json) breaks the bundle of every video

    def test_import_for_project(self):
        ok, why = motion._node.ready()
        if not ok:
            self.skipTest(why)
        paths.use_workspace(tempfile.mkdtemp())
        slug = motion_pack.EXAMPLES["iso"][0]
        src = motion.videos_root() / slug
        story = json.loads((src / "story.json").read_text(encoding="utf-8"))
        near = min(motion.DURATIONS, key=lambda d: abs(d - float(story["duration"])))
        p = motion.create("uji import zip", near, options={"maker": "zip", "look": "iso"})
        new = "zz-test-for-project"
        zp = Path(tempfile.mkdtemp()) / f"{new}.zip"
        with zipfile.ZipFile(zp, "w") as z:
            for f in src.iterdir():
                if f.is_file() and f.suffix in motion_import.ALLOWED:
                    z.write(f, f"{new}/{f.name}")
        real, motion_import._style_check = motion_import._style_check, lambda s, f=False: ["FLAG demo"]
        try:
            r = motion_import.import_for_project(p["id"], str(zp))
            self.assertTrue(r["ok"])
            self.assertEqual((r["slug"], r["warnings"]), (new, ["FLAG demo"]))
            self.assertEqual(motion.load(p["id"])["composition"], new)
            motion_import.import_for_project(p["id"], str(zp))           # its own folder is replaced, not refused
            other = motion.create("lain", near, options={"maker": "zip", "look": "iso"})
            with self.assertRaises(motion.MotionError):                    # a folder of another project is refused
                motion_import.import_for_project(other["id"], str(zp))
        finally:
            motion_import._style_check = real
            shutil.rmtree(motion.videos_root() / new, ignore_errors=True)

    def test_how_to_follows_the_flow(self):
        def howto(look):
            with zipfile.ZipFile(motion_pack.build(Path(tempfile.mkdtemp()) / "h.zip", look, lite=True)) as z:
                return z.read("HOW-TO.md").decode("utf-8")
        for look in ("2d", "iso", "text", "ricks"):
            self.assertIn("kit/timewav.py", howto(look))                  # B88: every look is two parts, the kit times the story to the wav
            self.assertNotIn("ONE reply", howto(look))

    def test_skill_zip(self):
        from klipian import motion_skill
        with zipfile.ZipFile(motion_skill.build(Path(tempfile.mkdtemp()) / "s.zip")) as z:
            names = z.namelist()
            self.assertIn("klipian-create/SKILL.md", names)
            for look in ("iso", "2d", "text", "ricks"):
                brief = z.read(f"klipian-create/references/{look}/brief.md").decode("utf-8")
                self.assertIn("<TOPIC>", brief)
                self.assertNotIn("ZZTOPIC", brief.upper().replace("<TOPIC>", ""))
                self.assertIn(f"klipian-create/references/{look}/pack/HOW-TO.md", names)
        with zipfile.ZipFile(motion_skill.build(Path(tempfile.mkdtemp()) / "g.zip", chatgpt=True)) as z:     # ChatGPT wants skills/<name>/SKILL.md
            self.assertIn("skills/klipian-create/SKILL.md", z.namelist())
            self.assertFalse([n for n in z.namelist() if not n.startswith("skills/")])

    def test_gemini_gem_files_and_unbundle(self):
        from klipian import motion_skill
        tmp = Path(tempfile.mkdtemp())
        with zipfile.ZipFile(motion_skill.build_gemini(tmp / "g.zip")) as z:
            names = z.namelist()
            self.assertEqual(sorted(names), ["SKILL.md", "knowledge-2d.md", "knowledge-blocky.md", "knowledge-horor.md", "knowledge-iso.md", "knowledge-mini.md", "knowledge-ricks.md", "knowledge-text.md", "timewav.py", "voicelib.py"])   # only .md/.txt, every look
            self.assertIn("=== FILE: pack/HOW-TO.md ===", z.read("knowledge-2d.md").decode("utf-8"))
        reply = "intro\n=== FILE: abc/story.json ===\n```json\n{\"a\": 1}\n```\n**=== FILE: abc/index.tsx ===**\n```tsx\nconst x = 1;\n```\nNot checked: render"
        with zipfile.ZipFile(motion_skill.unbundle(reply, tmp / "abc.zip")) as z:
            self.assertEqual(z.namelist(), ["abc/story.json", "abc/index.tsx"])
            self.assertEqual(z.read("abc/story.json").decode("utf-8"), '{"a": 1}\n')
            self.assertEqual(z.read("abc/index.tsx").decode("utf-8"), "const x = 1;\n")      # the prose after the last fence is not part of the file

    def test_missing_token_import_is_found(self):
        ok = 'import { WHITE, Brand } from "../../src/design/index.ts";' + chr(10) + 'const a = WHITE;'
        self.assertEqual(motion_import.missing_tokens(ok), [])
        self.assertEqual(motion_import.missing_tokens('import { ISO_VIVID as ISO, type P2 } from "x";' + chr(10) + 'const a = ISO.water[1];'), [])   # an alias is imported (B172)
        self.assertEqual(motion_import.missing_tokens('import { Brand } from "x";' + chr(10) + 'const a = WHITE + BLACK;'), ["BLACK", "WHITE"])

    def test_a_stub_index_is_refused(self):
        story = json.dumps({"x": 1}).encode()
        f = _zip({"my-video/index.tsx": b"export const Video = null;", "my-video/story.json": story, "my-video/meta.json": b"{}"})
        with unittest.mock.patch.object(motion, "validate_story", lambda s: {"ok": True}):
            with self.assertRaises(motion.MotionError) as cm:
                motion_import.check_zip(f)
        self.assertEqual(cm.exception.code, "stub")

    def test_exists_can_be_replaced_when_asked(self):
        ok, why = motion._node.ready()
        if not ok:
            self.skipTest(why)
        paths.use_workspace(tempfile.mkdtemp())
        slug, new = motion_pack.EXAMPLES["iso"][0], "zz-exists-test"
        src, d = motion.videos_root() / slug, motion.videos_root() / new
        self.addCleanup(shutil.rmtree, d, True)
        d.mkdir()
        (d / "old.txt").write_text("old")
        zp = Path(tempfile.mkdtemp()) / f"{new}.zip"
        with zipfile.ZipFile(zp, "w") as z:
            for f in src.iterdir():
                if f.is_file() and f.suffix in motion_import.ALLOWED:
                    z.write(f, f"{new}/{f.name}")
        real, motion_import._style_check = motion_import._style_check, lambda s, f=False: []
        try:
            with self.assertRaises(motion.MotionError) as cm:
                motion_import.check_zip(str(zp))
            self.assertEqual((cm.exception.code, cm.exception.extra.get("slug")), ("exists", new))
            motion_import.check_zip(str(zp), replace=True)
        finally:
            motion_import._style_check = real
        self.assertFalse((d / "old.txt").exists())

    def test_pack_holds_one_look(self):
        def own_size(z):                                                  # every channel guide is whole in both packs: a new profile must not change the comparison
            return sum(i.file_size for i in z.infolist() if not i.filename.startswith("profiles/"))
        sizes = {}
        for look in motion_pack.EXAMPLES:
            out = motion_pack.build(Path(tempfile.mkdtemp()) / "p.zip", look)
            with zipfile.ZipFile(out) as z:
                names = z.namelist()
                sizes[look] = own_size(z)
            for need in ("HOW-TO.md", "DESIGN.md", "src/catalog.ts", "src/schema.ts", "templates/video/index.tsx"):
                self.assertIn(need, names)
            self.assertEqual({n.split("/")[1] for n in names if n.startswith("examples/")}, {look})      # the other looks are not in it
            self.assertEqual("DESIGN-iso.md" in names, look == "iso")
            self.assertEqual("DESIGN-ricks.md" in names, look == "ricks")        # the ricks look's own file (audit-003 #4)
        for look in motion_pack.EXAMPLES:                                 # the small pack: no src code, the example of the look, far smaller
            with zipfile.ZipFile(motion_pack.build(Path(tempfile.mkdtemp()) / "l.zip", look, lite=True)) as z:
                names = z.namelist()
                self.assertTrue(own_size(z) < (sizes[look] if look in ("ricks", "blocky", "horor", "mini") else sizes[look] // 2), look)   # ricks, blocky: the small pack still carries the kit to read (2026-12-01, B163)
            for need in ("HOW-TO.md", "DESIGN-lite.md", "design-api.md"):
                self.assertIn(need, names)
            self.assertFalse([n for n in names if n.startswith("src/") and not (look in ("ricks", "blocky", "horor", "mini") and n.startswith("src/") )])          # no code: the brief carries the catalogue (looks ricks, blocky: their kit and what it imports, to read; B163)
            if look == "ricks":
                self.assertTrue([n for n in names if n.startswith("src/ricks3/")] and "examples/ricks/tukang-jalan-yang-menggergaji-v2/cast.ts" in names)
            self.assertIn("profiles/sebatang-cerita.md", names)
            self.assertIn(f"DESIGN-{look}.md", names)
            self.assertEqual({n.split("/")[1] for n in names if n.startswith("examples/")}, {look})
            self.assertEqual(len({n.split("/")[2] for n in names if n.startswith("examples/")}), len(motion_pack.EXAMPLES[look]), look)
            self.assertFalse([n for n in names if n.endswith("TREATMENT.md")])
            self.assertEqual(look == "2d", "**B75." in zipfile.ZipFile(motion_pack.build(Path(tempfile.mkdtemp()) / "d.zip", look, lite=True)).read(f"DESIGN-{look}.md").decode(), look)
        everything = motion_pack.build(Path(tempfile.mkdtemp()) / "all.zip")
        with zipfile.ZipFile(everything) as z:
            self.assertGreater(sum(i.file_size for i in z.infolist()), max(sizes.values()))


    def test_check_py_needs_places_for_2d(self):
        from klipian import pack_check
        d = Path(tempfile.mkdtemp()) / "zz"
        shutil.copytree(motion.videos_root() / motion_pack.EXAMPLES["2d"][0], d)
        self.assertFalse([x for x in pack_check.check(d) if "places" in x])          # the reference video lists its places
        s = json.loads((d / "set.json").read_text(encoding="utf-8"))
        s["places"] = ["one"]
        (d / "set.json").write_text(json.dumps(s), encoding="utf-8")
        self.assertTrue([x for x in pack_check.check(d) if "places" in x])



if __name__ == "__main__":
    unittest.main()
