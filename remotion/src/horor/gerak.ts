/* What happens in the 10 s test, for both looks: walk, a knock on the right, a pair of sandals that was not there, the torch dies, wet steps, someone stands in them.
   Everything is a pure function of time. The picture resets in the dark at CUT, so the last frame runs on into the first. */
import * as T from "three";
import { hash } from "../blocky/lowpoly.ts";
import { EYE_OFF, NECK, createLorong } from "./lorong.ts";

export const LOOP = 10, CUT = 9.72;
/** story time: after CUT it is already the next round (-0.28 .. 0) */
export const story = (t: number) => (t >= CUT ? t - LOOP : t);
/** the moments the sound must hit too (scripts/hororVideo.mjs) */
export const AT = { steps: [0.18, 0.9, 1.62, 2.38, 2.72], knocks: [2.62, 2.8, 2.98], rattle: [3.15, 3.8], creak: [4.5, 5.75], flicker: 5.9, off: 6.3, taps: [6.54, 6.84], slaps: [6.38, 6.56, 6.73, 6.9], on: 7, blink: [8.08, 8.2], seen: 8.45, die: 9.38, back: -0.22 };

/** what the one with the camera whispers: [from, to in ucapan.wav, moment in the story, dB, words on screen until]. No line once someone stands there */
export const SAID: { cut: [number, number]; at: number; db: number; say?: string[]; until?: number }[] = [
  { cut: [0, 0.88], at: 0, db: 0, say: ["Kata Ibu kos..."], until: 1.1 }, { cut: [1.8, 3.25], at: 1.1, db: 1, say: ["jangan hitung", "sandalnya."], until: 2.6 },
  { cut: [5.53, 6.08], at: 4.65, db: 4, say: ["Tadi..."], until: 5.25 }, { cut: [6.55, 7.55], at: 5.25, db: 0, say: ["nggak ada."], until: 6.28 },
  { cut: [9.86, 10.6], at: 6.33, db: 1, say: ["Nyala, dong..."], until: 7.1 }, { cut: [8.55, 9.5], at: 7.25, db: 11 },
];

export const ss = (t: number, a: number, b: number) => T.MathUtils.smootherstep(t, a, b), hump = (t: number, a: number, b: number) => (t > a && t < b ? Math.sin((Math.PI * (t - a)) / (b - a)) : 0);
/** smooth noise, about -1..1: no beat the eye can learn, unlike sums of sines */
export const noise = (t: number, k: number) => { const i = Math.floor(t), f = t - i, u = f * f * (3 - 2 * f), h = (n: number) => hash(n + 400, k, 17) * 2 - 1; return h(i) + (h(i + 1) - h(i)) * u; };
/** goals that a mass follows: [when, speed, ...values]. It starts softly, passes the goal a little and settles, as a head or an arm does */
const RATE = 480, FROM = -1.2;
export const follow = (damp: number, start: number[], keys: number[][], end = LOOP) => { const n = Math.ceil((end - FROM) * RATE), rows: number[][] = [], x = [...start], v = start.map(() => 0), g = [...start]; let goal = start, w = 8, k = 0; for (let i = 0; i <= n; i++) { rows.push([...x]); const t = FROM + i / RATE; while (k < keys.length && keys[k][0] <= t) { [, w] = keys[k]; goal = keys[k].slice(2); k++; } for (let j = 0; j < x.length; j++) { g[j] += (goal[j] - g[j]) * (w * 2.6) / RATE; v[j] += (w * w * (g[j] - x[j]) - 2 * damp * w * v[j]) / RATE; x[j] += v[j] / RATE; } }
  return (t: number) => { const p = T.MathUtils.clamp((t - FROM) * RATE, 0, n - 1), i = Math.floor(p), f = p - i; return rows[i].map((a, j) => a + (rows[i + 1][j] - a) * f); }; };

