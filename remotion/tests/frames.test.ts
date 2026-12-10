// B133, B134: ricks3Frames.mts finds ian's two findings on tukang-cor (2026-12-09): Rusdi big in the top-down at 0:26, the aerial at 0:03 with 5 people
import assert from "node:assert/strict";
import { frameProblems, BEFORE_B133, BEFORE_B140 } from "../scripts/ricks3Frames.mts";
const p = await frameProblems("tukang-cor-yang-menyiram-lanta");
assert.ok(p.some((l) => /^B133 rusdi at 2[4-6]\.\d/.test(l)), "Rusdi in the top-down at 0:26");
assert.ok(p.some((l) => /^B134 the aerial at 2\.9s shows 5 people/.test(l)), "the aerial at 0:03");
assert.ok(BEFORE_B133.includes("tukang-cor-yang-menyiram-lanta"));
// B140: ian on penjual-bakso-yang-mencampur-e at 0:33 (2026-12-10): "latar terlihat di dunia yang sepi, genteng dan bangunan tidak jelas"
const q = await frameProblems("penjual-bakso-yang-mencampur-e");
assert.ok(q.some((l) => /^B140 a the aerial at 32\.4s: houses in front/.test(l)), "the near roofs over the aerial at 0:33");
assert.ok(q.some((l) => /^B140 b the aerial at 32\.4s: \d+ % of the frame is bare ground/.test(l)), "the empty ground at 0:33");
assert.ok(q.some((l) => /^B140 c the aerial at 32\.4s shows 0 moving/.test(l)), "no traffic at 0:33");
assert.ok(q.some((l) => /^B140 d .*size=\{\[13, 4\.6, 6\]\}.*2 windows on a 13 m front/.test(l)), "the blank factory front");
assert.ok(BEFORE_B140.includes("penjual-bakso-yang-mencampur-e"));
console.log("frames.test: ok");
