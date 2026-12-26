"""The ONE source of what `-create` means, for every place that runs it: the repo skill (.claude/skills/create/SKILL.md) and the skill zips for Claude,
ChatGPT and Gemini (motion_skill.py). ian 2026-12-02: "tidak ingin ada miss antara skill di repo dan skill di semua ai zip, harus sinkron 100%".

Each block below is written here ONCE. The zips render it into their SKILL.md; the repo SKILL.md carries it between `<!-- contract:NAME -->` markers and
`python -m klipian.create_contract --write` rewrites those blocks from here. `tests/test_skill_sync.py` fails when any of the four skills drifts: edit a
block here, run --write, rebuild the zips. Only what differs by place (git and the worktree in the repo, the zip and the kit outside) is written in the place."""
from __future__ import annotations

import re
import sys
from pathlib import Path

REPO_SKILL = Path(__file__).resolve().parent.parent / ".claude" / "skills" / "create" / "SKILL.md"

OPTIONS = """| Token | Meaning |
|---|---|
| `iso` (or `2.5d`) / `2d` / `teks` (or `text`) / `ricks` / `blocky` / `horor` / `mini` | force the look. Missing: 2d, whatever the channel (B138); you never choose iso, text, `ricks`, `blocky`, `horor` or `mini` yourself (B46, B146, B201, B207) |
| a number: `30` `40` `45` `60` `100`, or any whole number 15 to 180 | the duration in seconds, a plan the voice may miss by a few seconds (missing: 40; look `ricks`: 60 and never under 45; B50, B74) |
| `profile=<id>` | editorial profile, also selectable in the conversation or project. Read only its guide if present. Keep the look independent. |
| `noloop` | no loop-back ending (missing: loop) |
| `sting="<the words>"` | add a voice-only sting right after the hook that says exactly those words (e.g. `sting="Cek yuk!"`; missing: NO sting, in every look, B132; `nointip` is still accepted and changes nothing). Without the token there is no sting beat and no sting words appear anywhere: not in the narration, the text or the title. Look `ricks` never has it (B46 l) |
| `langsung` | the hook goes straight into the topic: a statement naming who did what, no "Kenapa ..." opener (missing: any hook B41 allows; `ricks` always goes straight in) |
| `dongeng` | a made-up everyday story carried by one true fact (B47; missing: the fact explained) |
| `kisah` | a real, sourced story with a twist and one true cause (B49; missing: the fact explained) |
| `suara=a,b` | the voice apps: `voicestudio`, `googleai`, `elevenlabs` (missing: all three) |
| `musik=<id>` | a music bed or `auto` (missing: the default) |
| `catatan="..."` | notes for you (missing: none). ANY text after the quoted topic is notes too. A note about a style (animation, camera, voice) never changes the look: the look is the one named, and its brief and rules decide |
| `wav` | the voice the person made from your stage 1 text (in the repo `wav="<path>"`, in an AI chat the wav file attached to the message): it starts stage 2, the picture. Look `horor`: one wav per person, in the order they first speak (`wav="<path>, <path>"`) |"""

VOICE_FIRST = """Every look and every route is VOICE FIRST (B88): the picture is built to the voice, never before it, so every shot, face, move and caption word lands on a word. A TTS voice's pace cannot be guessed. So one video is two stages, with the same topic and slug in both:
- **Stage 1 (no wav): the story and the text for the voice.** Research (looks blocky and horor: none, they are fiction with `claims` `[]`, B148), write the story JSON, validate it. Do NOT make the video folder, a still, any code or a picture.
- **Stage 2 (a wav): the picture to the voice.** Time the story to the wav, then build."""

