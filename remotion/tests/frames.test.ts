// B133, B134: ricks3Frames.mts finds ian's two findings on tukang-cor (2026-12-09): Rusdi big in the top-down at 0:26, the aerial at 0:03 with 5 people
import assert from "node:assert/strict";
import { frameProblems, BEFORE_B133 } from "../scripts/ricks3Frames.mts";
const p = await frameProblems("tukang-cor-yang-menyiram-lanta");
assert.ok(p.some((l) => /^B133 rusdi at 2[4-6]\.\d/.test(l)), "Rusdi in the top-down at 0:26");
assert.ok(p.some((l) => /^B134 the aerial at 2\.9s shows 5 people/.test(l)), "the aerial at 0:03");
assert.ok(BEFORE_B133.includes("tukang-cor-yang-menyiram-lanta"));
console.log("frames.test: ok");
