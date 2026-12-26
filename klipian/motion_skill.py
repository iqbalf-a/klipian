"""The skills for another AI: python -m klipian.motion_skill [out.zip] [--chatgpt | --gemini] [--instant]
Upload one in the AI (Claude: Plugins, Add, Upload plugin; ChatGPT: upload plugin; Gemini: skill / Gem knowledge). After that the person types
`-create 2d 60 "topic" notes` and the AI works from the skill: a SHORT brief, no pack to attach. Claude and ChatGPT take many files, so their zip holds the
COMPLETE pack of every look (all the code, the full DESIGN.md, the checker, the sound names, the recent list, the examples, the kit); Gemini takes only PDF,
CSV, PY, TXT and MD, so its zip is SKILL.md, one `knowledge-<look>.md` per look (brief + small pack inline) and the kit as .py.
All four skills (these three and the repo's .claude/skills/create/SKILL.md) take what `-create` MEANS from klipian/create_contract.py: one source, checked by
tests/test_skill_sync.py. The briefs carry a snapshot of the recently used sounds, sets and faces: download the skill again now and then.
Every zip carries the complete shared and per-look guides plus the editorial profiles. Gemini also gets the DESIGN-lite summary.
--instant (Claude, ChatGPT; ian 2026-12-08): the same skill that ends in the MP4 itself, outside the repo and without klipian: it adds
`references/engine/`, the Remotion project needed to render (src, render.mjs, the sound generators, fonts), and scripts/instant.mjs renders with the voice.
Gemini has no instant zip: it cannot run Node or Chrome, so it cannot render."""
import json
import re
import sys
import zipfile
from pathlib import Path

from . import create_contract, motion_brief, motion_brief_cli, motion_pack, outgoing, paths

ROOT = "klipian-create"
INSTANT_ROOT = "klipian-create-instant"
# The Remotion project an AI needs to render one video outside the repo (Root.tsx imports the demos, a sample story, the template and a few videos).
ENGINE_FILES = ("package.json", "package-lock.json", "tsconfig.json", "render.mjs", "scripts/cleanCache.mjs", "scripts/instant.mjs", "scripts/ricksRender.mjs",
                "scripts/ricksFog.mjs", "stories/colokan-panas.json")
ENGINE_DIRS = ("src", "public", "templates")                            # plus every video folder src/ imports from (engine_files, B192)
ENGINE_SKIP = ("src/rakit/", "src/ricks3/gate/", "src/horor/entry.tsx", "src/horor/ibuEntry.tsx")   # style studies with their own entry: no video imports them
ENGINE_SFX = {".mjs", ".mts", ".md"}                                    # the sounds are made by sfx/synth.mjs and sfx/music.mjs, not shipped (77 MB)
LOOKS = motion_pack.EXAMPLES
GEM_LOOKS = list(LOOKS)                                                 # every look: the wav is attached in the chat, no zip comes back to the AI
GEM_TEXT = {".md", ".ts", ".tsx", ".json", ".txt"}                      # check.py is left out: Gemini cannot run it (the kit .py files are added by name)
FILE_MARK = "=== FILE: "

DESCRIPTION = ('Make one klipian short vertical explainer video (looks iso, 2d, text, ricks, blocky, horor, mini), voice first: the story and the narration text, then the wav '
               'the person attaches, then the video folder. Use when the person writes `-create` (for example `-create ricks 60 "topic"`) or asks for a klipian video.')


INSTANT_DESCRIPTION = ('Make one klipian short vertical explainer video and render the finished MP4 yourself (looks iso, 2d, text, ricks, blocky, horor, mini), voice first: '
                       'the story and the narration text, then the wav the person attaches, then the video rendered to it. Use when the person writes `-create` '
                       '(for example `-create 2d 40 "topic"`) or asks for a klipian video or MP4.')


def _frontmatter() -> str:
    return f"---\nname: klipian-create\ndescription: {DESCRIPTION}\n---\n\n"


