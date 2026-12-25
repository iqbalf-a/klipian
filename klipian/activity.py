"""What is running in the background for one profile, for the topbar's "N running" indicator (GET /api/jobs/active).

It only reads the job registries the work already writes to: jobs.JOBS (render, transcribe, speakers), motion._JOBS
(Motion stills, voice, render), ytdl._JOBS (YouTube downloads) and claude_api._JOBS (Claude finding clips). Each is
copied under its own lock, so a worker thread changing it cannot break the summary."""
from __future__ import annotations

from . import claude_api, jobs, motion, paths, profiles, social_jobs, youtube, ytdl

LIVE = ("queued", "running", "waiting")
MOTION_KIND = {"render": "Motion render", "preview": "Motion stills", "preview-video": "Motion preview", "voice": "Motion voice"}


def _pct(v) -> int | None:
    try:
        return max(0, min(100, int(round(float(v)))))
    except (TypeError, ValueError):
        return None


def _clips(t: dict) -> list[dict]:
    if t.get("mirror"):                                      # one clip of a batch: the batch itself is listed
        return []
    if t.get("items"):                                       # a batch of Results
        i = min(int(t.get("index") or 0), len(t["items"]) - 1)
        label = f"{t.get('current') or 'Results'} ({i + 1} of {len(t['items'])})"
        return [{"kind": "Render", "label": label, "percent": _pct(t["items"][i].get("percent")), "href": "/"}]   # the clip on now
    if "turns" in t:
        return [{"kind": "Speakers", "label": t.get("video") or "finding who speaks", "percent": _pct(t.get("percent")), "href": "/"}]
    if "key" in t:
        return [{"kind": "Transcribe", "label": t.get("video") or "a video", "percent": _pct(t.get("percent")), "href": "/"}]
    if "total" in t:
        return [{"kind": "Render", "label": t.get("current") or f"{t.get('total')} clip(s)", "percent": _pct(t.get("percent")), "href": "/"}]
    return []


def running(profile: str | None = None) -> list[dict]:
    """The profile's live jobs: [{kind, label, state, percent (0-100 or None), href}], oldest first as each registry keeps them."""
    pid = profile or paths.current_profile()
    out: list[dict] = []
    with jobs.LOCK:
        live = [dict(t) for t in jobs.JOBS.values() if t.get("state") in LIVE and t.get("profile") == pid]
    for t in live:
        out += [{**x, "state": t["state"]} for x in _clips(t)]
    with motion._JLOCK:
        mo = [dict(t) for t in motion._JOBS.values() if t.get("state") in LIVE and t.get("profile") == pid]
    for t in mo:
        try:
            topic = str(motion.load(str(t.get("id"))).get("topic") or t.get("id"))
        except motion.MotionError:
            topic = str(t.get("id"))
        out.append({"kind": MOTION_KIND.get(t.get("kind"), "Motion"), "label": topic, "state": t["state"],
                    "percent": _pct(t.get("percent")), "href": "/create-motion"})
    with ytdl._JOBS_LOCK:
        dl = [dict(t) for t in ytdl._JOBS.values() if t.get("state") in LIVE and t.get("profile") == pid]
    for t in dl:
        out.append({"kind": "Download", "label": t.get("title") or t.get("videoId") or "a YouTube video", "state": t["state"],
                    "percent": _pct(t.get("percent")), "href": "/sources"})
    with claude_api._LOCK:
        cl = [dict(t) for t in claude_api._JOBS.values() if t.get("state") in LIVE and t.get("profile") == pid]
    for t in cl:
        out.append({"kind": "Claude", "label": t.get("message") or "finding clips", "state": t["state"], "percent": None, "href": "/"})
    return out


def busy() -> list[str]:
    """What a restart would cut off, in EVERY profile, uploads included (["Render", "YouTube upload", ...]); empty when it is safe."""
    out: list[str] = []
    before = paths._profile.get()
    try:
        for pid in [p["id"] for p in profiles.list_profiles()] + [paths.GUEST]:
            paths.set_profile(pid)
            out += [j["kind"] for j in running(pid)]
            out += ["Social upload" for j in social_jobs.jobs().values() if j["state"] == "running"]
    finally:
        paths.set_profile(before)
    with youtube._UPLOAD_LOCK:
        out += ["YouTube upload"] * len(youtube._BUSY_ROWS | {(p, "") for p in youtube._BULK_ACTIVE})
    return out
