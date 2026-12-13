/* Satu dari tiga ember air PDAM hilang sebelum sampai ke keranmu: the timing and the world of this video (pure: no React here). Voice first (B88): every
   beat, move and number lands on the words of the voice (words.json -> story.json). B25: something moves about every second, something new every 3 to 4 s.
   signature-moment: hilang | the main pipe cracks open under the street
   motion-exception: the hook's pull-back, the pans along the treatment plant and the street, and the push onto the crack are 0.6 to 1.5 s re-framings over
   long distances (the plant is 90 m long, the street 60 m); the last push back into the three buckets closes the loop on frame 0 */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

// B106: three places on one strip, SPAN strip px apart, each in its own iso frame clipped to its span; the camera whips between neighbours
export const SPAN = 14000;
export const PLACE = { rumah: 0, ipa: SPAN, jalan: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
/** px per metre of each place: the buckets are filmed close (0.3 m things), the plant and the street far (tens of metres) */
export const UNIT: Record<PlaceId, number> = { rumah: 400, ipa: 40, jalan: 40 };
const orig = (pl: PlaceId): P2 => { const o0 = isoAt([0, 0, 0], UNIT[pl], [0, 0]); return [540 - o0[0], 960 - o0[1]]; };
export const ORIGIN: Record<PlaceId, P2> = { rumah: orig("rumah"), ipa: orig("ipa"), jalan: orig("jalan") };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, UNIT[pl], ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// ---------------------------------------------------------------------------------------------------------------- real measures (metres)
/** a 15 litre plastic bucket: 26 cm across the foot, 32 cm across the rim, 30 cm high; three in a row on the yard, 0.66 m apart */
export const BK = { r0: 0.13, r1: 0.16, h: 0.3, full: 0.26 } as const;
export const EMBER: P3[] = [-1, 0, 1].map((k) => [k * 0.33, -k * 0.33, 0]);
export const LOST = 2;                                   // the third bucket is the one that is lost
/** the house wall of the yard (its face at y = wallY), the tap over the lost bucket */
export const YARD = { wallY: -0.75, tapZ: 0.62 } as const;

/** the treatment plant, along +x in the order the water flows (x ranges), every basin 2.4 m high above the ground */
export const IPA = {
  river: [-46, -34] as const, intake: [-34, -31] as const,
  bak: [-27, -20] as const, flok: [-17, -6] as const, kolam: [-3, 13] as const, filter: [16, 25] as const, res: [28, 40] as const,
  half: 4, halfBig: 5.5, wall: 0.3, top: 2.4, water: 2.0,
} as const;
/** the street: houses behind the road, the main pipe under the near pavement, the ground cut open at y = CUT */
export const ST = { road: [-4, 4] as const, CUT: 6, pipeZ: -1.2, pipeR: 0.3, deep: -6, leakX: -21, x0: -60, x1: 60 } as const;
/** the four houses' middles along the street (7 m wide, 2 m apart): A a meter read wrong, B yours, C a connection with no meter, D a tapped connection */
export const HOUSE = { A: -14.5, B: -5.5, C: 3.5, D: 12.5 } as const;
export const RISER_Y = -7.5;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));

