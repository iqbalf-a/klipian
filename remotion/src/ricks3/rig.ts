/* A small rig for the flat Ricks person (2026-11-30). Everything is a pure function of time t (seconds, from the Remotion frame), so every frame renders on its own.
   Units: W = the head width (0.5 m in the set). Arm coordinates are (out, down) from the shoulder like Pose.lArm, leg coordinates are (x, y) from the hip centre like Pose.leg.
   What is here: easings with overshoot, keyframe tracks, 2-bone IK for arms (a hand stays on an object) and legs (planted feet), a walk cycle whose root travel equals the
   planted-foot travel (no sliding), crouch and hop helpers, a talk mouth driven by word timing, blinks, glances and weight shifts for the people who do not act, and the
   rules from out/ricks-ref/measured-section.md `## Motion`: hold long then burst, anticipation, overshoot and settle, hips then head then hands, curved limbs. */
import type { Face, Leg, Person } from "./draw.ts";

export const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;

// ---------- easing: in, out, in-out, overshoot ---------------------------------------------------------------------------------------
export type Ease = "lin" | "io" | "in" | "out" | "back" | "hold" | "snap";
export const EASE: Record<Ease, (u: number) => number> = {
  lin: (u) => u, in: (u) => u * u * u, out: (u) => 1 - Math.pow(1 - u, 3), io: (u) => (u < 0.5 ? 4 * u * u * u : 1 - Math.pow(-2 * u + 2, 3) / 2),
  back: (u) => { const c = 1.9; return 1 + (c + 1) * Math.pow(u - 1, 3) + c * Math.pow(u - 1, 2); },   // runs past 1 by about 9 % and settles
  hold: (u) => (u < 1 ? 0 : 1), snap: (u) => 1 - Math.pow(1 - u, 5),
};
/** A key: [time, values, ease used to ARRIVE at these values]. Before the first key the first values hold, after the last the last values hold. */
export type Key = [number, number[], Ease?];
export function kf(keys: Key[], t: number): number[] {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) if (t <= keys[i][0]) { const [t0, a] = keys[i - 1], [t1, b, e = "io"] = keys[i], u = EASE[e]((t - t0) / (t1 - t0)); return a.map((v, k) => lerp(v, b[k], u)); }
  return keys[keys.length - 1][1];
}
export const kf1 = (keys: [number, number, Ease?][], t: number) => kf(keys.map(([a, b, e]) => [a, [b], e] as Key), t)[0];
/** the same value `d` seconds earlier: the follow-through trick (the head lags the body, the hat lags the head) */
export const lag = (f: (t: number) => number, t: number, d: number) => f(t - d);

// ---------- 2-bone IK -----------------------------------------------------------------------------------------------------------------
export const ARM = [0.56, 0.5] as const, LEG = [0.6, 0.6] as const;
/** target (tx, ty) from the root joint; returns [elbowX, elbowY, handX, handY]. The target is clamped to the reach, so a pointing arm is straight. `pick` chooses the bend. */
export function ik2(tx: number, ty: number, [L1, L2]: readonly [number, number], pick: (ex: number, ey: number) => number): [number, number, number, number] {
  let d = Math.hypot(tx, ty) || 1e-6; const max = L1 + L2 - 0.02, min = Math.abs(L1 - L2) + 0.03; const dd = clamp(d, min, max); tx *= dd / d; ty *= dd / d; d = dd;
  const a = (L1 * L1 - L2 * L2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, L1 * L1 - a * a)), ux = tx / d, uy = ty / d;
  const c1: [number, number] = [ux * a - uy * h, uy * a + ux * h], c2: [number, number] = [ux * a + uy * h, uy * a - ux * h];
  const e = pick(c1[0], c1[1]) >= pick(c2[0], c2[1]) ? c1 : c2; return [e[0], e[1], tx, ty];
}
/** an arm to a hand target (out, down) from the shoulder: the elbow drops and goes out (up = true: the elbow goes up, for a raised arm) */
export const armTo = (out: number, down: number, up = false): [number, number, number, number] => ik2(out, down, ARM, (ex, ey) => (up ? -ey : ey * 1 + ex * 0.5));
/** a leg to a foot target (fx, fy) from the hip centre; the knee goes towards `kd` (+1 right, -1 left on the screen). `s` = -1 left leg, +1 right leg */
export function legTo(s: number, fx: number, fy: number, kd: number): Leg {
  const hx = s * 0.16, r = ik2(fx - hx, fy, LEG, (ex) => ex * kd); return [hx + r[0], r[1], fx, fy];
}
/** a leg seen from the FRONT (standing, crouching, a hop): a bent knee goes toward the camera, so it reads as a shorter leg with the knee only a little outward,
    never the bow legs "( )" that a sideways IK gives (ian 2026-12-04: "kaki karakter kenapa bengkok oval, tidak normal posturnya") */
