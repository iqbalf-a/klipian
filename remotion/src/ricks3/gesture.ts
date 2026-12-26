/* B185: the body acts the face (a `lively` member, act.ts): each face moves both arms, the lean, the knees and the feet, with a small wind-up, an overshoot and a settle, and most keep a small
   movement going while they are held. The limbs stay plain lines. Pure functions of t; W units; written for a person who faces the screen's right (mirrored for the left). */
import type { FaceName } from "./rig.ts";
import { EASE, bump, clamp, lerp, rnd } from "./rig.ts";

type Hand = [number, number, number];   // out from the own shoulder (minus = across the body), down, elbow up 0..1
/** back = the arm away from where the person looks, front = the other; lean + = towards where they look; dip = bent knees; feet = how far apart (back, front); lift = a foot off the ground */
export type Gesture = { back: Hand; front: Hand; lean: number; dip: number; feet: [number, number]; lift: [number, number]; hop: number };
const REST: Gesture = { back: [0.13, 0.99, 0], front: [0.2, 0.94, 0], lean: 0, dip: 0, feet: [0.15, 0.2], lift: [0, 0], hop: 0 };
const osc = (s: number, hz: number) => Math.sin(2 * Math.PI * hz * s);
/** the held pose of a face, `s` seconds after it began */
function held(name: FaceName | null, s: number, seed: number, loose = false): Gesture {
  const g = (p: Partial<Gesture>): Gesture => ({ ...REST, ...p });
  if (name === "surprise") return g({ back: [0.74, -0.36 + 0.2 * clamp(s - 0.5), 0], front: [0.78, -0.48 + 0.2 * clamp(s - 0.5), 0], lean: -11, feet: [0.3, 0.24], hop: 0.11 * bump(s, 0.17, 0.13, 0.15) });
  if (name === "panic") { const o = osc(s, 3.6); return g({ back: [0.64 + 0.08 * o, -0.52 + 0.1 * o, 0], front: [0.64 - 0.08 * o, -0.52 - 0.1 * o, 0], lean: -4 + 3 * o, dip: 0.07, feet: [0.22, 0.22], lift: [0.13 * Math.max(0, o), 0.13 * Math.max(0, -o)] }); }
  if (name === "laugh") { const o = Math.abs(osc(s, 2.2)); return g({ back: [-0.1, 0.5, 0], front: [0.42, 0.72 - 0.3 * o, 0], lean: -9 + 6 * o, dip: 0.05 + 0.05 * o, feet: [0.2, 0.24] }); }
  if (name === "angry") { const o = osc(s, 4.2); return g({ back: [0.34, 0.8, 1], front: [0.58, -0.3 + 0.1 * o, 0], lean: 10 + 1.5 * o, feet: [0.27, 0.27], lift: [0, 0.24 * bump(s, 0.42, 0.14, 0.09)] }); }
  if (name === "doubt") return g({ back: [-0.3, 0.44, 0], front: [-0.27, 0.05, 0], lean: -6, feet: [0.13, 0.27], lift: [0, 0.05 * Math.max(0, osc(s, 1.7))] });
  if (name === "worried") { const o = osc(s, 2.4); return g({ back: [-0.15, 0.24 + 0.035 * o, 0], front: [-0.15, 0.27 - 0.035 * o, 0], lean: -3 + o, dip: 0.05, feet: [0.11, 0.11] }); }
  if (name === "sheepish") return g({ back: [0.3 + 0.05 * osc(s, 3.2), -0.4, 0], front: [0.24, 0.9, 0], lean: -6, dip: 0.03, feet: [0.12, 0.28] });
  if (name === "regret") return g({ back: [0.03, 1.03, 0], front: [0.07, 1.02, 0], lean: 8, dip: 0.05, feet: [0.12, 0.13] });
  if (name === "proud") return g({ back: [0.24, 0.62, 1], front: [0.24, 0.62, 1], lean: -7, dip: -0.03 * Math.max(0, osc(s, 0.6)), feet: [0.25, 0.25] });
  if (name === "smug") return g({ back: [0.24, 0.62, 1], front: [0.64, 0.2 + 0.05 * osc(s, 1.1), 0], lean: -7, feet: [0.13, 0.32] });
  // no face, or a calm one: the weight on one leg, the arms not alike, the weight moves to the other leg now and then
  if (loose) { const k = EASE.io(clamp(0.5 + 1.6 * Math.sin(s / (0.75 + 0.3 * rnd(seed * 7)) + 6 * rnd(seed * 3)))), o = Math.sin(s * 1.9 + seed); return g({ back: [lerp(0.2, 0.32, k), lerp(0.95, 0.84, k) + 0.02 * o, 0], front: [lerp(0.38, 0.24, k), lerp(0.78, 0.92, k) - 0.02 * o, 0], lean: lerp(-3, 3, k), dip: 0.09 * Math.sin(Math.PI * k), feet: [lerp(0.13, 0.27, k), lerp(0.28, 0.14, k)] }); }
  const k = EASE.io(clamp(0.5 + 2.2 * Math.sin(s / (1.5 + 0.5 * rnd(seed * 7)) + 6 * rnd(seed * 3))));
  return g({ back: [lerp(0.12, 0.2, k), lerp(1.0, 0.93, k), 0], front: [lerp(0.22, 0.13, k), lerp(0.92, 0.99, k), 0], lean: lerp(-1.6, 1.6, k), feet: [lerp(0.13, 0.23, k), lerp(0.24, 0.14, k)] });
}
const mix = (a: Gesture, b: Gesture, u: number): Gesture => { const h = (p: Hand, q: Hand): Hand => [lerp(p[0], q[0], u), lerp(p[1], q[1], u), clamp(lerp(p[2], q[2], u))]; return { back: h(a.back, b.back), front: h(a.front, b.front), lean: lerp(a.lean, b.lean, u), dip: lerp(a.dip, b.dip, u), feet: [lerp(a.feet[0], b.feet[0], u), lerp(a.feet[1], b.feet[1], u)], lift: [lerp(a.lift[0], b.lift[0], clamp(u)), lerp(a.lift[1], b.lift[1], clamp(u))], hop: lerp(a.hop, b.hop, clamp(u)) }; };
/** 0 -> a wind-up the other way -> past the pose -> the pose. Quick for a shock, slow for regret */
const SPEED: Partial<Record<FaceName, number>> = { surprise: 0.95, panic: 1.1, angry: 0.8, laugh: 0.85, regret: 2.1, sheepish: 1.2, proud: 1.25 };
function spring(s: number, k: number) { const u = s / k; if (u <= 0) return 0; if (u < 0.1) return -0.13 * EASE.out(u / 0.1); if (u < 0.3) return lerp(-0.13, 1.14, EASE.io((u - 0.1) / 0.2)); if (u < 0.46) return lerp(1.14, 0.96, EASE.io((u - 0.3) / 0.16)); if (u < 0.6) return lerp(0.96, 1, EASE.io((u - 0.46) / 0.14)); return 1; }
/** a loose person winds up further, runs further past the pose and swings back once more */
function swing(s: number, k: number) { const u = s / k; if (u <= 0) return 0; const soft = (v: number) => (1 - Math.cos(Math.PI * v)) / 2; if (u < 0.14) return -0.12 * soft(u / 0.14); if (u < 0.42) return lerp(-0.12, 1.12, soft((u - 0.14) / 0.28)); if (u >= 1.2) return 1; const d = (u - 0.42) / 0.78; return 1 + 0.12 * Math.cos(d * Math.PI * 3) * (1 - d) ** 2; }
/** the gesture at t from the face beats (sorted) of one person */
export function gestureAt(faces: { t: number; face: FaceName; dur: number }[], t: number, seed: number, tempo = 1, loose = false): Gesture {
  const ev: { t: number; face: FaceName | null }[] = [{ t: -9, face: null }];
  faces.forEach((f, i) => { ev.push({ t: f.t, face: f.face }); const n = faces[i + 1]; if (!n || n.t > f.t + f.dur + 0.05) ev.push({ t: f.t + f.dur, face: null }); });
  let i = 0; while (i + 1 < ev.length && ev[i + 1].t <= t) i++;
  const at = (j: number): Gesture => {   // a face that cuts into an unfinished move goes on from where that move is, so nothing jumps
    const e = ev[j], now = held(e.face, e.face ? t - e.t : t, seed, loose); if (!j) return now;
    const u = (loose ? swing : spring)(t - e.t, (e.face ? SPEED[e.face] ?? 1 : 1.3) * tempo); if (u === 1) return now;
    const was = at(j - 1), g = mix(was, now, u), move = Math.sin(Math.PI * clamp(u));   // a foot that changes place is lifted, never slid
    for (const f of [0, 1] as const) g.lift[f] = Math.max(g.lift[f], 0.09 * move * clamp(Math.abs(was.feet[f] - now.feet[f]) / 0.06));
    return g;
  };
  return at(i);
}
