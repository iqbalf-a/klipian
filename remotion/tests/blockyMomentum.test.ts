import assert from "node:assert/strict";
import { Vector3 } from "three";
import { Avatar15, LEG } from "../src/blocky/r15.ts";
import { marketMove, stop, leap, crate } from "../src/blocky/marketMove.ts";
import { stride } from "../src/blocky/momentum.ts";

const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: {
    createElement: () => ({ getContext: () => context }),
  },
});
const rig = new Avatar15({
  skin: "#e8b48c",
  hair: { style: "cepak", color: "#281a17" },
  outfit: {
    torso: { kind: "plain", color: "#24bb73" },
    legs: { color: "#3a3938" },
  },
});
Reflect.deleteProperty(globalThis, "document");

const eps = 1e-7;
const near = (x: number, y: number) =>
  assert.ok(Math.abs(x - y) < eps, x + " != " + y);

// Poses authored before the ankle channel must keep the old shoe transform,
// including after seeking from a pose with active ankle compensation.
rig.setPose(marketMove(4.54).pose);
rig.setPose({ "L.hipPitch": 35, "R.knee": 68, torsoPitch: 14 });
for (const side of ["L", "R"] as const) {
  const ankle = rig.ankleAnchor(side);
  const sole = ankle.children[1];
  const original = ankle.parent!.localToWorld(new Vector3(0, -1.18, 0.12));
  near(sole.getWorldPosition(new Vector3()).distanceTo(original), 0);
  near(ankle.rotation.x, 0);
}

function sample(t: number) {
  const { x, pose } = marketMove(t);
  rig.root.position.z = x;
  rig.setPose(pose);
  rig.root.updateMatrixWorld(true);
  const feet = (["L", "R"] as const).map((s) => {
    const ankle = rig.ankleAnchor(s);
    const heel = ankle.localToWorld(new Vector3(0, -LEG.sole, -0.445));
    const toe = ankle.localToWorld(new Vector3(0, -LEG.sole, 0.685));
    near(heel.y, toe.y);
    assert.ok(heel.y >= -eps, "floor at " + t);
    const obstacle = stop + leap / 2 + crate.offset / 0.468;
    if (
      toe.z > obstacle - crate.width / 2 / 0.468 &&
      heel.z < obstacle + crate.width / 2 / 0.468
    )
      assert.ok(heel.y > crate.height / 0.468, "crate at " + t);
    return heel;
  });
  return { x, pose, feet };
}
let previous = sample(0),
  holds = 0,
  flight = 0;
for (let frame = 1; frame <= 1620; frame++) {
  const t = frame / 300;
  const current = sample(t);
  assert.ok(current.x >= previous.x - eps);
  current.feet.forEach((p, i) => {
    const last = previous.feet[i];
    if (p.y < eps && last.y < eps) {
      near(p.z, last.z);
      holds++;
    }
  });
  if (t < 3 && current.feet.every((p) => p.y > eps)) flight++;
  previous = current;
}
assert.ok(holds > 900 && flight > 0);
near(marketMove(3).x, stop);
near(marketMove(4.4).x, stop + leap);
assert.ok(marketMove(2.7).pose.torsoPitch < 0);
assert.ok(marketMove(3.04).pose.torsoPitch > 0);
assert.ok(marketMove(4.54).pose.rootY < marketMove(4.4).pose.rootY);
near(marketMove(5).pose.torsoPitch, 0);
const frames = Array.from({ length: 162 }, (_, i) => sample(i / 30));
for (let i = 161; i >= 0; i--) assert.deepEqual(sample(i / 30), frames[i]);
assert.throws(() => stride(1, 1, 1, 0, {}), RangeError);
console.log(
  "Momentum: 1620 intervals,",
  holds,
  "grounded intervals,",
  flight,
  "running flight intervals, 162 reverse seeks passed",
);
