/* B115 the pure numbers of the hyperbole kit (hyper.tsx draws, this times and moves; node can test it): the camera's shake and punch, the hit-stop, the flight
   path, and anime timing "on twos". */
import * as THREE from "three";
import type { Cam } from "./core.ts";

type P3 = [number, number, number];
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);

/** anime effects are drawn on twos: an effect's time held 2 video frames (15 drawings a second at 30 fps), so it snaps from drawing to drawing like cels */
export const twos = (t: number, fps = 15) => Math.floor(t * fps + 1e-6) / fps;
/** on twos counted from an effect's own start, so its first drawing is exactly at `at` (never a drawing early, which would hide it on the hit) */
export const twosFrom = (t: number, at: number, fps = 15) => at + twos(t - at, fps);

/** a camera hit: `amp` = the jitter (a share of the camera's distance to its target, at most 12 cm), `punch` = a jab toward the target (a share of that
    distance, 0.08 to 0.15: in at once, back out over `dur`), `dur` the whole hit */
export type Shake = { t: number; amp?: number; dur?: number; punch?: number };
/** the camera moved by every hit running at t: a fast, decaying jitter of the whole view and a punch in toward what it looks at */
export function shakeCam(cam: Cam, shakes: Shake[] | undefined, t: number): Cam {
  if (!shakes?.length) return cam;
  const d = cam.pos.distanceTo(cam.look), off = new THREE.Vector3(); let jab = 0;
  for (const s of shakes) {
    const dt = t - s.t, dur = s.dur ?? 0.5; if (dt < 0 || dt >= dur) continue;
    const e = Math.min(0.12, (s.amp ?? 0.012) * d) * (1 - dt / dur) ** 2;   // at most 12 cm: a shake, never a new framing
    off.x += e * (0.7 * Math.sin(dt * 61 + 1.3) + 0.3 * Math.sin(dt * 113 + 4.1));
    off.y += 0.6 * e * (0.7 * Math.sin(dt * 71 + 2.9) + 0.3 * Math.sin(dt * 131 + 0.7));
    if (s.punch) jab += s.punch * (dt < 0.05 ? dt / 0.05 : (1 - (dt - 0.05) / (dur - 0.05)) ** 2);
  }
  if (!off.lengthSq() && !jab) return cam;
  const pos = cam.pos.clone().lerp(cam.look, Math.min(0.3, jab)).add(off); pos.y = Math.max(pos.y, Math.min(cam.pos.y, 0.15));   // a low camera never shakes into the ground
  return { ...cam, pos, look: cam.look.clone().add(off.multiplyScalar(0.6)) };   // keeps the lens (fov) and the framing tags
}

/** hit-stop: the picture freezes on the frame of a hit for `dur` s (3 to 5 frames), then goes on where the clock is (the voice never waits) */
export type Hold = { t: number; dur?: number };
export const heldTime = (t: number, holds: Hold[] | undefined) => { for (const h of holds ?? []) if (t >= h.t && t < h.t + (h.dur ?? 0.12)) return h.t; return t; };

/** the path of a thing shot up from p0 at t0: `up` metres in `dur` s, faster and faster (the fly beat's curve); `back` = up and down again; `drift` = sideways metres */
export const flight = (p0: P3, up: number, t0: number, dur: number, back = false, drift: [number, number] = [0, 0]) => (t: number): P3 => {
  const u = clamp01((t - t0) / dur), h = t < t0 ? 0 : back ? up * 4 * u * (1 - u) : up * u ** 2.2, s = back ? u : u ** 2.2;
  return [p0[0] + drift[0] * s, p0[1] + h, p0[2] + drift[1] * s];
};
