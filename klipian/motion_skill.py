"""The Claude skill for another AI: python -m klipian.motion_skill [out.zip]
Upload it in claude.ai (Plugins, Add, Upload plugin). After that the person types `-create 2d "topic"` and Claude works from the skill: no brief to paste, no pack
to attach. The zip holds SKILL.md plus, per look, the brief (topic left as <TOPIC>) and the small pack files. Claude reads only the chosen look, so it stays cheap.
The brief carries a snapshot of the recently used sounds, sets and faces: download the skill again now and then."""
import sys
import zipfile
from pathlib import Path

from . import motion_brief, motion_pack

ROOT = "klipian-create"
LOOKS = motion_pack.EXAMPLES

SKILL = """---
name: klipian-create
description: Make one klipian intip short vertical explainer video and hand it back as ONE zip for klipian to import. Use when the person writes `-create` (for example `-create 2d "kenapa langit biru?"`, looks iso, 2d, text or ricks) or asks for a klipian video.
---

# klipian-create

The person's message is `-create [iso|2d|text|ricks] [seconds] [dongeng|kisah] [langsung] [noloop] [nointip] "<topic>"`. Everything after the options is the topic. Seconds default to 40 and may be any number from the brief (30, 40, 45, 60, 100, or any whole number from 15 to 180; ricks never under 45): the real length is what the voice makes (B74). `dongeng` (a made-up everyday story carried by one true fact) and `kisah` (a real, sourced story) are the story forms the brief describes. Without a look, choose iso, 2d or text from the topic (never ricks).

1. Read `references/<look>/brief.md` and follow it exactly. It is the klipian brief: where it says `<TOPIC>` use the person's topic, `<slug>` is the folder name it describes, and the length is the seconds above.
2. Read `references/<look>/pack/HOW-TO.md`. It says what else to read in `references/<look>/pack/` (rules summary, API names, template, one approved example). Read ONLY the look chosen: every token costs the person.
3. There is no `klipian-motion-pack.zip` to ask for: the pack is already the folder `references/<look>/pack/`, open it with your file tools. Where the brief says `remotion/X`, read it as `X` in that folder. You cannot run `npm` or a render: do every step that needs only files, list each skipped check under "Not checked".
4. Checks you cannot run (the recent videos, the style check, validation, a render) are NEVER a reason to stop or to reply with the story only: `pack/recent-used.md` and `pack/sfx-names.md` replace the lookups, the rest goes under "Not checked". Always finish the folder and hand back the zip.
5. Design rules that break most often (the import refuses all of them): NO literal colour (`#hex`, `rgb(`, gradients): only the tokens of `pack/tokens.ts`; EVERY token or component you use must be imported from `"../../src/design/index.ts"`; top text is `TopText`, bottom caption is `CaptionLayer`, never `<Banner>`; story.json beats: the first is kind `hook`, the SECOND is kind `sting` with the text "Intip yuk!" (not for ricks), the LAST is kind `outro`; a beat's `kicker` needs a `headline` (or leave both out); sound names only from `pack/sfx-names.md` and none from `pack/recent-used.md`; `index.tsx` is a real scene of 7 to 31 KB, never a stub. Look 2d (B75): NOT one still set with one hero: at least 3 places (another room, a cross section, another side, a zoom; a push over the same drawing is not a place) listed in `set.json` as `"places": [...]`, every beat draws at least 4 moving things (2 not the hero). People: there is no shared character: draw the cast of THIS video yourself in `index.tsx` (own body shape, hair, clothes, face extras, differing from the examples; same flat two-tone style, B43). Read BOTH examples in `pack/examples/`, copy neither's set, hero, props or people. Before you zip, RUN `python references/<look>/pack/check.py <your-folder>` and fix every FAIL until it prints OK.
6. Hand back ONE zip (the folder `<slug>/` with story.json, meta.json, index.tsx and the rest, as HOW-TO.md says). Nothing else to paste: the person imports the zip in klipian.
6b. Ricks only (the import refuses a zip that breaks these, they differ from the other looks): (1) NO `sting` beat unless the person asked for "intip" (B46 l): the beats are hook, the story beats, outro; the "Intip yuk!" rule belongs to the other looks. (2) The camera (B67, B69): at least 35 % of the shots are LOCKED (the camera does not move), no more than 3 moving shots in a row, nothing above 0.9 m/s (a snap swoop 2.5), no roll, and the moving shots use at least 3 kinds of easing: write the easing on every moving shot (the 13th value of `K(...)`, or `ez: "out"` on a shot written `from: .., a: C(..), b: C(..)`) from inout, out, in, lin, snap; the default is inout, so a shot with no easing counts as inout. 'Every shot moves' is wrong. (3) Colours and fonts: the ricks look paints its own colours and names its own caption font (B46), so literal colours and `fontFamily` are fine here (the token rule is for the other looks). (4) A person with nothing to do stands still: no idle sway, nod or bounce (B80). Run `python check.py <folder>` before you zip: for ricks it checks the camera rules.
6c. Ricks only: the channel's faces are SIMPLE: the eyes are plain lines and circles (a black dot or a small ring with a dot: `eyes: "dot"` or `"ring"` in the Outfit), NO nose (`nose: "none"`) and the mouth sits right under the eyes; brows are a plain line. The sample videos and briefs of this pack are SAMPLES: never reuse their faces, names, clothes, sets or props, not even the exact look of one (a sample name such as Pak Darto, Tono, Mbah Karti, Mang Udin, Mbak Dewi or Bang Jaka is forbidden). Do not fall back to 'an old man': the cast is MIXED in age, gender, build and job (a child, a student, a young mother, a driver, a clerk, a teen, a grandmother ...), and at most one person in four has glasses, a moustache or a beard. The main person is NOT called Pak ... or Bapak by default: pick a different, fitting name and title for every video (Kak, Dek, Mas, Mbak, Teh, Bu, a plain first name, a nickname).
6d. Ricks only: the channel's soul is expressive, fluid acting. A person who ACTS never holds one pose for a whole sentence: give them 2 to 4 pose keys inside the sentence (a wind-up, the action, a hold, a settle) and switch between them with `poseAt(keys, t, dur)` (it overshoots and settles; dur 0.2 to 0.35 s, never a snap). Anticipation: a small move the OTHER way 0.1 to 0.2 s before every big move (crouch before a jump, pull back before a point). Follow-through: after the stop the arm, head and body settle a beat later, not all at once. The whole body plays, not only the arms: lean, a step, a hop, a head tilt or nod on the beat (a hop at a surprise, a step back at a shock, a lean in to ask), the head leads the body. Gestures are BIG: arms leave the body line, hands DO something (point, hold, shrug, wave, grip a prop); nobody speaks a quoted line with both arms hanging. The face changes at least once per beat (eyes, brows, mouth), and each person moves at their own rhythm (a child bouncy, an elder slow). Walking uses the kit's walk cycle (`locomote`: arm swing, feet that land), never a slide. The other side of it (B80): a person with NO activity stands completely still, no idle sway or twitch; stiffness is cured by acting well, not by shaking.
6e. Ricks only: a person who walks or jogs along a path moves at a constant pace, at most 1.1 m/s walking and 2.6 m/s jogging (`withGait(track, "walk" | "jog")` throws above that, and the video does not render). Metres divided by seconds decides it: a 3 m walk needs at least 2.8 s, a 6 m walk 5.5 s, a 8 m jog 3.1 s. Work it out BEFORE you write the track (distance = hypot of dx and dz of the `go(...)` call, seconds = b minus a); when the narration gives less time, shorten the distance (start closer, come in through a door) or cut the shot, never speed the walk up. Never `ease` a walk. `python check.py <folder>` checks every `go(...)` inside a `withGait(...)`.
7. Ricks only: the brief has a part A (story) and a part B (the picture after the person gives you `voice-kit.zip`): do part A, stop, wait.
"""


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


def main(argv: list[str] | None = None) -> None:
    a = argv if argv is not None else sys.argv[1:]
    out = Path(a[0] if a else "klipian-create-claude.zip")
    print(f"{build(out, "--chatgpt" in a)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
