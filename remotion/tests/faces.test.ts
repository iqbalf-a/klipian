/* B121 faces (src/ricks3/faces.ts): `npm test`. Hair, hat and clothes do not make a face; every face part does, from its step on; a cast that gives roles
   needs every two faces 3 parts apart (makeCast refuses it otherwise); the role samples all differ; a part outside its range is named. */
import assert from "node:assert/strict";
import { makeCast } from "../src/ricks3/act.ts";
import { HEAD_SHAPES, drawHead, type MouthShape, type Person } from "../src/ricks3/draw.ts";
import { FACE } from "../src/ricks3/rig.ts";
import { FACE_PARTS, faceDiff, faceProblems } from "../src/ricks3/faces.ts";
import { PORTRAITS } from "../src/ricks3/portraits.ts";
import { ROLE_SAMPLES, roleProblems } from "../src/ricks3/roles.ts";

let n = 0;
const yes = (c: boolean, what: string) => { n++; assert.ok(c, what); };
const a: Person = { skin: "#ffffff", face: "ricks", hair: "short", hairColor: "#222", shirt: "#3d8b5a", shirt2: "#2a6a42", garment: "tee", pants: "#333", shoe: "#333", build: "normal", role: "warga" };
yes(faceDiff(a, { ...a }).length === 0, "the same person has the same face");
yes(faceDiff(a, { ...a, hair: "keriting", hairColor: "#a55", hat: "cap", shirt: "#c0392b" }).length === 0, "hair, hat and clothes do not make a different face");
const one: Partial<Person>[] = [{ eyeForm: "bundar" }, { head: "kotak" }, { headAspect: 0.89 }, { eyeSize: 1.12 }, { eyeGap: 1.1 }, { eyeHigh: 0.4 }, { lids: 0.15 }, { mouthW: 1.15 }, { mark: "tahi" }, { stubble: true }, { brow: "tebal" }, { mustache: true }, { beard: true }, { glasses: true }];
yes(one.length === FACE_PARTS.length, "every face part is tried");
for (const d of one) yes(faceDiff(a, { ...a, ...d }).length === 1, `a change of exactly its step makes a different part: ${JSON.stringify(d)}`);
yes(faceDiff(a, { ...a, eyeSize: 1.08, mouthW: 1.1 }).length === 0, "a change smaller than the step does not");
yes(faceProblems([["A", a], ["B", { ...a, head: "kotak", stubble: true }]]).length === 1, "two parts apart is too close in one video");
yes(faceProblems([["A", a], ["B", { ...a, head: "kotak", stubble: true, eyeSize: 0.85 }]]).length === 0, "three parts apart is enough");
yes(faceProblems([["A", { ...a, eyeSize: 2 }]]).some((s) => s.includes("eyeSize 2 is outside")), "a part outside its range is named");
yes(faceProblems(ROLE_SAMPLES.map(([r, p]) => [r, p])).length === 0, "the 22 role samples all have their own face");
assert.throws(() => makeCast([{ name: "Adi", person: a, at: [0, 0] }, { name: "Bimo", person: { ...a, hair: "keriting" }, at: [2, 0] }], {}), /B121: Adi ~ Bimo/);
yes(!!makeCast([{ name: "Adi", person: a, at: [0, 0] }, { name: "Bimo", person: { ...a, head: "lancip", lids: 0.3, mark: "bintik" }, at: [2, 0] }], {}), "makeCast takes faces 3 parts apart");
const samples = PORTRAITS.map(p => ({ ...a, ...p }));
yes(faceProblems(samples.map(p => [p.hair, p])).length === 0, "each portrait differs in three face parts even without hair");
yes(samples.every(p => roleProblems(p).length === 0), "the portrait hair fits a general role");
yes(faceDiff(a, { ...a, eyeForm: "oval" }).length === 0, "older casts use oval eyes");
const old = { ...a, role: undefined };
yes(!!makeCast([{ name: "Adi", person: old, at: [0, 0] }, { name: "Bimo", person: old, at: [2, 0] }], {}), "a cast without roles (a video made before B120) is not asked");
// B209: at every turn of every head the ink of the mouth stays off the head line. A recording canvas gives the two outlines
type P = [number, number];
const outlines = (p: Person, turn: number, shape: MouthShape) => {
  let m = [1, 0, 0, 1, 0, 0], at: P = [0, 0], path: P[] = [], inMouth = false, head: P[] = [], mouth: P[] = []; const st: [number[], boolean][] = [];
  const T = (x: number, y: number): P => [m[0] * x + m[2] * y + m[4], m[1] * x + m[3] * y + m[5]], mul = (n: number[]) => { const [a, b, c, d, e, f] = m; m = [a * n[0] + c * n[1], b * n[0] + d * n[1], a * n[2] + c * n[3], b * n[2] + d * n[3], a * n[4] + c * n[5] + e, b * n[4] + d * n[5] + f]; };
  const go = (x: number, y: number) => { at = [x, y]; path.push(T(x, y)); }, stop = { addColorStop() {} };
  const on: Record<string, unknown> = { createRadialGradient: () => stop, createLinearGradient: () => stop, measureText: () => ({ width: 0 }), save: () => st.push([m, inMouth]), restore: () => { [m, inMouth] = st.pop()!; },
    translate: (x: number, y: number) => mul([1, 0, 0, 1, x, y]), rotate: (a: number) => mul([Math.cos(a), Math.sin(a), -Math.sin(a), Math.cos(a), 0, 0]), scale: (x: number, y: number) => { if (x > 50) inMouth = true; mul([x, 0, 0, y, 0, 0]); },
    beginPath: () => { path = []; }, moveTo: go, lineTo: go, ellipse: (x: number, y: number, a: number, b: number) => { for (let i = 0; i < 32; i++) path.push(T(x + a * Math.cos((i * Math.PI) / 16), y + b * Math.sin((i * Math.PI) / 16))); },
    quadraticCurveTo: (a: number, b: number, x: number, y: number) => { const [u, v] = at; for (let i = 1; i <= 12; i++) { const k = i / 12, l = 1 - k; go(l * l * u + 2 * l * k * a + k * k * x, l * l * v + 2 * l * k * b + k * k * y); } },
    fill: () => { if (inMouth && !mouth.length) mouth = path; else if (!inMouth && !head.length && path.length === 65) head = path; }, stroke: () => { if (inMouth && !mouth.length) mouth = path; } };
  drawHead(new Proxy(on, { get: (o, k) => o[k as string] ?? (() => {}), set: () => true }) as unknown as CanvasRenderingContext2D, 0, 0, 1000, p, { ...FACE.neutral(), turn, mouth: { shape, x: 0.01 } }, { x: -0.6, y: -0.8 });
  return { head, mouth };
};
const room = ([x, y]: P, o: P[]) => { let d = Infinity, inside = false; for (let i = 0, j = o.length - 1; i < o.length; j = i++) { const [ax, ay] = o[j], [bx, by] = o[i], ex = bx - ax, ey = by - ay, u = Math.min(1, Math.max(0, ((x - ax) * ex + (y - ay) * ey) / (ex * ex + ey * ey || 1))); d = Math.min(d, Math.hypot(x - ax - u * ex, y - ay - u * ey)); if (by > y !== ay > y && x < ((ax - bx) * (y - by)) / (ay - by) + bx) inside = !inside; } return inside ? d : -d; };
for (const head of HEAD_SHAPES) for (const mouthW of [0.85, 1, 1.35]) for (const shape of ["line", "smirk", "talk", "E", "o", "U", "grin", "shout"] as const) for (const turn of [-1, -0.7, -0.4, 0, 0.4, 0.7, 1]) {
  const o = outlines({ ...a, head, mouthW }, turn, shape), least = Math.min(...o.mouth.map((q) => room(q, o.head)));
  yes(o.head.length === 65 && o.mouth.length > 9 && least > (shape === "shout" ? 0 : 29), `B209: ${shape} at turn ${turn} on a ${head} head (mouth ${mouthW}) is ${(least / 10).toFixed(1)} % of a head inside`);
}
console.log(`faces: ${n + 1} checks passed`);
