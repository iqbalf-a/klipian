/* B129: the two-bone limb keeps its bone lengths, bends to the side it is told (an elbow out or back, a knee forward), never folds into a V and never
   stretches past its bones. Run: node tests/limbs.test.ts */
import assert from "node:assert/strict";
import { BODY, REACH_MAX, REACH_MIN, back, fwd, limb, out, upperArmShown } from "../src/limbs.ts";

let n = 0;
const near = (a: number, b: number, what: string, eps = 1e-6) => { n++; assert.ok(Math.abs(a - b) < eps, `${what}: ${a} vs ${b}`); };
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const dist = (a: { x: number; y: number }, b: { x: number; y: number }) => Math.hypot(a.x - b.x, a.y - b.y);

// the bones keep their length for targets all round the shoulder, near and far
const S = { x: 0, y: 0 }, l1 = 100, l2 = 90;
for (let i = 0; i < 24; i++) {
  for (const r of [10, 80, 150, 400]) {
    const q = (i / 24) * Math.PI * 2, T = { x: r * Math.cos(q), y: r * Math.sin(q) };
    const { joint, end, angle } = limb(S, T, l1, l2, out(S, 1));
    near(dist(S, joint), l1, `upper bone at ${i}/${r}`);
    near(dist(joint, end), l2, `lower bone at ${i}/${r}`);
    yes(dist(S, end) >= (l1 + l2) * REACH_MIN - 1e-6 && dist(S, end) <= (l1 + l2) * REACH_MAX + 1e-6, `reach in range at ${i}/${r}`);
    yes(angle >= 45, `never folded into a V at ${i}/${r} (${angle.toFixed(1)} degrees)`);
  }
}
// front view: a hand in front of the chest; the left arm's elbow goes left, the right arm's right, never toward the middle
const L = limb({ x: -90, y: 0 }, { x: -20, y: 120 }, l1, l2, out({ x: -90, y: 0 }, -1));
yes(L.joint.x < -90, `the left elbow points out (${L.joint.x.toFixed(1)})`);
const R = limb({ x: 90, y: 0 }, { x: 20, y: 120 }, l1, l2, out({ x: 90, y: 0 }, 1));
yes(R.joint.x > 90, `the right elbow points out (${R.joint.x.toFixed(1)})`);
// side view facing right: a hand raised in front of the face, the elbow in front of the body at about shoulder height, never up over the head
const A = limb({ x: 0, y: 0 }, { x: 40, y: -80 }, l1, l2, back({ x: 0, y: 0 }, 1));
yes(A.joint.x > 0 && A.joint.y > -0.2 * l1, `the raised arm's elbow stays in front and low (${A.joint.x.toFixed(1)}, ${A.joint.y.toFixed(1)})`);
// a hand held low in front: the elbow bends back
const D = limb({ x: 0, y: 0 }, { x: 30, y: 140 }, l1, l2, back({ x: 0, y: 0 }, 1));
yes(D.joint.x < 30 * (D.joint.y / 140), `the low hand's elbow bends back (${D.joint.x.toFixed(1)}, ${D.joint.y.toFixed(1)})`);
// side view facing right, a hand reaching up-forward (a tap at face height): the elbow stays under the shoulder-hand line, never over the head
const U = limb({ x: 0, y: 0 }, { x: 100, y: -95 }, 109, 94, back({ x: 0, y: 0 }, 1));
yes(U.joint.y > -0.2 * 78, `the up-forward reach keeps its elbow low (${U.joint.x.toFixed(1)}, ${U.joint.y.toFixed(1)})`);
// front view, a fist rubbing the eye (B129 b): the upper arm foreshortened, the elbow out to the side, not above the head, not across the middle
{
  const H = 80, B = BODY.child, sh = { x: -57.6, y: -375 }, wrist = { x: -48, y: -412 };
  const k = upperArmShown(sh.y, wrist.y, H);
  yes(k < 0.6, `a hand at the face shows less of the upper arm (${k.toFixed(2)})`);
  const F = limb(sh, wrist, B.upperArm * H * k, B.foreArm * H, out(sh, -1));
  yes(F.joint.x < sh.x, `the rubbing elbow points out (${F.joint.x.toFixed(1)})`);
  yes(F.joint.y > sh.y - 0.3 * H, `the rubbing elbow is not over the head (${F.joint.y.toFixed(1)})`);
  yes(upperArmShown(sh.y, sh.y + 2 * H, H) === 1, "a hanging hand shows the whole upper arm");
}
const K = limb({ x: 0, y: 0 }, { x: 0, y: 150 }, 110, 105, fwd({ x: 0, y: 0 }, 1));
yes(K.joint.x > 0, `the knee bends forward (${K.joint.x.toFixed(1)})`);

console.log(`limbs: ${n} checks ok`);
