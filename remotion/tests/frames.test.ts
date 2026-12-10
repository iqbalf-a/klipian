// B133, B134: ricks3Frames.mts finds ian's two findings on tukang-cor (2026-12-09): Rusdi big in the top-down at 0:26, the aerial at 0:03 with 5 people
import assert from "node:assert/strict";
import { frameProblems, inMover, BEFORE_B133, BEFORE_B140 } from "../scripts/ricks3Frames.mts";
const p = await frameProblems("tukang-cor-yang-menyiram-lanta");
assert.ok(p.some((l) => /^B133 rusdi at 2[4-6]\.\d/.test(l)), "Rusdi in the top-down at 0:26");
assert.ok(p.some((l) => /^B134 the aerial at 2\.9s shows 5 people/.test(l)), "the aerial at 0:03");
assert.ok(BEFORE_B133.includes("tukang-cor-yang-menyiram-lanta"));
// B140: ian on penjual-bakso-yang-mencampur-e at 0:33 (2026-12-10): "latar terlihat di dunia yang sepi, genteng dan bangunan tidak jelas". The same faults in
// tukang-cor (made before B140, checked with --all): near roofs over the aerial at 0:03, bare ground, no traffic, blank house fronts; the fixed bakso passes
const q = await frameProblems("tukang-cor-yang-menyiram-lanta");
assert.ok(q.some((l) => /^B140 a the aerial at 2\.9s: houses in front/.test(l)), "the near roofs over the tukang-cor aerial");
assert.ok(q.some((l) => /^B140 b the aerial at 2\.9s: \d+ % of the frame is bare ground/.test(l)), "the bare ground in the tukang-cor aerial");
assert.ok(q.some((l) => /^B140 c the aerial at 2\.9s shows 0 moving/.test(l)), "no traffic in the tukang-cor aerial");
assert.ok(q.some((l) => /^B140 d .*2 windows on a 9 m front/.test(l)), "a blank house front");
const fixed = (await frameProblems("penjual-bakso-yang-mencampur-e")).filter((l) => l.startsWith("B140"));
assert.deepEqual(fixed, [], `the fixed bakso video passes B140: ${fixed.join("; ")}`);
assert.ok(BEFORE_B140.includes("tukang-cor-yang-menyiram-lanta") && !BEFORE_B140.includes("penjual-bakso-yang-mencampur-e"));
console.log("frames.test: ok");
// B142: ian on the bakso video at 1:01 (2026-12-10): "bug screen menjadi biru total": the factory truck drove through the camera
const truck = (t: number): [number, number] => [10 - 3 * t, 4.6];
assert.ok(inMover({ x: 4, y: 1.8, z: 5.2 }, truck, 2), "a camera in the lane, the truck's middle on it");
assert.ok(!inMover({ x: 4, y: 1.8, z: 3.4 }, truck, 2), "a camera at the kerb, beside the lane");
assert.ok(!inMover({ x: 4, y: 1.8, z: 5.2 }, truck, 0), "the truck still 6 m away");
assert.ok(inMover({ x: 4, y: 1.8, z: 5.83 }, truck, 2, 0.5) && !inMover({ x: 4, y: 1.8, z: 5.83 }, truck, 2), "25 cm beside the truck: only with the 0.5 m clearance (the bakso camera)");
assert.deepEqual((await frameProblems("penjual-bakso-yang-mencampur-e")).filter((l) => l.startsWith("B142")), [], "the fixed bakso video passes B142");