export function legFront(s: number, fx: number, fy: number): Leg {
  const hx = s * 0.16, bend = clamp(1 - Math.hypot(fx - hx, fy) / (LEG[0] + LEG[1]), 0, 1);
  return [(hx + fx) / 2 + s * Math.min(0.035, 0.12 * bend), fy * 0.5, fx, fy];
}

// ---------- body geometry (draw.ts: the head centre is 1.27 W above the hips, the shoulders 0.71 W above them) ----------------------------
export const BUILD_BW = { slim: 0.5, normal: 0.56, round: 0.66 };
/** an arm that reaches a WORLD point: root = the figure's x (m), hipY = the hip height above the ground (m), lean = the body lean (deg). Metres in, an arm tuple (W) out. */
export function reachWorld(p: Person, side: -1 | 1, rootX: number, hipY: number, lean: number, tx: number, ty: number, up = false, W = 0.5, breathing = 0) {
  const a = (lean * Math.PI) / 180, rx = (tx - rootX) / W, ry = (hipY - ty) / W, lx = (rx * Math.cos(a) + ry * Math.sin(a)) / (1 + 0.012 * breathing), ly = (-rx * Math.sin(a) + ry * Math.cos(a)) / (1 + 0.03 * breathing);
  const sx = side * 0.4 * BUILD_BW[p.build], sy = -0.71;
  const x = side * (lx - sx), y = ly - sy;
  if (up) return armTo(x, y, true);
  // A grip in front can project right over the shoulder. A planar solver
  // switches between two opposite elbows there. Give the arm some depth
  // as it folds, then project the outward/downward elbow onto the card.
  const [upper, lower] = ARM, reach = upper + lower - 0.02;
  const scale = reach / Math.max(reach, Math.hypot(x, y));
  const hx = x * scale, hy = y * scale, flat2 = hx * hx + hy * hy;
  const hz = 0.65 * Math.sqrt((reach + 0.01) ** 2 - flat2);
  const d2 = flat2 + hz * hz;
  const along = (upper ** 2 - lower ** 2 + d2) / (2 * d2);
  const dot = (0.8 * hx + hy) / d2;
  const ex = 0.8 - dot * hx, ey = 1 - dot * hy;
  const bend = Math.sqrt(upper ** 2 - along ** 2 * d2) / Math.hypot(ex, ey, dot * hz);
  return [along * hx + bend * ex, along * hy + bend * ey, hx, hy] as [number, number, number, number];
}

