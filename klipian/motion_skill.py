"""The skills for another AI: python -m klipian.motion_skill [out.zip] [--chatgpt | --gemini]
Upload one in the AI (Claude: Plugins, Add, Upload plugin; ChatGPT: upload plugin; Gemini: skill / Gem knowledge). After that the person types
`-create 2d 60 "topic" notes` and the AI works from the skill: a SHORT brief, no pack to attach. Claude and ChatGPT take many files, so their zip holds the
COMPLETE pack of every look (all the code, the full DESIGN.md, the checker, the sound names, the recent list, the examples, the kit); Gemini takes only PDF,
CSV, PY, TXT and MD, so its zip is SKILL.md, one `knowledge-<look>.md` per look (brief + small pack inline) and the kit as .py.
All four skills (these three and the repo's .claude/skills/create/SKILL.md) take what `-create` MEANS from klipian/create_contract.py: one source, checked by
tests/test_skill_sync.py. The briefs carry a snapshot of the recently used sounds, sets and faces: download the skill again now and then."""
import re
import sys
import zipfile
from pathlib import Path

from . import create_contract, motion_brief, motion_pack

ROOT = "klipian-create"
LOOKS = motion_pack.EXAMPLES
GEM_LOOKS = list(LOOKS)                                                 # every look: the wav is attached in the chat, no zip comes back to the AI
GEM_TEXT = {".md", ".ts", ".tsx", ".json", ".txt"}                      # check.py is left out: Gemini cannot run it (the kit .py files are added by name)
FILE_MARK = "=== FILE: "

DESCRIPTION = ('Make one klipian short vertical explainer video (looks iso, 2d, text, ricks), voice first: the story and the narration text, then the wav '
               'the person attaches, then the video folder. Use when the person writes `-create` (for example `-create ricks 60 "topic"`) or asks for a klipian video.')


def _frontmatter() -> str:
    return f"---\nname: klipian-create\ndescription: {DESCRIPTION}\n---\n\n"


def _common() -> str:
    """What `-create` means: the same in every place (the blocks come from create_contract)."""
    return (f"# klipian-create\n\nThe person's message is `-create [look] [seconds] [flags] \"<topic>\" [notes]`: the options before the topic are optional and in any order, the topic is the "
            "quoted text, one video per run. Nothing is asked of the person.\n\n## Options\n\n" + create_contract.block("options")
            + "\n\n## Voice first\n\n" + create_contract.block("voicefirst") + "\n\n" + create_contract.block("stage1") + "\n\n" + create_contract.block("stage2")
            + "\n\n## Design rules\n\n" + create_contract.block("rules") + "\n")


RICKS_STEPS = "\n".join(f"{i}. Ricks only: {t}" for i, t in enumerate(motion_brief.RICKS_TEXTS, 1))

ZIP_PLACE = """
## Where things are (this skill)

1. Read `references/<look>/brief.md` and follow it exactly. It is the klipian brief: where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, the length is the seconds above, the notes are the text after the topic.
2. Read `references/<look>/pack/HOW-TO.md`. The pack is COMPLETE: the full `DESIGN.md` (read all of it), the channel's own rules `profiles/` (read them before the story, stage 1), the code the look imports under `src/`, the approved examples, the empty template, the checker `check.py`, `sfx-names.md`, `recent-used.md`, `design-api.md` and the kit `kit/`. Read ONLY the look chosen.
3. There is no `klipian-motion-pack.zip` to ask for: the pack is already the folder `references/<look>/pack/`, open it with your file tools. Where the brief says `remotion/X`, read it as `X` in that folder.
4. Stage 2: the person attaches the wav. Time the story to it with the kit: `python references/<look>/pack/kit/timewav.py <story.json> <the wav> <out-folder>` writes `<out-folder>/story.voiced.json` (save it as the video's `story.json` and `remotion/stories/<slug>.json`) and `<out-folder>/words.json`. There is no other kit to ask the person for.
5. Before you zip, RUN `python references/<look>/pack/check.py <your-folder>` and fix every FAIL until it prints OK. You cannot run `npm` or a render: list each skipped check under "Not checked". A check you cannot run is NEVER a reason to stop in stage 2.
6. Hand back ONE zip: the folder `<slug>/` with story.json, meta.json, index.tsx and the rest, as HOW-TO.md says. Nothing else to paste: the person imports the zip in klipian, then imports the wav in its Voice step.
"""

