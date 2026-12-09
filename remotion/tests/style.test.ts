/* The Style Bible v1 (DESIGN.md section 0b): `npm test`. The dictionary registry (every row is complete; every drawn row has its component in its file and
   its tile on the mark sheet; every component that draws a mark is in the registry; the rows still to build have no component); the DESIGN.md section
   and its contents and handover pointer; the checker runs on pilot 1 and reports its flags. */
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { DICTIONARY, markComponents } from "../src/dictionary.ts";
import { bibleWarnings, validateStory } from "../src/schema.ts";
import * as LANG from "../src/motionLanguage.ts";
import { soundSet } from "../scripts/soundHash.mjs";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const read = (...p: string[]) => readFileSync(path.join(ROOT, ...p), "utf8");

// --- the registry: complete rows, the components exist, the sheet has a tile for each drawn row, the rows to build have no component
for (const r of DICTIONARY) {
  yes(r.id.length > 0 && r.thing.length > 0 && r.mark.length > 0, `the row "${r.id}" has its thing and its mark`);
  if (r.status === "drawn") {
    yes(r.components.length > 0, `the drawn row "${r.id}" names the component that draws it`);
  } else {
    yes(r.status === "to build" && r.components.length === 0, `the row "${r.id}" is to build: a spec only, with no component`);
  }
}
yes(new Set(DICTIONARY.map((r) => r.id)).size === DICTIONARY.length, "every row has a unique id");
for (const want of ["current", "heat", "danger", "water", "vapour", "light", "spark", "force", "air", "sound", "cold"]) {
  yes(DICTIONARY.some((r) => r.id === want), `the dictionary has the "${want}" row (the bible's marks, and spark)`);
}
for (const r of DICTIONARY.filter((k) => k.status === "drawn")) {
  for (const c of r.components) {
    const src = read(c.file);
    yes(new RegExp(`export const ${c.name}\\b|export function ${c.name}\\b`).test(src), `the row "${r.id}": ${c.name} is exported from ${c.file}`);
  }
}
{
  const sheet = read("src", "MarkSheet.tsx");
  for (const r of DICTIONARY.filter((k) => k.status === "drawn")) yes(sheet.includes(`case "${r.id}":`), `the mark sheet has the tile for "${r.id}"`);
  for (const r of DICTIONARY.filter((k) => k.status === "to build")) yes(!sheet.includes(`case "${r.id}":`), `the mark sheet draws nothing for "${r.id}" (to build)`);
}

// --- every component that draws a mark is in the registry (the list of the kit's mark-drawing components, read from their files)
{
  const markLike = ["HeatRise", "SmokePuffs", "Sparks", "IsoVapour", "IsoSun", "IsoSea", "IsoRain", "IsoDroplets", "Arrow", "IsoCutaway", "IsoWallSocket", "IsoSplash", "IsoRunoff"];
  const registered = new Set(markComponents());
  for (const name of markLike) {
    yes(registered.has(name), `the mark-drawing component ${name} is in the dictionary`);
  }
}

// --- the DESIGN.md section: the contents line, the section 0b with the five locks and the rules, the handover pointer to it
{
  const design = read("DESIGN.md");
  yes(design.includes("## 0b. The klipian formula (Style Bible v1)"), "DESIGN.md has the section 0b (the Style Bible v1)");
  yes(design.indexOf("## 0b.") < design.indexOf("## 0. How to start"), "section 0b comes before section 0 (the other sections refer to it)");
  yes(/Contents: \[0b\./.test(design), "DESIGN.md's contents line names section 0b");
  for (const lock of ["Diorama set", "Visual dictionary", "One hero asset", "One beat formula", "checklist"]) yes(design.includes(lock), `section 0b has the lock "${lock}"`);
  yes(/B1[0-9]?\s/.test(design) && design.includes("B6 Detail budget"), "section 0b lists the numbered rules, the detail budget among them");
  const handover = design.slice(design.indexOf("## 12. Before you hand a video back"));
  yes(handover.includes("scripts/styleCheck.mjs") && handover.includes("0b"), "the handover section points to the checker and to section 0b");
}

// --- the checker runs on pilot 1 and prints its summary and the human checklist (its flags are reported, not hidden)
{
  const res = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), "kenapa-colokan-panas"], { encoding: "utf8" });
  yes(res.stdout.includes("styleCheck: videos/kenapa-colokan-panas") && res.stdout.includes("summary:") && res.stdout.includes("human checklist"), "the checker runs on pilot 1 and prints the summary and the checklist");
  yes(res.status === 0 || res.status === 1, "the checker exits 0 or 1 (1 when it flags something), not an error");
}

