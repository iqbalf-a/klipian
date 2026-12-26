// Adik minta ditemenin stays possible all the way: wrists, reach, head speed, planted feet, the finger on the switch, no jump at the loop; the story says what is heard; the voice at the door is one take; the checker has no FAIL.
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import * as T from "three";
import { validateStory } from "../src/schema.ts";

const SLUG = "adik-minta-ditemenin-nanyanya", at = (p: string) => new URL(p, import.meta.url);
const pen: object = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
Object.assign(globalThis, { document: { createElement: () => ({ getContext: () => pen }) } });
const { AT, PANJANG, SAID, createRumah, drive, terang, senter } = await import("../videos/adik-minta-ditemenin-nanyanya/cast.ts");

const v = validateStory(JSON.parse(readFileSync(at(`../videos/${SLUG}/story.json`), "utf8")));
assert(v.ok, JSON.stringify(v)); assert.equal(v.story.duration, PANJANG);
// the words, in the order of the story, are the words that are heard; the door speaks with Adik's voice
const words = (l: string) => l.toLowerCase().replace(/[^\p{L} ]+/gu, " ").replace(/\s+/g, " ").trim(), who = (w: string) => (w === "pintu" ? "adik" : w);
assert.equal(SAID.map((x) => words(x.say)).join(" "), words(v.story.beats.flatMap((b) => b.narration.split("\n")).map((l) => l.replace(/^\w+: /, "")).join(" ")));
let from = 0; for (const b of v.story.beats) { const here = SAID.filter((x) => x.at >= from && x.at < from + b.dur), lines = b.narration ? b.narration.split("\n") : []; assert.equal(here.map((x) => words(x.say)).join(" "), words(lines.map((l) => l.replace(/^\w+: /, "")).join(" ")), `beat ${b.id}`); assert(here.every((x) => lines.some((l) => l.toLowerCase().startsWith(who(x.who)))), b.id); from += b.dur; }
assert.equal(new Set(SAID.filter((x) => x.who === "pintu").map((x) => `${x.say}${x.cut}`)).size, 2, "the door has one take only");
SAID.forEach((x, i) => { assert(x.until > x.at && (!i || x.at >= SAID[i - 1].at + SAID[i - 1].cut[1] - SAID[i - 1].cut[0] - 0.08), x.say); });

const s = createRumah(), cam = new T.PerspectiveCamera(), q = new T.Quaternion(), p = new T.Vector3(), top: Record<string, [number, number]> = {}, see = (k: string, x: number, t: number) => { if (!(x <= (top[k]?.[0] ?? -99))) top[k] = [+x.toFixed(3), +t.toFixed(2)]; };
let feet: { z: number; u: number }[] | null = null;
for (let f = 0; f <= PANJANG * 60; f++) { const t = f / 60, r = drive(s, cam, t); see("left", r.w[0].bend * 57.3, t); see("right", r.w[1].bend * 57.3, t); see("far", Math.max(r.w[0].far, r.w[1].far), t); if (r.touch < 9) see("touch", r.touch, t); if (f) { see("turn", q.angleTo(cam.quaternion) * 3438, t); see("speed", p.distanceTo(cam.position) * 60, t); r.feet.forEach((g, i) => { if (!g.u && !feet![i].u) see("slip", Math.abs(g.z - feet![i].z), t); }); } feet = r.feet; q.copy(cam.quaternion); p.copy(cam.position); }
drive(s, cam, 0); const q0 = cam.quaternion.clone(), p0 = cam.position.clone(); drive(s, cam, PANJANG); see("loop turn", q0.angleTo(cam.quaternion) * 57.3, PANJANG); see("loop move", p0.distanceTo(cam.position), PANJANG);
console.log(JSON.stringify(top));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert(top.far[0] < 0.03, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert((top.slip?.[0] ?? 0) < 0.02, "a planted foot slides"); assert(top.touch && top.touch[0] < 0.006, "the finger misses the switch"); assert(top["loop turn"][0] < 2.5 && top["loop move"][0] < 0.02, "the loop jumps");
// light: the lamp and the torch go out once each, and nothing is said while a part of it is seen
let drops = 0; for (let f = 1; f <= PANJANG * 30; f++) for (const l of [terang, senter]) if (l(f / 30) < l((f - 1) / 30) - 0.3) drops++; assert.equal(drops, 2);
assert(AT.one - (SAID.at(-1)!.at + 1.15) > 1, "silence before the shadows"); assert(AT.see - (SAID.find((x) => x.say.startsWith("Ngomong"))!.at + 1.77) > 0.7, "silence after Adik's line");

const check = spawnSync(process.execPath, ["scripts/styleCheck.mjs", SLUG], { cwd: at(".."), encoding: "utf8" });
assert(/^summary:/m.test(check.stdout), check.stderr); assert(!/^FAIL/m.test(check.stdout), check.stdout.split("\n").filter((l) => /^FAIL/.test(l)).join("\n"));
console.log(check.stdout.split("\n").filter((l) => /^FLAG|^summary/.test(l)).join("\n")); console.log(`${SLUG}: ok`);