def _common() -> str:
    """What `-create` means: the same in every place (the blocks come from create_contract)."""
    return (f"# klipian-create\n\nThe person's message is `-create [look] [seconds] [flags] \"<topic>\" [notes]`: the options before the topic are optional and in any order, the topic is the "
            "quoted text, one video per run. Nothing is asked of the person.\n\n## Options\n\n" + create_contract.block("options")
            + "\n\n## Voice first\n\n" + create_contract.block("voicefirst") + "\n\n" + create_contract.block("stage1") + "\n\n" + create_contract.block("stage2")
            + "\n\n## Design rules\n\n" + create_contract.block("rules") + "\n")


ZIP_PLACE = """
## Where things are (this skill)

1. Read `references/<look>/brief.md` and follow it exactly. It is the klipian brief: where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, the length is the seconds above, the notes are the text after the topic.
2. Read `references/<look>/pack/HOW-TO.md`. The pack is COMPLETE: the full `DESIGN.md` and `DESIGN-<look>.md` (read both), the approved examples, the empty template, the checker `check.py`, `sfx-names.md`, `recent-used.md`, `design-api.md` and the kit `kit/`; the code is NOT in the pack but once in `references/src/`, the same files for every look: where HOW-TO.md or the brief says `src/X` or `remotion/src/X`, read `references/src/X`. Read ONLY the look chosen. When the example has an MP4 beside its folder (`examples/<look>/<slug>.mp4`, in the ChatGPT zips), that is the approved video of that example (B178): before you build, take at least 6 frames of the first one (ffmpeg, `npx remotion ffmpeg` once the engine is installed, or Python `cv2` or `imageio`) and look at them, then make yours look like it: the same kit, characters, camera, text and density, only the topic changes.
3. There is no `klipian-motion-pack.zip` to ask for: the pack is already the folder `references/<look>/pack/`, open it with your file tools. Where the brief says another `remotion/X`, read it as `X` in that folder.
4. Stage 2: the person attaches the wav. Time the story to it with the kit: `python references/<look>/pack/kit/timewav.py <story.json> <the wav> <out-folder>` writes `<out-folder>/story.voiced.json` (save it as the video's `story.json` and `remotion/stories/<slug>.json`) and `<out-folder>/words.json`. There is no other kit to ask the person for.
5. Before you zip, RUN `python references/<look>/pack/check.py <your-folder>` and fix every FAIL until it prints OK. You cannot run `npm` or a render: list each skipped check under "Not checked". A check you cannot run is NEVER a reason to stop in stage 2.
6. Hand back ONE zip: the folder `<slug>/` with story.json, meta.json, index.tsx and the rest, as HOW-TO.md says. Nothing else to paste: the person imports the zip in klipian, then imports the wav in its Voice step.
"""

GEM_PLACE = """
## Where things are (this skill, for Gemini)

Gemini takes only PDF, CSV, PY, TXT and MD, so the files are flat. `knowledge-<look>.md` is the klipian brief of that look (where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, the notes are the text after the topic) followed by every pack file as a section that starts `=== FILE: pack/<name> ===` (read `pack/HOW-TO.md` first, where the brief says `remotion/X`, read it as `pack/X`). Read the knowledge file of the chosen look and the selected profile section only. `timewav.py` and `voicelib.py` are the kit (the same text is in the knowledge file as `pack/kit/`). The sections `pack/DESIGN.md` and `pack/DESIGN-<look>.md` are the full guides, the same rules the Claude and ChatGPT skills carry: read all of it (`pack/DESIGN-lite.md` is only its summary; where they differ, DESIGN.md wins).

Stage 2: the person attaches the wav. Time the story to it with the kit when you can run Python (`python timewav.py story.json voice.wav out`, it writes `out/story.voiced.json` and `out/words.json`); when you cannot, spread each beat's words over the wav's length by hand in proportion to the words' lengths and say so under "Not checked". You cannot run npm, a render or the checker: list each skipped check under "Not checked".

You cannot hand back a zip. In stage 2 print the whole video folder as ONE reply: for every file a line `=== FILE: <slug>/<file> ===` (for example `=== FILE: <slug>/story.json ===`) followed by the file's full content in one fenced block. Files: story.json, meta.json, index.tsx, plan.ts, sfx.ts (+ set.json, places.tsx, things.tsx, words.json as the example has). No other text between the files; put "Not checked" after the last one. Never abbreviate a file ("rest unchanged", "..."): every file is complete. Tell the person at the end: copy your whole reply and paste it in klipian, step 3 (Story), under "The AI cannot make a zip? Paste its reply here", then import the wav in the Voice step.
"""


