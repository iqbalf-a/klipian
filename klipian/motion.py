"""Motion videos (P28-B): a fun-fact video from a typed topic, with no API key.

The flow is one brief and one answer (docs/roadmap.md, P28):
  topic + length  ->  build_brief()  ->  you copy it into Claude Code  ->  take_folder() the story it made (or paste() the JSON, for Otomatis)
  ->  stills per beat, the fact gate (every claim and its sources checked by a person), a title
  ->  render()  ->  an MP4 and a row in Clips (fileFolder "motion"), ready for the upload of P16.

Where things live: profiles/<id>/motion/<project>/ holds project.json (topic, length, notes, status, the chosen
title), story.json (the last valid answer; earlier versions in history/), facts.json (every claim: checked or
rejected, with the date) and out/ (the stills and the MP4). Work is per active profile, like the rest of klipian.

One source of truth: the catalogue of what a video can contain and the rules a story must obey live in remotion/
(src/catalog.ts, src/schema.ts). Python runs two small Node scripts and copies nothing:
    node remotion/catalog-export.mjs      the catalogue as JSON (it goes into the brief)
    node remotion/validate.mjs story.json {ok} or {ok: false, errors: [{path, message}]}
and renders with node remotion/render.mjs <job.json> (mode "stills" for the sheet, mode "video" for the MP4).
Every call that touches Node goes through `_node`, so the selftest can swap it.
"""

from __future__ import annotations

import contextvars
import datetime
import hashlib
import json
import re
import shutil
import subprocess
import threading
import time
import uuid
import zipfile
from pathlib import Path

from . import hashtags as hashtags_mod, motion_voice as voicelib, paths, profiles, roundtrip, sched, schedule, thumbnail
from .progress import Eta

REMOTION = paths.ROOT / "remotion"
DURATIONS = (30, 40, 45, 60, 100)               # the quick choices; any whole number of seconds from MIN_DURATION to MAX_DURATION is allowed too
MIN_DURATION, MAX_DURATION = 15, 180             # a Short is at most 3 minutes


def valid_duration(d: int) -> bool:
    """The length is a PLAN (about this long): the voice and the render decide the real one, so a custom number is as good as a quick choice."""
    return d in DURATIONS or MIN_DURATION <= d <= MAX_DURATION


def duration_error() -> str:
    return f"The duration must be a whole number of seconds from {MIN_DURATION} to {MAX_DURATION} (it is only a plan: the voice decides the real length)."
DEFAULT_DURATION = 40
RENDER_RATIO = 1.7              # seconds of rendering per second of video on a usual machine, for the first ETA (measured: 1.6)
PREVIEW_RATIO = 0.4             # the half-size draft takes about this share of the final render's time (to be measured on the first real run)
STILL_AT = 0.85                 # the sheet shows each beat 85 % of the way through it, where its things have arrived
HISTORY_KEEP = 20
_ID = re.compile(r"^[a-z0-9][a-z0-9-]{2,62}$")
_LOCK = threading.RLock()


class MotionError(Exception):
    """An error with a code the UI can switch on and a sentence for the person."""

    def __init__(self, code: str, message: str, **extra):
        super().__init__(message)
        self.code, self.message, self.extra = code, message, extra


# --------------------------------------------------------------------------
# the one place that runs Node (replaced in the selftest when a test needs it)
# --------------------------------------------------------------------------

class _Node:
    def exe(self) -> str | None:
        return shutil.which("node")

    def ready(self) -> tuple[bool, str]:
        if not self.exe():
            return False, "Node.js was not found. klipian needs it to make videos (https://nodejs.org)."
        if not (REMOTION / "node_modules" / "remotion").is_dir():
            return False, f'The video project is not installed: run "npm install" in {REMOTION}.'
        return True, ""

    def json(self, script: str, *args: str, timeout: int = 60) -> dict:
        ok, why = self.ready()
        if not ok:
            raise MotionError("missing", why)
        try:
            proc = subprocess.run([self.exe(), str(REMOTION / script), *args], cwd=str(REMOTION), capture_output=True,
                                  text=True, encoding="utf-8", errors="replace", timeout=timeout)
        except subprocess.TimeoutExpired:
            raise MotionError("node", f"{script} terlalu lama.") from None
        try:
            return json.loads(proc.stdout)
        except ValueError:
            tail = (proc.stderr or proc.stdout or "").strip().splitlines()[-1:] or ["no output"]
            raise MotionError("node", f"{script} failed: {tail[0][:300]}") from None

    def popen(self, job_file: Path, log: Path) -> subprocess.Popen:
        """render.mjs with a job file. Its stdout is read line by line (JSON); a line "cancel" on its stdin stops it
        (a SIGTERM does not reach a Node child on Windows). stderr goes to a log file, so nothing blocks on a full pipe."""
        err = open(log, "wb")
        try:
            return subprocess.Popen([self.exe(), str(REMOTION / "render.mjs"), str(job_file)], cwd=str(REMOTION),
                                    stdin=subprocess.PIPE, stdout=subprocess.PIPE, stderr=err, text=True,
                                    encoding="utf-8", errors="replace", bufsize=1)
        finally:
            err.close()


_node = _Node()


VIDEOS_ROOT: Path | None = None      # the folder of the custom videos (the tests point it at a copy; never the person's own folder)


def videos_root() -> Path:
    return VIDEOS_ROOT or (REMOTION / "videos")


def _video_dirs() -> list[Path]:
    root = videos_root()
    return sorted(d for d in root.iterdir() if d.is_dir() and (d / "index.tsx").is_file()) if root.is_dir() else []


def compositions(pid: str | None = None) -> list[dict]:
    """The custom compositions of remotion/videos/<slug>/ that klipian offers (the ones whose meta.json does not hide them), each
    {slug, title, description, duration (the story's seconds, or None), modified (the folder's newest file, epoch seconds), takenBy}.
    takenBy is the topic of another project that took or chose this folder (None when none did); pid is the project asking, left out of it. Read-only."""
    users: dict[str, str] = {}
    root = motion_dir()
    for d in (root.iterdir() if root.is_dir() else []):
        p = _read(d / "project.json", None) if d.is_dir() else None
        if isinstance(p, dict) and p.get("id") == d.name and d.name != pid:
            for slug in {(p.get("folderTake") or {}).get("slug"), p.get("composition")}:
                if slug:
                    users.setdefault(slug, str(p.get("topic") or p["id"]))
    out = []
    for d in _video_dirs():
        meta = _read(d / "meta.json", {})
        meta = meta if isinstance(meta, dict) else {}
        if meta.get("hidden"):
            continue
        story = _read(d / "story.json", {})
        beats = story.get("beats") if isinstance(story, dict) else None
        dur = sum(float(b.get("dur") or 0) for b in beats if isinstance(b, dict)) if isinstance(beats, list) else 0
        mtimes = [f.stat().st_mtime for f in d.iterdir() if f.is_file()] or [d.stat().st_mtime]
        out.append({"slug": d.name, "title": str(meta.get("title") or d.name), "description": str(meta.get("description") or ""),
                    "duration": round(dur, 1) if dur else None, "modified": int(max(mtimes)), "takenBy": users.get(d.name)})
    return out


def kind_of(p: dict) -> str:
    """"custom" (a video made for this story in a Claude Code session) or "template" (klipian's template). The choice is the option "kind"
    ("khusus" or "otomatis"). A project saved before the choice existed: custom when it has a composition, else template."""
    raw = (p.get("options") or {}).get("kind")
    if raw:
        return "custom" if raw == "khusus" else "template"
    return "custom" if p.get("composition") else "template"


def composition_id(p: dict) -> str:
    """The Remotion composition a project renders with: the template (FunFact), or video-<slug> for a custom composition (only when the kind is custom)."""
    slug = p.get("composition") or ""
    return f"video-{slug}" if slug and kind_of(p) == "custom" else "FunFact"


# --------------------------------------------------------------------------
# the next step and the stage chips (PLAN-REMOTION-PAGE A): pure functions of the facts of a video, so the page and the tests agree
# --------------------------------------------------------------------------

FOLDER_SLUG = re.compile(r"[a-z0-9][a-z0-9-]{1,38}")


def folder_story_path(slug: str) -> Path:
    """The story.json of a video folder the person chose, and nothing else of it: a direct child of remotion/videos/, no "..", no symlink out."""
    if not isinstance(slug, str) or not FOLDER_SLUG.fullmatch(slug):
        raise MotionError("folder", "Choose a video folder from the list.")
    root = videos_root()
    folder = root / slug
    if folder.is_symlink() or not folder.is_dir():
        raise MotionError("folder", f"The folder {slug} is not in remotion/videos/.")
    if folder.resolve().parent != root.resolve():
        raise MotionError("folder", "That folder is not a direct child of remotion/videos/.")
    story = folder / "story.json"
    if story.is_symlink() or not story.is_file():
        raise MotionError("folder", f"The folder {slug} has no story.json yet.")
    if story.resolve().parent != folder.resolve():
        raise MotionError("folder", "That story.json is outside the folder.")
    return story


def _file_hash(path: Path) -> str:
    return hashlib.sha1(path.read_bytes()).hexdigest()[:12]


def folder_state(pid: str) -> dict | None:
    """The chosen folder of a Khusus video: its full path and the state (not-chosen, not-loaded, loaded, changed, incomplete).
    None for a template video. Reads the folder's story.json only, and only to compare it with the story taken."""
    p = load(pid)
    if kind_of(p) != "custom":
        return None
    slug = p.get("composition") or ""
    if not slug:
        return {"slug": "", "path": "", "state": "not-chosen"}
    path = str(videos_root() / slug)
    try:
        current = _file_hash(folder_story_path(slug))
    except MotionError:
        return {"slug": slug, "path": path, "state": "incomplete"}
    take = p.get("folderTake") or {}
    if take.get("slug") != slug:
        state = "not-loaded"
    else:
        state = "loaded" if take.get("hash") == current else "changed"
    return {"slug": slug, "path": path, "state": state}


