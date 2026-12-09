"""The thumbnail card of a video: one function (`write`) makes the real JPG next to the MP4 and the preview in the profile settings,
so what the person sees there is what is uploaded. The look is a `thumbStyle` (profile.json); a profile with none gets the default of the
video's kind: a clip the sticker look (heavy capitals, light-yellow fill, thick dark outline, centred in the middle), a Motion video the plain
look (white capitals left aligned in the lower third over a gradient from the bottom). Never chosen from a profile's name (audit-005 #16).

The card holds the frame and the text and nothing else. The text stays inside the centre 70% of the width, so a 16:9 centre crop still reads."""
from __future__ import annotations

import re
from pathlib import Path

from .render import THUMB_MAX_BYTES, _escape_filter_path, _font_path, _require

FONT_CHOICES = {                                   # settings value -> render._FONT_FILES key (a heavy sans each; the first one ships with klipian)
    "mona": "mona sans extrabold", "arialblack": "arial black", "impact": "impact", "arial": "arial", "verdana": "verdana",
}
FONT_EM = {"mona": 0.66, "arialblack": 0.66, "impact": 0.44, "arial": 0.68, "verdana": 0.78}   # an average capital's width in em (wrapping; no PIL to measure)
POSITIONS = ("auto", "top", "middle", "lower")      # auto: the free band that holds no face and no burned caption
ALIGNS = ("left", "center")

PLAIN = {"font": "mona", "size": 8.5, "color": "#FFFFFF", "outlineColor": "#000000", "outline": 0, "accent": "#FFD447",
         "position": "lower", "align": "left", "gradient": 0.78, "caps": True, "lines": 3,
         "outer": "#FFFFFF", "outerWidth": 0, "shadow": 0, "rotate": 0, "lineHeight": 1.12, "width": 70, "autoSize": False, "maxHeight": 19}
# the loud sticker look of the clip profiles: very big, saturated yellow, a thick dark stroke, a white sticker border around the shape,
# a hard drop shadow, a little tilt; the text fills about 85% of the width (the tilt and the borders take the rest) (the 9:16 card is the video's own size)
STICKER = {"font": "impact", "size": 20.0, "color": "#FFD60A", "outlineColor": "#111111", "outline": 11, "accent": "#FFFFFF",
           "position": "auto", "align": "center", "gradient": 0.0, "caps": True, "lines": 3,
           "outer": "#FFFFFF", "outerWidth": 9, "shadow": 6, "rotate": -2, "lineHeight": 1.1, "width": 84, "autoSize": True, "maxHeight": 30}


def default_style(pid: str | None = None, kind: str | None = None) -> dict:
    """The default look: plain for a Motion video (kind "motion"), the sticker for a clip; with no kind, what the profile mostly makes."""
    if kind is None and pid:
        from .profiles import _focus
        kind = _focus(pid)
    return dict(PLAIN if kind == "motion" else STICKER)


def clean_style(raw, base: dict | None = None) -> dict:
    """Only valid settings of `raw`, each fixed to its range; anything else is dropped (so a hand-edited profile.json cannot break a render)."""
    out: dict = {}
    if not isinstance(raw, dict):
        return out
    num = lambda k, lo, hi: out.__setitem__(k, round(max(lo, min(hi, float(raw[k]))), 2)) if isinstance(raw.get(k), (int, float)) and not isinstance(raw.get(k), bool) else None
    num("size", 4, 20), num("outline", 0, 20), num("gradient", 0, 1), num("outerWidth", 0, 20), num("shadow", 0, 15), num("rotate", -10, 10), num("lineHeight", 0.8, 1.5), num("width", 40, 96), num("maxHeight", 10, 50)
    if isinstance(raw.get("lines"), int) and not isinstance(raw.get("lines"), bool):
        out["lines"] = max(1, min(4, raw["lines"]))
    for k in ("color", "outlineColor", "accent", "outer"):
        if isinstance(raw.get(k), str) and re.fullmatch(r"#[0-9a-fA-F]{6}", raw[k]):
            out[k] = raw[k].upper()
    for k, ok in (("font", FONT_CHOICES), ("position", POSITIONS), ("align", ALIGNS)):
        if raw.get(k) in ok:
            out[k] = raw[k]
    for k in ("caps", "autoSize"):
        if isinstance(raw.get(k), bool):
            out[k] = raw[k]
    return out


