"""Import a video made outside this repo (e.g. in Claude web): python -m klipian.motion_import <video.zip> [--wav FILE] [--replace] [--profile ID]
The zip holds ONE folder remotion/videos/<slug>/ (index.tsx, story.json, meta.json, ...; any look: iso, 2d, text, ricks). It is checked before anything is
written, copied into remotion/videos/<slug>/ and put on the Motion page like a -create video (motion_register). Build the zip's brief with motion_pack."""
import argparse
import json
import shutil
import sys
import zipfile
from pathlib import PurePosixPath

from . import motion, motion_register

ALLOWED = {".tsx", ".ts", ".json", ".md", ".txt", ".png", ".jpg", ".jpeg", ".webp", ".svg", ".wav", ".mp3"}
REQUIRED = ("index.tsx", "story.json", "meta.json")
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


def check_zip(zip_path: str, replace: bool = False) -> tuple[str, list[str]]:
    """Checks the zip and copies its folder into remotion/videos/<slug>/. Returns (slug, FLAG lines). Nothing is left there when a check fails."""
    with _open(zip_path) as z:
        slug, rel = _members(z)
        try:
            story = json.loads(z.read(rel["story.json"]).decode("utf-8"))
        except ValueError:
            raise motion.MotionError("story", "story.json is not readable JSON.") from None
        verdict = motion.validate_story(story)                          # the same zod schema as everywhere (never rules copied here)
        if not verdict.get("ok"):
            raise motion.MotionError("story", "story.json: " + "; ".join(f"{e['path']}: {e['message']}" for e in verdict["errors"][:5]))
        dest = motion.videos_root() / slug
        if dest.exists() and not replace:
            raise motion.MotionError("exists", f"remotion/videos/{slug} already exists (pass --replace to overwrite it).")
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
            warnings = _style_check(slug)
        except Exception:
            shutil.rmtree(dest, ignore_errors=True)
            if backup.exists():
                shutil.move(str(backup), str(dest))
            raise
    shutil.rmtree(backup, ignore_errors=True)
    return slug, warnings


def import_zip(zip_path: str, wav: str | None = None, replace: bool = False, profile: str | None = None) -> dict:
    """The command line: the zip becomes a NEW Motion project. Returns {slug, id, created, voice, warnings}."""
    slug, warnings = check_zip(zip_path, replace)
    return {"slug": slug, **motion_register.register(slug, wav, profile), "warnings": warnings}


def import_for_project(pid: str, zip_path: str) -> dict:
    """The page: the zip becomes the folder of THIS project (its story is loaded like "Load the story from the folder"). A folder this project already
    took is replaced; a folder of anything else is refused. Returns take_folder's answer plus {slug, warnings}."""
    with _open(zip_path) as z:
        slug = _members(z)[0]
    replace = (motion.load(pid).get("composition") or "") == slug
    slug, warnings = check_zip(zip_path, replace)
    return {**motion.take_folder(pid, slug), "slug": slug, "warnings": warnings}


def _style_check(slug: str) -> list[str]:
    """scripts/styleCheck.mjs: a FAIL line (a broken import, one of the three musts of B16) stops the import; FLAG lines come back as warnings."""
    ok, why = motion._node.ready()
    if not ok:
        raise motion.MotionError("missing", why)
    import subprocess
    p = subprocess.run([motion._node.exe(), str(motion.REMOTION / "scripts" / "styleCheck.mjs"), slug], cwd=str(motion.REMOTION),
                       capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=180)
    lines = (p.stdout or "").splitlines()
    fails = [ln for ln in lines if ln.startswith("FAIL")]
    if fails or (p.returncode not in (0, 1) and not lines):
        raise motion.MotionError("style", "styleCheck: " + " | ".join(fails[:5] or [(p.stderr or "no output").strip()[-300:]]))
    return [ln for ln in lines if ln.startswith("FLAG")]


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(prog="python -m klipian.motion_import", description=__doc__.split("\n")[0])
    ap.add_argument("zip")
    ap.add_argument("--wav", default=None, help="the voice file (look ricks)")
    ap.add_argument("--replace", action="store_true", help="overwrite remotion/videos/<slug>/ when it exists")
    ap.add_argument("--profile", default=None)
    a = ap.parse_args(argv)
    try:
        r = import_zip(a.zip, a.wav, a.replace, a.profile)
    except motion.MotionError as e:
        sys.exit(f"motion_import: {e}")
    print(f'imported {r["slug"]} -> motion project {r["id"]}' + (" (voice imported)" if r["voice"] else ""))
    for w in r["warnings"]:
        print(w)


if __name__ == "__main__":
    main()
