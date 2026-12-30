"""check.py: the checks klipian runs on a video zip, for the AI to run BEFORE it zips (standard library only, no node needed).
Usage: python check.py <video-folder>      (run it from anywhere; it reads the files next to itself: tokens.ts, sfx-names.md, recent-used.md)
It prints one FAIL line per problem the import would refuse, or "OK". Fix every FAIL, run it again, then zip."""
import json
import re
import sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
STUB_BYTES = 3000
COLOUR = re.compile(r"#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|\brgba?\(|\bhsla?\(|linearGradient|radialGradient")


def _sting_norm(t) -> str:
    return " ".join(re.sub(r"[^\w ]+", " ", str(t or "").lower().replace("_", " ")).split())


def _sting_ok(beat: dict) -> bool:
    """The sting says its own words (the video's choice, audit-005 #15): 1 to 4 words, and the voice says the same."""
    words = _sting_norm(beat.get("text"))
    return bool(words) and len(words.split()) <= 4 and _sting_norm(beat.get("narration")) == words


def section(md: str, title: str) -> set[str]:
    m = re.search(rf"^## {re.escape(title)}[^\n]*\n(.*?)(?=^## |\Z)", md, re.M | re.S)
    return {x.strip() for x in re.sub(r"```.*?```", "", m.group(1) if m else "", flags=re.S).replace("\n", " ").split(",") if x.strip()}


def _nums(txt: str) -> list[float] | None:
    try:
        return [float(x) for x in re.split(r"\s*,\s*", txt.strip()) if x != ""]
    except ValueError:
        return None


GAIT = {"walk": 1.1, "jog": 2.6}                                     # B64: the walk cycle cannot keep up above these (m/s), and withGait throws at render


def ricks_walks(idx: str) -> list[str]:
    """B64: every `withGait({ ... go(a, b, x0, z0, x1, z1) ... }, "walk" | "jog")` moves at most 1.1 m/s walking, 2.6 jogging (the render throws otherwise)."""
    out = []
    for m in re.finditer(r"withGait\(\s*\{(.*?)\}\s*,\s*[\"'](walk|jog)[\"']", idx, re.S):
        g = re.search(r"\bgo\(([^)]*)\)", m.group(1))
        n = _nums(g.group(1)) if g else None
        if n and len(n) >= 6 and n[1] > n[0]:
            v = ((n[4] - n[2]) ** 2 + (n[5] - n[3]) ** 2) ** .5 / (n[1] - n[0])
            if v > GAIT[m.group(2)]:
                need = ((n[4] - n[2]) ** 2 + (n[5] - n[3]) ** 2) ** .5 / GAIT[m.group(2)]
                out.append(f"FAIL walk (B64): a {m.group(2)} of {v:.2f} m/s at {n[0]}s is faster than the gait allows ({GAIT[m.group(2)]} m/s; the render throws): give it at least {need:.1f} s or shorten the distance")
    return out