// --- the outro is read from what the video draws (B12): pilot 1's outro has no mascot and no text; a fake video that draws a Mascot in its outro must FLAG
{
  const pilot = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), "kenapa-colokan-panas"], { encoding: "utf8" });
  yes(pilot.stdout.includes("PASS   no mascot is drawn in the outro"), "pilot 1: no mascot is drawn in its outro (the plan's timing)");
  yes(pilot.stdout.includes("PASS   no text is on screen in the outro"), "pilot 1: no text is on screen in its outro");
  yes(pilot.stdout.includes("INFO   the video declares the loop-back"), "pilot 1 declares the loop-back (its plan has a loopWeight)");
  const fixture = path.join(ROOT, "out", "style-fixture", "outro-mascot");
  mkdirSync(fixture, { recursive: true });
  writeFileSync(path.join(fixture, "story.json"), readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8"));
  // the fake plan: the reaction runs in the outro (from 43 s, the outro starts at 41 s), and the video code draws the mascot for it
  writeFileSync(path.join(fixture, "plan.ts"), `export function makePlan(story: { beats: { id: string; kind: string; dur: number }[] }) {
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const m = { sting: 3, stingEnd: 4, react: 43, outro: 41, end: total };
  return { m, total, loopWeight: (t: number) => Math.min(1, Math.max(0, t - m.outro)), tops: [], labels: [] };
}
`);
  writeFileSync(path.join(fixture, "index.tsx"), "export const Fake = () => <g><Mascot x={1} y={1} /><Mascot x={2} y={2} /></g>;\n");
  const fake = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), fixture], { encoding: "utf8" });
  yes(fake.stdout.includes("FLAG   no mascot is drawn in the outro"), "a fake video that draws a Mascot in its outro FLAGs the outro");
  yes(fake.status === 1, "the checker exits 1 when a flag is raised");
}