// ---------- the walk ------------------------------------------------------------------------------------------------------------------
export const STEP = 1.1;   // the default step length in W: the root travels S (= STEP) W per half cycle; `S` can be set per walk so a walk of any length ends on a whole half cycle
export type Walk = { legs: [Leg, Leg]; drop: number; armSwing: number; bobLean: number };
/** phase in cycles (A = the left leg): at phase 0.25 + k/2 both feet are under the hip (the rest pose). `dir` = +1 walks to the screen right. `ramp` 0..1 scales the foot lift (so the walk starts and stops on the ground). */
export function walkPose(phase: number, dir: number, ramp = 1, S = STEP, lateral = 1): Walk {
  const foot = (u0: number) => { const u = ((u0 % 1) + 1) % 1; if (u < 0.5) return { x: dir * (S / 2) * (1 - 4 * u), lift: 0, st: Math.abs(1 - 4 * u) * (S / 2) }; const v = (u - 0.5) / 0.5; return { x: dir * (-S / 2 + S * EASE.io(v)), lift: 0.26 * Math.sin(Math.PI * v) * ramp, st: -1 }; };
  const A = foot(phase), B = foot(phase + 0.5), stance = A.st >= 0 ? A : B;
  // Seen head-on, the hips still descend at contact even when the
  // projected stride is zero. Rise as the moving foot passes the support.
  const hh = Math.sqrt(Math.max(0.5, 1.14 * 1.14 - stance.st * stance.st))
    - 0.045 * (1 - lateral) * Math.cos(2 * Math.PI * phase) ** 2 * ramp;
  // Project the bend too. A knee pointing at the camera shortens the
  // visible leg instead of buckling left or right as the camera crosses.
  const leg = (side: number, f: typeof A): Leg => {
    const x = f.x + side * 0.16, y = hh - f.lift;
    const front = legFront(side, x, y), profile = legTo(side, x, y, dir);
    // The support leg carries the weight almost straight. The knee
    // comes forward as the heel clears the ground.
    const bend = lateral * ramp * lerp(0.48, 0.76, clamp(f.lift / 0.26));
    return [lerp(front[0], profile[0], bend), lerp(front[1], profile[1], bend), x, y];
  };
  return { legs: [leg(-1, A), leg(1, B)], drop: 1.2 - hh, armSwing: Math.cos(2 * Math.PI * phase), bobLean: dir * lateral * 3 };
}

/** B211: a run starts and ends over a planted foot. Ease velocity only on
 * launch and braking, keeping the middle strides at a steady cadence. */
export function runProgress(u: number, duration: number) {
  const edge = Math.min(0.22, 0.14 / duration);
  const t = Math.min(u, 1 - u);
  const distance = (t < edge ? t * t / (2 * edge) : t - edge / 2) / (1 - edge);
  return u < 0.5 ? distance : 1 - distance;
}

/** q counts steps, with alternating support at integer q. The ground moves
 * exactly one step per unit q. A shoe counteracts that travel until toe-off. */
export function runPose(q: number, steps: number, step: number, travel: number, weight: number) {
  const contact = 0.32, lateral = Math.abs(travel);
  const smooth = (t: number) => t * t * (3 - 2 * t);
  const foot = (side: number) => {
    const phase = (q + (side === 1 ? 1 : 0)) % 2;
    // The two lanes overlap in profile. Change lanes only in the air,
    // preserving the wide stance at the first and last contact.
    const lane = (index: number) => side * (index <= 0 || index >= steps ? 0.16 : 0.16 - 0.12 * lateral);
    if (phase <= contact || phase >= 2 - contact) {
      const at = Math.round(q);
      return { x: (at - q) * step * travel + lane(at), lift: 0 };
    }
    const v = (phase - contact) / (2 - 2 * contact), arc = Math.sin(Math.PI * v);
    // The heel folds back under the thigh before the knee drives forward.
    const from = Math.round(q - phase), u = smooth(v);
    const x = (step * (2 * u - phase) - 0.27 * arc * arc) * travel + lerp(lane(from), lane(from + 2), u);
    const lift = arc * (0.55 + 0.16 * Math.cos(Math.PI * v));
    // The first and last swing cover half a cycle. Start and end at rest.
    const edge = Math.min(q, steps - q);
    if (edge >= 0.5) return { x, lift };
    const k = smooth(2 * edge);
    return { x: lerp(side * 0.16 + (q < 0.5 ? -edge : edge) * step * travel, x, k), lift: lift * k };
  };
  const left = foot(-1), right = foot(1), flight = Math.min(left.lift, right.lift);
  const bounce = Math.cos(2 * Math.PI * q);
  const hip = lerp(1.14, 1.005 - 0.075 * bounce, weight);
  const leg = (s: number, f: typeof left): Leg => {
    const x = f.x, y = hip - f.lift;
    const front = legFront(s, x, y), profile = legTo(s, x, y, Math.sign(travel) || 1);
    const bend = lateral * weight * lerp(0.58, 0.94, clamp(f.lift / 0.44));
    return [lerp(front[0], profile[0], bend), lerp(front[1], profile[1], bend), x, y];
  };
  return {
    legs: [leg(-1, left), leg(1, right)] as [Leg, Leg],
    drop: 1.2 - hip + flight, flight, weight,
    armSwing: -Math.sin(Math.PI * q), bobLean: travel * (16 + 2 * bounce),
  };
}