STAGE1_ANSWER = """Stage 1 ends with these, in this order. The narration is the story's own narration, word for word; only the tags, the pauses and the settings differ per voice app:
1. the slug and the look
2. ONE section per voice app of `suara=` (missing: all three), each with a heading line and fenced blocks, never a bare paragraph of text. A block holds ONLY the text to paste into one field: its label (`Voice`, `Style instructions`, `Script`, `Settings`) is a plain line above the block, never inside it, so the copy button copies nothing extra; one block per field, never two fields in one block. In every section the narration is one paragraph per beat in story order (the outro has none), the tags exist only in this text and never in the story.
   - **Google AI Studio** (Generate speech, single-speaker): the label `Voice` and a block with the voice name only, `Puck` (or `Fenrir`, or the voice the profile's notes name); the label `Style instructions` and a block (English, in its own field, not inside the script): `Narrate in Indonesian like an energetic YouTube Shorts storyteller: fast, punchy, playful and a bit dramatic, as if telling a friend a crazy fact. Smile while talking. Hit the first line hard. Short beat pauses at "...". Rise in excitement on the numbers, and slow down slightly with suspense on the last sentence.` (look ricks, the Sebatang Cerita profile: `lively and brisk, about two words a second, no long pauses` in place of `fast`, its rule 13; add one sentence for this story's tone, e.g. who laughs or shrieks); the label `Script` and a block: the narration with tags in angle brackets from this list only: `<short pause>` before every beat after the first, `<long pause>` before the reveal (the turn that gives the fact), and at most 6 expression tags (`<chuckle>`, `<gasp>`, `<laugh>`, `<sigh>`, `<whispers>`, `<shout>`), each at the start of a sentence, none inside a quote's words, none after the last sentence.
   - **ElevenLabs**: the label `Settings` and a block (read, not pasted): `Model: Eleven v4 (Eleven v3 if v4 is not there). Stability: low to medium. Similarity: medium. Test without tags first.`; the label `Script` and a block: the narration with tags in square brackets from this list only: `[curious]`, `[laughs]`, `[sighs]`, `[excited]`, `[exhales]`, `[pause]`, at most 6, each at the start of a sentence; pauses are made with `...` (a beat's last full stop becomes `...`) and `[pause]` once before the reveal, never `<break>`.
   - **VoiceStudio** (the voice lab): the label `Script` and a block, plain narration only: no tag, no marker, no header, no bracket, because it reads every character aloud; one paragraph per beat.
   - **Look horor (B201): in place of the sections above, one section per PERSON who speaks**, in the order they first speak, each a separate recording made in the same app (Google AI Studio unless `suara=` names another). The labels and blocks are the app's, `Voice` is the profile's voice for that person, `Style instructions` says in English who they are, where, how they feel at each line, "Real talk in the moment, not a narrator and not reading aloud" and "Leave about two seconds of silence between the lines", `Script` holds only that person's lines, one paragraph each, no name in front and no tags.
3. one line: tags on Indonesian text are not verified, so if a voice app reads a tag aloud, delete the expression tags and keep the pauses
4. one line: make the voice in the app(s) above and send the wav, in the same conversation"""

STAGE2_RETIME = """Stage 2 starts by timing the story to the wav: every word gets its time, each beat runs from its first word to the next beat's first word (the hook from 0), the outro ends 0.7 s after the last word, `duration` is their sum, and the story is validated again. Then every beat, move, caption and sound is built to those times. The narration is FINAL in stage 2: never change a narration, a beat, a time or a claim, a change would make the voice not fit. Look `horor`: the words are final too, but the times are yours: find each line in each person's wav and place it in the story (DESIGN-horor.md 15 t), then give the beats those times."""