GEM_PLACE = """
## Where things are (this skill, for Gemini)

Gemini takes only PDF, CSV, PY, TXT and MD, so the files are flat. `knowledge-<look>.md` is the klipian brief of that look (where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, the notes are the text after the topic) followed by every pack file as a section that starts `=== FILE: pack/<name> ===` (read `pack/HOW-TO.md` first, then `pack/profiles/...`, the channel's own rules, before the story; where the brief says `remotion/X`, read it as `pack/X`). Read ONLY the file of the chosen look. `timewav.py` and `voicelib.py` are the kit (the same text is in the knowledge file as `pack/kit/`).

Stage 2: the person attaches the wav. Time the story to it with the kit when you can run Python (`python timewav.py story.json voice.wav out`, it writes `out/story.voiced.json` and `out/words.json`); when you cannot, spread each beat's words over the wav's length by hand in proportion to the words' lengths and say so under "Not checked". You cannot run npm, a render or the checker: list each skipped check under "Not checked".

You cannot hand back a zip. In stage 2 print the whole video folder as ONE reply: for every file a line `=== FILE: <slug>/<file> ===` (for example `=== FILE: <slug>/story.json ===`) followed by the file's full content in one fenced block. Files: story.json, meta.json, index.tsx, plan.ts, sfx.ts (+ set.json, places.tsx, things.tsx, words.json as the example has). No other text between the files; put "Not checked" after the last one. Never abbreviate a file ("rest unchanged", "..."): every file is complete. Tell the person at the end: copy your whole reply and paste it in klipian, step 3 (Story), under "The AI cannot make a zip? Paste its reply here", then import the wav in the Voice step.
"""


def skill_text(place: str) -> str:
    """SKILL.md for "zip" (Claude, ChatGPT) or "gemini"."""
    return _frontmatter() + _common() + (GEM_PLACE if place == "gemini" else ZIP_PLACE) + "\n## Look ricks\n\n" + RICKS_STEPS + "\n"


SKILL = skill_text("zip")


def _brief(look: str, place: str) -> str:
    p = {"id": "skill", "topic": "ZZTOPIC", "duration": 40, "options": {"kind": "khusus", "maker": "zip", "look": look, "flow": "voice", "sting": look != "ricks"}}
    brief = motion_brief.build_brief(p).replace("zztopic", "<slug>").replace("ZZTOPIC", "<TOPIC>")
    old = "The person gave you `klipian-motion-pack.zip`: unzip it and read `HOW-TO.md` first"
    assert old in brief                                         # in a skill the pack is a folder beside this brief (or the knowledge file): there is no zip to ask for
    where = "the folder `pack/` right next to this brief, already unzipped" if place == "zip" else "the sections `=== FILE: pack/... ===` of this file"
    return brief.replace(old, f"The pack is {where} (there is NO klipian-motion-pack.zip: never ask for it): read `pack/HOW-TO.md` first")


def build(out: Path, chatgpt: bool = False) -> Path:
    """Claude: klipian-create/SKILL.md. ChatGPT (Codex plugins) only accepts a plugin archive whose content is skills/<name>/SKILL.md. Both hold the complete pack."""
    root = f"skills/{ROOT}" if chatgpt else ROOT
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(f"{root}/SKILL.md", SKILL)
        for look in LOOKS:
            z.writestr(f"{root}/references/{look}/brief.md", _brief(look, "zip"))
            tmp = Path(out).with_suffix(f".{look}.tmp")
            try:
                motion_pack.build(tmp, look, extras=True)
                with zipfile.ZipFile(tmp) as pk:
                    for n in pk.namelist():
                        z.writestr(f"{root}/references/{look}/pack/{n}", pk.read(n))
            finally:
                tmp.unlink(missing_ok=True)
    return out


def build_gemini(out: Path) -> Path:
    """Gemini: SKILL.md at the first level, one .md per look (brief + small pack inline), the kit as .py. Only PDF, CSV, PY, TXT and MD files."""
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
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
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        for name, lines in files.items():
            z.writestr(name, "\n".join(lines).strip("\n") + "\n")
    return out


def main(argv: list[str] | None = None) -> None:
    a = argv if argv is not None else sys.argv[1:]
    if a[:1] == ["--unbundle"]:
        print(unbundle(Path(a[1]).read_text(encoding="utf-8"), Path(a[2])))
        return
    gemini, chatgpt = "--gemini" in a, "--chatgpt" in a
    a = [x for x in a if x not in ("--gemini", "--chatgpt")]
    if bad := [x for x in a if x.startswith("-")]:   # a mistyped flag once became the zip's name (a 1 MB file called "--chatgpt")
        sys.exit(f"unknown option {bad[0]}: use [out.zip] [--chatgpt | --gemini] or --unbundle <file> <dir>")
    if gemini:
        print(build_gemini(Path(a[0] if a else "klipian-create-gemini.zip")))
        return
    out = Path(a[0] if a else "klipian-create-chatgpt.zip" if chatgpt else "klipian-create-claude.zip")
    print(f"{build(out, chatgpt)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