def style_of(pid: str | None = None, kind: str | None = None) -> dict:
    """The look in force for a profile (the current one when `pid` is None): its default with its saved settings on top."""
    from . import paths, profiles
    pid = pid or paths.current_profile()
    meta = profiles.read_meta(pid) or {}
    return {**default_style(pid, kind), **clean_style(meta.get("thumbStyle"))}


def _runs(text: str, caps: bool) -> list[tuple[str, bool]]:
    """The text as at most two runs [(words, is_accent)]: `*...*` marks the accent words (one run is kept), in the order they appear."""
    text = " ".join(str(text or "").replace("#", " ").split())
    text = text.upper() if caps else text
    plain, accent, first_accent, got = [], "", False, False
    for m in re.finditer(r"\*([^*]+)\*([^\w\s*]*)|([^*]+)", text):
        if m.group(1) and not got:
            accent, got, first_accent = (m.group(1) + m.group(2)).strip(), True, not plain
        else:
            plain.append(((m.group(1) or "") + (m.group(2) or "") + (m.group(3) or "")).strip())
    plain_s = " ".join(x for x in plain if x)
    runs = [(accent, True), (plain_s, False)] if first_accent else [(plain_s, False), (accent, True)]
    return [r for r in runs if r[0]]


def lines_of(text: str, per_line: int, caps: bool = True) -> list[tuple[str, bool]]:
    """The card's text as lines [(words, is_accent)], wrapped at `per_line` characters. The accent words start their own line(s), so a line
    has one colour and no text measuring is needed."""
    lines: list[tuple[str, bool]] = []
    for run, acc in _runs(text, caps):
        cur = ""
        for w in run.split():
            if cur and len(cur) + 1 + len(w) > per_line:
                lines.append((cur, acc))
                cur = w
            else:
                cur = f"{cur} {w}".strip()
        if cur:
            lines.append((cur, acc))
    return lines


def balanced(words: list[str], k: int) -> list[str]:
    """`words` in order split into at most k lines whose longest line is as short as it can be (similar widths)."""
    n, k = len(words), max(1, min(k, len(words)))
    memo: dict = {}

    def best(i: int, j: int):
        if j == 1:
            return len(" ".join(words[i:])), (n,)
        if (i, j) not in memo:
            res = None
            for cut in range(i + 1, n - j + 2):
                m, rest = best(cut, j - 1)
                cand = (max(len(" ".join(words[i:cut])), m), (cut,) + rest)
                if res is None or cand[0] < res[0]:
                    res = cand
            memo[(i, j)] = res
        return memo[(i, j)]
    out, i = [], 0
    for cut in best(0, k)[1]:
        out.append(" ".join(words[i:cut]))
        i = cut
    return out


def fit_block(text: str, caps: bool, em: float, cap_px: float, room: float, max_h: float, line_h: float, max_lines: int) -> tuple[list[tuple[str, bool]], int]:
    """"Fill the box": the number of lines (1..max_lines, the accent words on their own lines) and the type size that make the block as big as it
    can be inside `room` wide and `max_h` tall (type no bigger than `cap_px`), lines balanced. Returns (lines, font size in px)."""
    runs = _runs(text, caps)
    if not runs:
        return [], 0
    best = None

    def consider(parts):
        nonlocal best
        lines = [(ln, acc) for words, acc, k in parts for ln in balanced(words.split(), k)]
        longest = max(len(t) for t, _ in lines)
        fs = min(cap_px, room / (em * longest), max_h / (len(lines) * line_h))
        key = (int(fs), -len(lines))
        if best is None or key > best[0]:
            best = (key, lines, int(fs))
    if len(runs) == 1:
        for n in range(1, max(1, max_lines) + 1):
            consider([(runs[0][0], runs[0][1], n)])
    else:
        for k1 in range(1, max(1, max_lines - 1) + 1):
            for k2 in range(1, max(1, max_lines - k1) + 1):
                consider([(runs[0][0], runs[0][1], k1), (runs[1][0], runs[1][1], k2)])
    return best[1], max(best[2], 1)


STOP_WORDS = frozenset("di ke dari yang dan dengan untuk pada itu ini atau karena jadi tapi tetapi oleh dalam saat ketika kalau jika agar supaya the a an of to in on and or for with".split())


def cut_words(w: list[str], most: int, whole: int = 0, least: int = 2) -> list[str]:
    """`w` cut to at most `most` words (kept whole up to `whole`): at a clause end (? ! : , ; .) when there is one, and never ending on a stop
    word like "di" or "yang" -- those are dropped from the end."""
    if len(w) > max(most, whole):
        ends = [i for i in range(least - 1, most) if w[i].endswith((".", ",", ";", ":", "?", "!"))]
        w = w[:(ends[-1] + 1) if ends else most]
    while len(w) > least and w[-1].strip(".,;:?!").lower() in STOP_WORDS:
        w = w[:-1]
    return w


