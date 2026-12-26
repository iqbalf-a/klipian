// Bu, ini seragam siapa? stays possible all the way: wrists, reach, head speed, the way round the board, nothing changes while it is in the picture, no jump at the loop; the story says what is heard; the checker has no FAIL.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import * as T from "three";
import { validateStory } from "../src/schema.ts";

const SLUG = "bu-ini-seragam-siapa", at = (p: string) => new URL(p, import.meta.url);
const pen: object = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => pen }) } });
const { AT, GANTI, PAKU, PANJANG, SAID, createRuang, drive } = await import("../videos/bu-ini-seragam-siapa/cast.ts");

const v = validateStory(JSON.parse(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8")));
assert(v.ok, JSON.stringify(v)); assert.equal(v.story.duration, PANJANG);
assert.equal(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8"), readFileSync(at(`../stories/${SLUG}.json`), "utf8"), "the two copies of the story differ");
const words = (l: string) => l.toLowerCase().replace(/[^\p{L} ]+/gu, " ").replace(/\s+/g, " ").trim();
let from = 0; for (const b of v.story.beats) { const here = SAID.filter((x) => x.at >= from && x.at < from + b.dur), lines = b.narration ? b.narration.split("\n") : []; assert.equal(here.map((x) => words(x.say)).join(" "), words(lines.map((l) => l.replace(/^\w+: /, "")).join(" ")), `beat ${b.id}`); assert(here.every((x) => lines.some((l) => l.toLowerCase().startsWith(x.who))), b.id); from += b.dur; }
SAID.forEach((x, i) => { assert(x.until > x.at && (!i || x.at >= SAID[i - 1].at + SAID[i - 1].cut[1] - SAID[i - 1].cut[0] - 0.08), x.say); });

const s = createRuang(), cam = new T.PerspectiveCamera(97, 1080 / 1920, 0.03, 30), q = new T.Quaternion(), p = new T.Vector3(), top: Record<string, [number, number]> = {}, jauh: Record<string, number> = {}, see = (k: string, x: number, t: number) => { if (!(x <= (top[k]?.[0] ?? -99))) top[k] = [+x.toFixed(3), +t.toFixed(2)]; };
/** is any of these points in the picture? */
const shown = (pts: T.Vector3[]) => { cam.updateMatrixWorld(true); return pts.some((o) => { const n = o.clone().applyMatrix4(cam.matrixWorldInverse); if (n.z > -0.03) return false; n.applyMatrix4(cam.projectionMatrix); return Math.abs(n.x) < 1 && Math.abs(n.y) < 1; }); };
const nail = [0, -0.2, -0.4, -0.58].flatMap((y) => [-0.2, 0, 0.2].map((z) => PAKU.clone().add(new T.Vector3(0, y + 0.1, z)))), pile = [-0.2, 0, 0.2].flatMap((x) => [0.85, 1.05].flatMap((y) => [-0.6, -0.42, -0.25].map((z) => new T.Vector3(0.88 + x, y, z)))), shoes = [-0.08, 0, 0.08].map((z) => new T.Vector3(-1.35, 0.4, -1.99 + z));
for (let f = 0; f <= PANJANG * 30; f++) { const t = f / 30, r = drive(s, cam, t); see("left", r.w[0].bend * 57.3, t); see("right", r.w[1].bend * 57.3, t); r.w.forEach((h, i) => { if (h.far > 0.03) { const k = `${i ? "R" : "L"}${Math.floor(t)}`; jauh[k] = Math.max(jauh[k] ?? 0, +h.far.toFixed(3)); } }); see("farL", r.w[0].far, t); see("farR", r.w[1].far, t); if (f) { see("turn", q.angleTo(cam.quaternion) * 1719, t); see("speed", p.distanceTo(cam.position) * 30, t); }
  // the body goes round the end of the board, never through it
  const [x, z] = r.place; if (z < -0.32 && z > -1.0) assert(x < -0.97, `through the board at ${t}: ${x} ${z}`);
  q.copy(cam.quaternion); p.copy(cam.position); }
for (const [name, t, pts] of [["the uniform leaves the nail", GANTI.hilang, nail], ["the uniform comes into the basket", GANTI.ranjang, pile], ["the small shoes go", GANTI.hilang, shoes], ["the small shoes come back", GANTI.sepatu, shoes]] as [string, number, T.Vector3[]][]) for (const d of [-0.1, 0, 0.1]) { drive(s, cam, t + d); assert(!shown(pts), `${name} in the picture`); }
drive(s, cam, 24.9); assert(shown(shoes), "the small shoes are never seen"); drive(s, cam, 34.4); assert(shown([PAKU]), "the empty hanger is not in the picture"); drive(s, cam, 36.6); assert(shown(shoes), "the gap in the rack is not in the picture"); drive(s, cam, 53.9); assert(shown([new T.Vector3(0.88, 0.95, -0.45)]), "the basket is not in the picture");
drive(s, cam, 0); const q0 = cam.quaternion.clone(), p0 = cam.position.clone(), s0 = s.seragam.position.clone(); drive(s, cam, PANJANG); see("loop turn", q0.angleTo(cam.quaternion) * 57.3, PANJANG); see("loop move", p0.distanceTo(cam.position), PANJANG); see("loop shirt", s0.distanceTo(s.seragam.position), PANJANG);
console.log(JSON.stringify(top));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert.deepEqual(jauh, {}, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert(top["loop turn"][0] < 2.5 && top["loop move"][0] < 0.02 && top["loop shirt"][0] < 0.02, "the loop jumps");
const last = SAID.at(-1)!; assert(last.at - (SAID.at(-2)!.at + 1.22) > 2.5, "silence while Ibu tidies nobody"); assert(AT.wet[0] - (last.at + 1.12) > 1, "silence before the uniform is back");

const check = spawnSync(process.execPath, ["scripts/styleCheck.mjs", SLUG], { cwd: at(".."), encoding: "utf8" });
assert(/^summary:/m.test(check.stdout), check.stderr); assert(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(check.stdout.split("\n").filter((l) => /^FLAG|^summary/.test(l)).join("\n")); console.log(`${SLUG}: ok`);
