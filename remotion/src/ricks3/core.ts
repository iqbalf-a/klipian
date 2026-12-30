/* ricks3 kit core: the small shared pieces (no import from the old src/ricks/kit.tsx, which stays as it is for the old videos).
   V = a Vector3, CAST = the three.js layer of the flat people, painted = a canvas texture, Shots = a shot list with cuts. */
import * as THREE from "three";
import { clamp } from "./rig.ts";

export const V = (x: number, y: number, z: number) => new THREE.Vector3(x, y, z);
export const CAST = 1;
export type Size = "aerial" | "wide" | "medium" | "close" | "insert";
export type Angle = "eye" | "low" | "high" | "top" | "threeq";
export type Cam = { pos: THREE.Vector3; look: THREE.Vector3; size?: Size; angle?: Angle; /** the vertical lens angle in degrees (default 40; set it with lens(), B117) */ fov?: number };
/** B104: how much a person's upright card is stretched in height so it is not squashed when the camera looks down (or up) at it: 1 / cos of the angle
 *  from the chest to the camera, at most 2 (60 degrees; steeper shots keep people small, B86). An upright card stretched like this looks on screen
 *  like a card leaning back to face the camera, but it keeps standing on its spot, so a counter in front still hides it and a wall behind never cuts it. */
export const cardStretch = (cam: Cam, x: number, soleY: number, z: number, W: number) =>
  Math.min(2, 1 / Math.cos(Math.atan2(Math.abs(cam.pos.y - (soleY + 1.5 * W)), Math.hypot(cam.pos.x - x, cam.pos.z - z))));
/** B104: elevation as seen by this actor, independent of the shot label.
 * The upright plane still cancels lens foreshortening. Inside the drawing
 * project the torso and legs about the soles, leaving the skull round.
 * A bent pose lowers the plane origin by drop*W, so cancel the extra
 * displacement of the ankles from the outer plane's stretch as well. */
export function personView(cam: Cam, x: number, sole: number, z: number, W: number, drop: number) {
  const stretch = cardStretch(cam, x, sole - drop * W, z, W);
  const above = cam.pos.y - (sole + (2.47 - drop) * W);
  const pitch = clamp(Math.atan2(above, Math.hypot(cam.pos.x - x, cam.pos.z - z)) / (Math.PI / 3));
  const height = 1 - 0.22 * pitch;
  const offset = (2.54 - drop) * (1 - height) + drop * (1 - 1 / stretch);
  return { pitch, height, offset, stretch };
}
/** a canvas painted by `draw`, as a repeating sRGB texture */
export function painted(w: number, h: number, draw: (c: CanvasRenderingContext2D) => void, rx = 1, ry = 1): THREE.CanvasTexture {
  const cv = document.createElement("canvas"); cv.width = w; cv.height = h; draw(cv.getContext("2d")!);
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(rx, ry); t.anisotropy = 8; return t;
}
/** a remainder that also runs through negative time (B191: the loop's scene plays the seconds before 0) */
export const mod = (v: number, n: number) => { const r = v % n; return r < 0 ? r + n : r; };
/** deterministic noise for painted strokes (no Math.random: every render is identical) */
export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };

/** One shot: it starts at `from` seconds, its camera moves from `a` to `b` over the shot (up to the next shot's start, or the end), and the next shot CUTS (no blend).
   `glide` (B189): no cut, the camera travels from the last shot's end to `a` in this many seconds, then moves a to b (the settle).
   `ease`: "io" (default, gentle both ends), "lin", "out", "in". A hold is a shot whose a and b are equal. */