/** Pump from the shoulder with a bent elbow. Local X is mirrored by drawBody.
 * A carried object stays ahead of the torso while the free hand drives. */
export function runArm(side: number, swing: number, travel: number, carrying: boolean) {
  const drive = side * swing * (carrying ? 0.26 : 1);
  const upper = ((carrying ? -4 : -27) + 54 * drive) * Math.PI / 180;
  const fore = (71 + 43 * drive) * Math.PI / 180;
  const reach = side * travel, depth = 1 - Math.abs(travel);
  const ex = -0.09 + depth * 0.4 + reach * ARM[0] * Math.sin(upper);
  const ey = ARM[0] * Math.cos(upper);
  return [ex, ey, ex + reach * ARM[1] * Math.sin(fore) - depth * (0.2 + 0.19 * drive),
    ey + ARM[1] * Math.cos(fore) - 0.08 * depth * drive];
}

/** a slow breath, -1..1: one cycle every 3.6 to 4.6 s with its own phase per person, so a cast never breathes together */
export const breath = (t: number, seed: number) => Math.sin((2 * Math.PI * t) / (3.6 + rnd(seed * 37)) + 6.28 * rnd(seed * 41));

/** blends two arms (shoulder-local [elbowX, elbowY, handX, handY]) by w: the hand travels on an arc (out from the body) and the arm is solved again, so the bones keep
    their length and the elbow stays on the side it was on. A plain lerp of the four numbers moved the hand on a straight line and shrank the arm mid-move. */
export function blendArm(a: readonly number[], b: readonly number[], w: number): number[] {
  if (w <= 0) return [...a]; if (w >= 1) return [...b];
  const d = Math.hypot(b[2] - a[2], b[3] - a[3]), arc = 0.22 * d * Math.sin(Math.PI * w), hx = lerp(a[2], b[2], w) + arc, hy = lerp(a[3], b[3], w) - 0.5 * arc;
  const ex = lerp(a[0], b[0], w), ey = lerp(a[1], b[1], w);
  return ik2(hx, hy, ARM, (x, y) => -Math.hypot(x - ex, y - ey));
}

