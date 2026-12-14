"""Put a finished video folder on the Motion page: python -m klipian.motion_register <slug> [--wav FILE] [--workspace DIR] [--videos DIR] [--profile ID]
The /create skill runs it after the push, from ian's checkout, so the video shows up in /create-motion with the story taken (and the voice, when a wav is given)
without the steps "choose the folder" and "load the story". The folder is read from --videos (the worktree's remotion/videos, which holds the new video before
ian pulls); the project is written into --workspace (ian's workspace/). A project that already uses the slug is reused, in whatever profile it is kept (B138), and so is one made by hand for the same topic (the same text, or the topic the slug was made from; no folder, a draft or a story, not rendered): the video goes into it. No such topic: a new project is made."""
import argparse
import json
import sys
from pathlib import Path

from . import motion, paths

NO_HOME = ("no profile takes new -create videos: tick \"New -create videos go here\" in one profile's settings (Motion videos), "
           "or pass --profile")                       # B138 d: one profile takes them all; which one is a setting, never a name in the code


def home_profile(profile: str | None = None) -> str:
    """--profile, else the profile marked in its settings, else the only profile; refused when none of these names an existing profile."""
    from . import profiles
    home = profile or profiles.motion_home()
    if not home:
        raise motion.MotionError("profile", NO_HOME)
    if not profiles.exists(home) or home in (paths.GUEST, paths.ADMIN):
        raise motion.MotionError("profile", f'there is no profile "{home}" to put the video in: make it on the Profiles page, or pass --profile')
    return home


def _norm(t) -> str:
    return " ".join(str(t or "").lower().split())


def slug_of_topic(topic: str, slug: str) -> bool:
    """True when the brief made `slug` from this project topic (the same cut as motion_brief.video_slug, a "-2" suffix allowed): a stage-1 story may
    rename the topic (ian 2026-12-04: "Ibu Kos" became "Juragan Kos", so the title match missed it and a second project was made)."""
    base = motion._slug(topic)[:30].strip("-")
    if slug == base:
        return True
    head, _, n = slug.rpartition("-")
    return n.isdigit() and head == base[:30 - len(n) - 1].strip("-")


def register(slug: str, wav: str | None = None, profile: str | None = None) -> dict:
    """Creates (or finds) the Motion project of remotion/videos/<slug>/ in the current workspace. Returns {id, created, voice, profile}.
    The project is looked for in EVERY profile (B138: one Motion list, so a topic made in another profile is worked in, never made twice);
    a new one goes to `profile`, else to the profile marked for new -create videos in its settings, else the only profile (home_profile)."""
    from . import profiles
    story_file = motion.folder_story_path(slug)                          # the same checks as "Load the story from the folder"
    story = json.loads(story_file.read_text(encoding="utf-8"))
    look = story.get("look") or "auto"
    home = profile or profiles.motion_home() or ""
    meta = {}
    try:
        meta = json.loads((story_file.parent / "meta.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        pass
    titles = story.get("titles") or []
    topic = str(meta.get("title") or (titles[0] if titles else "") or slug)
    names = {_norm(x) for x in (topic, story.get("question"), *titles) if x}
    reader = home or next((m["id"] for m in profiles.list_profiles()), None) or home_profile(profile)
    token = paths.set_profile(reader)                                     # read as a named profile, never as the Guest (whose list is its own only)
    try:
        everywhere = motion.list_all_projects()
    finally:
        paths._profile.reset(token)
    found = next((p for p in everywhere if (p.get("composition") or p.get("slug")) == slug), None)
    # ian 2026-11-29: a project he made by hand for the same topic (no folder yet, not rendered) is worked in, never duplicated; none: a new one
    empty = [p for p in everywhere if not (p.get("composition") or p.get("slug")) and p.get("status") in ("draft", "story") and (_norm(p.get("topic")) in names or slug_of_topic(p.get("topic", ""), slug))]
    hand = max(empty, key=lambda p: p.get("created") or 0) if empty and not found else None
    where = (found or hand or {}).get("profile") or home
    if not (found or hand):
        home = home_profile(profile)
    token = paths.set_profile(where)
    try:
        take = found.get("folderTake") or {} if found else {}
        if found and (take.get("slug"), take.get("hash")) == (slug, motion._file_hash(story_file)):
            pid, created = found["id"], False
        elif found:                                                        # the story was revised: the project takes the new one, else a voice of the new script is matched to the old beats
            pid, created = found["id"], False
            with motion._LOCK:
                motion._accept(pid, story)
                p = motion.load(pid)
                p["folderTake"] = {"slug": slug, "hash": motion._file_hash(story_file), "at": int(__import__("time").time())}
                motion.save(p)
        else:
            seconds = float(story.get("duration") or 0)
            duration = min(motion.DURATIONS, key=lambda d: abs(d - seconds))   # ricks runs 45 to 60 s and need not be exactly a length of the list
            options = {"kind": "khusus", "look": look if look in motion.LOOK_CHOICES else "auto", "loop": True, "sting": any(b.get("kind") == "sting" for b in story.get("beats") or []),
                       "music": (story.get("music") or {}).get("track") or "auto"}
            try:
                motion.normalize_options(options)
            except motion.MotionError:
                options["music"] = "auto"
            pid = hand["id"] if hand else motion.create(topic, duration, options=options)["id"]
            with motion._LOCK:                                            # taken like take_folder, without its length check (a ricks story lasts what its voice lasts)
                motion._accept(pid, story)
                p = motion.load(pid)
                p["composition"] = slug
                p["folderTake"] = {"slug": slug, "hash": motion._file_hash(story_file), "at": int(__import__("time").time())}
                motion.save(p)
            created = True
        voice = None
        if wav:
            voice = motion.import_voice(pid, source=Path(wav))
        return {"id": pid, "created": created, "voice": bool(voice), "profile": where}
    finally:
        paths._profile.reset(token)


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(prog="python -m klipian.motion_register", description=__doc__.split("\n")[0])
    ap.add_argument("slug")
    ap.add_argument("--wav", default=None, help="the voice file (look ricks): imported as the video's narration")
    ap.add_argument("--workspace", default=None, help="the workspace to write into (default: workspace/ of this checkout)")
    ap.add_argument("--videos", default=None, help="the remotion/videos folder that holds the video (default: this checkout's)")
    ap.add_argument("--profile", default=None, help="the profile of a NEW project (default: the profile marked in its settings, B138); a project found in any profile stays there")
    a = ap.parse_args(argv)
    if a.workspace:
        paths.use_workspace(a.workspace)
    if a.videos:
        motion.VIDEOS_ROOT = Path(a.videos)
    try:
        r = register(a.slug, a.wav, a.profile)
    except motion.MotionError as e:
        sys.exit(f"motion_register: {e}")
    print(f'{"made" if r["created"] else "found"} motion project {r["id"]} in profile {r["profile"]}' + (" (voice imported)" if r["voice"] else ""))


if __name__ == "__main__":
    main()
