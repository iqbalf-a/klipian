/* B121 (ian 2026-12-06: "tapi mukanya sama semua, walaupun rambut dan baju berbeda"): the face is who the person is. Hair, hat and clothes do not
   make a face: the face parts below do (draw.ts, the ricks face). In one video every two people differ in at least 3 of them (makeCast refuses
   a cast that does not), and from every person of the recent videos in at least 2 (styleCheck). */
import type { Person } from "./draw.ts";

type Same = (a: Person, b: Person) => boolean;
const eq = (k: keyof Person, d: unknown): Same => (a, b) => (a[k] ?? d) === (b[k] ?? d);
const near = (k: keyof Person, d: number, step: number): Same => (a, b) => Math.abs(Number(a[k] ?? d) - Number(b[k] ?? d)) < step - 1e-9;   // a difference of exactly `step` counts
/** each part with the step that makes two values read as different on a 1080 x 1920 frame */
export const FACE_PARTS: [string, Same][] = [
  ["head", eq("head", "bulat")], ["eyeForm", eq("eyeForm", "oval")], ["headAspect", near("headAspect", 0.95, 0.06)], ["eyeSize", near("eyeSize", 1, 0.12)], ["eyeGap", near("eyeGap", 1, 0.1)],
  ["eyeHigh", near("eyeHigh", 0, 0.4)], ["lids", near("lids", 0, 0.15)], ["mouthW", near("mouthW", 1, 0.15)], ["mark", eq("mark", "")],
  ["stubble", eq("stubble", false)], ["brow", eq("brow", "garis")], ["mustache", eq("mustache", false)], ["beard", eq("beard", false)], ["glasses", eq("glasses", false)],
];
export const FACE_MIN_IN_VIDEO = 3, FACE_MIN_ACROSS = 2;
/** the face parts in which a and b differ */
export const faceDiff = (a: Person, b: Person) => FACE_PARTS.filter(([, same]) => !same(a, b)).map(([k]) => k);
const RANGE: [keyof Person, number, number][] = [["eyeSize", 0.75, 1.3], ["eyeGap", 0.8, 1.25], ["eyeHigh", -1, 1], ["lids", 0, 0.4], ["mouthW", 0.8, 1.35], ["headAspect", 0.82, 1.1]];
/** what is wrong in one cast: a part out of its range, or two faces that differ in fewer than `min` parts */
export function faceProblems(people: [string, Person][], min = FACE_MIN_IN_VIDEO): string[] {
  const out: string[] = [];
  for (const [name, p] of people) for (const [k, lo, hi] of RANGE) { const v = p[k]; if (typeof v === "number" && (v < lo || v > hi)) out.push(`${name}: ${k} ${v} is outside ${lo} to ${hi}`); }
  people.forEach(([a, pa], i) => people.slice(i + 1).forEach(([b, pb]) => { const d = faceDiff(pa, pb); if (d.length < min) out.push(`${a} ~ ${b}: the faces differ only in ${d.join(", ") || "nothing"} (at least ${min} of ${FACE_PARTS.map(([k]) => k).join(", ")})`); }));
  return out;
}
