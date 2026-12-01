"""The Claude skill for another AI: python -m klipian.motion_skill [out.zip]
Upload it in claude.ai (Plugins, Add, Upload plugin). After that the person types `-create 2d "topic"` and Claude works from the skill: no brief to paste, no pack
to attach. The zip holds SKILL.md plus, per look, the brief (topic left as <TOPIC>) and the small pack files. Claude reads only the chosen look, so it stays cheap.
The brief carries a snapshot of the recently used sounds, sets and faces: download the skill again now and then."""
import re
import sys
import zipfile
from pathlib import Path

from . import motion_brief, motion_pack

ROOT = "klipian-create"
LOOKS = motion_pack.EXAMPLES

SKILL_HEAD = """---
name: klipian-create
description: Make one klipian intip short vertical explainer video and hand it back as ONE zip for klipian to import. Use when the person writes `-create` (for example `-create 2d "kenapa langit biru?"`, looks iso, 2d, text or ricks) or asks for a klipian video.
---

# klipian-create

The person's message is `-create [iso|2d|text|ricks] [seconds] [dongeng|kisah] [langsung] [noloop] [nointip] "<topic>"`. Everything after the options is the topic. Seconds default to 40 and may be any number from the brief (30, 40, 45, 60, 100, or any whole number from 15 to 180; ricks never under 45): the real length is what the voice makes (B74). `dongeng` (a made-up everyday story carried by one true fact) and `kisah` (a real, sourced story) are the story forms the brief describes. Without a look, choose iso, 2d or text from the topic (never ricks).

1. Read `references/<look>/brief.md` and follow it exactly. It is the klipian brief: where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, and the length is the seconds above.
2. Read `references/<look>/pack/HOW-TO.md`. It says what else to read in `references/<look>/pack/` (rules summary, API names, template, one approved example). Read ONLY the look chosen: every token costs the person.
3. There is no `klipian-motion-pack.zip` to ask for: the pack is already the folder `references/<look>/pack/`, open it with your file tools. Where the brief says `remotion/X`, read it as `X` in that folder. You cannot run `npm` or a render: do every step that needs only files, list each skipped check under "Not checked".
4. VOICE FIRST, every look (B88): the brief has two parts. Part A: the story JSON and the narration text, then STOP and ask the person for the voice (a wav made from your narration text, imported in klipian, then `voice-kit.zip` dropped in this chat). Build nothing before it arrives: no folder, no picture, no code. Part B (after the kit): the picture is built to the times of `story.voiced.json`. Checks you cannot run (the recent videos, the style check, validation, a render) are NEVER a reason to stop in part B: `pack/recent-used.md` and `pack/sfx-names.md` replace the lookups, the rest goes under "Not checked". Always finish the folder and hand back the zip.
5. Design rules that break most often (the import refuses all of them): NO literal colour (`#hex`, `rgb(`, gradients) in looks iso, 2d and text: only the tokens of `pack/tokens.ts` (look ricks paints its own colours, step 6b); EVERY token or component you use must be imported from `"../../src/design/index.ts"`; top text is `TopText`, bottom caption is `CaptionLayer`, never `<Banner>` (look ricks: the hook lines and `Captions` of the example); story.json beats: the first is kind `hook`, the SECOND is kind `sting` with the text "Intip yuk!" (not for ricks), the LAST is kind `outro`; a beat's `kicker` needs a `headline` (or leave both out); sound names only from `pack/sfx-names.md` and none from `pack/recent-used.md`; `index.tsx` is a real scene (at least 3 KB), never a stub. Look 2d (B75): NOT one still set with one hero: at least 3 places (another room, a cross section, another side, a zoom; a push over the same drawing is not a place) listed in `set.json` as `"places": [...]`, every beat draws at least 4 moving things (2 not the hero). People: there is no shared character: draw the cast of THIS video yourself (in `index.tsx`; look ricks: as `Person` objects in `cast.ts`) (own body shape, hair, clothes, face extras, differing from the examples; same flat two-tone style, B43). Read the example(s) in `pack/examples/` (both, when there are two), copy none's set, hero, props or people. Before you zip, RUN `python references/<look>/pack/check.py <your-folder>` and fix every FAIL until it prints OK.
6. Part B: hand back ONE zip (the folder `<slug>/` with story.json, meta.json, index.tsx and the rest, as HOW-TO.md says). Nothing else to paste: the person imports the zip in klipian.
{ricks_steps}
"""


RICKS_STEPS = "\n".join(f"6{c}. Ricks only: {t}" for c, t in zip("bcdef", motion_brief.RICKS_TEXTS))
SKILL = SKILL_HEAD.replace("{ricks_steps}", RICKS_STEPS)


