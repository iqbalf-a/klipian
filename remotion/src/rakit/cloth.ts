/* The cloth of the "Rakit Berirama" umbrella, shared by the three style samples: one surface with three shapes (flat, draped, open) and their mix.
   Ribs, hem and rain all ask clothPoint, so nothing floats off the cloth. Pure functions of the time. */
import * as T from "three";
import { CATCH, DROP, GUST, LAUNCH, POLE, ribAt } from "./beats.ts";

export const TAU = Math.PI * 2, N = 8;
export const clamp = (x: number) => Math.min(1, Math.max(0, x)), mix = (a: number, b: number, u: number) => a + (b - a) * u;
export const smooth = (u: number) => { const c = clamp(u); return c * c * (3 - 2 * c); };
export const seg = (t: number, a: number, b: number) => clamp((t - a) / (b - a));
/** speeds up and hits exactly on `at`, then rings: 0 before, 1 at the beat, a decaying overshoot after it */
export const land = (t: number, at: number, run = 0.13) => (t < at ? seg(t, at - run, at) ** 2 : 1 + 0.2 * Math.exp(-6 * (t - at)) * Math.sin(20 * (t - at)));
export const ring = (t: number, at: number, amp: number) => (t < at ? 0 : amp * Math.exp(-7 * (t - at)) * Math.sin(24 * (t - at)));
export const key = (t: number, ks: [number, number][]) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t < ks[i][0]) return mix(ks[i - 1][1], ks[i][1], smooth(seg(t, ks[i - 1][0], ks[i][0]))); return ks[ks.length - 1][1]; };

export const PX = 0.32, TOP = 4.35, HOLD = 3.02;                             // the pole's x, its top, the height of the hands that hold the cloth
export const ORDER = [0, 4, 2, 6, 1, 5, 3, 7];                              // the ribs open opposite one another

export type Cloth = { cx: number; lift: number; held: number; sag: number; hold: number; r0: number; top: number; len: number; flare: number; open: number[]; flip: number; flutter: number };
export function clothAt(t: number): Cloth {
  const open = Array.from({ length: N }, (_, k) => land(t, ribAt(ORDER.indexOf(k)))), fly = seg(t, LAUNCH, CATCH);
  const toPole = land(t, POLE), ghost = seg(t, DROP - 0.16, DROP) ** 2;
  return {
    cx: t < LAUNCH ? PX * clamp(toPole) : PX * (1 - smooth(fly)) + 0.35 * Math.sin(fly * Math.PI), lift: 1.15 * Math.sin(Math.PI * smooth(fly)) * (t < LAUNCH ? 0 : 1),
    held: t < POLE ? 1 - ghost : smooth(seg(t, LAUNCH, LAUNCH + 0.45)),
    sag: t < POLE ? key(t, [[0, 0.3], [1.3, 0.38]]) : 0.3 + ring(t, CATCH, 0.25), hold: HOLD - (t < POLE ? key(t, [[0.5, 0], [1.3, 0.17]]) : 0),
    r0: mix(0.82, 0.13, clamp(toPole)), top: mix(2.52, TOP, toPole), len: mix(1.35, 1.7, clamp(toPole)), flare: mix(0.32, 0.5, clamp(toPole)),
    open: t < LAUNCH ? open : open.map(() => 1), flip: land(t, GUST + 0.18, 0.12), flutter: seg(t, GUST - 0.4, GUST) * (1 - smooth(seg(t, CATCH - 0.2, CATCH + 0.2))),
  };
}
export function clothPoint(c: Cloth, r: number, th: number, t: number, out: T.Vector3): T.Vector3 {
  const f = ((th / TAU) * N + N) % N, k = Math.floor(f) % N, o = mix(c.open[k], c.open[(k + 1) % N], f - Math.floor(f)), cs = Math.cos(th), sn = Math.sin(th);
  const cap = clamp(r / 0.35) * (Math.PI / 2), down = clamp((r - 0.35) / 0.65), fold = 1 + 0.2 * down * Math.cos(N * th);
  const dr = c.r0 * Math.sin(cap) + c.flare * down * fold, dy = c.top - c.r0 * (1 - Math.cos(cap)) - c.len * down;
  const a = r * 1.12, sc = Math.sin(f * Math.PI) ** 2;              // the scallop between two ribs
  const or = 1.85 * (Math.sin(a) / Math.sin(1.12)) * (1 - 0.09 * r * r * sc), fall = 1.3 * ((1 - Math.cos(a)) / (1 - Math.cos(1.12))), oy = TOP - fall * mix(1, -0.5, c.flip) + 0.1 * r * r * sc * (1 - 2 * clamp(c.flip));
  const R = mix(dr, or, o), Y = mix(dy, oy, o);
  const wave = Math.sin(TAU * t * 1.5 + r * 5 + cs * 2) * 0.05 + Math.sin(TAU * t * 2.5 + th * 3) * 0.035;
  const hx = cs * r * 1.42, hz = sn * r * 1.2, hy = c.hold - c.sag * (1 - r * r) - 0.55 * r * r * sn * sn + 0.035 * r * Math.sin(TAU * t * 0.5 + th * 5);
  return out.set(c.cx + mix(cs * R, hx, c.held), mix(Y, hy, c.held) + c.lift + wave * c.flutter * (0.3 + r) * 1.6, mix(sn * R, hz, c.held));
}

/** a tube through points that change every frame */
export class Tube {
  mesh: T.Mesh;
  constructor(mat: T.Material, private radius: number, private closed = false) { this.mesh = new T.Mesh(new T.BufferGeometry(), mat); this.mesh.castShadow = true; }
  set(ps: T.Vector3[]) { this.mesh.geometry.dispose(); this.mesh.geometry = new T.TubeGeometry(new T.CatmullRomCurve3(ps, this.closed), ps.length * 2, this.radius, 8, this.closed); }
}