// where the eyes want to go: when, speed, yaw, pitch. The body turns after the head and less, the torch comes last
const FLOOR = [0.02, -0.66], GAZE = [[0.75, 7, 0.1, -0.44], [1.55, 6, -0.07, -0.42], [2.76, 13, -0.52, -0.33], [3.3, 9, -0.47, -0.25], [3.95, 9, 0.08, -0.38], [4.42, 9, 0.18, -0.66], [5.2, 8, 0.29, -0.3], [6.36, 9, -0.05, -0.62], [6.98, 14, 0.2, -0.32], [7.5, 7, 0.12, -0.5], [8.06, 13, 0.01, -0.84], [8.76, 11, 0, -0.27]];
const later = (d: number, slow: number, k: number) => GAZE.map(([a, w, y, p]) => [a + d, w * slow, y * k, p]);
const head = follow(0.78, FLOOR, GAZE), chest = follow(0.95, [0.01, 0], later(0.07, 0.6, 0.55)), beam = follow(0.62, FLOOR, later(0.05, 0.95, 1));
// left hand from the neck: x, y, z, pitch, yaw, roll (thumb up), curl
const LEFT = follow(0.7, [-0.23, -0.29, -0.4, 0.1, -0.2, 0.5, 0.35], [[2.72, 13, -0.15, -0.2, -0.36, 0.45, -0.35, 0.7, 0.6], [3.9, 6, -0.22, -0.26, -0.42, 0.2, -0.2, 0.45, 0.1], [5.3, 9, -0.2, -0.2, -0.42, 0.5, -0.1, 0.4, -0.1], [6.3, 11, -0.07, -0.25, -0.38, -0.1, -0.7, 1, 0.1], [6.98, 14, -0.25, -0.25, -0.4, 0.6, 0.1, 0.35, -0.1], [7.6, 6, -0.22, -0.21, -0.4, 0.5, -0.1, 0.4, 0.2], [8.36, 14, -0.17, -0.2, -0.33, 0.8, -0.15, 0.45, 0.7]]);
// right hand from the neck: x, y, z. It comes in to be hit when the torch dies
const RIGHT = follow(0.8, [0.18, -0.27, -0.43], [[2.72, 12, 0.17, -0.23, -0.38], [3.9, 7, 0.18, -0.26, -0.43], [6.3, 10, 0.1, -0.26, -0.33], [6.95, 11, 0.18, -0.25, -0.43], [8.4, 14, 0.17, -0.22, -0.37]]);
const walkZ = (t: number) => (t < 2.2 ? 0.76 * (2.45 - t) : t < 2.7 ? 0.19 * (1 - (t - 2.2) / 0.5) ** 2 : 0);
export const torch = (t: number) => { const n = hash(Math.floor(t * 24), 3, 5), A = AT; return t < A.back ? 0 : t < A.back + 0.12 ? 0.35 + 0.4 * n : t > A.die ? 0 : t > A.die - 0.24 ? (n > 0.45 ? 0.9 : 0.12) : t > A.blink[0] && t < A.blink[1] ? 0 : t > A.on ? 0.95 + 0.05 * n : t > A.off ? Math.max(...A.taps.map((a) => (t >= a && t < a + 0.075 ? 0.4 : 0))) : t > A.flicker ? (n > 0.5 ? 0.85 : 0.2) : 0.95 + 0.05 * n; };
/** the eye of the camera has to get used to light that comes back */
export const glare = (t: number) => 1 + [AT.back, AT.on, AT.blink[1]].reduce((s, a) => s + (t >= a ? 1.1 * Math.exp(-(t - a) / 0.13) : 0), 0);

