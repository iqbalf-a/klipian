// Beli nasi goreng satu, dibikinin dua stays possible all the way: wrists, reach, head speed, the seller's arms, nothing changes while it is in the picture, no jump at the loop; the story says what is heard; the checker has no FAIL.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import * as T from "three";
import { validateStory } from "../src/schema.ts";

const SLUG = "beli-nasi-goreng-satu-dibikini", at = (p: string) => new URL(p, import.meta.url);
const pen: object = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => pen }) } });
const { AT, GANTI, KURSI, PANJANG, SAID, createGerobak, drive } = await import("../videos/beli-nasi-goreng-satu-dibikini/cast.ts");

const v = validateStory(JSON.parse(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8")));
assert(v.ok, JSON.stringify(v)); assert.equal(v.story.duration, PANJANG);
assert.equal(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8"), readFileSync(at(`../stories/${SLUG}.json`), "utf8"), "the two copies of the story differ");
const words = (l: string) => l.toLowerCase().replace(/[^\p{L} ]+/gu, " ").replace(/\s+/g, " ").trim();
let from = 0; for (const b of v.story.beats) { const here = SAID.filter((x) => x.at >= from && x.at < from + b.dur), lines = b.narration ? b.narration.split("\n") : []; assert.equal(here.map((x) => words(x.say)).join(" "), words(lines.map((l) => l.replace(/^\w+: /, "")).join(" ")), `beat ${b.id}`); assert(here.every((x) => lines.some((l) => l.toLowerCase().startsWith(x.who))), b.id); from += b.dur; }
SAID.forEach((x, i) => { assert(x.until > x.at && (!i || x.at >= SAID[i - 1].at + SAID[i - 1].cut[1] - SAID[i - 1].cut[0] - 0.08), x.say); });

const s = createGerobak(), cam = new T.PerspectiveCamera(97, 1080 / 1920, 0.03, 30), q = new T.Quaternion(), p = new T.Vector3(), top: Record<string, [number, number]> = {}, jauh: Record<string, number> = {}, see = (k: string, x: number, t: number) => { if (!(x <= (top[k]?.[0] ?? -99))) top[k] = [+x.toFixed(3), +t.toFixed(2)]; };
/** is any of these points in the picture? */
const shown = (pts: T.Vector3[]) => { cam.updateMatrixWorld(true); return pts.some((o) => { const n = o.clone().applyMatrix4(cam.matrixWorldInverse); if (n.z > -0.03) return false; n.applyMatrix4(cam.projectionMatrix); return Math.abs(n.x) < 1 && Math.abs(n.y) < 1; }); };
const stool = (o: T.Vector3) => [-0.2, 0, 0.2].flatMap((x) => [0, 0.44].flatMap((y) => [-0.2, 0.2].map((z) => o.clone().add(new T.Vector3(x, y, z))))), plates = [0.0, 0.12, 0.26, 0.4, 0.52].flatMap((x) => [-0.92, -0.68].map((z) => new T.Vector3(x, 0.95, z - 0.08))), wok = [-0.2, 0, 0.2].map((x) => new T.Vector3(-0.42 + x, 1.08, -1.02));
for (let f = 0; f <= PANJANG * 30; f++) { const t = f / 30, r = drive(s, cam, t); see("left", r.w[0].bend * 57.3, t); see("right", r.w[1].bend * 57.3, t); r.w.forEach((h, i) => { if (h.far > 0.03) { const k = `${i ? "R" : "L"}${Math.floor(t)}`; jauh[k] = Math.max(jauh[k] ?? 0, +h.far.toFixed(3)); } }); r.his.forEach((h, i) => { see(i ? "his left" : "his right", h.bend * 57.3, t); if (h.far > 0.03) { const k = `P${i}-${Math.floor(t)}`; jauh[k] = Math.max(jauh[k] ?? 0, +h.far.toFixed(3)); } }); if (Math.abs(t - AT.pay) < 0.02) see("money apart", r.bayar.distanceTo(r.his[0].at), t); if (f) { see("turn", q.angleTo(cam.quaternion) * 1719, t); see("speed", p.distanceTo(cam.position) * 30, t); } assert(r.place[1] > -0.16, `into the cart at ${t}`); q.copy(cam.quaternion); p.copy(cam.position); }
for (const [name, t, pts] of [["the plates go", GANTI.masak, plates], ["the wok fills", GANTI.masak, wok], ["the stool leaves the table", GANTI.kursi, stool(KURSI.meja)], ["the stool comes", GANTI.kursi, stool(KURSI.sebelah)], ["the second plate is eaten", GANTI.habis, plates]] as [string, number, T.Vector3[]][]) for (const d of [-0.1, 0, 0.1]) { drive(s, cam, t + d); assert(!shown(pts), `${name} in the picture`); }
drive(s, cam, 24); assert(shown([KURSI.meja.clone().setY(0.44)]), "the pulled-out stool is never seen"); drive(s, cam, 46.2); assert(shown([KURSI.sebelah.clone().setY(0.44)]), "the stool beside Raka is not in the picture"); drive(s, cam, 50); assert(shown([new T.Vector3(0.4, 0.94, -0.8)]), "the empty plate is not in the picture"); drive(s, cam, 15.6); assert(shown([new T.Vector3(0.7, 1.12, -1.01)]), "the misted glass is not in the picture");
drive(s, cam, 0); const q0 = cam.quaternion.clone(), p0 = cam.position.clone(); drive(s, cam, PANJANG); see("loop turn", q0.angleTo(cam.quaternion) * 57.3, PANJANG); see("loop move", p0.distanceTo(cam.position), PANJANG);
console.log(JSON.stringify(top));
assert(top["his left"][0] < 65 && top["his right"][0] < 65, "the seller's wrist"); assert(top["money apart"][0] < 0.04, "the money jumps to his hand"); assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert.deepEqual(jauh, {}, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert(top["loop turn"][0] < 2.5 && top["loop move"][0] < 0.02, "the loop jumps");
assert(AT.gone - (SAID.at(-2)!.at + 1.2) > 5, "silence after the regular customer");

const check = spawnSync(process.execPath, ["scripts/styleCheck.mjs", SLUG], { cwd: at(".."), encoding: "utf8" });
assert(/^summary:/m.test(check.stdout), check.stderr); assert(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(check.stdout.split("\n").filter((l) => /^FLAG|^summary/.test(l)).join("\n")); console.log(`${SLUG}: ok`);
