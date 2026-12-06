/* B121 faces (src/ricks3/faces.ts): `npm test`. Hair, hat and clothes do not make a face; every face part does, from its step on; a cast that gives roles
   needs every two faces 3 parts apart (makeCast refuses it otherwise); the role samples all differ; a part outside its range is named. */
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import type { Person } from "../src/ricks3/draw.ts";
import { FACE_PARTS, faceDiff, faceProblems } from "../src/ricks3/faces.ts";
import { ROLE_SAMPLES } from "../src/ricks3/roles.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const a: Person = { skin: "#ffffff", face: "ricks", hair: "short", hairColor: "#222", shirt: "#3d8b5a", shirt2: "#2a6a42", garment: "tee", pants: "#333", shoe: "#333", build: "normal", role: "warga" };
yes(faceDiff(a, { ...a }).length === 0, "the same person has the same face");
yes(faceDiff(a, { ...a, hair: "keriting", hairColor: "#a55", hat: "cap", shirt: "#c0392b" }).length === 0, "hair, hat and clothes do not make a different face");
const one: Partial<Person>[] = [{ head: "kotak" }, { headAspect: 0.89 }, { eyeSize: 1.12 }, { eyeGap: 1.1 }, { eyeHigh: 0.4 }, { lids: 0.15 }, { mouthW: 1.15 }, { mark: "tahi" }, { stubble: true }, { brow: "tebal" }, { mustache: true }, { beard: true }, { glasses: true }];
yes(one.length === FACE_PARTS.length, "every face part is tried");
for (const d of one) yes(faceDiff(a, { ...a, ...d }).length === 1, `a change of exactly its step makes a different part: ${JSON.stringify(d)}`);
yes(faceDiff(a, { ...a, eyeSize: 1.08, mouthW: 1.1 }).length === 0, "a change smaller than the step does not");
yes(faceProblems([["A", a], ["B", { ...a, head: "kotak", stubble: true }]]).length === 1, "two parts apart is too close in one video");
yes(faceProblems([["A", a], ["B", { ...a, head: "kotak", stubble: true, eyeSize: 0.85 }]]).length === 0, "three parts apart is enough");
yes(faceProblems([["A", { ...a, eyeSize: 2 }]]).some((s) => s.includes("eyeSize 2 is outside")), "a part outside its range is named");
yes(faceProblems(ROLE_SAMPLES.map(([r, p]) => [r, p])).length === 0, "the 22 role samples all have their own face");
assert.throws(() => makeCast([{ name: "Adi", person: a, at: [0, 0] }, { name: "Bimo", person: { ...a, hair: "keriting" }, at: [2, 0] }], {}), /B121: Adi ~ Bimo/);
yes(!!makeCast([{ name: "Adi", person: a, at: [0, 0] }, { name: "Bimo", person: { ...a, head: "lancip", lids: 0.3, mark: "bintik" }, at: [2, 0] }], {}), "makeCast takes faces 3 parts apart");
const old = { ...a, role: undefined };
yes(!!makeCast([{ name: "Adi", person: old, at: [0, 0] }, { name: "Bimo", person: old, at: [2, 0] }], {}), "a cast without roles (a video made before B120) is not asked");
console.log(`faces: ${n + 1} checks passed`);
