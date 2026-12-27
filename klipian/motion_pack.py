"""The pack to give Claude web: python -m klipian.motion_pack [out.zip] [iso|2d|text|ricks|blocky|horor|mini]
It holds the rules (DESIGN.md, selected look guide, profile guides), ONLY the code the chosen look imports (remotion/src, followed from the example's imports), the video
template, the approved example of that look, plus HOW-TO.md (the one conversation and the zip to hand back: the format motion_import reads). Without a look
it holds the six looks (the page always passes one). Upload it with the brief in ONE message."""
import json
import re
import subprocess
import sys
import zipfile
from pathlib import Path

from . import motion_brief, outgoing, paths

REMOTION = paths.ROOT / "remotion"
# approved videos per look, two each, the FIRST is the main model: it follows the newest rules of its DESIGN-<look>.md (B192). They differ on purpose (a pack with one example made every video a copy of it; ian, 2026-11-29).
# ricks: the first has the gliding camera, ink line, lively people and the loop before frame 0 (B184 to B191), the deep colours, the loose acting and the camera further back (B210 to B213); the second is the camera benchmark DESIGN-ricks.md names.
# 2d: the first is the battery video (ian 2026-12-25: three places, a cut-open remote, no people); the second has the people, in the B131 build (cast.tsx).
# iso: the first is the textured look of DESIGN-iso 10 (ISO_VIVID, makeShade, a busy set, no empty backdrop) and a machine that runs all video long (section 9), revised with ian (B172);
# the second is the textured look over several places (section 12); the fridge video left the list: a copy of it is refused (allowOverlap, B127) and its colours are the old flat ones.
EXAMPLES = {"iso": ("anak-tangga-eskalator-pulang-l", "perjalanan-koper-di-bandara"), "2d": ("baterai-remote-diputar-putar-k", "habis-makan-permen-anak-jadi-h"),
            "text": ("kenapa-kita-menguap-saat-melih", "peluang-menang-lotre-lebih-kec"), "ricks": ("tukang-jalan-yang-menggergaji-v2", "penjaga-lapangan-yang-melubang"),
            "blocky": ("di-kota-ini-semua-orang-tunduk", "di-kota-ini-semua-orang-mening"),
            "mini": ("niatnya-cuma-jaga-es-batu", "niatnya-cuma-mau-beli-bakso"),    # a small thing, a big thing (B207)
            "horor": ("mati-lampu-tangan-ibu-dingin-b",)}    # blocky: the first is Soft 3D (the simple city, createSoft3D, B186), the second the classic finish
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
- `DESIGN.md` and {look_guides}. Read the shared guide and only the chosen look in full before either stage or a revision.
- `src/`: only the code the look **{looks}** imports (components, kit, schema, catalog). Other looks are not in this pack on purpose.
- `examples/{looks}/`: the approved video(s) of the look (the first is the main model; a second, where there is one, solves the same job another way). Copy the structure and style, do not invent a new one, and do not copy any one's set, hero, people or props.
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