// --- round 2 (Style Bible v1, DESIGN.md B15 and B16): the bible warnings, the motion language, the sound set, the checker's musts, the scaffold
{
  const pilot = validateStory(JSON.parse(readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8")));
  yes(pilot.ok, "pilot 1's story is valid (its bible warnings are not errors)");
  if (pilot.ok) {
    const w = bibleWarnings(pilot.story).map((x) => x.message);
    yes(w.length === 4, `pilot 1 gets its four bible warnings (${w.length})`);
    yes(w.some((m) => m.includes("220 px")) && w.some((m) => m.includes("no mascot, label or pill")) && w.some((m) => m.includes("narration must be empty")) && w.some((m) => m.includes("source card in a result")), "pilot 1's warnings say the sting's size, the outro's mascot and voice, and the source card");
    const strict = validateStory({ ...JSON.parse(readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8")), bible: 1 });
    yes(!strict.ok && strict.errors.some((e) => e.includes("loop-back")), "a story with bible: 1 gets the bible rules as errors (pilot 1 is refused as it is)");
  }
  const tpl = validateStory(JSON.parse(readFileSync(path.join(ROOT, "templates", "video", "story.json"), "utf8")));
  yes(tpl.ok && bibleWarnings(tpl.story).length === 0 && tpl.story.bible === 1, "the scaffold's story follows the musts with no warning and carries bible: 1");
  const shifted = JSON.parse(readFileSync(path.join(ROOT, "templates", "video", "story.json"), "utf8"));
  shifted.beats[1].text = "Lihat ini";
  shifted.beats[1].narration = "Lihat ini";
  delete shifted.bible;                                                  // without the marker the musts are warnings, not errors
  const sv = validateStory(shifted);
  const stingWarn = (st: typeof sv.story, look?: string) => bibleWarnings({ beats: st.beats, look }).some((x) => x.message.includes("sting words"));
  yes(sv.ok && !stingWarn(sv.story), "a sting says the video's own words: \"Lihat ini\" passes (audit-005 #15)");
  const other = JSON.parse(JSON.stringify(shifted)); other.beats[1].narration = "Ayo";
  const long = JSON.parse(JSON.stringify(shifted)); long.beats[1].text = long.beats[1].narration = "satu dua tiga empat lima";
  const so = validateStory(other), sl = validateStory(long);
  yes(so.ok && stingWarn(so.story) && sl.ok && stingWarn(sl.story), "a sting whose voice says other words, or of more than 4 words, gets the must 1 warning");
  yes(so.ok && !stingWarn(so.story, "ricks"), "look ricks is not held to the sting (B46 l)");
}

// the motion language is the one of src/motion.ts: the same springs, the same easings, the same ambient periods
{
  const motion = readFileSync(path.join(ROOT, "src", "motion.ts"), "utf8");
  yes(motion.includes("damping: 12, stiffness: 150, mass: 0.8") && motion.includes("damping: 20, stiffness: 120, mass: 0.9"), "the registry's springs are the springs of src/motion.ts");
  yes(motion.includes("Easing.out(Easing.cubic)") && motion.includes("Easing.inOut(Easing.cubic)") && motion.includes("Easing.out(Easing.back(1.4))") && motion.includes("Easing.inOut(Easing.quad)"), "the registry's easings are the easings of src/motion.ts");
  yes(Object.keys(LANG.EASINGS).length === 4 && Object.keys(LANG.SPRINGS).length === 2, "the registry lists four easings and two springs");
  yes(LANG.RANGES.establishingPush[0] === 1 && LANG.RANGES.establishingPush[1] === 1.5 && LANG.ESTABLISHING.zoomFrom < 0.5 && LANG.ESTABLISHING.zoomTo > 1.2, "the registry has the establishing push (1.0 to 1.5 s, zoom about 0.45 to about 1.25)");
  yes(LANG.RANGES.cameraPush[0] <= 5 && LANG.RANGES.cameraPush[1] >= 7, "the push range covers pilot 1's pushes (5 to 7 s)");
  yes(LANG.STYLE_EXCEPTIONS.every((e) => e.reason.length > 20), "every colour exception has its reason");
}

// must 3 (e) and (f) (the iso kit and the channel's text format are mandatory): the references pass, a flat banner video fails, a TopText-only or iso-less fixture fails
{
  const run = (s: string) => spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), s], { encoding: "utf8" }).stdout;
  for (const v of ["kenapa-colokan-panas", "cara-kerja-hujan-buatan"]) {
    const out = run(v);
    yes(out.includes("PASS   must 3 (e)") && out.includes("PASS   must 3 (f)"), `${v} passes must 3 (e) the iso kit and (f) the text format`);
  }
  const flatDir = path.join(ROOT, "out", "style-fixture", "flat-banner");
  mkdirSync(flatDir, { recursive: true });
  writeFileSync(path.join(flatDir, "story.json"), readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8"));
  writeFileSync(path.join(flatDir, "index.tsx"), "export const Fake = () => <g><Banner /></g>;\n");
  const flat = run(flatDir);
  yes(flat.includes("FAIL   must 3 (e)") && flat.includes("FAIL   must 3 (f)") && flat.includes("<Banner>"), "the flat banner video fails must 3 (e) and (f)");
  const fixture = path.join(ROOT, "out", "style-fixture", "flat-svg");
  mkdirSync(fixture, { recursive: true });
  writeFileSync(path.join(fixture, "story.json"), readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8"));
  writeFileSync(path.join(fixture, "index.tsx"), "export const Fake = () => <g><TopText /><CaptionLayer /><IsoHeart /></g>;\n");
  const one = run(fixture);
  yes(one.includes("FAIL   must 3 (e)") && one.includes("PASS   must 3 (f)"), "one Iso* component and no iso.ts geometry fails (e); TopText + CaptionLayer passes (f)");
  writeFileSync(path.join(fixture, "index.tsx"), "import { block } from \"../../src/iso.ts\";\nexport const Fake = () => <g><TopText /><CaptionLayer />{block([0,0,0],[1,1,1],10)}</g>;\n");
  yes(run(fixture).includes("PASS   must 3 (e)"), "iso.ts geometry calls pass (e)");
}

// B13/B15 the per-object sound: pilot 1 passes, the default-only sfx.ts flags, a sound outside the locked set fails
{
  const run = (s: string) => spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), s], { encoding: "utf8" }).stdout;
  yes(run("kenapa-colokan-panas").includes("PASS   B13: a sound on every object"), "pilot 1's sfx.ts passes the per-object sound density");
  yes(run("gurita-punya-tiga-jantung-2").includes("FLAG   B13: a sound on every object") , "a default-only sfx.ts is flagged");
  const fixture = path.join(ROOT, "out", "style-fixture", "flat-svg");
  mkdirSync(fixture, { recursive: true });
  writeFileSync(path.join(fixture, "sfx.ts"), "export function sfx() { return [{ t: 0, name: \"no-such-sound\", vol: 1, why: \"x\" }]; }\n");
  const out = run(fixture);
  yes(out.includes("FAIL   B15: every sound is from the locked set") && out.includes("no-such-sound") && out.includes("FLAG   B13"), "an unknown sound name fails and few events flag");
}

// B28 the looks: iso is the default; "2d" fails when it uses iso helpers; "text" needs none
{
  const run = (s: string) => spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), s], { encoding: "utf8" }).stdout;
  const make = (name: string, look: string, tsx: string) => {
    const f = path.join(ROOT, "out", "style-fixture", name);
    mkdirSync(f, { recursive: true });
    writeFileSync(path.join(f, "story.json"), JSON.stringify({ ...JSON.parse(readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8")), look }));
    writeFileSync(path.join(f, "index.tsx"), tsx);
    return f;
  };
  const flat = "export const Fake = () => <g><TopText /><CaptionLayer /></g>;\n";
  yes(run(make("look-2d", "2d", flat)).includes("PASS   must 3 (e): look \"2d\""), "a flat 2d video without iso helpers passes (e)");
  yes(run(make("look-2d-iso", "2d", "export const Fake = () => <g><TopText /><CaptionLayer /><IsoLamp /><IsoSea /></g>;\n")).includes("FAIL   must 3 (e): look \"2d\""), "a 2d video that uses iso components fails (e)");
  const t = run(make("look-text", "text", flat));
  yes(t.includes("INFO   must 3 (e): look \"text\"") && !t.includes("FAIL   must 3 (e)"), "a text video needs no iso geometry (e is INFO)");
  yes(!validateStory({ ...JSON.parse(readFileSync(path.join(ROOT, "videos", "kenapa-colokan-panas", "story.json"), "utf8")), look: "3d" }).ok, "a look outside iso, 2d, text is refused by the schema");
}

// B28 + B27.15: a text video needs no set.json (no FLAG for a missing one)
{
  const out = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), path.join(ROOT, "out", "style-fixture", "look-text")], { encoding: "utf8" }).stdout;
  yes(out.includes("INFO   B27.15: look text has no set") && !out.includes("FLAG   B27.15"), "a text video is not flagged for a missing set.json");
}

