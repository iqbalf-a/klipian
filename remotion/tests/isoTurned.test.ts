/* B106: turnedBox (a door on its hinge) and cavity (an opened thing). At angle 0 a turned box is the same box as block(); a cavity shows three inner faces. */
import assert from "node:assert/strict";
import { block, cavity, turnedBox, turnedAt } from "../src/iso.ts";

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
console.log("isoTurned: ok");
