/* B118 body beats (src/ricks3/act.ts): `npm test`. A crouch, a sit and a fall drop the hips and keep the feet on the ground; a fall leaves the ground for 0.3 s
   with a surprised face and lands sitting; every beat stands back up. */
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import { DRIVER } from "../src/ricks3/bengkelScene.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const cast = makeCast([{ name: "c", person: DRIVER, at: [0, 0] }, { name: "s", person: DRIVER, at: [2, 0] }, { name: "g", person: DRIVER, at: [4, 0] }, { name: "f", person: DRIVER, at: [6, 0] }], {
  c: [{ t: 1, body: "crouch", dur: 1 }], s: [{ t: 1, body: "sit", dur: 1 }], g: [{ t: 1, body: "sit", seat: 0, dur: 1 }], f: [{ t: 1, body: "fall", dur: 2 }],
});
const A = (i: number, t: number) => cast.actors(t)[i];
const feetDown = (i: number, t: number) => { const a = A(i, t); return a.pose.leg!.every((l) => Math.abs(l[3] - (1.2 - a.drop)) < 1e-9); };
yes(A(0, 0.5).drop < 0.1, "standing before the beat");
yes(A(0, 1.6).drop > 0.5 && feetDown(0, 1.6), `a crouch drops the hips (${A(0, 1.6).drop.toFixed(2)} W) with the feet on the ground`);
yes(Math.abs(A(1, 1.6).drop - (1.2 - 0.45 / 0.5)) < 0.02 && feetDown(1, 1.6), "a chair sit puts the hips at the seat (0.45 m)");
yes(A(2, 1.6).drop > 1 && feetDown(2, 1.6), `a ground sit puts the hips on the ground (${A(2, 1.6).drop.toFixed(2)} W)`);
yes(A(3, 1.15).y > 0.1 && A(3, 1.15).face.eyeL === "ring", "a fall leaves the ground, surprised");
yes(A(3, 2).y === 0 && A(3, 2).drop > 1 && feetDown(3, 2), "and lands sitting on the ground");
yes(A(3, 1.15).pose.lean! * A(3, 2).pose.lean! > 0, "leaning back the same way in the air and on the ground");
for (const i of [0, 1, 2]) yes(A(i, 2.5).drop < 0.1, `everyone stands up again (${i})`);
console.log(`bodyBeat: ${n} checks passed`);