INSTANT_PLACE = """
## Where things are (this skill: it ends in the MP4)

This skill makes the finished MP4 itself: no klipian app, no import. The person sends the topic, then the wav, and gets the video file.

1. Read `references/<look>/brief.md` and follow it exactly, EXCEPT its hand-back (step 7 below replaces "hand back a zip, the person imports it in klipian"). Where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, the length is the seconds above, the notes are the text after the topic.
2. Read `references/<look>/pack/HOW-TO.md`. The pack is COMPLETE: the full `DESIGN.md` and `DESIGN-<look>.md` (read both), the approved examples, the empty template, the checker `check.py`, `sfx-names.md`, the importable names in `references/engine/src/design/index.ts` and the kit `kit/`; its code is NOT in the pack but once in `references/engine/src/`, the same files for every look: where HOW-TO.md or the brief says `src/X` or `remotion/src/X`, read `references/engine/src/X`. Read ONLY the look chosen. Where the brief says another `remotion/X`, read it as `X` in the pack folder.
   **No recent-video rules here (B175).** You work outside the klipian repository and cannot see its videos, so every rule about the 10 most recent videos does NOT apply: B42 (no backdrop, set, hero or prop of the recent videos), B48 and B60 (no sound name or music bed of the recent videos), B70 (faces and clothes unlike the recent videos), and every line of the brief, the contract, HOW-TO.md, DESIGN.md, `DESIGN-<look>.md` or a profile that says "recent videos" or "the last 10 videos". Still draw this video's people, props, set and sounds fresh from its topic (B89), and never copy a set, hero, person or prop of the examples.
3. Stage 2: the person attaches the wav. Time the story to it with the kit: `python references/<look>/pack/kit/timewav.py <story.json> <the wav> <out-folder>` writes `<out-folder>/story.voiced.json` (save it as the video's `story.json`) and `<out-folder>/words.json`.
4. Build the video folder `<slug>/` as HOW-TO.md says, starting from a copy of the look's FIRST example (`references/<look>/pack/examples/<look>/<first folder>/`, the main model): keep its files, its imports from the kit (`../../src/...`) and its structure, and change the story, people, set, props and sounds to the topic (B177). When the example has an MP4 beside its folder (`examples/<look>/<slug>.mp4`, in the ChatGPT zips), that is the approved video of that example (B178): before you build, take at least 6 frames of the first one (ffmpeg, `npx remotion ffmpeg` once the engine is installed, or Python `cv2` or `imageio`) and look at them, then make yours look like it: the same kit, characters, camera, text and density, only the topic changes. The look IS the kit: never draw people, sets or props as your own SVG, PNG, CSS or canvas, and never invent another drawing style. Then RUN `python references/<look>/pack/check.py <your-folder>` and fix every FAIL until it prints OK.
5. **Render it, with the engine only (B176).** The MP4 is made by `node scripts/instant.mjs` and by nothing else: NEVER draw the video yourself (Python, PIL, matplotlib, moviepy, ffmpeg filters, your own HTML or canvas, any other tool). A video drawn another way is not this channel's look (its kit, colours, text, captions, sound mix, 1080 by 1920 at 30 fps), however close it looks, and handing it back is a failure. `references/engine/` is the Remotion project that renders (the same code as the repo). Copy it to a writable folder (e.g. `cp -r references/engine /tmp/engine`), then there:
   - `npm ci` (it needs the npm registry; Node 22.18 or newer, older Node: `export NODE_OPTIONS=--experimental-strip-types`).
   - `node scripts/instant.mjs <your-folder> <the wav>`: it copies the folder into `videos/<slug>/`, makes the sound effects, converts the voice, downloads Chrome headless once, renders and mixes the voice, the effects and the music: `out/<slug>.mp4`. It takes minutes: when a command has a time limit, run it in the background (`nohup node scripts/instant.mjs ... > render.log 2>&1 &`) and read `render.log` until it prints `MP4:`.
   - Chrome cannot be downloaded (no network to it)? Point it at a Chrome or Chromium already there: `export REMOTION_BROWSER=$(which chromium || which chromium-browser || which google-chrome)` (or Playwright's under `~/.cache/ms-playwright/`), then run again. A WebGL or GPU error: add `--gl swangle`. A render error in your code: fix the code, run check.py again, render again.
6. Prove it is the engine's MP4: `npx remotion ffprobe -v error -show_entries stream=width,height,r_frame_rate,sample_rate,channels:format_tags=comment -of compact out/<slug>.mp4` shows 1080 by 1920 at 30/1, a 48000 Hz audio stream with channels=2 and the tag `comment=Made with Remotion`; anything else is not the engine's render (B177). Then look at the MP4 before you hand it back: take at least 4 frames (`npx remotion ffmpeg -ss <s> -i out/<slug>.mp4 -frames:v 1 f<s>.png`, the hook, the middle, the reveal, the last second) and check them against DESIGN.md and `DESIGN-<look>.md` (the look, layout, text, nothing cut off or overlapping). Fix and render again when one fails.
7. Hand back the MP4 as a file to download (`<slug>.mp4`), and the folder `<slug>/` as `<slug>.zip` beside it (so the person can still import it in klipian later). Then list what you could not check under "Not checked". Quote the last lines `instant.mjs` printed (the `MP4:` line) and the ffprobe line of step 6. If a step of 5 cannot run here (no Node, no network to npm, no Chrome), STOP there: say exactly which command failed with its last error lines, hand back `<slug>.zip` alone and tell the person to import it in klipian (or to use the Claude instant skill, whose sandbox can reach npm when network access is on). Never hand back an MP4 the engine did not render.
"""


