"""The four `-create` skills say the same: the repo's .claude/skills/create/SKILL.md and the SKILL.md of the Claude, ChatGPT and Gemini zips (ian 2026-12-02).
What `-create` means is written once in klipian/create_contract.py. If this fails: edit the block there, run `python -m klipian.create_contract --write`
(the repo skill) and rebuild the zips. Also checks the kit (word times from a wav) works from the zip alone."""
import json
import math
import posixpath
import re
import struct
import subprocess
import sys
import shutil
import tempfile
import unittest
import wave
import zipfile
from pathlib import Path
from unittest.mock import patch

from klipian import create_contract, motion, motion_brief, motion_pack, motion_skill, outgoing, pack_check, paths

REPO = Path(__file__).resolve().parent.parent


def setUpModule():
    """Every mkdtemp() of this file lands in one folder that is removed at the end: a skill zip is up to 0.5 GB."""
    tmp = tempfile.TemporaryDirectory()
    unittest.addModuleCleanup(tmp.cleanup)
    unittest.enterModuleContext(patch.object(tempfile, "tempdir", tmp.name))


def zip_texts(build, *args) -> tuple[zipfile.ZipFile, dict[str, str]]:
    z = zipfile.ZipFile(build(Path(tempfile.mkdtemp()) / "s.zip", *args))
    unittest.addModuleCleanup(z.close)            # Windows cannot remove an open file
    return z, {n: z.read(n).decode("utf-8", "replace") for n in z.namelist() if n.endswith((".md", ".py"))}


