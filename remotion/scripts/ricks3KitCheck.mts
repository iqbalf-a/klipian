// Self-check of the ricks3 kit (node scripts/ricks3KitCheck.mts): walks end where they say, feet do not slide, a too-fast walk throws, captions group in 1-3 words, shots cut.
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import { captionGroups, captionAt } from "../src/ricks3/captionLogic.ts";
import { camAt, V } from "../src/ricks3/core.ts";
import { KID } from "../src/ricks3/bengkelScene.ts";
const m = { name: "a", person: KID, at: [3, 1] as [number, number] };
const c = makeCast([m], { a: [{ t: 1, walk: [0.5, 1], dur: 3 }] });
assert.deepEqual(c.place("a", 0), [3, 1]); assert.deepEqual(c.place("a", 5).map((v) => +v.toFixed(6)), [0.5, 1]);
const x = (t: number) => c.place("a", t)[0]; assert.ok(x(2) < 3 && x(2) > 0.5 && x(1.5) > x(2.5));   // moves monotonically towards the target
// planted feet: with W = 0.44 the stance foot stays put in the world (root + foot offset constant) during the stance half of every cycle
const w = makeCast([{ name: "k", person: KID, at: [3, 1], W: 0.44 }], { k: [{ t: 0, walk: [0.4, 1], dur: 3 }] });
const foot = (t: number) => { const a = w.actors(t)[0], l = a.pose.leg!, st = l[0][3] >= l[1][3] ? l[0] : l[1]; return { x: a.x + st[2] * 0.44, id: st === l[0] ? 0 : 1 }; };
let worst = 0; for (let t = 0.3; t < 2.7; t += 1 / 30) { const p = foot(t), q = foot(t + 1 / 30); if (p.id === q.id) worst = Math.max(worst, Math.abs(q.x - p.x)); }
assert.ok(worst < 0.012, `a planted foot slides ${worst.toFixed(3)} m in one frame`);
assert.throws(() => makeCast([m], { a: [{ t: 0, walk: [-3, 1], dur: 2 }] }), /B64/);
const g = captionGroups([{ w: "Ani", a: 0, b: 0.3 }, { w: "lari", a: 0.3, b: 0.6 }, { w: "ke", a: 0.6, b: 0.8 }, { w: "pasar.", a: 0.8, b: 1.2 }, { w: "Lalu", a: 1.9, b: 2.1 }]);
assert.deepEqual(g.map((x) => x.text), ["Ani", "lari", "ke", "pasar", "Lalu"]); assert.equal(captionAt(g, 0.1), "Ani"); assert.equal(captionAt(g, 0.3), "lari"); assert.equal(captionAt(g, 1.0), "pasar"); assert.equal(captionAt(g, 1.6), "", "a sentence end clears 0.25 s after the word");
const cam = (x: number) => ({ pos: V(x, 1, 5), look: V(x, 1, 0) });
const shots = [{ from: 0, a: cam(0), b: cam(1) }, { from: 2, a: cam(5) }];
assert.equal(camAt(shots, 1.999, 4).pos.x > 0.9, true); assert.equal(camAt(shots, 2, 4).pos.x, 5);   // a cut, no blend
console.log("ricks3 kit check: ok");