def cut_hook(hook: str | None, most: int = 7) -> str:
    """The clip's own hook (an exact quote from it) cut to 3-7 words, at a clause end when there is one; "" when it is too short to be punchy."""
    w = " ".join(str(hook or "").replace("#", " ").split()).split()
    if len(w) < 3:
        return ""
    if len(w) > most:
        ends = [i for i in range(3, most) if w[i].endswith((".", ",", ";", "?", "!"))]       # a clause may end after word 4..7
        w = w[:(ends[-1] + 1) if ends else most]
    return " ".join(cut_words(w, most, least=3)).rstrip(",;:. ")


def clean_thumb(raw) -> str:
    """The AI's `thumb` text made safe: spaces collapsed, no hashtags, emoji or quotes, a trailing stop word dropped, at most 8 words and about 60
    characters, `*...*` kept only when it is one balanced pair; "" (ignored) when fewer than 2 words are left."""
    t = re.sub(r"#\S+", " ", str(raw or ""))
    t = re.sub(r"[^\w\s*?!.,:%/&+\-]", " ", t)                    # emoji, quotes and other symbols
    if t.count("*") != 2:
        t = t.replace("*", "")
    w = t.split()
    if len(w) > 8:
        w = cut_words(w, 8)
    stop = lambda x: x.strip("*.,;:?!").lower() in STOP_WORDS
    while w and stop(w[-1]):
        w = w[:-1]
    while len(" ".join(w)) > 60 and len(w) > 2:
        w = w[:-1]
        while w and stop(w[-1]):
            w = w[:-1]
    out = " ".join(w).rstrip(",;:. ")
    return out if len(w) >= 2 and out.count("*") != 1 else ""


def text_info(thumb: str | None, title: str | None, hook: str | None = None, words: int = 6, ai: str | None = None) -> tuple[str, bool]:
    """(what the card says, whether it is a CUT of the title or hook). Order: the person's `thumbText` (or the story's `thumb`) > the AI's `thumb`
    (`ai`) > the clip's own hook cut to 3-7 words > the title (kept whole up to 8 words, else cut). Only the last two can be a cut."""
    t = " ".join(str(thumb or "").split())
    if t:
        return t, False
    a = clean_thumb(ai)
    if a:
        return a, False
    h = cut_hook(hook)
    if h:
        return h, len(h.split()) < len(str(hook or "").replace("#", " ").split())
    plain = re.sub(r"#\S+", " ", str(title or "")).split()
    out = " ".join(cut_words(plain, words, whole=8)).rstrip(",;:. ")
    return out, len(out.split()) < len(plain)


def text_of(thumb: str | None, title: str | None, hook: str | None = None, words: int = 6, ai: str | None = None) -> str:
    """What the card says, see text_info. Nothing is made up."""
    return text_info(thumb, title, hook, words, ai)[0]


# --- which frame, and where the text goes -----------------------------------------------------------------------------------------------
CAPTION_ZONES = ((0.08, 0.23), (0.58, 0.80))        # vertical bands (fractions of the height) where a clip's own title box and karaoke caption sit by default


def score_face(faces: list[tuple]) -> float:
    """How good a frame is as a thumbnail for its faces: boxes (x0, y0, x1, y1) in 0..1. 0 = no face; a larger face scores higher
    (1 at a fifth of the width); a face cut by the edge of the frame counts 30%."""
    if not faces:
        return 0.0
    x0, y0, x1, y1 = max(faces, key=lambda b: (b[2] - b[0]) * (b[3] - b[1]))
    size = min(1.0, (x1 - x0) / 0.2)
    return size * (0.3 if x0 < 0.01 or x1 > 0.99 or y0 < 0.01 else 1.0)


