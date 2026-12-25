/* 8 s motion test of the outline version: Ibu sets a candle down, turns, sees something beside the viewer, steps back; the candle goes out.
   Everything is a pure function of time. Her body lives in house coordinates (createDapur), yaw 0 = facing the viewer. */
import * as T from "three";
import { EYE_OFF, NECK } from "./lorong.ts";
import { follow, noise, ss } from "./gerak.ts";
import type { createDapur } from "./ibu.ts";

export const LONG = 8, OUT = 7.15;
export const SAID_IBU = [{ at: 0.9, until: 2.2, say: "Nah, ketemu, Ka." }, { at: 4.75, until: 6.2, say: "Ka... itu siapa?" }];
type Fall = [number, number, number, number, number]; // from, to, x, z, yaw of the body the foot steps under
const SIDE = 0.085, START: Fall = [-2, -2, 0.03, -3.9, Math.PI];
/** left, right: where each foot lands */
export const FALLS: Fall[][] = [
  [START, [2.42, 2.82, 0.09, -3.5, 0.9], [3.24, 3.62, -0.02, -3.29, -0.02], [5.72, 6.12, 0.03, -3.52, -0.2]],
  [START, [2.0, 2.4, -0.03, -3.78, 1.6], [2.84, 3.22, 0, -3.36, 0.2], [3.68, 3.95, -0.03, -3.27, -0.06], [6.2, 6.55, 0.05, -3.5, -0.14]],
];
/** foot i (0 her left): place, height, yaw, how far through a swing (0 on the floor) */
export const footAt = (i: number, t: number) => { const f = FALLS[i]; let k = 0; while (k + 1 < f.length && f[k + 1][0] <= t) k++; const s = i ? -SIDE : SIDE, on = (a: Fall) => [a[2] + s * Math.cos(a[4]), a[3] - s * Math.sin(a[4]), a[4] + (i ? -0.13 : 0.13)], b = on(f[k]), a = k ? on(f[k - 1]) : b, u = T.MathUtils.clamp((t - f[k][0]) / Math.max(0.01, f[k][1] - f[k][0]), 0, 1), e = u * u * (3 - 2 * u), yaw = a[2] + (b[2] - a[2]) * e, wide = (i ? -0.05 : 0.05) * Math.sin(Math.PI * u); return { x: a[0] + (b[0] - a[0]) * e + wide * Math.cos(yaw), z: a[1] + (b[1] - a[1]) * e - wide * Math.sin(yaw), yaw, u: u < 1 ? u : 0 }; };
const over = (f: (t: number) => number, t: number, w: number) => { let s = 0; for (let i = 0; i < 9; i++) s += f(t + ((i - 4) / 4) * w); return s / 9; };
const mid = (k: "x" | "z" | "yaw") => (t: number) => over((u) => (footAt(0, u)[k] + footAt(1, u)[k]) / 2, t, 0.16), hipX = mid("x"), hipZ = mid("z"), hipYaw = mid("yaw");
// her head, in the world: yaw, pitch (down +), roll. It leads the body, then stays on the thing to the viewer's left
const HEAD = follow(0.85, [Math.PI - 0.35, 0.42, 0.03], [[1.75, 6, 2.2, 0.2, 0], [2.1, 6, 1.0, 0.08, 0.02], [2.6, 6, 0.03, 0.05, 0.05], [3.95, 5, 0.04, 0.03, 0.1], [4.4, 7, -0.34, 0.2, -0.05], [5.65, 9, -0.38, 0.12, -0.09], [6.7, 5, -0.36, 0.2, -0.05]]);
// chest: extra lean (forward +), roll; then each hand in the chest's own frame: x, y, z (her left, her right)
const CHEST = follow(0.9, [0.16, 0], [[1.3, 5, 0.03, 0], [3.9, 4, 0.02, 0.025], [4.5, 6, 0.05, 0.01], [5.62, 9, -0.09, 0], [6.6, 5, -0.03, 0.01]]);
const LH = follow(0.8, [0.2, 0.86, 0.2], [[1.6, 6, 0.235, 0.8, 0.03], [5.75, 9, 0.24, 0.86, 0.02], [6.5, 6, 0.235, 0.81, 0.04]]), RH = follow(0.8, [-0.25, 0.94, 0.33], [[1.05, 6, -0.22, 1.0, 0.22], [1.6, 6, -0.235, 0.81, 0.04], [5.35, 6, -0.04, 1.13, 0.17]]);
// the one who films: yaw, pitch
const GAZE = follow(0.8, [0.02, -0.5], [[0.35, 7, 0, -0.36], [2.3, 5, 0.015, -0.33], [6.35, 4, 0.3, -0.5], [7.27, 12, 0.02, -0.28]]), TURN = follow(0.95, [0, 0], [[6.45, 3, 0.14, 0], [7.35, 8, 0.02, 0]]);
const walk = (t: number) => 0.76 * (t < 1.1 ? 1.35 - t : t < 1.6 ? (1.6 - t) ** 2 : 0);
/** 1 while the flame stands still; her dress moves the air */
export const flameAt = (t: number) => { const gust = 0.55 * Math.exp(-(((t - 2.45) / 0.3) ** 2)) + 0.4 * Math.exp(-(((t - 5.95) / 0.22) ** 2)) + 0.75 * ss(t, 6.75, OUT); return { k: t >= OUT ? 0 : (1 - 0.55 * gust * (0.75 + 0.25 * noise(t * 7, 61))) * (1 + 0.05 * noise(t * 5, 60)), lean: gust * (0.7 + 0.3 * noise(t * 6, 62)) + 0.05 * noise(t * 2, 63) }; };

