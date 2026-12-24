import { LEG } from "../src/blocky/r15.ts";
import assert from "node:assert/strict";
import { Vector3, BackSide, Mesh, PerspectiveCamera } from "three";
import { person, PS } from "../src/blocky/kit.ts";
import { applyContact, radius } from "../src/blocky/marketContact.ts";
import {
  journey,
  frames,
  crossing,
  pause,
  resume,
  exit,
} from "../src/blocky/journey.ts";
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

const p = new Vector3(),
  lens = new PerspectiveCamera(46, 9 / 16, 0.1, 80);
let previous: Vector3 | undefined;
let lastX = -Infinity;
const lastFoot = new Map<string, Vector3>();
let slide = 0;
for (let f = 0; f < frames; f++) {
  const a = journey(f, "match");
  assert.ok(a.kidX >= lastX - 1e-7, "direction " + f);
  lastX = a.kidX;
  for (const cut of ["direct", "post"] as const) {
    const b = journey(f, cut);
    assert.deepEqual(a.kidPose, b.kidPose);
    assert.equal(a.kidX, b.kidX);
  }
  if (f >= exit) {
    lens.position.set(...a.eye);
    lens.lookAt(...a.target);
    lens.updateMatrixWorld();
    const screen = new Vector3(a.kidX, 1.45, 1.15).project(lens);
    assert.ok(Math.abs(screen.x) < 0.55 && Math.abs(screen.y) < 0.55);
  }
  let centre: Vector3;
  if (f >= pause && f < resume) centre = applyContact(a.local, kid, vendor);
  else {
    kid.root.position.set(a.kidX, 0, 1.15);
    kid.setPose(a.kidPose);
    vendor.root.position.set(0.05, 0, -0.72);
    vendor.setPose(a.vendorPose);
    centre = vendor
      .handAnchor("R")
      .localToWorld(new Vector3(0, -radius / PS, 0));
  }
  if (previous)
    assert.ok(centre.distanceTo(previous) < 0.23, "orange jump " + f);
  previous = centre;
  kid.root.updateMatrixWorld(true);
  for (const side of ["L", "R"] as const) {
    const foot = kid
      .ankleAnchor(side)
      .localToWorld(new Vector3(0, -LEG.sole, 0));
    const before = lastFoot.get(side);
    if (before && Math.abs(foot.y) < 1e-5 && Math.abs(before.y) < 1e-5)
      slide = Math.max(slide, foot.distanceTo(before));
    lastFoot.set(side, foot);
  }
  if (f >= 90 && f < 280 && (f < pause || f >= resume)) {
    kid.root.traverse((o) => {
      if (!(o instanceof Mesh) || o.material.side === BackSide) return;
      for (let i = 0; i < o.geometry.attributes.position.count; i++) {
        o.getVertexPosition(i, p).applyMatrix4(o.matrixWorld);
        assert.ok(
          p.distanceTo(centre) >= radius - 1e-5,
          "orange hits child " + f,
        );
      }
    });
  }
}
assert.ok(slide < 1e-5, "planted sole moved " + slide);
const before = journey(crossing - 1, "match"),
  after = journey(crossing, "match");
assert.ok(!before.onBridge && after.onBridge);
assert.equal(journey(crossing, "post").post, 0);
assert.equal(journey(crossing, "direct").post, null);
assert.ok(
  Math.abs(after.eye[0] - before.eye[0] - (after.kidX - before.kidX)) < 1e-7,
);
assert.deepEqual(after.eye.slice(1), before.eye.slice(1));
assert.ok(journey(crossing, "direct").eye[1] > after.eye[1] + 3);
assert.deepEqual(
  journey(crossing + 35, "match").eye,
  journey(crossing + 35, "direct").eye,
);
const saved = journey(crossing + 2, "post");
journey(0, "match");
assert.deepEqual(journey(crossing + 2, "post"), saved);
Reflect.deleteProperty(globalThis, "document");
console.log(
  "BlockyJourney:",
  frames,
  "frames, three cuts, maximum planted slide",
  slide,
);