def place_top(block: float, faces: list[tuple], x_span: tuple, zones=CAPTION_ZONES, prefer: float = 0.46) -> tuple[float, float]:
    """The top (fraction of the height) of a text block `block` tall that overlaps the least with the faces it would cover (only those that
    share its horizontal span `x_span`) and the caption zones; among equals the one closest to `prefer` (the middle). Returns (top, overlap):
    overlap 0 means the place is free."""
    def over(a0, a1, b0, b1):
        return max(0.0, min(a1, b1) - max(a0, b0))
    hit = [(max(0.0, b[1] - 0.03), min(1.0, b[3] + 0.03)) for b in faces if over(b[0], b[2], *x_span) > 0]
    best = None
    for i in range(10, int((0.92 - block) * 100) + 1):          # tops from 10% down to where the block still ends by 92%
        top = i / 100
        cost = sum(over(top, top + block, z0, z1) for z0, z1 in zones) + 3 * sum(over(top, top + block, f0, f1) for f0, f1 in hit)
        key = (round(cost, 4), abs(top + block / 2 - prefer))
        if best is None or key < best[0]:
            best = (key, top, cost)
    return (best[1], best[2]) if best else (0.12, 0.0)


def pick_frame(video: Path, duration: float, n: int = 10) -> dict:
    """The best moment of the finished video for a thumbnail: {t, faces [(x0,y0,x1,y1) in 0..1], how: face|clean|fixed}. `n` frames over the 12%..60% of
    the video (never the first frames) are looked at: the best face (score_face) wins; with no face anywhere, the frame with the least edge detail in
    the caption zones (the least burned text on it). Without OpenCV, or when anything fails: ~1 s in, no faces."""
    fixed = {"t": min(1.0, duration / 2), "faces": [], "how": "fixed"}
    try:
        import tempfile
        import cv2
        from . import facebox
        from .ffmpeg_tools import run
        t0, span = max(0.8, 0.12 * duration), max(0.5, 0.48 * duration)
        with tempfile.TemporaryDirectory() as d:
            run([_require("ffmpeg"), "-y", "-loglevel", "error", "-ss", f"{t0:.2f}", "-i", str(video), "-t", f"{span:.2f}",
                 "-vf", f"fps={n / span:.4f},scale=540:-2", str(Path(d) / "f_%02d.jpg")], desc="sampling frames for the thumbnail", timeout=90)
            frames = []
            for i, fp in enumerate(sorted(Path(d).glob("f_*.jpg"))):
                img = cv2.imread(str(fp))
                if img is None:
                    continue
                h, w = img.shape[:2]
                faces = [(f["bbox"][0] / w, f["bbox"][1] / h, (f["bbox"][0] + f["bbox"][2]) / w, (f["bbox"][1] + f["bbox"][3]) / h)
                         for f in facebox._detect_faces(img, w, min_frac=0.08)]
                edges = cv2.Canny(cv2.cvtColor(img, cv2.COLOR_BGR2GRAY), 80, 160)
                clutter = sum(float(edges[int(z0 * h):int(z1 * h)].mean()) for z0, z1 in CAPTION_ZONES) / len(CAPTION_ZONES)
                frames.append((t0 + (i + 0.5) * span / n, faces, clutter))
        if not frames:
            return fixed
        top = max(c for _, _, c in frames) or 1.0
        face_frames = [f for f in frames if f[1]]
        if face_frames:                                           # a face wins; among similar faces the cleaner frame
            t, faces, _ = max(face_frames, key=lambda f: score_face(f[1]) - 0.35 * f[2] / top)
            return {"t": t, "faces": faces, "how": "face"}
        t, _, _ = min(frames, key=lambda f: f[2])
        return {"t": t, "faces": [], "how": "clean"}
    except Exception:                                             # noqa: BLE001
        return fixed