// the approved sound set (B15): the record matches the set; the checker reports it
{
  const record = JSON.parse(readFileSync(path.join(ROOT, "scripts", "soundHash.json"), "utf8"));
  yes(record.hash === soundSet().hash, "the approved sound set is the recorded one (B15)");
  const check = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), "kenapa-colokan-panas"], { encoding: "utf8" });
  yes(check.stdout.includes("PASS   B15: the approved sound set is unchanged"), "the checker passes the sound set on pilot 1");
}

// the musts (B16) and the checker: pilot 1 FAILs only on its outro's voice (its story keeps the narration: ian's edit), never on the sting or the loop
{
  const check = spawnSync(process.execPath, [path.join(ROOT, "scripts", "styleCheck.mjs"), "kenapa-colokan-panas"], { encoding: "utf8" });
  const fails = check.stdout.split("\n").filter((l) => l.startsWith("FAIL"));
  yes(fails.length >= 1 && fails.some((l) => l.includes("the outro has no voice")) && fails.every((l) => l.includes("the outro has no voice") || l.includes("REUSED")), `pilot 1's only FAILs are its outro's voice and the sounds and effects the later videos reuse (B48, B61 made reuse a FAIL) (${fails.length} fails)`);
  yes(check.stdout.includes("PASS   must 1: the sting is optional") && check.stdout.includes("PASS   must 3 (a)") && check.stdout.includes("PASS   must 3 (b)"), "pilot 1 passes must 1 (the sting), and must 3 (colours, easings and springs)");
}

// the rule log, the bible's musts and the motion language are in DESIGN.md; the report and the scaffold are in the package
{
  const design = read("DESIGN.md");
  for (const h of ["### The three musts (B16)", "### The motion language", "B15 Sound", "B16 Musts"]) yes(design.includes(h), `DESIGN.md has "${h}"`);
  yes(read("docs", "RULE-LOG.md").includes("### The rule log") && design.includes("docs/RULE-LOG.md"), "the rule log is in docs/RULE-LOG.md and DESIGN.md points to it");
  const pkg = JSON.parse(read("package.json"));
  yes(typeof pkg.scripts["style-report"] === "string" && typeof pkg.scripts["style-check"] === "string", "npm run style-report and style-check exist");
  yes(existsSync(path.join(ROOT, "scripts", "styleReport.mjs")) && existsSync(path.join(ROOT, "templates", "video", "plan.ts")) && existsSync(path.join(ROOT, "templates", "video-test.tpl")), "the report, the plan skeleton and the test skeleton are in place");
}

