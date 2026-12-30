"""The upload schedule (workspace/schedule/clips.json): one row per clip, edited
on the /workspace dashboard, and filled in here when a Result finishes rendering.

A render makes a Draft row for its Result -- title, file, the source credit, and
the post text (caption, hashtags, credit) ready to paste -- and rendering the
same Result again updates THAT row instead of adding another. What was typed
into the dashboard is never overwritten: a text column is only filled while it is
empty; the file name is always the newest render's.
"""

from __future__ import annotations

import json
import threading
import time
import uuid
from pathlib import Path

from .paths import OUT_ROOT, SCHEDULE_DIR, read_text, replace_file

CLIPS_PATH = SCHEDULE_DIR / "clips.json"
OUT_DIR = OUT_ROOT

# clips.json has its own lock rather than sharing the jobs LOCK. That one is
# taken several times per SECOND while a transcription reports progress, so
# putting a file read-modify-write behind it made a /workspace dashboard edit
# block every render/transcribe progress update, and vice versa. Two unrelated
# resources, two locks.
CLIPS_LOCK = threading.Lock()


def load_clips(path: Path | None = None) -> list[dict]:
    """One file for all clips -- unlike projects (one file per video) because
    this is a flat list viewed across videos at once, like a spreadsheet.
    Missing or corrupt files return an empty list, not an error -- a dashboard
    that's never been used must not fail to load."""
    path = path or CLIPS_PATH
    if not path.is_file():
        return []
    try:
        data = json.loads(read_text(path))
        return data.get("clip", []) if isinstance(data, dict) else []
    except (OSError, ValueError):
        return []


def save_clips(clips: list[dict], path: Path | None = None) -> None:
    """Write to a temporary file then rename, same as project -- a process
    that dies mid-write must not corrupt clips.json."""
    path = path or CLIPS_PATH
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps({"clip": clips}, ensure_ascii=False, indent=2),
                   encoding="utf-8")
    replace_file(tmp, path)


def file_created(project_id: str | None, file_name: str | None) -> int | None:
    """When the render file of a row was made (creation time of
    out/<slug>.<projectId>/<file>; the modified time where the system keeps no
    creation time). None when the row has no project or the file is gone.

    The row's own `at` is NOT a creation time -- it is overwritten on every save.
    """
    if not project_id or not file_name:
        return None
    try:
        for folder in OUT_DIR.glob(f"*.{project_id}"):
            f = folder / Path(file_name).name
            if f.is_file():
                st = f.stat()
                return int(getattr(st, "st_birthtime", None) or st.st_mtime)
    except OSError:
        pass
    return None


def project_of_folder(folder_name: str) -> str | None:
    """The project id at the end of an out/ folder name (<slug>.<projectId>), or None
    for a folder from before projects had ids."""
    tail = str(folder_name).rsplit(".", 1)[-1] if "." in str(folder_name) else ""
    return tail if len(tail) == 12 and all(c in "0123456789abcdef" for c in tail) else None


def file_exists(project_id: str | None, file_name: str | None) -> bool:
    return file_created(project_id, file_name) is not None


def file_url(f: Path) -> str | None:
    """The address the dashboard plays a file in the profile's out/ from (the server's /workspace/out/ route, as History uses)."""
    from urllib.parse import quote
    from .paths import current_profile
    try:
        rel = f.resolve().relative_to(Path(OUT_DIR).resolve())
    except (OSError, ValueError):
        return None
    return "/workspace/out/" + "/".join(quote(p) for p in rel.parts) + f"?profile={quote(current_profile())}"


UPLOAD_PLATFORMS = ("youtube", "tiktok", "instagram", "facebook")
UPLOAD_STATES = ("none", "scheduled", "done")           # Belum diupload / Terjadwal / Sudah diupload


