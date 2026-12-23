import assert from "node:assert/strict";
import { reactStanding, type Reaction } from "../src/blocky/acting.ts";
import { Avatar15 } from "../src/blocky/r15.ts";

// Only the skeleton is exercised. Textures do not need a browser drawing surface.
const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: {
    createElement: () => ({ getContext: () => context }),
  },
});
const actor = new Avatar15({
  skin: "#e8b48c",
  hair: { style: "cepak", color: "#281a17" },
  outfit: {
    torso: { kind: "plain", color: "#24bb73" },
    legs: { color: "#3a3938" },
  },
});
const feet = () => {
  actor.root.updateMatrixWorld(true);
  return (["L", "R"] as const).flatMap((side) =>
    actor["knee"][side].matrixWorld.toArray(),
  );
};
actor.setPose({});
const rest = feet();
for (const gesture of ["shield", "warn"] as const) {
  const cue: Reaction = {
    notice: 1,
    from: [30, 10],
    toward: [-44, -26],
    gesture,
  };
  const at = (t: number) => reactStanding(t, cue);
  assert.equal(at(0.9).face, "smile");
  assert.equal(at(1.06).glance, -1);
  assert.equal(at(1.06).pose.headYaw, 30);
  assert.ok(at(1.22).pose.headYaw < 30);
  assert.ok(at(1.22).pose.torsoPitch === 0);
  assert.equal(at(1.4).face, "shock");
  assert.ok(at(1.4).pose["L.shoulderPitch"] === 0);
  assert.ok(at(1.4).pose["R.shoulderPitch"] > 0);
  assert.ok(
    Math.abs(at(2.7).pose.torsoPitch) < Math.abs(at(1.6).pose.torsoPitch),
  );
  const frames = Array.from({ length: 108 }, (_, f) => at(f / 30));
  for (let f = 107; f >= 0; f--) {
    const sample = at(f / 30);
    assert.deepEqual(sample, frames[f]);
    actor.setPose(sample.pose);
    // The rigid shoes inherit these transforms without any further animation.
    assert.ok(
      feet().every((v, i) => Math.abs(v - rest[i]) < 1e-10),
      gesture + " feet at " + f,
    );
  }
}
Reflect.deleteProperty(globalThis, "document");
console.log(
  "Standing reactions: timing, recovery, seeking and 216 planted poses passed",
);