export const ZH = 1.27;                              // the hook zoom: the three buckets are 74 % of the frame's width (B44)
export const HOOK_Y = 1240;                          // the buckets' middle on screen in the hook and at the loop end: below the three lines of hook text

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
    sting: beat("olah").a, olah: beat("olah").a, pipa: beat("pipa").a, hilang: beat("hilang").a, angka: beat("angka").a, tips: beat("tips").a, outro, end: total,
    satu: wordAt("hook", "satu"), hilangH: wordAt("hook", "hilang"), keran: wordAt("hook", "keranmu"),
    sungai: wordAt("olah", "sungai"), keruh: wordAt("olah", "keruh"), klor: wordAt("olah", "klor"), bahan: wordAt("olah", "bahan"), gumpal: wordAt("olah", "menggumpal"),
    endap: wordAt("olah", "mengendap"), kolam: wordAt("olah", "kolam"), sisanya: wordAt("olah", "sisanya"), saring: wordAt("olah", "disaring"),
    res: wordAt("pipa", "reservoir"), lalu: wordAt("pipa", "lalu"), pipaW: wordAt("pipa", "pipa"), bawah: wordAt("pipa", "bawah"), rumahmu: wordAt("pipa", "rumahmu"),
    perjalanan: wordAt("pipa", "perjalanan"), hilangP: wordAt("pipa", "hilang"),
    bocor: wordAt("hilang", "bocor"), retak: wordAt("hilang", "retak"), lagi: wordAt("hilang", "sebagian", 1), tercatat: wordAt("hilang", "tercatat"),
    meteran: wordAt("hilang", "meteran"), tanpa: wordAt("hilang", "sambungan"), liar: wordAt("hilang", "sambungan", 1), liarW: wordAt("hilang", "liar"),
    tahun: wordAt("angka", "tahun"), rata: wordAt("angka", "rata-rata"), persen: wordAt("angka", "persen"), tigaA: wordAt("angka", "tiga", 1),
    jernih: wordAt("angka", "air", 1), dibayar: wordAt("angka", "tanpa"),
    jadi: wordAt("tips", "jadi"), pipaT: wordAt("tips", "pipa"), bocorT: wordAt("tips", "bocor"), lapor: wordAt("tips", "laporkan"), karena: wordAt("tips", "karena"),
  };
  const revealEnd = m.keran + 0.3;                  // the pull-back ends on "keranmu": the tap over the lost bucket is in the frame
  const fadeA = outro - 0.5;

  /** the water in a bucket (m above its floor): full, except the lost one, which drains on "hilang" in the hook and is full again when we come back */
  const level = (i: number, t: number) => i !== LOST || t < m.hilangH || t > m.olah + 1 ? BK.full : Math.max(0.025, BK.full - (t - m.hilangH) * 0.3);

  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const FOCUS = {
    hook: f("rumah", [0, 0, BK.h / 2], ZH, HOOK_Y - 960),
    yard: f("rumah", [0.1, -0.35, 0.45], 0.62),
    sungai: f("ipa", [-34, 0, 0.5], 1.25), klor: f("ipa", [-23, -1, 1.5], 1.7), flok: f("ipa", [-11.5, 0, 2], 1.45),
    kolam: f("ipa", [5, 4, 1.2], 1.15), filter: f("ipa", [20.5, 4, 1.2], 1.6), res: f("ipa", [34, 3, 1.6], 1.3),
    pipeIn: f("jalan", [-30, ST.CUT, ST.pipeZ], 1.5), under: f("jalan", [-12, 2, -0.6], 1.0), house: f("jalan", [HOUSE.B, -6, 1.2], 1.15),
    wide: f("jalan", [-4, -1, -0.5], 0.55), crack: f("jalan", [ST.leakX, ST.CUT, ST.pipeZ - 0.2], 1.7),
    meterA: f("jalan", [HOUSE.A + 1.5, RISER_Y, 0.4], 1.3), noMeter: f("jalan", [HOUSE.C + 1.5, RISER_Y, 0.5], 1.3), tap: f("jalan", [HOUSE.D - 1.5, RISER_Y + 1.5, 0.4], 1.3),
    card: f("jalan", [-8, 1, -0.8], 0.62, -260), surface: f("jalan", [ST.leakX, 3.5, -0.4], 1.4),
  } as const;
  const WHIP = 0.5;
  // MOVE: hook hold, pull-back to the yard; whip to the plant; pans along the basins; whip to the street; pans along the pipe and the houses; the card's
  // wide; pushes onto the crack and the surface; whip home and the push back into the buckets
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.hilangH + 0.6, FOCUS.hook), k(revealEnd, FOCUS.yard), k(m.olah, FOCUS.yard),
    k(m.olah + WHIP, FOCUS.sungai), k(m.klor - 0.5, FOCUS.sungai), k(m.klor + 0.4, FOCUS.klor), k(m.bahan - 0.1, FOCUS.klor), k(m.bahan + 0.8, FOCUS.flok), k(m.gumpal + 0.6, FOCUS.flok),
    k(m.endap - 0.3, FOCUS.kolam), k(m.sisanya - 0.1, FOCUS.kolam), k(m.saring + 0.3, FOCUS.filter), k(m.pipa - 0.1, FOCUS.filter), k(m.res, FOCUS.res), k(m.lalu, FOCUS.res),
    k(m.lalu + WHIP, FOCUS.pipeIn), k(m.pipaW + 0.2, FOCUS.pipeIn), k(m.bawah + 0.4, FOCUS.under), k(m.rumahmu - 0.6, FOCUS.under), k(m.rumahmu + 0.2, FOCUS.house),
    k(m.perjalanan - 0.2, FOCUS.house), k(m.perjalanan + 0.7, FOCUS.wide), k(m.hilang, FOCUS.wide),
    k(m.hilang + 0.6, FOCUS.crack), k(m.lagi - 0.1, FOCUS.crack), k(m.tercatat + 0.4, FOCUS.meterA), k(m.tanpa - 0.4, FOCUS.meterA), k(m.tanpa + 0.5, FOCUS.noMeter),
    k(m.liar - 0.4, FOCUS.noMeter), k(m.liar + 0.5, FOCUS.tap), k(m.angka - 0.1, FOCUS.tap), k(m.angka + 1.0, FOCUS.card), k(m.jernih - 0.5, FOCUS.card),
    k(m.jernih + 0.4, FOCUS.crack), k(m.tips - 0.1, FOCUS.crack), k(m.pipaT + 0.2, FOCUS.surface), k(m.karena, FOCUS.surface),
    k(m.karena + WHIP, FOCUS.yard), k(m.karena + WHIP + 0.4, FOCUS.yard), k(outro - 0.3, FOCUS.hook), k(total, FOCUS.hook),
  ];
  const cam = (t: number): Cam2 => cam2At(keys, t);
  const placeOf = (t: number): PlaceId => t < m.olah + WHIP / 2 ? "rumah" : t < m.lalu + WHIP / 2 ? "ipa" : t < m.karena + WHIP / 2 ? "jalan" : "rumah";

  const tops = ["olah", "pipa", "hilang", "angka", "tips"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: beat(id).a, b: Math.min(beat(id).b, outro) }));

  /** how much the crack leaks (0..1): it opens on the turn and keeps leaking to the end of the street */
  const leak = (t: number) => ramp(t, m.hilang, m.hilang + 0.35);
  /** the share of the flow that goes on past the leak: all of it before the crack, then two of three (33,9 %) */
  const flowPast = (t: number) => 1 - 0.339 * leak(t);

  return {
    m, total, beat, wordAt, tops, placeOf, revealEnd, fadeA, cam, level, leak, flowPast,
    /** 0 in the plain hook, 1 once the set has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.hilangH + 0.6, revealEnd - 0.3) * (1 - ramp(t, fadeA, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => {
  const u = UNIT.rumah * ZH, w = 2 * 0.66 * 0.866 * u + 2 * 1.2247 * BK.r1 * u;
  return { x: 540, y: HOOK_Y, w: Math.round(w), h: Math.round((BK.h + 2 * BK.r1 * 0.5) * u) };
};