RICKS_RULES = "".join(f"- Look ricks: {t}\n" for t in motion_brief.RICKS_TEXTS)       # one source (motion_brief.py): the brief, this pack and the skill say the same
SRC_NOTE = "The code of `src/` is NOT in this pack. Do not invent a component or a prop the example does not use; klipian checks the video when it is imported."
SRC_NOTE_RICKS = "`src/ricks3/` (the kit) and the few `src/` files it imports are in this pack to READ: write only against the names the kit exports (`Person`, `makeCast`, `Beat`, `RicksScene`, `Captions`, `Shot`, `V`, `RBox`, `PBRMat`, `PHGround`, `Lathe`, `Tube`, `Bevel`, `Extrude`, `Blob`, ...), copy how `examples/ricks/tukang-jalan-yang-menggergaji-v2/` uses them (the gliding camera, the ink line, the lively people, the loop: B184 to B191), never edit `src/`; klipian checks the video when it is imported."
SRC_NOTE_BLOCKY = "`src/blocky/` (the kit) and the few `src/` files it imports are in this pack to READ: write only against the names they export, copy how `examples/blocky/di-kota-ini-semua-orang-tunduk/` uses them (Soft 3D: index.tsx, cast.ts, world.ts, giants.ts, sfx.ts; `examples/blocky/di-kota-ini-semua-orang-mening/` is the classic finish), never edit `src/`; klipian checks the video when it is imported."
SRC_NOTE_HOROR = "`src/horor/` (the kit) and the few `src/` files it imports are in this pack to READ: write only against the names they export, copy how `examples/horor/mati-lampu-tangan-ibu-dingin-b/` uses them (index.tsx, cast.ts, sfx.ts; its voices are not in the pack), never edit `src/`; klipian checks the video when it is imported."
SRC_NOTE_MINI = "`src/mini/` (the kit) and the few `src/` files it imports are in this pack to READ: write only against the names they export, copy how `examples/mini/niatnya-cuma-jaga-es-batu/` uses them (index.tsx, jam.ts, scene.ts, sfx.ts), never edit `src/`; klipian checks the video when it is imported."
LITE_HOWTO = HOWTO.split("## What is in this pack")[0] + """## What is in this pack (the SMALL pack: made to cost few tokens)
- `DESIGN-lite.md`: the rules you must follow (the spec table, layout, text, the quality bar, the hand-back checklist). Read it and the selected look guide in full. Available look guides: {look_guides}.
- `examples/{looks}/`: the approved video(s) of the look. **Read the first one whole (index.tsx, plan.ts, sfx.ts, set.json or cast.ts and world.tsx, story.json) and copy its structure, its imports and its style: it is the main reference.** Where there is a second one, read it for how it differs (another set, another hero, another way to time the parts). Never reuse their set, hero, people or props.
- `design-api.md`: every name you may import from `../../src/design/index.ts`. Import only names listed there.
- `sfx-names.md`: the ONLY sound names that exist (and their families). A name that is not in it fails the import (B15): never invent one.
- `tokens.ts`: THE colours (BLACK, YELLOW, G1 to G4, WHITE, RED, SKIN_A, WALL, FLOOR, THEMES ...). Every colour comes from it, imported from the design API: a literal `#hex`, `rgb(` or gradient FAILS the import (must 3a), so never write one. Every token or component you use must be IMPORTED from "../../src/design/index.ts" (an unimported name builds fine and dies at render with "X is not defined").
- `check.py`: RUN `python check.py <your-video-folder>` before you zip, fix every FAIL line, run it again until it prints OK. It runs the same checks as the import (stub, colours, unimported tokens, text format, sound names, reuse, kicker/headline). Cannot run Python? Check those by hand.
{ricks_rules}- Story rule: the beats are hook (first), an optional sting whose text and narration are the sting words (second when present, B91; not for ricks), then the explain beats, outro (last): the import refuses a story without the others (B16). A beat's `kicker` needs a `headline` too (the import refuses a kicker alone). Simplest: leave `kicker` and `headline` out of story.json, as the example does: the top text is drawn from the beat's `text`.
- `recent-used.md`: what the 10 most recent videos use (set kinds, music tracks, sound names). You cannot read those videos: use NONE of it (B42, B48, B60), or the import refuses your zip.
- `templates/video/`: the empty video folder. The item types are in the brief's catalogue.
- {src_note}

""" + "## Hard rules" + HOWTO.split("## Hard rules")[1].replace("Every DESIGN.md rule applies as written", "Every rule of DESIGN-lite.md applies as written").replace("Sounds only by names in `src/catalog.ts` (SFX).", "Sounds only by names in `sfx-names.md`.")


def _recent_used() -> str:
    """What the 10 most recent videos use (the same order and reading as scripts/styleCheck.mjs --b48): the outside AI cannot read the repo, and the import
    FAILs a reused set kind, music track or sound name (B48/B60), so it gets the list instead of finding out after the import."""
    t = (REMOTION / "src" / "catalog.ts").read_text(encoding="utf-8")
    keys = re.findall(r'^\s*"([a-z0-9-]+)":\s*\{', t[t.index("export const SFX = {"):t.index("} as const satisfies")], re.M)
    root = REMOTION / "videos"

    # One history walk per pack instead of one git process per video.
    log = subprocess.run(["git", "log", "--diff-filter=A", "--format=%ct", "--name-only", "--",
                          "remotion/videos/*/index.tsx"], cwd=paths.ROOT, capture_output=True, text=True)
    added = {}
    for line in log.stdout.splitlines():
        if line.isdigit():
            timestamp = int(line)
        elif line.startswith("remotion/videos/"):
            added[line] = timestamp

    def when(d: Path) -> float:
        return added.get(f"remotion/videos/{d.name}/index.tsx") or (d / "index.tsx").stat().st_mtime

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


