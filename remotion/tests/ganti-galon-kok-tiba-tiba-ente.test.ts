// Ganti galon stays possible all the way: wrists, reach, head speed, bottles that do not cross, nothing changes while it is in the picture, no jump at the loop; the story says what is heard; the checker has no FAIL.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import * as T from "three";
import { validateStory } from "../src/schema.ts";

const SLUG = "ganti-galon-kok-tiba-tiba-ente", at = (p: string) => new URL(p, import.meta.url);
const pen: object = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => pen }) } });
const { AT, GANTI, LETAK, PANJANG, SAID, createDapur, drive, isi } = await import("../videos/ganti-galon-kok-tiba-tiba-ente/cast.ts");

const v = validateStory(JSON.parse(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8")));
assert(v.ok, JSON.stringify(v)); assert.equal(v.story.duration, PANJANG);
assert.equal(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8"), readFileSync(at(`../stories/${SLUG}.json`), "utf8"), "the two copies of the story differ");
const words = (l: string) => l.toLowerCase().replace(/[^\p{L} ]+/gu, " ").replace(/\s+/g, " ").trim();
let from = 0; for (const b of v.story.beats) { const here = SAID.filter((x) => x.at >= from && x.at < from + b.dur), lines = b.narration ? b.narration.split("\n") : []; assert.equal(here.map((x) => words(x.say)).join(" "), words(lines.map((l) => l.replace(/^\w+: /, "")).join(" ")), `beat ${b.id}`); assert(here.every((x) => lines.some((l) => l.toLowerCase().startsWith(x.who))), b.id); from += b.dur; }
SAID.forEach((x, i) => { assert(x.until > x.at && (!i || x.at >= SAID[i - 1].at + SAID[i - 1].cut[1] - SAID[i - 1].cut[0] - 0.08), x.say); });

const s = createDapur(), cam = new T.PerspectiveCamera(97, 1080 / 1920, 0.03, 30), q = new T.Quaternion(), p = new T.Vector3(), top: Record<string, [number, number]> = {}, jauh: Record<string, number> = {}, see = (k: string, x: number, t: number) => { if (!(x <= (top[k]?.[0] ?? -99))) top[k] = [+x.toFixed(3), +t.toFixed(2)]; };
/** is any of these points in the picture? */
const shown = (pts: T.Vector3[]) => { cam.updateMatrixWorld(true); return pts.some((o) => { const n = o.clone().applyMatrix4(cam.matrixWorldInverse); if (n.z > -0.03) return false; n.applyMatrix4(cam.projectionMatrix); return Math.abs(n.x) < 1 && Math.abs(n.y) < 1; }); };
const around = (c: T.Vector3) => [-0.13, 0.13].flatMap((x) => [-0.2, 0, 0.27].flatMap((y) => [-0.13, 0.13].map((z) => c.clone().add(new T.Vector3(x, y, z)))));
for (let f = 0; f <= PANJANG * 30; f++) { const t = f / 30, r = drive(s, cam, t); see("left", r.w[0].bend * 57.3, t); see("right", r.w[1].bend * 57.3, t); r.w.forEach((h, i) => { if (h.far > 0.03) { const k = `${i ? "R" : "L"}${Math.floor(t)}`; jauh[k] = Math.max(jauh[k] ?? 0, +h.far.toFixed(3)); } }); if (f) { see("turn", q.angleTo(cam.quaternion) * 1719, t); see("speed", p.distanceTo(cam.position) * 30, t); }
  // a carried bottle never goes through the body, the wall, the floor or another bottle
  for (const [k, b] of Object.entries(r.B)) { const d = Math.hypot(b.c.x - r.neck.x, b.c.z - r.neck.z); see(`near ${k}`, -Math.max(d, 0.0), t); assert(b.c.z > -1.16 && b.c.y > 0.2, `${k} at ${t}`); for (const o of [...s.kosong, s.penuh]) assert(b.c.y > 0.7 || Math.hypot(b.c.x - o.g.position.x, b.c.z - o.g.position.z) > 0.268, `${k} through a bottle at ${t}`); }
  assert(cam.position.z > -1.24 && cam.position.x < 1.4, `the camera is in a wall at ${t}`); q.copy(cam.quaternion); p.copy(cam.position); }
const C = new T.Vector3(0, 1.195, -0.97), ruang: [string, number, T.Vector3[]][] = [["the empty bottle goes", GANTI.hilang, around(LETAK.lepas)], ["the cap on the floor goes", GANTI.hilang, [new T.Vector3(1.3, 0.02, 0.06)]], ["the cap is not there yet", 0, [new T.Vector3(1.3, 0.02, 0.06)]], ["the prints come", GANTI.cap[0], around(C)], ["the prints are there", GANTI.cap[1], around(C)], ["the full bottle is back", 0, around(LETAK.penuh)], ["the full bottle is back", PANJANG, around(LETAK.penuh)], ["the place of the empty one", 0, around(LETAK.lepas)], ["the place of the empty one", PANJANG, around(LETAK.lepas)]];
for (const [name, t, pts] of ruang) for (const d of [-0.1, 0, 0.1]) { drive(s, cam, t + d); assert(!shown(pts), `${name} in the picture at ${t}`); }
drive(s, cam, 10.5); assert(shown([new T.Vector3(-1.55, 1.3, -0.4)]), "Adik is not in the picture when Raka asks"); drive(s, cam, 42); assert(shown([new T.Vector3(-1.55, 1.3, -0.4)]), "Adik is not in the picture after the turn"); drive(s, cam, 47); assert(shown([new T.Vector3(0.1, 1.2, -1.04)]), "the prints are not in the picture");
assert(isi(AT.drain[0]) === 1 && isi(AT.drain[1] + 0.2) < 0.004, "the bottle does not run dry");
drive(s, cam, 0); const q0 = cam.quaternion.clone(), p0 = cam.position.clone(), h0 = s.r.hand.position.clone(), b0 = s.pasang.g.position.clone(), r0 = s.pasang.g.quaternion.clone(); drive(s, cam, PANJANG); see("loop turn", q0.angleTo(cam.quaternion) * 57.3, PANJANG); see("loop move", p0.distanceTo(cam.position), PANJANG); see("loop hand", h0.distanceTo(s.r.hand.position), PANJANG); see("loop bottle", b0.distanceTo(s.angkat.g.position) + r0.angleTo(s.angkat.g.quaternion), PANJANG);
console.log(JSON.stringify(top), JSON.stringify(jauh));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert.deepEqual(jauh, {}, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert(top["loop turn"][0] < 2.5 && top["loop move"][0] < 0.02 && top["loop hand"][0] < 0.02 && top["loop bottle"][0] < 0.01, "the loop jumps");
const last = SAID.at(-1)!; assert(AT.drain[0] - last.until > 3, "silence after the turn"); 

const check = spawnSync(process.execPath, ["scripts/styleCheck.mjs", SLUG], { cwd: at(".."), encoding: "utf8" });
assert(/^summary:/m.test(check.stdout), check.stderr); assert(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(check.stdout.split("\n").filter((l) => /^FLAG|^summary/.test(l)).join("\n")); console.log(`${SLUG}: ok`);
