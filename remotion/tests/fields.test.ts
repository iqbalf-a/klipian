// B158: a paddy's rice stands in rows, never on a bund, never inside a camera's clear circle
import assert from "node:assert/strict";
import { bunds, riceHills, type Area } from "../src/ricks3/fieldsMath.ts";

const a: Area = { x: [0, 14], z: [0, 12] }, { xs, zs } = bunds(a, [7, 6]);
assert.deepEqual(xs, [0, 7, 14]); assert.deepEqual(zs, [0, 6, 12]);
const hills = riceHills(a);
assert.ok(hills.length > 1500, `a 14 x 12 m paddy has ${hills.length} hills`);
assert.ok(hills.every(([x, z]) => xs.every((l) => Math.abs(x - l) >= 0.32) && zs.every((l) => Math.abs(z - l) >= 0.32)), "a hill on a bund");
const clear = riceHills(a, [7, 6], [[3, 3, 1]]);
assert.ok(clear.length < hills.length && clear.every(([x, z]) => Math.hypot(x - 3, z - 3) >= 1), "a hill inside the clear circle");
console.log("fields: 4 passed");