def uploads_of(row: dict) -> dict:
    """Where a clip is uploaded, per platform: {youtube|tiktok|instagram|facebook: {state, date, time, url}}. What was marked (row["uploads"]) wins; a platform
    never marked is read from the old fields, so rows written before this existed need no migration (the new field is written only when something is marked):
    YouTube is done when the row is Posted and its platform is YouTube alone or it has a video id/link ("YouTube + TikTok" is only a plan), scheduled when Scheduled; TikTok is done with a
    tiktokUrl (or a Posted TikTok-only row); Instagram is not uploaded."""
    saved = row.get("uploads") if isinstance(row.get("uploads"), dict) else {}
    plat, status = str(row.get("platform") or ""), row.get("status")
    yt_url = str(row.get("youtubeUrl") or "")
    legacy = {k: {"state": "none", "date": "", "time": "", "url": ""} for k in UPLOAD_PLATFORMS}
    if status in ("Posted", "Scheduled") and (plat == "YouTube" or row.get("videoId") or yt_url):
        legacy["youtube"] = {"state": "done" if status == "Posted" else "scheduled", "date": str(row.get("date") or ""), "time": str(row.get("time") or ""), "url": yt_url}
    tt_url = str(row.get("tiktokUrl") or "")
    if tt_url or (status == "Posted" and plat == "TikTok"):
        legacy["tiktok"] = {"state": "done", "date": str(row.get("date") or "") if status == "Posted" else "", "time": str(row.get("time") or "") if status == "Posted" else "", "url": tt_url}
    out = {}
    for k in UPLOAD_PLATFORMS:
        got = saved.get(k) if isinstance(saved.get(k), dict) else None
        out[k] = ({"state": got.get("state") if got.get("state") in UPLOAD_STATES else "none", "date": str(got.get("date") or ""), "time": str(got.get("time") or ""),
                   "url": str(got.get("url") or "")} if got else legacy[k])
    return out


def mark_uploads(ids: list, platform: str, state: str, date: str = "", time_: str = "", url: str = "",
                 path: Path | None = None, lock: threading.Lock | None = None) -> dict:
    """Mark one platform's upload of many rows by hand, in ONE save: state none | scheduled | done, with the date and time (done and scheduled; today's date
    is NOT guessed) and an optional link. Only row["uploads"][platform] is written: the status, the platform column and the other platforms stay as they are,
    and nothing is uploaded. Raises ValueError for a platform, state, date, time or link nobody can use. Returns {"clip": rows as saved, "missing": [ids]}."""
    import re
    if platform not in UPLOAD_PLATFORMS:
        raise ValueError(f"platform must be one of {', '.join(UPLOAD_PLATFORMS)}")
    if state not in UPLOAD_STATES:
        raise ValueError(f"state must be one of {', '.join(UPLOAD_STATES)}")
    if date and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        raise ValueError("date must be YYYY-MM-DD")
    if time_ and not re.fullmatch(r"\d{2}:\d{2}", time_):
        raise ValueError("time must be HH:MM")
    url = url.strip()
    if url and not re.match(r"https?://\S+$", url):
        raise ValueError("the link must start with http:// or https://")
    entry = {"state": state, "date": date if state != "none" else "", "time": time_ if state != "none" else "", "url": url if state != "none" else ""}
    wanted = {str(i) for i in ids}
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        changed, now = [], int(time.time())
        for row in clips:
            if str(row.get("id")) in wanted:
                row["uploads"] = {**(row.get("uploads") if isinstance(row.get("uploads"), dict) else {}), platform: dict(entry)}
                row["at"] = now
                changed.append(row)
        if changed:
            save_clips(clips, path)
        return {"clip": changed, "missing": sorted(wanted - {str(r.get("id")) for r in changed})}