// ---------- faces ---------------------------------------------------------------------------------------------------------------------
const base = (): Face => ({ eyeL: "dot", eyeR: "dot", lidL: 0, lidR: 0, tiltL: 0, tiltR: 0, browL: { angle: 0, lift: 0 }, browR: { angle: 0, lift: 0 }, mouth: { shape: "line", x: 0.02 }, look: { x: 0, y: 0 }, turn: 0, tilt: 0 });
export const FACE = {
  neutral: base,
  focus: (): Face => ({ ...base(), browL: { angle: 9, lift: -0.01 }, browR: { angle: 9, lift: -0.01 }, mouth: { shape: "line", x: 0.02, tilt: 3 } }),
  talk: (): Face => ({ ...base(), browL: { angle: -4, lift: 0.03 }, browR: { angle: -4, lift: 0.03 } }),
  laugh: (): Face => ({ ...base(), eyeL: "arc", eyeR: "arc", browL: { angle: -8, lift: 0.06 }, browR: { angle: -8, lift: 0.06 }, mouth: { shape: "grin", x: 0 } }),
  surprise: (): Face => ({ ...base(), eyeL: "ring", eyeR: "ring", browL: { angle: -10, lift: 0.09 }, browR: { angle: -10, lift: 0.09 }, mouth: { shape: "o", x: 0 } }),
  panic: (): Face => ({ ...base(), eyeL: "wide", eyeR: "wide", browL: { angle: -16, lift: 0.02 }, browR: { angle: -16, lift: 0.02 }, mouth: { shape: "E", x: 0.02, tilt: 180 }, sweat: true }),
  // the reacting faces, drawn for a person who faces the screen's right (act.ts mirrors them for the left): they stay readable in a talk (their brows hold) and ease in and out
  smug: (): Face => ({ ...base(), lidL: 0.42, lidR: 0.42, browL: { angle: -4, lift: 0.02 }, browR: { angle: -14, lift: 0.09 }, mouth: { shape: "smirk", x: 0.06, tilt: -8 }, look: { x: 0.5, y: 0 }, tilt: -5 }),
  doubt: (): Face => ({ ...base(), eyeL: "bar", lidL: 0.45, browL: { angle: 13, lift: -0.02 }, browR: { angle: -14, lift: 0.09 }, mouth: { shape: "line", x: 0.06, tilt: 9 }, look: { x: 0.6, y: 0 }, tilt: 6 }),
  worried: (): Face => ({ ...base(), browL: { angle: -20, lift: 0.05 }, browR: { angle: -20, lift: 0.05 }, mouth: { shape: "E", x: 0.02, tilt: 180 }, look: { x: 0, y: 0.3 }, sweat: true }),   // upside down: the corners drop, the plain E reads as a grin
  angry: (): Face => ({ ...base(), lidL: 0.2, lidR: 0.2, browL: { angle: 22, lift: -0.03 }, browR: { angle: 22, lift: -0.03 }, mouth: { shape: "talk", x: 0.02 } }),   // "talk", not "shout": the shout mouth runs past the chin
  sheepish: (): Face => ({ ...base(), lidL: 0.15, lidR: 0.15, browL: { angle: -18, lift: 0.05 }, browR: { angle: -18, lift: 0.05 }, mouth: { shape: "smirk", x: 0.02, tilt: -4 }, look: { x: -0.7, y: 0.5 }, tilt: 7, sweat: true }),
  regret: (): Face => ({ ...base(), lidL: 0.4, lidR: 0.4, browL: { angle: -22, lift: 0.03 }, browR: { angle: -22, lift: 0.03 }, mouth: { shape: "line", x: 0.02, tilt: -6 }, look: { x: 0, y: 0.8 }, tilt: 5 }),
  proud: (): Face => ({ ...base(), eyeL: "arc", eyeR: "arc", browL: { angle: -8, lift: 0.05 }, browR: { angle: -8, lift: 0.05 }, mouth: { shape: "smirk", x: 0.03, tilt: -5 }, tilt: -5 }),
};
export type FaceName = keyof typeof FACE;
/** the reacting faces: the first five keep their old behaviour so the older videos render the same */
export const MOODS: FaceName[] = ["smug", "doubt", "worried", "angry", "sheepish", "regret", "proud"];
export const MOOD_EASE = 0.12;   // seconds (3 to 4 frames) for the brows, lids, look and tilt; the eye and mouth shapes change at once
const mixBrow = (a: Face["browL"], b: Face["browL"], u: number) => ({ angle: lerp(a.angle, b.angle, u), lift: lerp(a.lift, b.lift, u) });
/** b's shapes with the brows, lids, look and tilt a share u of the way from a to b */
export const mixFace = (a: Face, b: Face, u: number): Face => ({ ...b, lidL: lerp(a.lidL, b.lidL, u), lidR: lerp(a.lidR, b.lidR, u), browL: mixBrow(a.browL, b.browL, u), browR: mixBrow(a.browR, b.browR, u), look: { x: lerp(a.look.x, b.look.x, u), y: lerp(a.look.y, b.look.y, u) }, tilt: lerp(a.tilt ?? 0, b.tilt ?? 0, u) });
/** the same face for a person who faces the other way: a sly look stays on the person it is for, an averted one stays averted */
export const mirrorFace = (f: Face): Face => ({ ...f, eyeL: f.eyeR, eyeR: f.eyeL, lidL: f.lidR, lidR: f.lidL, browL: f.browR, browR: f.browL, mouth: { ...f.mouth, x: -f.mouth.x, tilt: -(f.mouth.tilt ?? 0) }, look: { x: -f.look.x, y: f.look.y }, tilt: -(f.tilt ?? 0) });
/** a blink = 2 frames at 15 fps (0.13 s): ring, dot and arc eyes become a line */
export function withBlink(f: Face, on: boolean): Face { return on && f.eyeL !== "arc" ? { ...f, eyeL: "line", eyeR: "line" } : f; }