// --- the music beds (PLAN-VARIETY stage 1): every catalogue bed has its loop, its length is `dur`, and the legacy beds are the approved ones
{
  const { MUSIC } = await import("../src/catalog.ts");
  const { readFileSync: rf } = await import("node:fs");
  for (const [name, m] of Object.entries(MUSIC)) {
    const wav = path.join(ROOT, "sfx", "music", `${name}.wav`);
    yes(existsSync(wav), `the bed ${name} has its loop file`);
    const buf = rf(wav);
    const seconds = (buf.length - 44) / 2 / 48000;                    // a 16-bit mono wav at 48 kHz
    yes(Math.abs(seconds - m.dur) < 0.01, `the bed ${name} loops ${m.dur} s (the file is ${seconds.toFixed(2)} s)`);
  }
  yes(MUSIC["bed-calm"].dur === 24 && MUSIC["bed-tech"].dur === 24, "the legacy beds keep their 24 s loop");
  // the technology beds (P28-R phase 4): no seam (the last sample continues into the first, the step there is no bigger than the loop's own biggest step), and a
  // peak under 0.95 (the beds are normalised); both names are in the catalogue next to the cheerful beds
  for (const name of ["bed-circuit", "bed-neon", "bed-pixel", "bed-study", "bed-breeze", "bed-lullaby", "bed-dream", "bed-sleepy", "bed-rainy", "bed-minimal", "bed-lofi", "bed-groove", "bed-funk", "bed-disco", "bed-picnic", "bed-island", "bed-march", "bed-sparkle", "bed-campfire", "bed-train", "bed-waltz", "bed-pulse", "bed-orbit", "bed-clockwork", "bed-boot", "bed-wonder"] as const) {     // and the variety beds (2026-11-13)
    yes(name in MUSIC, `${name} is a catalogue bed`);
    const buf = rf(path.join(ROOT, "sfx", "music", `${name}.wav`));
    let first = 0, last = 0, maxStep = 0, peak = 0, prev = 0;
    for (let i = 44; i < buf.length; i += 2) {
      const v = buf.readInt16LE(i) / 32768;
      if (i === 44) first = v;
      last = v; peak = Math.max(peak, Math.abs(v));
      if (i > 44) maxStep = Math.max(maxStep, Math.abs(v - prev));
      prev = v;
    }
    yes(Math.abs(first - last) <= maxStep, `the bed ${name} has no seam (${Math.abs(first - last).toFixed(4)} <= ${maxStep.toFixed(4)})`);
    yes(peak < 0.95, `the bed ${name} is normalised (peak ${peak.toFixed(3)})`);
  }
}

// --- the background themes (PLAN-VARIETY stage 2): cream is today's look, every theme keeps the black labels readable (WCAG contrast of 4.5 or more on
// the wall, the spot and the floor), and the story's theme is checked by the schema (a theme that is not listed is refused)
{
  const T = await import("../src/tokens.ts");
  const lum = (c: string) => {
    const [r, g, b] = (c.match(/\d+/g) ?? ["0", "0", "0"]).map((x) => Number(x) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  };
  const contrast = (a: string, b: string) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };
  yes(T.THEMES.cream.wall === T.WALL && T.THEMES.cream.floor === T.FLOOR && T.THEMES.cream.spot === T.BRAND.spot && T.THEMES.cream.pattern === "dots", "cream is the channel's look so far (its tokens are today's constants)");
  for (const name of T.THEME_NAMES) {
    const th = T.THEMES[name];
    for (const [what, c] of [["wall", th.wall], ["spot", th.spot], ["floor", th.floor]] as const) {
      yes(contrast(T.BLACK, c) >= 4.5, `the theme ${name}: the black labels read on its ${what} (${contrast(T.BLACK, c).toFixed(1)}:1, 4.5 asked)`);
    }
    yes(["dots", "grid", "stripes"].includes(th.pattern), `the theme ${name} has a listed pattern`);
  }
  const themed = (theme: unknown) => validateStory({ ...JSON.parse(readFileSync(path.join(ROOT, "templates", "video", "story.json"), "utf8")), theme, bible: undefined });
  yes(themed(undefined).ok && themed("sky").ok && themed("mint").ok, "a story with a listed theme (or none) is valid");
  yes(!themed("night").ok, "a theme that is not listed is refused");
}