def skill_text(place: str) -> str:
    """SKILL.md for "zip" (Claude, ChatGPT), "instant" (Claude, ChatGPT, ends in the MP4) or "gemini"."""
    folder = "pack/" if place == "gemini" else "references/<look>/pack/"
    selection = (
        f"\n## Select the guides before either stage or a revision\n\n"
        f"Read `{folder}DESIGN.md`, `{folder}DESIGN-<look>.md` and, when selected and available, "
        f"`{folder}profiles/<profile-id>.md` in full. "
        "Use the profile ID from the request or project, independently of the look. Match a named channel to its guide. "
        "No selection or missing guide means shared and look rules only. Keep these choices for the WAV. "
        "Map 2.5d to iso and teks to text. The default look for a new video is 2d. "
        "For Ricks follow section 13 and the final checklist in `DESIGN-ricks.md`, then inspect the Ricks3 examples. "
        "For blocky also read `docs/BLOCKY-CAMERA.md` in that pack. "
        "Use the selected guide for visual decisions and the profile for storytelling and voice pace.\n"
    )
    body = _common().replace("## Voice first", selection + "\n## Voice first") + {"gemini": GEM_PLACE, "instant": INSTANT_PLACE}.get(place, ZIP_PLACE)
    if place == "instant":
        return f"---\nname: {INSTANT_ROOT}\ndescription: {INSTANT_DESCRIPTION}\n---\n\n" + body.replace("# klipian-create\n", f"# {INSTANT_ROOT}\n", 1)
    return _frontmatter() + body


SKILL = skill_text("zip")


def _brief(look: str, place: str) -> str:
    duration = motion_brief_cli.RICKS_DURATION if look == "ricks" else motion_brief_cli.DURATION
    p = {"id": "skill", "portable_skill": True, "topic": "ZZTOPIC", "duration": duration, "options": {"kind": "khusus", "maker": "zip", "look": look, "flow": "voice", "sting": False}}   # opt-in (B132): the contract's `sting="intip yuk"` token adds it
    brief = motion_brief.build_brief(p).replace("zztopic", "<slug>").replace("ZZTOPIC", "<TOPIC>")
    brief = brief.replace("`remotion/videos/kenapa-colokan-panas/sfx.ts`", f"`pack/examples/{look}/{LOOKS[look][0]}/sfx.ts`")   # the pack holds its own look's examples only (B192)
    old = "The person gave you `klipian-motion-pack.zip`: unzip it and read `HOW-TO.md` first"
    assert old in brief                                         # in a skill the pack is a folder beside this brief (or the knowledge file): there is no zip to ask for
    where = "the folder `pack/` right next to this brief, already unzipped" if place == "zip" else "the sections `=== FILE: pack/... ===` of this file"
    return brief.replace(old, f"The pack is {where} (there is NO klipian-motion-pack.zip: never ask for it): read `pack/HOW-TO.md` first")