def build(out: Path, chatgpt: bool = False) -> Path:
    """Claude: klipian-create/SKILL.md. ChatGPT (Codex plugins) only accepts a plugin archive whose content is skills/<name>/SKILL.md."""
    root = f"skills/{ROOT}" if chatgpt else ROOT
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr(f"{root}/SKILL.md", SKILL)
        for look in LOOKS:
            p = {"id": "skill", "topic": "ZZTOPIC", "duration": 40, "options": {"kind": "khusus", "maker": "zip", "look": look}}
            brief = motion_brief.build_brief(p).replace("zztopic", "<slug>").replace("ZZTOPIC", "<TOPIC>")
            old = "The person gave you `klipian-motion-pack.zip`: unzip it and read `HOW-TO.md` first"
            assert old in brief                                         # in the skill the pack is the folder `pack/` beside this brief: there is no zip to ask for
            brief = brief.replace(old, "The pack is the folder `pack/` right next to this brief, already unzipped (there is NO klipian-motion-pack.zip: never ask for it): read `pack/HOW-TO.md` first")
            z.writestr(f"{root}/references/{look}/brief.md", brief)
            tmp = Path(out).with_suffix(f".{look}.tmp")
            try:
                motion_pack.build(tmp, look, lite=True)
                with zipfile.ZipFile(tmp) as pk:
                    for n in pk.namelist():
                        z.writestr(f"{root}/references/{look}/pack/{n}", pk.read(n))
            finally:
                tmp.unlink(missing_ok=True)
    return out


GEM_LOOKS = [l for l in LOOKS if l != "ricks"]                          # ricks needs voice-kit.zip back in the chat: Gemini cannot take a zip
GEM_TEXT = {".md", ".ts", ".tsx", ".json", ".txt"}                      # check.py is left out: Gemini cannot run it
FILE_MARK = "=== FILE: "
GEM_INSTRUCTIONS = f"""You are klipian-create. The person writes `-create [iso|2d|text] [seconds] [noloop] [nointip] "<topic>"` (default look: choose iso, 2d or text from the topic; default 40 seconds; the look ricks is NOT available here: its pack needs more files than Gemini takes).
Your knowledge files: `knowledge-<look>.md` holds the klipian brief for that look (where it says `<TOPIC>` use the person's topic) and, after it, every pack file as a section starting `{FILE_MARK}pack/<name> ===`. Read ONLY the file of the chosen look. Follow the brief step by step; read `pack/HOW-TO.md` first; where the brief says `remotion/X`, read it as `pack/X`.
VOICE FIRST (B88): the brief has a part A and a part B. Do part A now (the story JSON in one fenced `json` block and the narration text), then STOP and tell the person: make the voice (a wav) from the narration text, import it in klipian, then paste here the voice-timed story (klipian offers it as `story.voiced.txt`; attach it or paste it). Where the brief says the person drops `voice-kit.zip`, read it as that text: it is the same as `story.voiced.json`, so the narration is final and every beat has its time. Build NOTHING before it arrives.
In part B, you cannot run npm, python or a render, and you cannot hand back a zip. So: skip every step that needs a run (list each under "Not checked"), and do NOT zip. Instead print the whole video folder as ONE reply: for every file, a line `{FILE_MARK}<slug>/<file> ===` (for example `{FILE_MARK}<slug>/story.json ===`) followed by the file's full content in one fenced block. Files: story.json, meta.json, index.tsx, plan.ts, sfx.ts (+ set.json, places.tsx, things.tsx, words.json as the example has). No other text between the files; put "Not checked" after the last one.
In part B never stop at the story only. Never abbreviate a file ("rest unchanged", "..."): every file is complete.
Tell the person at the end: copy your whole reply and paste it in klipian, step 3 (Story), under "The AI cannot make a zip? Paste its reply here"."""


GEM_SKILL = """---
name: klipian-create
description: Make one klipian intip short vertical explainer video (looks iso, 2d, text) and print its whole folder as text. Use when the person writes `-create` (for example `-create 2d "kenapa langit biru?"`) or asks for a klipian video.
---

""" + GEM_INSTRUCTIONS


def build_gemini(out: Path) -> Path:
    """Gemini Gem: knowledge accepts only PDF, CSV, PY, TXT and MD, so one .md per look (brief + pack files inline) and SKILL.md (the instructions) at the first level."""
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("SKILL.md", GEM_SKILL)                              # first level of the zip: Gemini refuses a skill without it
        for look in GEM_LOOKS:
            p = {"id": "skill", "topic": "ZZTOPIC", "duration": 40, "options": {"kind": "khusus", "maker": "zip", "look": look}}
            parts = [motion_brief.build_brief(p).replace("zztopic", "<slug>").replace("ZZTOPIC", "<TOPIC>")]
            tmp = Path(out).with_suffix(f".{look}.tmp")
            try:
                motion_pack.build(tmp, look, lite=True)
                with zipfile.ZipFile(tmp) as pk:
                    for n in pk.namelist():
                        if Path(n).suffix in GEM_TEXT:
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
    if "--gemini" in a:
        a = [x for x in a if x != "--gemini"]
        print(build_gemini(Path(a[0] if a else "klipian-create-gemini.zip")))
        return
    out = Path(a[0] if a else "klipian-create-claude.zip")
    print(f"{build(out, "--chatgpt" in a)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
