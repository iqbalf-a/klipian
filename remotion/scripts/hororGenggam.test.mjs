// The cold hand really holds yours: node scripts/hororGenggam.test.mjs (every finger touches, your wrists and arms stay possible, the hand keeps its hold).
import assert from "node:assert";
import * as T from "three";
const g = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => g }) };
const { createDapur } = await import("../src/horor/ibu.ts"), { LAMA, createGenggam, driveGenggam } = await import("../src/horor/genggam.ts");
const s = createDapur("A", true), held = createGenggam(s), cam = new T.PerspectiveCamera(), q = new T.Quaternion(); let left = 0, right = 0, far = -9, turn = 0;
for (let f = 0; f <= LAMA * 60; f++) { const { w } = driveGenggam(s, held, cam, f / 60); left = Math.max(left, w[0].bend * 57.3); right = Math.max(right, w[1].bend * 57.3); far = Math.max(far, w[0].far, w[1].far); if (f) turn = Math.max(turn, q.angleTo(cam.quaternion) * 60 * 57.3); q.copy(cam.quaternion); }
console.log("touch mm", held.touch.map((d) => (d * 1000).toFixed(1)).join(" "), "stroke mm", held.rubbed.map((d) => (d * 1000).toFixed(1)).join(" "), "wrists", left.toFixed(0), right.toFixed(0), "far", far.toFixed(3), "turn", turn.toFixed(0));
assert(held.touch.every((d) => d < 0.0005 && d > -0.005), "a finger floats or sinks in"); assert(held.rubbed.every((d) => d < 0.002 && d > -0.005), "the thumb leaves the skin while it strokes"); assert(left < 65 && right < 60, "wrist bends too far"); assert(far < 0.03, "arm too short"); assert(turn < 320, "head turns too fast");
