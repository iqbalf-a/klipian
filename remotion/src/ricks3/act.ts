/* ricks3 kit, acting: a cast and a track of BEATS per person, evaluated as a pure function of t (seconds, from the Remotion frame).
   A beat is one thing a person does, from time `t`. The kit turns the beats into the pose, the face and the place, with the rules of out/ricks-ref/measured-section.md `## Motion`
   built in: hold then burst, anticipation, overshoot and settle, the head and the hat lag the body, planted feet, bent limbs, blinks and weight shifts when nothing else happens.

     const cast = makeCast([{ name: "ani", person: ANI, at: [2, 1.2] }, ...], { ani: [ {t: 0, walk: [0.8, 1.2], dur: 3}, {t: 3, attend: "budi"}, {t: 3.4, point: [0.3, 0.4, 0.1], dur: 1.4}, ... ] });
     cast.actors(t)   -> Actor[]  (what Billboard draws)

   Beats (t = start in seconds; a name as a target means that person's chest, a [x, y, z] is a world point in metres, a function is a moving point):
     { t, run: [x, z], dur, prop? }                 run to (x, z) with a push-off, flight and braking steps. An optional prop is held for this beat.
     { t, walk: [x, z], dur }                       walk to (x, z) in a straight line: planted feet, arm swing, bounce, the stride is fitted so the walk ends on a whole half cycle
     { t, attend: target | null, amt? }              turn the body and the head to the target (the speaker to the listener, the listeners to the speaker), until the next attend
     { t, glance: target, dur }                     look at the target for `dur` s, then back to the previous attend
     { t, stance: "rest"|"chest"|"listen"|"hip", hand?: "l"|"r" }   what the hand(s) do when nothing else asks (the default is rest; a hand never hangs straight in an acted line: use chest/listen/hip)
     { t, point: target, dur, hand?, lean?, dip? }  anticipate (pull back), thrust at the target with an overshoot, hold `dur` s, release; the body leans `lean` degrees (default 22) to it and the knees dip `dip` m (default 0.12) so the arm really gets there
     { t, operate: { grip, gripL?, lean, height, bob?, stance?, carry? }, dur }   a repeating job with both hands on a moving point: grip(t) = world point (gripL(t): the left hand's own point, e.g. both hands over the ears, B116), lean(t) = degrees, height(t) = hip height in W, bob(t) = the signal the head follows a beat later; fades in and out over 0.4 s
     { t, talk: [[a, b], ...], accents?, beats?, lift?, seed? }     the mouth on the word times (a mouth shape every ~0.15 s), a nod + brow lift + lean on each accent, a free-hand beat at `beats` (default: the accents), the prop hand lifts at `lift`
     { t, face: "laugh"|"surprise"|"focus"|"talk"|"neutral", dur }   a face state held for dur s (and 0.45 s of grin after a laugh)
     { t, face: "smug"|"doubt"|"worried"|"angry"|"sheepish"|"regret"|"proud", dur }   a reacting face: eases in and out over 0.12 s, turns with the person, keeps its brows while they talk.
                                                    Of two face beats that overlap the FIRST in the list wins; a hop laughs over it unless laugh: false
     { t, hop: n, dur, laugh? }                     n hops in dur s (a squash before and after each, arms up with an overshoot, a laugh face)
     { t, lean: deg }                               an extra base lean from t on (eased 0.3 s)
     { t, fly: metres, dur, back? }                 B115 hyperbole: a crouch (0.3 s before t), then shot up `metres` in `dur` s, faster and faster, arms up, hair flying, a
                                                    surprised face; it stays up there (gone into the sky) unless `back`: then up and down in `dur` s and a landing squash
     { t, body: "crouch"|"sit"|"stoop"|"fall", dur, seat?, lean? }   B118: the hips drop and the knees bend, held `dur` s, then back up in 0.35 s (standing still only):
                                                    crouch = down on the heels, knees out, leaning (default 14 degrees) to what it attends; stoop = bent over (32 degrees);
                                                    sit = on a seat `seat` m high (default 0.45; 0 = on the ground, knees up); fall = knocked back off the feet in 0.3 s
                                                    (arms up, surprised), landing sitting on the ground with a squash. A chair someone sits in is not one of their SOLIDS */
import type { Face, Person, Pose } from "./draw.ts";
import { personView, type Cam } from "./core.ts";
import { gestureAt } from "./gesture.ts";
import { roleProblems } from "./roles.ts";
import { faceProblems } from "./faces.ts";
import type { Leg } from "./draw.ts";
import { FACE, MOODS, MOOD_EASE, armTo, blendArm, breath, bump, clamp, idle, kf1, legFront, legTo, lerp, mirrorFace, mixFace, mouthAt, reachWorld, type FaceName, rnd, runArm, runPose, runProgress, walkPose, withBlink, STEP } from "./rig.ts";

export type Pt = [number, number, number];
export type Target = Pt | string | ((t: number) => Pt);
type Hand = "l" | "r";
type Stance = "rest" | "chest" | "listen" | "hip";
export type Beat =
  | { t: number; run: [number, number]; dur: number; prop?: Member["prop"] }
  | { t: number; walk: [number, number]; dur: number }
  | { t: number; attend: Target | null; amt?: number }
  | { t: number; glance: Target; dur: number }
  | { t: number; stance: Stance; hand?: Hand }
  | { t: number; point: Target; dur: number; hand?: Hand; lean?: number; dip?: number }
  | { t: number; dur: number; operate: { grip: (t: number) => Pt; gripL?: (t: number) => Pt; lean: (t: number) => number; height: (t: number) => number; bob?: (t: number) => number; stance?: number; /** B215: a wide thing carried before the chest hides the arms, they are not drawn again in front of it */ carry?: true } }
  | { t: number; talk: ([number, number] | [number, number, string])[]; accents?: number[]; beats?: number[]; lift?: number[]; seed?: number }
  | { t: number; face: FaceName; dur: number }
  | { t: number; hop: number; dur: number; laugh?: boolean }
  | { t: number; lean: number }
  | { t: number; fly: number; dur: number; back?: boolean }
  | { t: number; body: BodyKind; dur: number; seat?: number; lean?: number };
