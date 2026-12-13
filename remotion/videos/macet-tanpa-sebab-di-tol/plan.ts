/* Satu injakan rem bikin macet berjalan mundur 20 km per jam: the timing and the world of this video (pure: no React here). Voice first (B88): every beat,
   move and number lands on the words of the voice (words.json -> story.json). B25: something moves about every second, something new every 3 to 4 seconds.
   signature-moment: mundur | red brake lights running backwards round the ring
   motion-exception: the hook's pull-back, the ring's wide view and the last push into the viewer's car are 1.2 to 2.5 s re-framings over a long distance;
   the camera rides with the chain of brakes, the jam cluster and the viewer's car (follow windows), so they stay still in the frame while the road moves */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

export const U = 40;                               // px per metre, the same in every place: the viewer's car is one size at the hook and at the loop end
// B106: three places on one strip, SPAN strip px apart, each in its own iso frame clipped to its span; the camera whips between neighbours
export const SPAN = 17000;
export const PLACE = { tol: 0, lintasan: SPAN, tolB: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
const o0 = isoAt([0, 0, 0], U, [0, 0]);
export const ORIGIN: Record<PlaceId, P2> = { tol: [540 - o0[0], 960 - o0[1]], lintasan: [540 - o0[0], 960 - o0[1]], tolB: [540 - o0[0], 960 - o0[1]] };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, U, ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// ---------------------------------------------------------------------------------------------------------------- real measures (metres)
export const CAR = { l: 4.2, w: 1.75, h: 1.45 } as const;            // a family car on the toll road
export const RCAR = { l: 3.8, w: 1.6, h: 1.4 } as const;             // the small cars of the ring test (Sugiyama et al. 2008, figure 2)
// the toll road runs along y; traffic drives towards -y (away from the viewer), so the brake lights on the rear faces (+y) face the camera
export const LANES = [-3.6, 0, 3.6] as const;                         // lane centres, 3.6 m lanes
export const ROAD = { x0: -5.4, x1: 5.4, sh: 8.0, med0: -7.6, med1: -6.6, opp0: -18.4 } as const;
export const RING = { len: 230, n: 22, r: 230 / (2 * Math.PI), half: 3.2 } as const;   // the paper: 22 cars on a 230 m circle

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));

// ---------------------------------------------------------------------------------------------------------------- the toll road: Newell's car following
/** One car's way along the road (metres forward, 0 where it starts braking) and its brake light: free at vf, a steady stop over `db` s, a stand, a pull-away. */
export type Stop = { tb: number; tGo: number; vf: number; db?: number; da?: number };
export function drive(t: number, s: Stop): { f: number; brake: number } {
  const db = s.db ?? 2.4, da = s.da ?? 4, fs = (s.vf * db) / 2, u = t - s.tb;
  if (u < 0) return { f: s.vf * u, brake: 0 };
  if (u < db) return { f: s.vf * u - (0.5 * s.vf * u * u) / db, brake: 1 };
  const g = t - s.tGo;
  if (g < 0) return { f: fs, brake: 1 };
  if (g < da) return { f: fs + (0.5 * s.vf * g * g) / da, brake: 0 };
  return { f: fs + (s.vf * da) / 2 + s.vf * (g - da), brake: 0 };
}
export const JAM = { gap: 7.0, wave: 20 / 3.6 } as const;           // stopped cars 7 m nose to nose; the wave runs back at 20 km/h (the paper)
export const TAU = JAM.gap / JAM.wave;                                // so each car stops 1.26 s after the one in front of it
/** Car j of a lane (0 brakes first, j > 0 behind it, j < 0 ahead, never braking) whose first car STANDS at yStop: its y on the road and its brake light. */
export function laneCar(t: number, s: Stop, j: number, yStop: number): { y: number; brake: number } {
  const y0 = yStop + (s.vf * (s.db ?? 2.4)) / 2;
  if (j < 0) return { y: y0 - s.vf * (t - s.tb) + j * (JAM.gap + s.vf * TAU), brake: 0 };
  const d = drive(t - j * TAU, s);
  return { y: y0 - d.f + j * JAM.gap, brake: d.brake };
}

