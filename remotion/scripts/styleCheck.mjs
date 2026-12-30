// node scripts/styleCheck.mjs <slug|folder>   (e.g. node scripts/styleCheck.mjs kenapa-colokan-panas)
//
// The Style Bible v1 checker (DESIGN.md section 0b). It checks by machine what can be read from a video's story, its source files and the
// dictionary (src/dictionary.ts): the beat formula, the stings and reactions, the outro, the screen text, the sources, the stage, the marks a video
// draws, the duration. What needs a render (the hero's share of the width, the loop's first and last frames, the detail budget) is listed as "render"
// and checked by the tests or by scripts/detailBudget.mjs. The human checklist is printed at the end. Each line starts with PASS, FLAG (a rule the video
// breaks: fix it or name the exception in the report), FAIL (one of the three musts of B16 is broken: the sting (when there is one), the loop-back
// ending, the consistent object style and animation; it is never a flag), INFO, RENDER (needs a render) or HUMAN (ian's eye).
// Exit code 1 if anything is FLAG or FAIL. The motion language and the colour rule are in src/motionLanguage.ts.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { DICTIONARY, markComponents } from "../src/dictionary.ts";
import { borrowedSets, declaredKind, freeSets } from "../src/sets.ts";
import { loadSetOwners } from "./setOwners.mjs";
import { checkImports } from "./importCheck.mjs";
import { profileOf, sameAxes } from "./sixAxes.mjs";
import { FACE_MIN_ACROSS, FACE_PARTS, faceDiff, faceProblems } from "../src/ricks3/faces.ts";
import { namesOf } from "./storyNames.mjs";
import { nightWords } from "../src/ricks3/timeOfDay.ts";
import { registerHooks } from "node:module";
registerHooks({ load: (url, ctx, next) => next(url, url.endsWith(".json") ? { ...ctx, importAttributes: { ...ctx.importAttributes, type: "json" } } : ctx) });   // B111: a sfx.ts reads the voice through cast.ts, which imports words.json

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
if (!slug) { console.error("usage: node scripts/styleCheck.mjs <slug>"); process.exit(2); }
const dir = path.isAbsolute(slug) ? slug : path.join(ROOT, "videos", slug);
const storyFile = path.join(dir, "story.json");
if (!existsSync(storyFile)) { console.error(`no story at videos/${slug}/story.json`); process.exit(2); }
const story = JSON.parse(readFileSync(storyFile, "utf8"));

