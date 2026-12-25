// Mati lampu stays possible all the way: wrists, reach, head speed, grip, Ibu's limbs, no jump between two frames, lines that do not overlap; the story says what is heard; the checker has no FAIL.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import * as T from "three";
import { validateStory } from "../src/schema.ts";

const SLUG = "mati-lampu-tangan-ibu-dingin-b", at = (p: string) => new URL(p, import.meta.url);
const pen: object = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => pen }) } });
const { createDapur } = await import("../src/horor/ibu.ts"), { AT, PANJANG, SAID, createMati, driveMati } = await import("../videos/mati-lampu-tangan-ibu-dingin-b/cast.ts");

const v = validateStory(JSON.parse(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8")));
assert(v.ok, JSON.stringify(v)); assert.equal(v.story.duration, PANJANG);
// the words of each person, joined, are the same in the story and in the video
const words = (l: string[]) => l.join(" ").toLowerCase().replace(/[^\p{L} ]+/gu, "").replace(/\s+/g, " ").trim();
for (const who of ["raka", "ibu"]) assert.equal(words(SAID.filter((x) => x.who === who).map((x) => x.say)), words(v.story.beats.flatMap((b) => b.narration.split("\n")).filter((l) => l.toLowerCase().startsWith(`${who}: `)).map((l) => l.slice(who.length + 2))), who);

const s = createDapur("A", true), m = createMati(s), cam = new T.PerspectiveCamera(), q = new T.Quaternion(), p = new T.Vector3(), top: Record<string, [number, number]> = {}, see = (k: string, x: number, t: number) => { if (!(x <= (top[k]?.[0] ?? -99))) top[k] = [+x.toFixed(3), +t.toFixed(2)]; };
for (let f = 0; f <= PANJANG * 60; f++) { const t = f / 60, { w, her } = driveMati(s, m, cam, t); see("left", w[0].bend * 57.3, t); see("right", w[1].bend * 57.3, t); see("far", Math.max(w[0].far, w[1].far), t); see("ibu", her.far, t); if (f) { see("turn", q.angleTo(cam.quaternion) * 3438, t); see("speed", p.distanceTo(cam.position) * 60, t); } q.copy(cam.quaternion); p.copy(cam.position); }
console.log(JSON.stringify(top), "touch", m.held.touch.map((d: number) => (d * 1000).toFixed(1)).join(" "));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert(top.far[0] < 0.03 && top.ibu[0] < 0.01, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert(m.held.touch.every((d: number) => d < 0.0005 && d > -0.005), "grip");
SAID.forEach((x, i) => assert(x.until > x.at && (!i || x.at >= SAID[i - 1].until - 0.3), x.say)); assert(AT.lamp - (SAID.at(-1)!.at + 1.56) > 3, "silence after the question");

const check = spawnSync(process.execPath, ["scripts/styleCheck.mjs", SLUG], { cwd: at(".."), encoding: "utf8" });
assert(/^summary:/m.test(check.stdout), check.stderr); assert(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(`${SLUG}: ok`);
