import assert from "node:assert/strict";
import { Vector3 } from "three";
import { Avatar15, LEG } from "../src/blocky/r15.ts";
import {
  arriveAt,
  carryAt,
  catchAt,
  drawerAt,
  picnicAt,
  retreatAt,
  seatAt,
} from "../videos/di-kota-ini-dilarang-dadah-ke/movement.ts";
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

// Exercise the same joint chain as the video, without textures or a renderer.
const sides = ["L", "R"] as const;
const near = (a: number, b: number) =>
  assert.ok(Math.abs(a - b) < 1e-6, `${a} != ${b}`);
function stand(
  pose: Record<string, number>,
  z = 0,
  scale = 0.6,
  x = 0,
  yaw = 0,
) {
  guard.root.position.set(x, 0, z);
  guard.root.rotation.set(0, yaw, 0);
  guard.root.scale.setScalar(scale);
  guard.setPose(pose);
}
function shoe(side: "L" | "R") {
  const joint = guard.ankleAnchor(side);
  const heel = joint.localToWorld(new Vector3(0, -LEG.sole, -0.445));
  const toe = joint.localToWorld(new Vector3(0, -LEG.sole, 0.685));
  near(heel.y, toe.y);
  assert.ok(heel.y >= -1e-6);
  return joint.localToWorld(new Vector3(0, -LEG.sole, 0));
}
function palm(side: "L" | "R") {
  return guard.handAnchor(side).localToWorld(new Vector3(0, 0.27, 0));
}
const lastFoot = new Map<string, Vector3>();
const steps = new Set<string>();
for (let f = 0; f < 4520; f++) {
  const t = f / 30;
  const { id, set } = cameraAt(t);
  if (set === "kids") {
    for (let i = 0; i < 3; i++) {
      const p = picnicAt(t, i);
      stand(p, 0, 0.514);
      const planted = shoe(i === 0 ? "L" : "R");
      near(planted.y, 0);
      near(planted.z, 0);
      if (t > W[38] + 0.5) assert.ok(p[i === 0 ? "R.knee" : "L.knee"] > 20);
    }
  }
  if (set === "stadium") {
    const a = seatAt(t);
    stand(a.pose, a.z, 0.588);
    for (const side of sides) {
      const sole = shoe(side);
      near(sole.z, 2.11);
      near(sole.y, 0);
      const knee = guard
        .ankleAnchor(side)
        .parent!.getWorldPosition(new Vector3());
      assert.ok(Math.min(knee.z, sole.z) - 0.42 * 0.588 > 1.16 + 1.19 / 2);
    }
  }
  if (id === 169 || id === 174) {
    const a = drawerAt(t);
    stand(a.pose, a.z, 0.6, a.x);
    near(shoe("R").z, -0.99);
    if (t >= W[170] && t <= W[170] + 0.77) {
      const hand = palm("R");
      near(hand.x, -0.25);
      near(hand.y + 1.62, 2.74);
      near(hand.z, a.slideZ - 0.26);
    }
  }
  if ([252, 257, 261, 265, 269].includes(id)) {
    stand(carryAt(t).pose);
    const left = palm("L"),
      right = palm("R");
    near(left.y, right.y);
    near(left.z, right.z);
    near(left.x - right.x, 1.488);
    // The palm touches the rim but must stay outside the clear opening.
    assert.ok(left.x - 0.34 * 0.6 > (0.626 - 0.071) * 0.79);
    assert.ok(left.x < (0.83 + 0.24) * 0.79);
    for (const side of sides) near(shoe(side).y, 0);
  }
  if (id >= 272 && id < 283) {
    const a = retreatAt(t);
    stand(a.pose, 0, 0.6, a.x, -Math.PI / 2);
    for (const side of sides) {
      const p = shoe(side),
        prev = lastFoot.get(side);
      if (p.y > 0.05) steps.add(side);
      if (prev && prev.y < 1e-6 && p.y < 1e-6) near(prev.x, p.x);
      lastFoot.set(side, p);
    }
  }
  if (id === 283) {
    stand(arriveAt(t));
    for (const side of sides) {
      const sole = shoe(side);
      if (t >= W[285] + 0.2) near(sole.y, 0);
    }
  }
  if (id === 305) {
    const a = catchAt(t);
    stand(a.pose, 0, 0.6, a.x, -1.24);
    for (const side of sides) {
      const sole = shoe(side);
      if (t <= W[308] || t >= W[308] + 0.61) near(sole.y, 0);
      else assert.ok(sole.y > 0);
    }
  }
}
assert.equal(steps.size, 2);
for (const side of sides) {
  assert.ok(arriveAt(W[285] + 0.34)[side + ".knee"] > 60);
  for (const offset of [-0.14, 0.74])
    assert.ok(catchAt(W[308] + offset).pose[side + ".knee"] > 60);
}
console.log(
  "OK planted feet, seat clearance, drawer travel, grip spacing, steps and landings",
);
