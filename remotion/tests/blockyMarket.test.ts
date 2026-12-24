import { LEG } from "../src/blocky/r15.ts";
import { chainAt } from "../src/blocky/marketReaction.ts";
import assert from "node:assert/strict";
import { Group, Mesh, Box3, Vector3, Ray, PerspectiveCamera } from "three";
import { person, PS } from "../src/blocky/kit.ts";
import { stop, crate } from "../src/blocky/marketMove.ts";
import { marketView, populate, errands } from "../src/blocky/marketActivity.ts";
import {
  fov,
  marketAction,
  rhythmCamera,
  lengthInFrames,
} from "../src/blocky/marketCamera.ts";
// Exercise rig geometry without drawing face textures. Textures do not need a browser drawing surface.
const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: {
    createElement: () => ({ getContext: () => context }),
  },
});
assert.equal(chainAt(1.69).buyerFace, "smile");
assert.equal(chainAt(1.7).buyerGlance, -1);
assert.equal(chainAt(2.5).buyerFace, "shock");
assert.equal(chainAt(2.5).clerkFace, "smile");
assert.equal(chainAt(2.65).clerkGlance, -1);
assert.equal(chainAt(2.68).retreat, 0);
assert.equal(chainAt(3.96).retreat, 1);
assert.ok(chainAt(4).clerkPose.rootY < -0.8);
assert.equal(chainAt(7.7).clerkFace, "smile");
// During cover both soles must stay planted even at maximum compression.
const clerkRig = person(8, "smile");
for (const side of ["L", "R"] as const) {
  let planted: Vector3 | undefined;
  for (let frame = 95; frame < lengthInFrames; frame++) {
    clerkRig.setPose(chainAt(frame / 30).clerkPose);
    const ankle = clerkRig.ankleAnchor(side);
    const heel = ankle.localToWorld(new Vector3(0, -LEG.sole, -0.445));
    const toe = ankle.localToWorld(new Vector3(0, -LEG.sole, 0.685));
    planted ??= heel;
    assert.ok(Math.abs(heel.y) < 1e-7 && Math.abs(toe.y) < 1e-7);
    assert.ok(heel.distanceTo(planted) < 1e-7);
  }
}
for (const chain of [false, true]) {
  const scene = new Group();
  const animate = populate(scene, 3, chain);
  const kid = person(2, "smile", { hoodie: { strings: "#ffffff" } });
  kid.root.scale.setScalar(PS * 0.78);
  kid.root.rotation.y = Math.PI / 2;
  const vendor = person(3, "smile", {
    accessories: [{ kind: "peci", color: "#232337" }],
  });
  vendor.root.scale.setScalar(PS);
  vendor.root.position.set(0.05, 0, -0.85);
  vendor.root.rotation.y = -0.2;
  for (const [level, count] of [
    [1, 2],
    [2, 3],
  ]) {
    const layer = new Group();
    populate(layer, level)(3);
    assert.equal(layer.children.length, count);
  }

  const snapshot = (frame: number) => {
    animate(frame / 30);
    scene.updateMatrixWorld(true);
    const matrices: number[] = [];
    scene.traverse((o) => matrices.push(...o.matrixWorld.elements));
    return matrices;
  };
  const previous = snapshot(101);
  snapshot(233);
  snapshot(0);
  assert.deepEqual(snapshot(101), previous);
  assert.equal(errands(0).vanX, errands(0.85).vanX);
  assert.equal(errands(2.45).buyerX, errands(7.8).buyerX);
  assert.ok(errands(1).oranges > 0.9 && errands(4).limes > 0.9);
  let lastX = -Infinity;
  let clearance = Infinity;
  for (let frame = 0; frame < lengthInFrames; frame++) {
    const t = frame / 30;
    animate(t);
    const x = scene.children[0].position.x;
    if (chain && (frame - 1) / 30 >= 2.45) {
      if (t <= 2.68 || (frame - 1) / 30 >= 3.96) assert.equal(x, lastX);
      else assert.ok(x < lastX, "retreat must advance on each step");
    } else assert.ok(x >= lastX);
    lastX = x;
    assert.equal(scene.children[3].position.x, errands(t).vanX);
    scene.updateMatrixWorld(true);
    const bounds = scene.children.map((o) => new Box3().setFromObject(o, true));
    const [buyer, bag, clerk, van] = bounds;
    // A hand may reach over the counter. Check low vertices separately from the head and arms.
    let counterGap = Infinity;
    const v = new Vector3();
    scene.children[2].traverse((o) => {
      if (!(o instanceof Mesh)) return;
      const n = o.geometry.attributes.position.count;
      for (let i = 0; i < n; i++) {
        o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld);
        if (v.y < 1.18) counterGap = Math.min(counterGap, -3.3 - v.z);
        if (v.y < 1.55) counterGap = Math.min(counterGap, -2.79 - v.z);
      }
    });
    const gap = Math.min(
      -0.75 - buyer.max.x,
      -0.75 - bag.max.x,
      bag.min.y,
      counterGap,
      clerk.min.z - van.max.z,
      buyer.min.z - van.max.z,
      bag.min.z - van.max.z,
      5.55 - van.max.x,
      van.min.z + 7.95,
    );
    clearance = Math.min(gap, clearance);
    assert.ok(gap > 0, "clearance " + frame + " " + gap);
    const { kidX, sign, kidPose, vendorPose } = marketAction(t);
    kid.root.position.set(kidX, 0, 1.15);
    kid.setPose(kidPose);
    vendor.setPose(vendorPose);
    vendor.root.updateMatrixWorld(true);
    kid.root.updateMatrixWorld(true);
    const child = new Box3().setFromObject(kid.root, true);
    const seller = new Box3().setFromObject(vendor.root, true);
    for (const b of bounds) {
      assert.ok(
        !b.intersectsBox(child) && !b.intersectsBox(seller),
        "actor overlap at " + frame,
      );
    }
    const view = marketView(t, "story");
    assert.deepEqual(view, rhythmCamera(t));
    const eye = new Vector3(...view.eye);
    // A background face can touch the child's silhouette without blocking the ray.
    if (frame === 30) {
      const lens = new PerspectiveCamera(fov, 9 / 16, 0.1, 80);
      lens.position.copy(eye);
      lens.lookAt(...view.target);
      lens.updateMatrixWorld(true);
      // Project vertices, since the empty corners of a world box overstate its width.
      function silhouette(root: Group) {
        const screen = new Box3();
        root.traverse((o) => {
          if (!(o instanceof Mesh)) return;
          for (let i = 0; i < o.geometry.attributes.position.count; i++) {
            o.getVertexPosition(i, v).applyMatrix4(o.matrixWorld);
            screen.expandByPoint(v.project(lens));
          }
        });
        return screen;
      }
      const gapX =
        silhouette(scene.children[0] as Group).min.x -
        silhouette(kid.root).max.x;
      assert.ok(gapX > 0, "buyer overlaps the child's first look");
    }
    const board = new Vector3(
      -1.52 + 0.83 * (0.67 * Math.cos(sign) + 0.39 * Math.sin(sign)),
      5.43 + 0.83 * (0.67 * Math.sin(sign) - 0.39 * Math.cos(sign)),
      1.5,
    );
    for (const target of [
      board,
      new Vector3(
        (stop / 2) * kid.root.scale.x + crate.offset,
        crate.height / 2,
        1.15,
      ),
      child.getCenter(new Vector3()),
      kid["head"].getWorldPosition(new Vector3()),
    ]) {
      const ray = new Ray(eye, target.clone().sub(eye).normalize());
      for (const b of bounds) {
        const hit = ray.intersectBox(b, new Vector3());
        assert.ok(
          !hit || eye.distanceTo(hit) > eye.distanceTo(target),
          "blocked at " + frame,
        );
      }
    }
  }
  console.log(
    chain ? "BlockyReaction:" : "BlockyMarket:",
    lengthInFrames,
    "frames, minimum gap",
    clearance,
  );
}
Reflect.deleteProperty(globalThis, "document");
