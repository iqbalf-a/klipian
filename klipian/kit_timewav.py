"""The klipian kit for an AI outside the repo: word times from the voice (a wav), with the Python standard library only.

    python timewav.py <story.json> <voice.wav> <out-folder>

writes `<out-folder>/story.voiced.json` (the voice-timed story: every beat starts at its first word, lasts to the next beat's first word, the word times
inside) and `<out-folder>/words.json` (the flat word list `[{"w","a","b"}]`, what klipian's ricks videos read). There is no speech recogniser here: the
speech span comes from the loudness of the wav, each beat boundary is snapped to the nearest real pause, and the words inside a beat are spread by their
length. klipian itself matches the voice again on import (with a recogniser), so a small error here is corrected there.

In the repo it runs as `python -m klipian.kit_timewav`; in the kit zip it is `timewav.py` next to `voicelib.py` (a copy of klipian/motion_voice.py)."""
from __future__ import annotations

import array
import json
import sys
import wave
from pathlib import Path

try:
    from . import motion_voice as voicelib
except ImportError:                                           # the kit: voicelib.py sits beside this file
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    import voicelib

FRAME = 0.01                  # seconds per loudness frame
MIN_PAUSE = 0.2               # a silence this long (seconds) can be a sentence or beat boundary
SNAP = 1.0                    # a boundary moves to a pause at most this far (seconds) from where the word lengths put it


def loudness(path: str) -> tuple[list[float], float]:
    """The loudness of every FRAME of the first channel, and the length in seconds. Only 16-bit PCM wav (ffmpeg -i in.wav -c:a pcm_s16le out.wav makes one)."""
    with wave.open(path, "rb") as w:
        if w.getsampwidth() != 2:
            raise ValueError("the voice must be a 16-bit PCM wav (ffmpeg -i in.wav -c:a pcm_s16le out.wav)")
        rate, ch, n = w.getframerate(), w.getnchannels(), w.getnframes()
        data = array.array("h")
        data.frombytes(w.readframes(n))
    if sys.byteorder == "big":
        data.byteswap()
    data = data[::ch]
    step = max(1, int(rate * FRAME))
    rms = [(sum(x * x for x in data[i:i + step]) / max(1, len(data[i:i + step]))) ** 0.5 for i in range(0, len(data), step)]
    return rms, n / rate


def speech(rms: list[float]) -> tuple[float, float, list[tuple[float, float]]]:
    """(speech start, speech end, the pauses between them as (from, to)), in seconds."""
    if not rms or max(rms) <= 0:
        raise ValueError("the voice is silent")
    top = sorted(rms)[int(len(rms) * 0.95)]
    on = [r > max(top * 0.06, 150) for r in rms]
    first, last = on.index(True), len(on) - 1 - on[::-1].index(True)
    pauses, i = [], first
    while i <= last:
        if on[i]:
            i += 1
            continue
        j = i
        while j <= last and not on[j]:
            j += 1
        if (j - i) * FRAME >= MIN_PAUSE:
            pauses.append((i * FRAME, j * FRAME))
        i = j
    return first * FRAME, (last + 1) * FRAME, pauses


def align(story: dict, rms: list[float]) -> dict:
    """The alignment `voicelib.timed_story` reads: {"method", "ratio", "beats": {id: {"words": [{w, a, b}], "start", "end"}}}."""
    beats = story["beats"]
    flat = voicelib._flat(beats)
    if not flat:
        raise ValueError("the story has no narration")
    t0, t1, pauses = speech(rms)
    weight = lambda f: len(f[2] or f[1]) + 2                 # noqa: E731
    total_w = sum(weight(f) for f in flat)
    ids = [bi for bi in dict.fromkeys(f[0] for f in flat)]    # the beats that speak, in order
    cum, bounds, used = 0, {}, -1
    for k, bi in enumerate(ids[:-1]):                        # the boundary after beat bi: a real pause when one is near, else where the word lengths put it
        cum += sum(weight(f) for f in flat if f[0] == bi)
        want = t0 + (t1 - t0) * cum / total_w
        near = [(abs((a + b) / 2 - want), n) for n, (a, b) in enumerate(pauses) if n > used and abs((a + b) / 2 - want) <= SNAP]
        if near:
            used = min(near)[1]
            bounds[bi] = pauses[used]
        else:
            bounds[bi] = (want - 0.04, want)
    out: dict = {"method": "silence", "ratio": 1.0, "beats": {}}
    start = t0
    for bi in ids:
        end, nxt = (bounds[bi][0], bounds[bi][1]) if bi in bounds else (t1, t1)
        mine = [f for f in flat if f[0] == bi]
        span, wsum, t, words = max(0.2, end - start), sum(weight(f) for f in mine), start, []
        for f in mine:
            d = span * weight(f) / wsum
            words.append({"w": f[1], "a": round(t, 3), "b": round(t + d, 3)})
            t += d
        out["beats"][beats[bi]["id"]] = {"words": words, "start": words[0]["a"], "end": words[-1]["b"]}
        start = nxt
    return out


def timed(story: dict, wav: str) -> tuple[dict, list[dict]]:
    """(the voice-timed story, the flat word list)."""
    rms, total = loudness(wav)
    al = align(story, rms)
    words = [w for b in story["beats"] if b["id"] in al["beats"] for w in al["beats"][b["id"]]["words"]]
    return voicelib.timed_story(story, al, total), words


def main(argv: list[str] | None = None) -> None:
    a = argv if argv is not None else sys.argv[1:]
    if len(a) != 3:
        sys.exit(__doc__)
    story = json.loads(Path(a[0]).read_text(encoding="utf-8"))
    out = Path(a[2])
    out.mkdir(parents=True, exist_ok=True)
    voiced, words = timed(story, a[1])
    (out / "story.voiced.json").write_text(json.dumps(voiced, ensure_ascii=False, indent=1), encoding="utf-8")
    (out / "words.json").write_text(json.dumps(words, ensure_ascii=False), encoding="utf-8")
    print(f"{len(words)} words, the video is {voiced['duration']} s: {out / 'story.voiced.json'} and {out / 'words.json'}")
    print(" ".join(f"{b['id']}={b['dur']}" for b in voiced["beats"]))


if __name__ == "__main__":
    main()
