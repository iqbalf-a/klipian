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


def check(folder: Path) -> list[str]:
    out = []
    need = [f for f in ("index.tsx", "story.json", "meta.json") if not (folder / f).exists()]
    if need:
        return [f"FAIL missing file(s): {', '.join(need)}"]
    idx = (folder / "index.tsx").read_text(encoding="utf-8")
    src = {f.name: f.read_text(encoding="utf-8") for f in folder.iterdir() if f.suffix in (".ts", ".tsx")}
    if len(idx.encode()) < STUB_BYTES:
        out.append(f"FAIL index.tsx is {len(idx.encode())} bytes: a stub that draws no scene (real ones are 7 to 31 KB). Draw the set, the hero and the parts of every beat like the example.")
    try:
        look = json.loads((folder / "story.json").read_text(encoding="utf-8")).get("look")
    except ValueError:
        look = None
    for f, s in src.items():                                         # must 3a: every colour is a token (look ricks paints its own diorama colours, B46: no check)
        hits = sorted(set(COLOUR.findall(s))) if look != "ricks" else []
        if hits:
            out.append(f"FAIL {f}: literal colour(s) {', '.join(hits[:6])}{' ...' if len(hits) > 6 else ''}: use the tokens of tokens.ts only, imported from the design API")
    toks = set(re.findall(r"^export const ([A-Z][A-Z0-9_]+) =", (HERE / "tokens.ts").read_text(encoding="utf-8"), re.M)) if (HERE / "tokens.ts").exists() else set()
    have = {n.strip().removeprefix("type ") for blk in re.findall(r"import\s*(?:type\s*)?\{([^}]*)\}", idx) for n in blk.split(",")}
    have |= set(re.findall(r"\b(?:const|let|var|function)\s+([A-Z][A-Z0-9_]+)\b", idx))
    miss = sorted(t for t in toks if re.search(rf"\b{t}\b", idx) and t not in have)
    if miss:
        out.append(f"FAIL index.tsx uses {', '.join(miss)} without importing: add to the import from \"../../src/design/index.ts\" (it builds, then dies at render with \"X is not defined\")")
    try:
        story = json.loads((folder / "story.json").read_text(encoding="utf-8"))
    except ValueError:
        return out + ["FAIL story.json is not valid JSON"]
    if story.get("look") != "ricks":                                 # the channel's text format
        for what, bad in (("TopText", "TopText" not in idx), ("CaptionLayer", "CaptionLayer" not in idx), ("a <Banner> box (forbidden)", "<Banner" in idx)):
            if bad:
                out.append(f"FAIL text format: {what}: the top text is TopText, the bottom caption is CaptionLayer, never a Banner")
    beats = story.get("beats", [])                                   # B16: the beats the channel always has
    if not beats or beats[0].get("kind") != "hook":
        out.append("FAIL story.json: the first beat must be kind \"hook\"")
    if story.get("look") != "ricks" and (len(beats) < 2 or beats[1].get("kind") != "sting" or not re.search(r"intip yuk", beats[1].get("text", ""), re.I)):
        out.append("FAIL story.json: the SECOND beat must be kind \"sting\" with the text \"Intip yuk!\" (B16 must 1), right after the hook")
    if look == "ricks":
        out += ricks_camera(idx) + ricks_walks(idx)
    if not beats or beats[-1].get("kind") != "outro":
        out.append("FAIL story.json: the LAST beat must be kind \"outro\", the loop-back ending (B16 must 2)")
    for b in beats:
        if b.get("kicker") and not b.get("headline"):
            out.append(f"FAIL story.json beat {b.get('id')}: a kicker needs a headline too (or leave both out)")
    valid = section((HERE / "sfx-names.md").read_text(encoding="utf-8"), "All names") if (HERE / "sfx-names.md").exists() else set()
    rec = (HERE / "recent-used.md").read_text(encoding="utf-8") if (HERE / "recent-used.md").exists() else ""
    used_sfx = set(re.findall(r"\badd\([^,\n]+,\s*\"([a-z0-9-]+)\"", src.get("sfx.ts", "")))
    if valid and used_sfx - valid:
        out.append(f"FAIL sfx.ts: unknown sound name(s) {', '.join(sorted(used_sfx - valid))}: only the names of sfx-names.md exist")
    reused = sorted(n for n in used_sfx & section(rec, "Sound names") if not n.startswith("jingle-"))
    if reused:
        out.append(f"FAIL sfx.ts: sound name(s) used by the 10 recent videos: {', '.join(reused)}: pick others from sfx-names.md")
    try:
        kind = json.loads((folder / "set.json").read_text(encoding="utf-8")).get("kind", "")
    except (OSError, ValueError):
        kind = ""
    if story.get("look") == "2d":                                    # B75: a 2d video has several places, not one still set
        try:
            places = json.loads((folder / "set.json").read_text(encoding="utf-8")).get("places", [])
        except (OSError, ValueError):
            places = []
        if not isinstance(places, list) or len({str(x) for x in places}) < 3:
            out.append('FAIL set.json: a 2d video has at least 3 places (B75): add "places": ["...", "...", "..."] (another room, a cross section, another side, a zoom into a lens), each drawn in index.tsx; a camera push over one drawing is not a place')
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
