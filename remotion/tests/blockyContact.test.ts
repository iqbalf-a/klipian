import assert from "node:assert/strict";
import { Vector3, BackSide, Mesh, Group, Box3 } from "three";
import { person, PS } from "../src/blocky/kit.ts";
import { populate } from "../src/blocky/marketActivity.ts";
import {
  applyContact,
  radius,
  contactAt,
  contactFrames,
  release,
  caught,
  offer,
  returned,
} from "../src/blocky/marketContact.ts";
const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: {
    createElement: () => ({ getContext: () => context }),
  },
});
const kid = person(2, "smile", { hoodie: { strings: "#fff" } });
const vendor = person(3, "smile", {
  accessories: [{ kind: "peci", color: "#232337" }],
});
kid.root.rotation.y = Math.PI / 2;
kid.root.scale.setScalar(PS * 0.78);
vendor.root.scale.setScalar(PS);
const crowd = new Group();
const animate = populate(crowd, 3, true);
const p = new Vector3();
const feet = (actor: typeof kid) =>
  ["L", "R"].map((side) =>
    actor.ankleAnchor(side as "L" | "R").matrixWorld.toArray(),
  );
function sample(f: number) {
  const centre = applyContact(f, kid, vendor);
  for (const a of [kid, vendor]) a.root.updateMatrixWorld(true);
  return {
    centre,
    k: kid.handAnchor("L").getWorldPosition(new Vector3()),
    v: vendor.handAnchor("R").getWorldPosition(new Vector3()),
    feet: [feet(kid), feet(vendor)],
  };
}
const initial = sample(0);
const shared = sample(81);
sample(119);
sample(12);
assert.deepEqual(sample(81), shared);
assert.deepEqual(sample(0), initial);
let prev = initial,
  maxAngle = 0,
  min = Infinity;
for (let f = 0; f < contactFrames; f++) {
  const a = sample(f);
  assert.deepEqual(a.feet, initial.feet);
  const dk = a.k.distanceTo(a.centre),
    dv = a.v.distanceTo(a.centre);
  if (f >= caught && f <= returned)
    assert.ok(Math.abs(dk - radius) < 1e-6, "kid " + f + " " + dk);
  if (f <= release || f >= offer)
    assert.ok(Math.abs(dv - radius) < 1e-6, "vendor " + f + " " + dv);
  const pose = contactAt(f),
    prior = contactAt(Math.max(f - 1, 0));
  for (const side of ["kid", "vendor"] as const)
    for (let j = 0; j < 2; j++)
      maxAngle = Math.max(maxAngle, Math.abs(pose[side][j] - prior[side][j]));
  animate(3.8 + f / 30);
  crowd.updateMatrixWorld(true);
  const others = crowd.children.map((o) => new Box3().setFromObject(o, true));
  for (const actor of [kid, vendor]) {
    const body = new Box3().setFromObject(actor.root, true);
    assert.ok(
      others.every((b) => !b.intersectsBox(body)),
      "crowd " + f,
    );
    let gap = Infinity;
    // The back-face outline is a separate ink shell, 0.03 rig units thick.
    let inkGap = Infinity;
    actor.root.traverse((o) => {
      if (!(o instanceof Mesh)) return;
      for (let i = 0; i < o.geometry.attributes.position.count; i++) {
        o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld);
        const delta = p.distanceTo(a.centre) - radius;
        if (o.material.side === BackSide) inkGap = Math.min(inkGap, delta);
        else gap = Math.min(gap, delta);
      }
    });
    min = Math.min(min, gap);
    assert.ok(inkGap >= -0.03 * actor.root.scale.x - 1e-6, "outline " + f);
    assert.ok(gap >= -1e-6, "body " + f);
    if (
      actor === kid ? f >= caught && f <= returned : f <= release || f >= offer
    )
      assert.ok(gap < 1e-6, "surface contact " + f);
    else assert.ok(gap > 0, "free hand " + f);
  }
  assert.ok(a.k.distanceTo(a.v) > 2 * radius * 0.65);
  if (f > release && f < caught) {
    const next = contactAt(f + 1).centre;
    assert.ok(
      Math.abs(
        next.y -
          2 * a.centre.y +
          prev.centre.y +
          (2 * 0.87) / (caught - release) ** 2,
      ) < 1e-8,
    );
  }
  assert.ok(prev.centre.distanceTo(a.centre) < 0.15);
  prev = a;
}
console.log({ min, maxAngle });
assert.ok(min >= -1e-6);
assert.ok(maxAngle < 15);
Reflect.deleteProperty(globalThis, "document");
