/* B119 underfoot (src/ricks3/underfoot.ts): `npm test`. A person who stands still gets a full patch round the feet, a walk a sparse trail, the pieces lie within
   the ring round their spot and on the ground, `who` limits a patch to its people and `at` adds a point where nobody stands. */
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import { DRIVER } from "../src/ricks3/bengkelScene.ts";
import { footSpots, underfootBatches } from "../src/ricks3/underfoot.ts";
import * as THREE from "three";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const cast = makeCast([{ name: "a", person: DRIVER, at: [0, 0] }, { name: "b", person: DRIVER, at: [4, 0] }], { b: [{ t: 1, walk: [4, 3], dur: 3 }] });
const sa = footSpots(cast, 6, ["a"]), sb = footSpots(cast, 6, ["b"]);
yes(sa.length === 1 && sa[0].rest, "a person standing still is one rest spot");
yes(sb.filter((s) => !s.rest).length >= 5 && sb.filter((s) => s.rest).length === 2, `a walk leaves a trail of passing spots between two rest spots (${sb.length})`);
const count = (u: Parameters<typeof underfootBatches>[0]) => underfootBatches(u, cast, 6).reduce((k, b) => k + b.mats.length, 0);
yes(count([{ kind: "gravel", who: ["a"] }]) > 60, "a rest spot gets a full patch of gravel");
yes(count([{ kind: "gravel", who: ["b"] }]) < count([{ kind: "gravel", who: ["a"] }]) * (2 + 0.4 * sb.length), "a passing spot gets only a part of a patch");
yes(count([{ kind: "soil", at: [[9, 9]] }]) > 40, "`at` alone adds a patch where nobody stands");
for (const kind of ["grass", "gravel", "soil", "rubble", "leaves"] as const) {
  const bs = underfootBatches([{ kind, who: ["a"] }], cast, 6), p = new THREE.Vector3(), q = new THREE.Quaternion(), s = new THREE.Vector3();
  const all = bs.flatMap((b) => b.mats.map((m) => { m.decompose(p, q, s); return p.clone(); }));
  yes(all.length > 0 && all.every((v) => Math.hypot(v.x, v.z) <= 0.95 && v.y >= 0 && v.y < 0.1), `${kind}: every piece on the ground within the ring round the feet`);
}
console.log(`underfoot: ${n} checks passed`);