def side_files(looks) -> tuple[str, ...]:
    """Exactly the canonical look guides requested, even for a combined pack."""
    return tuple(motion_brief.guide_files(k)[1] for k in EXAMPLES if k in looks)


def profile_files() -> tuple[Path, ...]:
    return tuple(sorted(f for f in (REMOTION / "profiles").glob("*.md") if paths.valid_profile_id(f.stem)))


def profile_text(file: Path) -> str:
    # Keep editorial guidance. Account ownership stays in the repository.
    return re.sub(r' (?:The channel is "[^"]+", [^\n]*?Google account, made [0-9-]+\.|\(the channel "[^"]+", [^\n]*?Google account, made [0-9-]+\))', '', file.read_text(encoding="utf-8"))


def _guides(z, looks, lite=False):
    if not lite:
        z.write(REMOTION / "DESIGN.md", "DESIGN.md")
    for name in side_files(looks):
        z.write(REMOTION / name, name)
    for file in profile_files():
        z.writestr(f"profiles/{file.name}", profile_text(file))
    if "blocky" in looks:
        z.write(REMOTION / "docs/BLOCKY-CAMERA.md", "docs/BLOCKY-CAMERA.md")


def _side_designs(looks) -> str:
    text = ", ".join(f"`{f}`" for f in side_files(looks))
    if "blocky" in looks:
        text += ". For blocky also read `docs/BLOCKY-CAMERA.md`"
    if "ricks" in looks:
        text += ". For Sebatang Cerita study `examples/ricks/penjaga-lapangan-yang-melubang/` for cameras and group framing"
    return text


def _lite_design(look: str | None = None) -> str:
    """Summarise shared sections by heading. Each look guide travels intact beside this file."""
    text = (REMOTION / "DESIGN.md").read_text(encoding="utf-8")
    summary = text[text.index("## Current spec"):text.index("## 0b.")]
    checklist = text[text.index("## 8. Layout"):text.index("## Shared workflow")]
    reuse = [line for line in text.splitlines() if line.startswith("**B138 ")]
    return "# Shared rules (small pack)\n\n" + summary + checklist + "\n\n".join(reuse) + "\n"


FLOW_TWO_PARTS = """You make ONE video for klipian, in ONE conversation with two parts (every look: the picture is built to the voice, never before it, B88):
- **Part A (now):** write the story and the narration text, in your reply. Then stop and wait for the voice.
- **Part B (when the person attaches the voice, a wav, to this chat):** time the story to it with `kit/timewav.py`, build the video to those times and hand it back as one zip. There is no other kit to wait for."""
RULE_TWO_PARTS = "In part B its content is the `story.voiced.json` that `kit/timewav.py` made from the wav, unchanged."
KIT_NOTE = """- `kit/`: `timewav.py` and `voicelib.py` (Python standard library only). Part B: `python kit/timewav.py <story.json> <voice.wav> <out-folder>` writes `<out-folder>/story.voiced.json` (the voice-timed story: every beat has its time from the voice) and `<out-folder>/words.json` (the word times, for the video's `words.json`). You cannot hear the wav: these files are how you know the times. Cannot run Python? Spread each beat's words over the wav's length by hand, in proportion to the words' lengths, and say so under "Not checked"."""
EXTRAS_NOTE = """- `check.py`, `sfx-names.md`, `recent-used.md`, `design-api.md` as in the small pack: RUN `python check.py <your-video-folder>` before you zip and fix every FAIL; sound names only from `sfx-names.md` and none from `recent-used.md`; import only names listed in `design-api.md`."""