def engine_files() -> list[tuple[str, Path]]:
    """The files of references/engine/: what render.mjs and Root.tsx need, read from remotion/ now (so the engine is always the repo's)."""
    rem = motion_pack.REMOTION
    files = [(f, rem / f) for f in ENGINE_FILES]
    files += [(p.relative_to(rem).as_posix(), p) for d in ENGINE_DIRS for p in sorted((rem / d).rglob("*")) if p.is_file() and not p.relative_to(rem).as_posix().startswith(ENGINE_SKIP)]
    used = {s for p in (rem / "src").rglob("*.ts*") if not p.relative_to(rem).as_posix().startswith(ENGINE_SKIP) for s in re.findall(r"""from\s+["'](?:\.\./)+videos/([a-z0-9-]+)/""", p.read_text(encoding="utf-8"))}
    files += [(p.relative_to(rem).as_posix(), p) for s in sorted(used) for p in sorted((rem / "videos" / s).iterdir()) if p.is_file() and p.name not in motion_pack.SKIP_FILES]
    files += [(f"sfx/{p.name}", p) for p in sorted((rem / "sfx").iterdir()) if p.is_file() and p.suffix in ENGINE_SFX]
    return files


def sample_videos() -> dict[str, Path]:
    """slug -> the approved MP4 of each example (its newest Klipian render in this workspace), for the ChatGPT zips (B178); none outside ian's checkout"""
    want, found = {s for v in motion_pack.EXAMPLES.values() for s in v}, {}
    for pj in Path(paths.PROFILES_DIR).glob("*/motion/*/project.json"):
        try:
            d = json.loads(pj.read_text(encoding="utf-8"))
        except (OSError, ValueError):
            continue
        r = d.get("render") or {}
        f = pj.parents[2] / "out" / "motion" / str(r.get("file") or "")
        if d.get("composition") in want and r.get("file") and f.is_file() and r.get("at", 0) >= found.get(d["composition"], (0, None))[0]:
            found[d["composition"]] = (r.get("at", 0), f)
    return {k: v[1] for k, v in found.items()}