def with_missing_flags(clips: list[dict]) -> list[dict]:
    """The rows for the dashboard, each with `fileMissing: true` when its render file
    is no longer in the project's folder in out/, or `fileUrl` (to play it) when it is.
    Derived every time and NEVER written to clips.json. A row with no file or no project
    has nothing to compare."""
    from . import social_jobs
    sends, sends_at = social_jobs.states(), social_jobs.times()
    out = []
    for row in clips:
        row = dict(row)
        row.pop("fileMissing", None)
        row.pop("fileUrl", None)
        row.pop("thumbUrl", None)
        row.pop("thumbCut", None)
        row["uploadsView"] = uploads_of(row)                 # derived on every read, never stored
        row["sends"] = sends.get(row.get("id"), {})          # the same: what the publish queue says per platform
        row["sendsAt"] = sends_at.get(row.get("id"), {})
        if row.get("file") and (row.get("projectId") or is_folder_row(row)):
            f = row_file(row)
            if f is None:
                row["fileMissing"] = True
            elif url := file_url(f):
                row["fileUrl"] = url
                from . import thumbnail
                row["thumbCut"] = thumbnail.text_info(row.get("thumbText"), row.get("title"), row.get("hook"), ai=row.get("thumb"))[1]   # derived: the text is a cut of the title or hook
            jpg = row_file({**row, "file": str(Path(row["file"]).with_suffix(".jpg"))})     # made by render.write_thumbnail; it stays when only the video is deleted
            if jpg and (url := file_url(jpg)):
                row["thumbUrl"] = f"{url}&v={int(jpg.stat().st_mtime)}"           # v: a new card shows at once
                row.pop("thumbError", None)                   # a picture exists now: an old "no thumbnail" reason is stale
        out.append(row)
    return out


def scheduled_files(clips: list[dict] | None = None) -> tuple[set, set]:
    """What the schedule already points at: {(projectId, file)} and, for rows with no
    project, {file}."""
    pairs, loose = set(), set()
    for row in (clips if clips is not None else load_clips()):
        if not row.get("file"):
            continue
        if row.get("projectId"):
            pairs.add((row["projectId"], row["file"]))
        else:
            loose.add(row["file"])
    return pairs, loose


def add_file_row(title: str, file_name: str, project_id: str | None,
                 path: Path | None = None, lock: threading.Lock | None = None) -> tuple[str, bool]:
    """A Draft row for a render file that has none (named after the file). Never a
    second row for a file the schedule already has."""
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        for row in clips:
            if row.get("file") == file_name and (row.get("projectId") == project_id or not row.get("projectId")):
                return row["id"], False
        row = {"id": uuid.uuid4().hex[:8], "status": "Draft", "platform": "YouTube + TikTok",
               "title": title, "file": file_name, "at": int(time.time()),
               "createdAt": file_created(project_id, file_name) or int(time.time())}
        if project_id:
            row["projectId"] = project_id
        clips.append(row)
        save_clips(clips, path)
        return row["id"], True


MANUAL = "manual"                   # out/manual/: video files that were not rendered by klipian


MOTION = "motion"                   # out/motion/: videos rendered from the /remotion page (motion.py)
FOLDER_ROWS = (MANUAL, MOTION)      # the rows whose `fileFolder` says where the file is (they have no render project)


def manual_dir() -> Path:
    return Path(OUT_DIR) / MANUAL


def folder_dir(name: str) -> Path:
    """out/<name>/ of the current profile, for one of FOLDER_ROWS."""
    return Path(OUT_DIR) / name


def is_folder_row(row: dict) -> bool:
    """A row whose file sits in out/manual/ (chosen by hand) or out/motion/ (rendered from /remotion) rather than in a render project's folder."""
    return row.get("fileFolder") in FOLDER_ROWS and bool(row.get("file"))


def is_manual(row: dict) -> bool:
    """A row whose video was chosen by hand (fileFolder "manual"), not rendered from a project."""
    return row.get("fileFolder") == MANUAL and bool(row.get("file"))


