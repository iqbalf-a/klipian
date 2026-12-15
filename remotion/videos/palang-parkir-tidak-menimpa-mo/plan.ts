/* Palang parkir ini nggak turun selama mobilmu di bawahnya: the timing and the world of this video (pure: no React here). Voice first (B88): every beat,
   move and label lands on the words of the voice (words.json -> story.json). B25: something moves about every second (the exit lane's cars, the walkers,
   the rhythm on the detector), something new every 3 to 4 s.
   signature-moment: logam | the rhythm speeds under a car
   motion-exception: the whips between the gate, the cut asphalt and the opened housing are 0.5 s moves over places hundreds of px apart, and the last
   pull back into the hook framing closes the loop on frame 0 */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

// B106: three places on one strip, SPAN strip px apart, each clipped to its span; the camera whips between neighbours.
export const SPAN = 14000;
export const PLACE = { gerbang: 0, potong: SPAN, kotak: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
export const UNIT: Record<PlaceId, number> = { gerbang: 60, potong: 2400, kotak: 700 };

// ------------------------------------------------------------------------------------------------------------- the gate (metres; x to the lower right, y to the lower left, z up)
// The entry lane runs along x, its cars drive towards -x (into the lot at the upper left). The arm's pivot is at x 0 on the near (+y) side.
export const LANE = { y0: -1.6, y1: 1.6 } as const;
export const HOUSING = { a: [-0.2, 1.75, 0.15] as P3, b: [0.2, 2.15, 1.15] as P3 };
export const PIVOT: P3 = [0.25, 1.95, 1.0];
export const ARM = { L: 3.6, T: 0.08, H: 0.1 } as const;
/** the two loops sawn in the lane: the arming loop in front of the arm, the safety loop under it */
export const LOOPS = { depan: { x0: 1.6, x1: 3.4 }, bawah: { x0: -0.8, x1: 0.8 }, y: 0.9 } as const;
export const CAR = { L: 4.2, W: 1.72, H: 1.55 } as const;
export const XA = 2.5;                                  // a car's centre when it stands on the arming loop (its nose 0.4 m before the arm)
export const MEDIAN = { y0: -2.1, y1: -1.6 } as const, EXIT = { y0: -5.1, y1: -2.1 } as const;
export const WALK_FAR = { y0: -7.1, y1: -5.1 } as const, BUILD_Y = -7.3, NEAR_Y = 1.6;
/** the person on the median who steps under the raised arm in the last point */
export const PED: P2 = [-0.5, -1.85];
export const PED_IN = -0.4;

// ------------------------------------------------------------------------------------------------------------- the cut asphalt (place potong)
/** the slot of the safety loop's end, along y at x 0.8: 8 mm wide, 45 mm deep, the wire turns lying in its bottom */
export const SLOT = { x: 0.8, w: 0.008, d: 0.045, cut: 0.15 } as const;
export const ASPH = 0.07, BASE = 0.3;

// ------------------------------------------------------------------------------------------------------------- the strip
const CENTER: Record<PlaceId, P3> = { gerbang: [0, 0, 0.8], potong: [SLOT.x, SLOT.cut, -0.03], kotak: [-0.1, 1.95, 0.75] };
const orig = (pl: PlaceId): P2 => { const o0 = isoAt(CENTER[pl], UNIT[pl], [0, 0]); return [540 - o0[0], 960 - o0[1]]; };
export const ORIGIN: Record<PlaceId, P2> = { gerbang: orig("gerbang"), potong: orig("potong"), kotak: orig("kotak") };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, UNIT[pl], ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// the hook framing (B44): the car under the raised arm with the housing, 74 % of the frame's width, under the three lines of hook text
const ENV = (() => {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  const pts: P3[] = [];
  for (const x of [-CAR.L / 2, CAR.L / 2]) for (const y of [-CAR.W / 2, CAR.W / 2]) for (const z of [0, CAR.H]) pts.push([x, y, z]);
  for (const x of [HOUSING.a[0], HOUSING.b[0]]) for (const y of [HOUSING.a[1], HOUSING.b[1]]) for (const z of [0, HOUSING.b[2]]) pts.push([x, y, z]);
  pts.push([PIVOT[0], PIVOT[1], PIVOT[2] + ARM.L]);
  for (const p of pts) { const q = isoAt(p, 1, [0, 0]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, x1, y0, y1 };
})();
export const ZH = (0.74 * 1080) / ((ENV.x1 - ENV.x0) * UNIT.gerbang);
export const HOOK_Y = 1180;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
const wrap = (v: number, lo: number, hi: number) => lo + ((((v - lo) % (hi - lo)) + (hi - lo)) % (hi - lo));
/** a car hidden past these x (off every frame of the gate) */
export const CAR_GONE = 36;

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
    sting: beat("alur").a, alur: beat("alur").a, irama: beat("irama").a, logam: beat("logam").a, tahan: beat("tahan").a, orang: beat("orang").a, outro, end: total,
    penjaga: wordAt("hook", "penjaganya"), kawatH: wordAt("hook", "kawat"),
    garis: wordAt("alur", "garis"), aspal: wordAt("alur", "aspal"), alurW: wordAt("alur", "alur"), sedalam: wordAt("alur", "sedalam"), kawatnya: wordAt("alur", "kawatnya"), melingkar: wordAt("alur", "melingkar"),
    dialiri: wordAt("irama", "dialiri"), bolak: wordAt("irama", "bolak-balik"), sepuluh: wordAt("irama", "sepuluh"), sedetik: wordAt("irama", "sedetik"), kotakI: wordAt("irama", "kotak"), iramaW: wordAt("irama", "iramanya"),
    mobil: wordAt("logam", "mobil"), berhenti: wordAt("logam", "berhenti"), logamW: wordAt("logam", "logam"), arus: wordAt("logam", "arus"), kumparanL: wordAt("logam", "kumparan"),
    geser: wordAt("logam", "bergeser"), tahu: wordAt("logam", "tahu"), ada: wordAt("logam", "ada"),
    kedua: wordAt("tahan", "kedua"), bawahT: wordAt("tahan", "bawah"), selama: wordAt("tahan", "selama"), ditahan: wordAt("tahan", "ditahan"), bemper: wordAt("tahan", "bemper"),
    lewat: wordAt("tahan", "lewat"), turun: wordAt("tahan", "turun"),
    kawatO: wordAt("orang", "kawat"), bukan: wordAt("orang", "bukan"), jadi: wordAt("orang", "jadi"), berdiri: wordAt("orang", "berdiri"),
  };
  const revealEnd = m.kawatH + 0.5;               // the pull-back ends on "kawat": the gate comes in round the car
  const fadeA = outro - 0.5;

  // ------------------------------------------------------------------------------------------------------------- what moves
  /** the arm: 1 up, 0 down. Up at frame 0 (the car under it) and again at the end. */
  const arm = (t: number) => 1 - ramp(t, 8.1, 8.9) + ramp(t, m.ada + 0.1, m.ada + 0.9) - ramp(t, m.turun, m.turun + 0.75) + ramp(t, m.orang + 0.1, m.orang + 0.9);
  /** the hero car (the viewer's, blue): under the arm at frame 0, drives into the lot, comes back to the arming loop behind the green car, rolls under the arm */
  const carC = (t: number): number | null => {
    if (t < 6.5) return 0;
    if (t < 7.5) return -1.5 * (t - 6.5) ** 2;
    if (t < 31.9) { const x = -(1.5 + 3 * (t - 7.5)); return x < -CAR_GONE ? null : x; }
    if (t < 35.9) { const k = (t - 31.9) / 4; return XA + 17.5 * (1 - k) ** 2; }
    if (t < 39.85) return XA;
    if (t < 40.95) return XA * (1 - ease((t - 39.85) / 1.1));
    return 0;
  };
  /** the green car of the explanation: stops on the arming loop on "berhenti", rolls under the arm, held, drives on */
  const carB = (t: number): number | null => {
    if (t < 19.2) return null;
    if (t < m.berhenti + 0.05) { const k = (t - 19.2) / (m.berhenti + 0.05 - 19.2); return XA + 11.5 * (1 - k) ** 2; }
    if (t < 28.6) return XA;
    if (t < 30.3) return XA * (1 - ease((t - 28.6) / 1.7));
    if (t < 32.0) return 0;
    const x = -0.485 * (t - 32.0) ** 2;
    return x < -CAR_GONE ? null : x;
  };
  /** the person on the median: steps under the raised arm after "Tapi", back on the median before the blue car rolls in */
  const ped = (t: number): { p: P2; walk?: number; face: 1 | -1 } => {
    const a0 = m.orang + 0.5, a1 = a0 + 1.17, b0 = 39.3, b1 = b0 + 1.17;
    if (t < a0 || t >= b1) return { p: PED, face: 1 };
    if (t < a1) { const k = (t - a0) / (a1 - a0); return { p: [PED[0], PED[1] + (PED_IN - PED[1]) * k], walk: (t - a0) * 9, face: -1 }; }
    if (t < b0) return { p: [PED[0], PED_IN], face: -1 };
    const k = (t - b0) / (b1 - b0);
    return { p: [PED[0], PED_IN + (PED[1] - PED_IN) * k], walk: (t - b0) * 9, face: 1 };
  };
  // the exit lane's cars and the walkers move a whole number of their gaps in the video, so the last frame is frame 0 (B29)
  const exitCar = (i: number, t: number) => wrap(-24 + i * 12 + (48 * t) / total, -24, 24);
  const walker = (x0: number, dir: 1 | -1, t: number) => wrap(x0 + (dir * 60 * t) / total, -30, 30);
  /** how much of a loop a car's body covers (m): the loop feels the metal over it */
  const over = (x: number | null, lp: { x0: number; x1: number }) => x === null ? 0 : Math.max(0, Math.min(x + CAR.L / 2, lp.x1) - Math.max(x - CAR.L / 2, lp.x0));
  const felt = (t: number, lp: { x0: number; x1: number }) => clamp01(Math.max(over(carC(t), lp), over(carB(t), lp)) / 1.2);

  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const hookCam = ((): readonly [number, number, number] => {
    const q = [ORIGIN.gerbang[0] + ((ENV.x0 + ENV.x1) / 2) * UNIT.gerbang, ORIGIN.gerbang[1] + ((ENV.y0 + ENV.y1) / 2) * UNIT.gerbang];
    return [q[0], q[1] - (HOOK_Y - 960) / ZH, ZH];
  })();
  const FOCUS = {
    hook: hookCam,
    wide: f("gerbang", [0.5, -1.2, 1.0], ZH * 0.55, 80),
    loops: f("gerbang", [1.4, 0, 0.3], 1.9, 60),
    pot: f("potong", [SLOT.x, SLOT.cut - 0.12, -0.09], 0.78, 0),
    potIn: f("potong", [SLOT.x, SLOT.cut, -0.03], 2.2, 0),
    potWide: f("potong", [SLOT.x, SLOT.cut - 0.12, -0.06], 0.9, 0),
    kot: f("kotak", [-0.1, 1.95, 0.75], 1.0, 0),
    kotIn: f("kotak", [-0.15, 1.95, 0.85], 1.9, 0),
    arrive: f("gerbang", [2.6, 0.4, 0.6], 2.0, 0),
    carClose: f("gerbang", [2.5, 0.2, 0.3], 3.0, 0),
    card: f("gerbang", [2.3, 0.4, 0.5], 2.3, -160),
    gate: f("gerbang", [0.9, 0.3, 1.1], 1.55, 40),
    safe: f("gerbang", [0.2, 0.3, 0.9], 2.0, 40),
    after: f("gerbang", [-1.6, 0.3, 1.0], 1.6, 40),
    person: f("gerbang", [-0.3, -0.4, 0.8], 2.8, 60),
  } as const;
  const WHIP = 0.5;
  // MOVE: hook hold, pull-back to the gate; push onto the two loops while the blue car drives off and the arm comes down; whip to the cut asphalt, push
  // in on the slot; pull back to see the wire run; whip to the opened housing, push onto the detector's screen; whip back to the gate: the green car
  // arrives, push in under it, ease back for the card; the gate: the safety loop, along with the car as it leaves; push onto the person; back to the hook
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.penjaga, FOCUS.hook), k(revealEnd, FOCUS.wide), k(m.alur, FOCUS.wide),
    k(m.garis + 0.6, FOCUS.loops), k(m.alurW, FOCUS.loops), k(m.alurW + WHIP, FOCUS.pot), k(m.sedalam, FOCUS.pot),
    k(m.sedalam + 0.8, FOCUS.potIn), k(m.irama, FOCUS.potIn), k(m.dialiri + 0.6, FOCUS.potWide), k(m.kotakI, FOCUS.potWide),
    k(m.kotakI + WHIP, FOCUS.kot), k(m.kotakI + 0.9, FOCUS.kot), k(m.iramaW, FOCUS.kotIn), k(m.logam, FOCUS.kotIn),
    k(m.logam + WHIP, FOCUS.arrive), k(m.logamW - 0.3, FOCUS.arrive), k(m.arus, FOCUS.carClose), k(m.geser - 0.4, FOCUS.carClose),
    k(m.geser + 0.3, FOCUS.card), k(m.ada - 0.2, FOCUS.card), k(m.ada + 0.8, FOCUS.gate), k(m.tahan + 0.3, FOCUS.gate),
    k(m.bawahT + 0.2, FOCUS.safe), k(m.bemper - 0.2, FOCUS.safe), k(m.lewat + 0.5, FOCUS.after), k(m.turun, FOCUS.after),
    k(m.orang + 0.4, FOCUS.gate), k(m.kawatO + 0.4, FOCUS.person), k(m.jadi + 0.2, FOCUS.person), k(outro - 0.25, FOCUS.hook), k(total, FOCUS.hook),
  ];
  const cam = (t: number): Cam2 => cam2At(keys, t);
  const placeOf = (t: number): PlaceId => t < m.alurW + WHIP / 2 ? "gerbang" : t < m.kotakI + WHIP / 2 ? "potong" : t < m.logam + WHIP / 2 ? "kotak" : "gerbang";

  const tops = ["alur", "irama", "logam", "tahan", "orang"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: beat(id).a, b: Math.min(beat(id).b, outro) }));

  return {
    m, total, beat, wordAt, tops, revealEnd, fadeA, cam, placeOf, arm, carC, carB, ped, exitCar, walker, felt,
    /** 0 in the plain hook, 1 once the gate has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.penjaga, revealEnd) * (1 - ramp(t, fadeA, total - 0.06)),
    loopWeight: (t: number) => ramp(t, outro, total),
    /** the alternating current in the wire (the cut asphalt): 0 off, 1 on from "dialiri" */
    current: (t: number) => ramp(t, m.dialiri - 0.1, m.dialiri + 0.3),
    /** the car's body turned see-through to show the rings of current under it, "logam bodinya memancing arus pusar" */
    xray: (t: number) => ramp(t, m.logamW - 0.2, m.logamW + 0.3) * (1 - ramp(t, m.geser + 0.2, m.geser + 0.6)),
    rings: (t: number) => ramp(t, m.arus - 0.2, m.arus + 0.2) * (1 - ramp(t, m.geser + 0.2, m.geser + 0.6)),
    /** the two-wave card: "iramanya bergeser" */
    card: (t: number) => ramp(t, m.geser - 0.1, m.geser + 0.2) * (1 - ramp(t, m.tahan - 0.3, m.tahan)),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: HOOK_Y, w: Math.round((ENV.x1 - ENV.x0) * UNIT.gerbang * ZH), h: Math.round((ENV.y1 - ENV.y0) * UNIT.gerbang * ZH) });