export type BodyKind = "crouch" | "sit" | "stoop" | "fall";
export type Member = { /** the body acts the face, the weight shifts, the limbs trail and settle (gesture.ts) */ lively?: boolean; /** with lively: head and body lean as one line, the hips go the other way, the knees give, the parts move one after the other, also while the hands work */ loose?: boolean; name: string; person: Person; at: [number, number]; W?: number; seed?: number; tempo?: number; prop?: { hand: Hand; kind: NonNullable<Pose["prop"]> } };
export type Actor = { key: string; person: Person; W: number; x: number; y: number; z: number; face: Face; pose: Pose; drop: number; near?: Pt; crossed?: Hand[]; /** the reacting face it wears (for ricks3Review) */ mood?: FaceName };
/** B160: how far (in W) past the body's middle a hand's own grip (an operate with gripL: each hand its own point) may pull it before its arm crosses the chest; one shared grip (both hands on a hoe) may */
export const CROSS = 0.15;

/** the walk cycle cannot keep up above this (B64): a longer walk needs more seconds, never a faster walk */
export const WALK_MAX = 1.1, RUN_MAX = 2.6;
/** B107: the footprint on the ground (metres, x from..to, z from..to) of a thing nobody may stand in or walk through: a bench, a post, a bucket, a vehicle, a wall */
export type Solid = { id: string; x: [number, number]; z: [number, number]; t?: [number, number] };   // t: only from..to seconds (a vehicle that drives in and out)
/** B107: a body on the ground is a circle of this many head widths W (the torso's half width; the billboard sweeps it as the camera turns) */
export const BODY_R = 0.45;
const REST: Record<Stance, [number, number, boolean]> = { rest: [0.14, 0.98, false], chest: [0.42, 0.66, false], listen: [0.38, 0.62, false], hip: [0.3, 0.74, true] };
const stanceArm = (s: Stance) => armTo(...REST[s]);
const sgn = (v: number) => clamp(v / 0.3, -1, 1);
/** B128: the camera's frame on the ground at (x, z): r = the screen's right, c = towards the camera (unit x, z). No camera: the old front view from +z */
export type Ground = { r: [number, number]; c: [number, number] };
export function camGround(cam: Cam | undefined, x: number, z: number): Ground {
  if (!cam) return { r: [1, 0], c: [0, 1] };
  const fx = cam.look.x - cam.pos.x, fz = cam.look.z - cam.pos.z, fl = Math.hypot(fx, fz) || 1;
  let cx = cam.pos.x - x, cz = cam.pos.z - z; if (Math.hypot(cx, cz) < 0.05) { cx = -fx; cz = -fz; }   // straight overhead: towards the camera = against its look
  const n = Math.hypot(cx, cz) || 1; return { r: [-fz / fl, fx / fl], c: [cx / n, cz / n] };
}
/** B128 (RicksClips3000: the same man is a three-quarter right from one camera and a three-quarter left from the next): how a person facing the ground
    direction (dx, dz) is drawn from this camera, -1..1, + = turned to the screen's right, 1 = the full three-quarter view. Facing away from the camera
    keeps the full turn on its side (the cast has no back view) and only goes back through 0 when nearly straight away, so a walk away never flips left-right
    from one frame to the next. 0 with no direction. */
export function screenTurn(g: Ground, dx: number, dz: number) {
  const l = Math.hypot(dx, dz); if (l < 1e-3) return 0;
  const s = (dx * g.r[0] + dz * g.r[1]) / l, front = (dx * g.c[0] + dz * g.c[1]) / l;
  return front >= 0 ? s : clamp(3 * s, -1, 1);
}
/** B118: a leg [knee x, y, foot x, y] (W from the hip centre) of a body beat, drawn SIDE-ON like RicksClips3000 (a front view of a bent knee reads as a short
    straight leg): both knees point to `side` (the screen side the person faces, +1 right), the feet on the ground (hip height hh); s = -1 left leg, +1 right */
export function bodyLeg(kind: BodyKind | "ground", side: number, s: number, hh: number): Leg {
  if (kind === "crouch") return [side * 0.5 + s * 0.05, -0.02, side * 0.1 + s * 0.08, hh];     // jongkok (a deep squat, heels flat): the hips just above the heels, the knees forward and level with the hips, the shins slanting down back to the feet under the seat
  if (kind === "stoop") return [side * 0.2 + s * 0.05, 0.5, side * 0.02 + s * 0.1, hh];        // bent over, the knees a little forward
  if (kind === "sit") return [side * 0.5 + s * 0.04, 0.06, side * 0.56 + s * 0.06, hh];        // on a chair: the thighs level forward, the shins down
  return [side * 0.5 + s * 0.04, hh - 0.3, side * 0.92 + s * 0.05, hh];                        // on the ground (and after a fall): the knees up, the feet out in front
}
/** the hands of a body beat: [forward (toward `side`), down] in W from the shoulder: on the way to the ground, hanging, on the thighs, braced behind */
const BODY_ARM: Record<BodyKind | "ground", [number, number]> = { crouch: [0.38, 0.85], stoop: [0.3, 1.0], sit: [0.32, 0.66], fall: [-0.3, 0.8], ground: [-0.3, 0.82] };

type Seg = { running: boolean; prop?: Member["prop"]; t0: number; t1: number; from: [number, number]; to: [number, number]; cycles: number; step: number };
function segsOf(m: Member, beats: Beat[]): Seg[] {
  const out: Seg[] = []; let at = m.at;
  for (const b of beats) if ("walk" in b || "run" in b) {
    const running = "run" in b, to = running ? b.run : b.walk;
    const dist = Math.hypot(to[0] - at[0], to[1] - at[1]), speed = dist / b.dur;
    const limit = running ? RUN_MAX : WALK_MAX;
    if (!(b.dur > 0) || !Number.isFinite(b.dur) || !Number.isFinite(speed) || speed > limit + 1e-9)
      throw new Error(`B64: a ${running ? "run" : "walk"} of ${speed.toFixed(2)} m/s at ${b.t} s (at most ${limit} m/s): give it ${(dist / limit).toFixed(1)} s or shorten the distance`);
    const W = m.W ?? 0.5;
    // Keep a running step short enough that the two 0.6 W leg segments can reach the ground at contact.
    const steps = running
      ? Math.max(1, Math.ceil(dist / (1.43 * W)), Math.round(3.1 * (b.dur - 0.14)))
      : Math.max(1, Math.round(dist / (STEP * W)));
    out.push({ running, prop: running ? b.prop : undefined, t0: b.t, t1: b.t + b.dur, from: at, to, cycles: steps / 2, step: dist / steps / W });
    at = to;
  }
  return out;
}