const Y = new T.Vector3(0, 1, 0), V = (x: number, y: number, z: number) => new T.Vector3(x, y, z);
const bone = (m: T.Object3D, a: T.Vector3, b: T.Vector3) => { m.position.copy(a); m.quaternion.setFromUnitVectors(Y, b.clone().sub(a).normalize()); };
/** the elbow or knee between a and b, bent towards pole; also how far b is out of reach */
const joint = (a: T.Vector3, b: T.Vector3, la: number, lb: number, pole: T.Vector3) => { const d = b.clone().sub(a), l = d.length(), n = Math.min(l, la + lb - 0.001), x = (la * la - lb * lb + n * n) / (2 * n); d.normalize(); const side = pole.clone().addScaledVector(d, -pole.dot(d)).normalize(); return { p: a.clone().addScaledVector(d, x).addScaledVector(side, Math.sqrt(Math.max(0, la * la - x * x))), far: Math.max(0, l - la - lb) }; };

/** how the one who films stands and moves: where the neck is, where the eyes aim; returns nothing, sets the camera and both arms */
export function you(s: ReturnType<typeof createDapur>, cam: T.PerspectiveCamera, t: number, m: { z: number; pace: number; yaw: number; pitch: number; turn: number; fear: number; start: number; back: number }) {
  const { z, pace, fear } = m, d = -z / 1.1, mine = Math.sin(t * 2 * Math.PI * 0.45);
  const neck = V(0.024 * pace * Math.sin(2 * Math.PI * (d + 0.07)) + 0.01 * noise(t * 0.45, 1), NECK[1] - 0.018 * pace * Math.cos(4 * Math.PI * (d + 0.02)) + 0.004 * mine - 0.02 * m.start, z + NECK[2] + m.back + 0.008 * noise(t * 0.4, 2));
  cam.rotation.set(m.pitch + 0.006 * pace * Math.cos(4 * Math.PI * (d + 0.02)) + 0.012 * noise(t * 0.7, 3) + (0.005 * noise(t * 2.3, 4) + 0.0016 * noise(t * 8, 5)) * 1.6 * fear, m.yaw - 0.008 * pace * Math.sin(2 * Math.PI * (d + 0.07)) + 0.014 * noise(t * 0.6, 6) + 0.008 * fear * noise(t * 2, 7), 0.02 + 0.012 * pace * Math.sin(2 * Math.PI * d) + 0.01 * noise(t * 0.55, 9), "YXZ"); cam.position.set(...EYE_OFF).applyEuler(cam.rotation).add(neck); cam.updateMatrixWorld();
  s.arms.position.copy(neck); s.arms.rotation.set(0, m.turn, 0); const sw = pace * Math.sin(2 * Math.PI * (d + 0.3)), tr = 0.0016 * fear;
  s.left.position.set(-0.24 + tr * noise(t * 9, 11), -0.27 + 0.02 * Math.abs(sw) + 0.004 * mine, -0.42 - 0.06 * sw); s.left.rotation.set(0.2 + 0.12 * sw + 0.03 * noise(t * 1.3, 13), -0.3 + 0.03 * noise(t * 1.1, 14), 0.35 + 0.04 * noise(t * 0.9, 15), "YXZ");
  s.right.position.set(0.25 + tr * noise(t * 9, 16), -0.27 + 0.004 * mine + tr * noise(t * 10, 17), -0.4 + 0.025 * sw); s.right.rotation.set(-0.62 + 0.016 * noise(t * 2, 18) + 0.03 * sw, 0.5 + 0.018 * noise(t * 1.8, 19), 0.12, "YXZ");
}

