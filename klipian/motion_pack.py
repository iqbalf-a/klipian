"""The pack to give Claude web: python -m klipian.motion_pack [out.zip] [iso|2d|text|ricks]
It holds the rules (DESIGN.md, DESIGN-iso.md for iso), ONLY the code the chosen look imports (remotion/src, followed from the example's imports), the video
template, the approved example of that look, plus HOW-TO.md (the one conversation and the zip to hand back: the format motion_import reads). Without a look
it holds the four looks (the page always passes one). Upload it with the brief in ONE message."""
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

from . import paths

REMOTION = paths.ROOT / "remotion"
# two approved videos per look, the FIRST is the main model: they differ on purpose (a pack with one example made every video a copy of it; ian, 2026-11-29).
# 2d: the first has several places (B75), the second is an older one-place video kept for its drawing style only.
EXAMPLES = {"iso": ("kenapa-ac-meneteskan-air", "kenapa-soda-menyembur-kalau-di"), "2d": ("minum-air-es-habis-makan-bikin", "kenapa-perut-bunyi-saat-lapar"),
            "text": ("kenapa-kita-menguap-saat-melih", "peluang-menang-lotre-lebih-kec"), "ricks": ("anak-begadang-yang-jajan-tiap", "kantor-berhantu")}
SKIP_FILES = {"TREATMENT.md"}                          # the treatment text of a video is not part of the example
TEXT = {".ts", ".tsx", ".json", ".mjs", ".md", ".txt"}
ALWAYS = ("schema.ts", "catalog.ts")                  # the story schema and the lists of what exists: every video is written against them
IMPORT = re.compile(r"""(?:from\s*|import\s*\(\s*|import\s+)["'](\.{1,2}/[^"']+)["']""")
SUFFIXES = ("", ".ts", ".tsx", ".mjs", ".js", ".json", "/index.ts", "/index.tsx")

HOWTO = """# HOW-TO: make a klipian video outside the repo (look: {looks})

{flow}

## Where the brief is
The person sends the brief as the text of the message that carries this zip. The brief holds the topic, the look, the length and the words, and it is the ONLY brief you get. If you see only the zip and no brief, ask for the brief and do nothing else.

## What is in this pack
- `DESIGN.md` (read it in full first){design_iso}, the rules of the channel.
- `src/`: only the code the look **{looks}** imports (components, kit, schema, catalog). Other looks are not in this pack on purpose.
- `examples/{looks}/`: two approved videos of the look (the first is the main model, the second solves the same job another way). Copy their structure and style, do not invent a new one, and do not copy either one's set, hero or props.
- `templates/video/`: the empty video folder.

## Hard rules
- Write only a new folder `<slug>/` with the same files as the example: index.tsx, story.json, meta.json, plus plan.ts, sfx.ts, set.json, words.json where the example has them.
- Import only from files that exist in `src/` (spell the path and its case exactly, as the example does). Add no dependency. Do not edit anything in `src/`.
- story.json must pass the story schema (its `look` field is the look). {story_rule}
- Sounds only by names in `src/catalog.ts` (SFX). Every DESIGN.md rule applies as written: B rules, the three musts (B16), uniqueness (B42, B60, B70).
- The slug: lowercase letters, digits, hyphens, 2 to 39 characters; the video id is `video-<slug>`.

## What you hand back (part B)
One zip named `<slug>.zip` with exactly one top folder `<slug>/` (no other files, no `..`, no absolute paths). Allowed types: .tsx .ts .json .md .txt .png .jpg .webp .svg .wav .mp3.
Then say: look, slug, and which DESIGN.md rules you could not check without a render. The person imports it in klipian.
"""