// ian, 2026-12-01: ricks3 (src/ricks3, flat Person billboards) is THE ricks look; videos before that use the old kit (src/ricks/kit). Every ricks check branches on which kit the video imports.
const usesRicks3 = (d) => { try { return readdirSync(d).some((f) => /\.tsx?$/.test(f) && /ricks3\//.test(readFileSync(path.join(d, f), "utf8"))); } catch { return false; } };
const isRicks3 = story.look === "ricks" && usesRicks3(dir);
const out = [];
const add = (level, what) => out.push({ level, what });
const words = (s) => (s || "").trim().split(/\s+/).filter(Boolean).length;
const beats = story.beats ?? [];
const kinds = beats.map((b) => b.kind);
const itemsOf = (b) => b.scene?.items ?? [];

// B48 (ian, 2026-11-23): no asset reused in the short term. B42 widened from objects to every asset: backdrop, set, hook hero, supporting object, prop, effect, sound effect,
// music track, caption/colour set, icon, texture, font treatment. The 10 most recent videos (the date of the commit that first added each index.tsx; a video not committed yet
// counts by the file's time) are read for what the machine can read: the set kind, the music track, the effects drawn, the sound names, the theme and the stage. The rest
// (icon, texture, font treatment, hero and props) stays with the HUMAN line. `node scripts/styleCheck.mjs <slug> --b48` prints only this, before the video is drawn.
// The fixed channel pieces (the spoken sting words, the looping ending) and the approved mix (B15) are the exceptions and are not looked at here.
const FX_NAMES = ["HeatRise", "SmokePuffs", "Sparks", "Motes", "HeatWaves", "Smoke", "Smoke3D", "PlugHeat", "CollarHeat", "Onomatopoeia", "LoopArrows", "Strike", "Crackle", "SmokeRing", "Debris", "CloudHole", "Segs", "shake"];
async function b48() {
  const { execFileSync } = await import("node:child_process");
  const { statSync } = await import("node:fs");
  const { SFX, MUSIC_NAMES, SFX_NAMES } = await import("../src/catalog.ts");
  // ian, 2026-11-23: the rule first, the catalog follows; the music and sound-name lines only bind once the catalog is big enough (30 beds and 100 sounds)
  const MIN_BEDS = 30, MIN_SFX = 100, enforced = MUSIC_NAMES.length >= MIN_BEDS && SFX_NAMES.length >= MIN_SFX;
  const soft = enforced ? "FAIL" : "INFO", note = enforced ? "" : ` (catalog too small, not enforced yet: ${MUSIC_NAMES.length} beds of ${MIN_BEDS}, ${SFX_NAMES.length} sounds of ${MIN_SFX})`;
  const mine = path.basename(dir), vroot = path.join(ROOT, "videos");
  // B213 c: `<slug>-v2` is the same video made again: it has its original's date, is never compared with it, and is not a video of its own to the others
  const first = (name) => { const o = name.replace(/-v\d+$/, ""); return o !== name && existsSync(path.join(vroot, o, "index.tsx")) ? o : name; };
  const when = (name) => {
    const idx = path.join(vroot, first(name), "index.tsx");
    try {
      const o = execFileSync("git", ["log", "--diff-filter=A", "--format=%ct", "--", `remotion/videos/${first(name)}/index.tsx`], { cwd: path.join(ROOT, ".."), encoding: "utf8" }).trim().split("\n").filter(Boolean).pop();
      if (o) return Number(o);
    } catch { /* not a repository: fall back to the file time */ }
    return Math.floor(statSync(idx).mtimeMs / 1000);
  };
  const recent = readdirSync(vroot, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== first(mine) && first(d.name) === d.name && d.name !== mine && d.name !== "selftest-tiny" && existsSync(path.join(vroot, d.name, "index.tsx")))
    .map((d) => ({ name: d.name, t: when(d.name) })).filter((d) => first(mine) === mine || d.t <= when(mine)).sort((a, b) => b.t - a.t).slice(0, 10);
  const profile = (d) => {
    const read = (f) => (existsSync(path.join(d, f)) ? readFileSync(path.join(d, f), "utf8") : "");
    // the drawing code only: not sfx.ts (sound names such as "angklung-shake" and their notes), not comments
    const src = readdirSync(d).filter((f) => /\.(ts|tsx)$/.test(f) && f !== "sfx.ts").map(read).join("\n").replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/.*$/gm, "$1");
    const sfxSrc = read("sfx.ts"), st = existsSync(path.join(d, "story.json")) ? JSON.parse(read("story.json")) : {};
    let set = ""; try { set = JSON.parse(read("set.json")).kind ?? ""; } catch { /* no set.json */ }
    const tk = /track:\s*"([\w-]+)"/.exec(sfxSrc)?.[1] ?? st.music?.track ?? "", track = tk === "none" ? "" : tk;   // "none" is no catalogue track (B147: the music is the video's own), not a track to vary
    const names = new Set(Object.keys(SFX).filter((n) => new RegExp(`"${n}"`).test(sfxSrc)));
    const drawn = usesRicks3(d) ? src.replace(/\bshake:\s*\[/g, "") : src;   // B115: SceneDef.shake is the kit's camera punch on a hyperbole, asked of every ricks3 video, not an effect one video owns
    const fx = new Set(FX_NAMES.filter((n) => new RegExp(`(?<![\\w-])${n}(?![\\w-])`).test(drawn)));   // a whole name, never part of a hyphenated one
    return { set, track, names, fx, theme: st.theme ?? "", stage: st.stage ?? "", look: st.look ?? "" };
  };
  const me = profile(dir);
  const others = recent.map((r) => ({ ...r, ...profile(path.join(vroot, r.name)) }));
  const list = (xs) => (xs.length ? xs.map((x) => x.name).join(", ") : "none");
  add("INFO", `B48: the ${others.length} most recent videos (newest first): ${others.map((o) => o.name).join(", ")}`);
  const sameSet = me.set ? others.filter((o) => o.set === me.set) : [];
  add(!me.set ? "INFO" : sameSet.length ? "FAIL" : "PASS", `B48: the set kind${me.set ? ` "${me.set}"` : " is not declared yet"}${sameSet.length ? ` is REUSED from ${list(sameSet)}` : " is not in the recent videos"}`);
  const sameTrack = me.track ? others.filter((o) => o.track === me.track) : [];
  add(!me.track ? "INFO" : sameTrack.length ? soft : "PASS", `B48: the music track${me.track ? ` "${me.track}"` : " is not chosen yet"}${sameTrack.length ? ` is REUSED from ${list(sameTrack)}` : " is not in the recent videos"}${sameTrack.length ? note : ""}`);
  const fxHit = [...me.fx].map((n) => ({ n, v: others.filter((o) => o.fx.has(n)) })).filter((x) => x.v.length);
  add(fxHit.length ? "FAIL" : "PASS", `B48: ${fxHit.length ? `effects REUSED: ${fxHit.map((x) => `${x.n} from ${list(x.v)}`).join("; ")}` : "no effect of this video appears in the recent ones"} (effects drawn: ${[...me.fx].join(", ") || "none"})`);
  // B60 (ian, 2026-11-24): every sound name is one that none of the recent videos uses; only the fixed channel jingles may repeat.
  const JINGLES = new Set(["jingle-sting", "jingle-outro"]);
  const nameHit = [...me.names].filter((n) => !JINGLES.has(n)).map((n) => ({ n, v: others.filter((o) => o.names.has(n)) })).filter((x) => x.v.length);
  if (!me.names.size && /export function own\b/.test(existsSync(path.join(dir, "sfx.ts")) ? readFileSync(path.join(dir, "sfx.ts"), "utf8") : "")) add("INFO", "B48/B60: no catalogue sound: this video synthesises its own (sfx.ts own, B147)");
  else add(!me.names.size ? "INFO" : nameHit.length ? "FAIL" : "PASS", `B48/B60: the sound names (${me.names.size} distinct): ${!me.names.size ? "sfx.ts not written yet" : nameHit.length ? `REUSED from the recent videos: ${nameHit.map((x) => `${x.n} (${x.v.length}: ${x.v.slice(0, 2).map((o) => o.name).join(", ")}${x.v.length > 2 ? ", ..." : ""})`).join("; ")}` : "none is used by the recent videos (only the fixed jingles repeat)"}`);
  // ian, 2026-11-25 (B42, B46 i and k): the people and the props are checked by machine too, a hit is a FAIL (people) or a FLAG (props, a word list that grows).
  // People: a name ("Pak Darto") that an earlier story already gave to a person, and an Outfit that is not different from every earlier one in at least three of its parts.
  const narr = (d) => { try { return (JSON.parse(readFileSync(path.join(d, "story.json"), "utf8")).beats ?? []).map((b) => b.narration ?? "").join(" "); } catch { return ""; } };
  const myNames = namesOf(narr(dir));
  const nameClash = [...myNames].map((n) => ({ n, v: others.filter((o) => namesOf(narr(path.join(vroot, o.name))).has(n)) })).filter((x) => x.v.length);
  add(!myNames.size ? "INFO" : nameClash.length ? "FAIL" : "PASS", `B46 i/k: the people's names (${[...myNames].join(", ") || "none"}): ${nameClash.length ? `REUSED from the recent videos: ${nameClash.map((x) => `${x.n} (${list(x.v)})`).join("; ")}` : "none was used by the recent videos"}`);
  const OUTFIT_KEYS = ["headAspect", "scarf", "skin", "shirt2", "pants", "build", "shirt", "pattern", "hair", "hairColor", "hat", "hatColor", "mustache", "beard", "glasses", "body", "nose", "blush", "brows", "freckles", "mole", "wrinkles", "eyebags", "goatee", "eyes", "garment", "scarf", "belt", "tie", "badge", "pocket", "lashes", "lips", "hijab", "hijab2", "skirt"];
  const FACE_KEYS = ["headAspect", "hat", "hatColor", "hair", "hairColor", "mustache", "beard", "glasses", "nose", "blush", "brows", "freckles", "mole", "wrinkles", "eyebags", "goatee", "eyes", "lashes", "lips", "hijab"];
  const outfitsOf = (d) => { const src = readdirSync(d).filter((f) => /\.tsx?$/.test(f)).map((f) => readFileSync(path.join(d, f), "utf8")).join("\n");
    return [...src.matchAll(/(?:const|let)\s+([A-Z_0-9]+)\s*:\s*(?:Outfit|Person)\s*=\s*\{([^}]*)\}/g)].map((m) => ({ id: m[1], o: Object.fromEntries(OUTFIT_KEYS.map((k) => { const v = new RegExp(`\\b${k}\\s*:\\s*("[^"]*"|true|false|-?[0-9.]+)`).exec(m[2]); return [k, v ? v[1].replace(/"/g, "") : ""]; })) })); };
  const differ = (a, b, keys = OUTFIT_KEYS) => keys.filter((k) => (a[k] || "") !== (b[k] || "")).length;
  const mineO = outfitsOf(dir);
  if (story.look === "ricks") {   // B82: the samples are not to be copied, and the cast is not all old men with glasses and moustaches
    const SAMPLE_NAMES = ["Darto", "Tono", "Karti", "Udin", "Dewi", "Jaka"], used = SAMPLE_NAMES.filter((n) => myNames.has(n));
    const oldish = mineO.filter((x) => x.o.glasses === "true" || x.o.mustache === "true" || x.o.beard === "true" || x.o.goatee === "true" || x.o.wrinkles === "true");
    add(used.length || (mineO.length >= 3 && oldish.length > Math.floor(mineO.length / 5)) ? "FLAG" : "PASS", `B82: the cast is mixed, no sample name${used.length ? `; SAMPLE NAME(S): ${used.join(", ")}` : ""}${mineO.length >= 3 && oldish.length > Math.floor(mineO.length / 5) ? `; ${oldish.length} of ${mineO.length} people have glasses, a moustache, a beard or wrinkles (at most 1 person in 5): mix the ages and the faces` : ""}`);
  }
  if (mineO.length) {
    const bad = [];
    mineO.forEach((x, i) => { mineO.slice(i + 1).forEach((y) => { if (differ(x.o, y.o) < 3) bad.push(`${x.id} ~ ${y.id} (inside this video)`); });
      others.forEach((o) => outfitsOf(path.join(vroot, o.name)).forEach((y) => { if (differ(x.o, y.o) < 3) bad.push(`${x.id} ~ ${y.id} of ${o.name}`); })); });
    // ian, 2026-11-25: a face is an asset too: the face parts (hair, hair colour, moustache, beard, glasses, nose, blush, brows, freckles, mole, wrinkles, eye bags, goatee) differ in at least 2 from every other face
    const badF = [];
    mineO.forEach((x, i) => { mineO.slice(i + 1).forEach((y) => { if (differ(x.o, y.o, FACE_KEYS) < 2) badF.push(`${x.id} ~ ${y.id} (inside this video)`); });
      others.forEach((o) => outfitsOf(path.join(vroot, o.name)).forEach((y) => { if (differ(x.o, y.o, FACE_KEYS) < 2) badF.push(`${x.id} ~ ${y.id} of ${o.name}`); })); });
    add(badF.length ? "FAIL" : "PASS", `B61: the faces differ in at least 2 face parts from every other face here and in the recent videos${badF.length ? `; TOO CLOSE: ${badF.slice(0, 6).join("; ")}` : ""}`);
    add(bad.length ? "FAIL" : "PASS", `B46 i/k: ${mineO.length} outfits, each differs in at least 3 parts from every other one here and in the recent videos${bad.length ? `; TOO CLOSE: ${bad.slice(0, 6).join("; ")}` : ""}`);
  }
  // B121 (ian 2026-12-06: "mukanya sama semua, walaupun rambut dan baju berbeda"): the face proper (src/ricks3/faces.ts: jaw, eyes, lids, mouth width, mark, stubble, brow, ...), not hair or hat,
  // differs in at least 3 parts inside the video (makeCast refuses it too) and in at least 2 from every face of the recent videos; asked of people who give a role (B120 and later)
  const facesOf = (d) => readdirSync(d).filter((f) => /\.tsx?$/.test(f)).flatMap((f) => [...readFileSync(path.join(d, f), "utf8").matchAll(/(?:const|let)\s+([A-Z_0-9]+)\s*:\s*Person\s*=\s*\{([^}]*)\}/g)])
    .map((m) => ({ id: m[1], role: /\brole\s*:/.test(m[2]), p: Object.fromEntries(FACE_PARTS.map(([k]) => [k, new RegExp(`\\b${k}\\s*:\\s*("[^"]*"|true|false|-?[0-9.]+)`).exec(m[2])?.[1]]).filter(([, v]) => v !== undefined)
      .map(([k, v]) => [k, v.startsWith('"') ? v.slice(1, -1) : v === "true" ? true : v === "false" ? false : Number(v)])) }));
  const mineF = facesOf(dir).filter((x) => x.role);
  if (mineF.length) {
    const inside = faceProblems(mineF.map((x) => [x.id, x.p])), across = [];
    mineF.forEach((x) => others.forEach((o) => facesOf(path.join(vroot, o.name)).forEach((y) => { const d = faceDiff(x.p, y.p); if (d.length < FACE_MIN_ACROSS) across.push(`${x.id} ~ ${y.id} of ${o.name} (${d.join(", ") || "the same face"})`); })));
    add(inside.length + across.length ? "FAIL" : "PASS", `B121: the faces proper (jaw, eyes, lids, mouth width, mark, stubble, brow; not hair or hat) differ in 3 parts inside this video and in ${FACE_MIN_ACROSS} from the recent videos${inside.length ? `; INSIDE: ${inside.slice(0, 4).join("; ")}` : ""}${across.length ? `; TOO CLOSE: ${across.slice(0, 6).join("; ")}` : ""}`);
  }
  // B126 (ian 2026-12-06: "narasi jam 4 subuh, tapi langit cerah, harusnya jam 4 subuh masih gelap"): the picture shows the time the narration says; a ricks3 video
  // whose narration names a night time sets time: "night" in its SceneDefs (a FLAG: "untuk pasar subuh" names a market, not the hour)
  { const cs = existsSync(path.join(dir, "cast.ts")) ? readFileSync(path.join(dir, "cast.ts"), "utf8") : "";
    if (/makeCast\(/.test(cs)) {
      const said = [...new Set(nightWords(narr(dir)))], night = readdirSync(dir).filter((f) => /\.tsx?$/.test(f)).some((f) => /\btime\s*:\s*"night"/.test(readFileSync(path.join(dir, f), "utf8")));
      add(said.length && !night ? "FLAG" : "PASS", `B126: the time of day: ${said.length ? `the narration says ${said.join(", ")}` : "the narration names no night time"}${night ? '; the scenes set time: "night"' : said.length ? '; NO SceneDef sets time: "night" (a dark sky, the lamps and fires as the light) unless the word only names a thing' : ""}`);
    } }
  // Props: physical-object words of this video's own source that the recent videos use too (a look-alike counts, B42). Heuristic, so a FLAG: the human line below still stands.
  const KINDS = ["sofa", "couch", "rug", "carpet", "clock", "window", "curtain", "door", "shelf", "plant", "lamp", "vase", "table", "stool", "bench", "cabinet", "calendar", "aquarium", "fish", "radio", "ladder", "kettle", "fridge", "fan", "mirror", "umbrella", "cable", "dispenser", "bulb", "basket", "bed", "pillow", "kitchen", "stove", "pot", "cup", "bottle", "book", "poster", "billboard", "cart", "bicycle", "tree", "cloud", "bird"];
  // code only: no comments, no sfx.ts or plan.ts, no hyphenated names ("bed-funk", "bird-chirp"), no House attributes (`windows={n}`, `door={..}`: part of a house, B140 d asks for them)
  const srcOf = (d) => readdirSync(d).filter((f) => /\.tsx?$/.test(f) && !/^(sfx|plan)\.ts$/.test(f)).map((f) => readFileSync(path.join(d, f), "utf8").toLowerCase().replace(/\/\*[\s\S]*?\*\//g, " ").replace(/\/\/.*$/gm, " ").replace(/"[a-z0-9]+(?:-[a-z0-9]+)+"/g, " ").replace(/\b(?:windows|door)=\{/g, " ")).join("\n");
  const mineS = srcOf(dir);
  const kindHit = KINDS.filter((k) => new RegExp(`\\b${k}s?\\b`).test(mineS)).map((k) => ({ k, v: others.filter((o) => new RegExp(`\\b${k}s?\\b`).test(srcOf(path.join(vroot, o.name)))) })).filter((x) => x.v.length);
  add(kindHit.length ? "FLAG" : "PASS", `B42: prop kinds (word list) ${kindHit.length ? `also in the recent videos: ${kindHit.map((x) => `${x.k} (${x.v.length}: ${x.v.slice(0, 2).map((o) => o.name.slice(0, 12)).join(", ")})`).join("; ")}; drop or replace each, a look-alike counts` : "none is in the recent videos"}`);
  // ian, 2026-11-25 (B62 a, amended by B65): cuts do the variety but a flat locked camera reads as 2D; slow steady moves with parallax, never fast.
  if (isRicks3) {
    const py = [path.join(ROOT, "..", ".venv", "Scripts", "python.exe"), path.join(ROOT, "..", ".venv", "bin", "python"), "python"].find((x) => x === "python" || existsSync(x));
    const r = spawnSync(py, ["-I", "-c", "import sys,json;sys.path.insert(0,sys.argv[1]);from klipian.pack_check import ricks3_lines;from pathlib import Path;print(json.dumps(ricks3_lines(Path(sys.argv[2]))))", path.join(ROOT, ".."), dir], { encoding: "utf8" });
    let lines = null; try { lines = JSON.parse(r.stdout.trim().split("\n").pop()); } catch { /* python missing */ }
    if (lines === null) add("INFO", "ricks3 camera and walks: python was not found, run `python -m klipian.pack_check <folder>` (B64, B67, B69)");
    else add(lines.some((l) => l.startsWith("FAIL")) ? "FAIL" : lines.length ? "WARN" : "PASS", `B64, B67, B69, B86, B87 (ricks3 shot list, walk beats and set look, klipian/pack_check.py): the camera is active (60 % of the shots move; a new video: every shot has a target, no 3 in a row at one size, a top or high shot, an aerial, a low angle, nothing steeper than 30 degrees at medium or close), none above 0.9 m/s, 2 or more easings, the last shot closes the loop; walks up to 1.1 m/s and runs up to 2.6 m/s; a new video: no meshStandardMaterial / meshPhysicalMaterial, no look v1 pin${lines.length ? `; ${lines.join(" | ")}` : ""}`);
    if (lines !== null) {   // B87: a painted() texture that loops a lot is noise (a WARN, new videos only)
      const w = spawnSync(py, ["-I", "-c", "import sys,json;sys.path.insert(0,sys.argv[1]);from klipian.pack_check import ricks3_look_warnings, RICKS3_LOOK_V1, RICKS3_LOOK_TOON;from pathlib import Path;p=Path(sys.argv[2]);print(json.dumps([] if p.name in RICKS3_LOOK_V1 + RICKS3_LOOK_TOON else ricks3_look_warnings(p)))", path.join(ROOT, ".."), dir], { encoding: "utf8" });
      let ws = []; try { ws = JSON.parse(w.stdout); } catch { /* no python output: nothing to warn */ }
      add(ws.length ? "WARN" : "PASS", `B87, B156 (ricks3 set look, klipian/pack_check.py): flat graphic textures, no painted() noise loop; shade smooth: round things 32+ segments, tubes 64+ along and 12+ round, no sharp plain box or cylinder under 0.5 m (a far thing marked \"lowpoly:\")${ws.length ? `; ${ws.join(" | ")}` : ""}`);
    }
    {   // B107: nobody stands in or walks through a thing or another person (act.ts refuses it when the cast passes its SOLIDS; videos made before B107 pass none)
      const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", "ricks3Paths.mts"), path.basename(dir)], { encoding: "utf8" });
      const line = (r.stdout || r.stderr || "").trim().split(/\r?\n/).pop() ?? "";
      add(r.status === 0 ? "PASS" : "FAIL", `B107 (ricks3 paths, act.ts): nobody stands in or walks through a solid or another person; ${line}`);
    }
    {   // B133, B134 (ian 2026-12-09): nobody big in a frame steeper than 60 degrees; aerial and wide frames busy with people; B140 (2026-12-10): a living background (videos made before them are skipped)
      const r = spawnSync(process.execPath, [path.join(ROOT, "scripts", "ricks3Frames.mts"), path.basename(dir)], { encoding: "utf8" });
      const out = (r.stdout || r.stderr || "").trim().split(/\r?\n/);
      add(r.status === 0 ? "PASS" : "FAIL", `B133, B134, B140, B142 (ricks3 frames, ricks3Frames.mts): no person big in a frame looking down more than 60 degrees; every aerial shows 7 people (3 walking), every wide 3; B140: no house in front over 10 % of an aerial or wide, at most 15 % bare ground, 2 movers passing in every aerial, roof tiles to size and a window every 3 m; B142: no passing mover through or 0.5 m in front of the camera; ${out.slice(0, 8).join(" | ")}`);
    }
    {   // B90: the reference face (a wider flat-topped head, big oval eyes with a thick brow touching them): every Person of a new video sets face: "ricks"
      const cs = existsSync(path.join(dir, "cast.ts")) ? readFileSync(path.join(dir, "cast.ts"), "utf8") : "", decls = [...cs.matchAll(/:\s*Person\s*=\s*\{([^}]*)\}/g)], old = ["penjual-es-balok-yang-mengubur", "telur-baru-dibeli-kok-malah-di"].includes(path.basename(dir)), bad = decls.filter((m) => !/face:\s*"ricks"/.test(m[1]));
      add(old ? "INFO" : !decls.length || bad.length ? "FAIL" : "PASS", `B90 (the reference face): every Person sets face: "ricks"${old ? " (a pre-B90 video: grandfathered)" : !decls.length ? "; no Person found in cast.ts" : bad.length ? `; ${bad.length} of ${decls.length} Person objects do not` : ""}`);
    }
  } else if (story.look === "ricks") {
    const OB = 9, srcI = existsSync(path.join(dir, "index.tsx")) ? readFileSync(path.join(dir, "index.tsx"), "utf8") : "";
    const num = (txt) => { try { return new Function("OB", `return [${txt}]`)(OB); } catch { return null; } };
    const shots = [...srcI.matchAll(/\{\s*from:\s*([0-9.]+),\s*a:\s*C\(([^)]*)\),\s*b:\s*C\(([^)]*)\)/g)].map((m) => { const tail = srcI.slice(m.index, srcI.indexOf("}", m.index + m[0].length) + 1), ez = (/\bez:\s*["'](\w+)["']/.exec(tail) ?? [])[1] ?? (/\blin:\s*true/.test(tail) ? "lin" : undefined); return { from: +m[1], a: num(m[2]), b: num(m[3]), ez }; }).filter((x) => x.a && x.b);
    // B65: shots written with the K(from, camera xyz, look-at xyz, change xyz [, look-at change xyz]) helper count too
    for (const m of srcI.matchAll(/\bK\(\s*([0-9.]+),\s*([^)]*)\)/g)) { const n = num(m[2]); if (n && n.length >= 9) { const [ax, ay, az, lx, ly, lz, dx, dy, dz, dlx = 0, dly = 0, dlz = 0, ez = "inout"] = n; shots.push({ from: +m[1], ez, a: [ax, ay, az, lx, ly, lz, 0], b: [ax + dx, ay + dy, az + dz, lx + dlx, ly + dly, lz + dlz, 0] }); } }
    shots.sort((x, y) => x.from - y.from);
    if (shots.length) {
      const total = story.duration;
      const rows = shots.map((x, i) => {
        const dur = (shots[i + 1]?.from ?? total) - x.from, d = (u, v) => Math.hypot(u[0] - v[0], u[1] - v[1], u[2] - v[2]), P = (c) => c.slice(0, 3), Lk = (c) => c.slice(3, 6);
        const yaw = (c) => Math.atan2(c[0] - c[3], c[2] - c[5]), v = d(P(x.a), P(x.b)) / dur, l = d(Lk(x.a), Lk(x.b)) / dur;
        return { at: x.from, dur, v, l, ez: x.ez ?? "inout", still: v < 0.06 && l < 0.06, orbit: Math.abs(yaw(x.b) - yaw(x.a)) * 57.3 >= 20, roll: Math.max(Math.abs(x.a[6] ?? 0), Math.abs(x.b[6] ?? 0)) };
      });
      // ian, 2026-11-26 (B67): a camera that moves in every shot made the viewer dizzy; at least 35 % of the shots are locked, no more than 3 moving shots in a row, nothing above 0.9 m/s, no roll, few orbits
      const cap = (r) => (r.ez === "snap" ? 2.5 : 0.9), snaps = rows.filter((r) => r.ez === "snap"), fast = rows.filter((r) => r.v > cap(r) || r.l > cap(r)), still = rows.filter((r) => r.still), needStill = Math.ceil(rows.length * 0.35), orbits = rows.filter((r) => r.orbit), rolls = rows.filter((r) => r.roll > 0);
      let run = 0, maxRun = 0; for (const r of rows) { run = r.still ? 0 : run + 1; maxRun = Math.max(maxRun, run); }
      const bad = [fast.length ? `TOO FAST: ${fast.slice(0, 6).map((r) => `${r.at}s (${Math.max(r.v, r.l).toFixed(2)} m/s)`).join(", ")}` : "", still.length < needStill ? `only ${still.length} locked shots, at least ${needStill}` : "", maxRun > 3 ? `${maxRun} moving shots in a row, at most 3` : "", orbits.length > 4 ? `${orbits.length} orbits of 20 degrees or more, at most 4` : "", snaps.length > 6 ? `${snaps.length} snap swoops, at most 6` : "", new Set(rows.filter((r) => !r.still).map((r) => r.ez)).size < 3 ? "the moving shots use fewer than 3 kinds of easing (B69: the speed must not be the same in every move)" : "", rolls.length ? `roll in shots ${rolls.map((r) => r.at + "s").join(", ")} (the dutch angle made the viewer dizzy, B67)` : ""].filter(Boolean);
      add(bad.length ? "FAIL" : "PASS", `B67 a: the camera: ${rows.length} shots, ${still.length} locked, ${rows.length - still.length} moving (longest run ${maxRun}), ${orbits.length} orbits, ${rolls.length} with roll, ${snaps.length} snaps, easings: ${[...new Set(rows.filter((r) => !r.still).map((r) => r.ez))].join("/")}, none above 0.9 m/s (snap 2.5)${bad.length ? `; ${bad.join("; ")}` : ""}`);
    }
  }
  if (story.look === "ricks" && !isRicks3 && existsSync(path.join(dir, "index.tsx"))) {   // B64: a walk faster than the gait makes withGait throw at render
    const src = readFileSync(path.join(dir, "index.tsx"), "utf8"), LIM = { walk: 1.1, jog: 2.6 }, bad = [];
    for (const m of src.matchAll(/withGait\(\s*\{([\s\S]*?)\}\s*,\s*["'](walk|jog)["']/g)) {
      const g = /\bgo\(([^)]*)\)/.exec(m[1]), n = g ? g[1].split(",").map(Number) : [];
      if (n.length >= 6 && n.every(Number.isFinite) && n[1] > n[0]) { const v = Math.hypot(n[4] - n[2], n[5] - n[3]) / (n[1] - n[0]); if (v > LIM[m[2]]) bad.push(`${m[2]} of ${v.toFixed(2)} m/s at ${n[0]} s`); }
    }
    add(bad.length ? "FAIL" : "PASS", `B64: every walk and jog is at most 1.1 / 2.6 m/s${bad.length ? `; TOO FAST (the render throws): ${bad.join("; ")}` : ""}`);
  }
  const themed = others.filter((o) => me.theme && o.theme === me.theme).length, staged = others.filter((o) => me.stage && o.stage === me.stage).length;
  add("INFO", `B48: the colour set "${me.theme || "cream"}" is in ${themed} of the recent videos, the stage "${me.stage || "slab"}" in ${staged}; pick the least used (the brief asks not to repeat the one of the video before: ${others[0]?.name ?? "none"} used "${others[0]?.theme || "cream"}" and "${others[0]?.stage || "slab"}")`);
  // B206 (ian 2026-12-26): a ricks video names its place in TREATMENT.md before the set is built; the village is not the default. Videos older than the rule are not asked.
  if (isRicks3 && when(mine) >= Date.UTC(2026, 11, 26) / 1000) {
    const read = (d, f) => (existsSync(path.join(d, f)) ? readFileSync(path.join(d, f), "utf8") : "");
    const placeOf = (d) => /^place:\s*(\w+)\s*\|\s*\S[^|]*\|\s*\S[^|]*\|\s*not:\s*\S.*,\s*\S/m.exec(read(d, "TREATMENT.md"))?.[1].toLowerCase(), village = (d) => /<House\b/.test(read(d, "world.tsx"));
    const kind = placeOf(dir), same = recent.map((r) => path.join(vroot, r.name)).filter((d) => usesRicks3(d) && kind && (placeOf(d) ?? (village(d) ? "desa" : "")) === kind).map((d) => path.basename(d));
    add(!kind ? "FAIL" : same.length || (village(dir) && kind !== "desa") ? "FLAG" : "PASS", `B206: the place: ${!kind ? "TREATMENT.md has no `place: <kind> | <where> | <why there> | not: <two others>`: choose it from the topic, the village is not the default" : same.length ? `"${kind}" is also the place of ${same.join(", ")}: choose another place` : village(dir) && kind !== "desa" ? `"${kind}", but world.tsx still builds village houses (<House>)` : `"${kind}", chosen in TREATMENT.md, not in the recent ricks videos`}`);
  }
  add("HUMAN", "B48: icon, texture, font treatment, hero, backdrop and every prop are also not in the recent videos (grep their index.tsx and set.json)");
  // B71 (Q3, from lemo-opuscar's "not the demo again"): the video differs from EACH of the last 10 on at least 4 of the 6 axes: structure, opening, signature move, camera path, music, ending.
  // An axis only counts when both videos state it (a camera or transition on the first/last beat, a `signature-moment:` comment, a music track). 3 or more equal axes with one video = FLAG.
  const mine6 = profileOf(dir);
  if (mine6) {
    const clash = recent.map((r) => ({ n: r.name, a: sameAxes(mine6, profileOf(path.join(vroot, r.name)) ?? { structure: "", cam: [] }) })).filter((x) => x.a.length >= 3);
    add(clash.length ? "FLAG" : "PASS", `B71 six axes: ${clash.length ? `too like ${clash.map((x) => `${x.n} (${x.a.join(", ")})`).join("; ")}: change the other axes (at least 4 of 6 must differ)` : "differs from each of the last 10 on at least 4 of the 6 axes (structure, opening, signature move, camera path, music, ending)"}`);
  }
}
if (process.argv.includes("--b48")) {
  await b48();
  for (const r of out) console.log(`${r.level.padEnd(6)} ${r.what}`);
  process.exit(out.some((r) => r.level === "FLAG" || r.level === "FAIL") ? 1 : 0);
}

// 1. the duration: one of the three lengths, and the beats add up to it exactly
const total = beats.reduce((a, b) => a + b.dur, 0);
add(Number.isInteger(story.duration) && story.duration >= 15 && story.duration <= 180 ? "PASS" : "FLAG", `duration ${story.duration} s is a whole number from 15 to 180 s`);
add(total === story.duration ? "PASS" : "FLAG", `the beats add up to ${total} s, the duration is ${story.duration} s`);

// 2. the beat formula: hook first, sting second (if there is one), outro last; the kinds are known
add(kinds[0] === "hook" ? "PASS" : "FLAG", `the first beat is a hook (it is "${kinds[0]}")`);
// must 1 (B16, B91): the sting is OPTIONAL; when the second beat is a sting it says its own words (1 to 4, the voice the same, audit-005 #15). A broken one is a FAIL, not a flag.
const stingText = beats[1]?.text ?? "";
const stingNorm = (t) => String(t ?? "").toLowerCase().replace(/[^\p{L}\p{N} ]+/gu, " ").replace(/\s+/g, " ").trim();
const stingOk = (b) => { const w = stingNorm(b?.text); return w.length > 0 && w.split(" ").length <= 4 && stingNorm(b?.narration) === w; };
add(kinds[1] !== "sting" || stingOk(beats[1]) ? "PASS" : "FAIL", `must 1: the sting is optional (B91); ${kinds[1] === "sting" ? `it is there, with "${stingText}" (its text is 1 to 4 words and the voice says them)` : "this video has none"}`);
// must 2 (B16): the loop-back ending (the last beat is the outro); its voice and its drawing are checked in section 5
add(kinds.at(-1) === "outro" ? "PASS" : "FAIL", `must 2: the last beat is the loop-back outro (it is "${kinds.at(-1)}")`);
const known = new Set(["hook", "sting", "lens", "normal", "loose", "result", "tips", "outro"]);
const unknown = kinds.filter((k) => !known.has(k));
add(unknown.length === 0 ? "PASS" : "FLAG", `every beat kind is one of the formula's kinds (${unknown.length ? `unknown: ${unknown.join(", ")}` : "all known"})`);
const explainKinds = kinds.filter((k) => ["lens", "normal", "loose"].includes(k));
add(explainKinds.length >= 2 && explainKinds.length <= 4 ? "PASS" : "FLAG", `the explain beats (lens, normal, loose) are two to four (${explainKinds.length})`);
add(kinds.includes("result") ? "PASS" : "FLAG", "a result beat says what the fact causes, with its source card");
add(kinds.includes("tips") || kinds.includes("result") ? "PASS" : "FLAG", "a tip or a result follows the explain beats");

// 3. the sting: at most one mascot sting
const stings = kinds.filter((k) => k === "sting").length;
add(stings <= 1 ? "PASS" : "FLAG", `at most one sting (${stings})`);

// 4. the mascot: at most two reactions outside the sting and the outro
const reactions = beats.filter((b) => !["sting", "outro"].includes(b.kind)).reduce((a, b) => a + itemsOf(b).filter((i) => i.type === "mascot").length, 0);
add(reactions <= 2 ? "PASS" : "FLAG", `at most two mascot reactions between the sting and the outro (${reactions})`);

// 5. the outro (B12: the loop-back, read from the plan): the loop-back. What the video DRAWS decides, not the story's outro items. A video declares the loop-back when its plan has a
//    loopWeight: then the story's outro items are ignored, and the plan's timing says when the mascot is on screen and which texts reach into the outro.
const outro = beats.at(-1) ?? {};
const planFile = path.join(dir, "plan.ts");
let P = null, planError = null;
if (existsSync(planFile)) {
  try { P = (await import(pathToFileURL(planFile).href)).makePlan(story); } catch (e) { planError = String(e.message ?? e).split("\n")[0]; }
}
const loopBack = !!P && typeof P.loopWeight === "function" && Number.isFinite(P.m?.outro);
const drawnSources = readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readFileSync(path.join(dir, f), "utf8")).join("\n");
if (planError) add("FLAG", `the plan could not be read (${planError}): the outro is checked by the story only`);
if (loopBack) {
  add("INFO", "the video declares the loop-back (its plan has a loopWeight): the story's outro items are ignored, the video draws the loop-back");
  const windows = [];
  if (Number.isFinite(P.m.sting)) windows.push({ name: "sting", a: P.m.sting - 0.1, b: P.m.stingEnd + 0.15 });
  if (Number.isFinite(P.m.react)) windows.push({ name: "reaction", a: P.m.react, b: P.m.react + 1.25 });
  const late = windows.filter((w) => w.b > P.m.outro);
  add(late.length === 0 ? "PASS" : "FLAG", `no mascot is drawn in the outro (${late.length ? `the ${late[0].name} runs into it at ${late[0].a.toFixed(1)} s` : `the mascot ends by ${Math.max(...windows.map((w) => w.b)).toFixed(1)} s, the outro starts at ${P.m.outro.toFixed(1)} s`})`);
  const uses = (drawnSources.match(/<Mascot[\s/>]/g) ?? []).length;
  add(uses <= windows.length ? "PASS" : "FLAG", `the code draws the mascot no more often than its planned windows (${uses} uses, ${windows.length} windows)`);
  const texts = [...(P.labels ?? []).filter((l) => l.to > P.m.outro), ...(P.tops ?? []).filter((x) => x.b > P.m.outro)];
  add(texts.length === 0 ? "PASS" : "FLAG", `no text is on screen in the outro (${texts.length} planned texts reach into it)`);
} else {
  const outroMascot = itemsOf(outro).some((i) => i.type === "mascot");
  const outroText = itemsOf(outro).filter((i) => ["label", "pill", "banner"].includes(i.type)).map((i) => i.text);
  add(!outroMascot ? "PASS" : "FLAG", `the outro has no mascot (${outroMascot ? "the story's outro has one, and the video declares no loop-back" : "none"})`);
  add(outroText.length === 0 ? "PASS" : "FLAG", `the outro has no text (${outroText.length ? `the story's outro has: ${outroText.join(" / ")}` : "none"})`);
}
add(!outro.narration || outro.narration.trim() === "" ? "PASS" : "FAIL", `must 2: the outro has no voice (${outro.narration ? "its narration is not empty" : "empty: the loop-back"})`);
add("RENDER", "the first and last frames match (the loop test in tests/colokan.test.ts, or the loop check of the render)");

// 6. the screen text: at most six words on screen at once, each text from the story (the text of a beat or its labels)
const screenTexts = beats.flatMap((b) => [b.text, ...itemsOf(b).filter((i) => ["banner", "label", "pill", "badge"].includes(i.type)).map((i) => i.text)]).filter(Boolean);
const longText = screenTexts.filter((t) => words(t) > 6);
add(longText.length === 0 ? "PASS" : "FLAG", `every screen text is at most six words (${longText.length ? `too long: ${longText.join(" | ")}` : "all within six"})`);

// 7. the sources: every claim has a source; a source card names a real claim
const claims = story.claims ?? [];
const unsourced = claims.filter((c) => !c.sources || c.sources.length === 0);
if (["blocky", "horor"].includes(story.look)) add(claims.length === 0 ? "PASS" : "FLAG", `B148: ${story.look} is fiction, no claims or sources (${claims.length ? `${claims.length} claim(s): drop them` : "none"})`);
else add(claims.length > 0 && unsourced.length === 0 ? "PASS" : "FLAG", `every claim has at least one source (${claims.length} claims, ${unsourced.length} without)`);
const cards = beats.flatMap((b) => itemsOf(b).filter((i) => i.type === "source"));
add(cards.every((c) => Number.isInteger(c.claim) && c.claim >= 1 && c.claim <= claims.length) ? "PASS" : "FLAG", "every source card shows one of the story's claims");

// 8. the stage: the hook sits on the Brand background with its spot, and the video draws an isometric part
const hookBg = beats[0]?.scene?.bg;
add(hookBg === "brand" ? "PASS" : "FLAG", `the stage: the hook is on the brand background (it is "${hookBg}")`);
const sources = readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readFileSync(path.join(dir, f), "utf8")).join("\n");
const look = story.look ?? "iso";                                  // B28: iso (the kit), 2d (flat drawing), text (kinetic numbers and words) or ricks (B46)
const isoParts = /Iso(WallSocket|Cutaway|Block|Plug|Sea|Land|Trees|Cloud|Bed|Lamp|Kettle|Fan|Clock|Cup|Battery|Heart|Brain)/.test(sources);
add(look !== "iso" ? "INFO" : isoParts ? "PASS" : "FLAG", look !== "iso" ? `look "${look}": no isometric stage block needed (B28)` : "the video draws its object in the isometric kit (a stage block)");
add("RENDER", "the hero is 60 to 70 % of the screen width at the main shot (measure it on the still)");

// 9. the marks: the components this video draws that are marks must be in the dictionary; a private mark is a FLAG
const registered = new Set(markComponents());
const markLike = ["HeatRise", "SmokePuffs", "Sparks", "IsoVapour", "IsoSun", "IsoSea", "IsoRain", "IsoDroplets", "Arrow", "IsoCutaway", "IsoWallSocket", "IsoSplash", "IsoRunoff", "IsoAir", "IsoLamp", "IsoKettle", "IsoFan", "IsoClock", "IsoCup", "IsoBattery", "IsoHeart", "IsoBrain"];
const used = markLike.filter((n) => new RegExp(`<${n}[\\s/>]`).test(sources));
const unregistered = used.filter((n) => !registered.has(n));
add(unregistered.length === 0 ? "PASS" : "FLAG", `every mark the video draws is in the dictionary (${used.length} used${unregistered.length ? `; missing rows: ${unregistered.join(", ")}` : ""})`);
const drawnMarks = DICTIONARY.filter((r) => r.status === "drawn").map((r) => r.id);
add("INFO", `marks in the video: ${used.map((n) => { const row = DICTIONARY.find((r) => r.components.some((c) => c.name === n)); return row ? `${row.id} (${n})` : `${n} (no row)`; }).join(", ") || "none"}; dictionary drawn rows: ${drawnMarks.join(", ")}`);

// 10. the new assets: at most three (a human count; the registry is the library)
add("HUMAN", "B56: a body part is a whole part (hand: palm, thumb, four fingers with joints and nails, wrist), real proportions, a sensible pose; fill its silhouette flat at 200 px for frame 0 and the main beats, open a 2x close-up of the part, and say you did");
add("HUMAN", isRicks3 ? "B58 (ricks3): nobody sways or bounces without an acted beat (a blink, a rare glance and a small weight shift come from the kit and are fine); sellers stand behind their counter; no shot crops the hero at an edge except while the voice names an object; props are rounded, textured and made of several parts; open a still of every beat and compare with the RicksClips3000 frames; run node scripts/ricks3KitCheck.mts and node scripts/ricks3Frame.mjs" : "B58: ricks look: a person who is not acting stands completely still (breath 0); sellers stand behind their cart or table (occlude); no shot crops the hero or seller at an edge; props are rounded, textured and made of many parts, compared with real RicksClips3000 frames")
add("HUMAN", "at most three new loose supporting pieces (the hero and its own set are not counted, B27.15); say which pieces are new and which were reused");
if (look === "iso" || look === "2d") add("HUMAN", `B127: nothing passes through anything: ${look === "iso" ? `run node scripts/frames.mjs video-${slug} out/sweep --strip 0:${Math.ceil(total)}:0.25 (isoOrder stops on the first clash); ` : ""}open a 2x crop of every person who sits (hips on the seat, thighs over it), sits on the floor (crossed legs joined to the body), lies (on the mattress, the bed under the body) or stands near another (no face over a face, also mid-walk), and say you did`);

if (look === "2d") add("HUMAN", "B131: people built like Folk in videos/minum-air-es-habis-makan-bikin/index.tsx (a big round head on a small body, no neck, one-stick arms with round hands, short legs with dark shoes, dot eyes with a glint, blush); open a 2x crop of each person and of every hand that reaches a thing, and say you did");

// 10b. the set (B27.15): the video stands in its OWN set, declared in videos/<slug>/set.json. Drawing the set of another video, or naming a kind that another video
//      already declared, is a FAIL; a video without a set.json is a FLAG (the next video must be able to see that this background is taken).
const SO = loadSetOwners(path.join(ROOT, "videos"));
const freeIds = freeSets(SO.owners, SO.kinds).map((k) => k.id).join(", ");
const borrowed = borrowedSets(sources, slug, SO.owners, SO.kinds);
add(borrowed.length === 0 ? "PASS" : "FAIL", `B27.15: the set is the video's own (${borrowed.length ? borrowed.map(({ set, found, owner }) => `it draws "${set.id}", the set of ${owner} (${found.join(", ")}). Design a new set around this hero: free kinds are ${freeIds}; see src/sets.ts`).join("; ") : "no other video's set is drawn"})`);
if ((look === "2d" || look === "iso") && !/^selftest/.test(slug)) {   // B75 (2d), B106 (iso): at least 3 places, listed in set.json
  let places = []; try { places = JSON.parse(readFileSync(path.join(dir, "set.json"), "utf8")).places ?? []; } catch { /* no set.json */ }
  const rule = look === "2d" ? "B75: a 2d video" : "B106: an iso video";
  add(Array.isArray(places) && new Set(places).size >= 3 ? "PASS" : "FLAG", `${rule} has at least 3 places (set.json "places": [...], now ${Array.isArray(places) ? new Set(places).size : 0}); a push over one drawing is not a place`);
}
if (look === "iso" && /const (Door|Lid|Drawer|Pintu|Tutup)\b/.test(sources) && !/IsoTurned|turnedBox|IsoCavity|cavity\(/.test(sources))
  add("FLAG", "B106: a door, lid or drawer is drawn without IsoTurned / IsoCavity: a door is a slab with a thickness and an opened thing shows a cavity with depth");
if (look === "iso" && !/^selftest/.test(slug)) add(/isoOrder\(/.test(sources) ? "PASS" : "FLAG", "B106 g: the objects of each place are drawn through isoOrder(things), never in an order written by hand");
if (look === "text") add("INFO", "B27.15: look text has no set, so no set.json is needed");
else if (look === "blocky") add("INFO", "B27.15: look blocky builds its set in three.js in the video's own files (no iso set kind, no set.json); B42 still applies");
else if (look === "horor") add("INFO", "B27.15: look horor builds its place in three.js in the video's own files (no iso set kind, no set.json); B42 still applies");
else if (look === "mini") add("INFO", "B27.15: look mini builds its place in three.js in the video's own files (no iso set kind, no set.json); B42 still applies");
else if (look === "ricks") add("INFO", "B27.15: look ricks builds its set in three.js in the video's own files (no iso set kind, no set.json); B42 still applies");
else if (!/^selftest/.test(slug)) {
  const mine = declaredKind(slug, SO.owners);
  const bad = SO.problems.filter((x) => x.startsWith(`${slug}/`));
  if (!mine.kind) add("FLAG", `B27.15: the video declares its set (${bad.length ? bad.join("; ") : `add videos/${slug}/set.json: {"kind": "<id>"} with a free kind (${freeIds}), or a new kind with "name" and "fits"`})`);
  else add(mine.sharedWith.length === 0 ? "PASS" : "FAIL", `B27.15: the video's set kind "${mine.kind}" is used once (${mine.sharedWith.length ? `${mine.sharedWith.join(", ")} already stands in it; pick a free kind: ${freeIds}` : "no other video declares it"})`);
}

// 11. the myth check: a verdict stamp (only for a "Benarkah ...?" or "Mitos" question)
const myth = /^(benarkah|mitos)/i.test(story.question ?? "");
const hasVerdict = beats.some((b) => itemsOf(b).some((i) => i.type === "stamp" || i.type === "verdict"));
add(myth ? (hasVerdict ? "PASS" : "FLAG") : "INFO", myth ? "the myth check ends with a verdict stamp" : "not a myth check: no verdict stamp needed");

// 12. the detail budget: the hero reaches 80 % of the colokan's shapes and parts (scripts/detailBudget.mjs writes out/detail/budget.json)
add("RENDER", "the hero reaches 80 % of the colokan's shapes and parts (run scripts/detailBudget.mjs; the table is in the report)");
add("RENDER", "the motion density (B25): something moves about every second and something new every 3 to 4 seconds (render a draft, then npm run motion-density -- <slug>; the longest still stretch and the longest gap are in the report)");

// 13. must 3 (B16): the object style and the animation are consistent. (a) the colours come from the tokens (no literal colour, no gradient, except
//     the registered exceptions in src/motionLanguage.ts); (b) the easings and springs are the registry's; (c) the camera and the transitions are in the
//     ranges (a plan may leave one only with "motion-exception: <reason>" and ian's OK); (d) the motion blur is only on the fast moves.
const LANG = await import(pathToFileURL(path.join(ROOT, "src", "motionLanguage.ts")).href);
const videoName = path.basename(dir);
const sourceFiles = readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => ({ f, src: readFileSync(path.join(dir, f), "utf8") }));
const exceptions = LANG.STYLE_EXCEPTIONS.filter((e) => e.video === videoName);
const literals = [];
for (const { f, src } of sourceFiles) {
  let rest = src;
  for (const ex of exceptions) rest = rest.split(ex.match).join("");
  const hits = [...new Set(rest.match(/#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3}\b|\brgba?\(|\bhsla?\(|linearGradient|radialGradient/g) ?? [])];
  if (hits.length) literals.push(`${f} (${hits.join(", ")})`);
}
add(literals.length === 0 || ["ricks", "blocky", "horor", "mini"].includes(story.look) ? "PASS" : "FAIL", `${story.look === "ricks" ? "[look ricks: the diorama has its own colours, B46] " : story.look === "blocky" ? "[look blocky: the 3D world has its own colours, B146] " : story.look === "horor" ? "[look horor: the 3D world has its own colours, B201] " : story.look === "mini" ? "[look mini: the 3D world has its own colours, B207] " : ""}must 3 (a): every colour comes from the tokens (${literals.length ? `literal colours: ${literals.join("; ")}` : `none${exceptions.length ? `, except ${exceptions.length} registered exception(s)` : ""}`})`);
if (exceptions.length) add("INFO", `registered colour exceptions: ${exceptions.map((e) => `${e.match}: ${e.reason}`).join(" | ")}`);

// B17 (the text style is locked, DESIGN.md section 0b): the fonts are the tokens' (Outfit bold for the text, DM Mono for the labels); a literal font
// name is a FAIL unless it is one of the registered exceptions. The captions use the same tokens (src/components/Captions.tsx).
const fontLits = [];
for (const { f, src } of sourceFiles) {
  let rest = src;
  for (const ex of exceptions) rest = rest.split(ex.match).join("");
  if (/fontFamily:\s*['"`][^'"`]+['"`]/.test(rest)) fontLits.push(f);
}
// must 3 (e): the iso kit is mandatory (B27): the set and the hero are drawn in the kit's 2.5D iso camera, with src/design components and src/iso.ts geometry,
// never a flat side-view SVG. Fewer than two distinct Iso* components and no iso.ts geometry call means the video draws none.
const allSrc = sourceFiles.map((x) => x.src).join("\n");
const isoKit = [...new Set(allSrc.match(/<Iso[A-Z]\w*/g) ?? [])];
const isoCalls = /\b(block|extrudeXZ|extrudeAnyXZ|cylinder|planeXZ|planeYZ)\s*\(/.test(allSrc) && /from\s+"[^"]*iso\.ts"/.test(allSrc);
const isoOk = isoKit.length >= 2 || isoCalls;
if (look === "2d") add(isoKit.length === 0 && !isoCalls ? "PASS" : "FAIL", `must 3 (e): look "2d" is a flat drawing, no iso projection (${isoKit.length || isoCalls ? `iso helpers used: ${isoKit.join(", ")}${isoCalls ? " iso.ts geometry" : ""}` : "no iso helpers"})`);
else if (look === "text") add("INFO", 'must 3 (e): look "text": kinetic numbers and words in boxes, no iso geometry needed');
else if (look === "blocky") add(/from\s+"[^"]*src\/blocky\//.test(sources) && /\bThreeCanvas\b/.test(sources) ? "PASS" : "FAIL", 'must 3 (e): look "blocky" builds its people and set on the blocky kit (src/blocky/, in a ThreeCanvas, B146)');
else if (look === "horor") add(/from\s+"[^"]*src\/horor\//.test(sources) && /<Rekam\b/.test(sources) ? "PASS" : "FAIL", 'must 3 (e): look "horor" is filmed with the body and lens of its kit (src/horor/, <Rekam>, B201)');
else if (look === "mini") add(/from\s+"[^"]*src\/mini\//.test(sources) && /<Mini\b/.test(sources) && /\bbuilder\(/.test(sources) ? "PASS" : "FAIL", 'must 3 (e): look "mini" is drawn with its kit (src/mini/: <Mini> for the lens, the tag and the caption, builder() for the men, B207)');
else if (look === "ricks" && isRicks3) add(/ricks3\/Scene/.test(sources) && /\bRicksScene\b/.test(sources) && /\bmakeCast\b/.test(sources) ? "PASS" : "FAIL", 'must 3 (e): look "ricks" (ricks3) uses the ricks3 kit (RicksScene for the set, the camera and the post pass; makeCast for the cast, B46)');
else if (look === "ricks") add(/ricks\/kit/.test(sources) && /\bRicksPost\b/.test(sources) && /\bStickHero\b/.test(sources) ? "PASS" : "FAIL", 'must 3 (e): look "ricks" uses the ricks kit (RicksPost for DOF + bloom + the sharp cast, StickHero for the cast, B46)');
else add(isoOk ? "PASS" : "FAIL", `must 3 (e): the set and the hero are drawn in the iso kit (${isoOk ? `${isoKit.length} Iso* component(s)${isoCalls ? ", iso.ts geometry" : ""}` : `${isoKit.length} Iso* component(s) and no iso.ts geometry: a flat side view is not the kit; build the asset from src/iso.ts block/extrude/cylinder and reuse src/design components`})`);
if (look === "ricks" && isRicks3) { const alive = ["LightPool", "Glow", "Dust", "Steam", "Sway"].filter((k) => new RegExp(`<${k}\\b`).test(sources)); add(alive.length >= 3 ? "PASS" : "WARN", `B98 (ricks3 living set, src/ricks3/alive.tsx): at least 3 of LightPool, Glow, Dust, Steam, Sway at fixed world spots (a light pool under every lamp or window, something besides the cast moving in every shot); used: ${alive.join(", ") || "none"}`); }

// must 3 (f): the channel's text format: kicker + headline at the top (TopText), the bottom caption with the spoken word yellow (CaptionLayer), no black top banner box.
const textMiss = look === "blocky"      // B147: blocky has its own text (bricks), not the ricks3 hook boxes, one-word captions or pills
  ? [!/\bBlockCaptions\b/.test(allSrc) && "BlockCaptions (src/blocky/BlockText.tsx, B147)", /ricks3\/Captions/.test(allSrc) && "the ricks3 Captions (the other channels' text, B147)", /<Banner\b/.test(allSrc) && "a <Banner> box at the top",
     !/export function own\b/.test(allSrc) && "its own sound: sfx.ts exports own(story, seconds) from src/blocky/synth.ts (B147)"].filter(Boolean)
  : look === "horor"      // B201: only the subtitle and the overlay of <Rekam>; each person is a wav in the folder
  ? [/\b(TopText|CaptionLayer|BlockCaptions)\b|<Banner\b/.test(allSrc) && "another look's text (horor shows only the subtitle of <Rekam>, DESIGN-horor.md 15 i)",
     !/export (function|const) own\b/.test(allSrc) && "its own sound: sfx.ts exports own() made with src/horor/suara.ts (B201)",
     ...[...new Set(beats.flatMap((b) => [...(b.narration ?? "").matchAll(/^(\p{L}+): /gmu)].map((m) => m[1].toLowerCase())))].filter((w) => !existsSync(path.join(dir, `${w}.wav`))).map((w) => `the voice ${w}.wav in the folder`)].filter(Boolean)
  : look === "mini"      // B207: the tag and the caption are drawn by <Mini>
  ? [/\bTopText\b|<Banner\b/.test(allSrc) && "another look's top text (mini has only the small tag, DESIGN-mini.md 16 h)",
     !/export (function|const) own\b/.test(allSrc) && "its own sound: sfx.ts exports own() made with src/mini/suara.ts (B207)"].filter(Boolean)
  : (look === "ricks" && isRicks3)
  ? [!/\bCaptions\b/.test(allSrc) && "Captions (ricks: 1 word at a time, B46)", /<Banner\b/.test(allSrc) && "a <Banner> box at the top"].filter(Boolean)
  : look === "ricks"      // B46: the ricks look has its own text: one word at a time (WordCaption) and number pills, no TopText
  ? [!/\bWordCaption\b/.test(allSrc) && "WordCaption (one word at a time, B46)", /<Banner\b/.test(allSrc) && "a <Banner> box at the top"].filter(Boolean)
  : [!/\bTopText\b/.test(allSrc) && "TopText (kicker + headline)", !/\bCaptionLayer\b/.test(allSrc) && "CaptionLayer (bottom caption, spoken word yellow)", /<Banner\b/.test(allSrc) && "a <Banner> box at the top"].filter(Boolean);
add(textMiss.length === 0 ? "PASS" : "FAIL", `must 3 (f): the channel's text format (${textMiss.length ? `missing or wrong: ${textMiss.join("; ")}` : "TopText + CaptionLayer, no banner box"})`);

add(fontLits.length === 0 || ["ricks", "blocky", "horor", "mini"].includes(look) ? "PASS" : "FAIL", `${["ricks", "blocky", "horor", "mini"].includes(look) ? `[look ${look}: its own caption font, ${{ ricks: "B46", blocky: "B146", horor: "B201", mini: "B207" }[look]}] ` : ""}B17: every font is the locked text style's (${fontLits.length ? `literal font names in ${fontLits.join(", ")}` : "the tokens' fonts, or the registered exceptions only"})`);

const planSrc = existsSync(planFile) ? readFileSync(planFile, "utf8") : "";
const planExceptions = [...planSrc.matchAll(/motion-exception:\s*([^\n*]+)/g)].map((m) => m[1].trim());
const motionBreaks = [];                                          // the range breaks; a plan's written exception makes them INFO
const inRange = (v, [lo, hi]) => v >= lo - 1e-9 && v <= hi + 1e-9;

// (b) easings and springs
const badEase = new Set();
const badSprings = [];
for (const { f, src } of sourceFiles) {
  for (const m of src.matchAll(/Easing\.\w+/g)) if (!LANG.EASING_TOKENS.includes(m[0])) badEase.add(`${f}: ${m[0]}`);
  for (const m of src.matchAll(/\bease[A-Z]\w*/g)) if (!["easeOut", "easeInOut", "easeOutBack"].includes(m[0])) badEase.add(`${f}: ${m[0]}`);
  for (const m of src.matchAll(/damping:\s*([\d.]+)[\s\S]{0,60}?stiffness:\s*([\d.]+)/g)) {
    const ok = Object.values(LANG.SPRINGS).some((s) => s.damping === Number(m[1]) && s.stiffness === Number(m[2]));
    if (!ok) badSprings.push(`${f}: damping ${m[1]}, stiffness ${m[2]}`);
  }
}
add(badEase.size === 0 ? "PASS" : "FAIL", `must 3 (b): the easings are the registry's (${badEase.size ? `not in the registry: ${[...badEase].join(", ")}` : "all in the registry"})`);
add(badSprings.length === 0 ? "PASS" : "FAIL", `must 3 (b): the springs are the registry's (${badSprings.length ? badSprings.join("; ") : "all in the registry"})`);

// (c) the camera and the transitions, in the ranges
for (const [i, b] of beats.entries()) {
  const c = b.camera;
  if (c && c.kind === "push") {
    const d = c.dur ?? b.dur, z = (c.zoom ?? 1.08) - 1;
    if (c.dur !== undefined && !inRange(d, LANG.RANGES.cameraPush)) motionBreaks.push(`beat ${b.id}: a push lasts ${d} s (${LANG.RANGES.cameraPush.join("-")} s)`);
    if (z / d > LANG.CAMERA_MAX.zoomPerSecond + 1e-9) motionBreaks.push(`beat ${b.id}: the push zooms ${(z / d).toFixed(3)} per second (at most ${LANG.CAMERA_MAX.zoomPerSecond})`);
  }
  if (c && c.kind === "pan") {
    const d = c.dur ?? 1;
    if (!inRange(d, LANG.RANGES.cameraPan)) motionBreaks.push(`beat ${b.id}: a pan lasts ${d} s (${LANG.RANGES.cameraPan.join("-")} s)`);
    if (Math.hypot(c.dx ?? 0, c.dy ?? 0) / d > LANG.CAMERA_MAX.panPxPerSecond) motionBreaks.push(`beat ${b.id}: the pan is faster than ${LANG.CAMERA_MAX.panPxPerSecond} px per second`);
  }
  const t = b.transition;
  if (t && t.dur !== undefined) {
    if (t.kind === "lens" && !inRange(t.dur, LANG.RANGES.lensDive)) motionBreaks.push(`beat ${b.id}: the lens transition lasts ${t.dur} s (${LANG.RANGES.lensDive.join("-")} s)`);
    if (["wipe", "slide"].includes(t.kind) && !inRange(t.dur, LANG.RANGES.wipeSlide)) motionBreaks.push(`beat ${b.id}: the ${t.kind} lasts ${t.dur} s (${LANG.RANGES.wipeSlide.join("-")} s)`);
  }
  // (d) the motion blur is for the fast moves only
  if (b.blur && !(t && LANG.BLUR_TRANSITIONS.includes(t.kind)) && !(c && c.kind === "pan")) {
    motionBreaks.push(`beat ${b.id}: a motion blur on a slow beat (blur is for a lens, slide, wipe or a pan)`);
  }
}
if (motionBreaks.length === 0) add("PASS", "must 3 (c, d): the camera, the transitions and the blur are in the motion language's ranges");
else if (planExceptions.length) add("INFO", `must 3 (c, d): the motion breaks are written as plan exceptions (${planExceptions.join(" | ")}): ${motionBreaks.join("; ")}`);
else add("FAIL", `must 3 (c, d): the motion is outside the ranges: ${motionBreaks.join("; ")}`);

// 13b. the files render.mjs loads in plain Node (sfx.ts, plan.ts) import only plain .ts modules: src/design/index.ts re-exports .tsx components, and Node cannot read a .tsx
//      ("Unknown file extension .tsx"): the video would not render. A FAIL, since it stops the render.
const nodeLoaded = ["sfx.ts", "plan.ts"].filter((f) => existsSync(path.join(dir, f)));
const badImports = nodeLoaded.filter((f) => /^\s*(import|export)\b[^;]*\bfrom\s+["\'][^"\']*design\/index(\.ts)?["\']/m.test(readFileSync(path.join(dir, f), "utf8")));
add(badImports.length === 0 ? "PASS" : "FAIL", `render: sfx.ts and plan.ts import only plain .ts modules (${badImports.length ? `${badImports.join(", ")} import src/design/index.ts, which re-exports .tsx: import from src/sfx.ts, src/schema.ts, src/layout.ts... instead` : "none imports src/design/index.ts"})`);

// 13c. every relative import of the video points at a file that exists with exactly that path and extension (tsc lets a wrong extension pass; the render bundler does not)
const importProblems = checkImports(dir);
add(importProblems.length === 0 ? "PASS" : "FAIL", `render: every relative import points at a file that exists, spelled exactly (${importProblems.length ? importProblems.join("; ") : "all found"})`);

// 14. the approved sound set (B15): the sound files and the SFX and MUSIC levels are the ones ian approved (scripts/soundHash.json). Changed = FAIL.
const { soundSet } = await import("./soundHash.mjs");
const soundRecord = path.join(ROOT, "scripts", "soundHash.json");
const approved = existsSync(soundRecord) ? JSON.parse(readFileSync(soundRecord, "utf8")).hash : null;
const nowSound = soundSet().hash;
add(approved === nowSound ? "PASS" : "FAIL", `B15: the approved sound set is unchanged (${approved === nowSound ? "it matches the record" : approved ? "it differs from the record: ian must approve it, then node scripts/soundHash.mjs --record": "no record yet"})`);

// B13/B15: the per-object sound is mandatory for a custom video: sfx.ts written by hand against the scenes, about one event a second (pilot 1: 44 in 45 s). A sfx.ts that
// is only the default, or under 0.7 events per second, is a FLAG; a sound name outside the locked set is a FAIL.
const sfxFile = path.join(dir, "sfx.ts");
if (existsSync(sfxFile)) {
  const sfxSrc = readFileSync(sfxFile, "utf8");
  const total = beats.reduce((a, b) => a + (b.dur ?? 0), 0);
  let events = null, mod = null;
  try { mod = await import(pathToFileURL(sfxFile).href); events = mod.sfx(story); } catch (e) { add("FAIL", `B13: sfx.ts does not run (${String(e.message).slice(0, 100)})`); }
  if (events && ["blocky", "horor", "mini"].includes(story.look) && typeof mod?.own === "function") {      // B147: blocky synthesises its own sound; the track itself is checked, the per-object sounds are heard in the quick look
    let tr = null; try { tr = mod.own(story, total); } catch (e) { add("FAIL", `B13/B147: own() in sfx.ts does not run (${String(e.message).slice(0, 100)})`); }
    if (tr) {
      const L = tr[0] ?? [], secs = L.length / 48000; let pk = 0, q = 0; for (const c of tr) for (const v of c) { pk = Math.max(pk, Math.abs(v)); q += v * v; }
      const rms = Math.sqrt(q / Math.max(1, L.length * tr.length)), ok = tr.length === 2 && secs >= total - 0.05 && rms > 1e-3 && pk <= 1;
      add(ok ? "PASS" : "FAIL", `B13/B147: its own sound: own() gives ${tr.length} channels, ${secs.toFixed(2)} s for a ${total.toFixed(2)} s video, peak ${pk.toFixed(2)}, rms ${rms.toFixed(3)}${ok ? "" : " (needs [left, right] at 48 kHz, the whole video, not silent, peak at most 1)"}; ${events.length} catalogue events (none expected)`);
      add("HUMAN", "B13/B147: listen to the quick look: a sound on every object and hit, the music well under the voice");
    }
  } else if (events) {
    const { SFX_NAMES } = await import("../src/catalog.ts");
    const unknown = [...new Set(events.map((e) => e.name).filter((n) => !SFX_NAMES.includes(n)))];
    add(unknown.length === 0 ? "PASS" : "FAIL", `B15: every sound is from the locked set (${unknown.length ? `not in src/catalog.ts SFX: ${unknown.join(", ")}` : `${events.length} events`})`);
    const onlyDefault = /return\s+(defaultBeatSfx|storyEvents)\(story\)\s*;?\s*\}/.test(sfxSrc);
    const perSec = events.length / Math.max(1, total);
    add(onlyDefault || perSec < 0.7 ? "FLAG" : "PASS", `B13: a sound on every object, written by hand in sfx.ts (${events.length} events in ${total} s = ${perSec.toFixed(2)} a second${onlyDefault ? "; sfx.ts only returns the default" : ""}; pilot 1 has about 1 a second, at least 0.7)`);
  }
}

// B71 (from lemo-opuscar's DIRECTOR: a silence before the turn, one signature moment, a treatment first). FLAGs, never FAILs.
{
  const code = readdirSync(dir).filter((f) => /\.(ts|tsx)$/.test(f)).map((f) => readFileSync(path.join(dir, f), "utf8")).join("\n");
  const sig = /signature-moment:\s*(\S+)\s*\|\s*([^\n*]+)/.exec(code);
  const starts = {}; let acc = 0; for (const b of beats) { starts[b.id] = acc; acc += b.dur ?? 0; }
  add(sig && starts[sig[1]] !== undefined ? "PASS" : "FLAG", sig ? (starts[sig[1]] !== undefined ? `B71 signature moment: beat ${sig[1]}, "${sig[2].trim()}"` : `B71 signature moment: "${sig[1]}" is not a beat id of the story`) : "B71 signature moment: none named; write `// signature-moment: <beat id> | <the move in 2 to 4 words>` in plan.ts: the one thing only this video does, at the emotional peak");
  // the silence: nothing in the 0.5 s before the turn beat (the signature beat, else the result beat), then the first sound of it right on the beat
  const turnId = sig && starts[sig[1]] !== undefined ? sig[1] : beats.find((b) => b.kind === "result")?.id;
  const sfxF = path.join(dir, "sfx.ts");
  if (turnId && existsSync(sfxF)) {
    try {
      const mod = await import(pathToFileURL(sfxF).href), t0 = starts[turnId];
      if (["blocky", "horor", "mini"].includes(story.look) && typeof mod.own === "function") {        // B147: the silence is measured in the own track: the 0.5 s before the beat against its first 0.25 s
        const tr = mod.own(story, beats.reduce((a, b) => a + (b.dur ?? 0), 0)), rmsOf = (a, b) => { const i0 = Math.max(0, Math.round(a * 48000)), i1 = Math.round(b * 48000); let q = 0, n = 0; for (const c of tr) for (let i = i0; i < Math.min(i1, c.length); i++) { q += c[i] * c[i]; n++; } return Math.sqrt(q / Math.max(1, n)); };
        const gap = rmsOf(t0 - 0.5, t0), hit = rmsOf(t0, t0 + 0.25), quiet = gap < 0.003 || gap < hit / 6;
        add(quiet && hit > 0.003 ? "PASS" : "FLAG", `B71 silence before the turn (own sound, B147): beat ${turnId} starts at ${t0.toFixed(1)} s; the 0.5 s before it ${quiet ? "is quiet" : "is not quiet"} (rms ${gap.toFixed(3)}), its first 0.25 s rms ${hit.toFixed(3)}${quiet ? "" : ": hush the music and effects there"}${hit > 0.003 ? "" : "; no sound on the beat"}`);
      } else {
        const ev = mod.sfx(story);
        const inGap = ev.filter((e) => e.t > t0 - 0.5 - 1e-9 && e.t < t0 - 1e-9), onBeat = ev.filter((e) => e.t >= t0 - 1e-9 && e.t <= t0 + 0.25);
        add(!inGap.length && onBeat.length ? "PASS" : "FLAG", `B71 silence before the turn: beat ${turnId} starts at ${t0.toFixed(1)} s; ${inGap.length ? `${inGap.length} sound(s) in the 0.5 s before it (${inGap.map((e) => e.name).join(", ")}): clear the gap` : "the 0.5 s before it is silent"}${onBeat.length ? "" : "; no sound within 0.25 s after it: the first sound after the silence is the loudest of the video"}`);
      }
    } catch { /* the sfx.ts failure is already a FAIL above */ }
  }
  // the treatment: a benchmark and three structures before the story (TREATMENT.md next to the video)
  const tf = path.join(dir, "TREATMENT.md"), tr = existsSync(tf) ? readFileSync(tf, "utf8") : "";
  const treatOk = /^##\s*Benchmark/mi.test(tr) && /^##\s*Structures/mi.test(tr) && [1, 2, 3].every((n) => new RegExp(`^\\s*${n}\\.\\s+\\S`, "m").test(tr)) && /^##\s*Choice/mi.test(tr);
  add(treatOk ? "PASS" : "FLAG", `B71 treatment: ${treatOk ? "TREATMENT.md has a benchmark, three structures and the choice" : "no TREATMENT.md with ## Benchmark (learn / do not take), ## Structures (1. 2. 3.) and ## Choice next to the video (SKILL.md step 2c)"}`);
}

await b48();

// the report
const pad = (s) => s.padEnd(6);
console.log(`styleCheck: videos/${slug} (Style Bible v1)`);
for (const r of out) console.log(`${pad(r.level)} ${r.what}`);
const count = (l) => out.filter((r) => r.level === l).length;
console.log(`\nsummary: ${count("PASS")} pass, ${count("FAIL")} fail, ${count("FLAG")} flag, ${count("INFO")} info, ${count("RENDER")} need a render, ${count("HUMAN")} for a human`);
console.log(`\nhuman checklist (ian's quality bar, DESIGN.md section 10, and the bible's locks):
  [ ] one stage block on the brand background, the iso camera, the lens move the same way as in pilot 1
  [ ] its own set (src/sets.ts): not the sea, land and hills of another video; the set is registered with this video as owner
  [ ] a shape that really has a form is drawn in that form (B27.16: a rainbow is a full circle, cut by the horizon)
  [ ] one hero asset at the detail budget; supporting assets simple and flat; at most three new assets
  [ ] every mark drawn with its dictionary recipe; no private mark
  [ ] tone rule, flat tones, meaning colours; the nature colours only for nature
  [ ] two text layers, at most six words on screen; the sources and fact check for each claim
  [ ] the mascot is small, at most two reactions, none in the outro (if the bible's rule holds)
  [ ] the loop-back ending; a sound on each movement, at most three at once
  [ ] the in-between states checked as strips; the highlight lives on its object
  [ ] does it look like the same channel as pilot 1?`);
process.exit(count("FLAG") + count("FAIL") > 0 ? 1 : 0);