export function drive(s: ReturnType<typeof createLorong>, cam: T.PerspectiveCamera, t: number, nervous: number) {
  const z = walkZ(t), pace = 1 - ss(t, 2.3, 2.75), d = -z / 1.1, fear = 0.35 + 0.65 * ss(t, 4.3, 4.6) + 0.9 * ss(t, 8.4, 8.5), sh = nervous * fear;
  const jolt = 0.05 * hump(t, 2.6, 2.95) + 0.06 * ss(t, 5.5, 5.75) - 0.03 * ss(t, 6, 6.3) + 0.05 * ss(t, 7.05, 7.25) + 0.09 * ss(t, 8.42, 8.62), breath = Math.sin(t * 2 * Math.PI * (t > 7 ? 0.8 : 0.5));
  const land = AT.steps.reduce((a, k) => a + (t > k ? Math.exp(-(t - k) / 0.07) * Math.sin((t - k) * 34) : 0), 0), startle = hump(t, 2.64, 2.9) + 1.3 * hump(t, 8.42, 8.72);
  // the trunk: weight goes over the foot that stands, drops after each heel, leans when you look down
  const [yaw0, pitch0] = head(t), [body] = chest(t), lean = 0.14 * Math.max(0, -pitch0 - 0.45);
  const neck = new T.Vector3(0.024 * pace * Math.sin(2 * Math.PI * (d + 0.07)) + 0.01 * noise(t * 0.45, 1), NECK[1] - 0.018 * pace * Math.cos(4 * Math.PI * (d + 0.02)) - 0.006 * land + 0.004 * breath - 0.3 * lean - 0.022 * startle, z + NECK[2] + jolt - lean + 0.008 * noise(t * 0.4, 2));
  // the head: keeps its aim while the trunk bobs, drifts, shivers a little; the eye swings round the neck
  const pitch = pitch0 + 0.006 * pace * Math.cos(4 * Math.PI * (d + 0.02)) - 0.007 * land + 0.012 * noise(t * 0.7, 3) + (0.005 * noise(t * 2.3, 4) + 0.0016 * noise(t * 8, 5)) * sh - 0.02 * startle, yaw = yaw0 - 0.008 * pace * Math.sin(2 * Math.PI * (d + 0.07)) + 0.014 * noise(t * 0.6, 6) + (0.005 * noise(t * 2, 7) + 0.0016 * noise(t * 8, 8)) * sh;
  cam.rotation.set(pitch, yaw, 0.01 + 0.012 * pace * Math.sin(2 * Math.PI * d) + 0.12 * (yaw0 - body) + 0.01 * noise(t * 0.55, 9) + 0.003 * noise(t * 2.6, 10) * sh, "YXZ"); cam.position.set(...EYE_OFF).applyEuler(cam.rotation).add(neck); cam.updateMatrixWorld();
  // the arms hang from the trunk, not from the head
  s.arms.position.copy(neck); s.arms.rotation.set(0, body, 0); s.arms.updateMatrixWorld();
  const [ay, ap] = beam(t); s.feet.position.set(0, 0.7, neck.z - 0.3); // closer things get less light, or the wall and the pale feet burn out
  s.power(torch(t) * (1 - 0.45 * ss(-ap, 0.42, 0.7)) * (1 - 0.68 * ss(-ay, 0.1, 0.6) - 0.4 * ss(t, 8.2, 8.4) - 0.2 * ss(t, 6.95, 7.1) * (1 - ss(t, 8.2, 8.4)))); s.feet.intensity *= 1.7 + 0.5 * ss(-ap, 0.42, 0.7);
  const swing = pace * Math.sin(2 * Math.PI * (d + 0.3)), tr = 0.0016 * fear, h = LEFT(t), r = RIGHT(t), tap = AT.taps.reduce((a, k) => a + hump(t, k - 0.1, k + 0.12), 0), hit = AT.taps.reduce((a, k) => a + hump(t, k, k + 0.14), 0);
  s.left.position.set(h[0] + 0.1 * tap + tr * noise(t * 9, 11), h[1] + 0.02 * Math.abs(swing) + 0.004 * breath - 0.003 * land + tr * noise(t * 10, 12), h[2] - 0.07 * swing); s.left.rotation.set(h[3] + 0.14 * swing + 0.03 * noise(t * 1.3, 13), h[4] + 0.03 * noise(t * 1.1, 14) - 0.25 * tap, h[5] + 0.04 * noise(t * 0.9, 15), "YXZ");
  for (let f = 0; f < 5; f++) { const c = h[6] + 0.08 * noise(t * 1.2, f + 20) + 0.03 * fear * noise(t * 9, f + 30), k = f === 4 ? 0.35 : 1; s.palm.bend(f, 0, c * 0.7 * k + 0.04 * noise(t, f + 40)); s.palm.bend(f, 1, c * k); s.palm.bend(f, 2, c * 0.7 * k); }
  // the torch points at what you look at, a moment late; the hand swings round the elbow to get there
  s.right.position.set(r[0] - 0.12 * (ay - body) + 0.012 * hit + tr * noise(t * 9, 16), r[1] + 0.12 * (ap + 0.42) - 0.012 * hit + 0.004 * breath - 0.004 * land + tr * noise(t * 10, 17), r[2] + 0.025 * swing);
  const aim = s.arms.worldToLocal(new T.Vector3(0, 0, -2.6).applyEuler(new T.Euler(ap + 0.05, ay, 0, "YXZ")).add(cam.position)).sub(s.right.position); s.right.rotation.set(Math.atan2(aim.y, Math.hypot(aim.x, aim.z)) + 0.014 * noise(t * 2, 18) * (1 + fear) - 0.05 * hit, Math.atan2(-aim.x, -aim.z) + 0.016 * noise(t * 1.8, 19) * (1 + fear), 0.12 + 0.02 * swing, "YXZ");
  const wrists = s.elbows();
  // the feet: heel down in front of the hip, planted while the body passes over, rolled off the ball, swung forward
  const feet = [0.07, 0.57].map((o, i) => { const p = (((d + o) % 1) + 1) % 1, q = Math.max(0, (p - 0.6) / 0.4), e = q * q * (3 - 2 * q), rel = q ? 0.32 - 0.66 * e : -0.34 + 1.1 * p, k = ss(t, 2.4, 2.72), go = 1 - k, at = z + NECK[2] + (i ? rel + (-0.02 - rel) * k : t > 2.349 ? -0.34 - z + walkZ(2.349) : rel); s.step(i, 0.07 * Math.sin(Math.PI * q) * go + (i ? 0.03 * hump(t, 2.4, 2.72) : 0), at, (0.26 * ss(q, 0.45, 0.9) + (q ? 0 : 0.26 * (1 - ss(p, 0, 0.07)))) * go, (q ? 0.55 * (1 - ss(q, 0, 0.6)) : 0.55 * ss(p, 0.4, 0.6)) * go, neck.x, z + NECK[2] + jolt * 0.4); return at; });
  // what is not you
  s.knock.rotation.y = t > AT.rattle[0] && t < AT.rattle[1] ? -0.022 * Math.abs(Math.sin(t * 38)) * hash(Math.floor(t * 9), 1, 2) : -0.006 * AT.knocks.reduce((a, k) => a + hump(t, k, k + 0.07), 0);
  s.hinge.rotation.y = 0.26 * ss(t, AT.creak[0], AT.creak[1]) + 0.36 * ss(t, 6.4, 6.9); s.hinge.userData.hole.visible = s.hinge.rotation.y > 0.015;
  const near = t > 6.6, there = t > 3.4; s.pair.forEach((p, i) => { p.visible = there; if (near) { p.position.set(i ? 0.09 : -0.09, 0, -1.56); p.rotation.y = Math.PI; } else { p.position.set(i ? -0.27 : -0.4, 0, i ? -1.76 : -1.72); p.rotation.y = Math.PI - (i ? 0.2 : 0.32); } });
  s.wet.visible = near; s.ghost.visible = t > 8.14; s.ghost.position.set(0, 0, -1.56 + 0.03 * ss(t, 9, 9.3)); s.ghost.rotation.y = Math.PI; s.stare.visible = t > 8.98; s.sheet.visible = t < 8.14; s.sheet.rotation.y = 0.12 * Math.sin(t * 0.9);
  const slip = ss(t, 7.82, 8.06); s.reach.visible = t > 6.6 && t < 8.1; s.reach.position.set(-0.62 - 0.3 * slip, 1.32, -2.5 - 0.06 * slip); s.eyes.visible = s.reach.visible && !(t > 7.5 && t < 7.6);
  for (let f = 0; f < 4; f++) { const drum = 0.55 * hump(t, 7.3 + (3 - f) * 0.075, 7.46 + (3 - f) * 0.075); s.claws.bend(f, 0, -drum + 0.25 * slip); s.claws.bend(f, 1, 0.2 * drum); }
  return { wrists, feet };
}