/** B97: the mouth shape of one word at u (0..1 through the word): the word is split into its vowel groups, each gets an equal slice and the shape of its vowel
    (a: open, i/e: wide with both teeth, o: round, u: small round); a closing consonant (m, b, p) before the vowel shuts the lips for the first 30 % of its slice */
export function visemeOf(word: string, u: number): Face["mouth"]["shape"] {
  const w = word.toLowerCase(), groups = [...w.matchAll(/[aiueo]+/g)]; if (!groups.length) return "line";
  const k = Math.min(groups.length - 1, Math.floor(u * groups.length)), g = groups[k], local = u * groups.length - k, before = w[(g.index ?? 0) - 1] ?? "";
  if ("mbp".includes(before) && before && local < 0.3) return "line";
  const v = g[0][0]; return v === "a" ? "talk" : v === "o" ? "o" : v === "u" ? "U" : "E";
}
/** words: [start, end] seconds, or [start, end, text] (B97: then the shape follows the vowels); accents: the stressed syllable times. Between words the mouth is shut;
    without the text the shape changes about every 0.15 s (4-6 changes per second). */
export function mouthAt(t: number, words: ([number, number] | [number, number, string])[], seed = 0): Face["mouth"] {
  for (let i = 0; i < words.length; i++) { const [a, b] = words[i], text = words[i][2]; if (t >= a && t < b) { if (text) return { shape: visemeOf(text, (t - a) / Math.max(0.01, b - a)), x: 0.01 }; const k = Math.floor((t - a) / 0.15), shapes: Face["mouth"]["shape"][] = ["talk", "o", "E", "talk", "U", "shout"], sh = shapes[Math.floor(rnd(seed + i * 7 + k) * shapes.length)]; return { shape: k % 3 === 2 ? "line" : sh, x: 0.01 }; } }
  return { shape: "line", x: 0.02 };
}
/** a smooth bump: 0 -> 1 -> 0 around time c with a rise of `a` s and a fall of `b` s (used for a nod or a hand accent at a stressed word) */
export const bump = (t: number, c: number, a = 0.08, b = 0.22) => (t < c - a ? 0 : t < c ? EASE.out((t - (c - a)) / a) : t < c + b ? 1 - EASE.io((t - c) / b) : 0);

// ---------- people who do not act: blink, glance, weight shift, nothing loops --------------------------------------------------------------
export type Idle = { blink: boolean; look: { x: number; y: number }; tilt: number; lean: number; headTurn: number };
// every k near t (the first ~19 s are unchanged); fixed counts (k < 6) left everyone frozen after about 19 s (ian 2026-12-04: "sangat kaku")
const near = (t: number, period: number) => { const k0 = Math.max(0, Math.floor(t / period) - 2); return [k0, k0 + 1, k0 + 2, k0 + 3]; };
export function idle(t: number, seed: number): Idle {
  let blink = false; for (const k of near(t, 3.3)) { const tb = k * 3.3 + 0.8 + 1.7 * rnd(seed * 13 + k); if (t >= tb && t < tb + 0.13) blink = true; }
  let look = { x: 0, y: 0 }, tilt = 0, headTurn = 0; for (const k of near(t, 5.1)) { const tg = k * 5.1 + 1.4 + 2 * rnd(seed * 17 + k), d = rnd(seed * 19 + k) > 0.5 ? 1 : -1; if (t >= tg && t < tg + 0.8) { const u = bump(t, tg + 0.25, 0.18, 0.55); look = { x: 0.8 * d * u, y: 0.1 * u }; headTurn = 0.28 * d * u; tilt = 3 * d * u; } }
  let lean = 0; for (const k of near(t, 6.2)) { const tw = k * 6.2 + 2.2 + 2 * rnd(seed * 23 + k), d = rnd(seed * 29 + k) > 0.5 ? 1 : -1; lean += d * 2 * bump(t, tw + 0.4, 0.5, 0.9); }
  return { blink, look, tilt, lean, headTurn };
}