/** her whole body at t; returns how far a limb is out of reach and both feet */
export function ibuAt(s: ReturnType<typeof createDapur>, t: number) {
  const b = s.body!, L = footAt(0, t), R = footAt(1, t), yaw = hipYaw(t), breath = Math.sin(t * 2 * Math.PI * (t > 5 ? 0.42 : 0.27)), swing = Math.max(Math.sin(Math.PI * L.u), Math.sin(Math.PI * R.u));
  // hips over the foot that carries, a little lower while one swings; the skirt trails behind the turn
  const load = over((u) => (footAt(0, u).u ? -1 : footAt(1, u).u ? 1 : 0), t, 0.12) + 0.45 * (ss(t, 3.95, 4.5) - ss(t, 5.4, 5.7)); // +: weight on her left
  b.hips.position.set(hipX(t) + 0.035 * load * Math.cos(yaw), 0.888 - 0.012 * swing + 0.002 * breath, hipZ(t) - 0.035 * load * Math.sin(yaw)); b.hips.rotation.set(0, yaw, 0.03 * load, "YXZ");
  const [lean, roll] = CHEST(t), ahead = hipYaw(t + 0.1) - yaw; b.chest.rotation.set(lean + 0.006 * breath + 0.006 * noise(t * 0.6, 40), ahead, roll - 0.045 * load + 0.006 * noise(t * 0.5, 41), "YXZ"); b.chest.scale.set(1 + 0.006 * breath, 1, 1 + 0.012 * breath);
  const [hy, hp, hr] = HEAD(t); b.neck.rotation.set(hp - lean + 0.015 * noise(t * 0.8, 42), hy - yaw - ahead + 0.02 * noise(t * 0.6, 43), hr + 0.012 * noise(t * 0.7, 44), "YXZ"); b.m.updateMatrixWorld(true);
  const local = (o: T.Object3D, v: T.Vector3) => s.ibu.worldToLocal(o.localToWorld(v)), facing = V(Math.sin(yaw), 0, Math.cos(yaw)); let far = 0;
  [L, R].forEach((f, i) => { const g = b.legs[i], sg = i ? -1 : 1, up = 0.05 * Math.sin(Math.PI * f.u), heel = f.u ? 0.5 * Math.sin(Math.PI * Math.min(1, f.u * 1.5)) * (f.u < 0.667 ? 1 : 0) : 0; g.foot.position.set(f.x, 0.004 + up + 0.11 * Math.sin(heel), f.z); g.foot.rotation.set(heel, f.yaw, 0); g.foot.updateMatrixWorld(true);
    const ankle = local(g.foot, V(0, 0.1, -0.02)), hip = local(b.hips, V(sg * 0.08, -0.06, 0)), knee = joint(hip, ankle, 0.375, 0.375, facing); far = Math.max(far, knee.far); bone(g.shin, ankle, knee.p);
    const d = b.hips.worldToLocal(s.ibu.localToWorld(knee.p.clone())).sub(V(sg * 0.08, -0.06, 0)).normalize(), k = i ? b.sr : b.sl; k.quaternion.identity().slerp(new T.Quaternion().setFromUnitVectors(V(0, -1, 0), d), 0.85).premultiply(new T.Quaternion().setFromAxisAngle(Y, T.MathUtils.clamp(0.8 * (hipYaw(t - 0.14) - yaw), -0.25, 0.25))); });
  b.m.updateMatrixWorld(true);
  [LH(t), RH(t)].forEach((h, i) => { const g = b.arms[i], sg = i ? -1 : 1, S = V(sg * 0.15, 1.212 - 0.98, -0.01), W = V(h[0] + 0.006 * noise(t * 0.8, 50 + i), h[1] - 0.98 + 0.004 * breath, h[2] + 0.03 * load * sg * (swing ? 1 : 0.2)), E = joint(S, W, 0.25, 0.22, V(sg * (0.45 + i * ss(t, 5.3, 5.7)), -0.15 - 0.35 * i * ss(t, 5.3, 5.7), -1 + 0.9 * i * ss(t, 5.3, 5.7))); far = Math.max(far, E.far); if (E.far) W.sub(S).setLength(0.469).add(S);
    const a = local(b.chest, S), e = local(b.chest, E.p.clone()), w = local(b.chest, W); bone(g.upper, e, a); bone(g.fore, w, e);
    // fingers run on from the forearm, the thumb to the front (or up when the hand is raised)
    const z = e.clone().sub(w).normalize(), out = V(sg * Math.cos(yaw), 0, -sg * Math.sin(yaw)), y = out.addScaledVector(z, -out.dot(z)).normalize(), x = y.clone().cross(z); g.hand.position.copy(w); g.hand.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x, y, z)); });
  return { far, feet: [L, R] };
}
export const flameTo = (s: ReturnType<typeof createDapur>, fl: { k: number; lean: number }) => { s.flame.visible = fl.k > 0; s.flame.scale.set(1, 0.55 + 0.45 * fl.k, 1); s.flame.rotation.z = 0.9 * fl.lean; s.light.intensity = 5.5 * fl.k; s.light.position.x = -0.02 * fl.lean; s.soft.intensity = 1.4 * fl.k; };

export function driveIbu(s: ReturnType<typeof createDapur>, cam: T.PerspectiveCamera, t: number) {
  const her = ibuAt(s, t); flameTo(s, flameAt(t));
  // you: two steps, then you stand and listen
  const [yaw0, pitch0] = GAZE(t); you(s, cam, t, { z: walk(t), pace: 1 - ss(t, 1.2, 1.6), yaw: yaw0, pitch: pitch0, turn: TURN(t)[0], fear: 0.3 + 0.6 * ss(t, 4.6, 5.6), start: Math.exp(-(((t - 7.38) / 0.12) ** 2)), back: 0.05 * ss(t, 7.25, 7.5) }); s.elbows();
  return her;
}