// ---------------------------------------------------------------------------------------------------------------- the ring: the optimal velocity model
// The model of the paper's own group (Bando et al. 1995): each driver speeds up towards a speed set by the gap ahead. 22 cars on 230 m are unstable: one
// small brake grows into a jam of about 5 stopped cars that runs backwards at about 21 km/h while the free cars do about 41 km/h (tuned to the paper).
const OV = { vm: 11.5, hc: 9.0, hw: 1.3, a: 2.0, h0: 6.0, dt: 0.05, end: 200, kick: 6.0 } as const;
const Vof = (h: number) => (h <= OV.h0 ? 0 : Math.max(0, (OV.vm / 2) * (Math.tanh((h - OV.hc) / OV.hw) - Math.tanh((OV.h0 - OV.hc) / OV.hw))));
type Sim = { s: Float64Array; v: Float64Array; acc: Float64Array; steps: number };
let SIM: Sim | null = null;
function ringSim(): Sim {
  if (SIM) return SIM;
  const N = RING.n, steps = Math.round(OV.end / OV.dt) + 1;
  const S = new Float64Array(steps * N), Vv = new Float64Array(steps * N), A = new Float64Array(steps * N);
  const s = Array.from({ length: N }, (_, i) => (i * RING.len) / N), v = s.map(() => Vof(RING.len / N));
  for (let k = 0; k < steps; k++) {
    const t = k * OV.dt;
    const acc = s.map((x, i) => { const h = (((s[(i + 1) % N] - x) % RING.len) + RING.len) % RING.len; return i === 0 && t >= OV.kick && t < OV.kick + 0.6 ? -2.5 : OV.a * (Vof(h) - v[i]); });
    for (let i = 0; i < N; i++) { S[k * N + i] = s[i]; Vv[k * N + i] = v[i]; A[k * N + i] = acc[i]; }
    for (let i = 0; i < N; i++) { v[i] = Math.max(0, v[i] + acc[i] * OV.dt); s[i] += v[i] * OV.dt; }
  }
  SIM = { s: S, v: Vv, acc: A, steps };
  return SIM;
}
const V0 = Vof(RING.len / RING.n);
/** Car i of the ring at sim time st: its way round (m), speed (m/s) and brake (0..1, from the deceleration). */
export function ringCar(st: number, i: number): { s: number; v: number; brake: number } {
  if (st <= 0) return { s: (i * RING.len) / RING.n + V0 * st, v: V0, brake: 0 };
  const sim = ringSim(), N = RING.n, x = Math.min(st / OV.dt, sim.steps - 1.001), k = Math.floor(x), f = x - k;
  const at = (arr: Float64Array) => arr[k * N + i] * (1 - f) + arr[(k + 1) * N + i] * f;
  const v = at(sim.v), a = at(sim.acc);
  return { s: at(sim.s), v, brake: v < 0.6 ? 1 : clamp01((-a - 0.3) / 1.2) };
}
/** A way round the ring as a world point and the car's heading (counter-clockwise seen from above). */
export const ringAt = (s: number, off = 0): { p: P3; th: number } => {
  const ph = s / RING.r, r = RING.r + off;
  return { p: [r * Math.cos(ph), r * Math.sin(ph), 0], th: ph + Math.PI / 2 };
};
/** The stopped cars of the ring and the middle and front of their cluster (way round, unwrapped near the first one). */
export function cluster(st: number): { ids: number[]; mid: number; front: number; back: number } {
  const cars = Array.from({ length: RING.n }, (_, i) => ({ i, ...ringCar(st, i) })).filter((c) => c.v < 0.6);
  if (!cars.length) return { ids: [], mid: 0, front: 0, back: 0 };
  const ref = cars[0].s, un = cars.map((c) => ref + ((((c.s - ref) % RING.len) + RING.len * 1.5) % RING.len) - RING.len / 2);
  return { ids: cars.map((c) => c.i), mid: un.reduce((a, b) => a + b, 0) / un.length, front: Math.max(...un), back: Math.min(...un) };
}

