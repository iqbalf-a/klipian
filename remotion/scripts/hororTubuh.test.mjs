// The body behind the POV camera stays possible: node scripts/hororTubuh.test.mjs (wrists, reach, planted feet, camera speed).
import assert from "node:assert";
import * as T from "three";
const g = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => g }) };
const { createLorong } = await import("../src/horor/lorong.ts"), { AT, CUT, drive, story } = await import("../src/horor/gerak.ts");
const s = createLorong("ps1"), cam = new T.PerspectiveCamera(), deg = 180 / Math.PI, top = { left: [0, 0], right: [0, 0], far: [-9, 0], turn: [0, 0] }, max = (k, v, t) => { if (v > top[k][0]) top[k] = [v, t]; }, q = new T.Quaternion(), feet = [];
for (let f = 0; f <= 1000; f++) { const t = -0.25 + f / 100; const r = drive(s, cam, story(t), 1.6); r.wrists.forEach((w, i) => { max(i ? "right" : "left", w.bend * deg, t); max("far", w.far, t); }); if (f && Math.abs(t - CUT) > 0.011) max("turn", q.angleTo(cam.quaternion) * deg * 100, t); q.copy(cam.quaternion); feet.push([t, ...r.feet]); }
let slide = 0; for (const i of [0, 1]) for (const [k, a] of AT.steps.entries()) { if (k % 2 === i || k > 3) continue; const on = feet.filter(([t]) => t > a + 0.04 && t < a + 0.75).map((r) => r[1 + i]); slide = Math.max(slide, Math.max(...on) - Math.min(...on)); }
console.log(Object.entries(top).map(([k, [v, t]]) => `${k} ${v.toFixed(3)} @${t.toFixed(2)}`).join(", "), "slide", slide.toFixed(3));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist bends too far"); assert(top.far[0] < 0.03, "arm too short"); assert(slide < 0.02, "planted foot slides"); assert(top.turn[0] < 320, "head turns too fast");