def row_file(row: dict) -> Path | None:
    """The video file of a row on disk: out/manual/<file> or out/motion/<file> for those rows, else the render file."""
    if is_folder_row(row):
        f = folder_dir(row["fileFolder"]) / Path(row["file"]).name
        return f if f.is_file() else None
    return find_render_file(row.get("projectId"), row.get("file"))


def row_file_created(row: dict) -> int | None:
    """When the row's file was made (None: no file, or it is gone)."""
    if is_folder_row(row):
        f = row_file(row)
        if f is None:
            return None
        st = f.stat()
        return int(getattr(st, "st_birthtime", None) or st.st_mtime)
    return file_created(row.get("projectId"), row.get("file"))


def title_from_file(file_name: str) -> str:
    """A first title for a clip from its file name: '-' and '_' become spaces, spaces collapse,
    and when the name is all lowercase each word gets a capital; at most 100 characters."""
    import re
    text = " ".join(re.sub(r"[-_]+", " ", Path(str(file_name or "")).stem).split())
    if text == text.lower():
        text = " ".join(w[:1].upper() + w[1:] for w in text.split(" "))
    return text[:100].rstrip()


def find_render_file(project_id: str | None, file_name: str | None) -> Path | None:
    """The render file of a row on disk (out/<slug>.<projectId>/<file>), or None."""
    if not project_id or not file_name:
        return None
    try:
        for folder in OUT_DIR.glob(f"*.{project_id}"):
            f = folder / Path(file_name).name
            if f.is_file():
                return f
    except OSError:
        pass
    return None


def get_row(row_id: str, path: Path | None = None) -> dict | None:
    return next((dict(r) for r in load_clips(path) if str(r.get("id")) == str(row_id)), None)


def set_fields(row_id: str, fields: dict, path: Path | None = None,
               lock: threading.Lock | None = None) -> dict | None:
    """Change some columns of one row (and `at`), keeping everything else, `createdAt`
    included. Returns the row, or None when it is gone."""
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        for row in clips:
            if str(row.get("id")) == str(row_id):
                row.update(fields)
                row["at"] = int(time.time())
                save_clips(clips, path)
                return dict(row)
    return None


def created_of(row: dict) -> int:
    """The creation time a row without `createdAt` should get: its render file's,
    else the last time it was saved (`at`), else now."""
    return (row_file_created(row)
            or int(row.get("at") or 0) or int(time.time()))


def migrate_created(path: Path | None = None, lock: threading.Lock | None = None) -> tuple[int, int]:
    """Give every row that has no `createdAt` one (once; rows that have one are
    never touched). Only adds that column. Keeps a copy of the file as it was in
    clips.pre-created.json (written once). Returns (rows given the time of their
    file, rows given `at` or now)."""
    path = path or CLIPS_PATH
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        from_file = from_at = 0
        for row in clips:
            if row.get("createdAt"):
                continue
            made = row_file_created(row)
            if made:
                from_file += 1
            else:
                from_at += 1
            row["createdAt"] = made or int(row.get("at") or 0) or int(time.time())
        if from_file or from_at:
            backup = path.with_name("clips.pre-created.json")
            if path.is_file() and not backup.exists():
                backup.write_bytes(path.read_bytes())
            save_clips(clips, path)
        return from_file, from_at


TRASH_PATH = SCHEDULE_DIR / "clips.trash.json"
TRASH_KEEP = 200


def _load_trash(path: Path) -> list[dict]:
    if not path.is_file():
        return []
    try:
        data = json.loads(read_text(path))
        return data.get("row", []) if isinstance(data, dict) else []
    except (OSError, ValueError):
        return []


