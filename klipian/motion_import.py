"""Import a video made outside this repo (e.g. in Claude web): python -m klipian.motion_import <video.zip> [--wav FILE] [--replace] [--profile ID]
The zip holds ONE folder remotion/videos/<slug>/ (index.tsx, story.json, meta.json, ...; any look: iso, 2d, text, ricks, blocky, horor, mini). It is checked before anything is
written, copied into remotion/videos/<slug>/ and put on the Motion page like a -create video (motion_register). Build the zip's brief with motion_pack."""
import argparse
import json
import re
import time
import shutil
import sys
import zipfile
from pathlib import Path, PurePosixPath

from . import motion, motion_register

ALLOWED = {".tsx", ".ts", ".json", ".md", ".txt", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".wav", ".mp3"}
REQUIRED = ("index.tsx", "story.json", "meta.json")
STUB_BYTES = 3000
MAX_FILES, MAX_BYTES = 200, 60 * 1024 * 1024


def _members(z: zipfile.ZipFile) -> tuple[str, dict[str, zipfile.ZipInfo]]:
    """(slug, {relative path: info}) of the one folder in the zip; raises MotionError on anything unsafe."""
    infos = [i for i in z.infolist() if not i.is_dir()]
    if not infos or len(infos) > MAX_FILES or sum(i.file_size for i in infos) > MAX_BYTES:
        raise motion.MotionError("zip", f"The zip must hold 1 to {MAX_FILES} files, {MAX_BYTES // 2**20} MB in all.")
    tops, rel = set(), {}
    for i in infos:
        parts = PurePosixPath(i.filename).parts
        if (i.filename.startswith(("/", "\\")) or "\\" in i.filename or ".." in parts or len(parts) < 2
                or (i.external_attr >> 28) == 0xA or parts[1].startswith(".")):
            raise motion.MotionError("zip", f"Unsafe or misplaced path in the zip: {i.filename!r} (every file goes in one <slug>/ folder).")
        if PurePosixPath(i.filename).suffix.lower() not in ALLOWED:
            raise motion.MotionError("zip", f"File type not allowed: {i.filename!r}.")
        tops.add(parts[0])
        rel["/".join(parts[1:])] = i
    if len(tops) != 1:
        raise motion.MotionError("zip", "The zip must hold exactly one folder, named after the video's slug.")
    slug = tops.pop()
    if not motion.FOLDER_SLUG.fullmatch(slug):
        raise motion.MotionError("zip", f"The folder name {slug!r} is not a slug (lowercase letters, digits, hyphens, 2 to 39 characters).")
    for need in REQUIRED:
        if need not in rel:
            raise motion.MotionError("zip", f"{slug}/{need} is missing.")
    return slug, rel


def _open(zip_path: str) -> zipfile.ZipFile:
    try:
        return zipfile.ZipFile(zip_path)
    except (OSError, zipfile.BadZipFile) as e:
        raise motion.MotionError("zip", f"Not a readable zip: {e}") from None


