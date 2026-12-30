"""Durable local publishing. Never retry an ambiguous provider result automatically."""
import math
import secrets
import threading
import time
from datetime import datetime

from . import paths, schedule, social
from .ffmpeg_tools import probe
from .social import Problem

QUEUE = "social-jobs"
LOCK = threading.RLock()
RUN = secrets.token_hex(16)
WAKE = threading.Event()
SECONDS = {"facebook": (3, 90), "instagram": (3, 900)}      # Reel length each API accepts; TikTok's comes from the account


def key(clip, platform):
    social.provider(platform)
    return platform + "/" + clip


def video(clip, platform):
    row = schedule.get_row(clip)
    if not row or not row.get("file"):
        raise Problem("Choose a clip with a video.")
    if schedule.uploads_of(row)[platform]["state"] != "none":
        raise Problem("Already marked uploaded or scheduled. Check the platform before clearing that mark.")
    file = schedule.row_file(row)
    if not file or not file.resolve().is_relative_to(paths.profile_dir().resolve() / "out") or file.suffix.lower() != ".mp4":
        raise Problem("A local MP4 in this profile's output folder is required.")
    stat = file.stat()
    return file, [str(file), stat.st_size, stat.st_mtime_ns]


def jobs():
    items = social.read(QUEUE)
    for j in items.values():
        if j["state"] == "running" and j.get("run") != RUN:
            j.update(state="failed", message="Interrupted. Check the platform before retrying.")
    return items


def states():
    """{clip: {platform: state}} of every send, for the Library's status column."""
    out = {}
    for j in jobs().values():
        out.setdefault(j["clip"], {})[j["platform"]] = j["state"]
    return out


def times():
    """{clip: {platform: epoch seconds}} of the sends still waiting: the date the Library shows for them."""
    out = {}
    for j in jobs().values():
        if j["state"] == "queued" and j.get("when"):
            out.setdefault(j["clip"], {})[j["platform"]] = j["when"]
    return out


def view(clip):
    with LOCK:
        marks = schedule.uploads_of(schedule.get_row(clip) or {})
        # A published job whose FB/IG/TT mark was cleared is history: the clip may be sent again.
        return {j["platform"]: {k: j.get(k) for k in ("state", "message", "when", "remote", "target")}
                for j in jobs().values() if j["clip"] == clip
                and not (j["state"] == "done" and marks[j["platform"]]["state"] == "none")}


def enqueue(req):
    clip, platform = req["clip"], req["platform"]
    ident = key(clip, platform)
    target = req["target"]
    social.account(platform, target)
    file, stamp = video(clip, platform)
    if req.get("stamp") != [stamp[1], str(stamp[2])]:
        raise Problem("Video changed. Reopen Publish.")
    media = probe(file)
    if not media.width or not media.height:
        raise Problem("The MP4 needs a video track.")
    duration = media.duration
    low, high = SECONDS.get(platform, (0, math.inf))
    if not low <= duration < high + 1:      # + 1: audio padding makes a 90 s render a little longer
        raise Problem(f"{platform.capitalize()} Reels must be {low} to {high} seconds. This video is {duration:.0f} seconds.")
    when = float(req.get("when") or 0)
    if when and (not math.isfinite(when) or when <= time.time()):
        raise Problem("Choose a future time.")
    direct = platform == "tiktok" and req.get("direct") is True
    if direct and (not req.get("privacy") or not social.status()["tiktok"]["direct"] or req.get("consent") is not True):
        raise Problem("Enable Direct Post, choose privacy and confirm consent.")
    caption = req.get("caption", "")
    if not isinstance(caption, str) or len(caption) > 2200 or duration <= 0:
        raise Problem("Check video duration and caption (max 2200 characters).")
    with LOCK:
        items = jobs()
        if items.get(ident, {}).get("state", "done") != "done":     # done: video() above saw its mark was cleared
            raise Problem("This clip already has a job on that platform.")
        items[ident] = dict(clip=clip, platform=platform, target=target, stamp=stamp, duration=duration,
                            caption=caption, when=when, direct=direct, privacy=req.get("privacy"),
                            interactions=req.get("interactions", []),
                            state="queued", message="Scheduled locally" if when else "Queued")
        social.save(QUEUE, items)
    WAKE.set()
    return view(clip)


