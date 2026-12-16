import assert from "node:assert/strict";
import * as THREE from "three";
import { cleanExtrusion } from "../src/ricks3/shapegeo.ts";
import { fogFrames } from "../scripts/ricksFog.mjs";

// The Petani Kentang window. The right pane and louvre share an x
// coordinate after float32 rounding. This used to leave two collapsed caps.
const w = 0.95, h = 1.25, bar = 0.07, lh = 0.36;
const x = w / 2 + bar, y = (h + lh) / 2 + bar;
const shape = new THREE.Shape([[-x,-y],[x,-y],[x,y],[-x,y]].map(([a,b]) => new THREE.Vector2(a,b)));
function opening(l,b,r,t) {
  shape.holes.push(new THREE.Path([[l,b],[l,t],[r,t],[r,b]].map(([x,y]) => new THREE.Vector2(x,y))));
}
const cw = (w - 3 * bar) / 2;
for (let i = 0; i < 2; i++) {
  const left = -w/2 + bar + i*(cw+bar);
  opening(left, -h/2+bar-lh/2, left+cw, h/2-bar-lh/2);
}
opening(-w/2+bar, h/2-lh/2+bar, w/2-bar, (h+lh)/2-bar);
const g = cleanExtrusion(new THREE.ExtrudeGeometry(shape, {
  depth: 0.065, bevelSize: 0.006, bevelThickness: 0.006, bevelSegments: 3, curveSegments: 4,
}));
const { position, normal, uv } = g.attributes;
assert.ok(position.count > 0);
assert.equal(position.count, normal.count);
assert.equal(position.count, uv.count);
let cursor = 0;
for (const group of g.groups) {
  assert.equal(group.start, cursor);
  cursor += group.count;
}
assert.equal(cursor, position.count);
for (let i = 0; i < position.count; i += 3) {
  const [a,b,c] = [0,1,2].map(j => new THREE.Vector3().fromBufferAttribute(position,i+j));
  assert.ok(b.sub(a).cross(c.sub(a)).lengthSq() > 1e-14, "collapsed triangle " + i/3);
  assert.ok(new THREE.Vector3().fromBufferAttribute(normal,i).lengthSq() > .99);
}

// Captions and people obscure more than half the fog. Exercise all three
// 30 fps offsets that the old 10 fps sample could miss.
const bytes = 54 * 96 * 3, fog = Buffer.from([212,235,251]);
const raw = Buffer.alloc(bytes * 12);
for (const f of [2,6,10]) raw.fill(fog, f*bytes + bytes*.25, f*bytes + bytes*.75);
assert.deepEqual(fogFrames(raw).flashes, [2,6,10]);
assert.deepEqual(fogFrames(Buffer.alloc(bytes*4, fog)).flashes, []);
assert.throws(() => fogFrames(Buffer.alloc(0)));
assert.throws(() => fogFrames(raw.subarray(1)));
console.log("Ricks B110: window geometry and full-rate fog detection passed");