def check_zip(zip_path: str, replace: bool = False, force: bool = False) -> tuple[str, list[str]]:
    """Checks the zip and copies its folder into remotion/videos/<slug>/. Returns (slug, FLAG lines). Nothing is left there when a check fails.
    force: the person accepts the broken reuse rules (see OVERRIDABLE); the other FAIL lines still stop the import."""
    with _open(zip_path) as z:
        slug, rel = _members(z)
        try:
            story = json.loads(z.read(rel["story.json"]).decode("utf-8"))
        except ValueError:
            raise motion.MotionError("story", "story.json is not readable JSON.") from None
        verdict = motion.validate_story(story)                          # the same zod schema as everywhere (never rules copied here)
        if not verdict.get("ok"):
            raise motion.MotionError("story", "story.json: " + "; ".join(f"{e['path']}: {e['message']}" for e in verdict["errors"][:5]))
        if rel["index.tsx"].file_size < STUB_BYTES and not {"cast.ts", "scene.ts"} & set(rel):          # a scene in cast.ts or scene.ts leaves a small index.tsx (as in pack_check); the real videos are 7 to 31 KB: a few lines draw no scene, only a frame with a title
            raise motion.MotionError("stub", f"index.tsx is only {rel['index.tsx'].file_size} bytes: it is a stub that draws no scene. Ask the AI to write the real index.tsx "
                                     "(the set, the hero and the parts of every beat, as the example of its look in the pack), then send the zip again.")
        missing = missing_tokens(z.read(rel["index.tsx"]).decode("utf-8", "replace"))
        if missing:
            raise motion.MotionError("imports", f"index.tsx uses {', '.join(missing)} without importing {'it' if len(missing) == 1 else 'them'}: the render would fail with \"{missing[0]} is not defined\". "
                                     f"Add {'it' if len(missing) == 1 else 'them'} to the import from \"../../src/design/index.ts\" and send the zip again.")
        dest = motion.videos_root() / slug
        if dest.exists() and not replace:
            raise motion.MotionError("exists", f"remotion/videos/{slug} already exists (pass --replace to overwrite it).", slug=slug)
        backup = motion.motion_dir() / ".tmp" / f"{slug}.old"          # outside remotion/videos/, so the old copy is never taken for a video
        backup.parent.mkdir(parents=True, exist_ok=True)
        shutil.rmtree(backup, ignore_errors=True)
        if dest.exists():
            shutil.move(str(dest), str(backup))
        try:
            for name, info in rel.items():
                out = dest / name
                out.parent.mkdir(parents=True, exist_ok=True)
                out.write_bytes(z.read(info))
            warnings = _style_check(slug, force)
        except Exception:
            _remove(dest)
            if backup.exists():
                shutil.move(str(backup), str(dest))
            raise
    shutil.rmtree(backup, ignore_errors=True)
    return slug, warnings


def _remove(d: Path) -> None:
    """Removes a half-imported folder. On Windows a file node or an antivirus still holds can make the first try fail, and a folder with an index.tsx but no
    story.json breaks the bundle of EVERY video (Module not found ./story.json), so it is retried."""
    for _ in range(10):
        shutil.rmtree(d, ignore_errors=True)
        if not d.exists():
            return
        time.sleep(0.3)
    raise motion.MotionError("cleanup", f"Could not remove the half-imported folder remotion/videos/{d.name}: delete it by hand, or every video will fail to render.")


def missing_tokens(src: str) -> list[str]:
    """The colour tokens (src/tokens.ts) index.tsx names but never imports or defines: the check passes, the render dies with "X is not defined"."""
    toks = set(re.findall(r"^export const ([A-Z][A-Z0-9_]+) =", (motion.videos_root().parent / "src" / "tokens.ts").read_text(encoding="utf-8"), re.M))
    have = {n.strip().removeprefix("type ").split(" as ")[-1].strip() for blk in re.findall(r"import\s*(?:type\s*)?\{([^}]*)\}", src) for n in blk.split(",")}   # `ISO_VIVID as ISO` names ISO (B172)
    have |= set(re.findall(r"\b(?:const|let|var|function)\s+([A-Z][A-Z0-9_]+)\b", src))
    return sorted(t for t in toks if re.search(rf"\b{t}\b", src) and t not in have)


def import_zip(zip_path: str, wav: str | None = None, replace: bool = False, profile: str | None = None, force: bool = False) -> dict:
    """The command line: the zip becomes a NEW Motion project. Returns {slug, id, created, voice, profile, warnings}."""
    from . import profiles
    motion_register.home_profile(profile)                            # before the folder is written: a refusal after it would leave the folder behind
    slug, warnings = check_zip(zip_path, replace, force)
    return {"slug": slug, **motion_register.register(slug, wav, profile), "warnings": warnings}


def import_for_project(pid: str, zip_path: str, force: bool = False, replace: bool = False) -> dict:
    """The page: the zip becomes the folder of THIS project (its story is loaded like "Load the story from the folder"). A folder this project already
    took is replaced; a folder of anything else is refused unless replace (the person chose to overwrite it; the old copy is kept in .tmp). Returns take_folder's answer plus {slug, warnings}."""
    with _open(zip_path) as z:
        slug = _members(z)[0]
    replace = replace or (motion.load(pid).get("composition") or "") == slug
    slug, warnings = check_zip(zip_path, replace, force)
    return {**motion.take_folder(pid, slug), "slug": slug, "warnings": warnings}


