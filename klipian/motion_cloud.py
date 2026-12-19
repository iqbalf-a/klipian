"""One small tracked announcement per cloud topic. Only Motion's Videos endpoint consumes these."""
import argparse
import logging
from pathlib import Path

from . import motion, motion_register, paths, profiles


def inbox() -> Path:
    return motion.videos_root().parent / "cloud-topics"


def announce(slug: str, profile: str | None = None) -> Path:
    """Called in the producing checkout. Never publish a workspace path, WAV or credential."""
    if not motion.FOLDER_SLUG.fullmatch(slug):
        raise ValueError("Invalid video slug")
    file = inbox() / (slug + ".json")
    old = motion._read(file, {})
    if profile is None and isinstance(old, dict):
        profile = old.get("profile")
    if profile is not None and (not paths.valid_profile_id(profile) or profile in (paths.GUEST, paths.ADMIN)):
        raise ValueError("Invalid profile id")
    video = motion.videos_root() / slug
    if video.exists():
        motion.folder_story_path(slug)
        if not (video / "index.tsx").is_file():
            raise ValueError("Video folder is incomplete")
        stage = "video"
    elif (inbox().parent / "stories" / file.name).is_file():
        stage = "story"
    else:
        raise ValueError("Missing story")
    motion._write(file, {"profile": profile, "stage": stage})
    return file


def _sync_one(file: Path, receipt: Path, projects: list[dict]) -> bool | None:
    slug = file.stem
    item = motion._read(file, None)
    if not isinstance(item, dict) or "profile" not in item or item.get("stage") not in ("story", "video"):
        return
    done = motion._read(receipt, {})
    video = item["stage"] == "video"
    if not isinstance(done, dict) or (done and (done.get("stage") != "story" or not video)):
        return
    profile = done["profile"] if done else item["profile"]
    if profile is not None and (not paths.valid_profile_id(profile) or profile in (paths.GUEST, paths.ADMIN)):
        return
    # The profile is a storage preference. Videos is shared by all named profiles.
    # Never recreate a deleted first-stage project in a different workspace.
    if not done and not profiles.exists(profile):
        profile = profiles.motion_home() or paths.current_profile()
    if profile in (paths.GUEST, paths.ADMIN) or not profiles.exists(profile):
        return
    token = paths.set_profile(profile)
    try:
        existing = next((p for p in projects if p["composition"] == slug), None)
        if existing:
            # Manual registration or a move wins, including any local title, voice and render.
            motion._write(receipt, {"profile": existing["profile"], "stage": "video"})
            return
        if done:
            # Deletion, a move, or a local edit wins over the second stage.
            previous = next((p for p in projects if p["profile"] == profile and p["id"] == done["id"]), None)
            if not previous or previous["composition"] or previous["status"] != "story" or (
                    motion._story_hash(motion.story_of(done["id"])) != done["hash"]):
                motion._write(receipt, {"profile": profile, "stage": "video"})
                return
            if motion.is_busy(done["id"]):
                return
        if video:
            source = motion.folder_story_path(slug)
            if not (source.parent / "index.tsx").is_file():
                return
        else:
            source = inbox().parent / "stories" / file.name
            if source.is_symlink() or not source.is_file():
                return
        story = motion._read(source, None)
        if not isinstance(story, dict) or not motion.validate_story(story).get("ok"):
            return
        topic = (story.get("titles") or [slug])[0]
        if done:
            # Promote only our untouched first-stage project. Deletion is permanent.
            pid = done["id"]
            p = motion.load(pid)
            if p.get("render") or (p.get("title") and p["title"] not in story.get("titles", [])):
                motion._write(receipt, {"profile": profile, "stage": "video"})
                return
        else:
            names = {motion_register._norm(x) for x in [story.get("question"), *story.get("titles", [])] if x}
            match = next((p for p in projects if p["profile"] == profile and not p["composition"]
                          and motion_register._norm(p["topic"]) in names), None)
            if match and (match["hasStory"] or match["status"] != "draft"):
                # A local story is not ours to replace.
                motion._write(receipt, {"profile": profile, "stage": "video"})
                return
            pid = match["id"] if match else motion_register.create_for_story(topic, story)
        p = motion._accept(pid, story)
        if video:
            motion_register.attach_folder(p, slug, source)
        motion._write(receipt, {"profile": profile, "stage": item["stage"], "id": pid,
                                "hash": motion._story_hash(story)})
        return True
    finally:
        paths._profile.reset(token)


def videos() -> list[dict]:
    """Check newly pulled topics on refresh, including while the server stays open."""
    if paths.current_profile() in (paths.GUEST, paths.ADMIN) or not inbox().is_dir() or inbox().is_symlink():
        return motion.list_all_projects()
    with motion._LOCK:
        rows = motion.list_all_projects()
        for file in sorted(inbox().glob("*.json")):
            if file.is_symlink() or not motion.FOLDER_SLUG.fullmatch(file.stem):
                continue
            receipt = paths.workspace_dir() / ".motion-cloud" / file.name
            try:
                if _sync_one(file, receipt, rows):
                    rows = motion.list_all_projects()
            except (OSError, ValueError, TypeError, KeyError, motion.MotionError) as exc:
                logging.warning("Motion cloud topic %s: %s", file.stem, exc)
        return rows


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("slug")
    parser.add_argument("--profile")
    args = parser.parse_args()
    print(announce(args.slug, args.profile))