def _save_trash(rows: list[dict], path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    tmp = path.with_suffix(".tmp")
    tmp.write_text(json.dumps({"row": rows[-TRASH_KEEP:]}, ensure_ascii=False, indent=2), encoding="utf-8")
    replace_file(tmp, path)


def delete_rows(ids: list, path: Path | None = None, lock: threading.Lock | None = None,
                trash: Path | None = None, keep: bool = True) -> list[str]:
    """Delete rows in ONE save, and keep each deleted row (all its columns, and where
    it stood) in clips.trash.json, so a delete can be undone -- from the page's
    "Undo" now, or by hand later, even when the tab was closed. Returns the ids
    that were deleted. `keep=False` skips the trash: for a row that holds nothing
    (a "+ New clip" nobody filled in), which has nothing to undo."""
    wanted = {str(i) for i in ids}
    path = path or CLIPS_PATH
    trash = trash or (path.parent / "clips.trash.json")
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        gone, kept = [], []
        for index, row in enumerate(clips):
            if str(row.get("id")) in wanted:
                gone.append({"row": row, "index": index, "deletedAt": int(time.time())})
            else:
                kept.append(row)
        if gone:
            if keep:
                _save_trash(_load_trash(trash) + gone, trash)    # first: a failure here deletes nothing
            save_clips(kept, path)
        return [g["row"]["id"] for g in gone]


def restore_rows(ids: list, path: Path | None = None, lock: threading.Lock | None = None,
                 trash: Path | None = None) -> list[dict]:
    """Put deleted rows back exactly as they were (every column, `createdAt`
    included) at the place they stood. A row whose id is back already is left
    alone. Returns the rows restored."""
    wanted = [str(i) for i in ids]
    path = path or CLIPS_PATH
    trash = trash or (path.parent / "clips.trash.json")
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        bin_ = _load_trash(trash)
        have = {str(r.get("id")) for r in clips}
        back = []
        for rid in wanted:
            entry = next((e for e in reversed(bin_) if str(e["row"].get("id")) == rid), None)
            if entry is None:
                continue
            bin_.remove(entry)
            if rid in have:
                continue
            clips.insert(min(int(entry.get("index", len(clips))), len(clips)), entry["row"])
            have.add(rid)
            back.append(entry["row"])
        if back:
            save_clips(clips, path)
            _save_trash(bin_, trash)
        return back


STATUSES = ("Draft", "Ready", "Scheduled", "Posted", "Discarded")


def bulk_update(ids: list, status: str, date: str = "", time_: str = "",
                path: Path | None = None, lock: threading.Lock | None = None,
                overwrite: bool = False) -> dict:
    """Set the status of many rows in ONE save. When `date` is given it fills the
    upload date (and `time_`, the time) of those rows that have NO date yet: a row
    that already has one keeps both -- unless `overwrite` is true (Mark as Posted: when
    it went live), which gives EVERY row that date and time. Nothing else about a row changes -- `createdAt`
    in particular is kept. Raises ValueError for a status or date nobody can use.
    Returns {"clip": [the rows as saved], "dated": n, "kept": n (had a date), "missing": [ids]}."""
    import re
    if status not in STATUSES:
        raise ValueError(f"status must be one of {', '.join(STATUSES)}")
    if date and not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
        raise ValueError("date must be YYYY-MM-DD")
    if time_ and not re.fullmatch(r"\d{2}:\d{2}", time_):
        raise ValueError("time must be HH:MM")
    wanted = {str(i) for i in ids}
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        changed, dated, kept = [], 0, 0
        now = int(time.time())
        for row in clips:
            if str(row.get("id")) not in wanted:
                continue
            row["status"] = status
            if date:
                if overwrite:
                    row["date"], row["time"] = date, time_
                    dated += 1
                elif (row.get("date") or "").strip():
                    kept += 1
                else:
                    row["date"] = date
                    if time_:
                        row["time"] = time_
                    dated += 1
            row["at"] = now
            changed.append(row)
        if changed:
            save_clips(clips, path)
        found = {str(r.get("id")) for r in changed}
        return {"clip": changed, "dated": dated, "kept": kept, "missing": sorted(wanted - found)}


def set_schedules(items: list, path: Path | None = None, lock: threading.Lock | None = None) -> dict:
    """Set the upload date and time of many rows in ONE save: items = [{id, date, time}]. Both
    fields are written together (the same two fields as the table and Detail); nothing else about
    a row changes. Raises ValueError for a date or time nobody can use. Returns
    {"clip": [the rows as saved], "missing": [ids]}."""
    import re
    wanted: dict[str, tuple[str, str]] = {}
    for it in items:
        if not isinstance(it, dict):
            raise ValueError("each row needs an id, a date and a time")
        date, time_ = str(it.get("date") or ""), str(it.get("time") or "")
        if not re.fullmatch(r"\d{4}-\d{2}-\d{2}", date):
            raise ValueError("date must be YYYY-MM-DD")
        if not re.fullmatch(r"\d{2}:\d{2}", time_):
            raise ValueError("time must be HH:MM")
        wanted[str(it.get("id"))] = (date, time_)
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        changed, now = [], int(time.time())
        for row in clips:
            pair = wanted.get(str(row.get("id")))
            if pair is None:
                continue
            row["date"], row["time"] = pair
            row["at"] = now
            changed.append(row)
        if changed:
            save_clips(clips, path)
        return {"clip": changed, "missing": sorted(set(wanted) - {str(r.get("id")) for r in changed})}


def description(post: dict | None, credit_lines: str = "") -> str:
    """The block pasted under an upload: caption, hashtags and the source credit,
    each only if there is one, with a blank line between. The Render screen's
    "Copy description" builds the same text (post.js, postDescription)."""
    p = post or {}
    return "\n\n".join(x for x in (
        (p.get("caption") or "").strip(),
        " ".join(p.get("hashtags") or []),
        (credit_lines or "").strip()) if x)


def upsert_render(*, project_id: str, result_id: str, title: str, file_name: str,
                  post: dict | None, credit_lines: str, hook: str = "", thumb: str = "",
                  path: Path | None = None, lock: threading.Lock | None = None) -> tuple[str, bool]:
    """Make or update the schedule row of a finished render. Returns (row id,
    whether the row is new). Rows are found by project id + result id."""
    block = description(post, credit_lines)
    wanted = {
        "title": ((post or {}).get("title") or title or "").strip(),
        # One line: the dashboard's cell for it is a single-line field.
        "episode": " / ".join(l for l in (credit_lines or "").splitlines() if l.strip()),
        "description": block,
        "tiktokCaption": block,
        "hook": " ".join(str(hook or "").split()),        # the clip's own line (an exact quote): the thumbnail text uses it
        "thumb": " ".join(str(thumb or "").split()),      # the AI's own thumbnail text (thumbText stays the person's)
    }
    with (lock or CLIPS_LOCK):
        clips = load_clips(path)
        row = next((c for c in clips if c.get("projectId") == project_id
                    and c.get("resultId") == result_id), None)
        created = row is None
        if created:
            row = {"id": uuid.uuid4().hex[:8], "status": "Draft", "platform": "YouTube + TikTok",
                   "projectId": project_id, "resultId": result_id,
                   # Stable: made once, never changed by edits or a render again.
                   "createdAt": file_created(project_id, file_name) or int(time.time())}
            clips.append(row)
        row["file"] = file_name                       # always the newest render
        # The hashtag list is kept on the row, apart from the description: where the tags go
        # on YouTube (title and/or description) is decided at upload (hashtags.py). Like the
        # text columns: only while the row has none (a person's edit stays).
        if (post or {}).get("hashtags") and not row.get("hashtags"):
            row["hashtags"] = list(post["hashtags"])
        for key, value in wanted.items():
            if value and not (row.get(key) or "").strip():
                row[key] = value
        row.setdefault("createdAt", created_of(row))   # a row from before the column
        row["at"] = int(time.time())
        save_clips(clips, path)
        return row["id"], created