// --- the stage shapes (PLAN-VARIETY stage 3): five shapes, three placements; each draws, each fits the frame at the kit's scale, the placements move a
// shape by exactly their offset, and the schema accepts only the listed shapes (a missing one is the slab, the default)
{
  const S = await import("../src/stageShapes.ts");
  for (const shape of S.STAGE_SHAPES) {
    const g = S.stageGeometry(shape, 100, "center");
    yes(g.polys.length > 0 && g.box.every((v) => Number.isFinite(v)), `the stage ${shape} draws its faces`);
    const [x0, , x1] = g.box;
    yes(x0 >= 0 && x1 <= 1080, `the stage ${shape} fits the width of the frame at the kit's scale (${Math.round(x0)} to ${Math.round(x1)})`);
    yes(S.stageNote(shape).length > 10, `the stage ${shape} says when to use it`);
  }
  const c = S.stageGeometry("slab", 100, "center").box, l = S.stageGeometry("slab", 100, "left").box, r = S.stageGeometry("slab", 100, "right").box;
  yes(Math.abs(c[0] - l[0] - 230) < 0.01 && Math.abs(r[0] - c[0] - 230) < 0.01, "the left and right placements move the stage by 230 px");
  const withStage = (stage: unknown) => validateStory({ ...JSON.parse(readFileSync(path.join(ROOT, "templates", "video", "story.json"), "utf8")), stage, bible: undefined });
  yes(withStage(undefined).ok && withStage("strip").ok && withStage("island").ok, "a story with a listed stage (or none) is valid");
  yes(!withStage("cube").ok, "a stage that is not listed is refused");
}

// --- the stage shapes, round two (PLAN-VARIETY stage 3, fix): a flat shape lies in the plane x-y, so it is wider than it is tall on the kit's
// projection; an island's shadow is centred on its footprint centre (the floor point under the board)
{
  const S = await import("../src/stageShapes.ts");
  for (const shape of ["round", "strip", "island"] as const) {
    const [x0, y0, x1, y1] = S.stageGeometry(shape, 100, "center").box;
    yes(x1 - x0 > (y1 - y0) * 1.2, `the flat stage ${shape} is wider than it is tall (${Math.round(x1 - x0)} by ${Math.round(y1 - y0)} px)`);
  }
  const island = S.stageGeometry("island", 100, "center");
  const sh = island.shadow!;
  const sx = sh.map((p) => p[0]), sy = sh.map((p) => p[1]);
  const cx = (Math.min(...sx) + Math.max(...sx)) / 2, cy = (Math.min(...sy) + Math.max(...sy)) / 2;
  yes(Math.abs(cx - island.center[0]) < 1 && Math.abs(cy - island.center[1]) < 1, `the island's shadow is centred on its footprint (${cx.toFixed(1)}, ${cy.toFixed(1)} against ${island.center[0].toFixed(1)}, ${island.center[1].toFixed(1)})`);
  const round = S.stageGeometry("round", 100, "center");
  const ringXs = round.polys.flatMap((p) => p.pts).map((p) => p[0]);
  yes(Math.abs((Math.min(...ringXs) + Math.max(...ringXs)) / 2 - round.center[0]) < 1, "the round plate is centred on its footprint centre");
  yes(round.top < 0.2 && island.top > 0.5, "a flat plate is thin, a floating island stands high");
}

// --- the stage-aware hero (PLAN-VARIETY stage 3, round two): the stage with the hero on it fills 60 to 70 % of the frame's width at the scale
// heroScale gives, for every shape (slab included), and that hero stays inside the frame
{
  const S = await import("../src/stageShapes.ts");
  for (const shape of S.STAGE_SHAPES) {
    const u = S.heroScale(shape);
    const share = S.heroWidth(shape, u) / 1080;
    yes(share >= 0.6 && share <= 0.7, `the hero on the ${shape} stage fills ${(share * 100).toFixed(1)} % of the width (60 to 70 asked)`);
    const g = S.stageGeometry(shape, u, "center");
    yes(g.box[0] >= 0 && g.box[2] <= 1080, `the ${shape} stage at the hero scale fits the frame's width`);
  }
}

console.log(`style: ${n} checks ok`);