def take_folder(pid: str, slug: str) -> dict:
    """"Load the story from the folder": the story.json of the chosen folder, checked like a pasted answer (the same errors and the same fix message) and
    kept as the project's story when it is valid. A rejected story is not kept. Never writes into the folder."""
    story_file = folder_story_path(slug)
    try:
        story = json.loads(story_file.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        raise MotionError("folder", "The story.json in that folder cannot be read as JSON.") from None
    with _LOCK:
        p = load(pid)
        v = validate_story(story)
        errors = list(v.get("errors", [])) if not v.get("ok") else []
        errors += _check_for(p, story) if isinstance(story, dict) else []
        if errors:
            return {"ok": False, "errors": errors, "fix": build_fix_message(errors, "main", options_of(p))}
        _accept(pid, story)
        p = load(pid)
        p["composition"] = slug
        p["options"] = {**options_of(p), "kind": "khusus"}
        p["folderTake"] = {"slug": slug, "hash": _file_hash(story_file), "at": int(time.time())}
        save(p)
    return {"ok": True, "folder": folder_state(pid), "story": story}


def next_step(f: dict) -> dict:
    """The one thing to do now. `f` holds: story, pending, rejected, title, custom, composition, slug, voice, aligned, render ("none" | "current" |
    "stale"), gate (the reasons a render is blocked), briefed, storyPath, flow ("picture" | "voice"). Returns {"key", "text", "action", "command"?}.
    Picture first (Khusus): the folder Claude Code made gives the story, the voice comes after. Voice first: the story is pasted as text, the voice is made
    and matched, and only then Claude Code builds the folder (to the voice) and its story is loaded."""
    voice_first = bool(f.get("custom")) and f.get("flow") == "voice"
    zip_route = f.get("maker") == "zip"                                 # another AI builds it outside this repo: it hands back a zip

    def folder_step() -> dict | None:
        state = f.get("folder")
        if state in (None, "not-chosen"):
            if f.get("ownVoice") and not zip_route:
                return {"key": "folder", "text": "Give the wav of each person to Claude Code (-create horor wav=...), then choose the folder it made", "action": "brief"}
            if voice_first:
                return {"key": "folder", "text": "Copy the build brief into the other AI, then import the zip it hands back" if zip_route else "Copy the build brief into Claude Code, then choose the folder it made", "action": "brief"}
            if f.get("story"):                                          # the story was pasted by an agent that could not make the folder (the fallback)
                return {"key": "folder", "text": "The video is not made yet: open the brief in a Claude Code session that can run commands, then choose the folder it made", "action": "brief"}
            if zip_route:
                return {"key": "folder", "text": "Copy the brief into the other AI, then import the zip it hands back", "action": "brief"}
            return {"key": "folder", "text": "Copy the brief into Claude Code, then choose the folder it made", "action": "brief"}
        if state in ("not-loaded", "incomplete") or not f.get("story"):
            return {"key": "take", "text": "Load the story from the folder", "action": "take"}
        if state == "changed":
            return {"key": "retake", "text": "Load the story again (the folder changed)", "action": "take"}
        return None

    if f.get("custom") and not voice_first:                             # Khusus, picture first: the story comes from the chosen folder
        step = folder_step()
        if step:
            return step
    if not f.get("story"):
        if not f.get("briefed"):
            return {"key": "brief", "text": "Copy the short command into the AI (its klipian-create skill does the rest)" if zip_route else "Salin brief ke Claude Code", "action": "brief"}
        return {"key": "paste", "text": "Make the voice, attach the wav in the AI's chat, then import the zip it hands back" if zip_route else "Paste the answer from Claude Code", "action": "paste"}
    if f.get("rejected"):
        return {"key": "fix", "text": f"Fix the {f['rejected']} rejected claim(s)", "action": "facts"}
    if f.get("pending"):
        return {"key": "facts", "text": f"Check {f['pending']} more claim(s)", "action": "facts"}
    if not f.get("title"):
        return {"key": "title", "text": "Choose a title", "action": "title"}
    if voice_first and not f.get("voice"):
        return {"key": "voice", "text": "Import the wav you gave the AI" if zip_route else "Make the voice from the script and import it", "action": "voice"}
    if f.get("voice") and not f.get("aligned"):
        return {"key": "align", "text": "Match the narration", "action": "align"}
    if voice_first:                                                     # the voice is matched: now the picture is built to it
        step = folder_step()
        if step:
            return step
    if f.get("gate"):
        return {"key": "blocked", "text": f"Cannot be rendered yet: {f['gate'][0]}", "action": "none"}
    if f.get("render") == "current":
        return {"key": "clips", "text": "Open in Library", "action": "clips"}
    if f.get("render") == "stale":
        return {"key": "render", "text": "Render again (something changed)", "action": "render"}
    return {"key": "render", "text": "Render", "action": "render"}


def stage_chips(f: dict) -> list[dict]:
    """The stage chips in order: Story, Claims, Title, Voice, Pictures, Preview, Render (the page shows a label for each key and state). A state is done, waiting, stale, needed or none."""
    chips = [{"key": "story", "label": "Story", "state": "done" if f.get("story") else "waiting"}]
    if not f.get("story"):
        chips.append({"key": "claims", "label": "Claims", "state": "waiting"})
    elif f.get("rejected") or f.get("pending"):
        chips.append({"key": "claims", "label": "Claims", "state": "needed"})
    else:
        chips.append({"key": "claims", "label": "Claims", "state": "done"})
    chips.append({"key": "title", "label": "Title", "state": "done" if f.get("title") else "waiting"})
    if f.get("folder") == "changed":                              # the folder's story changed: what was built on it is stale
        for chip in chips[:3]:
            chip["state"] = "stale"
    if not f.get("voice"):
        chips.append({"key": "voice", "label": "Voice", "state": "none"})
    elif f.get("aligned"):
        chips.append({"key": "voice", "label": "Voice", "state": "stale" if f.get("voiceStale") else "done"})
    else:
        chips.append({"key": "voice", "label": "Voice", "state": "waiting"})
    chips.append({"key": "pictures", "label": "Pictures", "state": {"ok": "done", "stale": "stale"}.get(f.get("stills"), "waiting")})
    chips.append({"key": "preview", "label": "Preview", "state": {"current": "done", "stale": "stale"}.get(f.get("preview"), "waiting")})
    render_state = {"current": "done", "stale": "stale"}.get(f.get("render"), "waiting")
    if f.get("gate") and f.get("render") in ("current", "stale"):    # the last render cannot stand while a render is blocked (a changed folder, a claim, the voice)
        render_state = "stale"
    chips.append({"key": "render", "label": "Render", "state": render_state})
    return chips


def _render_now(p: dict, story) -> dict | None:
    """The last render with its state: current, or stale with the reasons (the story or the voice changed, the kind or the composition changed).
    A render saved before the kind was recorded is compared on the story only."""
    r = p.get("render")
    if not isinstance(r, dict):
        return None
    if r.get("rowId") and _row_in(r.get("profile"), r["rowId"]) is None:      # deleted from that profile's Clips: it is not rendered any more
        return None
    reasons = []
    if story is not None and r.get("storyHash") != _story_hash(story):
        reasons.append("the story or the voice changed")
    if r.get("kind") is not None and r.get("kind") != kind_of(p):
        reasons.append("the video kind changed")
    if r.get("kind") is not None and r.get("composition") is not None and r.get("composition") != (p.get("composition") or ""):
        reasons.append("the custom video is another one")
    return {**r, "current": not reasons, "reasons": reasons}


def status() -> dict:
    ok, why = _node.ready()
    return {"installed": ok, "message": why, "durations": list(DURATIONS), "defaultDuration": DEFAULT_DURATION, "compositions": compositions() if ok else []}


# --------------------------------------------------------------------------
# projects
# --------------------------------------------------------------------------

def motion_dir() -> Path:
    return Path(paths.profile_dir()) / "motion"


def project_dir(pid: str) -> Path:
    if not _ID.match(str(pid or "")):
        raise MotionError("not_found", "That video does not exist.")
    return motion_dir() / pid


def _read(path: Path, default):
    try:
        return json.loads(path.read_text(encoding="utf-8"))
    except (OSError, ValueError):
        return default


def _write(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    paths.replace_file(tmp, path)


def _slug(text: str) -> str:
    s = re.sub(r"[^a-z0-9]+", "-", str(text).lower().encode("ascii", "ignore").decode()).strip("-")
    return s[:40].strip("-") or "video"


def load(pid: str) -> dict:
    p = _read(project_dir(pid) / "project.json", None)
    if not isinstance(p, dict):
        raise MotionError("not_found", "That video does not exist.")
    return p


def save(p: dict) -> dict:
    p["updated"] = int(time.time())
    _write(project_dir(p["id"]) / "project.json", p)
    return p


def story_of(pid: str) -> dict | None:
    s = _read(project_dir(pid) / "story.json", None)
    return s if isinstance(s, dict) else None


def facts_of(pid: str) -> list[dict]:
    f = _read(project_dir(pid) / "facts.json", {})
    return f.get("claims", []) if isinstance(f, dict) else []


def create(topic: str, duration=DEFAULT_DURATION, notes: str = "", options: dict | None = None) -> dict:
    topic = " ".join(str(topic or "").split())
    if len(topic) < 3:
        raise MotionError("topic", "Write the topic first, for example: fakta seru tentang colokan listrik panas.")
    if len(topic) > 200:
        raise MotionError("topic", "Topiknya terlalu panjang: paling banyak 200 karakter.")
    try:
        duration = int(duration)
    except (TypeError, ValueError):
        duration = 0
    if not valid_duration(duration):
        raise MotionError("duration", duration_error())
    opts = normalize_options({**(options or {}), "music": suggest_music(topic) if (options or {}).get("music") in (None, "auto") else options["music"]})
    pid = f"{_slug(topic)}-{uuid.uuid4().hex[:4]}"
    now = int(time.time())
    p = {"id": pid, "topic": topic, "duration": duration, "notes": str(notes or "").strip()[:2000], "status": "draft",
         "title": "", "created": now, "updated": now, "needs": [], "render": None, "composition": "", "options": opts}
    with _LOCK:
        project_dir(pid).mkdir(parents=True, exist_ok=True)
        save(p)
    return p


def set_options(pid: str, raw: dict) -> dict:
    """The options of a video (loop, the sting, the voice target, the music, the kind): the ones given change, the rest stay. The warnings say what
    the channel asks for; the brief and the fix message carry the options from now on."""
    with _LOCK:
        p = load(pid)
        p["options"] = normalize_options({**options_of(p), **(raw if isinstance(raw, dict) else {})})
        save(p)
    return {"options": p["options"], "warnings": option_warnings(p["options"], p.get("look"))}


def update_project(pid: str, fields: dict) -> dict:
    """Edit the topic, length and notes (only before there is a story: the length is the story's total)."""
    with _LOCK:
        p = load(pid)
        if "topic" in fields:
            t = " ".join(str(fields["topic"] or "").split())
            if len(t) < 3:
                raise MotionError("topic", "Write the topic first.")
            p["topic"] = t[:200]
        if "notes" in fields:
            p["notes"] = str(fields["notes"] or "").strip()[:2000]
        if "composition" in fields:
            slug = str(fields["composition"] or "")
            if slug and slug not in {d.name for d in _video_dirs()}:
                raise MotionError("composition", f'There is no video folder "{slug}" in remotion/videos/.')
            p["composition"] = slug
            if slug:                                              # choosing a video folder means the custom kind
                p["options"] = {**options_of(p), "kind": "khusus"}
        if "duration" in fields:
            try:
                d = int(fields["duration"])
            except (TypeError, ValueError):
                d = 0
            if not valid_duration(d):
                raise MotionError("duration", duration_error())
            if story_of(pid) is not None and d != p["duration"]:
                raise MotionError("duration", "The duration cannot change once there is a story: make a new video.")
            p["duration"] = d
        return save(p)


def delete_project(pid: str) -> None:
    d = project_dir(pid)
    if is_busy(pid):
        raise MotionError("busy", "This video is being rendered: cancel it first.")
    if d.is_dir():
        shutil.rmtree(d, ignore_errors=True)


def _gather(pid: str, p: dict, deep: bool = True) -> dict:
    """Everything the status rules read, gathered once from disk: the next step, the stage chips, the render block and the chip of the list all come
    from this, so they cannot disagree. `deep` also reads the storyboard pictures and the preview (the list does not need them)."""
    story = story_of(pid)
    facts = facts_of(pid) if story else []
    voice = voice_info(pid)
    folder = folder_state(pid)
    stills = _stills_state(pid, story) if deep else {}
    preview = _preview_state(pid, story) if deep else None
    render_now = _render_now(p, render_story(pid) if story is not None else None)
    problems = render_problems(pid)
    own_voice = (story or {}).get("look") == "horor"                    # its voices are in the video's folder, one wav a person (B201): nothing to import or match
    f = {"story": story is not None, "pending": sum(1 for x in facts if x.get("status") not in ("checked", "rejected")),
         "rejected": sum(1 for x in facts if x.get("status") == "rejected"), "title": bool(p.get("title")), "custom": kind_of(p) == "custom",
         "folder": folder["state"] if folder else None, "composition": bool(p.get("composition")), "slug": _slug(p.get("topic", ""))[:39],
         "flow": options_of(p)["flow"], "maker": options_of(p)["maker"], "voice": own_voice or bool(voice and voice.get("name")), "aligned": own_voice or bool(voice and voice.get("aligned")), "voiceStale": bool(voice and voice.get("stale")),
         "render": "none" if not render_now else "current" if render_now["current"] else "stale", "gate": problems,
         "ownVoice": own_voice, "briefed": bool(p.get("briefAt")), "storyPath": str(project_dir(pid) / "story.json"),
         "stills": "none" if not stills.get("files") else "stale" if stills.get("stale") else "ok",
         "preview": "none" if not preview else "stale" if preview.get("stale") else "current"}
    return {"story": story, "facts": facts, "voice": voice, "folder": folder, "stills": stills, "preview": preview, "render_now": render_now, "problems": problems, "f": f,
            "status": project_status(f, render_now, voice, story, p)}


# the chip of the list for each next step, and for the render when nothing else is waiting
CHIP_BY_NEXT = {"folder": ("New", "new"), "brief": ("New", "new"), "paste": ("Waiting for the answer", "waiting"), "take": ("Load the story", "needed"),
                "retake": ("Load the story again", "stale"), "fix": ("Fact rejected", "needed"), "facts": ("Facts to check", "waiting"),
                "title": ("Choose a title", "waiting"), "voice": ("Add the voice", "waiting"), "align": ("Match the voice", "waiting"), "blocked": ("Not ready", "waiting")}


def render_block(f: dict, render_now: dict | None) -> dict:
    """The render of the page, from the same facts as the next step: {"state": missing | waiting | ready | done | stale, "can": may render now, "text", "reasons"}.
    A changed folder, an unmatched voice and the claims and title all block it (`f["gate"]`), so a render is never offered while the next step says otherwise."""
    if not f.get("story"):
        return {"state": "missing", "can": False, "text": "No story yet.", "reasons": f.get("gate") or []}
    if f.get("gate"):
        return {"state": "waiting", "can": False, "text": "Cannot be rendered yet.", "reasons": list(f["gate"])}
    if f.get("render") == "current":
        return {"state": "done", "can": True, "text": "Rendered. The result still matches the story and the voice.", "reasons": []}
    if f.get("render") == "stale":
        return {"state": "stale", "can": True, "text": "The old render is stale: " + ", ".join((render_now or {}).get("reasons") or []) + ".", "reasons": (render_now or {}).get("reasons") or []}
    return {"state": "ready", "can": True, "text": "Ready to render: every claim is checked and a title is chosen.", "reasons": []}


def list_chip(f: dict, nxt: dict, render: dict) -> dict:
    key = nxt.get("key")
    if key == "folder" and f.get("briefed"):
        return {"key": key, "label": "Waiting for the folder", "state": "waiting"}
    if key in CHIP_BY_NEXT:
        label, state = CHIP_BY_NEXT[key]
        return {"key": key, "label": label, "state": state}
    return {"key": render["state"], "label": {"done": "Rendered", "stale": "Render stale", "ready": "Ready to render"}.get(render["state"], "Ready to render"), "state": render["state"]}


def project_status(f: dict, render_now: dict | None, voice: dict | None, story: dict | None, p: dict) -> dict:
    """The one status of a video: the next step, the stage chips, the render block, the chip of the list and the length to show (the voiced length when
    there is a voice that was matched, else the planned one). A pure function of the facts `f`, so the tests can name every state."""
    nxt = next_step(f)
    render = render_block(f, render_now)
    voiced = voice["total"] if voice and voice.get("aligned") else None
    planned = story["duration"] if story else p["duration"]
    return {"next": nxt, "stages": stage_chips(f), "render": render, "chip": list_chip(f, nxt, render),
            "length": {"planned": planned, "voiced": voiced, "seconds": voiced if voiced is not None else planned}}


def summary(p: dict) -> dict:
    g = _gather(p["id"], p, deep=False)
    facts = g["facts"]
    length = g["status"]["length"]
    return {"id": p["id"], "topic": p["topic"], "duration": p["duration"], "seconds": length["seconds"], "voiced": length["voiced"] is not None,
            "status": p.get("status", "draft"), "title": p.get("title", ""), "chip": g["status"]["chip"], "composition": p.get("composition", ""),
            "updated": p.get("updated"), "created": p.get("created"), "hasStory": g["story"] is not None,
            "claims": len(facts), "unchecked": sum(1 for f in facts if f.get("status") != "checked"),
            "rowId": (p.get("render") or {}).get("rowId"), "music": options_of(p).get("music"), "renderProfile": (p.get("render") or {}).get("profile"),
            "look": (g["story"] or {}).get("look") or (p.get("options") or {}).get("look") or "auto"}   # the story's look wins; the saved option as stored, so an old "auto" stays "Not chosen"


def list_projects() -> list[dict]:
    out = []
    root = motion_dir()
    if root.is_dir():
        for d in root.iterdir():
            p = _read(d / "project.json", None) if d.is_dir() else None
            if isinstance(p, dict) and p.get("id") == d.name:
                out.append(summary(p))
    return sorted(out, key=lambda x: x.get("updated") or 0, reverse=True)


def list_all_projects() -> list[dict]:
    """Every profile's projects (B138: a video belongs to no channel), each with the profile it is kept in; the current one first when ids tie."""
    from . import profiles
    here = paths.current_profile()
    names = {} if here == paths.GUEST else {m["id"]: m.get("name") or m["id"] for m in profiles.list_profiles()}   # the Guest keeps to its own videos
    names.setdefault(here, (profiles.read_meta(here) or {}).get("name") or here)
    out = []
    for pid, name in names.items():
        token = paths.set_profile(pid)
        try:
            out += [{**p, "profile": pid, "profileName": name} for p in list_projects()]
        finally:
            paths._profile.reset(token)
    return sorted(out, key=lambda x: x.get("updated") or 0, reverse=True)


def detail(pid: str) -> dict:
    """Everything the page needs about one video; the status (next step, chips, render block, list chip, length) comes from `_gather`, the one place."""
    p = load(pid)
    g = _gather(pid, p)
    story, facts, voice, st = g["story"], g["facts"], g["voice"], g["status"]
    return {**summary(p), "displayTitle": p.get("title") or p["topic"], "options": options_of(p), "optionWarnings": option_warnings(options_of(p), p.get("look")), "notes": p.get("notes", ""),
            "needs": p.get("needs", []), "warnings": (validate_story(story).get("warnings", []) if story else []), "storyPath": str(project_dir(pid) / "story.json"),
            "compositions": compositions(pid), "compositionId": composition_id(p), "story": story, "facts": facts, "kind": kind_of(p), "folder": g["folder"], "gate": g["problems"], "stills": g["stills"],
            "render": g["render_now"], "job": job_state(pid), "voice": voice, "preview": g["preview"], "next": st["next"], "stages": st["stages"], "renderBlock": st["render"],
            "length": st["length"], "briefAt": p.get("briefAt"),
            "versions": len(list((project_dir(pid) / "history").glob("story-*.json"))) if (project_dir(pid) / "history").is_dir() else 0}


def note_brief(pid: str) -> None:
    """The brief was copied for the local Claude Code: the next step moves on to pasting the answer."""
    with _LOCK:
        p = load(pid)
        p["briefAt"] = int(time.time())
        save(p)


# --------------------------------------------------------------------------
# the story: validate, save with history, edit
# --------------------------------------------------------------------------

def validate_story(story) -> dict:
    """{"ok": True, ...} or {"ok": False, "errors": [{"path", "message"}]}, by the zod schema in remotion/ (never by rules copied here)."""
    tmp = motion_dir() / ".tmp"
    tmp.mkdir(parents=True, exist_ok=True)
    f = tmp / f"validate-{uuid.uuid4().hex[:8]}.json"
    try:
        f.write_text(json.dumps(story, ensure_ascii=False), encoding="utf-8")
        return _node.json("validate.mjs", str(f))
    finally:
        f.unlink(missing_ok=True)


def _check_for(p: dict, story: dict) -> list[dict]:
    """The checks that belong to THIS video and not to the schema: it must be as long as asked, and its title must fit."""
    errors = []
    # the length is only an estimate (ian 2026-12-02): a story that lasts what its beats or its voice last is accepted, never refused for its length
    return errors


def _save_story(pid: str, story: dict) -> None:
    d = project_dir(pid)
    cur = d / "story.json"
    if cur.is_file():
        hist = d / "history"
        hist.mkdir(exist_ok=True)
        n = len(list(hist.glob("story-*.json"))) + 1
        shutil.copyfile(cur, hist / f"story-{n:03d}.json")
        for old in sorted(hist.glob("story-*.json"))[:-HISTORY_KEEP]:
            old.unlink(missing_ok=True)
    _write(cur, story)


def _reconcile_facts(pid: str, story: dict) -> list[dict]:
    """The fact list of a story: a claim whose text is the same as before keeps its check (and the date), a new or changed one is pending."""
    before = {f.get("text"): f for f in facts_of(pid)}
    out = []
    for c in story.get("claims", []):
        old = before.get(c["text"])
        out.append({"text": c["text"], "beats": c["beats"], "sources": c["sources"],
                    "status": old.get("status", "pending") if old else "pending", "date": old.get("date", "") if old else "",
                    "note": old.get("note", "") if old else ""})
    _write(project_dir(pid) / "facts.json", {"claims": out})
    return out


def _accept(pid: str, story: dict) -> dict:
    p = load(pid)
    _save_story(pid, story)
    _reconcile_facts(pid, story)
    p["needs"] = [str(n) for n in story.get("needs", [])]
    if p.get("title") and p["title"] not in story.get("titles", []):
        p["title"] = ""                                     # a title that is not among the new ones must be chosen again
    p["status"] = "story"
    save(p)
    return p


def paste(pid: str, text: str, kind: str = "main", beats=None) -> dict:
    """The AI's answer: repaired when it is a common slip, validated, then saved ({ok, story, notes}) or answered with a
    message to paste back ({ok: false, errors, fix}). kind "revise": the answer holds only the replaced beats (and the claims)."""
    with _LOCK:
        p = load(pid)
        notes: list[str] = []
        try:
            data = roundtrip.extract_json(str(text or ""), notes)
        except ValueError as exc:
            errors = [{"path": "", "message": str(exc)}]
            return {"ok": False, "errors": errors, "fix": build_fix_message(errors, kind, options_of(p))}
        story = data
        if kind == "revise":
            story = _merge_revision(pid, data)
            if isinstance(story, list):                         # errors
                return {"ok": False, "errors": story, "fix": build_fix_message(story, kind, options_of(p))}
        v = validate_story(story)
        errors = list(v.get("errors", [])) if not v.get("ok") else []
        errors += _check_for(p, story) if isinstance(story, dict) else []
        if errors:
            return {"ok": False, "errors": errors, "fix": build_fix_message(errors, kind, options_of(p))}
        _accept(pid, story)
        return {"ok": True, "notes": notes, "story": story, "needs": story.get("needs", [])}


def _merge_revision(pid: str, data: dict):
    """The current story with the beats of `data["beats"]` swapped in (by id) and, when given, its claims, title choices and post."""
    story = story_of(pid)
    if story is None:
        return [{"path": "", "message": "there is no story to revise yet: paste the first answer first"}]
    if not isinstance(data.get("beats"), list) or not data["beats"]:
        return [{"path": "beats", "message": 'the answer must be a JSON object with "beats" (the replaced beats) and "claims"'}]
    ids = [b.get("id") for b in story["beats"]]
    merged = json.loads(json.dumps(story))
    errors = []
    for i, nb in enumerate(data["beats"]):
        bid = nb.get("id") if isinstance(nb, dict) else None
        if bid not in ids:
            errors.append({"path": f"beats.{i}.id", "message": f'"{bid}" is not a beat of this video (beats: {", ".join(ids)})'})
            continue
        merged["beats"][ids.index(bid)] = nb
    if errors:
        return errors
    for key in ("claims", "titles", "post", "question", "needs"):
        if key in data:
            merged[key] = data[key]
    return merged


def _edit(story: dict, edits: dict) -> dict:
    """The story with the edits applied: {"beats": {id: {"narration", "text", "items": {index: {"text", "lines"}}}}, "question", "post"}."""
    s = json.loads(json.dumps(story))
    for bid, e in (edits.get("beats") or {}).items():
        beat = next((b for b in s["beats"] if b["id"] == bid), None)
        if beat is None:
            raise MotionError("beat", f'There is no beat "{bid}".')
        for key in ("narration", "text"):
            if key in e:
                beat[key] = str(e[key])
        for idx, fields in (e.get("items") or {}).items():
            try:
                item = beat["scene"]["items"][int(idx)]
            except (ValueError, IndexError):
                raise MotionError("item", f"The beat {bid} has no item number {idx}.") from None
            for key in ("text", "lines"):
                if key in fields:
                    if key == "text" and "text" not in item:
                        raise MotionError("item", f"The item {item.get('type')} has no text.")
                    item[key] = fields[key]
    if isinstance(edits.get("question"), str):
        s["question"] = edits["question"]
    if isinstance(edits.get("post"), dict):
        s["post"] = {**s["post"], **{k: v for k, v in edits["post"].items() if k in ("description", "hashtags")}}
    return s


def update(pid: str, edits: dict) -> dict:
    """Edit narration and screen text from the page, then validate again: saved only when it is still a valid story."""
    with _LOCK:
        p = load(pid)
        story = story_of(pid)
        if story is None:
            raise MotionError("no_story", "No story yet.")
        new = _edit(story, edits if isinstance(edits, dict) else {})
        v = validate_story(new)
        errors = list(v.get("errors", [])) if not v.get("ok") else []
        errors += _check_for(p, new)
        if errors:
            return {"ok": False, "errors": errors, "fix": build_fix_message(errors, "main", options_of(load(pid)))}
        if new == story:
            return {"ok": True, "story": story, "changed": False}
        _accept(pid, new)
        return {"ok": True, "story": new, "changed": True}


# --------------------------------------------------------------------------
# the voice: a narration file per video (recorded, or made by a local TTS command), aligned to the words, and a story that follows it
# --------------------------------------------------------------------------

AUDIO_EXTS = {".wav", ".mp3", ".m4a", ".aac", ".ogg", ".opus", ".flac", ".mp4", ".webm", ".mkv"}
MAX_VOICE_BYTES = 300 * 1024 * 1024


class _Whisper:
    """The one place that runs the recogniser (faster-whisper, local); the selftest replaces it with a fake. Returns [{text, start, end}] in order."""

    def words(self, audio: Path) -> list[dict]:
        from . import transcribe
        t = transcribe.transcribe(audio, language="id", verbose=False)
        return [{"text": w.text, "start": w.start, "end": w.end} for w in t.words]


_whisper = _Whisper()


def voice_dir(pid: str) -> Path:
    return project_dir(pid) / "voice"


def voice_file(pid: str) -> Path | None:
    f = voice_dir(pid) / "narration.wav"
    return f if f.is_file() else None


def _voice_meta(pid: str) -> dict | None:
    v = _read(voice_dir(pid) / "voice.json", None)
    return v if isinstance(v, dict) else None


def _no_own_voice(pid: str) -> None:
    if (story_of(pid) or {}).get("look") == "horor":
        raise MotionError("voice", "A horror video has its voices in its own folder, one wav for each person: nothing is imported here. Give the wavs to Claude Code with -create horor wav=...")


def import_voice(pid: str, *, source: Path | None = None, data: bytes | None = None, name: str = "") -> dict:
    """Takes the narration: a file on this computer (`source`) or uploaded bytes (`data`), keeps the original, and makes narration.wav (48 kHz mono)
    next to it, which is what is rendered. A new voice clears the old alignment."""
    from .ffmpeg_tools import _require, probe, run
    _no_own_voice(pid)
    p = load(pid)
    name = Path(name or (source.name if source else "narration.wav")).name
    ext = Path(name).suffix.lower()
    if ext not in AUDIO_EXTS:
        raise MotionError("voice", f"The narration must be an audio file ({', '.join(sorted(AUDIO_EXTS))}), not {ext or 'a file with no extension'}.")
    if source is not None:
        if not source.is_file():
            raise MotionError("voice", "That file was not found.")
        if source.stat().st_size > MAX_VOICE_BYTES:
            raise MotionError("voice", "That file is too large for a narration.")
    elif not data:
        raise MotionError("voice", "No file was sent.")
    with _LOCK:
        d = voice_dir(pid)
        shutil.rmtree(d, ignore_errors=True)
        d.mkdir(parents=True, exist_ok=True)
        original = d / f"original{ext}"
        if source is not None:
            shutil.copyfile(source, original)
        else:
            original.write_bytes(data)
        out = d / "narration.wav"
        try:
            run([_require("ffmpeg"), "-y", "-v", "error", "-i", str(original), "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], desc="converting the narration", timeout=600)
            seconds = probe(out).duration
        except Exception as exc:                                  # noqa: BLE001
            shutil.rmtree(d, ignore_errors=True)
            raise MotionError("voice", f"That audio cannot be read ({str(exc).strip().splitlines()[-1][:160] if str(exc).strip() else type(exc).__name__}).") from None
        if seconds < 1.0 or seconds > 180:
            shutil.rmtree(d, ignore_errors=True)
            raise MotionError("voice", f"The narration lasts {seconds:.1f} seconds: it must be between 1 and 180 seconds.")
        (project_dir(pid) / "story.voiced.json").unlink(missing_ok=True)
        p["voice"] = {"name": name, "duration": round(seconds, 2), "at": int(time.time()), "aligned": False}
        save(p)
    return p["voice"]


# several narration files (PLAN-ALUR-V2 phase 1): each part is kept as an original (voice/originals/NNN__name) and as a processed part
# (voice/parts/part-NNN.wav); narration.wav is the join of the parts with a silence between them. Replacing one part rebuilds the join from the
# originals and clears the alignment.
PART_LOUD_SPREAD_DB = 6.0     # parts further apart than this in loudness are evened out to the middle part's level (the page says so)
PART_GAIN_MAX_DB = 12.0       # no part is moved by more than this


def _mean_db(ff: str, wav: Path) -> float | None:
    proc = subprocess.run([ff, "-hide_banner", "-nostats", "-i", str(wav), "-af", "volumedetect", "-f", "null", "-"],
                          capture_output=True, text=True, encoding="utf-8", errors="replace", timeout=300)
    m = re.search(r"mean_volume:\s*(-?[\d.]+)\s*dB", proc.stderr or "")
    return float(m.group(1)) if m else None


def _concat_line(path: Path) -> str:
    text = str(path).replace("\\", "/").replace("'", "'\\''")
    return f"file '{text}'\n"


def _build_voice(pid: str, originals: list[tuple[int, str, Path]], gap: float, notes: list[str]) -> dict:
    """The originals in order -> processed parts (48 kHz mono, evened out in loudness when they differ) -> narration.wav, joined with `gap` seconds
    of silence. Returns {"parts", "duration", "gap"}. Must be called with _LOCK held."""
    from .ffmpeg_tools import _require, probe, run
    ff = _require("ffmpeg")
    parts_dir = voice_dir(pid) / "parts"
    shutil.rmtree(parts_dir, ignore_errors=True)
    parts_dir.mkdir(parents=True, exist_ok=True)
    raw = []
    for no, name, src in originals:
        out = parts_dir / f"part-{no:03d}.raw.wav"
        run([ff, "-y", "-v", "error", "-i", str(src), "-vn", "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], desc=f"converting part {no}", timeout=600)
        raw.append((no, name, out))
    levels = {no: _mean_db(ff, f) for no, _name, f in raw}
    known = [v for v in levels.values() if v is not None]
    gains = {no: 0.0 for no, _name, _f in raw}
    if len(known) > 1 and max(known) - min(known) > PART_LOUD_SPREAD_DB:
        target = sorted(known)[len(known) // 2]
        for no, v in levels.items():
            if v is not None:
                gains[no] = max(-PART_GAIN_MAX_DB, min(PART_GAIN_MAX_DB, target - v))
        notes.append(f"the parts differed in loudness by {max(known) - min(known):.0f} dB: evened out to the middle part's level (at most {PART_GAIN_MAX_DB:.0f} dB each)")
    parts = []
    for no, name, f in raw:
        out = parts_dir / f"part-{no:03d}.wav"
        if gains[no]:
            run([ff, "-y", "-v", "error", "-i", str(f), "-af", f"volume={gains[no]:.2f}dB", "-c:a", "pcm_s16le", str(out)], desc=f"evening out part {no}", timeout=600)
        else:
            shutil.copyfile(f, out)
        seconds = probe(out).duration
        if seconds < voicelib.PART_MIN or seconds > voicelib.PART_MAX:
            raise MotionError("voice", f"{name} lasts {seconds:.1f} seconds: one part must be {voicelib.PART_MIN} to {voicelib.PART_MAX:.0f} seconds.")
        parts.append({"no": no, "name": name, "file": out, "duration": round(seconds, 2)})
    entries: list[Path] = []
    rows: list[dict] = []
    silence = parts_dir / "silence.wav"
    joined = gap > 0 and len(parts) > 1
    if joined:
        run([ff, "-y", "-v", "error", "-f", "lavfi", "-i", "anullsrc=r=48000:cl=mono", "-t", f"{gap:.3f}", "-c:a", "pcm_s16le", str(silence)], desc="the silence between parts", timeout=120)
    offset = 0.0
    for i, part in enumerate(parts):
        entries.append(part["file"])
        rows.append({"no": part["no"], "name": part["name"], "duration": part["duration"], "offset": round(offset, 2)})
        offset += part["duration"]
        if joined and i < len(parts) - 1:
            entries.append(silence)
            offset += gap
    join = parts_dir / "join.txt"
    join.write_text("".join(_concat_line(e) for e in entries), encoding="utf-8")
    out = voice_dir(pid) / "narration.wav"
    run([ff, "-y", "-v", "error", "-f", "concat", "-safe", "0", "-i", str(join), "-ac", "1", "-ar", "48000", "-c:a", "pcm_s16le", str(out)], desc="joining the parts", timeout=900)
    total = probe(out).duration
    if total < 1.0 or total > 180:
        raise MotionError("voice", f"The narration lasts {total:.1f} seconds: it must be between 1 and 180 seconds.")
    return {"parts": rows, "duration": round(total, 2), "gap": gap}


def _check_audio(source: Path) -> None:
    if source.suffix.lower() not in AUDIO_EXTS:
        raise MotionError("voice", f"The narration must be an audio file ({', '.join(sorted(AUDIO_EXTS))}), not {source.suffix.lower() or 'a file with no extension'}.")
    if not source.is_file():
        raise MotionError("voice", f"{source.name} was not found.")
    if source.stat().st_size > MAX_VOICE_BYTES:
        raise MotionError("voice", f"{source.name} is too large for a narration.")


def import_voice_parts(pid: str, sources: list[Path], gap: float = voicelib.GAP) -> dict:
    """Several narration files of one video: their order is the number at the end of each name (natural), checked by voicelib.series. One file is
    the same as import_voice. The warnings (a missing number, another prefix, the loudness) are kept in the voice's notes."""
    if not sources:
        raise MotionError("voice", "Choose the narration file first.")
    _no_own_voice(pid)
    if len(sources) == 1:
        return import_voice(pid, source=sources[0])
    for s in sources:
        _check_audio(s)
    sv = voicelib.series([s.name for s in sources])
    if not sv["ok"]:
        raise MotionError("voice", " ".join(sv["errors"]))
    gap = min(1.0, max(0.0, float(gap)))
    notes = list(sv["warnings"])
    with _LOCK:
        p = load(pid)
        d = voice_dir(pid)
        shutil.rmtree(d, ignore_errors=True)
        (d / "originals").mkdir(parents=True, exist_ok=True)
        originals = []
        for no, idx in enumerate(sv["order"], 1):
            src = sources[idx]
            dst = d / "originals" / f"{no:03d}__{src.name}"
            shutil.copyfile(src, dst)
            originals.append((no, src.name, dst))
        try:
            built = _build_voice(pid, originals, gap, notes)
        except MotionError:
            shutil.rmtree(d, ignore_errors=True)
            raise
        except Exception as exc:                                  # noqa: BLE001
            shutil.rmtree(d, ignore_errors=True)
            raise MotionError("voice", f"The narration parts cannot be joined ({type(exc).__name__}).") from None
        (project_dir(pid) / "story.voiced.json").unlink(missing_ok=True)
        p["voice"] = {"name": f"{len(sources)} files", "duration": built["duration"], "at": int(time.time()), "aligned": False,
                      "parts": built["parts"], "gap": built["gap"], "notes": notes}
        save(p)
    return p["voice"]


def replace_voice_part(pid: str, no: int, source: Path) -> dict:
    """Replaces one part (its number in the series) with another file: the others are kept, the join is made again, the alignment is cleared."""
    _check_audio(source)
    with _LOCK:
        p = load(pid)
        v = p.get("voice") or {}
        parts = v.get("parts") or []
        if not parts:
            raise MotionError("voice", "This narration is one file: import its parts (several files) to replace one of them.")
        if not 1 <= no <= len(parts):
            raise MotionError("voice", f"There is no part {no}: the narration has {len(parts)} parts.")
        d = voice_dir(pid)
        for old in (d / "originals").glob(f"{no:03d}__*"):
            old.unlink()
        dst = d / "originals" / f"{no:03d}__{source.name}"
        shutil.copyfile(source, dst)
        originals = []
        for k, part in enumerate(parts, 1):
            if k == no:
                originals.append((k, source.name, dst))
            else:
                originals.append((k, part["name"], d / "originals" / f"{k:03d}__{part['name']}"))
        notes = [n for n in v.get("notes", []) if not n.startswith("the parts differed")]
        built = _build_voice(pid, originals, float(v.get("gap", voicelib.GAP)), notes)
        (d / "voice.json").unlink(missing_ok=True)
        (project_dir(pid) / "story.voiced.json").unlink(missing_ok=True)
        p["voice"] = {**v, "duration": built["duration"], "parts": built["parts"], "aligned": False, "notes": notes, "lengthChoice": None}
        save(p)
    return p["voice"]


def choose_length(pid: str, choice: str) -> dict:
    """The choices when the aligned length is off by more than the policy (15 %): "continue" renders the video at the narration's length; "edit"
    is the narration text (the page sends the person there, nothing is stored); "fit" cuts the recording at the subtitle lines and lays the pieces into
    the planned beats (a new audio file and story; the recording and the aligned story stay); "continue" after "fit" goes back to the recording."""
    if choice not in ("continue", "edit", "fit"):
        raise MotionError("voice", "The choice is continue, edit or fit.")
    with _LOCK:
        p = load(pid)
        if not p.get("voice"):
            raise MotionError("voice", "No narration yet.")
        if choice == "fit":
            _build_fit(pid)
        p["voice"]["lengthChoice"] = choice if choice != "edit" else None
        save(p)
    return p["voice"]


def _build_fit(pid: str) -> None:
    """voice/narration.fit.wav, story.fitted.json and the fit part of voice.json, from the alignment (words with times) of the current story."""
    story, audio, meta = story_of(pid), voice_file(pid), _voice_meta(pid) or {}
    if story is None or audio is None or meta.get("storyHash") != _story_hash(story) or not (project_dir(pid) / "story.voiced.json").is_file():
        raise MotionError("voice", "Match the narration with the script first.")
    if meta.get("method") != "whisper":
        raise MotionError("voice", "The word times are only an estimate: cutting the audio needs the real ones (match again with the speech recogniser).")
    res = voicelib.fit(story, meta["alignment"], float(load(pid)["voice"]["duration"]))
    out = voice_dir(pid) / "narration.fit.wav"
    from .ffmpeg_tools import _require, run
    run(voicelib.fit_command(_require("ffmpeg"), audio, out, res, story), desc="cutting the narration", timeout=300)
    table = voicelib.match_table(story["beats"], res["timed"], float(story["duration"]))
    _write(project_dir(pid) / "story.fitted.json", res["timed"])
    (voice_dir(pid) / "captions.fit.srt").write_text(voicelib.srt(res["timed"]), encoding="utf-8")
    (voice_dir(pid) / "captions.fit.vtt").write_text(voicelib.vtt(res["timed"]), encoding="utf-8")
    _write(voice_dir(pid) / "voice.json", {**meta, "fit": {"table": table, "longestPause": res["longestPause"], "pauses": len(res["pauses"]), "notes": res["notes"], "pieces": len(res["pieces"])}})


def _fit_active(pid: str) -> bool:
    """The fitted audio and story are the ones in use: chosen, built for this story and still there."""
    v = load(pid).get("voice") or {}
    meta = _voice_meta(pid) or {}
    story = story_of(pid)
    return bool(v.get("lengthChoice") == "fit" and story is not None and meta.get("storyHash") == _story_hash(story) and meta.get("fit")
                and (project_dir(pid) / "story.fitted.json").is_file() and (voice_dir(pid) / "narration.fit.wav").is_file())


def render_voice(pid: str) -> Path | None:
    """The audio that goes under the video: the fitted one when "fit" is chosen, else the recording."""
    return voice_dir(pid) / "narration.fit.wav" if _fit_active(pid) else voice_file(pid)


def narration_for(pid: str, target: str) -> dict:
    """The narration text for a voice app, from the current story (the words the person will have voiced) and the video's options."""
    story = story_of(pid)
    if story is None:
        raise MotionError("no_story", "No story yet: load the story first.")
    return narration_export(story, target, options_of(load(pid)))


def subtitles_file(pid: str, fmt: str) -> Path | None:
    if fmt not in ("srt", "vtt"):
        return None
    f = voice_dir(pid) / (f"captions.fit.{fmt}" if _fit_active(pid) else f"captions.{fmt}")
    return f if f.is_file() else None


def preview_file(pid: str) -> Path | None:
    f = project_dir(pid) / "out" / "preview.mp4"
    return f if f.is_file() else None


def preview_video(pid: str) -> dict:
    """The whole video at half size (540 by 960), with the narration, the sound effects and the bed, as a draft. The final render is unchanged."""
    if story_of(pid) is None:
        raise MotionError("no_story", "No story yet: load the story first.")
    return _start(pid, "preview-video", _run_preview_video)


def clear_voice(pid: str) -> None:
    with _LOCK:
        p = load(pid)
        shutil.rmtree(voice_dir(pid), ignore_errors=True)
        (project_dir(pid) / "story.voiced.json").unlink(missing_ok=True)
        p.pop("voice", None)
        save(p)


def tts_available() -> str:
    return voicelib.tts_command(paths.workspace_dir() / "machine.json")


def make_voice_with_tts(pid: str) -> dict:
    """Runs the person's local text-to-speech command (machine.json "motionTts") on the story's narration and takes its WAV as the voice."""
    cmd = tts_available()
    if not cmd:
        raise MotionError("tts", 'The voice command (TTS) is not set. Fill "motionTts" in workspace/machine.json, e.g. mytts --in "{text}" --out "{out}".')
    story = story_of(pid)
    if story is None:
        raise MotionError("no_story", "No story yet.")
    text = "\n\n".join(b["narration"] for b in story["beats"])
    out = voice_dir(pid).parent / ".tts-out.wav"
    out.unlink(missing_ok=True)
    try:
        voicelib.run_tts(cmd, text, out)
    except (RuntimeError, OSError, subprocess.TimeoutExpired) as exc:
        raise MotionError("tts", str(exc) if isinstance(exc, RuntimeError) else f"the voice command (TTS) could not run ({exc})") from None
    try:
        return import_voice(pid, source=out, name="tts.wav")
    finally:
        out.unlink(missing_ok=True)


def render_story(pid: str) -> dict | None:
    """The story that is drawn and rendered: the voiced one (beats as long as their narration, with word times) when there is a voice that was aligned to
    THIS story, else the story as the AI wrote it."""
    story = story_of(pid)
    if story is None:
        return None
    voiced = _read(project_dir(pid) / ("story.fitted.json" if _fit_active(pid) else "story.voiced.json"), None)
    meta = _voice_meta(pid)
    if isinstance(voiced, dict) and meta and meta.get("storyHash") == _story_hash(story) and voice_file(pid):
        return voiced
    return story


def story_file(pid: str) -> Path:
    story = story_of(pid)
    voiced = project_dir(pid) / ("story.fitted.json" if _fit_active(pid) else "story.voiced.json")
    meta = _voice_meta(pid)
    if story is not None and voiced.is_file() and meta and meta.get("storyHash") == _story_hash(story) and voice_file(pid):
        return voiced
    return project_dir(pid) / "story.json"


def voice_info(pid: str) -> dict | None:
    """What the page shows about the voice: the file, whether it is aligned to the current story, the total and how it compares with the video's length."""
    p = load(pid)
    v = p.get("voice")
    if not v or not voice_file(pid):
        return {"tts": bool(tts_available())} if story_of(pid) else None
    story = story_of(pid)
    meta = _voice_meta(pid) or {}
    aligned = bool(story and meta.get("storyHash") == _story_hash(story) and (project_dir(pid) / "story.voiced.json").is_file())
    timed = render_story(pid) if aligned else None
    total = timed["duration"] if timed else v["duration"]
    fitted = bool(aligned and _fit_active(pid))
    fit_meta = meta.get("fit") if fitted else None
    table = fit_meta["table"] if fit_meta else (meta.get("table") if aligned else None)
    return {"fit": ({"longestPause": fit_meta["longestPause"], "notes": fit_meta["notes"]} if fit_meta else None), "fitReady": bool(aligned and meta.get("method") == "whisper"),
            **{"name": v["name"], "duration": v["duration"], "at": v.get("at"), "aligned": aligned, "stale": bool(meta) and not aligned, "method": meta.get("method"), "ratio": meta.get("ratio"),
            "total": total, "target": p["duration"], "tts": bool(tts_available()),
            "note": (f"The narration makes the video {total:.1f} seconds; the plan was {p['duration']} seconds." if abs(total - p["duration"]) > 0.5 else ""),
            "parts": v.get("parts") or [], "gap": v.get("gap", voicelib.GAP), "notes": v.get("notes") or [],
            "table": table, "unmatched": (meta.get("unmatched") or []) if aligned else [],
            "lengthOk": table["lengthOk"] if table else True, "lengthChoice": v.get("lengthChoice"),
            "captions": bool(aligned and (voice_dir(pid) / "captions.srt").is_file())}}


def align_voice(pid: str) -> dict:
    """The alignment as a job in the AI queue (the recogniser is heavy): word times -> story.voiced.json."""
    if voice_file(pid) is None:
        raise MotionError("voice", "Import the narration first.")
    if story_of(pid) is None:
        raise MotionError("no_story", "No story yet: load the story first.")
    return _start(pid, "voice", _run_voice)


def _run_voice(pid: str, key, ev: threading.Event) -> None:
    try:
        story = story_of(pid)
        audio = voice_file(pid)
        total = float(load(pid)["voice"]["duration"])
        with sched.slot(sched.GROUP_AI, "transcribe", f"motion-voice-{pid}", cancelled=ev.is_set, update=_waiting(key)) as ticket:
            if ticket is None or ev.is_set():
                return _finish(key, pid, state="cancelled", message="Dibatalkan.", percent=0)
            _set(key, state="running", message="Matching the words to the voice…", percent=20)
            note = ""
            try:
                heard = _whisper.words(audio)
                al = voicelib.align(story["beats"], heard, total)
                if al["method"] == "estimate":
                    note = f"The voice does not match the script (only {int(al['ratio'] * 100)}% of the words): the word times are an even estimate."
            except Exception as exc:                                  # noqa: BLE001
                al = voicelib.estimate(story["beats"], total)
                note = f"The speech recogniser could not be used ({type(exc).__name__}): the word times are an even estimate."
        timed = voicelib.timed_story(story, al, total)
        v = validate_story(timed)
        if not v.get("ok"):
            msgs = "; ".join(f"{e['path']}: {e['message']}" for e in v.get("errors", [])[:3])
            raise MotionError("voice", f"The story does not match the narration: {msgs}")
        table = voicelib.match_table(story["beats"], timed, float(story["duration"]))
        _write(project_dir(pid) / "story.voiced.json", timed)
        _write(voice_dir(pid) / "voice.json", {"storyHash": _story_hash(story), "method": al["method"], "ratio": al.get("ratio"), "total": total, "alignment": al,
                                               "table": table, "unmatched": al.get("unmatched", []), "at": int(time.time())})
        (voice_dir(pid) / "captions.srt").write_text(voicelib.srt(timed), encoding="utf-8")
        (voice_dir(pid) / "captions.vtt").write_text(voicelib.vtt(timed), encoding="utf-8")
        p = load(pid)
        p["voice"] = {**p["voice"], "aligned": True, "lengthChoice": None}
        save(p)
        for stale in ("story.fitted.json", "voice/narration.fit.wav"):
            (project_dir(pid) / stale).unlink(missing_ok=True)
        msg = note or f"Done: the video is {timed['duration']:.1f} seconds, following the narration."
        if not table["lengthOk"]:
            msg += f" The length {table['total']:.1f} seconds is {table['percent']:+.0f}% off {table['target']:.0f} seconds: choose continue or edit the script."
        _finish(key, pid, state="done", percent=100, message=msg, note=note)
    except MotionError as exc:
        _finish(key, pid, state="failed", message=exc.message, code=exc.code)
    except BaseException as exc:                              # noqa: BLE001
        _finish(key, pid, state="failed", message=f"The match failed ({type(exc).__name__}: {exc}).", code="other")


# --------------------------------------------------------------------------
# facts, the title and the gate
# --------------------------------------------------------------------------

def set_facts(pid: str, req: dict) -> dict:
    """{"claims": [{"index", "status": "checked"|"rejected"|"pending", "note"}], "title": "<one of the three titles>"}."""
    with _LOCK:
        p = load(pid)
        story = story_of(pid)
        if story is None:
            raise MotionError("no_story", "No story yet.")
        facts = facts_of(pid)
        today = datetime.date.today().isoformat()
        skipped = 0
        if req.get("all") == "checked":                     # "Benar semua": every claim that waits is checked today; a rejected one stays (it needs a revision)
            for f in facts:
                if f.get("status") == "rejected":
                    skipped += 1
                elif f.get("status") != "checked":
                    f["status"], f["date"] = "checked", today
        for c in req.get("claims") or []:
            try:
                f = facts[int(c["index"])]
            except (KeyError, ValueError, IndexError, TypeError):
                raise MotionError("claim", "That claim does not exist.") from None
            st = c.get("status", f.get("status"))
            if st not in ("checked", "rejected", "pending"):
                raise MotionError("claim", 'The claim status is "checked", "rejected" or "pending".')
            if st != f.get("status"):
                f["status"], f["date"] = st, (today if st != "pending" else "")
            if "note" in c:
                f["note"] = str(c["note"] or "")[:500]
        _write(project_dir(pid) / "facts.json", {"claims": facts})
        if "title" in req:
            t = " ".join(str(req["title"] or "").split())
            if t and t not in story["titles"]:
                raise MotionError("title", "Choose one of the three titles.")
            p["title"] = t
        save(p)                                             # the gate reads the title from disk
        if p["status"] in ("story", "checked") and not gate(pid):
            p["status"] = "checked"
        elif p["status"] == "checked":
            p["status"] = "story"
        save(p)
        return {"facts": facts, "title": p["title"], "gate": render_problems(pid), "skipped": skipped}


def gate(pid: str) -> list[str]:
    """What stops a render because of the facts, as sentences (empty: the claims and the title are done)."""
    story = story_of(pid)
    if story is None:
        return ["No story yet: load the story first."]
    out = []
    facts = facts_of(pid)
    for i, f in enumerate(facts, 1):
        if f.get("status") == "rejected":
            out.append(f"Claim {i} is rejected: ask for a revision of the beats that use it.")
        elif f.get("status") != "checked":
            out.append(f"Claim {i} is not checked yet.")
    p = load(pid)
    if not p.get("title"):
        out.append("Choose a title.")
    else:
        warn = hashtags_mod.title_warning(p["title"], (story.get("post") or {}).get("hashtags"), profiles.hashtag_settings())
        if warn:
            out.append(warn)
    return out


def render_problems(pid: str) -> list[str]:
    """What stops a render, as sentences (empty: it may render): the claims and the title (`gate`), a changed folder, and a voice that is not matched to the
    story. The server enforces this, not only the page; the page's render block, the next step and the chips all read it."""
    out = gate(pid)
    if story_of(pid) is None:
        return out
    folder = folder_state(pid)
    if folder:                                                       # Khusus: the story must be the one taken from the folder that renders
        why = {"not-chosen": "The video is not made yet: open the brief in a Claude Code session that can run commands, then choose the folder it made.", "not-loaded": "The story is not loaded from the folder yet: load it first.",
               "changed": "The story in the folder changed: load it again first.", "incomplete": "The video folder is not complete (no story.json): complete it first."}.get(folder["state"])
        if why:
            out.append(why)
    v = voice_info(pid)
    if v and v.get("name") and not v.get("aligned"):
        out.append("The story changed since the voice was matched: match it again." if v.get("stale") else "The voice is not matched with the narration yet: match it first.")
    # the length never blocks a render (ian 2026-12-02): the duration chosen is an estimate, the voice decides the real length
    return out


def _catalog() -> dict:
    return _node.json("catalog-export.mjs")


# the options of a video (PLAN-ALUR-V2 phase 2): what the person chooses before the brief. The loop is a must of the channel: it defaults on, and
# turning it off gives a warning. The "Intip yuk!" sting defaults OFF in every look and profile (B132, ian 2026-12-08); the person turns it on. The voice target only chooses the text format of the narration (the voice is made
# outside klipian, by the person's own voice app); the music is the story's bed.
VOICE_TARGETS = {"voicestudio": "VoiceStudio", "elevenlabs": "ElevenLabs", "googleai": "Google AI Studio"}
MUSIC_TRACKS = {"sunny": "bed-sunny", "bounce": "bed-bounce", "glow": "bed-glow", "curious": "bed-curious", "circuit": "bed-circuit", "neon": "bed-neon", "pixel": "bed-pixel", "study": "bed-study", "breeze": "bed-breeze", "lullaby": "bed-lullaby", "dream": "bed-dream", "sleepy": "bed-sleepy", "rainy": "bed-rainy", "minimal": "bed-minimal", "lofi": "bed-lofi", "groove": "bed-groove", "funk": "bed-funk", "disco": "bed-disco", "picnic": "bed-picnic", "island": "bed-island", "march": "bed-march", "sparkle": "bed-sparkle", "campfire": "bed-campfire", "train": "bed-train", "waltz": "bed-waltz", "pulse": "bed-pulse", "orbit": "bed-orbit", "clockwork": "bed-clockwork", "boot": "bed-boot", "wonder": "bed-wonder", "calm": "bed-calm", "tech": "bed-tech", "none": "none"}
# the labels the page shows (Indonesian). The two beds that exist are the legacy ones (PLAN-VARIETY stage 1): their tracks never change.
LEGACY_MUSIC = "calm"           # the bed of every video made before the choice of PLAN-VARIETY (ian picked sunny on 2026-10-28 for new videos only)
MUSIC_LABELS = {"sunny": "Cheerful", "bounce": "Bouncy", "glow": "Warm", "curious": "Curious", "circuit": "Technology (circuit)", "neon": "Technology (neon)", "pixel": "Technology (pixel)", "study": "Study", "breeze": "Relaxed", "lullaby": "Lullaby", "dream": "Dreamy", "sleepy": "Sleepy", "rainy": "Rainy day", "minimal": "Minimal", "lofi": "Lo-fi", "groove": "Jazzy groove", "funk": "Funk", "disco": "Disco", "picnic": "Picnic", "island": "Island", "march": "March", "sparkle": "Sparkle", "campfire": "Campfire", "train": "Shuffle", "waltz": "Waltz", "pulse": "Pulse (tech)", "orbit": "Orbit (tech)", "clockwork": "Clockwork (tech)", "boot": "Boot (tech)", "wonder": "Wonder", "calm": "Calm (old)", "tech": "Technology (old)", "none": "No music"}
# when each bed fits (PLAN-VARIETY): the brief tells the AI which one to choose for which kind of fact
MUSIC_USE = {
    "sunny": "cheerful and major (about 120 BPM, a marimba-like melody): a cause or an object that works",
    "bounce": "bouncy and playful (about 120 BPM, staccato bass, light claps): a process or a gadget",
    "glow": "warm and friendly (about 100 BPM, pads and a bell arpeggio): everyday objects at home",
    "curious": "playful and a little mysterious (about 100 BPM, a Dorian feel): a myth check or a how-does-it-work",
    "circuit": "technology: a synth arpeggio over a light electronic beat (about 120 BPM): a gadget, electricity, a phone, a machine",
    "neon": "technology: a pumping synth pad and a bright pluck over a light beat (about 112 BPM): the internet, a device, a process of a machine",
    "pixel": "technology: a square pluck in a syncopated rhythm over a light beat (about 128 BPM): an app, a game, the internet, money on a screen",
    "study": "light and attentive (about 96 BPM, soft electric-piano chords on the off-beats): a lesson, a rule, a law, a how-it-is-decided",
    "breeze": "sunny and easy (about 108 BPM, a strummed pluck and claps): everyday life, habits, food, the body",
    "lullaby": "soft and slow (72 BPM, a music box over a warm pad): bedtime, small and gentle things",
    "dream": "glassy pads and a few bells, no drums (66 BPM): big, strange or far-away ideas",
    "sleepy": "two slow pads and one soft low note a bar (60 BPM): sleep, rest, quiet things",
    "rainy": "a slow high piano line over a low pad (70 BPM, minor): sad, quiet or gentle topics",
    "minimal": "one drone and a sparse pentatonic pluck (100 BPM): plain facts that need no mood",
    "lofi": "dusty electric-piano chords, a lazy beat (78 BPM): study and slow explanations",
    "groove": "syncopated chord stabs, a walking bass and brushes (92 BPM): people, habits, a late-night feel",
    "funk": "a plucked sixteenth bass and chord scratches (104 BPM): energetic everyday things, sport, a quirk",
    "disco": "an octave-jumping bass and off-beat hats (116 BPM): fun, parties, fast daily life",
    "picnic": "pizzicato bass, claps and a skipping melody (118 BPM): food and daylight",
    "island": "a ukulele-like strum and marimba (100 BPM): travel, holidays, the beach",
    "march": "a snare roll and a bell tune (112 BPM): rules, history, order, a step-by-step process",
    "sparkle": "fast bell arpeggios and claps (132 BPM): quick bright facts",
    "campfire": "an unhurried guitar strum and a low drum (88 BPM): stories, old habits, tradition",
    "train": "a boom-chick shuffle with a walking pluck (120 BPM): travel, trains, countryside, markets",
    "waltz": "in three: a bass, two soft chords and a bell (108 BPM): classic or old-fashioned topics",
    "pulse": "technology: a four-on-the-floor kick, a saw bass and a breathing pad (124 BPM): machines, systems",
    "orbit": "technology: slow triplet synth arpeggios with a long echo (90 BPM): space, scale, the unknown",
    "clockwork": "technology: hollow ticks and a mallet ostinato (100 BPM): mechanisms, time, how it is built",
    "boot": "technology: a square chip melody over a bass (136 BPM): games, apps, the digital and the fast",
    "wonder": "a celesta-like theme over a wide pad (84 BPM): a surprising fact, an awe moment",
    "calm": "calm and slow (the legacy bed, kept for old videos)",
    "tech": "a quiet pattern (the legacy bed, kept for old videos)",
    "none": "no music",
}
KINDS = {"otomatis": "Template (klipian's template, the fastest)", "khusus": "Custom (a video built by the agent, the best look)"}
# the look of a Khusus video (B28): the person's choice, 2d when none (B138: the agent never chooses); the story's `look`
LOOK_CHOICES = {"iso": "2.5D isometric", "2d": "2D", "text": "Text", "ricks": "Ricks (3D diorama + stick cast)", "blocky": "Blocky (3D block people)", "horor": "Horror (first-person bodycam)", "mini": "Mini (tiny builders, 3D)"}
# what the video tells (B47, B49): a fact explained, a made-up everyday story carried by one true fact, or a real sourced story with a twist
STORY_KINDS = {"fakta": "Fact (explain it)", "dongeng": "Story + fact (a made-up story carried by one true fact)",
               "kisah": "True story (a sourced real event with a twist, B49)"}
# the order of a Khusus video: every NEW video is voice first (B88, ian 2026-12-01): the story's text, then the voice (a wav), then the picture is built to the voice.
# "picture" (the picture first, the voice after) only survives in the projects made before B88; the page has no choice for it any more
FLOW_CHOICES = {"picture": "Picture first (Claude Code builds the story and the picture, then you add the voice)",
                "voice": "Voice first (story text, then the voice, then Claude Code builds the picture to the voice)"}
# who builds a Khusus video: Claude Code in this checkout, or another AI outside it (Claude web ...) that is given the pack zip and hands a video zip back (motion_import);
# the zip route is voice first for every look (B88): the AI writes the story and the narration, the person makes the voice, then the AI builds the picture to it;
# only a zip project made before B88 (flow "picture") was one shot
MAKER_CHOICES = {"claude-code": "Claude Code (in the klipian folder)", "zip": "Another AI (zip import: the AI works outside this repo)"}
DEFAULT_OPTIONS = {"loop": True, "sting": False, "stingWords": "", "direct": False, "story": "fakta", "voiceTargets": list(VOICE_TARGETS), "voiceTargetFirst": "voicestudio", "music": "sunny", "kind": "khusus", "look": "2d", "flow": "voice", "maker": "claude-code"}


# the words that make a topic a technology topic (PLAN P28-R phase 4): its default bed is a technology bed, any other topic gets the cheerful one
TECH_WORDS = ("listrik", "colokan", "stopkontak", "kabel", "charger", "cas", "baterai", "hp", "ponsel", "handphone", "smartphone", "layar", "wifi", "wi-fi", "sinyal",
              "internet", "komputer", "laptop", "chip", "prosesor", "robot", "mesin", "teknologi", "ai", "gadget", "aplikasi", "bluetooth", "satelit", "gps", "led", "magnet",
              "elektronik", "mobil listrik", "motor listrik", "pengisi daya", "daya")

TECH_BEDS = ("circuit", "neon", "pixel", "pulse", "orbit", "clockwork", "boot")
CHEERFUL_BEDS = ("sunny", "bounce", "glow", "curious", "study", "breeze", "minimal", "lofi", "groove", "funk", "disco", "picnic", "island", "march", "sparkle", "campfire", "train", "waltz", "wonder")


def suggest_music(topic: str) -> str:
    """The bed a new video gets when the person leaves the music on "from the topic": one of the technology beds for a technology topic, else one of the
    cheerful beds, picked by the topic's letters, so the same topic always gets the same one and the videos do not all get the same bed (ian, 2026-11-13)."""
    words = " " + re.sub(r"[^a-z0-9-]+", " ", str(topic or "").lower()) + " "
    beds = TECH_BEDS if any(f" {w} " in words for w in TECH_WORDS) else CHEERFUL_BEDS
    return beds[sum(map(ord, words)) % len(beds)]


LEGACY_STING = "Intip yuk!"    # the words of a project saved before the sting had its own words (all of them were made for one channel)


def sting_words(opts: dict) -> str:
    """The words the sting says: the video's own; a project saved before they existed keeps the words it was made with."""
    return (opts.get("stingWords") or "").strip() or LEGACY_STING


def normalize_options(raw) -> dict:
    """The options with the defaults filled in. The voice apps are a list of the apps checked (all three by default; an empty list is refused). The
    old single choice ("voiceTarget") is read as: all three apps, with that one first; it is never written again. A value that is not a choice is
    refused with the choices listed."""
    raw = raw if isinstance(raw, dict) else {}
    out = dict(DEFAULT_OPTIONS)
    out["voiceTargets"] = list(VOICE_TARGETS)
    out["voiceTargetFirst"] = DEFAULT_OPTIONS["voiceTargetFirst"]
    for key in ("loop", "sting", "direct"):           # direct: the hook goes straight into the topic, no "Kenapa ..." opener (always on for ricks, B46 l)
        if key in raw:
            if not isinstance(raw[key], bool):
                raise MotionError("options", f"{key}: choose yes or no.")
            out[key] = raw[key]
    if "stingWords" in raw:                                           # the sting's own words (audit-005 #15): the channel's, never fixed in the tool
        out["stingWords"] = re.sub(r'[{}<>\\"`\r\n]', " ", str(raw["stingWords"] or "")).strip()[:30]
    if "voiceTarget" in raw and "voiceTargets" not in raw:               # the old single choice: all three, that one first
        if raw["voiceTarget"] not in VOICE_TARGETS:
            raise MotionError("options", f"voiceTarget: choose one of {', '.join(VOICE_TARGETS)}.")
        out["voiceTargetFirst"] = raw["voiceTarget"]
    if "voiceTargets" in raw:
        targets = raw["voiceTargets"]
        if not isinstance(targets, list) or any(t not in VOICE_TARGETS for t in targets):
            raise MotionError("options", f"voiceTargets: a list of apps from {', '.join(VOICE_TARGETS)}.")
        chosen = [t for t in VOICE_TARGETS if t in targets]              # in the order of the apps
        if not chosen:
            raise MotionError("options", "choose at least one voice app.")
        out["voiceTargets"] = chosen
    if "voiceTargetFirst" in raw:
        if raw["voiceTargetFirst"] not in VOICE_TARGETS:
            raise MotionError("options", f"voiceTargetFirst: choose one of {', '.join(VOICE_TARGETS)}.")
        out["voiceTargetFirst"] = raw["voiceTargetFirst"]
    if out["voiceTargetFirst"] not in out["voiceTargets"]:
        out["voiceTargetFirst"] = out["voiceTargets"][0]
    if "music" not in raw:
        out["music"] = LEGACY_MUSIC                              # a project saved before the choice keeps its bed: calm
    for key, choices in (("music", MUSIC_TRACKS), ("kind", KINDS), ("look", LOOK_CHOICES), ("story", STORY_KINDS), ("flow", FLOW_CHOICES), ("maker", MAKER_CHOICES)):
        if key in raw:
            if raw[key] == "auto" and key in ("music", "look"):          # music "sesuai topik" is resolved at create; look "auto" was saved before B138: 2d
                out[key] = DEFAULT_OPTIONS[key]
                continue
            if raw[key] not in choices:
                raise MotionError("options", f"{key}: choose one of {', '.join(choices)}.")
            out[key] = raw[key]
    return out


def voice_apps_text(targets: list[str]) -> str:
    return ", ".join(VOICE_TARGETS[t] for t in targets)


def options_of(p: dict) -> dict:
    """The options of a project. A project saved before the kind was a choice keeps its kind: Khusus when it has a composition, else the template."""
    raw = p.get("options") or {}
    opts = normalize_options(raw)
    if "kind" not in raw:
        opts["kind"] = "khusus" if p.get("composition") else "otomatis"
    if "flow" not in raw:                                                # a project saved before voice first became the only order keeps its order (zip + ricks was voice first)
        opts["flow"] = "voice" if opts["maker"] == "zip" and opts["look"] == "ricks" else "picture"
    return opts


def option_warnings(opts: dict, look: str | None = None) -> list[str]:
    """What the channel asks for and what a choice takes away. A warning, not a refusal: the person may decide, and the brief says so."""
    out = []
    if not opts["loop"]:
        out.append("this channel requires the loop: the end of the video returns to the first scene. A video without the loop only with ian's approval.")
    # the "Intip yuk!" sting is opt-in (B91, B132): leaving it out needs no approval and no warning
    return out


# --------------------------------------------------------------------------
# the stills sheet and the render: jobs through the scheduler
# --------------------------------------------------------------------------

_JOBS: dict[tuple[str, str], dict] = {}
_CANCEL: dict[tuple[str, str], threading.Event] = {}
_PROCS: dict[tuple[str, str], subprocess.Popen] = {}
_JLOCK = threading.Lock()


def _key(pid: str) -> tuple[str, str]:
    return (paths.current_profile(), pid)


def is_busy(pid: str) -> bool:
    with _JLOCK:
        j = _JOBS.get(_key(pid))
        return bool(j and j.get("state") in ("queued", "running"))


def job_state(pid: str) -> dict:
    with _JLOCK:
        j = _JOBS.get(_key(pid))
        return dict(j) if j else {"state": "idle"}


def _set(key, **fields) -> None:
    with _JLOCK:
        if key in _JOBS:
            _JOBS[key].update(fields)


def _preview_state(pid: str, story) -> dict | None:
    pv = load(pid).get("preview")
    if not isinstance(pv, dict) or not preview_file(pid):
        return None
    current = render_story(pid) if story is not None else None
    return {**pv, "url": f"/api/motion/preview-file?id={pid}&v={pv.get('storyHash')}", "stale": bool(current) and pv.get("storyHash") != _story_hash(current)}


def _story_hash(story) -> str:
    return hashlib.sha1(json.dumps(story, sort_keys=True, ensure_ascii=False).encode("utf-8")).hexdigest()[:12]


def _stills_state(pid: str, story) -> dict:
    story = render_story(pid) if story is not None else None
    meta = _read(project_dir(pid) / "out" / "stills.json", None)
    if not story or not isinstance(meta, dict):
        return {"files": {}, "stale": bool(story)}
    folder = project_dir(pid) / "out" / "stills"
    files = {b: f"/api/motion/still?id={pid}&beat={b}&v={meta.get('hash')}-{meta.get('at')}" for b in meta.get("beats", []) if (folder / f"{b}.png").is_file()}
    return {"files": files, "stale": meta.get("hash") != _story_hash({"story": story, "composition": (_read(project_dir(pid) / "project.json", {}) or {}).get("composition", "")}), "at": meta.get("at")}


def still_file(pid: str, beat: str) -> Path | None:
    if not re.fullmatch(r"[a-z0-9-]{1,24}", beat or ""):
        return None
    f = project_dir(pid) / "out" / "stills" / f"{beat}.png"
    return f if f.is_file() else None


def _start(pid: str, kind: str, runner) -> dict:
    key = _key(pid)
    ok, why = _node.ready()
    if not ok:
        raise MotionError("missing", why)
    with _JLOCK:
        j = _JOBS.get(key)
        if j and j.get("state") in ("queued", "running"):
            raise MotionError("busy", "This video is still running a job." + (" Cancel it first." if j.get("kind") == "render" else ""))
        ev = threading.Event()
        _JOBS[key] = {"state": "queued", "kind": kind, "percent": 0, "eta": None, "stage": "", "message": "Menunggu…", "profile": key[0],
                      "id": pid, "started": int(time.time())}
        _CANCEL[key] = ev
    threading.Thread(target=contextvars.copy_context().run, args=(runner, pid, key, ev), daemon=True).start()
    return job_state(pid)


def preview(pid: str) -> dict:
    """One still per beat (a storyboard sheet), as a light job in the render queue."""
    if story_of(pid) is None:
        raise MotionError("no_story", "No story yet: load the story first.")
    return _start(pid, "preview", _run_preview)


def render(pid: str, to: str | None = None) -> dict:
    """The MP4, through the same queue as clip renders, saved in profile `to` (its out/motion/, Clips and Library; default the tab's). Refused while the fact gate is not passed."""
    to = render_target(to)
    problems = render_problems(pid)
    if problems:
        raise MotionError("gate", "Cannot be rendered yet: " + " ".join(problems), problems=problems)
    return _start(pid, "render", lambda p_, key, ev: _run_render(p_, key, ev, to))


def render_target(to: str | None) -> str:
    """Where a render is saved: a named profile, the tab's by default. The Guest renders only into the Guest (an MP4, no Clips row)."""
    from . import profiles
    here = paths.current_profile()
    if not to or to == here:
        return here
    if here == paths.GUEST or to in (paths.GUEST, paths.ADMIN) or not paths.valid_profile_id(to) or not profiles.exists(to):
        raise MotionError("profile", f"Cannot save the render in profile {to!r}: choose one of your profiles.")
    return to


def _row_in(profile: str | None, row_id: str) -> dict | None:
    """A Clips row of another profile (a render saved there); None when the profile or the row is gone."""
    token = paths.set_profile(profile or paths.current_profile())
    try:
        return schedule.get_row(row_id)
    except (OSError, ValueError):
        return None
    finally:
        paths._profile.reset(token)


def _drop_old_render(old: dict, to: str) -> str:
    """A render saved again in another profile moves there: the earlier Clips row goes to that profile's trash (Undo in Clips), unless it is
    scheduled or uploaded on one platform, then it stays and the answer says so (ian 2026-12-09)."""
    was = old.get("profile") or paths.current_profile()
    if not old.get("rowId") or was == to:
        return ""
    token = paths.set_profile(was)
    try:
        row = schedule.get_row(old["rowId"])
        if row is None:
            return ""
        if any(u["state"] != "none" for u in schedule.uploads_of(row).values()):
            return f"The earlier render stays in {was}: it is scheduled or uploaded there."
        schedule.delete_rows([old["rowId"]])
        return ""
    finally:
        paths._profile.reset(token)


def cancel(pid: str) -> dict:
    key = _key(pid)
    with _JLOCK:
        ev, proc = _CANCEL.get(key), _PROCS.get(key)
        j = _JOBS.get(key)
        if not j or j.get("state") not in ("queued", "running"):
            return job_state(pid)
    if ev:
        ev.set()
    _set(key, message="Membatalkan…")
    if proc is not None and proc.poll() is None:
        try:
            proc.stdin.write("cancel\n")                      # a SIGTERM does not reach a Node child on Windows
            proc.stdin.flush()
        except (OSError, ValueError):
            pass
    sched.poke()
    return job_state(pid)


def _waiting(key):
    def update(info):
        _set(key, message=(info or {}).get("text") or "Memulai…", **({"state": "queued"} if info else {}))
    return update


def _read_lines(proc: subprocess.Popen, on_line) -> None:
    for line in proc.stdout:
        line = line.strip()
        if line.startswith("{"):
            try:
                on_line(json.loads(line))
            except ValueError:
                pass


def _run_job(pid: str, key, ev: threading.Event, kind_label: str, job: dict, on_line) -> dict | None:
    """Wait for a render slot, run render.mjs with `job`, feed its JSON lines to `on_line`. Returns the final "done" line, or
    None when cancelled. Raises MotionError when it failed."""
    pdir = project_dir(pid)
    (pdir / "out").mkdir(parents=True, exist_ok=True)
    job_file = pdir / "out" / "job.json"
    job.setdefault("props", {}).setdefault("brand", profiles.brand())    # the profile's accent and kicker (audit-005 #17); a render to another profile sets its own
    _write(job_file, job)
    with sched.slot(sched.GROUP_RENDER, "motion", f"motion-{pid}", cancelled=ev.is_set, update=_waiting(key)) as ticket:
        if ticket is None or ev.is_set():
            return None
        _set(key, state="running", message=kind_label)
        proc = _node.popen(job_file, pdir / "out" / "render.log")
        with _JLOCK:
            _PROCS[key] = proc
        final: dict = {}
        err = {"message": ""}

        def line(d: dict) -> None:
            if d.get("type") == "error":
                err["message"] = d.get("message") or "the render failed"
                err["cancelled"] = bool(d.get("cancelled"))
            elif d.get("type") == "done":
                final.update(d)
            on_line(d)

        reader = threading.Thread(target=_read_lines, args=(proc, line), daemon=True)
        reader.start()
        try:
            while proc.poll() is None:
                if ev.is_set():
                    try:
                        proc.stdin.write("cancel\n")
                        proc.stdin.flush()
                    except (OSError, ValueError):
                        pass
                    try:
                        proc.wait(timeout=15)
                    except subprocess.TimeoutExpired:
                        proc.kill()
                    break
                try:
                    proc.wait(timeout=0.3)
                except subprocess.TimeoutExpired:
                    pass
            reader.join(timeout=5)
        finally:
            with _JLOCK:
                _PROCS.pop(key, None)
            if proc.poll() is None:
                proc.kill()
        if ev.is_set() or err.get("cancelled"):
            return None
        if proc.returncode != 0 or not final:
            log = (pdir / "out" / "render.log")
            tail = ""
            try:
                tail = log.read_text(encoding="utf-8", errors="replace").strip().splitlines()[-1][:300]
            except (OSError, IndexError):
                pass
            raise MotionError("render", err["message"] or tail or f"the render stopped (exit code {proc.returncode})")
        return final


def _finish(key, pid: str, **fields) -> None:
    _set(key, **fields)
    with _JLOCK:
        _CANCEL.pop(key, None)


def _run_preview(pid: str, key, ev: threading.Event) -> None:
    try:
        story = render_story(pid)
        folder = project_dir(pid) / "out" / "stills"
        if folder.is_dir():
            shutil.rmtree(folder, ignore_errors=True)
        job = {"mode": "stills", "story": str(story_file(pid)), "out": "stills", "outRoot": str(project_dir(pid) / "out"), "at": STILL_AT, "composition": composition_id(load(pid))}

        def on_line(d):
            if d.get("type") == "progress" and d.get("stage") == "render":
                _set(key, percent=min(99, int(d.get("pct") or 0)), stage=d.get("beat", ""))

        done = _run_job(pid, key, ev, "Menggambar storyboard…", job, on_line)
        if done is None:
            return _finish(key, pid, state="cancelled", message="Dibatalkan.", percent=0)
        _write(project_dir(pid) / "out" / "stills.json", {"hash": _story_hash({"story": story, "composition": load(pid).get("composition", "")}), "beats": [b["id"] for b in story["beats"]], "at": int(time.time())})
        _finish(key, pid, state="done", percent=100, message="Storyboard ready.", ms=done.get("ms"))
    except MotionError as exc:
        _finish(key, pid, state="failed", message=exc.message, code=exc.code)
    except BaseException as exc:                              # noqa: BLE001
        _finish(key, pid, state="failed", message=f"The storyboard failed ({type(exc).__name__}).", code="other")


def _run_preview_video(pid: str, key, ev: threading.Event) -> None:
    try:
        p = load(pid)
        story = render_story(pid)
        eta = Eta(RENDER_RATIO * float(story["duration"]) * PREVIEW_RATIO)
        t0 = time.monotonic()
        job = {"mode": "video", "story": str(story_file(pid)), "out": "preview.mp4", "outRoot": str(project_dir(pid) / "out"), "composition": composition_id(p), "preview": True}
        if voice_file(pid) and story_file(pid).name != "story.json":
            job["voice"] = str(render_voice(pid))

        def on_line(d):
            t = d.get("type")
            if t == "progress" and d.get("stage") == "render":
                frac = min(0.97, float(d.get("pct") or 0) / 100 * 0.96 + 0.01)
                _set(key, percent=int(frac * 100), eta=_round(eta.update(time.monotonic() - t0, frac)), stage="rendering", message="Making the preview…")
            elif t == "progress" and d.get("stage") == "browser":
                _set(key, stage="preparing", message="Menyiapkan…")
            elif t == "audio":
                _set(key, percent=99, stage="sound", eta=None, message="Adding the sound…")

        done = _run_job(pid, key, ev, "Making the preview…", job, on_line)
        if done is None:
            return _finish(key, pid, state="cancelled", message="Dibatalkan.", percent=0, eta=None)
        made = Path(done.get("out") or (project_dir(pid) / "out" / "preview.mp4"))
        if not made.is_file():
            raise MotionError("render", "The preview finished but its file is missing.")
        seconds = round(time.monotonic() - t0, 1)
        p = load(pid)
        p["preview"] = {"file": "preview.mp4", "at": int(time.time()), "seconds": seconds, "duration": story["duration"], "storyHash": _story_hash(story)}
        save(p)
        _finish(key, pid, state="done", percent=100, eta=None, stage="", message=f"Preview ready ({seconds:.0f} s).", seconds=seconds)
    except MotionError as exc:
        _finish(key, pid, state="failed", message=exc.message, code=exc.code, eta=None)
    except BaseException as exc:                              # noqa: BLE001
        _finish(key, pid, state="failed", message=f"The preview failed ({type(exc).__name__}).", code="other", eta=None)


def credit_of(urls: list[str]) -> str:
    """The source links under a description; empty when the current profile leaves them out."""
    return "Sumber:\n" + "\n".join(urls) if urls and profiles.defaults().get("motionSources") is not False else ""


def _post_of(p: dict, story: dict) -> dict:
    """The upload text: the description, the hashtags, and the sources of the checked claims under it."""
    facts = [f for f in facts_of(p["id"]) if f.get("status") == "checked"]
    urls = list(dict.fromkeys(u for f in facts for u in f["sources"]))
    credit = credit_of(urls)
    post = story.get("post") or {}
    return {"title": p["title"], "caption": post.get("description", ""), "hashtags": post.get("hashtags", [])}, credit


def _add_clip_row(p: dict, story: dict, file_name: str) -> tuple[str, bool]:
    post, credit = _post_of(p, story)
    block = schedule.description(post, credit)
    row_id, created = schedule.add_file_row(p["title"], file_name, None)
    fields = {"fileFolder": MOTION_FOLDER, "title": p["title"]}
    row = schedule.get_row(row_id) or {}
    if not (row.get("description") or "").strip():
        fields["description"] = block
    if not (row.get("tiktokCaption") or "").strip():
        fields["tiktokCaption"] = block
    if post["hashtags"] and not row.get("hashtags"):
        fields["hashtags"] = list(post["hashtags"])
    schedule.set_fields(row_id, fields)
    return row_id, created


MOTION_FOLDER = schedule.MOTION


def _free_name(stem: str) -> str:
    folder = schedule.folder_dir(MOTION_FOLDER)
    folder.mkdir(parents=True, exist_ok=True)
    name, n = f"{stem}.mp4", 2
    while (folder / name).exists():
        name, n = f"{stem} ({n}).mp4", n + 1
    return name


def shorts_loudness(video: Path, target: float = -14.0) -> None:
    """Look ricks: one linear gain to about -14 LUFS (where Shorts play) and a -1.6 dBFS peak limiter (the AAC encode adds about 1 dB of true peak: measured -0.3 dBTP with -1.0), the picture copied: what scripts/ricksRender.mjs does, so the
    Render button and the script give the same sound (B46). The voice, bed and effects keep the ratios mixed by render.mjs. Replaces `video`; a failed measure leaves it as it is."""
    from .ffmpeg_tools import _require, run
    ff = _require("ffmpeg")
    r = run([ff, "-hide_banner", "-nostats", "-i", str(video), "-vn", "-af", "ebur128", "-f", "null", "-"], "measuring the loudness")
    hits = re.findall(r"I:\s+(-?\d+(?:\.\d+)?)\s+LUFS", r.stderr)
    if not hits:
        return
    tmp = video.with_name(video.stem + ".loud.mp4")
    run([ff, "-y", "-v", "error", "-i", str(video), "-map", "0:v:0", "-map", "0:a:0", "-c:v", "copy", "-af", f"volume={target - float(hits[-1]):.2f}dB,aresample=192000,alimiter=limit=0.832:level=false,aresample=48000",
         "-c:a", "aac", "-b:a", "192k", "-ar", "48000", str(tmp)], "levelling the sound")
    paths.replace_file(tmp, video)


def _run_render(pid: str, key, ev: threading.Event, to: str | None = None) -> None:
    try:
        p = load(pid)
        story = render_story(pid)
        eta = Eta(RENDER_RATIO * float(story["duration"]))
        t0 = time.monotonic()
        work = f"{pid}.mp4"
        job = {"mode": "video", "story": str(story_file(pid)), "out": work, "outRoot": str(project_dir(pid) / "out"), "composition": composition_id(p),
               "props": {"brand": profiles.brand(to)}}                   # the look of the profile it is saved to
        if voice_file(pid) and story_file(pid).name != "story.json":
            job["voice"] = str(render_voice(pid))                    # the narration goes under the effects and the bed (render.mjs ducks them)

        def on_line(d):
            t = d.get("type")
            if t == "progress" and d.get("stage") == "render":
                frac = min(0.97, float(d.get("pct") or 0) / 100 * 0.96 + 0.01)
                _set(key, percent=int(frac * 100), eta=_round(eta.update(time.monotonic() - t0, frac)), stage="rendering", message="Merender…")
            elif t == "progress" and d.get("stage") == "browser":
                _set(key, stage="preparing", message="Menyiapkan…")
            elif t == "audio":
                _set(key, percent=99, stage="sound", eta=None, message="Adding the sound…")

        done = _run_job(pid, key, ev, "Merender…", job, on_line)
        if done is None:
            return _finish(key, pid, state="cancelled", message="Dibatalkan.", percent=0, eta=None)
        made = Path(done.get("out") or (project_dir(pid) / "out" / work))
        if not made.is_file():
            raise MotionError("render", "The render finished but the video file is missing.")
        if story.get("look") in ("ricks", "blocky", "horor", "mini"):           # all mix their sfx.ts and bed in the 3D render (B146)
            _set(key, percent=99, stage="sound", eta=None, message="Leveling the sound…")
            shorts_loudness(made)
        to = to or paths.current_profile()
        with _LOCK:
            token = paths.set_profile(to)                        # the MP4, its thumbnail and its Clips row go to the chosen profile
            try:
                name = _free_name(paths.safe_name(p["title"])[:120] or pid)
                dest = schedule.folder_dir(MOTION_FOLDER) / name
                dest.parent.mkdir(parents=True, exist_ok=True)
                shutil.move(str(made), dest)
                thumbnail.write(dest, thumbnail.text_of(story.get("thumb"), p["title"]), kind="motion")   # <name>.jpg for the YouTube upload
                row_id = None if to == paths.GUEST else _add_clip_row(p, story, name)[0]   # the Guest has no Clips
            finally:
                paths._profile.reset(token)
            p = load(pid)
            note = _drop_old_render(p.get("render") or {}, to)
            p["status"] = "rendered"
            p["render"] = {"kind": kind_of(p), "composition": p.get("composition") or "", "file": name, "rowId": row_id, "profile": to, "at": int(time.time()),
                           "seconds": round(time.monotonic() - t0, 1), "duration": story["duration"], "storyHash": _story_hash(story)}
            save(p)
        where = "the Guest's out/motion folder (no Clips row)" if to == paths.GUEST else f"the Library of {to}"
        _finish(key, pid, state="done", percent=100, eta=None, stage="", message=f"Done: the video is in {where}." + (f" {note}" if note else ""), rowId=row_id, file=name,
                renderTo=to, seconds=round(time.monotonic() - t0, 1))
    except MotionError as exc:
        _finish(key, pid, state="failed", message=exc.message, code=exc.code, eta=None)
    except BaseException as exc:                              # noqa: BLE001
        _finish(key, pid, state="failed", message=f"The render failed ({type(exc).__name__}: {exc}).", code="other", eta=None)


def _round(x):
    return None if x is None else int(round(x))


# --------------------------------------------------------------------------
# the briefs and the voice-app texts live in motion_brief.py and motion_voice_export.py; they are re-exported here, so `motion.build_brief`,
# `motion.narration_export` and the rest keep their names (this import is at the end: those modules reach back into this one only when a function runs)
# --------------------------------------------------------------------------
# The names the rest of klipian reaches as `motion.X`; everything else in these two modules is imported from them directly.
from .motion_brief import (  # noqa: E402,F401
    STRUCTURE, build_brief, build_fix_message, build_revise_brief, short_command, video_slug,
)
from .motion_voice_export import narration_export, narration_parts  # noqa: E402,F401