export const ZH = 3.85;                             // the hook zoom: the viewer's car is 74 % of the frame's width (B44)
export const HOOK_Y = 1180;                         // the car's middle on screen in the hook and at the loop end: below the three lines of hook text
export const MY_LANE = LANES[1];
export const HERO_Y = 0;                            // where the viewer's car stands in the hook

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.duration;
  const idx = (id: string) => story.beats.findIndex((b) => b.id === id);
  const beat = (id: string) => { const i = idx(id); return { a: starts[i], b: starts[i] + story.beats[i].dur }; };
  /** the global time a word of a beat starts (nth occurrence), 0.05 s early so the picture is there when the ear gets it (B45) */
  const wordAt = (id: string, w: string, nth = 0): number => {
    const b = story.beats[idx(id)];
    const hits = (b.words ?? []).filter((x) => x.w.toLowerCase().replace(/[^a-z0-9-]/g, "") === w);
    if (!hits[nth]) throw new Error(`no word "${w}" (${nth}) in beat ${id}`);
    return starts[idx(id)] + hits[nth].a - 0.05;
  };
  const outro = total - story.beats[story.beats.length - 1].dur;
  const m = {
    sting: starts[1] ?? 0,
    uji: beat("uji").a, rem: beat("rem").a, stop: beat("stop").a, mundur: beat("mundur").a, jarak: beat("jarak").a, outro, end: total,
    remW: wordAt("hook", "rem"), mundurH: wordAt("hook", "mundur"), duaH: wordAt("hook", "dua"),
    jepang: wordAt("uji", "jepang"), duaU: wordAt("uji", "dua"), bundar: wordAt("uji", "bundar"), meter: wordAt("uji", "dua", 2), hambatan: wordAt("uji", "tanpa"),
    lancar: wordAt("rem", "awalnya"), lalu: wordAt("rem", "lalu"), ngerem1: wordAt("rem", "ngerem"), ngerem2: wordAt("rem", "ngerem", 1), lagi: wordAt("rem", "belakangnya", 1),
    menit: wordAt("stop", "tiga"), lima: wordAt("stop", "lima"), kosong: wordAt("stop", "padahal"), tiap: wordAt("stop", "tiap"),
    keluar: wordAt("mundur", "keluar"), empat: wordAt("mundur", "empat"), gelombang: wordAt("mundur", "gelombang"), duaM: wordAt("mundur", "dua"), sama: wordAt("mundur", "sama"),
    jaga: wordAt("jarak", "jaga"), tigaJ: wordAt("jarak", "tiga"), biar: wordAt("jarak", "biar"), pelan: wordAt("jarak", "ngerem"),
  };
  const revealEnd = m.mundurH + 0.1;               // the pull-back ends as "mundur" is said: the queue behind the car is in the frame
  const fadeA = outro - 0.5;

  // ------------------------------------------------------------------------------------------------------------- the toll road of the hook
  // the viewer's car (the middle lane's first car) stands with its brake on from before frame 0; the cars behind stop one by one, 1.26 s apart
  const VF = 13.9;                                                       // 50 km/h before the jam
  const hookStops: Stop[] = [{ tb: -3.6, tGo: 9, vf: VF }, { tb: -2.6, tGo: 9, vf: VF }, { tb: -3.1, tGo: 9, vf: VF }];
  const hookY0 = [HERO_Y - 9.5, HERO_Y, HERO_Y - 4.0];
  const hookCar = (lane: number, j: number, t: number) => laneCar(t, hookStops[lane], j, hookY0[lane]);

  // ------------------------------------------------------------------------------------------------------------- the ring: display time -> sim time
  // uji: cruising in real time; rem: slowed down so the first three brakes land on their words (the sim's brakes at 6.0, 6.4 and 7.05 s);
  // "Tiga menit kemudian": three minutes on (sim 180 s), then real time again
  const knots: [number, number][] = [[m.uji, OV.kick - 0.5 - (m.lalu - m.uji)], [m.lalu, OV.kick - 0.5], [m.ngerem1 + 0.05, OV.kick], [m.ngerem2 + 0.05, 6.4], [m.lagi + 0.05, 7.05], [m.menit, 7.7]];
  const simAt = (t: number): number => {
    if (t >= m.menit) return 180 + (t - m.menit);
    if (t <= knots[0][0]) return knots[0][1] + (t - knots[0][0]);
    for (let i = 1; i < knots.length; i++) if (t <= knots[i][0]) { const [a, sa] = knots[i - 1], [b, sb] = knots[i]; return sa + ((t - a) / (b - a)) * (sb - sa); }
    return knots[knots.length - 1][1];
  };
  const CHAIN = [0, 21, 20] as const;                                     // car 0 brakes first, 21 behind it, 20 behind that

  // ------------------------------------------------------------------------------------------------------------- the second toll stretch
  // "sama seperti di tol sungguhan": a queue stops lane by lane; "jaga jarak": the viewer's car 3 s behind a car, both brake gently and stop
  const realStops: Stop[] = [{ tb: m.sama - 3.4, tGo: 1e9, vf: VF }, { tb: m.sama - 2.6, tGo: 1e9, vf: VF }, { tb: m.sama - 3.0, tGo: 1e9, vf: VF }];
  const realY0 = [-62, -58, -66];
  const realCar = (lane: number, j: number, t: number) => laneCar(t, realStops[lane], j, realY0[lane]);
  const GAP3 = 3 * VF;                                                    // 3 s at 50 km/h: 41.7 m
  // the car ahead brakes on "biar", the viewer's car 0.4 s later: both stand still before the outro (the loop needs the viewer's car standing, brake on)
  const aheadStop: Stop = { tb: m.biar - 0.2, tGo: 1e9, vf: VF, db: 2.6 };
  const mineStop: Stop = { tb: m.biar + 0.2, tGo: 1e9, vf: VF, db: 2.4 };
  const JY = 150;                                                        // the middle lane far behind the queue: the viewer's car stands at JY
  const mineAt = (t: number) => laneCar(t, mineStop, 0, JY);
  const aheadY0 = JY + (VF * mineStop.db!) / 2 + VF * (mineStop.tb - aheadStop.tb) - GAP3;   // 3 s ahead while both drive at VF
  const aheadAt = (t: number) => { const d = drive(t, aheadStop); return { y: aheadY0 - d.f, brake: d.brake }; };
  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const carMid = (x: number, y: number): P3 => [x, y, CAR.h / 2];
  const FOCUS = {
    hook: f("tol", carMid(MY_LANE, HERO_Y), ZH, HOOK_Y - 960),
    queue: f("tol", [-1, HERO_Y + 14, 0.8], 0.6),
    ring: f("lintasan", [0, -4, 0], 0.32),
    real: f("tolB", [-1, -40, 0.8], 0.55),
    end: f("tolB", carMid(MY_LANE, JY), ZH, HOOK_Y - 960),
  } as const;
  const ringFocus = (st: number, ahead: number, zoom: number) => { const c = cluster(st), q = ringAt(c.ids.length ? c.mid + ahead : ahead); return f("lintasan", [q.p[0], q.p[1], 0.7], zoom); };
  const chainFocus = (t: number, zoom: number) => { const a = ringCar(simAt(t), CHAIN[1]), q = ringAt(a.s + 2); return f("lintasan", [q.p[0], q.p[1], 0.7], zoom); };
  const WHIP = 0.5;
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.remW + 0.35, FOCUS.hook), k(revealEnd, FOCUS.queue), k(m.uji, FOCUS.queue),
    k(m.uji + WHIP, FOCUS.ring), k(m.lalu - 0.5, FOCUS.ring), k(m.ngerem1 - 0.2, chainFocus(m.ngerem1 - 0.2, 1.0)),
    k(m.menit, chainFocus(m.menit, 1.0)), k(m.menit + 0.25, FOCUS.ring), k(m.lima - 0.25, FOCUS.ring),
    k(m.sama, ringFocus(simAt(m.sama), 12, 0.6)), k(m.sama + WHIP, FOCUS.real), k(m.jarak - 0.3, FOCUS.real),
  ];
  // follow windows: the chain of brakes (the camera rides with the second car), the jam cluster, the viewer's car on the second stretch
  const follows: { a: number; b: number; fin: number; fout: number; at: (t: number) => readonly [number, number, number] }[] = [
    { a: m.ngerem1 - 0.2, b: m.menit, fin: 0.01, fout: 0.01, at: (t) => chainFocus(t, 1.0) },
    { a: m.lima - 0.25, b: m.sama, fin: 1.0, fout: 0.01, at: (t) => ringFocus(simAt(t), 6 + 6 * ramp(t, m.keluar - 0.4, m.empat), 0.9 - 0.3 * ramp(t, m.keluar - 0.4, m.empat)) },
    { a: m.jarak - 0.3, b: total + 1, fin: 0.7, fout: 0.01, at: (t) => f("tolB", [MY_LANE - 1.5, mineAt(t).y - GAP3 / 2, 0.8], 0.55) },
  ];
  const endA = m.pelan + 0.4, endFocus = FOCUS.end;
  const cam = (t: number): Cam2 => {
    let c: Cam2 = cam2At(keys, t);
    for (const w of follows) {
      if (t < w.a || t >= w.b) continue;
      const q = w.at(t), wt = Math.min(clamp01((t - w.a) / w.fin), clamp01((w.b - t) / w.fout));
      c = { x: c.x + (q[0] - c.x) * wt, y: c.y + (q[1] - c.y) * wt, zoom: Math.exp(Math.log(c.zoom) + (Math.log(q[2]) - Math.log(c.zoom)) * wt) };
    }
    if (t >= endA) {                                                      // the last push: from riding behind the cars into the viewer's car, as in frame 0
      const kk = ease((t - endA) / (total - endA));
      c = { x: c.x + (endFocus[0] - c.x) * kk, y: c.y + (endFocus[1] - c.y) * kk, zoom: Math.exp(Math.log(c.zoom) + (Math.log(endFocus[2]) - Math.log(c.zoom)) * kk) };
    }
    return c;
  };
  const placeOf = (t: number): PlaceId => t < m.uji + WHIP / 2 ? "tol" : t < m.sama + WHIP / 2 ? "lintasan" : "tolB";

  const tops = ["uji", "rem", "stop", "mundur", "jarak"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: beat(id).a, b: Math.min(beat(id).b, outro) }));

  return {
    m, total, beat, wordAt, tops, placeOf, revealEnd, fadeA, cam, simAt, CHAIN,
    hookCar, realCar, aheadAt, mineAt, GAP3, VF, JY,
    /** 0 in the plain hook, 1 once the set has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.remW + 0.35, revealEnd - 0.6) * (1 - ramp(t, fadeA, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: HOOK_Y, w: Math.round((CAR.w + CAR.l) * 0.866 * U * ZH), h: Math.round(((CAR.w + CAR.l) * 0.5 + CAR.h) * U * ZH) });