def write(video: Path, text: str | None = None, style: dict | None = None, at: float | None = None, out: Path | None = None, info: dict | None = None,
          kind: str | None = None) -> Path | None:
    """The thumbnail JPG (default: next to the video, <name>.jpg), <= 2 MB, at the video's own size. Without `text` it is the plain frame.
    `at` None: the frame is picked (pick_frame); `info`, when given, is filled with what was chosen {t, how, faces, position, overlap}.
    Returns None when it could not be made: a render or an upload never fails because of it."""
    from .ffmpeg_tools import probe, run
    thumb = out or video.with_suffix(".jpg")
    tmp: list[Path] = []
    err = "the picture is over 2 MB even at the coarsest quality"
    try:
        s = {**default_style(kind=kind), **(style if style is not None else style_of(kind=kind))}
        info_v = probe(video)
        W, H = info_v.width, info_v.height
        chosen = ({"t": min(at, info_v.duration / 2), "faces": [], "how": "fixed"} if at is not None
                  else pick_frame(video, info_v.duration) if text else {"t": min(1.0, info_v.duration / 2), "faces": [], "how": "fixed"})
        at = chosen["t"]
        vf = []
        font = next((p for p in (_font_path(FONT_CHOICES[s["font"]]), _font_path("mona sans extrabold"), _font_path("arial")) if p), None)
        fs = int(s["size"] / 100 * W)
        room = s["width"] / 100 * W                              # the plain look keeps the centre 70% (a 16:9 centre crop still reads); the sticker fills ~85%
        if s["autoSize"] and text and font:                      # fill the box: the lines and the size that make the block biggest (size is the cap)
            lines, fs = fit_block(text, s["caps"], FONT_EM[s["font"]], fs, room, s["maxHeight"] / 100 * H, s["lineHeight"], s["lines"])
        else:
            wrap = lambda size: lines_of(text, int(room / (FONT_EM[s["font"]] * size)), s["caps"])
            lines = wrap(fs) if text and font else []
            too_wide = lambda: lines and max(len(t) for t, _ in lines) * FONT_EM[s["font"]] * fs > room      # one long word does not break
            tall = lambda: lines and len(lines) * fs * s["lineHeight"] > s["maxHeight"] / 100 * H
            while (len(lines) > s["lines"] or too_wide() or tall()) and fs > 0.03 * W:      # smaller until it fits
                fs = int(fs * 0.92)
                lines = wrap(fs)
        if lines:
            if s["gradient"] > 0:
                k = "clip((Y-0.45*H)/(0.55*H),0,1)"              # 0 at 45% down, 1 at the bottom
                g = f"(1-{s['gradient']}*{k})"
                vf.append(f"geq=lum='lum(X,Y)*{g}':cb='128+(cb(X,Y)-128)*{g}':cr='128+(cr(X,Y)-128)*{g}'")
            lh = int(fs * s["lineHeight"])
            block = lh * len(lines)
            width = max(len(t) for t, _ in lines) * FONT_EM[s["font"]] * fs / W
            x_span = (0.15, 0.15 + width) if s["align"] == "left" else (0.5 - width / 2, 0.5 + width / 2)
            auto_top, overlap = place_top(block / H, chosen["faces"], x_span)
            top = {"auto": auto_top * H, "top": 0.12 * H, "middle": 0.46 * H - block / 2, "lower": 0.76 * H - block}[s["position"]]
            if info is not None:
                info.update({**chosen, "position": s["position"], "top": round(top / H, 3), "overlap": round(overlap, 3) if s["position"] == "auto" else None})
            ff = _escape_filter_path(str(font))
            x = f"{int(0.15 * W)}" if s["align"] == "left" else "(w-text_w)/2"
            bw, ow, sh = int(fs * s["outline"] / 100), int(fs * s["outerWidth"] / 100), int(fs * s["shadow"] / 100)
            files = []
            for i, (t, acc) in enumerate(lines):
                f = thumb.with_name(f".{thumb.stem}.thumb{i}.txt")
                f.write_text(t, encoding="utf-8")
                tmp.append(f)
                files.append((f, acc))
            hexc = lambda c: c.replace("#", "0x")
            text_filters = []

            def layer(f, color, border=0, bcolor="", shadow=0):
                return (f"drawtext=fontfile='{ff}':textfile='{_escape_filter_path(str(f))}':expansion=none:fontsize={fs}:fontcolor={color}:x={x}:y=__Y__"
                        + (f":borderw={border}:bordercolor={bcolor}" if border else "")
                        + (f":shadowx={shadow}:shadowy={shadow}:shadowcolor=black@0.65" if shadow else ""))
            passes = []
            if ow or sh:                                         # the sticker: the white outer border (and the one shadow) under every line...
                passes.append([layer(f, hexc(s["outer"]), bw + ow, hexc(s["outer"]), sh) for f, _ in files])
            if bw and (ow or sh):                                # ...then every dark stroke, so no line's stroke lies over another line's fill...
                passes.append([layer(f, hexc(s["outlineColor"]), bw, hexc(s["outlineColor"])) for f, _ in files])
                passes.append([layer(f, hexc(s["accent"] if acc else s["color"])) for f, acc in files])      # ...and last the fills
            else:
                passes.append([layer(f, hexc(s["accent"] if acc else s["color"]), bw, hexc(s["outlineColor"])) for f, acc in files])
            for pass_ in passes:
                for i, f_ in enumerate(pass_):
                    text_filters.append(f_.replace("__Y__", str(int(top) + i * lh)))
            if s["rotate"]:                                      # the text on its own transparent layer, tilted around the centre, over the frame
                layer = f"color=c=black@0:s={W}x{H}:r=1,format=rgba," + ",".join(text_filters)                         + f",rotate=a={s['rotate']}*PI/180:ow=iw:oh=ih:c=none"
                graph = (f"[0:v]{','.join(vf) if vf else 'null'}[b];{layer}[t];[b][t]overlay=format=auto")
                vf = None
            else:
                vf.extend(text_filters)
        for q in (3, 8, 16):                                     # ffmpeg's JPEG quality, lower is better; coarser until it fits
            run([_require("ffmpeg"), "-y", "-hide_banner", "-loglevel", "error", "-ss", f"{at:.2f}", "-i", str(video),
                 *(["-filter_complex", graph] if vf is None else ["-vf", ",".join(vf)] if vf else []), "-frames:v", "1", "-q:v", str(q), str(thumb)], desc="making the thumbnail", timeout=60)
            if thumb.stat().st_size <= THUMB_MAX_BYTES:
                return thumb
    except Exception as exc:                                     # noqa: BLE001  (never fails a render, but the reason is kept)
        err = _log_error(video, exc)
    finally:
        for f in tmp:
            f.unlink(missing_ok=True)
    if info is not None:
        info["error"] = err                                      # why there is no picture (the caller shows it)
    thumb.unlink(missing_ok=True)
    return None


