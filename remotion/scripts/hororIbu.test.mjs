// Ibu's body stays possible: node scripts/hororIbu.test.mjs (reach of arms and legs, planted feet, speed of her head and hips).
import assert from "node:assert";
import * as T from "three";
const g = new Proxy({}, { get: (_, k) => (/Gradient/.test(String(k)) ? () => ({ addColorStop() {} }) : () => {}), set: () => true });
globalThis.document = { createElement: () => ({ getContext: () => g }) };
const { createDapur } = await import("../src/horor/ibu.ts"), { FALLS, LONG, driveIbu } = await import("../src/horor/ibuGerak.ts");
const s = createDapur("A", true), cam = new T.PerspectiveCamera(), top = { far: [0, 0], head: [0, 0], hips: [0, 0], slide: [0, 0], close: [0, 0] }, max = (k, v, t) => { if (v > top[k][0]) top[k] = [v, t]; }, q = new T.Quaternion(), w = new T.Quaternion(), h = new T.Vector3(); let old;
for (let f = 0; f <= LONG * 60; f++) { const t = f / 60, r = driveIbu(s, cam, t); s.root.updateMatrixWorld(true); max("far", r.far, t); s.body.neck.getWorldQuaternion(w); if (f) { max("head", q.angleTo(w) * 60 * 57.3, t); max("hips", h.distanceTo(s.body.hips.position) * 60, t); r.feet.forEach((a, i) => { if (!a.u && !old[i].u) max("slide", Math.hypot(a.x - old[i].x, a.z - old[i].z), t); }); max("close", 0.3 - Math.hypot(r.feet[0].x - r.feet[1].x, r.feet[0].z - r.feet[1].z), t); } q.copy(w); h.copy(s.body.hips.position); old = r.feet; }
console.log(Object.entries(top).map(([k, [v, t]]) => `${k} ${v.toFixed(3)} @${t.toFixed(2)}`).join(", "));
for (const side of [0, 1]) for (const a of FALLS[side]) for (const b of FALLS[1 - side]) assert(a[0] < 0 || b[0] < 0 || a[1] <= b[0] + 0.001 || b[1] <= a[0] + 0.001, "both feet in the air");
assert(top.far[0] < 0.03, "limb too short"); assert(top.slide[0] < 0.001, "planted foot slides"); assert(top.head[0] < 300, "head turns too fast"); assert(top.hips[0] < 1.3, "hips jump"); assert(top.close[0] < 0.22, "one foot on the other");
