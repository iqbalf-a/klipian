/* Separuh anak tangga eskalator selalu jalan pulang di bawah lantai: the timing and the world of this video (pure: no React here). Voice first (B88):
   every beat, move and label lands on the words of the voice (words.json -> story.json). B25: something moves about every second (the steps never stop),
   something new every 3 to 4 s.
   signature-moment: lingkaran | the whole chain loop lights
   motion-exception: the pushes from the whole escalator onto its top end and back, and the pan along its underside, are 0.8 to 2.4 s moves over a 13 m
   machine; the last push back into the hook framing closes the loop on frame 0 */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

// B106: three places on one strip, SPAN strip px apart, each clipped to its span; the camera whips between neighbours. The same escalator is drawn
// in each: whole in a two-floor mall, close on its rails and wheels, very close on the comb plate.
export const SPAN = 14000;
export const PLACE = { mal: 0, rel: SPAN, sisir: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
export const UNIT: Record<PlaceId, number> = { mal: 60, rel: 280, sisir: 1200 };

// ------------------------------------------------------------------------------------------------------------- the escalator (metres)
// The run is along s (the escalator rises with s), drawn at world x = -s so it climbs to the upper left of the screen and its cut side (+y) faces the
// camera. A 30 degree escalator between floors 4.5 m apart, 1.6 m of flat steps at each landing, 1 m wide steps 0.4 m deep.
export const ESC = { H: 4.5, TAN: Math.tan(Math.PI / 6), LF: 1.6, TR: 1.2, R: 0.45, D: 0.4, RISE: 0.4 * Math.tan(Math.PI / 6), HALF: 0.5, WH: 0.06 } as const;
const LS = ESC.H / ESC.TAN;
export const S0 = ESC.LF + ESC.TR / 2, S1 = S0 + LS, S = S1 + ESC.TR / 2 + ESC.LF;
const g = (v: number) => (v < -ESC.TR / 2 ? 0 : v > ESC.TR / 2 ? v : (v + ESC.TR / 2) ** 2 / (2 * ESC.TR));
/** the tread height of a step whose front edge is at s on the visible run: flat, a smooth bend, 30 degrees, a bend, flat */
export const zAt = (s: number) => ESC.TAN * (g(s - S0) - g(s - S1));
/** the loop of the step chain: the visible run up, round the top sprocket, the return run down under it, round the bottom sprocket */
export const LOOP = 2 * S + 2 * Math.PI * ESC.R;
export const NSTEP = Math.round(LOOP / 0.4);
export const SP = LOOP / NSTEP;
export const TOP_C = { s: S, z: ESC.H - ESC.R }, BOT_C = { s: 0, z: -ESC.R };
/** where a step's front edge is for a loop parameter q, and how far it is turned (0 on the visible run, pi on the return run: upside down) */
export function stepPose(q0: number): { s: number; z: number; ang: number; run: "up" | "top" | "back" | "bottom" } {
  const R = ESC.R, q = ((q0 % LOOP) + LOOP) % LOOP;
  if (q < S) return { s: q, z: zAt(q), ang: 0, run: "up" };
  if (q < S + Math.PI * R) { const f = (q - S) / R; return { s: S + R * Math.sin(f), z: TOP_C.z + R * Math.cos(f), ang: f, run: "top" }; }
  if (q < 2 * S + Math.PI * R) { const s = S - (q - S - Math.PI * R); return { s, z: zAt(s) - 2 * R, ang: Math.PI, run: "back" }; }
  const f = Math.PI + (q - 2 * S - Math.PI * R) / R;
  return { s: R * Math.sin(f), z: BOT_C.z + R * Math.cos(f), ang: f, run: "bottom" };
}
/** a point of the outline of the escalator's truss in (s, z): the box round the whole loop, with the motor's pit under the upper landing */
export const TRUSS_END = S + ESC.R + 1.4;
export function trussOutline(n = 60): [number, number][] {
  const a = -ESC.R - 0.45, top: [number, number][] = [], bot: [number, number][] = [];
  for (let k = 0; k <= n; k++) { const s = a + ((TRUSS_END - a) * k) / n; top.push([s, s <= S ? zAt(s) + 0.12 : ESC.H]); bot.push([s, s <= S ? zAt(s) - 2 * ESC.R - 0.45 : ESC.H - 2 * ESC.R - 0.75]); }
  return [...top, ...bot.reverse()];
}
/** the world point of (s, y, z) */
export const W3 = (s: number, y: number, z: number): P3 => [-s, y, z];

// ------------------------------------------------------------------------------------------------------------- the strip
const CENTER: Record<PlaceId, P3> = { mal: W3(6, 0, 1.5), rel: W3(S - 2.4, 0, ESC.H - 0.6), sisir: W3(S - 0.25, 0, ESC.H) };
const orig = (pl: PlaceId): P2 => { const o0 = isoAt(CENTER[pl], UNIT[pl], [0, 0]); return [540 - o0[0], 960 - o0[1]]; };
export const ORIGIN: Record<PlaceId, P2> = { mal: orig("mal"), rel: orig("rel"), sisir: orig("sisir") };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, UNIT[pl], ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// the hook framing (B44): the whole cut-open escalator 74 % of the frame's width, under the three lines of hook text
const ENV = (() => {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const [s, z] of trussOutline()) for (const y of [-0.6, 0.6]) { const q = isoAt(W3(s, y, z), 1, [0, 0]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }
  return { x0, x1, y0, y1 };
})();
export const ZH = (0.74 * 1080) / ((ENV.x1 - ENV.x0) * UNIT.mal);
export const HOOK_Y = 1225;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));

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
    sting: beat("lingkaran").a, lingkaran: beat("lingkaran").a, rata: beat("rata").a, sisir: beat("sisir").a, pegangan: beat("pegangan").a, outro, end: total,
    separuh: wordAt("hook", "separuh"), pulang: wordAt("hook", "pulang"), bawahH: wordAt("hook", "bawah"), lantaiH: wordAt("hook", "lantai"),
    dirantai: wordAt("lingkaran", "dirantai"), lingkaranW: wordAt("lingkaran", "lingkaran"), ujung: wordAt("lingkaran", "ujung"), motor: wordAt("lingkaran", "motor"),
    roda: wordAt("lingkaran", "roda"), menarik: wordAt("lingkaran", "menarik"), anak: wordAt("lingkaran", "anak", 1), masuk: wordAt("lingkaran", "masuk"),
    turun: wordAt("lingkaran", "turun"), perut: wordAt("lingkaran", "perut"), muncul: wordAt("lingkaran", "muncul"), bawahM: wordAt("lingkaran", "bawah", 1),
    roda2: wordAt("rata", "roda"), rel: wordAt("rata", "rel"), miring: wordAt("rata", "miring"), jauh: wordAt("rata", "berjauhan"), tingkat: wordAt("rata", "bertingkat"),
    ujungR: wordAt("rata", "ujung"), rapat: wordAt("rata", "merapat"), rebah: wordAt("rata", "rebah"),
    sisirW: wordAt("sisir", "sisir"), giginya: wordAt("sisir", "giginya"), alur: wordAt("sisir", "alur"), celah: wordAt("sisir", "celahnya"),
    ditarik: wordAt("pegangan", "ditarik"), sama: wordAt("pegangan", "sama"), seiring: wordAt("pegangan", "seiring"), setengah: wordAt("pegangan", "setengah"),
    detik: wordAt("pegangan", "detik"), jadi: wordAt("pegangan", "jadi", 1), ingat: wordAt("pegangan", "ingat"),
  };
  const revealEnd = m.lantaiH + 0.35;              // the pull-back ends on "lantai": the floors are round the escalator
  const fadeA = outro - 0.5;

  // the steps run on at about half a metre a second (the source's usual speed), set so a whole number of steps passes in the video: frame 0 again at the end
  const V = (Math.round((0.5 * total) / SP) * SP) / total;
  const stepQ = (i: number, t: number) => i * SP + V * t;

  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const midX = (ENV.x0 + ENV.x1) / 2, midY = (ENV.y0 + ENV.y1) / 2;
  const hookCam = ((): readonly [number, number, number] => {
    const q = [ORIGIN.mal[0] + midX * UNIT.mal, ORIGIN.mal[1] + midY * UNIT.mal];
    return [q[0], q[1] - (HOOK_Y - 960) / ZH, ZH];
  })();
  const FOCUS = {
    hook: hookCam,
    wide: f("mal", W3(6.5, -1.5, 1.2), ZH * 0.62, 60),
    whole: f("mal", W3(6.2, 0, 1.3), ZH * 0.9, 40),
    top: f("mal", W3(S + 0.6, 0, ESC.H - 0.7), 3.4, 40),
    under: f("mal", W3(6, 0, zAt(6) - 1.0), 2.6, 0),
    bottom: f("mal", W3(0.4, 0, -0.5), 3.2, 0),
    relSlope: f("rel", W3(S - 3.4, 0.5, zAt(S - 3.4) - 0.25), 1.0, 0),
    relFlat: f("rel", W3(S - 1.2, 0.5, ESC.H - 0.25), 1.15, 0),
    sisir: f("sisir", W3(S - 0.3, 0.1, ESC.H), 1.0, -40),
    sisirIn: f("sisir", W3(S - 0.24, 0.3, ESC.H), 1.7, -40),
    hand: f("mal", W3(S - 3.2, -0.55, zAt(S - 3.2) + 0.9), 2.6, 0),
    handTop: f("mal", W3(S + 0.5, -0.4, ESC.H + 0.2), 3.0, 0),
    speed: f("mal", W3(7.0, -0.2, zAt(7) + 0.4), 1.9, 0),
  } as const;
  const WHIP = 0.5;
  // MOVE: hook hold, pull-back to the mall; the whole loop; push onto the top end; pan down the underside to the bottom; whip to the rails; pan from
  // the slope to the landing; whip to the comb; push in; whip to the mall: the handrail, its drive, the two speeds; push back into the hook framing
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.bawahH, FOCUS.hook), k(revealEnd, FOCUS.wide), k(m.lingkaran + 0.3, FOCUS.wide),
    k(m.lingkaranW, FOCUS.whole), k(m.ujung - 0.1, FOCUS.whole), k(m.motor, FOCUS.top), k(m.masuk + 0.4, FOCUS.top),
    k(m.perut + 0.2, FOCUS.under), k(m.muncul - 0.3, FOCUS.under), k(m.muncul + 0.4, FOCUS.bottom), k(m.rata, FOCUS.bottom),
    k(m.rata + WHIP, FOCUS.relSlope), k(m.tingkat + 0.6, FOCUS.relSlope), k(m.rapat - 0.3, FOCUS.relFlat), k(m.sisir, FOCUS.relFlat),
    k(m.sisir + WHIP, FOCUS.sisir), k(m.giginya, FOCUS.sisir), k(m.alur + 0.5, FOCUS.sisirIn), k(m.pegangan, FOCUS.sisirIn),
    k(m.pegangan + WHIP, FOCUS.hand), k(m.ditarik + 0.2, FOCUS.hand), k(m.sama + 0.2, FOCUS.handTop), k(m.seiring - 0.3, FOCUS.handTop),
    k(m.seiring + 0.5, FOCUS.speed), k(m.jadi, FOCUS.speed), k(outro - 0.25, FOCUS.hook), k(total, FOCUS.hook),
  ];
  const cam = (t: number): Cam2 => cam2At(keys, t);
  const placeOf = (t: number): PlaceId => t < m.rata + WHIP / 2 ? "mal" : t < m.sisir + WHIP / 2 ? "rel" : t < m.pegangan + WHIP / 2 ? "sisir" : "mal";

  const tops = ["lingkaran", "rata", "sisir", "pegangan"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: beat(id).a, b: Math.min(beat(id).b, outro) }));

  return {
    m, total, beat, wordAt, tops, placeOf, revealEnd, fadeA, cam, V, stepQ,
    /** 0 in the plain hook, 1 once the mall has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.bawahH, revealEnd) * (1 - ramp(t, fadeA, total - 0.06)),
    loopWeight: (t: number) => ramp(t, outro, total),
    /** the whole chain loop lit (the signature: "dirantai jadi satu lingkaran") */
    chainGlow: (t: number) => ramp(t, m.lingkaran, m.lingkaran + 0.3) * (1 - ramp(t, m.ujung - 0.3, m.ujung + 0.2)),
    /** a lit mark running round the loop from the top end to the bottom, on "masuk ke bawah lantai, turun lewat perut eskalator, lalu muncul lagi di bawah" */
    pulse: (t: number) => ({ on: ramp(t, m.anak - 0.2, m.anak + 0.1) * (1 - ramp(t, m.rata - 0.4, m.rata)), q: S - 1.2 + (LOOP - S + 1.2) * ramp(t, m.anak, m.bawahM + 0.2) }),
    railGlow: (t: number) => ramp(t, m.rel - 0.1, m.rel + 0.2) * (1 - ramp(t, m.sisir - 0.3, m.sisir)),
    wheelGlow: (t: number) => ramp(t, m.roda2 - 0.2, m.roda2 + 0.1) * (1 - ramp(t, m.rel + 0.3, m.rel + 0.6)),
    handGlow: (t: number) => ramp(t, m.pegangan + 0.3, m.pegangan + 0.6) * (1 - ramp(t, m.jadi - 0.3, m.jadi)),
    driveGlow: (t: number) => ramp(t, m.ditarik, m.ditarik + 0.3) * (1 - ramp(t, m.seiring - 0.3, m.seiring)),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: HOOK_Y, w: Math.round((ENV.x1 - ENV.x0) * UNIT.mal * ZH), h: Math.round((ENV.y1 - ENV.y0) * UNIT.mal * ZH) });