export type Shot = { from: number; a: Cam; b?: Cam; ease?: "io" | "lin" | "out" | "in"; glide?: number; target?: string; size?: Size; angle?: Angle; /** B212: a very big face on purpose (at most two in a video) */ peak?: true };   // target = the word or thing the voice names (B86)
const EZ = { io: (u: number) => u * u * (3 - 2 * u), lin: (u: number) => u, out: (u: number) => 1 - (1 - u) ** 2.2, in: (u: number) => u ** 2.2 };
export function camAt(shots: Shot[], t: number, total: number): Cam {
  let i = 0; for (let k = 0; k < shots.length; k++) if (t >= shots[k].from) i = k;
  const s = shots[i], end = i + 1 < shots.length ? shots[i + 1].from : total, g = i ? s.glide ?? 0 : 0, gliding = g > 0 && t - s.from < g, prev = shots[i - 1];
  const a = gliding ? prev.b ?? prev.a : s.a, b = gliding ? s.a : s.b ?? s.a, k = gliding ? EZ.io((t - s.from) / g) : EZ[s.ease ?? "io"](clamp((t - s.from - g) / (end - s.from - g)));
  return { pos: a.pos.clone().lerp(b.pos, k), look: a.look.clone().lerp(b.look, k), ...(a.fov ?? b.fov ? { fov: (a.fov ?? 40) + ((b.fov ?? a.fov ?? 40) - (a.fov ?? 40)) * k } : {}) };
}

/* B86: a shot written as intent. `target` is a world point (the soles of a person, the base of a prop) or { pos, h } with h = its height in metres (a person 1.7);
   the camera is placed from the height and the 1080 x 1920 frame (fov 40: 0.728 d high, 0.409 d wide at distance d), looking at the target's visual centre.
   size: aerial (the target is 12 % of the frame height), wide (26 %), medium (head 24 % of the width), close (head 38 % of the width), insert (the object ~70 % of the height).
   angle: eye, low (camera under the chest, looking up), high (35 deg down), top (82 deg down), threeq (10 deg and 30 deg round). opts.side = degrees round the target (0 = in front, + to the right),
   opts.w = the object's width in metres (an insert never crops it). The same numbers are in klipian/pack_check.py (`frame_cam`): change both together. */
export const FRAME = { aerial: 11.5, wide: 5.2, medium: 3.0, close: 1.9, insert: 2.0 } as const;
const ELEV = { eye: 3, low: -18, high: 35, top: 82, threeq: 10 } as const;
export function frame(target: THREE.Vector3 | { pos: THREE.Vector3; h?: number }, size: Size, angle: Angle, opts: { side?: number; w?: number } = {}): Cam {
  const pos = target instanceof THREE.Vector3 ? target : target.pos, h = target instanceof THREE.Vector3 ? 1.7 : target.h ?? 1.7;
  const cy = size === "close" ? 0.75 * h : size === "insert" ? 0.5 * h : 0.55 * h;   // a close-up looks at the head, an insert at the middle of the object
  let d = h * FRAME[size]; if (opts.w) d = Math.max(d, opts.w / (0.409 * 0.8));
  const e = ((size === "aerial" ? Math.max(ELEV[angle], 25) : ELEV[angle]) * Math.PI) / 180, az = ((opts.side ?? (angle === "threeq" ? 30 : 0)) * Math.PI) / 180;
  const look = pos.clone().add(V(0, cy, 0)), p = look.clone().add(V(Math.sin(az) * Math.cos(e), Math.sin(e), Math.cos(az) * Math.cos(e)).multiplyScalar(d));
  p.y = Math.max(p.y, 0.12);   // never under the floor
  return { pos: p, look, size, angle };
}
/** the camera swung `deg` degrees round its look-at point (a short orbit: 30 at most) */
export const orbit = (c: Cam, deg: number): Cam => ({ ...c, pos: c.pos.clone().sub(c.look).applyAxisAngle(V(0, 1, 0), (deg * Math.PI) / 180).add(c.look) });
/** the same camera turned to look at `look` (a tilt or pan inside one shot: face to hands, person to the object on the table) */
export const tiltTo = (c: Cam, look: THREE.Vector3): Cam => ({ ...c, look: look.clone() });
/** the camera moved the fraction `f` of the way to its look-at point (a push-in, f > 0) or away from it (a pull-back, f < 0) */
export const dolly = (c: Cam, f: number): Cam => ({ ...c, pos: c.pos.clone().lerp(c.look, f) });
/** B117: the same camera through another lens, `fov` degrees high (default 40): a wide establishing shot of a long place (a road, a field, a yard) takes 55 to 65 */
export const lens = (c: Cam, fov: number): Cam => ({ ...c, fov });
/** B159: how far a house's roof overhangs its walls (rumah.tsx); scripts/ricks3Frames.mts reads houses with it */
export const EAVES = 0.5;
