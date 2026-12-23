import assert from "node:assert/strict";
import { PerspectiveCamera, Vector3 } from "three";
import {
  marketAction,
  marketCamera,
  rhythmCamera,
  rhythmClock,
  fov,
  lengthInFrames,
} from "../src/blocky/marketCamera.ts";
import { cameraClock } from "../src/blocky/camera.ts";

const camera = new PerspectiveCamera(fov, 9 / 16, 0.1, 80);
function screen(x: number, y: number, z: number) {
  return new Vector3(x, y, z).project(camera);
}
function framed(point: Vector3, frame: number) {
  assert.ok(
    Math.abs(point.x) < 1 && Math.abs(point.y) < 1 && Math.abs(point.z) < 1,
    "out of frame at " + frame + " (" + point.toArray() + ")",
  );
}

const views = {
  continuous: (t: number) => marketCamera(t, false),
  cuts: (t: number) => marketCamera(t, true),
  rhythm: (t: number) => rhythmCamera(t),
  steady: (t: number) => rhythmCamera(t, false),
};
for (const [name, view] of Object.entries(views)) {
  const changes: number[] = [];
  let previous = view(0);
  for (let frame = 0; frame < lengthInFrames; frame++) {
    const t = frame / 30;
    const { kidX, kidPose, sign } = marketAction(t);
    const sample = view(t);
    camera.position.set(...sample.eye);
    camera.lookAt(...sample.target);
    camera.updateMatrixWorld();
    if (previous.shot !== sample.shot) changes.push(frame);
    else
      assert.ok(
        camera.position.distanceTo(new Vector3(...previous.eye)) < 0.48,
        "lens jump " + frame,
      );
    previous = sample;

    // Top-down bounds. The entire stall and back row are behind z=0.
    // Check the walking lane and projecting sign separately.
    const [x, y, z] = sample.eye;
    assert.ok(
      y > 0.25 && z > 1.55 && x < 9 && Math.hypot(x - kidX, z - 1.15) > 1.3,
    );
    assert.ok(Math.hypot(x + 1.52, z - 1.5) > 1.7);
    assert.ok(
      screen(kidX + 0.1, 1, 1.15).x > screen(kidX, 1, 1.15).x,
      "reversed travel",
    );
    if (t >= 2.8 && t < 7) {
      framed(screen(kidX, 2.65 + 0.468 * kidPose.rootY, 1.15), frame);
      framed(screen(kidX, 0, 1.15), frame);
    }
    if (t >= 4.8 && t < 7) {
      for (const dx of [-0.28, 0.28])
        framed(screen(2.3064 + dx, 0, 1.15), frame);
    }
    if (t >= 1.5 && t <= 2.1) {
      for (const dx of [-0.1, 1.44])
        for (const dy of [-0.89, 0.11]) {
          framed(
            screen(
              -1.52 + 0.83 * (dx * Math.cos(sign) - dy * Math.sin(sign)),
              5.43 + 0.83 * (dx * Math.sin(sign) + dy * Math.cos(sign)),
              1.5,
            ),
            frame,
          );
        }
    }
  }
  assert.deepEqual(changes, name === "cuts" ? [30, 72, 180, 210] : []);
}

assert.throws(
  () =>
    cameraClock([
      [0, 0],
      [0, 1],
    ]),
  RangeError,
);
assert.throws(
  () =>
    cameraClock([
      [0, 1],
      [1, 0],
    ]),
  RangeError,
);
for (const [first, last] of [
  [15, 27],
  [161, 174],
  [205, 213],
  [228, 233],
]) {
  const held = views.steady(first / 30);
  for (let i = first; i <= last; i++)
    assert.deepEqual(views.steady(i / 30), held);
}
assert.notDeepEqual(marketAction(0.5).kidPose, marketAction(0.9).kidPose);
assert.notDeepEqual(marketAction(6.83).kidPose, marketAction(7.1).kidPose);
let peak = 0;
for (let i = 0; i < lengthInFrames; i++) {
  const t = i / 30;
  assert.ok(rhythmClock(t) >= rhythmClock(t - 1 / 30));
  const a = views.rhythm(t),
    b = views.steady(t);
  assert.deepEqual(b, views.continuous(rhythmClock(t)));
  if (i <= 204 || i >= 210) assert.deepEqual(a, b);
  const dy = a.eye[1] - b.eye[1];
  assert.ok(Math.abs(dy - (a.target[1] - b.target[1])) < 1e-10);
  peak = Math.max(peak, Math.abs(dy));
}
assert.ok(peak > 0.03 && peak < 0.06);
console.log(
  "936 camera frames passed including four holds, landing impulse and recovery",
);