LITE_HOWTO = HOWTO.split("## What is in this pack")[0] + """## What is in this pack (the SMALL pack: made to cost few tokens)
- `DESIGN-lite.md`: the rules you must follow (the spec table, layout, text, the quality bar, the hand-back checklist). Read all of it, nothing else is needed.
- `examples/{looks}/`: TWO approved videos of the look. **Read the first one whole (index.tsx, plan.ts, sfx.ts, set.json, story.json) and copy its structure, its imports and its style: it is the main reference.** Read the second one for how it differs (another set, another hero, another way to time the parts): the two exist so that yours is not a copy of either. Never reuse their set, hero or props.
- `design-api.md`: every name you may import from `../../src/design/index.ts`. Import only names listed there.
- `sfx-names.md`: the ONLY sound names that exist (and their families). A name that is not in it fails the import (B15): never invent one.
- `tokens.ts`: THE colours (BLACK, YELLOW, G1 to G4, WHITE, RED, SKIN_A, WALL, FLOOR, THEMES ...). Every colour comes from it, imported from the design API: a literal `#hex`, `rgb(` or gradient FAILS the import (must 3a), so never write one. Every token or component you use must be IMPORTED from "../../src/design/index.ts" (an unimported name builds fine and dies at render with "X is not defined").
- `check.py`: RUN `python check.py <your-video-folder>` before you zip, fix every FAIL line, run it again until it prints OK. It runs the same checks as the import (stub, colours, unimported tokens, text format, sound names, reuse, kicker/headline). Cannot run Python? Check those by hand.
- Look ricks: (1) NO `sting` beat unless the person asked for "intip" (B46 l): the beats are hook, the story beats, outro; the "Intip yuk!" rule belongs to the other looks. (2) The camera (B67, B69): at least 35 % of the shots are LOCKED (the camera does not move), no more than 3 moving shots in a row, nothing above 0.9 m/s (a snap swoop 2.5), no roll, and the moving shots use at least 3 kinds of easing: write the easing on every moving shot (the 13th value of `K(...)`, or `ez: "out"` on a shot written `from: .., a: C(..), b: C(..)`) from inout, out, in, lin, snap; the default is inout, so a shot with no easing counts as inout. 'Every shot moves' is wrong. (3) Colours and fonts: the ricks look paints its own colours and names its own caption font (B46), so literal colours and `fontFamily` are fine here (the token rule is for the other looks). (4) A person with nothing to do stands still: no idle sway, nod or bounce (B80). Run `python check.py <folder>` before you zip: for ricks it checks the camera rules.
- Ricks cast: the channel's faces are SIMPLE: the eyes are plain lines and circles (a black dot or a small ring with a dot: `eyes: "dot"` or `"ring"` in the Outfit), NO nose (`nose: "none"`) and the mouth sits right under the eyes; brows are a plain line. The sample videos and briefs of this pack are SAMPLES: never reuse their faces, names, clothes, sets or props, not even the exact look of one (a sample name such as Pak Darto, Tono, Mbah Karti, Mang Udin, Mbak Dewi or Bang Jaka is forbidden). Do not fall back to 'an old man': the cast is MIXED in age, gender, build and job (a child, a student, a young mother, a driver, a clerk, a teen, a grandmother ...), and at most one person in four has glasses, a moustache or a beard. The main person is NOT called Pak ... or Bapak by default: pick a different, fitting name and title for every video (Kak, Dek, Mas, Mbak, Teh, Bu, a plain first name, a nickname).
- Ricks motion: the channel's soul is expressive, fluid acting. A person who ACTS never holds one pose for a whole sentence: give them 2 to 4 pose keys inside the sentence (a wind-up, the action, a hold, a settle) and switch between them with `poseAt(keys, t, dur)` (it overshoots and settles; dur 0.2 to 0.35 s, never a snap). Anticipation: a small move the OTHER way 0.1 to 0.2 s before every big move (crouch before a jump, pull back before a point). Follow-through: after the stop the arm, head and body settle a beat later, not all at once. The whole body plays, not only the arms: lean, a step, a hop, a head tilt or nod on the beat (a hop at a surprise, a step back at a shock, a lean in to ask), the head leads the body. Gestures are BIG: arms leave the body line, hands DO something (point, hold, shrug, wave, grip a prop); nobody speaks a quoted line with both arms hanging. The face changes at least once per beat (eyes, brows, mouth), and each person moves at their own rhythm (a child bouncy, an elder slow). Walking uses the kit's walk cycle (`locomote`: arm swing, feet that land), never a slide. The other side of it (B80): a person with NO activity stands completely still, no idle sway or twitch; stiffness is cured by acting well, not by shaking.
- Ricks walks: a person who walks or jogs along a path moves at a constant pace, at most 1.1 m/s walking and 2.6 m/s jogging (`withGait(track, "walk" | "jog")` throws above that, and the video does not render). Metres divided by seconds decides it: a 3 m walk needs at least 2.8 s, a 6 m walk 5.5 s, a 8 m jog 3.1 s. Work it out BEFORE you write the track (distance = hypot of dx and dz of the `go(...)` call, seconds = b minus a); when the narration gives less time, shorten the distance (start closer, come in through a door) or cut the shot, never speed the walk up. Never `ease` a walk. `python check.py <folder>` checks every `go(...)` inside a `withGait(...)`.
- Story rule: the beats are hook (first), sting with the text "Intip yuk!" (second, not for ricks), then the explain beats, outro (last): the import refuses a story without them (B16). A beat's `kicker` needs a `headline` too (the import refuses a kicker alone). Simplest: leave `kicker` and `headline` out of story.json, as the example does: the top text is drawn from the beat's `text`.
- `recent-used.md`: what the 10 most recent videos use (set kinds, music tracks, sound names). You cannot read those videos: use NONE of it (B42, B48, B60), or the import refuses your zip.
- `templates/video/`: the empty video folder. The item types are in the brief's catalogue.
- The code of `src/` is NOT in this pack. Do not invent a component or a prop the example does not use; klipian checks the video when it is imported.

""" + "## Hard rules" + HOWTO.split("## Hard rules")[1].replace("Every DESIGN.md rule applies as written", "Every rule of DESIGN-lite.md applies as written").replace("Sounds only by names in `src/catalog.ts` (SFX).", "Sounds only by names in `sfx-names.md`.")


