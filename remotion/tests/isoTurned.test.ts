/* B106: turnedBox (a door on its hinge) and cavity (an opened thing). At angle 0 a turned box is the same box as block(); a cavity shows three inner faces. */
import assert from "node:assert/strict";
import { block, cavity, isoOrder, turnedBox, turnedAt } from "../src/iso.ts";

const close = (a: readonly (readonly number[])[], b: readonly (readonly number[])[]) => a.length === b.length && a.every((p, i) => Math.hypot(p[0] - b[i][0], p[1] - b[i][1]) < 1e-6);
const key = (pts: readonly (readonly number[])[]) => pts.map((p) => `${p[0].toFixed(3)},${p[1].toFixed(3)}`).sort().join(" ");

// angle 0, hinge at the origin: the visible faces and tones are block()'s
const b0 = block([0, 0, 0], [0.6, 0.06, 1], 100), t0 = turnedBox([0, 0, 0], 0, [0, 0, 0], [0.6, 0.06, 1], 100);
assert.equal(t0.length, 3, "a box shows three faces");
for (const f of b0) assert.ok(t0.some((g) => g.tone === f.tone && key(g.pts) === key(f.pts)), `face of tone ${f.tone} matches block()`);
// a quarter turn: the inner face (local -y) now looks +x and is seen; turnedAt maps the free edge to +y
assert.ok(close([turnedAt([0, 1, 0], Math.PI / 2, [0.6, 0, 0])], [[0, 1.6, 0]]), "the free edge swings to +y");
assert.ok(turnedBox([0, 1, 0], Math.PI / 2, [0, 0, 0], [0.6, 0.06, 1], 100).some((f) => f.tone === 2), "the inner face is seen, dark (it looks +x)");
// a cavity: back wall (mid), left inner wall (dark), floor (light), and an opening quad
const c = cavity([0, 0, 0], [1, 1, 1], 100);
assert.deepEqual(c.walls.map((w) => w.tone), [1, 2, 0]);
assert.equal(c.opening.length, 4);
// isoOrder (B106 g): the kitchen of the fridge video, given in the WRONG order (counter first): the fridge must come before the counter nearer in x,
// the counter top after its base, the kettle after the top and before the upper cabinet; the floor mat before the fridge whose door swings over it
const box = (id: string, a: [number, number, number], b: [number, number, number]) => ({ id, a, b });
const ord = isoOrder([box("cabinet", [0.85, 0, 1.45], [2.3, 0.34, 2.05]), box("kettle", [1.69, 0.19, 0.93], [1.91, 0.41, 1.1]), box("top", [0.83, -0.02, 0.86], [2.32, 0.64, 0.9]),
  box("base", [0.85, 0, 0], [2.3, 0.6, 0.86]), box("fridge", [-0.06, 0, 0], [0.62, 1.26, 1.5]), box("mat", [-0.7, 0.9, 0], [-0.1, 1.5, 0.02])]).map((x) => x.id);
const at = (id: string) => ord.indexOf(id);
assert.ok(at("fridge") < at("base") && at("fridge") < at("cabinet") && at("fridge") < at("top"), `the fridge is behind the counter: ${ord}`);
assert.ok(at("base") < at("top") && at("top") < at("kettle") && at("kettle") < at("cabinet"), `counter parts bottom up: ${ord}`);
assert.ok(at("mat") < at("fridge"), `the mat under the door first: ${ord}`);
console.log("isoTurned: ok");