def _howto(text: str, extras: bool = False) -> str:
    """HOW-TO.md with the kit (and, for the complete pack, the extras) listed before the hard rules."""
    head, rule = text.split("\n## Hard rules", 1)
    editorial = ("Before writing or revising, also read only `profiles/<profile-id>.md` for the selected profile when present. "
                 "Do not infer a profile from the look or change the look from a profile. Keep both choices for the WAV stage. "
                 "For a missing guide use shared and selected look rules alone. For included examples read `videos/<slug>/` as `examples/<look>/<slug>/`.")
    return head.rstrip("\n") + "\n" + editorial + "\n" + KIT_NOTE + ("\n" + EXTRAS_NOTE if extras else "") + "\n\n## Hard rules" + rule


def _kit_files() -> list[tuple[str, bytes]]:
    here = Path(__file__).parent
    return [("kit/timewav.py", (here / "kit_timewav.py").read_bytes()), ("kit/voicelib.py", (here / "motion_voice.py").read_bytes())]



def _flow(look: str | None) -> dict:
    return {"flow": FLOW_TWO_PARTS, "story_rule": RULE_TWO_PARTS}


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


def _kit_sources(looks) -> list[Path]:
    """Include the 3D kits when selected, including modules used only by the examples' sound and set files."""
    sources = []
    for look, kit in (("ricks", "ricks3"), ("blocky", "blocky"), ("horor", "horor"), ("mini", "mini")):
        if look not in looks:
            continue
        sources.extend((REMOTION / "src" / kit).glob("*.ts*"))
        for slug in EXAMPLES[look]:
            base = REMOTION / "videos" / slug
            sources.extend(base / name for name in ("index.tsx", "cast.ts", "world.ts", "world.tsx", "sfx.ts") if (base / name).is_file())
    return sources


def build(out: Path, look: str | None = None, lite: bool = False, extras: bool = False) -> Path:
    """The pack. lite: the small one (few tokens). extras: the complete pack (all the code and DESIGN.md) PLUS the small pack's check.py, sound names, recent
    list and API names, for an AI that takes many files (the Claude and ChatGPT skills)."""
    look = {"2.5d": "iso", "teks": "text"}.get(look, look)
    if lite:
        return _build_lite(out, look)
    looks = [look] if look in EXAMPLES else list(EXAMPLES)
    starts = [(REMOTION / "videos" / s / "index.tsx").resolve() for k in looks for s in EXAMPLES[k]] + [(REMOTION / "src" / f).resolve() for f in ALWAYS]
    with outgoing.Zip(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("HOW-TO.md", _howto(HOWTO.format(looks="/".join(looks), look_guides=_side_designs(looks), **_flow(look)), extras))
        _guides(z, looks)
        for name, data in _kit_files():
            z.writestr(name, data)
        if extras:
            z.write(REMOTION / "src" / "design" / "index.ts", "design-api.md")
            z.write(Path(__file__).with_name("pack_check.py"), "check.py")
            z.write(REMOTION / "src" / "tokens.ts", "tokens.ts")                    # check.py reads it beside itself: without it the unimported-token check was off (B173)
            z.writestr("sfx-names.md", _sfx_names())
            z.writestr("recent-used.md", _recent_used())
        for f in ("package.json", "tsconfig.json"):
            z.write(REMOTION / f, f)
        for f in sorted(src_closure(starts + _kit_sources(looks))):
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
    with outgoing.Zip(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("HOW-TO.md", _howto(LITE_HOWTO.format(looks="/".join(looks), look_guides=_side_designs(looks), ricks_rules=RICKS_RULES if "ricks" in looks else "", src_note=SRC_NOTE_RICKS if "ricks" in looks else SRC_NOTE_BLOCKY if "blocky" in looks else SRC_NOTE_HOROR if "horor" in looks else SRC_NOTE_MINI if "mini" in looks else SRC_NOTE, **_flow(look))))
        _guides(z, looks, lite=True)
        for name, data in _kit_files():
            z.writestr(name, data)
        z.writestr("DESIGN-lite.md", _lite_design(look))
        z.write(REMOTION / "src" / "design" / "index.ts", "design-api.md")
        z.write(REMOTION / "src" / "tokens.ts", "tokens.ts")
        z.write(Path(__file__).with_name("pack_check.py"), "check.py")
        for f in sorted(src_closure(_kit_sources(looks))):
            z.write(f, f.relative_to(REMOTION).as_posix())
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