export function makeCast(members: Member[], tracks: Record<string, Beat[]>, solids?: Solid[]) {
  // B120: a person who says their role must look it (videos made before B120 give no role)
  for (const m of members) if (m.person.role) { const bad = roleProblems(m.person); if (bad.length) throw new Error(`B120: ${m.name} (${m.person.role}): ${bad.join("; ")}`); }
  // B121: in a cast that gives roles (a video made after B120), every two faces differ in at least 3 face parts
  if (members.length && members.every((m) => m.person.role)) { const bad = faceProblems(members.map((m) => [m.name, m.person])); if (bad.length) throw new Error(`B121: ${bad.join("; ")}`); }
  // B123, B124: women are rare, as in RicksClips: at most one woman (lashes) among the people who give a role, and at least two men beside her
  { const roled = members.filter((m) => m.person.role), women = roled.filter((m) => m.person.lashes); if (women.length > 1 || (women.length && 2 * women.length >= roled.length)) throw new Error(`B124: ${women.length} of the ${roled.length} people with a role are women (${women.map((m) => m.name).join(", ")}): at most one woman, with at least two men`); }
  // glance = two attend beats; everything sorted by time
  const prepared: Record<string, Beat[]> = {};
  type Aim = Extract<Beat, { attend: Target | null }>;
  const footAims: Record<string, Aim[]> = {};
  for (const m of members) {
    const raw = [...(tracks[m.name] ?? [])].sort((a, b) => a.t - b.t); let cur: Target | null = null, amt: number | undefined; const out: Beat[] = [];
    footAims[m.name] = raw.filter((b): b is Aim => "attend" in b);
    for (const b of raw) {
      if ("glance" in b) { out.push({ t: b.t, attend: b.glance }, { t: b.t + b.dur, attend: cur, amt }); }
      else { if ("attend" in b) { cur = b.attend; amt = b.amt; } out.push(b); }
    }
    prepared[m.name] = out.sort((a, b) => a.t - b.t);
  }
  const segs: Record<string, Seg[]> = {}; for (const m of members) segs[m.name] = segsOf(m, prepared[m.name]);
  const byName = Object.fromEntries(members.map((m) => [m.name, m]));

  /** where a person stands at t: x, z, and the walk state */
  function place(name: string, t: number) {
    const m = byName[name], ss = segs[name]; let x = m.at[0], z = m.at[1], walk: null | { seg: Seg; since: number; left: number; phase: number; ramp: number; v: [number, number] } = null, lastEnd = -9, lastV: [number, number] | null = null;
    for (const s of ss) {
      if (t >= s.t1) { x = s.to[0]; z = s.to[1]; lastEnd = s.t1; lastV = [s.to[0] - s.from[0], s.to[1] - s.from[1]]; continue; }
      if (t > s.t0 || (s.running && t === s.t0)) {
        const dur = s.t1 - s.t0, u = (t - s.t0) / dur;
        const e = s.running ? runProgress(u, dur) : (1 - Math.cos(Math.PI * u)) / 2;
        const phase = 0.25 + s.cycles * e;
        x = lerp(s.from[0], s.to[0], e); z = lerp(s.from[1], s.to[1], e);
        const edge = clamp(Math.min(t - s.t0, s.t1 - t) / Math.min(0.15, dur / 3));
        const ramp = s.running ? edge * edge * (3 - 2 * edge) : clamp(u / 0.04) * clamp((1 - u) / 0.06);
        walk = { seg: s, since: t - s.t0, left: s.t1 - t, phase, ramp, v: [s.to[0] - s.from[0], s.to[1] - s.from[1]] };
        break;
      }
      x = s.from[0]; z = s.from[1]; break;
    }
    return { x, z, walk, lastEnd, lastV };
  }
  // B107 (a video passes its solids; the videos made before B107 pass none and are not checked): every frame from 0 to 1 s after the last walk, nobody stands in or walks through a solid, and no two people share a spot (0.8 of their two radii)
  const rOf = (m: Member) => BODY_R * (m.W ?? 0.5), tEnd = Math.max(1, ...Object.values(segs).flat().map((s) => s.t1 + 1)), xz = (v: number[]) => `[${v.map((k) => k.toFixed(2)).join(", ")}]`;
  if (solids) for (let f = 0; f <= tEnd * 30; f++) {
    const t = f / 30, ps = members.map((m) => ({ m, p: place(m.name, t), r: rOf(m) }));
    for (const { m, p, r } of ps) for (const s of solids) {
      if (s.t && (t < s.t[0] || t > s.t[1])) continue;
      const dx = Math.max(s.x[0] - p.x, 0, p.x - s.x[1]), dz = Math.max(s.z[0] - p.z, 0, p.z - s.z[1]);
      if (Math.hypot(dx, dz) < r) throw new Error(`B107: ${m.name} ${p.walk ? "walks through" : "stands in"} ${s.id} at ${t.toFixed(2)} s (at ${xz([p.x, p.z])}, body radius ${r.toFixed(2)} m): route the walk around it (a second walk beat) or move the person or the thing`);
    }
    for (let i = 0; i < ps.length; i++) for (let j = i + 1; j < ps.length; j++) {
      const A = ps[i], B = ps[j], d = Math.hypot(A.p.x - B.p.x, A.p.z - B.p.z);
      if (d < 0.8 * (A.r + B.r)) throw new Error(`B107: ${A.m.name} and ${B.m.name} overlap at ${t.toFixed(2)} s (${d.toFixed(2)} m apart at ${xz([A.p.x, A.p.z])}): one walks through the other; stagger the walks or give them separate lanes`);
    }
  }
  const where = (tg: Target, t: number): Pt => typeof tg === "string" ? (() => { const p = place(tg, t); return [p.x, 0.95, p.z] as Pt; })() : typeof tg === "function" ? tg(t) : tg;

  /** each person's own rhythm (B83 e): the turn, stance and point timings are scaled by it; 1 = the old timing, under 1 quick, over 1 slow */
  const tempoOf = (m: Member) => m.tempo ?? 0.85 + 0.3 * rnd((m.seed ?? 1) * 31 + m.name.length);

  function state(m: Member, t: number, cam?: Cam) {
    const tp = tempoOf(m);
    const bs = prepared[m.name], W = m.W ?? 0.5, id = idle(t, m.seed ?? 1), P = place(m.name, t), walking = !!P.walk, g = camGround(cam, P.x, P.z);
    // B128: a walk is drawn as the camera sees it: its screen side, and a stride as long as its sideways part (walking at the camera steps nearly on the spot)
    const wv = P.walk ? P.walk.v : P.lastV, hw = wv ? screenTurn(g, wv[0], wv[1]) : 0, wl = wv ? Math.hypot(wv[0], wv[1]) || 1 : 1;
    // A head-on stride has no sideways travel. Project the actual path, including
    // through a camera crossing, rather than flipping a minimum-width step.
    const travel = wv ? (wv[0] * g.r[0] + wv[1] * g.r[1]) / wl : 0;
    const lat = Math.abs(travel);
    const run = P.walk?.seg.running ? runPose(2 * (P.walk.phase - 0.25), 2 * P.walk.seg.cycles, P.walk.seg.step, travel, P.walk.ramp) : null;
    const w = run ?? (P.walk ? walkPose(P.walk.phase, Math.sign(travel) || 1, P.walk.ramp, P.walk.seg.step * lat, lat) : null);
    const across = (p: Pt) => (p[0] - P.x) * g.r[0] + (p[2] - P.z) * g.r[1];   // metres to the screen's right of the person
    // ---- attend: body and head turn, blended over 0.35 s from the previous target
    const att = bs.filter((b): b is Extract<Beat, { attend: Target | null }> => "attend" in b && b.t <= t + 1e-9);
    // B128: the turn is the target's direction ON THE GROUND seen from this camera (not its world x), so a cut to another side turns the person on screen
    const hv = (b: Extract<Beat, { attend: Target | null }> | undefined) => { if (!b || b.attend === null) return { turn: 0, lx: 0, ly: 0 }; const tg = where(b.attend, t), s = screenTurn(g, tg[0] - P.x, tg[2] - P.z), down = clamp((0.62 * W * 2 + 0.55 - tg[1]) / 0.9, -0.3, 1), amt = Math.min(1, (b.amt ?? 0.75) / 0.75) * (1 - 0.6 * Math.max(0, down)); return { turn: s * amt, lx: sgn(s) * 0.9 * (1 - 0.3 * Math.max(0, down)), ly: 0.6 * down }; };
    const cur = att[att.length - 1], prev = att[att.length - 2], u = cur ? clamp((t - cur.t) / (0.35 * tp)) : 1, ue = u * u * (3 - 2 * u), a0 = hv(prev), a1 = hv(cur);
    const late = cur && m.loose ? clamp((t - cur.t - 0.12) / (0.35 * tp)) : u, bodyU = late * late * (3 - 2 * late), turnDip = m.loose && cur && Math.abs(a1.turn - a0.turn) > 0.3 ? 0.07 * Math.sin(Math.PI * clamp((t - cur.t) / (0.45 * tp))) : 0;
    const head = { turn: lerp(a0.turn, a1.turn, ue), lx: lerp(a0.lx, a1.lx, ue), ly: lerp(a0.ly, a1.ly, ue) };
    const wIn = P.walk ? clamp(P.walk.since / Math.min(0.2, (P.walk.since + P.walk.left) / 2)) : 1;
    const turnWeight = walking ? wIn * wIn * (3 - 2 * wIn) : clamp(1 - (t - P.lastEnd) / 0.35);
    const wk = walking && !m.loose && !run ? 1 : turnWeight;
    // A glance changes the eyes, not the planted feet. Use sustained attention
    // on the ground, without reducing yaw when the target is below the chin.
    const aims = footAims[m.name];
    const groundAim = (b: Aim) => {
      if (b.attend === null) return 0;
      const goal = where(b.attend, t);
      return screenTurn(g, goal[0] - P.x, goal[2] - P.z);
    };
    let planted = 0, remaining = 1;
    for (let i = aims.length - 1; i >= 0 && remaining > 0; i--) {
      const aim = aims[i];
      if (aim.t + 0.12 >= t) continue;
      const pivot = clamp((t - aim.t - 0.12) / (0.36 * tp));
      const weight = remaining * pivot * pivot * (3 - 2 * pivot);
      planted += weight * groundAim(aim);
      remaining -= weight;
    }
    // Blend from the previous heading on adjoining walk segments.
    if (P.walk && P.lastV) {
      const [dx, dz] = P.lastV;
      const prevTravel = (dx * g.r[0] + dz * g.r[1]) / (Math.hypot(dx, dz) || 1);
      planted = lerp(planted, prevTravel, clamp(1 - (t - P.walk.since - P.lastEnd) / 0.35));
    }
    const footTurn = lerp(planted, travel, turnWeight);
    const headTurn = lerp(head.turn, hw * 0.95, wk * (cur ? 0.5 : 1)), bodyTurn = lerp((m.loose ? lerp(a0.turn, a1.turn, bodyU) : head.turn) * 0.85, hw * 0.9, wk);   // B128: the body turns with the head (a capsule seen three-quarter), not a front card
    // ---- point
    let pt = 0, ptBeat: Extract<Beat, { point: Target }> | undefined;
    for (const b of bs) if ("point" in b) { const e = kf1([[b.t, 0], [b.t + 0.2 * tp, -0.4, "io"], [b.t + 0.38 * tp, 1, "back"], [b.t + Math.max(b.dur, 0.45 * tp), 1, "io"], [b.t + Math.max(b.dur, 0.45 * tp) + 0.35 * tp, 0, "io"]], t); if (Math.abs(e) > Math.abs(pt) || (e !== 0 && !ptBeat)) { pt = e; ptBeat = b; } }
    // ---- talk, face states, hop, operate
    const tk = bs.find((b): b is Extract<Beat, { talk: unknown[] }> => "talk" in b && t >= b.talk[0][0] - 0.05 && t <= b.talk[b.talk.length - 1][1] + 0.1);
    const acc = tk ? (tk.accents ?? []).reduce((mx, a) => Math.max(mx, bump(t, a, 0.07, 0.25)), 0) : 0;
    const beatH = tk ? (tk.beats ?? tk.accents ?? []).reduce((mx, c) => Math.max(mx, bump(t, c - 0.06, 0.12, 0.5)), 0) : 0, liftH = tk ? (tk.lift ?? []).reduce((mx, c) => Math.max(mx, bump(t, c, 0.12, 0.5)), 0) : 0;
    const fb = bs.find((b): b is Extract<Beat, { face: FaceName }> => "face" in b && t >= b.t && t < b.t + b.dur + (b.face === "laugh" ? 0.45 : 0));
    const hop = bs.find((b): b is Extract<Beat, { hop: number }> => "hop" in b && t >= b.t - 0.3 && t < b.t + b.dur + 0.5);
    let hy = (run?.flight ?? 0) * W, hd = 0, hair = 0, hArms = 0;
    if (hop) { const p = hop.dur / hop.hop, k = (t - hop.t) / p;
      if (t >= hop.t && t < hop.t + hop.dur) { const i = Math.floor(k), uu = k - i, amp = 1 - 0.3 * i / Math.max(1, hop.hop); if (uu < 0.6) { const a = Math.sin((Math.PI * uu) / 0.6); hy = 0.2 * amp * a; hair = a; hd = 0; } else hd = 0.2 * amp * Math.sin((Math.PI * (uu - 0.6)) / 0.4); }
      hArms = kf1([[hop.t - 0.2, 0], [hop.t + 0.12, 1, "back"], [hop.t + hop.dur - 0.2, 0.85, "io"], [hop.t + hop.dur + 0.4, 0, "io"]], t); }
    // B115 fly: overrides the hop's height, squash, hair and arms while it runs (and for good once a one-way flight has left)
    const fl = bs.filter((b): b is Extract<Beat, { fly: number }> => "fly" in b && t >= b.t - 0.35 && (!b.back || t < b.t + b.dur + 0.4)).pop();
    if (fl) {
      const u = clamp((t - fl.t) / fl.dur), land = fl.t + fl.dur;
      hy = t < fl.t ? 0 : fl.back ? fl.fly * 4 * u * (1 - u) : fl.fly * u ** 2.2;
      hd = t < fl.t ? 0.3 * Math.sin((Math.PI / 2) * clamp((t - fl.t + 0.35) / 0.3)) : fl.back && t >= land ? 0.25 * Math.sin((Math.PI * (t - land)) / 0.4) : 0;
      hair = t >= fl.t && (!fl.back || t < land) ? 1 : 0;
      hArms = t < fl.t ? -0.8 * clamp((t - fl.t + 0.35) / 0.25) : fl.back && t >= land ? kf1([[land, 1], [land + 0.4, 0, "io"]], t) : 1;
    }
    // B118 body: the newest crouch / sit / stoop / fall that is running (or easing back up)
    const bd = walking ? undefined : bs.filter((b): b is Extract<Beat, { body: BodyKind }> => "body" in b && t >= b.t && t < b.t + b.dur + 0.35).pop();
    let bodyW = 0, bodyH = 1.14, bodyLean = 0, ground = false, side = 1;
    if (bd) {
      side = Math.sign(head.turn) || 1;
      const fall = bd.body === "fall", land = bd.t + 0.3, end = bd.t + bd.dur;
      ground = fall || (bd.body === "sit" && (bd.seat ?? 0.45) < 0.12);
      bodyW = kf1([[bd.t, 0], [fall ? land : bd.t + 0.25 * tp, 1, bd.body === "sit" || fall ? "io" : "back"], [end, 1], [end + 0.35, 0, "io"]], t);
      bodyH = ground ? 0.13 : bd.body === "crouch" ? 0.42 : bd.body === "stoop" ? 1.0 : (bd.seat ?? 0.45) / W;   // crouch: a deep squat, the hips a third of the leg above the ground
      bodyLean = side * (bd.lean ?? (bd.body === "crouch" ? 6 : bd.body === "stoop" ? 40 : ground ? -8 : -4));
      if (fall) {
        if (t < land) { const u = (t - bd.t) / 0.3; hy = Math.max(hy, 0.18 * Math.sin(Math.PI * u)); bodyLean = -side * 25 * Math.sin((Math.PI / 2) * Math.min(1, u * 1.6)); }
        else { hd = Math.max(hd, 0.05 * Math.sin(Math.PI * clamp((t - land) / 0.25))); bodyLean = lerp(-side * 25, -side * 8, clamp((t - land) / 0.3)); }
        hArms = Math.max(hArms, kf1([[bd.t, 0], [bd.t + 0.12, 1, "back"], [land, 1], [land + 0.3, 0, "io"]], t));
      }
    }
    const ops = bs.filter((b): b is Extract<Beat, { operate: object }> => "operate" in b), opW = ops.reduce((mx, b) => Math.max(mx, kf1([[b.t, 0], [b.t + 0.4, 1, "io"], [b.t + b.dur - 0.4, 1], [b.t + b.dur, 0, "io"]], t)), 0), op = ops.find((b) => t >= b.t && t <= b.t + b.dur)?.operate;
    // ---- the body acts the face: off while a walk, a job or a body beat uses the body
    const gs = m.lively ? gestureAt(bs.filter((b): b is Extract<Beat, { face: FaceName }> => "face" in b), t, m.seed ?? 1, tp, m.loose) : undefined, gw = gs ? (1 - wk) * (1 - (m.loose ? 0.45 : 1) * opW) * (1 - bodyW) : 0, gk0 = clamp(headTurn / 0.2, -1, 1); const home = rnd((m.seed ?? 1) * 43) > 0.5 ? 1 : -1;
    // the side a loose person leans to: the side they look to (their own side when they face the camera), handed over in 0.4 s so a turn never flips the body
    const sideAt = (tt: number) => { const l = att.filter((b) => b.t <= tt), c = l[l.length - 1], v = c ? lerp(hv(l[l.length - 2]).turn, hv(c).turn, clamp((tt - c.t) / (0.35 * tp))) : 0, k = clamp(v / 0.2, -1, 1); return k + (1 - Math.abs(k)) * home; };
    const gk = m.loose ? [0, 1, 2, 3, 4, 5, 6, 7].reduce((n, i) => n + sideAt(t - i * 0.06), 0) / 8 : gk0;
    // a loose body never stops: a slow sway, and while it talks it swings with the sentence and gives on every word
    const gl = (1 - wk) * (1 - 0.3 * opW) * (1 - 0.55 * bodyW), sd2 = m.seed ?? 1, tkW = m.loose && tk ? clamp((t - tk.talk[0][0] + 0.05) / 0.25) * clamp((tk.talk[tk.talk.length - 1][1] + 0.1 - t) / 0.2) : 0, word = tkW ? tk!.talk.reduce((mx, w) => Math.max(mx, bump(t, w[0] + 0.05, 0.08, 0.2)), 0) * tkW : 0;
    const sway = m.loose ? gl * (0.8 * Math.sin(t * 2.1 + sd2) + tkW * (gk * 5 + 2.4 * Math.sin(t * 4.3 + sd2))) : 0;
    if (gs && !hop && !fl) hy = Math.max(hy, gs.hop * gw);
    // ---- lean
    const base = bs.filter((b): b is Extract<Beat, { lean: number }> => "lean" in b && !("point" in b)); let baseLean = 0; for (let i = 0; i < base.length; i++) baseLean = lerp(baseLean, base[i].lean, clamp((t - base[i].t) / 0.3));
    const stopLean = kf1([[P.lastEnd, 3], [P.lastEnd + 0.4, -0.5, "io"], [P.lastEnd + 0.8, 0, "io"]], t);
    const quiet = (walking || opW > 0.05 || pt !== 0 ? 0 : 1);
    const toward = ptBeat ? sgn(across(where(ptBeat.point, t))) : 0;
    const ptLean = ptBeat ? toward * (ptBeat.lean ?? 22) * pt : 0, ptDip = ptBeat ? (ptBeat.dip ?? (m.loose ? 0.055 : 0.12)) * pt : 0;
    const handLean = (tk ? 3 * acc : 0) * (toward || sgn(head.turn));
    const opLean = op ? op.lean(t) * opW : 0;
    const movingLean = run ? lerp(3 * travel * wk, run.bobLean, run.weight)
      : w && P.walk ? (m.loose ? wk * (hw * 10 * lerp(0.4, 1, clamp(P.walk.left / 0.2)) + 2.5 * Math.sin(4 * Math.PI * P.walk.phase) * clamp(P.walk.left / 0.2)) : w.bobLean)
      : (m.loose ? hw : travel) * stopLean * (P.lastEnd > -9 ? 1 : 0);
    const rawLean = baseLean + movingLean + ptLean + handLean + opLean + id.lean * 0.5 * quiet * (1 - bodyW) + bodyLean * (bd?.body === "fall" ? 1 : bodyW) + (gs ? gs.lean * (m.loose ? 2 * gl : gw) * gk * (1 - 0.6 * Math.abs(pt)) : 0) + sway;
    // B153 balance: the leans of a crouch, a job, a point and a laugh ADD UP (Somad laying bricks crouched was 40 degrees) and the card tilts sideways about the hips,
    // so the head swings off the feet: a softly capped sum keeps the neck over the base (8 degrees; a stoop 24; a fall is a fall)
    const lim = bd?.body === "fall" && bodyW > 0 ? 90 : bd?.body === "stoop" && bodyW > 0 ? 24 : m.loose || run ? 26 : gs ? 15 : 8, lean = lim * Math.tanh(rawLean / lim);
    // ---- body height in W: a walk sets it, standing is slightly bent (1.14), a job sets it, a point dips the knees, a hop squashes
    const standH = w ? 1.2 - w.drop : 1.14;
    const hh = lerp(lerp(standH, op ? op.height(t) : standH, opW), bodyH, bodyW) - ptDip / W - hd - (gs ? gs.dip * gw : 0) - (m.loose ? (0.8 * turnDip + 0.022 * word) * (1 - wk) * (1 - bodyW) : 0);
    // Transfer weight to the supporting foot on an approach, without
    // moving either ankle sideways. At phase 0.25 the left foot supports.
    const shift = P.walk ? -0.065 * (1 - lat) * Math.sin(2 * Math.PI * P.walk.phase) * P.walk.ramp : 0;
    const hip = m.loose ? shift - 0.66 * Math.sin((lean * Math.PI) / 180) * (1 - (bd?.body === "stoop" ? 0.4 : 1) * bodyW) * (1 - 0.7 * wk) : 0;
    return { m, W, tp, id, P, w, run, walking, travel, footTurn, head, headTurn: lerp(headTurn, side * 0.5, bodyW), bodyTurn: lerp(bodyTurn, side * 0.8, bodyW), pt, ptBeat, tk, acc, beatH, liftH, fb, hy, hd, hair, hArms, hop, fl, op, opW, lean, hh, toward, quiet, bd, bodyW, ground, side, gs, gw, gk, hip, word, tkW };
  }

  /** the expression of one moment, before the head's own look and turn */
  function expression(S: ReturnType<typeof state>): Face {
    const mood = !!S.fb && MOODS.includes(S.fb.face), f = S.fb ? FACE[S.fb.face]() : S.opW > 0.5 ? FACE.focus() : S.tk ? FACE.talk() : FACE.neutral();
    if (!mood) { if (S.tk) f.browL = f.browR = { angle: -4, lift: 0.03 + 0.08 * S.acc }; return f; }
    for (const b of [f.browL, f.browR]) b.lift += 0.08 * S.acc;
    const left = clamp(-S.headTurn / 0.2); if (!left) return f;   // through the middle of a turn the two sides blend, no flip
    const g = mirrorFace(f); return left < 0.5 ? mixFace(g, f, 1 - left) : mixFace(f, g, left);
  }

  function actor(m: Member, t: number, cam?: Cam, past = false): Actor {
    const before = m.lively && !past ? actor(m, t - 0.07, cam, true).pose : undefined;   // where the limbs were: what trails
    const S = state(m, t, cam), { W, id, P, w, walking } = S, bs = prepared[m.name];
    const view = cam && personView(cam, P.x, S.hy, P.z, W, 1.2 - S.hh);
    // B102: a world target seen through the camera lands on the person's card (a vertical plane at P facing the camera): x along the card (as a world x) and the height,
    // so the drawn hand covers the prop on screen from any camera, not only from straight ahead
    const onCard = (tg: Pt): [number, number] => {
      if (!cam || !view) return [tg[0], tg[1]];
      const nx = cam.pos.x - P.x, nz = cam.pos.z - P.z, nl = Math.hypot(nx, nz) || 1, dx = tg[0] - cam.pos.x, dy = tg[1] - cam.pos.y, dz = tg[2] - cam.pos.z, den = (nx * dx + nz * dz) / nl;
      if (Math.abs(den) < 1e-6) return [tg[0], tg[1]];
      const s = ((nx * (P.x - cam.pos.x) + nz * (P.z - cam.pos.z)) / nl) / den, qx = cam.pos.x + s * dx, qy = cam.pos.y + s * dy, qz = cam.pos.z + s * dz;
      // Undo both the card stretch and the body's projection about the feet.
      return [P.x + ((qx - P.x) * nz - (qz - P.z) * nx) / nl, (qy - S.hy) / (view.stretch * view.height)];
    };
    // lag: the head follows the body's lean 0.1 s late, the hat 0.2 s
    const l1 = state(m, t - 0.1, cam).lean, l2 = state(m, t - 0.2, cam).lean, tilt = l1 - S.lean + id.tilt * 0.5, hatTilt = (l2 - l1) * 0.9;
    const hipM = (S.hh + 0.07) * W;   // 2.54 W from head to sole, 1.27 W from head to hip
    // legs
    const wide = S.opW, sx = lerp(0.16, S.op?.stance ?? 0.4, wide), air = clamp(S.hy / 0.15), fy = S.hh - 0.32 * air;
    let legs: Pose["leg"] = walking && w ? w.legs : [legFront(-1, -(sx + 0.06 * air), fy), legFront(1, sx + 0.06 * air, fy)];
    if (S.gs && S.gw > 0 && !walking) legs = legs!.map((l, i) => { const s = i ? 1 : -1, q = (1 + s * S.gk) / 2, fx = s * lerp(S.gs!.feet[0], S.gs!.feet[1], q), up = lerp(S.gs!.lift[0], S.gs!.lift[1], q), b = legFront(s, fx, S.hh - up); b[0] += s * up * 0.9; return l.map((v, k) => lerp(v, b[k], S.gw * (1 - air))) as Leg; }) as Pose["leg"];
    if (m.loose && !walking && S.bodyW < 1) {   // the hips are beside the feet: both knees give towards the side they lean to, never apart
      const kd = S.footTurn < 0 ? -1 : 1;
      const k = Math.abs(S.footTurn) * (1 - air) * (1 - S.bodyW) * clamp((1.15 - S.hh) * 3.5, 0.09, 0.85);
      legs = legs!.map((l, i) => [lerp(l[0] + S.hip * 0.5, legTo(i ? 1 : -1, l[2] - S.hip, l[3], kd)[0] + S.hip, k), l[1], l[2], l[3]] as Leg) as Pose["leg"];
    }
    if (S.bd && S.bodyW > 0) legs = legs!.map((l, i) => { const b = bodyLeg(S.ground ? "ground" : S.bd!.body, S.side, i ? 1 : -1, S.hh); return l.map((v, k) => k === 3 ? fy : lerp(v, b[k], S.bodyW)) as Leg; }) as Pose["leg"];
    // arms: stance (blended 0.35 s), then walk swing, hop, beat, lift, point, operate on top
    const stanceBlend = (hand: Hand) => { const l = bs.filter((b): b is Extract<Beat, { stance: Stance }> => "stance" in b && b.t <= t && (!b.hand || b.hand === hand)); const c = l[l.length - 1], p = l[l.length - 2]; const a = stanceArm(c ? c.stance : "rest"), b = stanceArm(p ? p.stance : "rest"), u = c ? clamp((t - c.t) / (0.35 * S.tp)) : 1, e = u * u * (3 - 2 * u); return blendArm(b, a, e); };
    const crossed: Hand[] = [];   // B160: a hand an operate grip pulls across the body (the arm crosses the chest, the prop stays on the other side)
    const held = P.walk?.seg.prop ?? m.prop;
    const arm = (hand: Hand): number[] => {
      let a = stanceBlend(hand); const side = hand === "l" ? -1 : 1, prop = held?.hand === hand;
      if (S.run) {
        const { armSwing, weight } = S.run; const pump = runArm(side, armSwing, S.travel, prop);
        a = a.map((v, k) => lerp(v, pump[k], weight));
      } else if (walking && w) {
        // drawBody mirrors shoulder-local X. Equal local swings put the hands
        // in opposition on screen. Foreshorten the forward arm on a frontal walk.
        const stride = w.armSwing * (prop ? 0.3 : 1);
        const swing = stride * S.travel;
        const depth = stride * side * (1 - Math.abs(S.travel));
        a = armTo(0.09 + 0.31 * swing, 0.96 - 0.08 * Math.abs(swing) - 0.16 * Math.max(0, depth));
      }
      const calm = !S.fb || ["neutral", "talk", "focus"].includes(S.fb.face), stanced = calm && bs.some((b) => "stance" in b && b.t <= t && (!b.hand || b.hand === hand) && b.stance !== "rest");
      if (S.gs && S.gw > 0 && !stanced) { const q = (1 + side * S.gk) / 2, G = m.loose ? gestureAt(bs.filter((b): b is Extract<Beat, { face: FaceName }> => "face" in b), t - lerp(0.12, 0.05, q), m.seed ?? 1, S.tp, true) : S.gs, h = G.back.map((v, k) => lerp(v, G.front[k], q)), lo = armTo(h[0], h[1]), hi = armTo(h[0], h[1], true); a = blendArm(a, h[2] <= 0 ? lo : h[2] >= 1 ? hi : lo.map((v, k) => lerp(v, hi[k], h[2])), S.gw); }
      if (S.bd && S.bodyW > 0) { const [fw, dn] = BODY_ARM[S.ground ? "ground" : S.bd.body]; a = blendArm(a, armTo(fw * S.side * side, dn), S.bodyW); }
      const bt = S.beatH * (prop ? 0 : 1) * (S.ptBeat && S.pt && S.ptBeat.hand === hand ? 0 : 1); if (bt > 0) { if (m.loose) { const lead = (rnd((m.seed ?? 1) + Math.floor(t / 1.6)) > 0.5) === (hand === "l"); a = blendArm(a, lead ? armTo(0.58, 0.5) : armTo(0.32, 0.8), bt * 0.85); } else if (m.lively) { const n = Math.floor(rnd((m.seed ?? 1) + Math.floor(t / 1.1)) * 3), lead = (n === 1) === (hand === "l"); a = blendArm(a, lead ? armTo([0.7, 0.5, 0.78][n], [0.02, -0.2, 0.3][n], true) : armTo(0.4, 0.6), bt * (lead ? 1 : 0.6)); } else a = blendArm(a, armTo(0.66, 0.2, true), bt); }
      if (prop && S.liftH > 0) a = blendArm(a, armTo(0.4, 0.4, true), S.liftH);
      if (S.hArms) { const up = armTo(0.62, -0.55, true), down = armTo(0.3, 1.02), tgt = S.hArms < 0 ? down : up; a = blendArm(a, tgt, Math.min(1, Math.abs(S.hArms))); }
      if (S.ptBeat && S.pt !== 0) { const side2 = S.ptBeat.hand ?? (S.toward < 0 ? "l" : "r"); if (side2 === hand) { const tg = onCard(where(S.ptBeat.point, t)), r = reachWorld(m.person, side as -1 | 1, P.x + S.hip * W, hipM, S.lean, tg[0], tg[1], false, W, br); a = S.pt < 0 ? a.map((v, i) => lerp(v, r[i], S.pt)) : blendArm(a, r, S.pt); } }
      if (S.op && S.opW > 0) { const g = onCard((hand === "l" && S.op.gripL ? S.op.gripL : S.op.grip)(t)); if (S.op.gripL && S.opW > 0.5 && side * (g[0] - P.x) < -CROSS * W) crossed.push(hand); const r = reachWorld(m.person, side as -1 | 1, P.x + S.hip * W, hipM, S.lean, g[0] + (S.op.gripL ? 0 : side > 0 ? 0.04 : -0.06), g[1], false, W, br); a = blendArm(a, r, S.opW); }
      return a;
    };
    // the face
    let f = expression(S);
    const edge = Math.max(...bs.flatMap((b) => ("face" in b && (m.lively || MOODS.includes(b.face)) ? [b.t, b.t + b.dur] : [])).filter((e) => e <= t && t < e + MOOD_EASE));
    if (edge > 0) f = mixFace(expression(state(m, edge - 1e-3, cam)), f, (t - edge) / MOOD_EASE);
    if (m.lively && S.fb) {   // the face itself: the eyes squeeze for two frames, open past the pose, then a held strong face keeps a little life
      const n = S.fb.face, s = t - S.fb.t, over = bump(s, 0.17, 0.08, 0.25), strong = n === "surprise" || n === "panic" || n === "angry";
      f = { ...f, look: { ...f.look }, browL: { ...f.browL }, browR: { ...f.browR }, mouth: { ...f.mouth } };
      if (n === "surprise") { f.eyeL = f.eyeR = "wide"; if (s > 0.12) f.mouth.shape = "o"; }
      if (n === "angry" && !S.tk) f.mouth = { shape: "E", x: 0.02, tilt: 180 };   // teeth, the corners down
      for (const b of [f.browL, f.browR]) { b.lift += (n === "angry" ? -0.03 : 0.07) * over; b.angle *= 1 + 0.35 * over; }
      if (n === "panic") f.look = { x: f.look.x + 0.5 * Math.sin(t * 17), y: f.look.y + 0.3 * Math.sin(t * 23) };
      f.tilt = (f.tilt ?? 0) + (n === "angry" ? 2.2 * Math.sin(t * 26) : n === "panic" ? 3 * Math.sin(t * 22) : n === "laugh" ? 5 * Math.sin(s * 13.8) : 0);
      if (strong && s < 0.07) f.eyeL = f.eyeR = "line";
    }
    const mood = f.look, moodTilt = f.tilt ?? 0;
    if (S.tk) f.mouth = mouthAt(t, S.tk.talk, S.tk.seed ?? 5); else if (S.fb?.face === "laugh") f.mouth = { shape: Math.floor((t - S.fb.t) / 0.11) % 2 ? "talk" : "grin", x: 0 };
    f.look = { x: S.head.lx + id.look.x * 0.3 * (S.walking ? 0 : 1) + mood.x, y: S.head.ly + id.look.y + mood.y }; f.turn = clamp(S.headTurn + (S.walking || S.tk ? 0 : id.headTurn * 0.3), -1, 1); f.hatTilt = hatTilt;
    const bobS = S.op?.bob; f.tilt = tilt + (S.toward || Math.sign(S.head.turn) || 1) * (5 * S.acc + 4 * Math.abs(S.pt)) + S.hair * -9 + (m.loose ? 3.2 * Math.sin(t * 2.7 + (m.seed ?? 1)) * (S.quiet ? 1 : 0.6) + S.tkW * 5.5 * Math.sin(t * 4.3 + (m.seed ?? 1) - 0.9) : 0) + (bobS ? -4 * (bobS(t - 0.1) - bobS(t)) * S.opW : 0) + moodTilt;
    const laughing = !!S.fb && S.fb.face === "laugh" || S.hair > 0 || S.hArms > 0.2;
    if (S.hop && (S.hop.laugh ?? true) && (t >= S.hop.t && t < S.hop.t + S.hop.dur + 0.45)) { f.eyeL = f.eyeR = "arc"; f.mouth = { shape: Math.floor((t - S.hop.t) / 0.11) % 2 ? "talk" : "grin", x: 0 }; }
    if (S.fl && t >= S.fl.t && (!S.fl.back || t < S.fl.t + S.fl.dur)) Object.assign(f, FACE.surprise(), { look: f.look, turn: f.turn, tilt: f.tilt, hatTilt: f.hatTilt });
    if (S.bd?.body === "fall" && t < S.bd.t + 0.9) Object.assign(f, FACE.surprise(), { look: f.look, turn: f.turn, tilt: f.tilt, hatTilt: f.hatTilt });
    const fin = withBlink(f, id.blink && !laughing && !S.tk);
    // a slow breath (ian 2026-12-04, replaces B80 c's "no breathing"): full when standing, half while talking or pointing, none while walking or hopping
    const br = breath(t, m.seed ?? 1) * (walking || S.hy > 0 ? 0 : S.quiet ? 1 : 0.5);
    const pose: Pose = { view, footTurn: lerp(S.footTurn, S.side, S.bodyW), ...(m.loose ? { hip: S.hip, follow: lerp(0.8, 0.5, S.bodyW), headAt: [0.09 * f.turn!, 0.024 * S.word] as [number, number] } : {}), bend: S.bodyW, breath: br, legs: S.opW > 0.5 ? "wide" : walking ? "step" : "stand", lean: S.lean, turn: S.bodyTurn, lArm: arm("l") as Pose["lArm"], rArm: arm("r") as Pose["rArm"], leg: legs, prop: held?.hand === "r" ? held.kind : undefined, propL: held?.hand === "l" ? held.kind : undefined };
    // Pointing and operating use the original shoulder anchors for world-space reach.
    if (S.run && !S.opW && !S.pt && !S.bodyW) pose.run = { travel: S.travel, weight: S.run.weight };
    if (before) {
      const tr = (now: number[], was: number[], i: number, k: number): [number, number] => { const dx = (was[i] - now[i]) * k, dy = (was[i + 1] - now[i + 1]) * k, f = Math.min(1, (m.loose ? 0.05 : 0.24) / (Math.hypot(dx, dy) || 1)); return [dx * f, dy * f]; };
      pose.drag = [tr(pose.lArm, before.lArm, 2, 0.8), tr(pose.rArm, before.rArm, 2, 0.8)];
      if (pose.leg && before.leg && S.bodyW === 0) pose.leg = pose.leg.map((l, i) => { const [dx, dy] = tr(l, before.leg![i], 2, 0.45); return [l[0] + dx, l[1] + dy * 0.5, l[2], l[3]] as Leg; }) as Pose["leg"];
    }
    return { key: m.name, person: m.person, W, x: P.x, y: S.hy, z: P.z, drop: 1.2 - S.hh, face: fin, pose, near: S.op && !S.op.carry && S.opW > 0.3 ? S.op.grip(t) : undefined, ...(crossed.length ? { crossed } : {}), ...(S.fb && MOODS.includes(S.fb.face) ? { mood: S.fb.face } : {}) };
  }
  return { members, place: (name: string, t: number) => { const p = place(name, t); return [p.x, p.z] as [number, number]; }, actors: (t: number, cam?: Cam) => members.map((m) => actor(m, t, cam)) };
}
export type Cast = ReturnType<typeof makeCast>;
