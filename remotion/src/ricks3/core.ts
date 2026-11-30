/* ricks3 kit core: the small shared pieces (no import from the old src/ricks/kit.tsx, which stays as it is for the old videos).
   V = a Vector3, CAST = the three.js layer of the flat people, painted = a canvas texture, Shots = a shot list with cuts. */
import * as THREE from "three";
import { clamp } from "./rig.ts";

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const CAST = 1;
export type Cam = { pos: THREE.Vector3; look: THREE.Vector3 };
/** a canvas painted by `draw`, as a repeating sRGB texture */
export function painted(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, rx = 1, ry = 1): THREE.CanvasTexture {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
/** deterministic noise for painted strokes (no Math.random: every render is identical) */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** One shot: it starts at `from` seconds, its camera moves from `a` to `b` over the shot (up to the next shot's start, or the end), and the next shot CUTS (no blend).
   `ease`: "io" (default, gentle both ends), "lin", "out", "in". A hold is a shot whose a and b are equal. */
export type Shot = { from: number; a: Cam; b?: Cam; ease?: "io" | "lin" | "out" | "in" };
const EZ = { io: (u: number) => u * u * (3 - 2 * u), lin: (u: number) => u, out: (u: number) => 1 - (1 - u) ** 2.2, in: (u: number) => u ** 2.2 };
export function camAt(shots: Shot[], t: number, total: number): Cam {
  let i = 0; for (let k = 0; k < shots.length; k++) if (t >= shots[k].from) i = k;
  const s = shots[i], end = i + 1 < shots.length ? shots[i + 1].from : total, k = EZ[s.ease ?? "io"](clamp((t - s.from) / (end - s.from))), b = s.b ?? s.a;
  return { pos: s.a.pos.clone().lerp(b.pos, k), look: s.a.look.clone().lerp(b.look, k) };
}