RULES = """Design rules that break most often (the import and the style check refuse all of them): NO literal colour (`#hex`, `rgb(`, gradients) in looks iso, 2d and text: only the tokens of the design API (look ricks paints its own colours); EVERY token or component you use must be imported from `"../../src/design/index.ts"`; top text is `TopText`, bottom caption is `CaptionLayer`, never `<Banner>` (look ricks: the hook lines and `Captions` of its example); story.json beats: the first is kind `hook`, a beat of kind `sting`, when there is one, is the SECOND and has the sting words as its text and its narration (1 to 4 words, the video's own; optional, B91: only with `sting="<the words>"`; never for ricks), the LAST is kind `outro`; a beat's `kicker` needs a `headline` (or leave both out); sound names only from the catalogue and none from the 10 most recent videos; `index.tsx` is a real scene (at least 3 KB), never a stub. Look 2d (B75): NOT one still set with one hero: at least 3 places (another room, a cross section, another side, a zoom; a push over the same drawing is not a place) listed in `set.json` as `"places": [...]`, every beat draws at least 4 moving things (2 not the hero). Look iso (B106): 3 to 4 places too (`set.json` `"places"`, one strip, a whip between them), the hero in its real measures and parts, a door or lid a slab with a thickness (`IsoTurned`), an opened thing a cavity with depth (`IsoCavity`), never contents painted on a front face, objects that never intersect, drawn in the order `isoOrder(things)` computes, never by hand, and a container (bin, tray, drawer, pot) built as floor, walls, contents standing on the floor, a low or clear lip, never one solid box over what it holds, a hinge pin on the door's outer corner (flush at every angle), the end state held to the last frame and the same at frame 0. Looks 2d and iso (B127): nothing passes through anything: `isoOrder` throws when two boxes share volume, a person's box is `PERSON_R` around the feet (people stand 0.5 m apart), a sitter lists its seat in `with`; a sitter's hips sit on the seat with the thighs over it, a floor-sitter's crossed legs join the body, a lying person lies on the mattress; no face over another face; run the stills sweep `frames.mjs ... --strip 0:<total>:0.25`. People: there is no shared character, draw the cast of THIS video yourself (own body shape, hair, clothes, face extras, differing from the examples; same flat two-tone style, B43; look ricks: as `Person` objects in `cast.ts`). Read the example(s) of the look (both, when there are two) and copy none's set, hero, props or people. Assets are generated fresh for each video (B89): draw this video's people, props, set, cut-aways and sounds from the topic alone, never from another video's files; a coincidental match (the same hair style or colour) is fine, taking an existing asset (a person, a prop, a set, a cut-away, a sound) from another video or from the example is not. Look ricks (B90): every `Person` sets `face: "ricks"` (a head wider than tall with a flat top, big oval eyes and a thick brow lying on them, the expression carried by the brow angle, the lid, the eye shape and the mouth). Look blocky (B146): its own 3D colours like ricks, the people and the set on the kit `src/blocky/` in a `ThreeCanvas` at the person scale of DESIGN-blocky.md section 14 (B137), its own text and sound (B147): the hook on bricks `BlockTitle`, the subtitles at most 3 words at a time as plain text `BlockCaptions` (white, a dark outline, no brick; the spoken word yellow and a little bigger), numbers `BlockTag` (src/blocky/BlockText.tsx; never the ricks hook boxes, one-word `Captions` or pills, no `TopText`, `CaptionLayer` or `set.json`), its own synthesised effects and music in `sfx.ts` `own(story, seconds)` from src/blocky/synth.ts (no catalogue sound or bed: `sfx` returns [], the story's music `none`), a fast voice (about 2.9 words a second) and a visual beat about every second. A continuous take can carry several linked beats. Follow the Blocky camera guide in `docs/BLOCKY-CAMERA.md` for staging, movement and contact checks."""

BLOCKS = {"options": OPTIONS, "voicefirst": VOICE_FIRST, "stage1": STAGE1_ANSWER, "stage2": STAGE2_RETIME, "rules": RULES}


def block(name: str) -> str:
    return f"<!-- contract:{name} -->\n{BLOCKS[name]}\n<!-- /contract:{name} -->"


def pattern(name: str) -> re.Pattern:
    return re.compile(rf"<!-- contract:{name} -->\n.*?\n<!-- /contract:{name} -->", re.S)


def check(text: str) -> list[str]:
    """The blocks a skill text is missing or carries out of date."""
    return [n for n in BLOCKS if block(n) not in text]


def write(path: Path = REPO_SKILL) -> list[str]:
    """Rewrite the contract blocks of the repo skill (a block that is not there yet is an error: put its markers where it belongs first)."""
    s = path.read_text(encoding="utf-8")
    changed = []
    for n in BLOCKS:
        m = pattern(n).search(s)
        if not m:
            raise SystemExit(f"{path.name}: no `<!-- contract:{n} -->` markers")
        if m.group(0) != block(n):
            s = s[:m.start()] + block(n) + s[m.end():]
            changed.append(n)
    if changed:
        path.write_text(s, encoding="utf-8")
    return changed


if __name__ == "__main__":
    if "--write" in sys.argv:
        print("rewrote:", ", ".join(write()) or "nothing, already in sync")
    else:
        bad = check(REPO_SKILL.read_text(encoding="utf-8"))
        print("in sync" if not bad else "out of sync: " + ", ".join(bad))
        sys.exit(1 if bad else 0)
