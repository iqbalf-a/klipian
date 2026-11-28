"""The pack to give Claude web: python -m klipian.motion_pack [out.zip]
It holds the rules (DESIGN.md, DESIGN-iso.md), the code the videos import (remotion/src), the video template and one approved example per look
(iso, 2d, text, ricks), plus HOW-TO.md: what to build and the zip to hand back (the format motion_import reads). Upload it as project files, then send the brief."""
import sys
import zipfile
from pathlib import Path

from . import paths

REMOTION = paths.ROOT / "remotion"
EXAMPLES = {"iso": "kenapa-ac-meneteskan-air", "2d": "bunyi-krek-saat-jari-ditekuk-i", "text": "kenapa-kita-menguap-saat-melih", "ricks": "anak-begadang-yang-jajan-tiap"}
TEXT = {".ts", ".tsx", ".json", ".mjs", ".md", ".txt"}

HOWTO = """# HOW-TO: make a klipian video outside the repo

You make ONE video for klipian. Read DESIGN.md in full first (and DESIGN-iso.md for look iso). The look is one of: **iso** (2.5D isometric), **2d**, **text**, **ricks**
(3D diorama + stick cast, voice first). The brief names it; the examples/ folder holds one approved video per look. Copy their structure and their style, do not invent a new one.

## Hard rules
- Write only a new folder `<slug>/` with the same files as the example of the look: index.tsx, story.json, meta.json, plus plan.ts, sfx.ts, set.json, words.json where the example has them.
- Import only from files that exist in `src/` (spell the path and its case exactly, as the examples do). Add no dependency. Do not edit anything in `src/`.
- story.json must pass the schema in `src/schema.ts` (its `look` field is the look). Keep the checked words of the brief as the words.
- Sounds only by names in `src/catalog.ts` (SFX). Every DESIGN.md rule applies as written: B rules, the three musts (B16), uniqueness (B42, B60, B70).
- The slug: lowercase letters, digits, hyphens, 2 to 39 characters; the video id is `video-<slug>`.

## What you hand back
One zip named `<slug>.zip` with exactly one top folder `<slug>/` (no other files, no `..`, no absolute paths). Allowed types: .tsx .ts .json .md .txt .png .jpg .webp .svg .wav .mp3.
Then say: look, slug, and which DESIGN.md rules you could not check without a render. The person imports it with `python -m klipian.motion_import <slug>.zip` (ricks: add `--wav voice.wav`).
"""


def build(out: Path) -> Path:
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED) as z:
        z.writestr("HOW-TO.md", HOWTO)
        for f in ("DESIGN.md", "DESIGN-iso.md", "package.json", "tsconfig.json"):
            z.write(REMOTION / f, f)
        for root in (REMOTION / "src", REMOTION / "templates"):
            for f in sorted(root.rglob("*")):
                if f.is_file() and f.suffix in TEXT:
                    z.write(f, f.relative_to(REMOTION).as_posix())
        for look, slug in EXAMPLES.items():
            for f in sorted((REMOTION / "videos" / slug).iterdir()):
                if f.is_file() and f.suffix in TEXT:
                    z.write(f, f"examples/{look}/{slug}/{f.name}")
    return out


def main(argv: list[str] | None = None) -> None:
    out = Path((argv if argv is not None else sys.argv[1:] or ["klipian-motion-pack.zip"])[0])
    print(f"{build(out)}  ({out.stat().st_size // 1024} KB)")


if __name__ == "__main__":
    main()
