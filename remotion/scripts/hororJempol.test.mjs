// The thumb is a thumb: node scripts/hororJempol.test.mjs (shorter than the index, thicker, no further than its knuckle, and it closes on the index).
import assert from "node:assert";
import * as T from "three";
const { openHand } = await import("../src/horor/lorong.ts"), { PINCH: P } = await import("../src/horor/badan.ts");
const h = openHand(0.95, 1, 0.3, "pendek"), [index] = h.tips, thumb = h.tips[4], long = (f, a) => f.pts.slice(a, 3).reduce((s, p, i) => s + p.distanceTo(f.pts[a + i + 1]), 0);
const out = long(thumb, 1) / long(index, 0); assert(out > 0.55 && out < 0.75, `the thumb that sticks out is ${out.toFixed(2)} of the index`);
assert(thumb.pts[3].z > index.pts[0].z - 0.005, "the open thumb reaches past the knuckle of the index"); assert(h.skin(...thumb.pts[1].toArray()) < -0.011, "the thumb is thin at its knuckle");
const tip = (f, c) => { const q = new T.Quaternion(), p = f.pts[0].clone(), ax = f.axis ?? new T.Vector3(-Math.cos(f.yaw), 0, -Math.sin(f.yaw)); for (let k = 0; k < 3; k++) { q.multiply(new T.Quaternion().setFromAxisAngle(ax, (k === 1 ? 1 : 0.7) * c * (f.gain?.[k] ?? 1))); p.add(f.pts[k + 1].clone().sub(f.pts[k]).applyQuaternion(q)); } return p; };
const a = tip(index, P.index), b = tip(thumb, P.thumb); assert(Math.abs(a.distanceTo(b) - 0.016) < 0.002, "thumb and index do not meet"); assert(a.clone().lerp(b, 0.5).distanceTo(new T.Vector3(...P.at)) < 0.002, "pinch.at is not between the tips");
console.log("thumb / index", out.toFixed(2), "pinch gap mm", (a.distanceTo(b) * 1000).toFixed(1));
