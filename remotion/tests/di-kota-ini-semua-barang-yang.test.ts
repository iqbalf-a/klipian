import assert from "node:assert/strict";
import { validateStory } from "../src/schema.ts";
import source from "../stories/di-kota-ini-semua-barang-yang.json" with { type: "json" };
import data from "../videos/di-kota-ini-semua-barang-yang/story.json" with { type: "json" };
import words from "../videos/di-kota-ini-semua-barang-yang/words.json" with { type: "json" };
import {
  W,
  shots,
  start,
  shot,
  beats,
  end,
} from "../videos/di-kota-ini-semua-barang-yang/cast.ts";
import { makePlan } from "../videos/di-kota-ini-semua-barang-yang/plan.ts";

const valid = validateStory(data);
assert.ok(valid.ok, valid.ok ? "" : valid.errors.join(", "));
const story = valid.story;
assert.deepEqual(data, source);
assert.equal(data.look, "blocky");
assert.equal(words.length, 366);
assert.deepEqual(
  words.map(({ w }) => w),
  story.beats.flatMap((b) => b.narration.split(/\s+/)).filter(Boolean),
);
for (const [i, w] of words.entries()) {
  assert.ok(w.a < w.b && (!i || words[i - 1].b <= w.a), w.w);
}
assert.equal(W[0], 0);
assert.ok(Math.abs(story.duration - end - 0.7) < 1e-6);
const plan = makePlan(story);
assert.equal(plan.loopWeight(plan.m.outro), 0);
assert.equal(plan.loopWeight(plan.total), 1);
assert.equal(shot(0).set, "ride");
assert.equal(shot(end - 0.02).set, "talk");
assert.ok(shots.length >= end / 1.7);
assert.ok(
  shots.filter((s) => Math.min(s[3][1], s[4][1]) < 0).length >=
    shots.length / 7,
);
assert.ok(
  shots.filter((s) => Math.max(s[3][1], s[4][1]) >= 20).length >=
    shots.length / 5,
);
for (const [i, s] of shots.entries()) {
  assert.ok(start(i + 1) > start(i));
  assert.equal(shot(W[s[0]]).set, s[1]);
}
for (const i of beats) assert.ok(Number.isFinite(W[i]));
for (let frame = 0; frame < end * 30; frame++) {
  const { aim, delta, fov, d } = shot(frame / 30);
  assert.ok([...aim, ...delta, fov, d].every(Number.isFinite));
  assert.ok(d > 0.8 && fov >= 39.65 && fov <= 44);
}
for (const [i, set] of [
  [25, "rule"],
  [49, "roof"],
  [105, "bell"],
  [166, "write"],
  [171, "photo"],
  [227, "letter"],
  [238, "boot"],
  [246, "seat"],
  [288, "shower"],
  [351, "roof"],
] as const)
  assert.equal(shot(W[i]).set, set);
console.log(words.length, "words and", shots.length, "shots checked");
