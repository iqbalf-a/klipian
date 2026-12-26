"""Print the Khusus brief for one topic (the /create skill, locally or in a cloud checkout). With no flag it is the defaults: 40 s, loop, no
sting (B132), the three voice apps, the music bed suggested for the topic (motion.suggest_music). The flags are the tokens of the -create command (the page writes them too: motion_brief.short_command):
python -m klipian.motion_brief_cli [--profile ID] [--look iso|2d|text|ricks|blocky|horor|mini] [--duration 30|40|45|60|100|15-180] [--no-loop] [--no-sting | --sting WORDS] [--direct] [--dongeng | --kisah] [--voice a,b] [--music id] [--notes text] "gurita punya tiga jantung".
The sting is off by default in every look (B132); --sting WORDS (the -create token `sting="<the words>"`) turns it on with those words. Without --look the look is 2d (B138: the agent never chooses it). A wrong value is refused with the page's own message. The brief is the agent one (no chat fallback, no chat mode, no narration or page steps: the skill's own answer replaces them). It only prints; it writes nothing."""
import argparse
import os
import sys

from . import motion, motion_brief, paths, profiles

DURATION = 40
RICKS_DURATION = 60


def brief_for(topic: str, look: str | None = None, duration: int | None = None, loop: bool = True, sting: bool | str | None = None,
              voice: list[str] | None = None, music: str | None = None, notes: str = "", direct: bool = False, dongeng: bool = False, kisah: bool = False,
              profile: str | None = None) -> str:
    if duration is None:
        duration = RICKS_DURATION if look == "ricks" else DURATION          # a ricks story needs room (B50)
    if look == "ricks" and duration < 45:
        raise motion.MotionError("duration", "duration: a ricks story is 45 seconds or longer, never 30 or 40 (B50).")
    words = sting.strip() if isinstance(sting, str) else ""
    if sting is True or (isinstance(sting, str) and not words):
        raise motion.MotionError("options", 'sting: give its words, e.g. --sting "Cek yuk!" (the -create token sting="<the words>").')
    sting = bool(words)                         # opt-in in every look (B132); ricks never had it unless asked (B46 l)
    options = {"kind": "khusus", "loop": loop, "sting": sting, "stingWords": words, "direct": direct, "story": "kisah" if kisah else "dongeng" if dongeng else "fakta", "music": motion.suggest_music(topic) if music in (None, "auto") else music}
    if voice:
        options["voiceTargets"] = voice
    motion.normalize_options(options)           # a wrong voice app or music is refused here, with the same message as the page
    if not motion.valid_duration(duration):         # same rule as the page: the quick choices or any whole number of seconds in range
        raise motion.MotionError("duration", motion.duration_error())
    home = None if (paths._profile.get() or os.environ.get("KLIPIAN_PROFILE")) else profiles.motion_home()
    token = paths.set_profile(profile or home) if profile or home else None        # the hashtag rule of the profile the video goes to (audit-005 #18)
    try:
        return motion_brief.build_brief({"topic": topic.strip(), "duration": duration, "notes": notes.strip(), "options": options, "look": look, "agent": True})
    finally:
        if token is not None:
            paths._profile.reset(token)


def main(argv: list[str] | None = None) -> None:
    ap = argparse.ArgumentParser(prog="python -m klipian.motion_brief_cli", description=__doc__.split("\n")[0])
    ap.add_argument("--profile", type=str, help="Selected profile ID for editorial rules and settings")
    ap.add_argument("--look", choices=motion_brief.LOOKS)
    ap.add_argument("--duration", type=int, default=None, help="30, 40, 45, 60, 100 or any whole number of seconds from 15 to 180 (missing: 40; 60 for --look ricks, which is never under 45)")
    ap.add_argument("--no-loop", action="store_true")
    ap.add_argument("--no-sting", action="store_true")
    ap.add_argument("--sting", metavar="WORDS", default=None, help="the sting's words, off by default (B132): the -create token sting=\"<the words>\"")
    ap.add_argument("--direct", action="store_true", help="the hook goes straight into the topic, no 'Kenapa ...' opener (always so for ricks)")
    ap.add_argument("--dongeng", action="store_true", help="a made-up everyday story carried by one true fact (B47)")
    ap.add_argument("--kisah", action="store_true", help="a real sourced story with a twist (B49)")
    ap.add_argument("--voice", help="comma list of: " + ", ".join(motion.VOICE_TARGETS))
    ap.add_argument("--music", help="one of: auto, " + ", ".join(motion.MUSIC_TRACKS))
    ap.add_argument("--notes", default="")
    ap.add_argument("topic", nargs="+")
    a = ap.parse_args(argv)
    if a.profile is not None and not paths.valid_profile_id(a.profile):
        ap.error("invalid profile id")
    topic = " ".join(a.topic)
    if not topic.strip():
        ap.error("the topic is empty")
    try:
        text = brief_for(topic, a.look, a.duration, not a.no_loop, None if a.no_sting else a.sting, a.voice.split(",") if a.voice else None, a.music, a.notes, a.direct, a.dongeng, a.kisah, a.profile)
    except motion.MotionError as exc:
        ap.error(str(exc))
    sys.stdout.reconfigure(encoding="utf-8")
    print(text)


if __name__ == "__main__":
    main()
