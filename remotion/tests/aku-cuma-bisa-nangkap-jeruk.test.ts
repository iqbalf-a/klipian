import { Vector3 } from "three";
import { person, PS } from "../src/blocky/kit.ts";
import { LEG } from "../src/blocky/r15.ts";
import assert from "node:assert/strict";
import {
  marketStart,
  bridgeStart,
  catchAt,
  fruitHeight,
  impact,
} from "../videos/aku-cuma-bisa-nangkap-jeruk/action.ts";
import story from "../videos/aku-cuma-bisa-nangkap-jeruk/story.json" with { type: "json" };
import words from "../videos/aku-cuma-bisa-nangkap-jeruk/words.json" with { type: "json" };
assert.equal(story.look, "blocky");
assert.ok(story.titles.every((t) => t.length <= 70));
assert.equal(story.titles.length, 3);
assert.equal(
  words.map((w) => w.w).join(" "),
  story.beats
    .map((b) => b.narration)
    .join(" ")
    .trim(),
);
let start = 0;
for (const beat of story.beats) {
  if (beat.id === "pasar") assert.equal(Math.round(start * 30), marketStart);
  if (beat.id === "langit") assert.equal(Math.round(start * 30), bridgeStart);
  if (beat.id === "berat")
    assert.equal(Math.round(start * 30), bridgeStart + impact);
  const end = start + beat.dur;
  assert.equal(
    words
      .filter((w) => w.a >= start - 0.001 && w.b < end)
      .map((w) => w.w)
      .join(" "),
    beat.narration,
  );
  start = end;
}
assert.equal(Math.round(start * 30), story.duration * 30);
for (let f = 0; f < 372; f++) {
  const a = catchAt(f);
  assert.ok(a.gap >= 0 && a.gap <= 9);
  if (f < impact) assert.ok(a.gap > 0 && a.load === 0);
  else {
    assert.equal(a.gap, 0);
    for (const side of ["L", "R"])
      assert.equal(a.pose[side + ".shoulderPitch"], 180);
  }
}
assert.ok(catchAt(126).load > catchAt(141).load);
assert.ok(catchAt(371).radius < catchAt(338).radius);

const context = new Proxy({}, { get: () => () => undefined });
Object.defineProperty(globalThis, "document", {
  configurable: true,
  value: { createElement: () => ({ getContext: () => context }) },
});
const kid = person(2, "smile", { hoodie: { strings: "#ffffff" } });
kid.root.scale.setScalar(PS * 0.78);
const soles = new Map<string, Vector3>();
let previousHeight = Infinity;
for (let f = 61; f < 372; f++) {
  const { pose, radius, squash, gap } = catchAt(f);
  kid.setPose(pose);
  const l = kid.handAnchor("L").getWorldPosition(new Vector3());
  const r = kid.handAnchor("R").getWorldPosition(new Vector3());
  const height = fruitHeight(l, r, radius, squash, gap);
  if (f <= impact) assert.ok(height < previousHeight, "fall " + f);
  previousHeight = height;
  for (const side of ["L", "R"] as const) {
    const hand = side === "L" ? l : r;
    const distance = Math.hypot(hand.x, (height - hand.y) / squash, hand.z);
    if (f >= impact)
      assert.ok(Math.abs(distance - radius) < 1e-6, "contact " + f);
    else assert.ok(distance > radius);
    const foot = kid
      .ankleAnchor(side)
      .localToWorld(new Vector3(0, -LEG.sole, 0));
    assert.ok(
      Math.abs(foot.y) < 1e-5 &&
        foot.distanceTo(soles.get(side) ?? foot) < 1e-5,
      "slide " + f,
    );
    soles.set(side, foot);
  }
}