def _log_error(video: Path, exc: BaseException) -> str:
    """Keep why a thumbnail could not be made: the server console and this profile's thumbnail.log (ffmpeg's own message is in the exception;
    redacted like the YouTube log). Returns a one-line reason."""
    import sys
    import time
    import traceback
    from . import paths
    from .youtube import _redact
    said = _redact("".join(traceback.format_exception_only(type(exc), exc)).strip())
    where = _redact("".join(traceback.format_tb(exc.__traceback__)[-3:]).strip())
    stamp = time.strftime("%Y-%m-%d %H:%M:%S")
    print(f"[thumbnail] {stamp} {video.name}: {said.splitlines()[0] if said else type(exc).__name__}", file=sys.stderr, flush=True)
    try:
        log = Path(paths.profile_dir()) / "thumbnail.log"
        old = log.read_text(encoding="utf-8")[-60000:] if log.is_file() else ""
        log.write_text(old + f"{stamp} {video.name}\n{said[-1500:]}\n{where}\n\n", encoding="utf-8")
    except OSError:
        pass
    return " ".join(said.split())[-160:] or type(exc).__name__


def sample_text(video: Path | None) -> str:
    """The line the settings preview says when the box is empty: the newest video's own thumbnail text (its Clips row's thumbText / hook / title),
    else a line that fits the placeholder frame."""
    from . import paths, schedule
    if video is not None:
        row = next((r for r in schedule.load_clips() if r.get("file") == video.name), None)
        if row:
            return text_of(row.get("thumbText"), row.get("title"), row.get("hook"), ai=row.get("thumb"))
        return text_of(None, video.stem.replace("-", " ").replace("_", " "))
    from .profiles import _focus
    return "Gurita punya *3 jantung*?" if _focus(paths.current_profile()) == "motion" else "Dia ngomong gini di depan *semua orang*"


def preview(style, text: str, info: dict | None = None) -> bytes | None:
    """The JPEG of the settings preview: `style` (its valid fields on the profile's default) on the current profile's newest rendered
    video, or on a placeholder frame when it has none; `text` or a sample line."""
    import tempfile
    from . import paths
    from .ffmpeg_tools import run
    s = {**default_style(paths.current_profile()), **clean_style(style)}
    newest = max((p for p in Path(paths.OUT_ROOT).rglob("*.mp4") if not p.stem.endswith((".pass1", "_preview"))), key=lambda p: p.stat().st_mtime, default=None)
    with tempfile.TemporaryDirectory() as d:
        src = newest
        if src is None:                                          # no video yet: a plain 9:16 placeholder
            src = Path(d) / "placeholder.mp4"
            run([_require("ffmpeg"), "-y", "-loglevel", "error", "-f", "lavfi", "-i", "color=c=0x8a93a3:s=1080x1920:d=2:r=10",
                 "-pix_fmt", "yuv420p", str(src)], desc="making the placeholder frame", timeout=60)
        said = " ".join(text.split())[:80] or sample_text(newest)
        if info is not None:
            info["text"] = said
        out = write(src, said, s, out=Path(d) / "preview.jpg")
        return out.read_bytes() if out else None
