import assert from "node:assert/strict";
import { Vector3 } from "three";
import { Avatar15, LEG } from "../src/blocky/r15.ts";
import { parkingAt } from "../videos/di-kota-ini-dilarang-dadah-ke/parking.ts";
import { readFileSync } from "node:fs";
import { validateStory } from "../src/schema.ts";
import { makePlan } from "../videos/di-kota-ini-dilarang-dadah-ke/plan.ts";
import {
  W,
  cameraAt,
  shots,
  start,
  end,
} from "../videos/di-kota-ini-dilarang-dadah-ke/cast.ts";
import words from "../videos/di-kota-ini-dilarang-dadah-ke/words.json" with { type: "json" };
const raw = JSON.parse(
  readFileSync(
    new URL(
      "../videos/di-kota-ini-dilarang-dadah-ke/story.json",
      import.meta.url,
    ),
    "utf8",
  ),
);
const result = validateStory(raw);
assert.ok(result.ok);
const story = result.story,
  plan = makePlan(story);
assert.deepEqual(
  raw,
  JSON.parse(
    readFileSync(
      new URL("../stories/di-kota-ini-dilarang-dadah-ke.json", import.meta.url),
      "utf8",
    ),
  ),
);
assert.equal(story.look, "blocky");
assert.equal(plan.loopWeight(plan.total), 1);
assert.ok(Math.abs(plan.m.outro - end) < 0.001);
assert.equal(words.length, 344);
let count = 0,
  elapsed = 0;
for (const b of story.beats) {
  const line = b.narration.split(/\s+/).filter(Boolean);
  assert.equal(
    words
      .slice(count, count + line.length)
      .map((w) => w.w)
      .join(" "),
    b.narration,
  );
  assert.ok(Math.abs((W[count] ?? end) - elapsed) < 0.001);
  elapsed += b.dur;
  count += line.length;
}
assert.equal(count, words.length);
words.forEach(({ a, b }, i) => assert.ok(a < b && (!i || a >= words[i - 1].b)));
for (let i = 0; i < shots.length; i++) {
  assert.ok(start(i + 1) > start(i));
  assert.equal(cameraAt(start(i)).i, i);
}
for (let f = 0; f < end * 30; f++) {
  const { eye, aim, d, fov } = cameraAt(f / 30);
  assert.ok(eye.every(Number.isFinite) && aim.every(Number.isFinite));
  assert.ok(
    Math.abs(Math.hypot(...eye.map((x, i) => x - aim[i])) - d) < 1e-5 &&
      d > 1 &&
      fov >= 31 &&
      fov <= 50,
  );
}
assert.equal(cameraAt(W[121]).set, "cab");
assert.equal(cameraAt(W[281]).set, "race");
assert.equal(cameraAt(W[319]).set, "final");
assert.equal(cameraAt(W[343]).set, "salute");
console.log(
  "OK",
  words.length,
  "words,",
  shots.length,
  "shots,",
  Math.ceil(end * 30),
  "camera frames",
);

// Check both ends of each shoe in world space, including the deepest dip.
const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: { createElement: () => ({ getContext: () => context }) },
});
const guard = new Avatar15({
  skin: "#b77a53",
  hair: { style: "cepak", color: "#281a17" },
  outfit: {
    torso: { kind: "plain", color: "#244382" },
    legs: { color: "#be9b75" },
  },
});
Reflect.deleteProperty(globalThis, "document");
const traffic = shots.findIndex((shot) => shot[1] === "traffic");
assert.ok(traffic >= 0);
const footprints = new Map<string, Vector3>();
const rest = parkingAt(start(traffic)).pose;
for (let f = Math.ceil(start(traffic) * 30); f / 30 < start(traffic + 1); f++) {
  const { x, z, yaw, scale, pose } = parkingAt(f / 30);
  guard.root.position.set(x, 0, z);
  guard.root.rotation.set(0, yaw, 0);
  guard.root.scale.setScalar(scale);
  guard.setPose(pose);
  for (const side of ["L", "R"] as const) {
    for (const dz of [-0.445, 0.685]) {
      const key = side + dz;
      const p = guard
        .ankleAnchor(side)
        .localToWorld(new Vector3(0, -LEG.sole, dz));
      if (!footprints.has(key)) footprints.set(key, p);
      assert.ok(
        Math.abs(p.y) < 1e-7 && p.distanceTo(footprints.get(key)!) < 1e-7,
        `Moving foot at frame ${f}, ${key}`,
      );
    }
  }
}
for (const side of ["L", "R"]) {
  const peak = parkingAt(W[32]).pose;
  assert.ok(peak[side + ".knee"] > rest[side + ".knee"] + 20);
  assert.ok(peak[side + ".elbow"] > rest[side + ".elbow"] + 15);
}