def _recent_used() -> str:
    """What the 10 most recent videos use (the same order and reading as scripts/styleCheck.mjs --b48): the outside AI cannot read the repo, and the import
    FAILs a reused set kind, music track or sound name (B48/B60), so it gets the list instead of finding out after the import."""
    t = (REMOTION / "src" / "catalog.ts").read_text(encoding="utf-8")
    keys = re.findall(r'^\s*"([a-z0-9-]+)":\s*\{', t[t.index("export const SFX = {"):t.index("} as const satisfies")], re.M)
    root = REMOTION / "videos"

    def when(d: Path) -> float:
        r = subprocess.run(["git", "log", "--diff-filter=A", "--format=%ct", "--", f"remotion/videos/{d.name}/index.tsx"], cwd=paths.ROOT, capture_output=True, text=True)
        c = [x for x in r.stdout.split() if x]
        return float(c[-1]) if c else (d / "index.tsx").stat().st_mtime
    vids = sorted((d for d in root.iterdir() if d.is_dir() and d.name != "selftest-tiny" and (d / "index.tsx").exists()), key=when, reverse=True)[:10]
    sets, tracks, names = set(), set(), set()
    for d in vids:
        sfx = (d / "sfx.ts").read_text(encoding="utf-8") if (d / "sfx.ts").exists() else ""
        try:
            sets.add(json.loads((d / "set.json").read_text(encoding="utf-8")).get("kind", ""))
        except (OSError, ValueError):
            pass
        m = re.search(r'track:\s*"([\w-]+)"', sfx)
        if m:
            tracks.add(m.group(1))
        names |= {k for k in keys if f'"{k}"' in sfx and not k.startswith("jingle-")}
    nl = "\n"
    return (f"# Used by the 10 most recent videos: use NONE of these (B42, B48, B60){nl}{nl}"
            "You cannot read the other videos, so this is their list. The import REFUSES a video that reuses a set kind, a music track or a sound name below "
            "(only `jingle-sting` and `jingle-outro` may repeat). Pick sound names from `sfx-names.md` that are NOT in the list; draw your own set, hero and props."
            f"{nl}{nl}## Videos (newest first){nl}{nl}" + ", ".join(d.name for d in vids)
            + f"{nl}{nl}## Set kinds{nl}{nl}" + ", ".join(sorted(s for s in sets if s))
            + f"{nl}{nl}## Music tracks{nl}{nl}" + ", ".join(sorted(tracks))
            + f"{nl}{nl}## Sound names{nl}{nl}" + ", ".join(sorted(names)) + nl)