def process(ident):
    with LOCK:
        items = jobs()
        job = items.get(ident)
        if not job or job["state"] != "queued" or job["when"] > time.time():
            return
        job.update(state="running", run=RUN, message="Checking account")
        social.save(QUEUE, items)

    def progress(message, remote="", state="running"):
        with LOCK:
            items = jobs()
            if ident not in items:
                return
            items[ident].update(state=state, message=message)
            if remote:
                items[ident]["remote"] = remote
            social.save(QUEUE, items)

    try:
        platform = job["platform"]
        a = social.account(platform, job["target"])
        file, stamp = video(job["clip"], platform)
        if stamp != job["stamp"]:
            raise Problem("Video changed since scheduling. Review the new file.")
        upload = social.upload_tiktok if platform == "tiktok" else social.upload_meta
        with file.open("rb") as stream:
            remote = upload(job, stream, a, progress)
        if platform == "tiktok" and not job["direct"]:
            progress("Sent to your TikTok inbox. After posting it, set its TikTok status in the Library.", remote, "inbox")
        else:
            now = datetime.now()
            schedule.mark_uploads([job["clip"]], platform, "done", now.strftime("%Y-%m-%d"), now.strftime("%H:%M"))
            progress("Published", remote, "done")
    except Problem as exc:
        progress(str(exc), state="failed")
    except Exception:
        progress("Could not confirm publication. Check the platform before retrying.", state="failed")


def worker():
    while True:
        WAKE.clear()
        root = paths.workspace_dir() / "profiles"
        for queue in root.glob("*/secrets/social-jobs.json"):
            pid = queue.parent.parent.name
            if not paths.valid_profile_id(pid) or pid in (paths.ADMIN, paths.GUEST):
                continue
            paths.set_profile(pid)
            try:
                with LOCK:
                    due = [k for k, j in jobs().items() if j["state"] == "queued" and j["when"] <= time.time()]
                for ident in due:
                    process(ident)
            except (OSError, KeyError, ValueError):
                continue
        WAKE.wait(5)


def handle(req):
    action = req["action"]
    name = req.get("provider")
    if action == "status":
        return social.status()
    if action == "check":
        return social.check_connection(name)
    if action == "begin":
        return social.begin(name, req)
    if action == "finish":
        return social.finish(name, req["redirect"])
    if action == "select":
        return social.select_page(req)
    if action == "disconnect" and name in ("meta", "tiktok"):
        with LOCK, social.LOCK:
            if any(social.provider(j["platform"]) == name and j["state"] in ("running", "queued") for j in jobs().values()):
                raise Problem("Cancel scheduled uploads and wait for running jobs before disconnecting.")
            social._pending.pop((paths.profile_dir(), name), None)
            social.save("social-" + name, {})
        return social.status()
    if action == "creator":
        return social.creator(social.account("tiktok", req["target"]))
    if action == "publish":
        return enqueue(req)
    if action not in ("clear", "jobs", "prepare"):
        raise Problem("Unknown action.")
    clip = req["clip"]
    if action == "clear":
        ident = key(clip, req["platform"])
        with LOCK:
            items = jobs()
            if items.get(ident, {}).get("state") not in ("queued", "failed", "inbox"):
                raise Problem("Cannot cancel a running or published upload.")
            del items[ident]
            social.save(QUEUE, items)
    if action == "prepare":
        _, stamp = video(clip, req["platform"])
        # Nanoseconds exceed JavaScript's integer precision.
        return {"stamp": [stamp[1], str(stamp[2])]}
    return view(clip)