def build(out: Path, chatgpt: bool = False, instant: bool = False) -> Path:
    """Claude: klipian-create/SKILL.md. ChatGPT (Codex plugins) only accepts a plugin archive whose content is skills/<name>/SKILL.md. Both hold the complete pack.
    instant: the skill klipian-create-instant, which also holds references/engine/ and renders the MP4 itself."""
    name = INSTANT_ROOT if instant else ROOT
    root = f"skills/{name}" if chatgpt else name
    with outgoing.Zip(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(f"{root}/SKILL.md", skill_text("instant") if instant else SKILL)
        if instant:
            for n, p in engine_files():
                z.write(p, f"{root}/references/engine/{n}")
        code = set()
        for look in LOOKS:
            z.writestr(f"{root}/references/{look}/brief.md", _brief(look, "zip"))
            tmp = Path(out).with_suffix(f".{look}.tmp")
            try:
                motion_pack.build(tmp, look, extras=True)
                with zipfile.ZipFile(tmp) as pk:
                    for n in pk.namelist():
                        if n.startswith("src/"):                        # the code is in the zip once (at most 500 files): in the engine (B173) or in references/src/ (B201)
                            if not instant and n not in code:
                                code.add(n)
                                z.writestr(f"{root}/references/{n}", pk.read(n))
                            continue
                        if instant and (n in ("recent-used.md", "package.json", "tsconfig.json", "design-api.md") or n.startswith("templates/")):
                            continue                                    # no recent-video rules outside the repo (B175); the others are in the engine
                        data = pk.read(n)
                        if not instant and n == "HOW-TO.md":
                            data = data.decode().replace("`src/`:", "`references/src/` (one copy for every look):").encode()
                        if instant and n == "HOW-TO.md":
                            data = data.decode().replace("`src/`:", "`references/engine/src/`:").replace("`templates/video/`:", "`references/engine/templates/video/`:").replace(
                                motion_pack.EXTRAS_NOTE, "Run `python check.py <your-video-folder>`. "
                                "Use `sfx-names.md`, and for every name you may import `references/engine/src/design/index.ts`. The recent-video checks do not apply (B175).").encode()
                        z.writestr(f"{root}/references/{look}/pack/{n}", data)
            finally:
                tmp.unlink(missing_ok=True)
        if chatgpt:                                                         # B178: a ChatGPT plugin takes up to 780 MB, so it carries each example's approved MP4
            mp4 = sample_videos()
            for look, slugs in motion_pack.EXAMPLES.items():
                for slug in (s for s in slugs if s in mp4):
                    z.write(mp4[slug], f"{root}/references/{look}/pack/examples/{look}/{slug}.mp4", compress_type=zipfile.ZIP_STORED)
    return out


def build_gemini(out: Path) -> Path:
    """Gemini: SKILL.md at the first level, one .md per look (brief + small pack inline), the kit as .py. Only PDF, CSV, PY, TXT and MD files."""
    with outgoing.Zip(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("SKILL.md", skill_text("gemini"))                 # first level of the zip: Gemini refuses a skill without it
        for name, data in motion_pack._kit_files():
            z.writestr(Path(name).name, data)
        for look in GEM_LOOKS:
            parts = [_brief(look, "gemini")]
            tmp = Path(out).with_suffix(f".{look}.tmp")
            try:
                motion_pack.build(tmp, look, lite=True)
                with zipfile.ZipFile(tmp) as pk:
                    for n in pk.namelist():
                        if Path(n).suffix in GEM_TEXT or n.startswith("kit/"):
                            parts.append(f"{FILE_MARK}pack/{n} ===\n{pk.read(n).decode('utf-8')}")
            finally:
                tmp.unlink(missing_ok=True)
            for d in ("DESIGN.md",):          # the full rules, the same file the Claude and ChatGPT zips carry
                parts.append(f"{FILE_MARK}pack/{d} ===\n{(motion_pack.REMOTION / d).read_text(encoding='utf-8')}")
            z.writestr(f"knowledge-{look}.md", "\n\n".join(parts))
    return out


def unbundle(text: str, out: Path) -> Path:
    """Gemini's reply (files after `=== FILE: path ===` lines, each maybe in a ``` fence) -> the zip klipian imports."""
    files: dict[str, list[str]] = {}
    cur, fenced = None, False
    for line in text.splitlines():
        m = re.fullmatch(r"\W*=+ FILE: (.+?) =+\W*", line.strip()) if FILE_MARK in line else None
        if m:
            cur, fenced = m.group(1).strip().strip("`"), False
            files[cur] = []
        elif cur is not None and line.lstrip().startswith("```") and not line.lstrip().startswith("````"):
            if fenced:
                cur = None                                              # the closing fence ends the file: what follows is prose
            fenced = True
        elif cur is not None:
            files[cur].append(line)
    if not files:
        raise ValueError(f"no `{FILE_MARK}<path> ===` line found")
    with outgoing.Zip(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name, lines in files.items():
            z.writestr(name, "\n".join(lines).strip("\n") + "\n")
    return out


def main(argv: list[str] | None = None) -> None:
    a = argv if argv is not None else sys.argv[1:]
    if a[:1] == ["--unbundle"]:
        print(unbundle(Path(a[1]).read_text(encoding="utf-8"), Path(a[2])))
        return
    gemini, chatgpt, instant = "--gemini" in a, "--chatgpt" in a, "--instant" in a
    a = [x for x in a if x not in ("--gemini", "--chatgpt", "--instant")]
    if bad := [x for x in a if x.startswith("-")]:   # a mistyped flag once became the zip's name (a 1 MB file called "--chatgpt")
        sys.exit(f"unknown option {bad[0]}: use [out.zip] [--chatgpt | --gemini] [--instant] or --unbundle <file> <dir>")
    if gemini:
        if instant:
            sys.exit("Gemini has no instant skill: it cannot run Node or Chrome, so it cannot render an MP4")
        print(build_gemini(Path(a[0] if a else "klipian-create-gemini.zip")))
        return
    out = Path(a[0] if a else f"klipian-create-{'chatgpt' if chatgpt else 'claude'}{'-instant' if instant else ''}.zip")
    print(f"{build(out, chatgpt, instant)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