def _sfx_names() -> str:
    """The sound names of src/catalog.ts (the SFX keys and the SFX_FAMILIES table) without their numbers: the lite pack carries no catalog.ts, but an AI that is not
    told the names invents them (B15 FAIL)."""
    t = (REMOTION / "src" / "catalog.ts").read_text(encoding="utf-8")
    sfx = t[t.index("export const SFX = {"):t.index("} as const satisfies")]
    names = re.findall(r'^\s*"([a-z0-9-]+)":\s*\{', sfx, re.M)
    fam = t[t.index("export const SFX_FAMILIES = {"):]
    fam = fam[:fam.index("} as const")].rstrip()
    return ("# Sound names (the only ones that exist)\n\nAn event in sfx.ts and an item's `sfx` may use ONLY these names (or none). Any other name FAILS the import.\n\n## All names\n\n"
            + ", ".join(names) + "\n\n## Families (sounds that do the same job: spread your events over them)\n\n```\n" + fam + "\n};\n```\n")


def _lite_design(look: str | None = None) -> str:
    """The rules the AI needs for one look: the spec table, layout, text, the quality bar, the hand-back checklist, and the reuse rules B60 and B61 (the ones
    the import most often refuses). The B51 to B63 rules of section 12 are about the ricks cast, so only a ricks pack keeps them."""
    t = (REMOTION / "DESIGN.md").read_text(encoding="utf-8").split("\n")
    a = next(i for i, ln in enumerate(t) if ln.startswith("## 0b."))
    b = next(i for i, ln in enumerate(t) if ln.startswith("## 8. Layout"))
    e = next(i for i, ln in enumerate(t) if ln.startswith("## 12."))
    checklist = t[b:e + 13]                                              # sections 8 to 11 and the start of 12 (the hand-back checklist)
    extra = t[e + 13:e + 40] if look == "ricks" else [ln for ln in t[e + 13:e + 40] if ln.startswith(("**B60.", "**B61."))]
    if look == "2d":
        extra += [""] + [ln for ln in t if ln.startswith("**B75.")]                  # several places, not one still set (ian, 2026-11-29)
    note = ["", "(The full DESIGN.md is not in the small pack. The rules are summarised in the table above and in the brief.)", ""]
    return "\n".join(t[:a] + note + checklist + [""] + extra)


FLOW_TWO_PARTS = """You make ONE video for klipian, in ONE conversation with two parts (look ricks: the picture is built to the voice):
- **Part A (now):** write the story and the narration text, in your reply. Then stop and wait.
- **Part B (when the person drops `voice-kit.zip`):** build the video to the voice and hand it back as one zip."""
FLOW_ONE_SHOT = """You make ONE video for klipian, in ONE reply: the whole story (narration of every beat, claims with sources, titles) **and** the video folder, handed back as one zip.
The voice is NOT your job: the person makes it afterwards in klipian, which fits the beats to it. So write every beat's narration to the length of its seconds."""
RULE_TWO_PARTS = "In part B its content is the `story.voiced.json` of the voice kit, unchanged."
RULE_ONE_SHOT = "It is the WHOLE story: klipian reads the narration, the claims with their sources and the titles from it."


def _flow(look: str | None) -> dict:
    return {"flow": FLOW_TWO_PARTS, "story_rule": RULE_TWO_PARTS} if look == "ricks" else {"flow": FLOW_ONE_SHOT, "story_rule": RULE_ONE_SHOT}