def ricks_camera(idx: str) -> list[str]:
    """B67 and B69, the way scripts/styleCheck.mjs reads them: shots written K(from, ax,ay,az, lx,ly,lz, dx,dy,dz, [dlx,dly,dlz,] ease) or { from, a: C(..), b: C(..), ez }.
    At least 35 % of the shots locked, no more than 3 moving in a row, nothing above 0.9 m/s (a snap 2.5), no roll, and at least 3 kinds of easing among the moving shots."""
    shots = []                                                       # (from, ease, speed of the camera, speed of the look-at)
    for m in re.finditer(r"\bK\(\s*([0-9.]+),\s*([^)]*)\)", idx):
        parts = [p.strip() for p in m.group(2).split(",")]
        n = [x for x in (_nums(p) for p in parts[:12]) if x is not None]
        if len(n) >= 9 and all(len(x) == 1 for x in n):
            n = [x[0] for x in n] + [0.0] * (12 - len(n))
            ez = parts[12].strip("\"' ") if len(parts) > 12 else "inout"
            shots.append((float(m.group(1)), ez, (n[6] ** 2 + n[7] ** 2 + n[8] ** 2) ** .5, (n[9] ** 2 + n[10] ** 2 + n[11] ** 2) ** .5))
    for m in re.finditer(r"\{\s*from:\s*([0-9.]+),\s*a:\s*C\(([^)]*)\),\s*b:\s*C\(([^)]*)\)", idx):
        a, b = _nums(m.group(2)), _nums(m.group(3))
        tail = idx[m.start():idx.find("}", m.end()) + 1]
        ez = (re.search(r"\bez:\s*[\"'](\w+)[\"']", tail) or [None, "lin" if re.search(r"\blin:\s*true", tail) else "inout"])[1]
        if a and b and len(a) >= 6 and len(b) >= 6:
            shots.append((float(m.group(1)), ez, sum((a[i] - b[i]) ** 2 for i in range(3)) ** .5, sum((a[i] - b[i]) ** 2 for i in range(3, 6)) ** .5))
    if len(shots) < 3:
        return []
    shots.sort()
    total = None
    rows = []
    for i, (t, ez, dp, dl) in enumerate(shots):
        end = shots[i + 1][0] if i + 1 < len(shots) else t + 4
        d = max(end - t, 0.05)
        rows.append((t, ez, dp / d, dl / d, dp / d < 0.06 and dl / d < 0.06))
    out, still = [], [r for r in rows if r[4]]
    if len(still) < -(-len(rows) * 35 // 100):
        out.append(f"FAIL camera (B67): {len(still)} locked shots of {len(rows)}, at least 35 % must be locked (a camera that moves in every shot made the viewer dizzy)")
    run = best = 0
    for r in rows:
        run = 0 if r[4] else run + 1
        best = max(best, run)
    if best > 3:
        out.append(f"FAIL camera (B67): {best} moving shots in a row, at most 3")
    fast = [f"{r[0]}s" for r in rows if max(r[2], r[3]) > (2.5 if r[1] == "snap" else 0.9)]
    if fast:
        out.append(f"FAIL camera (B67): too fast at {', '.join(fast[:6])}: at most 0.9 m/s (a snap swoop 2.5)")
    kinds = {r[1] for r in rows if not r[4]}
    if len(kinds) < 3:
        out.append(f"FAIL camera (B69): the moving shots use {len(kinds)} kind(s) of easing ({', '.join(sorted(kinds)) or 'none'}); use at least 3 of inout, out, in, lin, snap: the 13th value of K(...) or `ez:` on a shot")
    return out



# ---------------------------------------------------------------- ricks3 (the flat-2D kit, src/ricks3): the same B64 / B67 / B69 rules, read from the video's shot list and cast
RICKS3_LOOK_V1 = ["penjual-es-balok-yang-mengubur", "telur-baru-dibeli-kok-malah-di"]   # ricks3 videos made before B87 (the cartoon set): they pin look "v1" and keep the realistic set
RICKS3_LOOK_TOON = ["alasan-ilmiah-di-balik-laranga"]   # made under B87 (the cartoon set, before B99): it pins look "toon-line"
RICKS3_CAMERA_V1 = ["penjual-es-balok-yang-mengubur"]               # ricks3 videos made before B86 (narrative camera): they keep the old camera checks only
RICKS3_SOLIDS_V1 = ["penjual-es-balok-yang-mengubur", "telur-baru-dibeli-kok-malah-di", "alasan-ilmiah-di-balik-laranga", "ibu-kos-yang-selalu-memasukkan"]   # made before B107: no SOLIDS
RICKS3_SFX_V1 = ["penjual-es-balok-yang-mengubur", "telur-baru-dibeli-kok-malah-di", "alasan-ilmiah-di-balik-laranga", "ibu-kos-yang-selalu-memasukkan", "penjual-kelapa-muda-yang-membu"]   # made before B111: sound times as numbers
RICKS3_UNDERFOOT_V1 = ["alasan-ilmiah-di-balik-laranga", "ibu-kos-yang-selalu-memasukkan", "penjual-es-balok-yang-mengubur", "penjual-kelapa-muda-yang-membu", "telur-baru-dibeli-kok-malah-di"]   # made before B119: no underfoot (berondong and tukang tahu left it on 2026-12-06: B125 a)
RICKS3_ROLE_V1 = list(RICKS3_UNDERFOOT_V1)  # made before B120: no role per person
RICKS3_INK_V1 = ["alasan-ilmiah-di-balik-laranga", "di-kota-ini-angka-di-atas-kepa", "di-kota-ini-bayangan-semua-ora", "di-kota-ini-gedung-pindah-temp", "di-kota-ini-hujan-cuma-turun-d", "di-kota-ini-mimpi-semua-orang", "di-kota-ini-semua-orang-mening", "di-kota-ini-semua-orang-puny-2", "di-kota-ini-semua-orang-puny-3", "di-kota-ini-semuanya-abu-abu-n", "ibu-kos-yang-selalu-memasukkan", "penjaga-lapangan-yang-melubang", "penjual-bakso-yang-mencampur-e", "penjual-berondong-yang-memangg", "penjual-es-balok-yang-mengubur", "penjual-kelapa-muda-yang-membu", "petani-cabai-yang-menabur-abu", "petani-kentang-yang-memotong-m", "petani-kranberi-yang-sengaja-m", "petani-semangka-yang-membuang", "petani-stroberi-yang-sengaja-m", "peternak-ayam-yang-memberi-aya", "peternak-bebek-yang-menaburi-p", "peternak-sapi-yang-menyuapkan", "semua-orang-di-kota-ini-punya", "telur-baru-dibeli-kok-malah-di", "tukang-bambu-yang-merendam-bam", "tukang-batu-yang-membakar-batu", "tukang-cor-yang-menyiram-lanta", "tukang-jalan-yang-menggergaji", "tukang-kapal-yang-memasang-log", "tukang-kayu-yang-menutup-ujung", "tukang-kayu-yang-sengaja-memba", "tukang-roti-yang-menggantung-r", "tukang-tahu-yang-menuang-air-a"]   # made before B189 / B190: cuts only, no ink line
RICKS3_TONE_V1 = [*RICKS3_INK_V1, "petani-kastuba-yang-mengurung"]   # made before B210 and B211: no `tone: "deep"`, no `loose: true`
RICKS3_FPS30 = [*RICKS3_TONE_V1, "tukang-jalan-yang-menggergaji-v2"]   # made before B216 became the standard: 30 fps
RICKS3_GLIDE = (0.4, 1.0, 0.8, 5.0)   # B189: a glide's shortest and longest time (s), the least hold after it (s), the farthest it goes (m)
ISO_OVERLAP_V1 = ["apa-yang-terjadi-di-dalam-kulk", "pak-rt-menempel-tulisan-dilara"]   # iso videos made before B127: isoOrder(things, { allowOverlap: true })
RICKS3_FRAME = {"aerial": 11.5, "wide": 5.2, "medium": 3.0, "close": 1.9, "insert": 2.0}      # distance = target height x this (core.ts FRAME)
RICKS3_ELEV = {"eye": 3, "low": -18, "high": 35, "top": 82, "threeq": 10}                      # degrees above the target (core.ts ELEV)
RICKS3_SPEED = {"walk": 1.1, "run": 2.6}                             # act.ts WALK_MAX and RUN_MAX in metres per second


def frame_cam(pos: list[float], h: float, size: str, angle: str, side: float | None = None, w: float | None = None) -> list[float]:
    """core.ts frame(): the camera [x, y, z, lx, ly, lz] for a target at `pos` (its base) of height `h`"""
    import math
    cy = 0.75 * h if size == "close" else 0.5 * h if size == "insert" else 0.55 * h
    d = h * RICKS3_FRAME[size]
    if w:
        d = max(d, w / (0.409 * 0.8))
    e = math.radians(max(RICKS3_ELEV[angle], 25) if size == "aerial" else RICKS3_ELEV[angle])
    az = math.radians(side if side is not None else (30 if angle == "threeq" else 0))
    look = [pos[0], pos[1] + cy, pos[2]]
    p = [look[0] + math.sin(az) * math.cos(e) * d, max(look[1] + math.sin(e) * d, 0.12), look[2] + math.cos(az) * math.cos(e) * d]
    return p + look


def _split_top(txt: str) -> list[str]:
    """split on the commas that are not inside (), [] or {} or a string"""
    out, depth, cur, q, esc = [], 0, "", "", False
    for ch in txt:
        if q:
            if esc:
                esc = False
            elif ch == "\\":
                esc = True   # B182: an escaped quote (wa("\"Bebek")) does not end the string
            elif ch == q:
                q = ""
        elif ch in "\"'":
            q = ch
        elif ch in "([{":
            depth += 1
        elif ch in ")]}":
            depth -= 1
        if ch == "," and depth == 0 and not q:
            out.append(cur)
            cur = ""
        else:
            cur += ch
    return out + ([cur] if cur.strip() else [])


def _balanced(txt: str, start: int, open_ch: str, close_ch: str) -> int:
    """index just after the bracket that closes the one at `start` (strings and // comments are skipped)"""
    depth, i, q = 0, start, ""
    while i < len(txt):
        ch = txt[i]
        if q:
            if ch == "\\":
                i += 1
            elif ch == q:
                q = ""
        elif ch in "\"'":
            q = ch
        elif txt.startswith("//", i):   # a line comment: its apostrophes ("Rohim's") are not strings
            i = txt.find("\n", i)
            if i < 0:
                return -1
            continue
        elif ch == open_ch:
            depth += 1
        elif ch == close_ch:
            depth -= 1
            if depth == 0:
                return i + 1
        i += 1
    return -1


class _R3:
    """reads numbers out of a ricks3 video's source: literals, `T.x` / `SHIP.x0` constants (numeric object literals), wa("word", n) / wb(...) word times from words.json"""

    def __init__(self, src: str, words: list[dict]):
        self.src, self.words, self.consts = src, words, {}
        self.cams: dict[str, str] = {}
        m = re.search(r"\blx\s*=\s*([^,]+),\s*ly\s*=\s*([^,]+),\s*lz\s*=\s*([^)]+?)\s*\)", src)   # the defaults of the cam(x, y, z, lx, ly, lz) helper
        self.cam_defaults = [x.strip() for x in m.groups()] if m else None
        for _ in range(3):                                           # objects may use earlier objects
            for mm in re.finditer(r"(?:export\s+)?const\s+([A-Z][A-Za-z0-9_]*)\s*=\s*\{", src):
                end = _balanced(src, mm.end() - 1, "{", "}")
                for part in _split_top(src[mm.end():end - 1]):
                    if ":" not in part:
                        continue
                    k, v = part.split(":", 1)
                    val = self.num(v)
                    if val is not None:
                        self.consts[f"{mm.group(1)}.{k.strip()}"] = val
        for mm in re.finditer(r"(?:export\s+)?const\s+([A-Za-z_]\w*)\s*=\s*((?:cam|frame|orbit|dolly|tiltTo|lens)\()", src):
            self.cams[mm.group(1)] = src[mm.start(2):_balanced(src, mm.end() - 1, "(", ")")]

    def word(self, tok: str, n: int, end: bool) -> float | None:
        hits = [w for w in self.words if w["w"] == tok]
        return float(hits[n]["b" if end else "a"]) if len(hits) > n else None

    def num(self, expr: str) -> float | None:
        e = re.sub(r"\bw([ab])\(\s*(\"(?:[^\"\\]|\\.)*\"|'(?:[^'\\]|\\.)*')\s*(?:,\s*(\d+))?\)", lambda m: repr(self.word(m.group(2)[1:-1].replace('\\"', '"'), int(m.group(3) or 0), m.group(1) == "b")), expr.strip())
        e = re.sub(r"\b([A-Z][A-Za-z0-9_]*\.[A-Za-z0-9_]+)\b", lambda m: repr(self.consts.get(m.group(1))), e)
        if "None" in e or not re.fullmatch(r"[0-9+\-*/(). eE]+", e) or not e.strip():
            return None
        try:
            return float(eval(e, {"__builtins__": {}}))              # only digits and + - * / ( ) reach here
        except Exception:
            return None

    def target(self, txt: str) -> tuple[list[float], float] | None:
        """a frame() target: V(x, y, z) (a person, 1.7 m), { pos: V(..), h: n } or the name of a constant that is one of those"""
        t = txt.strip()
        mm = re.search(r"(?:\bconst|,)\s+" + re.escape(t) + r"\s*(?::[^=]+)?=\s*([V{])", self.src) if re.fullmatch(r"[A-Za-z_]\w*", t) else None
        if mm:
            a = mm.end() - 1
            t = self.src[a:_balanced(self.src, a + 1, "(", ")")] if mm.group(1) == "V" else self.src[a:_balanced(self.src, a, "{", "}")]
        m = re.fullmatch(r"V\((.*)\)", t, re.S)
        if m:
            v = [self.num(a) for a in _split_top(m.group(1))]
            return (v, 1.7) if len(v) == 3 and None not in v else None
        m = re.fullmatch(r"\{\s*pos:\s*V\((.*?)\)\s*(?:,\s*h:\s*([^,}]+?))?\s*,?\s*\}", t, re.S)
        if m:
            v, h = [self.num(a) for a in _split_top(m.group(1))], self.num(m.group(2)) if m.group(2) else 1.7
            return (v, h) if len(v) == 3 and None not in v and h is not None else None
        return None

    def meta(self, txt: str) -> tuple[str | None, str | None]:
        """(size, angle) a frame() call declares, looking through orbit / dolly / tiltTo / lens"""
        t = txt.strip()
        if t in self.cams:
            return self.meta(self.cams[t])
        m = re.fullmatch(r"(orbit|dolly|tiltTo|lens)\((.*)\)", t, re.S)
        if m:
            return self.meta(_split_top(m.group(2))[0])
        m = re.fullmatch(r"frame\((.*)\)", t, re.S)
        if m:
            a = _split_top(m.group(1))
            return (a[1].strip("\"' "), a[2].strip("\"' ")) if len(a) >= 3 else (None, None)
        return None, None

    def cam(self, txt: str) -> list[float] | None:
        """a camera as [x, y, z, lx, ly, lz]: `cam(x, y, z, lx, ly, lz)` (the rest by the helper's defaults), `{ pos: V(..), look: V(..) }` or the name of a cam constant"""
        t = txt.strip()
        if t in self.cams:
            return self.cam(self.cams[t])
        m = re.fullmatch(r"cam\((.*)\)", t, re.S)
        if m:
            v = [self.num(a) for a in _split_top(m.group(1))]
            if len(v) < 3 or v[0] is None or v[1] is None or v[2] is None:
                return None
            x = v[0]
            d = self.cam_defaults or ["x", "1.0", "0.7"]

            def arg(i: int, dflt: str):
                if i < len(v):
                    return v[i]
                return x if dflt == "x" else self.num(dflt)
            out = [x, v[1], v[2], arg(3, d[0]), arg(4, d[1]), arg(5, d[2])]
            return None if any(o is None for o in out) else out
        m = re.fullmatch(r"frame\((.*)\)", t, re.S)
        if m:
            a = _split_top(m.group(1))
            tg = self.target(a[0]) if len(a) >= 3 else None
            sz, ag = (a[1].strip("\"' "), a[2].strip("\"' ")) if len(a) >= 3 else ("", "")
            if tg is None or sz not in RICKS3_FRAME or ag not in RICKS3_ELEV:
                return None
            side = w = None
            for kv in _split_top(a[3].strip().strip("{}")) if len(a) > 3 else []:
                k, _, v = kv.partition(":")
                if k.strip() == "side":
                    side = self.num(v)
                elif k.strip() == "w":
                    w = self.num(v)
            return frame_cam(tg[0], tg[1], sz, ag, side, w)
        m = re.fullmatch(r"(orbit|dolly|tiltTo|lens)\((.*)\)", t, re.S)
        if m:
            a = _split_top(m.group(2))
            base = self.cam(a[0]) if len(a) == 2 else None
            if base is None:
                return None
            if m.group(1) == "lens":
                return base   # B117: a lens changes the picture's width, not where the camera is or looks
            if m.group(1) == "tiltTo":
                tg = self.target(a[1]) if a[1].strip().startswith(("V(", "{")) or re.fullmatch(r"\s*[A-Za-z_]\w*\s*", a[1]) else None
                return base[:3] + tg[0] if tg else None
            k = self.num(a[1])
            if k is None:
                return None
            import math
            if m.group(1) == "dolly":
                return [base[q] + (base[3 + q] - base[q]) * k for q in range(3)] + base[3:]
            r = math.radians(k)
            dx, dz = base[0] - base[3], base[2] - base[5]
            return [base[3] + dx * math.cos(r) + dz * math.sin(r), base[1], base[5] - dx * math.sin(r) + dz * math.cos(r)] + base[3:]
        m = re.fullmatch(r"\{\s*pos:\s*V\((.*?)\)\s*,\s*look:\s*V\((.*?)\)\s*\}", t, re.S)
        if m:
            p, lk = [self.num(a) for a in _split_top(m.group(1))], [self.num(a) for a in _split_top(m.group(2))]
            return p + lk if len(p) == 3 and len(lk) == 3 and None not in p + lk else None
        return None


def ricks3_shots(r: _R3, total: float) -> tuple[list[tuple], list[str]]:
    """the `shots: Shot[] = [ { from, a, b?, ease? } ... ]` list of a ricks3 video as rows (from, ease, camera speed, look-at speed, a, b), and the problems reading it"""
    m = re.search(r"\bshots\s*:\s*Shot\[\]\s*=\s*\[", r.src)
    if not m:
        return [], ["FAIL ricks3 camera: no `shots: Shot[] = [ { from, a, b?, ease } ... ]` list in the video's files (the example's cast.ts has one): the camera cannot be checked"]
    end = _balanced(r.src, m.end() - 1, "[", "]")
    body, objs, i, bad = r.src[m.end():end - 1], [], 0, []
    while True:
        j = body.find("{", i)
        if j < 0:
            break
        k = _balanced(body, j, "{", "}")
        objs.append(body[j + 1:k - 1])
        i = k
    shots = []
    for o in objs:
        kv = {}
        for p in _split_top(o):
            mk = re.match(r"\s*(\w+)\s*:(.*)", p, re.S)
            if mk:
                kv[mk.group(1)] = mk.group(2).strip()
        t = r.num(kv.get("from", ""))
        a = r.cam(kv.get("a", ""))
        b = r.cam(kv["b"]) if "b" in kv else a
        if t is None or a is None or b is None:
            bad.append(f"FAIL ricks3 camera: cannot read the shot `{o.strip()[:70]}`: write `from` as a number, T.x or a word time, and the cameras with cam(x, y, z, lx, ly, lz) or V(...) numbers")
            continue
        sz, ag = r.meta(kv.get("a", ""))
        if "glide" in kv and r.num(kv["glide"]) is None:
            bad.append(f"FAIL camera (B189): cannot read `glide: {kv['glide']}` at {t:.1f}s: write it as a number of seconds")
        meta = {"glide": (r.num(kv["glide"]) or 0.0) if "glide" in kv else 0.0, "target": kv.get("target", "").strip("\"' "), "size": kv.get("size", sz or "").strip("\"' ") or None, "angle": kv.get("angle", ag or "").strip("\"' ") or None}
        shots.append((t, kv.get("ease", '"io"').strip("\"' "), a, b, meta))
    shots.sort(key=lambda x: x[0])
    rows = []
    for i, (t, ez, a, b, meta) in enumerate(shots):
        d = max((shots[i + 1][0] if i + 1 < len(shots) else total) - t - meta["glide"], 0.05)
        dp = sum((a[q] - b[q]) ** 2 for q in range(3)) ** .5
        dl = sum((a[q] - b[q]) ** 2 for q in range(3, 6)) ** .5
        rows.append((t, ez, dp / d, dl / d, a, b, meta))
    return rows, bad


def ricks3_camera(r: _R3, total: float) -> list[str]:
    """B67 / B69 as amended for ricks3 (ian 2026-12-01, an ACTIVE but smooth camera): at least 60 % of the shots move (0.06 m/s or more; B86: a static hold is allowed for an insert to read), none above 0.9 m/s,
    at least 2 kinds of easing among the moving shots, and the last shot ends on the first shot's framing (the loop)."""
    rows, out = ricks3_shots(r, total)
    if not rows:
        return out
    moving = [x for x in rows if max(x[2], x[3]) >= 0.06 or x[6]["glide"]]
    lo, hi, hold, far = RICKS3_GLIDE
    for i, x in enumerate(rows):
        g = x[6]["glide"]
        if not g:
            continue
        rest = (rows[i + 1][0] if i + 1 < len(rows) else total) - x[0] - g
        if i == 0:
            out.append("FAIL camera (B189): the first shot has a `glide`: there is no shot to glide from")
            continue
        gone = max(sum((rows[i - 1][5][q] - x[4][q]) ** 2 for q in part) ** .5 for part in (range(3), range(3, 6)))
        if not lo <= g <= hi:
            out.append(f"FAIL camera (B189): the glide at {x[0]:.1f}s takes {g:.2f} s: {lo} to {hi} s")
        if rest < hold - 0.005:
            out.append(f"FAIL camera (B189): the glide at {x[0]:.1f}s is held only {rest:.2f} s before the next move: at least {hold} s, or it reads as zoom in, zoom out; drop this stop and frame both things in one picture")
        if gone > far:
            out.append(f"FAIL camera (B189): the glide at {x[0]:.1f}s goes {gone:.1f} m: at most {far:.0f} m, farther is a cut")
    if len(moving) * 100 < 60 * len(rows):
        out.append(f"FAIL camera (B67, B86): {len(moving)} of {len(rows)} shots move, at least 60 % must (an active camera, 0.06 m/s or more; the rest are inserts held to be read)")
    fast = [f"{x[0]:.1f}s ({max(x[2], x[3]):.2f} m/s)" for x in rows if max(x[2], x[3]) > 0.9]
    if fast:
        out.append(f"FAIL camera (B67): too fast at {', '.join(fast[:6])}: at most 0.9 m/s")
    kinds = {x[1] for x in moving} | {"glide" for x in moving if x[6]["glide"]}
    if len(kinds) < 2:
        out.append(f"FAIL camera (B69): the moving shots use {len(kinds)} kind of easing ({', '.join(sorted(kinds)) or 'none'}); use at least 2 of io, lin, out, in")
    first, last = rows[0][4], rows[-1][5]
    if max(abs(first[q] - last[q]) for q in range(6)) > 0.05:
        out.append("FAIL loop (B41, B29): the last shot does not end on the first shot's framing (camera and look-at within 5 cm): the picture must close the loop")
    return out


def _pitch(c: list[float]) -> float:
    """degrees the camera looks down (negative = looks up)"""
    import math
    return math.degrees(math.atan2(c[1] - c[4], math.hypot(c[0] - c[3], c[2] - c[5]) or 1e-9))


def _size_of(c: list[float]) -> str:
    """the shot size of a hand-written camera, from its distance to the look-at point (used when a shot declares no size and no frame())"""
    d = sum((c[q] - c[3 + q]) ** 2 for q in range(3)) ** .5
    return "aerial" if c[1] >= 4 and d > 12 else "wide" if d > 6.5 else "medium" if d > 4 else "close" if d > 2.5 else "insert"


def ricks3_narrative(r: _R3, total: float) -> list[str]:
    """B86 (ian 2026-12-01, from his analysis of three Ricks videos): the camera picks the subject of the word. For videos made after B86: every shot names its `target`,
    no 3 shots in a row at one size, a top or steep high shot, an aerial, a low angle, a small detail followed by a wide, and the billboard limit (people only small in steep shots)."""
    rows, out = ricks3_shots(r, total)
    if not rows:
        return []
    miss = [f"{x[0]:.1f}s" for x in rows if not x[6]["target"]]
    if miss:
        out.append(f"FAIL camera (B86): {len(miss)} shot(s) have no `target` ({', '.join(miss[:6])}): write the word or thing the voice names at that time (`target: \"es\"`), the shot list follows the target list")
    sizes = [x[6]["size"] or _size_of(x[4]) for x in rows]
    for i in range(len(rows) - 2):
        if sizes[i] == sizes[i + 1] == sizes[i + 2]:
            out.append(f"FAIL camera (B86): 3 shots in a row at the size `{sizes[i]}` ({rows[i][0]:.1f}s to {rows[i + 2][0]:.1f}s): change the size when the target changes (macro, medium, wide)")
            break
    pit = [(_pitch(x[4]), _pitch(x[5])) for x in rows]
    top = any(max(p) >= 45 for p in pit) or any(x[6]["angle"] in ("top", "high") for x in rows)
    aer = any(max(x[4][1], x[5][1]) >= 4 for x in rows) or any(s == "aerial" for s in sizes)
    low = any(min(p) <= -8 for p in pit) or any(x[6]["angle"] == "low" for x in rows)
    for ok, what in ((top, "no top-down or steep high-angle insert (45 degrees or more down) on the contents or layout"), (aer, "no aerial or establishing shot (camera 4 m or more up)"), (low, "no low angle (camera under the subject's chest, looking up)")):
        if not ok:
            out.append(f"FAIL camera (B86): the video has {what}: the angle follows what the voice names")
    if not any(sizes[i] in ("insert", "close") and sizes[i + 1] in ("wide", "aerial") for i in range(len(sizes) - 1)):
        out.append("FAIL camera (B86): no small detail (insert or close-up) is followed by a wide or aerial shot: a macro, then the large consequence, at least once")
    for x, p, sz in zip(rows, pit, sizes):
        if max(abs(p[0]), abs(p[1])) > 30 and sz in ("close", "medium"):
            out.append(f"FAIL camera (B86): the shot at {x[0]:.1f}s is {max(abs(p[0]), abs(p[1])):.0f} degrees steep at size `{sz}`: people are flat cards that turn by yaw only, so a shot steeper than 30 degrees is an `insert` of a prop or a `wide` / `aerial` with people small")
        elif sz == "close" and max(abs(p[0]), abs(p[1])) > 20:
            out.append(f"FAIL camera (B86): the close-up at {x[0]:.1f}s is {max(abs(p[0]), abs(p[1])):.0f} degrees off level: a person's close-up stays within 20 degrees")
    return out


def ricks3_walks(r: _R3) -> list[str]:
    """B64 / B84: check walks and runs in time order, sharing one position per person."""
    def seconds(expr: str) -> float | None:
        def indexed(m: re.Match) -> str:
            i = int(m[1])
            return str(r.words[i].get("a")) if i < len(r.words) else "None"
        return r.num(re.sub(r"\bwa\(\s*(\d+)\s*\)", indexed, expr))

    out, at = [], {}
    for m in re.finditer(r"\{\s*name:\s*\"(\w+)\"[^{}]*?\bat:\s*\[\s*([-0-9.]+)\s*,\s*([-0-9.]+)\s*\]", r.src):
        at[m.group(1)] = (float(m.group(2)), float(m.group(3)))
    tr = re.search(r"\btracks\s*:\s*Record<[^>]*>\s*=\s*\{", r.src)
    if not tr:
        return out
    block = r.src[tr.end() - 1:_balanced(r.src, tr.end() - 1, "{", "}")]
    for track in _split_top(block[1:-1]):
        mm = re.search(r"\b(\w+):\s*\[", track)
        if not mm:
            continue
        name, pos = mm[1], at.get(mm[1])
        seg = track[mm.end() - 1:_balanced(track, mm.end() - 1, "[", "]")]
        # Keep the old static check's scope for walking-only tracks. Compact
        # legacy extras can be generated by flatMap and are checked at render.
        if not re.search(r"\brun\s*:", seg) and not re.search(r"^[ \t]{2}\w+:\s*\[", track, re.M):
            continue
        walks = []
        for w in re.finditer(r"\{\s*t:\s*([^{}]+?),\s*(walk|run):\s*\[([^\]]*)\]\s*,\s*dur:\s*([^}]+)", seg):
            walks.append((seconds(w[1]), w[2], w[3], _split_top(w[4])[0]))
        walks.sort(key=lambda x: (x[0] is None, x[0] or 0))
        for t, gait, xz, dur in walks:
            limit = RICKS3_SPEED[gait]
            to, d = [r.num(v) for v in xz.split(",")], seconds(dur)
            if pos is None or t is None or d is None or None in to or len(to) != 2:
                out.append(f"FAIL {gait} (B64): cannot read a {gait} of {name} ({xz.strip()}, dur {dur.strip()}), check the start, destination and times")
                continue
            dist = ((to[0] - pos[0]) ** 2 + (to[1] - pos[1]) ** 2) ** .5
            if d <= 0 or dist / d > limit + 1e-9:
                out.append(f"FAIL {gait} (B64): a {gait} of {dist / d if d > 0 else 99:.2f} m/s at {t:.1f} s ({name}) exceeds {limit} m/s. Allow at least {dist / limit:.2f} s or shorten the distance")
            pos = (to[0], to[1])
    return out


def ricks3_foreground(folder: Path) -> list[str]:
    """B85: a foreground object is a prop at a fixed world position; geometry positioned from the camera (`cam.pos`, `cam.look`) rides along with every shot and reads as a render bug"""
    out = []
    for f in sorted(folder.iterdir()):
        if f.suffix in (".ts", ".tsx") and f.name not in ("sfx.ts", "cast.ts", "plan.ts"):
            for n, ln in enumerate(f.read_text(encoding="utf-8").split("\n"), 1):
                if re.search(r"\bcam\.(pos|look)\b", ln.split("//")[0]):
                    out.append(f"FAIL foreground (B85): {f.name}:{n} positions something from the camera (`cam.pos` / `cam.look`): a foreground object is a prop at a FIXED world position (textured, readable where the frame cuts it), never placed from the camera")
    return out


def _paren(src: str, i: int) -> str:
    """the text of the parenthesis that opens at src[i] (string-unaware, enough for a painted() call)"""
    d = 0
    for j in range(i, len(src)):
        d += (src[j] == "(") - (src[j] == ")")
        if d == 0:
            return src[i:j + 1]
    return src[i:]


def _own_sources(folder: Path):
    return [(f, f.read_text(encoding="utf-8")) for f in sorted(folder.iterdir()) if f.suffix in (".ts", ".tsx") and f.name not in ("sfx.ts", "cast.ts", "plan.ts")]


SMALL_BOX = 1.5   # B105: a plain box no side of which is longer than this (m) is a prop, not a wall, a floor or the ground


def _small_boxes(src: str) -> int:
    """B105: plain boxes with a literal size of at most SMALL_BOX on every side (`RBox` / `RB` size, `boxGeometry` args; a bare `<boxGeometry />` is a scaled prop)"""
    num = r"\s*-?\d*\.?\d+\s*"
    sizes = re.findall(r"<(?:RBox|RB)\b[^>]*?\bsize=\{\[([^\]]*)\]\}", src) + re.findall(r"<boxGeometry\s+args=\{\[([^\]]*)\]\}", src)
    lit = [[float(x) for x in s.split(",")] for s in sizes if re.fullmatch(f"{num},{num},{num}", s)]
    return sum(1 for s in lit if max(abs(x) for x in s) <= SMALL_BOX) + len(re.findall(r"<boxGeometry\s*/>", src))


def ricks3_sfx_times(folder: Path) -> list[str]:
    """B111 (new videos only): every sound time in sfx.ts comes from the voice (`T` and `shots` of cast.ts), so a new voice moves every sound with it"""
    try:
        src = (folder / "sfx.ts").read_text(encoding="utf-8")
    except OSError:
        return []
    hits = [n for n, line in enumerate(src.splitlines(), 1) if re.search(r"\badd\(\s*-?\d|\bCUTS\s*=\s*\[\s*-?\d", line)]
    if not hits:
        return []
    return [f"FAIL sound times (B111): sfx.ts lines {', '.join(map(str, hits[:8]))}{' ...' if len(hits) > 8 else ''} write a time as a number: write it from the voice, `add(T.<word> + 0.1, ...)`, and the cuts as `shots.slice(1).map((s) => s.from)` (import `T` and `shots` from ./cast.ts)"]


def ricks3_solids(r: _R3) -> list[str]:
    """B107 (new videos only): the cast passes its solids, `makeCast(members, tracks, SOLIDS)`, so act.ts refuses anyone standing in or walking through a thing or a person"""
    if re.search(r"\bmakeCast\(\s*\w+\s*,\s*\w+\s*,\s*\w+", r.src):
        return []
    return ["FAIL solids (B107): cast.ts calls makeCast without its solids: export `SOLIDS: Solid[]` (the footprint of every bench, post, bucket, vehicle, wall and stall people walk near) and call `makeCast(members, tracks, SOLIDS)`; then `node scripts/ricks3Paths.mts <slug>`"]


def ricks3_underfoot(folder: Path) -> list[str]:
    """B119 (new videos only): the scene puts small things round the people's feet (`underfoot` in the SceneDef: grass, gravel, soil, rubble, leaves)"""
    src = "\n".join(txt for _, txt in _own_sources(folder))
    if not re.search(r"\bSceneDef\b|<RicksScene\b", src) or re.search(r"\bunderfoot\s*:", src):
        return []
    return ["FAIL underfoot (B119): no SceneDef sets `underfoot`: people stand AMONG things, so give the scene `underfoot: \"grass\" | \"gravel\" | \"soil\" | \"rubble\" | \"leaves\"` for its ground, or patches `[{ kind, who?, at? }]` per person and at a hole or a chair (`src/ricks3/underfoot.ts`, the study `src/ricks3/RoadsideStudy.tsx`)"]


def ricks3_roles(folder: Path) -> list[str]:
    """B120 (new videos only): every person says their role (`role: "satpam"`, src/ricks3/roles.ts), so makeCast can check the garment, hat, hair and job items"""
    src = "\n".join(txt for _, txt in _own_sources(folder))
    missing = [m.group(1) for m in re.finditer(r"(?:const|let)\s+(\w+)\s*:\s*Person\s*=\s*\{([^}]*)\}", src) if not re.search(r"\brole\s*:", m.group(2))]
    if not missing:
        return []
    return [f"FAIL roles (B120): {', '.join(missing)} give no `role`: give every person a role from `src/ricks3/roles.ts` (penjual, satpam, petani, pelajar, warga, ...) and dress them in what that role allows; makeCast refuses a look that does not fit (the sheet `RicksRoleSheet` shows one person per role)"]


def ricks3_women(folder: Path) -> list[str]:
    """B124 (as makeCast, so an AI that cannot render learns it here): at most one woman (`lashes: true`) among the people with a role, and two men beside her"""
    src = "\n".join(txt for _, txt in _own_sources(folder))
    people = [m.group(1) for m in re.finditer(r"(?:const|let)\s+\w+\s*:\s*Person\s*=\s*\{([^}]*)\}", src) if re.search(r"\brole\s*:", m.group(1))]
    women = [x for x in people if re.search(r"\blashes\s*:\s*true", x)]
    if len(women) > 1 or (women and 2 * len(women) >= len(people)):
        return [f"FAIL women (B124): {len(women)} of the {len(people)} people are women: the lead is a man, at most one woman and only when the story needs her, with at least two men beside her (makeCast refuses the cast)"]
    return []


# B126: the night words of src/ricks3/timeOfDay.ts ("semalam", last night, is not one)
NIGHT = re.compile(r"(?<![^\W\d_])(subuh[^\W\d_]*|dini hari|tengah malam|malam[^\W\d_]*|magh?rib|isya|sebelum fajar|jam (?:satu|dua|tiga|empat|[1-4]) pagi)(?![^\W\d_])", re.I)


def ricks3_time(folder: Path) -> list[str]:
    """B126 (a WARN, as styleCheck's FLAG: "pasar subuh" names a market, not the hour): a narration that names a night time sets `time: "night"` in its SceneDefs"""
    try:
        beats = json.loads((folder / "story.json").read_text(encoding="utf-8")).get("beats", [])
    except (OSError, ValueError):
        return []
    said = sorted({m.group(1).lower() for b in beats for m in NIGHT.finditer(b.get("narration") or "")})
    if not said or any(re.search(r'\btime\s*:\s*"night"', txt) for _, txt in _own_sources(folder)):
        return []
    return [f"WARN time of day (B126): the narration says {', '.join(said)} but no SceneDef sets `time: \"night\"`: a night story sets it in the main and the outro SceneDef (a dark sky with stars, its lamps and fires as point lights), unless the word only names a thing (\"pasar subuh\")"]


def ricks3_look(folder: Path) -> list[str]:
    """B99, B100, B105 FAILs (new videos only): no pin of an older set look, real-looking materials made in code, a ground that runs past every frame,
    props modelled in code (made.tsx `Made` parts, B112, or Lathe / Tube / Bevel) and no loaded file (texture, model)"""
    out, src = [], ""
    for f, txt in _own_sources(folder):
        src += txt
        for n, ln in enumerate(txt.split(chr(10)), 1):
            code = ln.split("//")[0]
            m = re.search(r"""\blook\s*:\s*["'](v1|toon|toon-line|toon-flat)["']""", code)
            if m:
                out.append(f"FAIL set look (B99): {f.name}:{n} pins look \"{m.group(1)}\" (an older set): only the videos made before B99 pin it, a new video uses the default \"rich\" set")
    if not re.search(r"\bph=|<PBRMat\b|<(?:PHGround|Lawn|PaintedGround)\b|\brich=\{", src):
        out.append("FAIL set look (B99): the set uses no real-looking material: floors, walls, wood, ground and roofs are `PBRMat ph=` / `RBox ph=` / `PHGround ph=` materials made in code (B105, `src/ricks3/proctex.ts`: wood, planks, plaster, tiles, terracotta, grass, concrete, roof, brick, fabric)")
    plain, model = len(re.findall(r"<Cyl\b|cylinderGeometry|sphereGeometry|coneGeometry", src)) + _small_boxes(src), len(re.findall(r"<(?:Lathe|Tube|Bevel|Extrude|Blob|Made|Craft|" + RICKS_PLACES + r")\b|\b(?:lathe|tube|ext|rbox|sculpt|craft|block)\(", src))
    if not model:
        out.append("FAIL modelled props (B105): no prop is modelled: pots, cups, jars, bottles, bowls, handles, pipes, bars and counters are MADE props (B112: `<Made>` from `src/ricks3/made.tsx`, parts built with `lathe` / `tube` / `ext` / `rbox`, soft ones with `sculpt` from `src/ricks3/sdf.ts` (B113), the worked examples `src/ricks3/madeExample.tsx` and `sculptExample.ts`) or `Lathe` / `Tube` / `Bevel` / `Extrude` / `Blob` from `src/ricks3/shapes.tsx` (a rim, a belly, a curved handle), never a plain box or cylinder")
    elif plain > model:
        out.append(f"FAIL modelled props (B105): {plain} plain primitives (cylinders, spheres, cones, boxes of at most {SMALL_BOX} m) against {model} modelled shapes: the props are mostly primitives; model them as `<Made>` props (B112, `src/ricks3/made.tsx`) or with `Lathe` / `Tube` / `Bevel` / `Extrude` / `Blob` (walls, floors and the ground, boxes over {SMALL_BOX} m, are not counted)")
    m = re.search(r"staticFile\(|useGLTF|useTexture|TextureLoader|GLTFLoader|\.(glb|gltf|obj|fbx|jpe?g|png|webp|hdr|exr)[\"']", src)
    if m:
        out.append(f"FAIL no downloaded assets (B105): the world loads a file ({m.group(0)}): every model and texture is made in code, so the video builds outside this repo too")
    if not re.search(r"<(?:PHGround|Lawn|PaintedGround)\b", src):
        out.append("FAIL no off-stage (B100): the world has no `PHGround` (or `Lawn` / `PaintedGround`, B187): the ground runs past every frame edge and the set stands among buildings, never in empty sky (`src/ricks3/stage.tsx`)")
    return out


RICKS_PLACES = "Ruko|Tower|Angkot|TiangListrik|Curb|PitWall|Heap|Excavator|DumpTruck|Barrier|Container|HarbourCrane|CargoShip|Bollard|Hall|Conveyor|PressMachine|Tank"   # B188: the parts of src/ricks3/places.tsx
SMOOTH_SEG, SMOOTH_TUBE, SMOOTH_TUBE_R, SMOOTH_SMALL = 32, 64, 12, 0.5   # B156: round segments, tube length segments, tube round segments, a small prop (m)


def _num(s: str) -> float | None:
    try:
        return float(s.strip())
    except ValueError:
        return None


def ricks3_smooth(folder: Path) -> list[str]:
    """B156 WARNs (shade smooth): a round thing with fewer than 32 segments round (Lathe, Cyl, Blob, cylinder, sphere, lathe(), LatheGeometry, a curve's
    getPoints), a tube with fewer than 64 along or 12 round, and a sharp-edged small prop (a plain boxGeometry or cylinderGeometry under 0.5 m); a line
    with a `lowpoly:` comment (a far background thing, a hex nut) is left out"""
    hits = []
    for f, txt in _own_sources(folder):
        lines = txt.split(chr(10))
        def flag(i: int, what: str) -> None:
            n = txt.count(chr(10), 0, i)
            if "lowpoly:" not in lines[n]:
                hits.append(f"{f.name}:{n + 1} {what}")
        for m in re.finditer(r"<(Lathe|Cyl|Blob|Tube)\b[^>]*?\bseg=\{(\d+)\}", txt):
            lim = SMOOTH_TUBE if m.group(1) == "Tube" else SMOOTH_SEG
            straight = m.group(1) == "Tube" and (p := re.search(r"\bpts=\{\[(.*?)\]\}", m.group(0))) and p.group(1).count("[") == 2   # a 2-point tube is a straight rod: length segments add nothing
            if int(m.group(2)) < lim and not straight:
                flag(m.start(), f"{m.group(1)} seg {m.group(2)} (< {lim})")
        for m in re.finditer(r"<(cylinderGeometry|sphereGeometry|boxGeometry)\s+args=\{\[", txt):
            a = [_num(x) for x in _split_top(txt[m.end():txt.find("]", m.end())])]   # args={[ ... ]}: plain numbers or expressions, no nested [
            kind = m.group(1)
            if kind == "cylinderGeometry" and len(a) >= 4 and a[3] is not None and a[3] < SMOOTH_SEG:
                flag(m.start(), f"cylinderGeometry {int(a[3])} segments (< {SMOOTH_SEG})")
            if kind == "sphereGeometry" and len(a) >= 2 and a[1] is not None and a[1] < SMOOTH_SEG:
                flag(m.start(), f"sphereGeometry {int(a[1])} segments (< {SMOOTH_SEG})")
            size = [2 * abs(a[0]), 2 * abs(a[1]), abs(a[2])] if kind == "cylinderGeometry" and None not in a[:3] and len(a) >= 3 else \
                [abs(x) for x in a[:3]] if kind == "boxGeometry" and len(a) >= 3 and None not in a[:3] else []
            if size and max(size) < SMOOTH_SMALL:
                flag(m.start(), f"a sharp {kind} {max(size):.2f} m (a small prop: Bevel / rbox / Lathe)")
        for m in re.finditer(r"\b(lathe|tube|LatheGeometry|TubeGeometry)\(", txt):
            a = _split_top(_paren(txt, m.end() - 1)[1:-1])
            k = m.group(1)
            if k in ("lathe", "LatheGeometry") and len(a) >= 2 and (v := _num(a[1])) is not None and v < SMOOTH_SEG:
                flag(m.start(), f"{k} {int(v)} segments (< {SMOOTH_SEG})")
            if k == "TubeGeometry" and len(a) >= 2 and (v := _num(a[1])) is not None and v < SMOOTH_TUBE:
                flag(m.start(), f"TubeGeometry {int(v)} along (< {SMOOTH_TUBE})")
            r = a[3] if k == "TubeGeometry" and len(a) >= 4 else a[3] if k == "tube" and len(a) >= 4 else None
            if r is not None and (v := _num(r)) is not None and v < SMOOTH_TUBE_R:
                flag(m.start(), f"{k} {int(v)} round (< {SMOOTH_TUBE_R})")
        for m in re.finditer(r"\.get(?:Spaced)?Points\((\d+)\)", txt):
            if int(m.group(1)) < SMOOTH_SEG:
                flag(m.start(), f"getPoints({m.group(1)}) (< {SMOOTH_SEG})")
    if not hits:
        return []
    return [f"WARN shade smooth (B156): {len(hits)} round or sharp part(s) a close shot shows faceted: {'; '.join(hits[:8])}{' ...' if len(hits) > 8 else ''}; "
            f"give round things {SMOOTH_SEG}+ segments ({48} for an insert), tubes {SMOOTH_TUBE}+ along and {SMOOTH_TUBE_R}+ round, small made things a bevel (Bevel, rbox), "
            "or mark a far background thing `// lowpoly: <why>`"]


def ricks3_look_warnings(folder: Path) -> list[str]:
    """B87 WARNs: a painted() drawing that loops more than about 60 times is a noise texture (grain, flakes, grit); use a flat helper or fewer marks. B114: a scene with no sounds (`hits`)"""
    out = []
    for f, txt in _own_sources(folder):
        for m in re.finditer(r"\bpainted\(", txt):
            body = _paren(txt, m.end() - 1)
            big = [int(k) for k in re.findall(r"\w\s*<\s*(\d+)", body) if int(k) > 60]
            if big:
                out.append(f"WARN set texture (B87): {f.name}:{txt.count(chr(10), 0, m.start()) + 1} a painted() texture loops {max(big)} times (noise): use a material kind made in code (`ph=`, B105) in place of painted noise")
    out += ricks3_smooth(folder)
    src = "\n".join(txt for _, txt in _own_sources(folder))
    if folder.name not in RICKS3_TONE_V1 and re.search(r"<RicksScene\b", src) and not re.search(r"""\btone\s*:\s*["']deep["']""", src):
        out.append('WARN deep set (B210): no SceneDef sets `tone: "deep"`: a new video has a dark ground, deep walls behind the heads and a strong sky, so the white faces stand out')
    if folder.name not in RICKS3_TONE_V1 and re.search(r"<RicksScene\b", src) and not re.search(r"\bloose\s*:\s*true\b", (folder / "cast.ts").read_text(encoding="utf-8") if (folder / "cast.ts").exists() else src):
        out.append("WARN loose body (B211): no Member has `loose: true`: only the hands and the mouth move and the person stands stiff on two straight legs")
    if folder.name not in RICKS3_FPS30 and re.search(r"<RicksScene\b", src):
        story = (folder / "story.json").read_text(encoding="utf-8") if (folder / "story.json").exists() else ""
        if not re.search(r'"fps"\s*:\s*60\b', story) or re.search(r"\bFPS\s*=\s*30\b", src):
            out.append('WARN frame rate (B216): a new ricks video is 60 fps: `"fps": 60` in story.json AND `const FPS = storyJson.fps` in index.tsx (a fixed 30 there plays a 60 fps video at half speed)')
    if folder.name not in RICKS3_INK_V1 and re.search(r"<RicksScene\b", src):
        if not re.search(r"""\blook\s*:\s*["']ink["']""", src):
            out.append('WARN ink line (B190): no SceneDef sets `look: "ink"`: a new video gives its things the thin dark line and the stepped light')
        if not re.search(r"\bglide\s*:", (folder / "cast.ts").read_text(encoding="utf-8") if (folder / "cast.ts").exists() else src):
            out.append("WARN camera (B189): no shot has a `glide`: inside one place the camera glides to the next thing the voice names (`glide: 0.6`) and cuts only to another place, an aerial or a steep insert")
        if len(re.findall(r"<RicksScene\b", src)) > 1:
            sound = (folder / "sfx.ts").read_text(encoding="utf-8") if (folder / "sfx.ts").exists() else ""
            if not re.search(r"\bstart\s*:", src):
                out.append("WARN loop (B191): the last RicksScene has no `start`: it replays the hook and frame 0 jumps back; give it `start: (F(LOOP_IN) - end) / FPS`, so the last frame is the one before the first")
            if not re.search(r"\bloop\s*:\s*true\b", sound):
                out.append("WARN loop (B191): `music` in sfx.ts has no `loop: true`: the bed fades to silence at the end and the loop is heard")
    if re.search(r"<RicksScene\b", src) and not re.search(r"\bhits\s*:", src):
        out.append("WARN sounds move the set (B114): no SceneDef passes `hits: sfx(story)`: the lamps, steam and hanging things (alive.tsx) only answer the sounds when the scene has them")
    return out


def ricks3_lines(folder: Path, total: float | None = None) -> list[str]:
    """every ricks3 check of pack_check; [] means nothing to refuse"""
    src = "\n".join(f.read_text(encoding="utf-8") for f in sorted(folder.iterdir()) if f.suffix in (".ts", ".tsx") and f.name != "sfx.ts")
    try:
        words = json.loads((folder / "words.json").read_text(encoding="utf-8"))
    except (OSError, ValueError):
        words = []
    if total is None:
        try:
            total = sum(b.get("dur", 0) for b in json.loads((folder / "story.json").read_text(encoding="utf-8")).get("beats", []))
        except (OSError, ValueError):
            total = 60.0
    r = _R3(src, words)
    return ricks3_camera(r, total) + ([] if folder.name in RICKS3_CAMERA_V1 else ricks3_narrative(r, total)) + ricks3_walks(r) + ([] if folder.name in RICKS3_SOLIDS_V1 else ricks3_solids(r)) + ([] if folder.name in RICKS3_SFX_V1 else ricks3_sfx_times(folder)) + ricks3_foreground(folder) + ([] if folder.name in RICKS3_UNDERFOOT_V1 else ricks3_underfoot(folder)) + ([] if folder.name in RICKS3_ROLE_V1 else ricks3_roles(folder) + ricks3_women(folder)) + ricks3_time(folder) +([] if folder.name in RICKS3_LOOK_V1 + RICKS3_LOOK_TOON else ricks3_look(folder))


RICKS_V1 = ("anak-begadang-yang-jajan-tiap", "anak-kos-yang-menyimpan-nasi-d", "kantor-berhantu", "kucing-punya-refleks-memutar-b", "penjual-es-puter-yang-menabur",
            "petugas-spbu-yang-meminta-pela", "teknisi-tv-keliling-yang-memot", "tentara-bersenjata-mesin-yang")   # made before the ricks3 kit (B88): left as they are


def is_ricks3(folder: Path) -> bool:
    return any("ricks3/" in f.read_text(encoding="utf-8") for f in folder.iterdir() if f.suffix in (".ts", ".tsx"))


def check(folder: Path) -> list[str]:
    out = []
    need = [f for f in ("index.tsx", "story.json", "meta.json") if not (folder / f).exists()]
    if need:
        return [f"FAIL missing file(s): {', '.join(need)}"]
    idx = (folder / "index.tsx").read_text(encoding="utf-8")
    src = {f.name: f.read_text(encoding="utf-8") for f in folder.iterdir() if f.suffix in (".ts", ".tsx")}
    if len(idx.encode()) < STUB_BYTES and not any((folder / n).exists() for n in ("cast.ts", "scene.ts")):
        out.append(f"FAIL index.tsx is {len(idx.encode())} bytes: a stub that draws no scene (real ones are 7 to 31 KB). Draw the set, the hero and the parts of every beat like the example.")
    try:
        look = json.loads((folder / "story.json").read_text(encoding="utf-8")).get("look")
    except ValueError:
        look = None
    for f, s in src.items():                                         # must 3a: every colour is a token (looks ricks, blocky, horor and mini paint their own 3D colours, B46, B146, B201, B207: no check)
        hits = sorted(set(COLOUR.findall(s))) if look not in ("ricks", "blocky", "horor", "mini") else []
        if hits:
            out.append(f"FAIL {f}: literal colour(s) {', '.join(hits[:6])}{' ...' if len(hits) > 6 else ''}: use the tokens of tokens.ts only, imported from the design API")
    toks = set(re.findall(r"^export const ([A-Z][A-Z0-9_]+) =", (HERE / "tokens.ts").read_text(encoding="utf-8"), re.M)) if (HERE / "tokens.ts").exists() else set()
    have = {n.strip().removeprefix("type ").split(" as ")[-1].strip() for blk in re.findall(r"import\s*(?:type\s*)?\{([^}]*)\}", idx) for n in blk.split(",")}   # `ISO_VIVID as ISO` names ISO
    have |= set(re.findall(r"\b(?:const|let|var|function)\s+([A-Z][A-Z0-9_]+)\b", idx))
    miss = sorted(t for t in toks if re.search(rf"\b{t}\b", idx) and t not in have)
    if miss:
        out.append(f"FAIL index.tsx uses {', '.join(miss)} without importing: add to the import from \"../../src/design/index.ts\" (it builds, then dies at render with \"X is not defined\")")
    try:
        story = json.loads((folder / "story.json").read_text(encoding="utf-8"))
    except ValueError:
        return out + ["FAIL story.json is not valid JSON"]
    if story.get("look") == "blocky":                                # B147: its own text (bricks) and its own sound, not the other channels'
        if "BlockCaptions" not in idx or "ricks3/Captions" in idx or "<Banner" in idx:
            out.append("FAIL text format (B147): look blocky shows the narration as plain-text subtitles with `BlockCaptions` (src/blocky/BlockText.tsx), never the ricks3 `Captions` or a <Banner>")
        if "export function own" not in src.get("sfx.ts", ""):
            out.append("FAIL sound (B147): look blocky makes its own sound: sfx.ts exports `own(story, seconds)` built with src/blocky/synth.ts, no catalogue bed")
        if "src/blocky/" not in "\n".join(src.values()):
            out.append("FAIL look blocky (B146 g): the people and the set are built on the blocky kit (import from ../../src/blocky/)")
    elif story.get("look") == "horor":                               # B201: only the subtitle, its own sound, one wav per person
        if "<Rekam" not in idx or re.search(r"TopText|CaptionLayer|Captions|<Banner", idx):
            out.append("FAIL look horor (B201): the picture, the overlay and the subtitle are `<Rekam>` (src/horor/Rekam.tsx), with no other text")
        if not re.search(r"export (function|const) own\b", src.get("sfx.ts", "")):
            out.append("FAIL sound (B201): look horor makes its own sound: sfx.ts exports `own` made with src/horor/suara.ts, no catalogue sound or bed")
        for who in sorted({m.lower() for b in story.get("beats", []) for m in re.findall(r"^(\w+): ", b.get("narration") or "", re.M)}):
            if not (folder / f"{who}.wav").exists():
                out.append(f"FAIL voice (B201): {who}.wav is missing: every person of the story is a wav of their own in the video's folder")
    elif story.get("look") == "mini":                                # B207: the tag and the caption of <Mini>, its own sound
        if "<Mini" not in idx or re.search(r"TopText|<Banner", idx):
            out.append("FAIL look mini (B207): the picture, the tag and the caption are `<Mini>` (src/mini/Layar.tsx), with no TopText and no <Banner>")
        if not re.search(r"export (function|const) own\b", src.get("sfx.ts", "")):
            out.append("FAIL sound (B207): look mini makes its own sound: sfx.ts exports `own` made with src/mini/suara.ts, no catalogue sound or bed")
    elif story.get("look") != "ricks":                               # the channel's text format
        for what, bad in (("TopText", "TopText" not in idx), ("CaptionLayer", "CaptionLayer" not in idx), ("a <Banner> box (forbidden)", "<Banner" in idx)):
            if bad:
                out.append(f"FAIL text format: {what}: the top text is TopText, the bottom caption is CaptionLayer, never a Banner")
    beats = story.get("beats", [])                                   # B16: the beats the channel always has
    if not beats or beats[0].get("kind") != "hook":
        out.append("FAIL story.json: the first beat must be kind \"hook\"")
    if len(beats) > 1 and beats[1].get("kind") == "sting" and not _sting_ok(beats[1]):   # the sting is optional (B91); its words are the video's own (audit-005 #15)
        out.append("FAIL story.json: a sting beat has the sting words as its text (1 to 4 words) and its narration says the same words (B16 must 1; the sting itself is optional, B91)")
    if look == "ricks" and "ricks3/Scene" not in idx and folder.name not in RICKS_V1:   # B177: the ricks look is the ricks3 kit, never a drawing style of one's own
        out.append("FAIL index.tsx (B177): look ricks is drawn with the ricks3 kit: `RicksScene` from \"../../src/ricks3/Scene.tsx\", the cast in cast.ts, the set in world.tsx, as the first example; copy that folder and change it to the topic, never draw your own people or set")
    if look == "ricks":
        out += ricks3_lines(folder) if is_ricks3(folder) else ricks_camera(idx) + ricks_walks(idx)
    if not beats or beats[-1].get("kind") != "outro":
        out.append("FAIL story.json: the LAST beat must be kind \"outro\", the loop-back ending (B16 must 2)")
    for b in beats:
        if b.get("kicker") and not b.get("headline"):
            out.append(f"FAIL story.json beat {b.get('id')}: a kicker needs a headline too (or leave both out)")
    valid = section((HERE / "sfx-names.md").read_text(encoding="utf-8"), "All names") if (HERE / "sfx-names.md").exists() else set()
    rec = (HERE / "recent-used.md").read_text(encoding="utf-8") if (HERE / "recent-used.md").exists() else ""
    sfx_src = src.get("sfx.ts", "")
    calls = [_split_top(sfx_src[m.end():_balanced(sfx_src, m.end() - 1, "(", ")") - 1]) for m in re.finditer(r"\badd\(", sfx_src)]   # the 2nd argument: add(P.wordAt("hook", "dapurmu"), "claves") names claves
    used_sfx = {mm.group(1) for a in calls if len(a) > 1 and (mm := re.fullmatch(r'\s*"([a-z0-9-]+)"\s*', a[1]))}
    if valid and used_sfx - valid:
        out.append(f"FAIL sfx.ts: unknown sound name(s) {', '.join(sorted(used_sfx - valid))}: only the names of sfx-names.md exist")
    reused = sorted(n for n in used_sfx & section(rec, "Sound names") if not n.startswith("jingle-"))
    if reused:
        out.append(f"FAIL sfx.ts: sound name(s) used by the 10 recent videos: {', '.join(reused)}: pick others from sfx-names.md")
    try:
        kind = json.loads((folder / "set.json").read_text(encoding="utf-8")).get("kind", "")
    except (OSError, ValueError):
        kind = ""
    if story.get("look") in ("2d", "iso"):                           # B75 (2d), B106 (iso): several places, not one still set
        try:
            places = json.loads((folder / "set.json").read_text(encoding="utf-8")).get("places", [])
        except (OSError, ValueError):
            places = []
        if not isinstance(places, list) or len({str(x) for x in places}) < 3:
            out.append(f'FAIL set.json: a {story.get("look")} video has at least 3 places ({"B75" if story.get("look") == "2d" else "B106"}): add "places": ["...", "...", "..."] (another room, a cross section, another side, a zoom into a lens), each drawn in index.tsx; a camera push over one drawing is not a place')
    if story.get("look") == "iso" and not any("isoOrder(" in f.read_text(encoding="utf-8") for f in folder.glob("*.tsx")):   # B106 g
        out.append("FAIL index.tsx: an iso video draws the objects of each place through isoOrder(things) (B106 g: each { id, a, b, node } with the world box that holds all of it), never in an order written by hand: a nearer object drawn first makes the farther one pass through it")
    if folder.name not in ISO_OVERLAP_V1 and any("allowOverlap" in f.read_text(encoding="utf-8") for f in folder.glob("*.tsx")):   # B127
        out.append("FAIL index.tsx: allowOverlap is only for the iso videos made before B127: fix the clash isoOrder names (move one, give a person PERSON_R around the feet, or list what they sit on in `with`)")
    if kind and kind in section(rec, "Set kinds"):
        out.append(f"FAIL set.json: the set kind \"{kind}\" is used by a recent video: draw a different set")
    return out


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a:
        sys.exit(__doc__)
    lines = check(Path(a[0]))
    print("\n".join(lines) if lines else "OK: no FAIL the import would refuse (the render and tsc still need klipian)")
    sys.exit(1 if lines else 0)
