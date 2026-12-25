// Mati lampu stays possible all the way: node scripts/hororMati.test.mjs (wrists, reach, head speed, grip, Ibu's limbs, no jump between two frames, lines do not overlap).
import assert from "node:assert";
import * as T from "three";
const g = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => g }) };
const { createDapur } = await import("../src/horor/ibu.ts"), { AT, PANJANG, SAID, createMati, driveMati } = await import("../src/horor/mati.ts");
const s = createDapur("A", true), m = createMati(s), cam = new T.PerspectiveCamera(), q = new T.Quaternion(), p = new T.Vector3(); const top = {}, see = (k, v, t) => { if (!(v <= (top[k]?.[0] ?? -99))) top[k] = [+v.toFixed(3), +t.toFixed(2)]; };
for (let f = 0; f <= PANJANG * 60; f++) { const t = f / 60, { w, her } = driveMati(s, m, cam, t); see("left", w[0].bend * 57.3, t); see("right", w[1].bend * 57.3, t); see("far", Math.max(w[0].far, w[1].far), t); see("ibu", her.far, t); if (f) { see("turn", q.angleTo(cam.quaternion) * 3438, t); see("speed", p.distanceTo(cam.position) * 60, t); } q.copy(cam.quaternion); p.copy(cam.position); }
console.log(JSON.stringify(top), "touch", m.held.touch.map((d) => (d * 1000).toFixed(1)).join(" "));
assert(top.left[0] < 65 && top.right[0] < 60, "wrist"); assert(top.far[0] < 0.03 && top.ibu[0] < 0.01, "reach"); assert(top.turn[0] < 320, "head too fast"); assert(top.speed[0] < 1.6, "body too fast"); assert(m.held.touch.every((d) => d < 0.0005 && d > -0.005), "grip");
SAID.forEach((x, i) => { assert(x.until > x.at && (!i || x.at >= SAID[i - 1].until - 0.3), x.say); }); assert(AT.lamp - (SAID.at(-1).at + 1.56) > 3, "silence after the question");