def _resolve(base: Path, spec: str) -> Path | None:
    target = (base.parent / spec).resolve()
    for suffix in SUFFIXES:
        f = Path(str(target) + suffix)
        if f.is_file():
            return f
    return None


def src_closure(starts: list[Path]) -> set[Path]:
    """The files of remotion/src/ that `starts` import, directly or not (relative imports only)."""
    src, seen, todo = (REMOTION / "src").resolve(), set(), list(starts)
    while todo:
        f = todo.pop()
        if f is None or f in seen:
            continue
        seen.add(f)
        if f.suffix in (".ts", ".tsx", ".mjs"):
            todo += [_resolve(f, m) for m in IMPORT.findall(f.read_text(encoding="utf-8", errors="ignore"))]
    return {f for f in seen if src in f.parents}


def build(out: Path, look: str | None = None, lite: bool = False) -> Path:
    if lite:
        return _build_lite(out, look)
    looks = [look] if look in EXAMPLES else list(EXAMPLES)
    starts = [(REMOTION / "videos" / s / "index.tsx").resolve() for k in looks for s in EXAMPLES[k]] + [(REMOTION / "src" / f).resolve() for f in ALWAYS]
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("HOW-TO.md", HOWTO.format(looks="/".join(looks), design_iso=" (and `DESIGN-iso.md`, the iso rules)" if "iso" in looks else "", **_flow(look)))
        for f in ("DESIGN.md", "package.json", "tsconfig.json") + (("DESIGN-iso.md",) if "iso" in looks else ()):
            z.write(REMOTION / f, f)
        for f in sorted(src_closure(starts)):
            z.write(f, f.relative_to(REMOTION).as_posix())
        for f in sorted((REMOTION / "templates").rglob("*")):
            if f.is_file() and f.suffix in TEXT:
                z.write(f, f.relative_to(REMOTION).as_posix())
        for k in looks:
            for slug in EXAMPLES[k]:
                for f in sorted((REMOTION / "videos" / slug).iterdir()):
                    if f.is_file() and f.suffix in TEXT and f.name not in SKIP_FILES:
                        z.write(f, f"examples/{k}/{slug}/{f.name}")
    return out


def _build_lite(out: Path, look: str | None) -> Path:
    """The small pack (a free account has few tokens): the rules summary, the API names, catalog.ts, the template and the example of ONE look. No src/ code."""
    looks = [look] if look in EXAMPLES else list(EXAMPLES)
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("HOW-TO.md", LITE_HOWTO.format(looks="/".join(looks), design_iso="", **_flow(look)))
        z.writestr("DESIGN-lite.md", _lite_design(look))
        if "iso" in looks:
            z.write(REMOTION / "DESIGN-iso.md", "DESIGN-iso.md")
        z.write(REMOTION / "src" / "design" / "index.ts", "design-api.md")
        z.write(REMOTION / "src" / "tokens.ts", "tokens.ts")
        z.write(Path(__file__).with_name("pack_check.py"), "check.py")
        z.writestr("sfx-names.md", _sfx_names())
        z.writestr("recent-used.md", _recent_used())
        for f in sorted((REMOTION / "templates").rglob("*")):
            if f.is_file() and f.suffix in TEXT:
                z.write(f, f.relative_to(REMOTION).as_posix())
        for k in looks:
            for slug in EXAMPLES[k]:
                for f in sorted((REMOTION / "videos" / slug).iterdir()):
                    if f.is_file() and f.suffix in TEXT and f.name not in SKIP_FILES:
                        z.write(f, f"examples/{k}/{slug}/{f.name}")
    return out


def main(argv: list[str] | None = None) -> None:
    a = argv if argv is not None else sys.argv[1:]
    out = Path(a[0] if a else "klipian-motion-pack.zip")
    print(f"{build(out, a[1] if len(a) > 1 else None, lite='--lite' in a)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