# the FAIL lines of styleCheck that only say "this was used before" (a set kind, sound names, assets, faces): the video still renders, so the person may accept them
OVERRIDABLE = re.compile(r"\bB(?:27\.15|42|48|60|61|70)\b")


def style_verdict(lines: list[str], force: bool) -> list[str]:
    """The FLAG lines (and, when forced, the accepted reuse FAILs marked ACCEPTED) as warnings. Raises MotionError("style") for a FAIL that stops the import:
    a broken import or one of the musts of B16 always; a reuse rule unless force (the error then carries fails=... and overridable=True)."""
    fails = [ln for ln in lines if ln.startswith("FAIL")]
    hard = [ln for ln in fails if not OVERRIDABLE.search(ln)]
    soft = [ln for ln in fails if OVERRIDABLE.search(ln)]
    if hard:
        raise motion.MotionError("style", "styleCheck: " + " | ".join(hard[:5]))
    if soft and not force:
        raise motion.MotionError("style", "The style check refused this video: " + " | ".join(ln[:300] for ln in soft[:3]), fails=soft, overridable=True,
                                 fix=fix_message(soft))
    return [("ACCEPTED " + ln) for ln in soft] + [ln for ln in lines if ln.startswith("FLAG")]


def fix_message(fails: list[str]) -> str:
    """What to tell the AI so it sends a corrected zip: only the reuse is wrong, so only that changes."""
    return ("klipian's style check refused your video zip, only because of these reuse rules (the video itself is fine):\n\n" + "\n".join(f"- {ln}" for ln in fails)
            + "\n\nSend a new zip with the same folder, changing ONLY what these lines name: use sound names (and set kinds, assets, faces) that are NOT in the lists above, "
              "chosen from the lists of src/catalog.ts or from the example of your look, and keep the beats, the narration, the claims and the timing exactly as they are. "
              "Rename every use of a changed sound in sfx.ts, plan.ts and index.tsx.")


def _style_check(slug: str, force: bool = False) -> list[str]:
    """scripts/styleCheck.mjs: a FAIL line stops the import (see style_verdict); FLAG lines come back as warnings."""
    ok, why = motion._node.ready()
    if not ok:
        raise motion.MotionError("missing", why)
    import subprocess
    p = subprocess.run([motion._node.exe(), str(motion.REMOTION / "scripts" / "styleCheck.mjs"), slug], cwd=str(motion.REMOTION),
                       capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=180)
    lines = (p.stdout or "").splitlines()
    # a finished check ends with its summary line; a crash also exits 1 (like a check with FAILs), and taking it for a pass would import the video unchecked
    if not any(ln.startswith("summary:") for ln in lines):
        raise motion.MotionError("style", "styleCheck did not finish: " + ((p.stderr or "no output").strip()[-300:]))
    return style_verdict(lines, force)


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(prog="python -m klipian.motion_import", description=__doc__.split("\n")[0])
    ap.add_argument("zip")
    ap.add_argument("--wav", default=None, help="the voice file (look ricks)")
    ap.add_argument("--replace", action="store_true", help="overwrite remotion/videos/<slug>/ when it exists")
    ap.add_argument("--force", action="store_true", help="accept the reuse rules the style check refuses (B27.15, B42, B48, B60, B61, B70)")
    ap.add_argument("--profile", default=None)
    a = ap.parse_args(argv)
    try:
        r = import_zip(a.zip, a.wav, a.replace, a.profile, a.force)
    except motion.MotionError as e:
        sys.exit(f"motion_import: {e}")
    print(f'imported {r["slug"]} -> motion project {r["id"]} in profile {r["profile"]}' + (" (voice imported)" if r["voice"] else ""))
    for w in r["warnings"]:
        print(w)


if __name__ == "__main__":
    main()