class SkillSync(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.repo = (REPO / ".claude" / "skills" / "create" / "SKILL.md").read_text(encoding="utf-8")
        cls.claude_zip, cls.claude = zip_texts(motion_skill.build)
        cls.chatgpt_zip, cls.chatgpt = zip_texts(motion_skill.build, True)
        cls.gemini_zip, cls.gemini = zip_texts(motion_skill.build_gemini)
        cls.instant_zip, cls.instant = zip_texts(motion_skill.build, False, True)
        cls.gpt_instant_zip, cls.gpt_instant = zip_texts(motion_skill.build, True, True)

    def test_every_skill_carries_every_contract_block(self):
        skills = {"repo": self.repo, "claude": self.claude["klipian-create/SKILL.md"], "chatgpt": self.chatgpt["skills/klipian-create/SKILL.md"], "gemini": self.gemini["SKILL.md"],
                  "claude-instant": self.instant["klipian-create-instant/SKILL.md"], "chatgpt-instant": self.gpt_instant["skills/klipian-create-instant/SKILL.md"]}
        for name, text in skills.items():
            self.assertEqual(create_contract.check(text), [], f"{name} skill is out of sync with klipian/create_contract.py (run: python -m klipian.create_contract --write, rebuild the zips)")

    def test_zip_formats(self):
        self.assertIn("klipian-create/SKILL.md", self.claude_zip.namelist())                     # Claude: folder/SKILL.md
        self.assertTrue(all(n.startswith("skills/klipian-create/") for n in self.chatgpt_zip.namelist()))      # ChatGPT: skills/<name>/SKILL.md
        self.assertEqual(self.claude["klipian-create/SKILL.md"], self.chatgpt["skills/klipian-create/SKILL.md"])
        self.assertIn("SKILL.md", self.gemini_zip.namelist())                                    # Gemini: SKILL.md at the first level, only PDF/CSV/PY/TXT/MD
        self.assertTrue(all(Path(n).suffix in {".md", ".py", ".txt", ".csv", ".pdf"} for n in self.gemini_zip.namelist()), self.gemini_zip.namelist())
        self.assertEqual(sorted(n for n in self.gemini_zip.namelist() if n.startswith("knowledge-")), [f"knowledge-{k}.md" for k in sorted(motion_skill.LOOKS)])

    def test_claude_and_chatgpt_hold_the_complete_pack_gemini_the_small_one(self):
        names = set(self.claude_zip.namelist())
        for look in motion_skill.LOOKS:
            base = f"klipian-create/references/{look}/"
            for f in ("brief.md", "pack/HOW-TO.md", "pack/DESIGN.md", "pack/check.py", "pack/sfx-names.md", "pack/recent-used.md", "pack/design-api.md", "pack/kit/timewav.py", "pack/kit/voicelib.py"):
                self.assertIn(base + f, names, f"{look}: {f}")
        for f in ("catalog.ts", "design/index.ts", "ricks3/Scene.tsx", "blocky/synth.ts", "horor/suara.ts", "mini/suara.ts"):              # the code of every look, once (B201)
            self.assertIn(f"klipian-create/references/src/{f}", names)
        self.assertFalse([n for n in names if "/pack/src/" in n])
        self.assertNotIn("klipian-create/references/2d/pack/DESIGN-lite.md", names)                # the complete pack, not the small one
        self.assertIn("=== FILE: pack/kit/timewav.py ===", self.gemini["knowledge-2d.md"])
        self.assertIn("timewav.py", self.gemini_zip.namelist())

    def test_no_skill_waits_for_a_voice_kit_export(self):
        every = {**{"repo": self.repo}, **self.claude, **self.gemini}
        for name, text in every.items():
            self.assertNotIn("voice-kit.zip", text, name)
            self.assertNotIn("voice kit", text.replace("There is no voice kit to export from klipian.", "").lower(), name)      # rule B88 itself says so, in DESIGN.md
        self.assertIn("attach", self.claude["klipian-create/references/2d/brief.md"].lower())

    def test_iso_and_25d_are_one_look(self):
        # B145: `-create iso` and `-create 2.5d` both force the iso look, in CLAUDE.md as in every skill
        self.assertIn("`-create [iso|2.5d|2d|teks|ricks|blocky|horor|mini] ", (REPO / "CLAUDE.md").read_text(encoding="utf-8"))
        for text in (self.repo, self.claude["klipian-create/SKILL.md"]):
            self.assertIn("| `iso` (or `2.5d`) /", text)
        self.assertEqual(motion_brief.LOOK_TOKEN["iso"], "2.5d")

    def test_blocky_is_a_look(self):
        # B146: `-create blocky` is a look of its own: the contract, the brief CLI, the Motion project, the story schema and the page all know it
        for text in (self.repo, self.claude["klipian-create/SKILL.md"]):
            self.assertIn("/ `blocky` / `horor` / `mini` | force the look.", text)
            self.assertNotIn("blocky hanya di repo klipian", text)              # B163: the zips carry blocky like every look
        self.assertIn("blocky", motion_brief.LOOKS)
        for look in motion_brief.LOOKS:                                          # B163: every look of the repo is in every zip
            self.assertIn(f"klipian-create/references/{look}/brief.md", self.claude_zip.namelist(), look)
            self.assertIn(f"klipian-create-instant/references/{look}/brief.md", self.instant_zip.namelist(), look)
            self.assertIn(f"knowledge-{look}.md", self.gemini_zip.namelist(), look)
        self.assertEqual(motion_brief.LOOK_TOKEN["blocky"], "blocky")
        self.assertIn("blocky", motion.LOOK_CHOICES)
        self.assertIn('"ricks", "blocky", "horor", "mini"]', (REPO / "remotion" / "src" / "schema.ts").read_text(encoding="utf-8"))
        self.assertIn('value="blocky"', (REPO / "ui" / "remotion.html").read_text(encoding="utf-8"))
        brief = motion_brief.build_brief({"topic": "kekuatan bikin orang kesandung", "duration": 30, "notes": "", "options": {"kind": "khusus"}, "look": "blocky", "agent": True})
        self.assertIn("**Look blocky (B146", brief)
        self.assertIn("section 14", brief)
        self.assertIn("docs/BLOCKY-CAMERA.md", brief)
        guide = outgoing.clean((REPO / "remotion/docs/BLOCKY-CAMERA.md").read_text(encoding="utf-8"))
        for bundle in (self.claude, self.chatgpt, self.instant, self.gpt_instant):
            guides = [text for name, text in bundle.items() if name.endswith("/pack/docs/BLOCKY-CAMERA.md")]
            self.assertEqual([text.replace("\r", "") for text in guides], [guide])
        self.assertIn(guide, self.gemini["knowledge-blocky.md"])
        self.assertIn("BlockCaptions", brief)                                   # B147: its own text and sound, not the ricks captions or the catalogue
        self.assertNotIn("for its hook lines and `Captions` only", brief)
        self.assertIn("Blocky is fiction, no facts (B148)", brief)                # B148: no research, no sources, claims []
        for gone in ("Search the web; do not rely on memory", "research the topic with web search", "Every claim has at least one source URL",
                     "check from a source the real shape", "only names from `remotion/src/catalog.ts`", "`sfx.ts` exports `music` and the function", "plain arithmetic on sourced numbers"):   # B150
            self.assertNotIn(gone, brief)
        other = motion_brief.build_brief({"topic": "kenapa colokan panas", "duration": 30, "notes": "", "options": {"kind": "khusus"}, "look": "2d", "agent": True})
        self.assertIn("Search the web; do not rely on memory", other)               # the other looks keep their facts
        self.assertNotIn("B148", other)
        self.assertNotIn("docs/BLOCKY-CAMERA.md", other)
        self.assertIn("BlockCaptions", self.repo)
        for gone in ("**Look ricks (B46", "**The text format is the channel's:**", "**The feed look (B44):**"):
            self.assertNotIn(gone, brief)
        self.assertIn("-create blocky 30", motion_brief.short_command({"topic": "x", "duration": 30, "look": "blocky", "options": {"kind": "khusus"}}))

    def test_mini_is_a_look(self):
        # B207: `-create mini`: one narrator and one wav like blocky, but true facts with sources, its own kit and sound
        self.assertEqual(motion_brief.LOOK_TOKEN["mini"], "mini")
        self.assertIn("mini", motion.LOOK_CHOICES)
        self.assertIn('value="mini"', (REPO / "ui" / "remotion.html").read_text(encoding="utf-8"))
        brief = motion_brief.build_brief({"topic": "gedung bengkok", "duration": 60, "notes": "", "options": {"kind": "khusus"}, "look": "mini", "agent": True})
        for want in ("**Look mini (B207", "16 k", "Every claim has at least one source URL", "remotion/src/mini/", "Padahal niatmu cuma"):
            self.assertIn(want, brief)
        for bad in ("is fiction, no facts", "**The text format is the channel's:**", "**The sound is written by hand:**"):
            self.assertNotIn(bad, brief)
        for slug in motion_pack.EXAMPLES["mini"]:
            self.assertIn(f"klipian-create/references/mini/pack/examples/mini/{slug}/scene.ts", self.claude_zip.namelist())

    def test_horor_is_a_look(self):
        # B201: `-create horor`: no narrator, one wav per person in the video's folder, nothing imported on the Motion page
        self.assertEqual(motion_brief.LOOK_TOKEN["horor"], "horor")
        self.assertIn("horor", motion.LOOK_CHOICES)
        self.assertIn('value="horor"', (REPO / "ui" / "remotion.html").read_text(encoding="utf-8"))
        brief = motion_brief.build_brief({"topic": "ganti galon", "duration": 35, "notes": "", "options": {"kind": "khusus"}, "look": "horor", "agent": True})
        for want in ("**Look horor (B201", "15 t", "the name of who says it", "Horror is fiction, no facts", "remotion/src/horor/"):
            self.assertIn(want, brief)
        for gone in ("**The hook (B41):**", "**The narration fits its beat:**", "**The feed look (B44):**", "**Look blocky", "blocky is fiction", "Every claim has at least one source URL", "research the topic with web search"):
            self.assertNotIn(gone, brief)
        for text in (self.repo, self.claude["klipian-create/SKILL.md"]):
            self.assertIn("one section per PERSON who speaks", text)
        slug = motion_pack.EXAMPLES["horor"][0]
        self.assertIn(f"klipian-create/references/horor/pack/examples/horor/{slug}/cast.ts", self.claude_zip.namelist())
        folder = REPO / "remotion" / "videos" / slug
        story = json.loads((folder / "story.json").read_text(encoding="utf-8"))
        parts = motion.narration_export(story, "googleai")["parts"]
        self.assertEqual([p["text"].split("\n\n")[0] for p in parts], ["Bu? Mati lampu, ya?", "Iya. Ibu lagi nyari lilin."])
        self.assertFalse([x for x in pack_check.check(folder) if x.startswith("FAIL")])
        bare = Path(tempfile.mkdtemp()) / slug
        shutil.copytree(folder, bare, ignore=shutil.ignore_patterns("ibu.wav"))
        self.assertTrue([x for x in pack_check.check(bare) if x.startswith("FAIL voice (B201): ibu.wav")])
        paths.use_workspace(tempfile.mkdtemp())
        p = motion.create("Mati Lampu, Tangan Ibu Dingin Banget", 36, "", {"kind": "khusus", "look": "horor"})
        self.assertTrue(motion.take_folder(p["id"], slug)["ok"])
        self.assertNotIn(motion.detail(p["id"])["next"]["key"], ("voice", "align"))
        with self.assertRaises(motion.MotionError):
            motion.import_voice(p["id"], data=b"RIFF", name="raka.wav")

    def test_no_sting_by_default_everywhere(self):
        # B132: no sting unless the -create message gives sting="<the words>", every look and every skill
        for text in (self.claude["klipian-create/references/ricks/brief.md"], self.gemini["knowledge-ricks.md"],
                     self.claude["klipian-create/references/2d/brief.md"], self.gemini["knowledge-2d.md"]):
            self.assertIn("Sting: no (no sting beat", text)
            self.assertNotIn("Intip yuk", text.split("=== FILE:")[0])        # the brief itself carries no channel sting (audit-005 #15); DESIGN.md beside it is the rule book
        for text in (self.repo, self.claude["klipian-create/SKILL.md"]):
            self.assertIn('| `sting="<the words>"` |', text)
        self.assertFalse(motion.DEFAULT_OPTIONS["sting"])
        paths.use_workspace(tempfile.mkdtemp())
        p = motion.create("kenapa langit biru", 60, "", {"kind": "khusus", "maker": "zip", "look": "ricks", "sting": True})
        self.assertNotIn("intip", motion_brief.short_command(motion.load(p["id"])))
        p = motion.create("kenapa langit biru", 40, "", {"kind": "khusus", "look": "2d", "sting": True, "stingWords": "Cek yuk!"})
        self.assertIn('sting="Cek yuk!"', motion_brief.short_command(motion.load(p["id"])))
        self.assertIn('narration exactly "Cek yuk!"', motion_brief.build_brief(motion.load(p["id"])))
        p = motion.create("kenapa laut asin", 40, "", {"kind": "khusus", "look": "2d"})
        self.assertNotIn("sting=", motion_brief.short_command(motion.load(p["id"])))

    def test_kit_times_a_wav_from_the_zip_alone(self):
        rate = 24000
        tone = lambda sec: [int(9000 * math.sin(2 * math.pi * 220 * i / rate)) for i in range(int(sec * rate))]       # noqa: E731
        samples = [0] * 7200 + tone(2.0) + [0] * 12000 + tone(3.0) + [0] * 14400 + tone(1.5) + [0] * 9600
        d = Path(tempfile.mkdtemp())
        with wave.open(str(d / "v.wav"), "wb") as w:
            w.setnchannels(1)
            w.setsampwidth(2)
            w.setframerate(rate)
            w.writeframes(struct.pack(f"<{len(samples)}h", *samples))
        story = {"duration": 9, "beats": [{"id": "hook", "kind": "hook", "dur": 3, "narration": "Satu dua tiga empat lima enam"},
                                          {"id": "b", "kind": "explain", "dur": 3, "narration": "Tujuh delapan sembilan sepuluh sebelas dua belas tiga belas empat belas"},
                                          {"id": "c", "kind": "explain", "dur": 2, "narration": "Lima belas enam belas tujuh belas"}, {"id": "outro", "kind": "outro", "dur": 1, "narration": ""}]}
        (d / "story.json").write_text(json.dumps(story), encoding="utf-8")
        self.claude_zip.extractall(d / "skill")
        kit = d / "skill" / "klipian-create" / "references" / "2d" / "pack" / "kit"
        r = subprocess.run([sys.executable, "-I", str(kit / "timewav.py"), str(d / "story.json"), str(d / "v.wav"), str(d / "out")], capture_output=True, text=True, cwd=d)
        self.assertEqual(r.returncode, 0, r.stderr)
        voiced = json.loads((d / "out" / "story.voiced.json").read_text(encoding="utf-8"))
        dur = {b["id"]: b["dur"] for b in voiced["beats"]}
        self.assertAlmostEqual(dur["hook"], 2.8, delta=0.15)                   # the hook runs to where the second beat's speech starts (after the real pause)
        self.assertAlmostEqual(dur["b"], 3.6, delta=0.15)
        self.assertTrue(json.loads((d / "out" / "words.json").read_text(encoding="utf-8"))[0]["a"] >= 0.25)      # the speech starts after the leading silence

    def test_every_zip_carries_the_repo_design_rules_whole(self):
        design = outgoing.clean((REPO / "remotion" / "DESIGN.md").read_text(encoding="utf-8"))   # whole, with no person or channel named (audit-005 #19)
        self.assertNotRegex(design, r"\bian\b|klipian intip")
        for name, texts in (("claude", self.claude), ("chatgpt", self.chatgpt), ("claude-instant", self.instant), ("chatgpt-instant", self.gpt_instant)):
            packs = [n for n in texts if n.endswith("/pack/DESIGN.md")]
            self.assertEqual(len(packs), len(motion_skill.LOOKS), name)
            for n in packs:
                self.assertEqual(texts[n].replace(chr(13), ""), design, f"{name}: {n}")        # a Windows checkout has CRLF on disk
        for look in motion_skill.LOOKS:
            self.assertIn("=== FILE: pack/DESIGN.md ===" + chr(10) + design, self.gemini[f"knowledge-{look}.md"], look)

    def test_each_pack_has_its_own_look_and_intact_profile_guides(self):
        profiles = {f"profiles/{p.name}": outgoing.clean(motion_pack.profile_text(p)) for p in motion_pack.profile_files()}
        self.assertTrue({"profiles/sebatang-cerita.md", "profiles/blok-town.md", "profiles/intip-iso.md", "profiles/klipian-intip.md"} <= profiles.keys())
        for file, text in profiles.items():
            self.assertNotIn("Google account", text, file)
            self.assertIn(f"`{Path(file).stem}`", text, file)
        for look in motion_skill.LOOKS:
            guide = f"DESIGN-{look}.md"
            expected = {**profiles, guide: outgoing.clean((REPO / "remotion" / guide).read_text(encoding="utf-8"))}
            knowledge = self.gemini[f"knowledge-{look}.md"]
            duration = 60 if look == "ricks" else 40
            self.assertIn(f"## Structure for {duration} seconds", knowledge.partition("\n=== FILE: pack/")[0])
            for bundle in (self.claude, self.chatgpt, self.instant, self.gpt_instant):
                root, = [n.removesuffix("DESIGN.md") for n in bundle if n.endswith(f"/references/{look}/pack/DESIGN.md")]
                self.assertIn(f"## Structure for {duration} seconds", bundle[root.removesuffix("pack/") + "brief.md"])
                self.assertEqual([n for n in bundle if n.startswith(root + "DESIGN-")], [root + guide])
                for file, text in expected.items():
                    self.assertEqual(bundle[root + file].replace("\r", ""), text, root + file)
            for file, text in expected.items():
                marker = f"=== FILE: pack/{file} ===\n"
                self.assertEqual(knowledge.count(marker), 1, file)
                self.assertTrue(marker + text in knowledge, file)
            for other in motion_skill.LOOKS:
                if other != look:
                    self.assertNotIn(f"=== FILE: pack/DESIGN-{other}.md ===", knowledge)

    def test_soft_3d_only_for_blok_town_blocky(self):
        project = {"topic": "tes", "duration": 30, "profile": "blok-town", "look": "blocky",
                   "options": {"kind": "khusus"}, "agent": True}
        brief = motion_brief.build_brief(project)
        self.assertIn("createSoft3D", brief)
        self.assertIn("src/blocky/soft3d.ts", brief)
        self.assertNotIn("cartoon toon finish", brief)
        for override in ({"profile": "sebatang-cerita"}, {"look": "2d"}, {"portable_skill": True}):
            self.assertNotIn("createSoft3D", motion_brief.build_brief({**project, **override}))

    def test_look_and_profile_are_independent(self):
        for look in motion_skill.LOOKS:
            for file in motion_pack.profile_files():
                project = {"topic": "tes", "duration": 60, "profile": file.stem, "look": look, "options": {"kind": "khusus"}, "agent": True}
                guides = motion_brief.build_brief(project).splitlines()[0]
                self.assertIn(f"`remotion/DESIGN-{look}.md`", guides)
                self.assertIn(f"`remotion/profiles/{file.name}`", guides)
                self.assertEqual(guides.count("profiles/"), 1)
                self.assertEqual(guides.count("DESIGN-"), 1)
                self.assertIn(f"profile={file.stem} ", motion_brief.short_command(project))
        for alias, look in (("teks", "text"), ("2.5d", "iso"), (None, "2d")):
            self.assertEqual(motion_brief.guide_files(alias, "../DESIGN"), ("DESIGN.md", f"DESIGN-{look}.md"))
        token = paths.set_profile("sebatang-cerita")
        try:
            self.assertNotIn("profiles/sebatang-cerita.md", motion_skill._brief("ricks", "zip").splitlines()[0])
        finally:
            paths._profile.reset(token)

    def test_the_instructions_name_only_what_the_pack_holds(self):
        # B192: each pack carries DESIGN.md and its own look's guide, and an example video the brief or HOW-TO.md names is in it
        for bundle, z in ((self.claude, self.claude_zip), (self.chatgpt, self.chatgpt_zip), (self.instant, self.instant_zip), (self.gpt_instant, self.gpt_instant_zip)):
            for look in motion_skill.LOOKS:
                base = next(n for n in bundle if n.endswith(f"/references/{look}/brief.md"))[:-len("brief.md")]
                have = {n[len(base) + 5:] for n in z.namelist() if n.startswith(base + "pack/")}
                self.assertEqual({n for n in have if re.fullmatch(r"DESIGN[\w-]*\.md", n)}, {"DESIGN.md", f"DESIGN-{look}.md"})
                for text in (bundle[base + "brief.md"], bundle[base + "pack/HOW-TO.md"]):
                    for slug in re.findall(r"(?:videos|examples/\w+)/([a-z0-9-]{12,})/", text):
                        self.assertTrue(any(n.startswith(f"examples/{look}/{slug}/") for n in have), f"{look}: {slug}")

    def test_every_example_passes_todays_checks(self):
        # B168: the zips teach by their examples, so each one passes the checker the import runs (an old one-place example taught B75 and B106 g wrong)
        beside = Path(tempfile.mkdtemp())                                                              # tokens.ts and sfx-names.md beside it, as in a zip: those checks run too
        (beside / "tokens.ts").write_bytes((REPO / "remotion" / "src" / "tokens.ts").read_bytes())
        (beside / "sfx-names.md").write_text(motion_pack._sfx_names(), encoding="utf-8")
        here, pack_check.HERE = pack_check.HERE, beside
        try:
            flat = Path(tempfile.mkdtemp()) / "benih-padi"                                             # B177: a ricks folder drawn without the kit is refused
            shutil.copytree(REPO / "remotion" / "videos" / motion_pack.EXAMPLES["ricks"][0], flat)
            (flat / "index.tsx").write_text((flat / "index.tsx").read_text(encoding="utf-8").replace("ricks3/Scene", "own/Scene"), encoding="utf-8")
            self.assertTrue([f for f in pack_check.check(flat) if "B177" in f])
            for look, slugs in motion_pack.EXAMPLES.items():
                for slug in slugs:
                    copy = Path(tempfile.mkdtemp()) / "video-baru"                                       # B192: under a new name, as an AI copies it: no exemption list for old videos covers for it
                    shutil.copytree(REPO / "remotion" / "videos" / slug, copy)
                    self.assertEqual(pack_check.check(copy), [], f"{look}: {slug}")
                    if slug == motion_pack.EXAMPLES["ricks"][0]:
                        warns = pack_check.ricks3_look_warnings(copy)
                        self.assertFalse([w for w in warns if re.search(r"B1(89|90|91)", w)], warns)     # the main ricks model glides, has the ink line and the loop
        finally:
            pack_check.HERE = here
        self.assertIn("createSoft3D", "".join(f.read_text(encoding="utf-8") for f in (REPO / "remotion" / "videos" / motion_pack.EXAMPLES["blocky"][0]).glob("*.ts*")))
        main_iso = REPO / "remotion" / "videos" / motion_pack.EXAMPLES["iso"][0]                  # B172: the main iso model shows the textured look of DESIGN-iso 10
        self.assertTrue(any("ISO_VIVID" in f.read_text(encoding="utf-8") for f in main_iso.glob("*.tsx")), main_iso.name)

    def test_every_zip_fits_the_upload_limits(self):
        # B173: a ChatGPT skill takes at most 500 files, a 50 MB zip and 25 MB a file (OpenAI's skills guide); the instant zip had 554 files and was refused
        for name, z in (("claude", self.claude_zip), ("chatgpt", self.chatgpt_zip), ("claude-instant", self.instant_zip), ("chatgpt-instant", self.gpt_instant_zip), ("gemini", self.gemini_zip)):
            infos = z.infolist()
            self.assertLessEqual(len(infos), 470, f"{name}: {len(infos)} files (the cap is 500: a new profile adds 7, a new look about 35)")
            self.assertLess(Path(z.filename).stat().st_size, (780 if name.startswith("chatgpt") else 50) << 20, name)   # B178: a ChatGPT plugin takes 780 MB
            self.assertLess(max([i.file_size for i in infos if not i.filename.endswith(".mp4")]), 25 << 20, name)
        mp4 = motion_skill.sample_videos()                                                           # B178: each example's approved video, where this workspace has it
        for z, root in ((self.chatgpt_zip, "skills/klipian-create"), (self.gpt_instant_zip, "skills/klipian-create-instant")):
            got = {n.rsplit("/", 1)[1][:-4] for n in z.namelist() if n.endswith(".mp4")}
            self.assertEqual(got, set(mp4), root)
            self.assertIn("approved video of that example (B178)", z.read(f"{root}/SKILL.md").decode("utf-8"))
        self.assertFalse([n for n in self.claude_zip.namelist() + self.instant_zip.namelist() if n.endswith(".mp4")])
        self.assertFalse([n for n in self.gpt_instant_zip.namelist() if "/pack/src/" in n])     # the code is once, in references/engine/src/
        for z, texts, root in ((self.instant_zip, self.instant, "klipian-create-instant"), (self.gpt_instant_zip, self.gpt_instant, "skills/klipian-create-instant")):   # B175
            self.assertFalse([n for n in z.namelist() if n.endswith("recent-used.md")], "the instant zips carry no recent-video list")
            self.assertIn("No recent-video rules here (B175)", texts[f"{root}/SKILL.md"])
            self.assertIn("NEVER draw the video yourself", texts[f"{root}/SKILL.md"])                 # B176: only the engine's render is handed back
            self.assertIn("comment=Made with Remotion", texts[f"{root}/SKILL.md"])                   # B177: the proof a self-made ffmpeg mp4 cannot pass by chance
        self.assertIn("klipian-create/references/2d/pack/recent-used.md", self.claude_zip.namelist())    # the zips that go back through the import keep it
        for z in (self.claude_zip, self.gpt_instant_zip):                                         # check.py reads tokens.ts beside itself
            self.assertTrue(all(any(n == f"{p}/tokens.ts" for n in z.namelist()) for p in {n.rsplit("/", 1)[0] for n in z.namelist() if n.endswith("/pack/check.py")}))

    def test_instant_zips_render_the_mp4(self):
        for root, z, texts in (("klipian-create-instant", self.instant_zip, self.instant), ("skills/klipian-create-instant", self.gpt_instant_zip, self.gpt_instant)):
            names = set(z.namelist())
            for f in ("render.mjs", "scripts/instant.mjs", "src/Root.tsx", "src/videoRegistry.ts", "sfx/synth.mjs", "sfx/music.mjs", "package-lock.json", "public/fonts/Outfit-Bold.ttf", "templates/video/story.json"):
                self.assertIn(f"{root}/references/engine/{f}", names, f)
            self.assertFalse([n for n in names if n.endswith(".wav")], "the sounds are made by sfx/synth.mjs, not shipped")
            engine = {n.split("/references/engine/")[1] for n in names if "/references/engine/" in n}     # B192: one import that is not shipped and no video renders
            for n in sorted(e for e in engine if e.startswith(("src/", "videos/")) and e.endswith((".ts", ".tsx"))):
                for spec in re.findall(r"""^\s*(?:import|export)\b[^;"']*?["'](\.{1,2}/[^"']+)["']""", z.read(f"{root}/references/engine/{n}").decode("utf-8"), re.M):
                    target = posixpath.normpath(posixpath.join(posixpath.dirname(n), spec))
                    self.assertTrue(any(target + x in engine for x in motion_pack.SUFFIXES), f"{n} imports {spec}, not in the engine")
            skill = texts[f"{root}/SKILL.md"]
            self.assertIn("name: klipian-create-instant", skill)
            self.assertIn("node scripts/instant.mjs", skill)
            self.assertIn("klipian-create/references/2d/brief.md".replace("klipian-create", root), names)
        self.assertNotIn("instant.mjs", self.claude["klipian-create/SKILL.md"])


if __name__ == "__main__":
    unittest.main()
