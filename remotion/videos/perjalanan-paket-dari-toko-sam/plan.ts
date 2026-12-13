/* Bagian termahal perjalanan paketmu ada di kilometer terakhir: the timing and the world of this video (pure: no React here). Voice first (B88): every beat,
   move and number lands on the words of the voice (words.json -> story.json). B25: something moves about every second, something new every 3 to 4 seconds.
   signature-moment: bukti | the price card: Rp1.500 a parcel for 800 km by truck, then Rp2.500 a parcel for the courier's last few km
   motion-exception: the hook's pull-back, the wide route view and the last push into the parcel are 1.2 to 2.5 s moves across a long distance (re-framings,
   not beat pushes); the truck and the motorbike are followed by camera keys eased exactly like their own moves, so they stay still in the frame */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Key2, type P2, type P3 } from "../../src/iso.ts";

export const U = 240;                              // px per metre, the same in every place: the parcel is one size at the hook and on the doorstep (the loop)
// B106: four places on one strip, SPAN strip px apart, each in its own iso frame clipped to its span; the camera whips between neighbours
export const SPAN = 17000;
export const PLACE = { toko: 0, sortir: SPAN, jalan: 2 * SPAN, kota: 3 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
const CENTRE: Record<PlaceId, P3> = { toko: [1.7, 1.5, 0.6], sortir: [5, 4, 0], jalan: [16, 3, 0], kota: [28, -1, 0] };
/** the screen px of each place's world origin (its centre lands on the middle of the frame at zoom 1) */
export const ORIGIN = Object.fromEntries((Object.keys(CENTRE) as PlaceId[]).map((k) => { const q = isoAt(CENTRE[k], U, [0, 0]); return [k, [540 - q[0], 960 - q[1]]]; })) as unknown as Record<PlaceId, P2>;
/** a world point of a place in strip px (the camera's frame) */
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, U, ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// ---------------------------------------------------------------------------------------------------------------- real measures (metres)
export const PARCEL = { w: 0.34, d: 0.26, h: 0.18 } as const;            // a small e-commerce box (34 x 26 x 18 cm)
export const HERO_TOKO: P3 = [1.5, 1.6, 0.9];                            // on the packing bench (its top at 0.9 m)
// the sorting floor: robots of 60 x 50 cm in rows 2 m apart, chutes of 70 cm in the bands between the rows
export const ROBOT = { l: 0.6, w: 0.5, h: 0.24, tray: 0.04 } as const;
export const ROWS = [-0.8, 1.2, 3.2, 5.2, 7.2, 9.2] as const;
export const MY_ROW = 3.2;
export const CHUTE = { x: 6.0, y: 4.2, r: 0.35 } as const;
export const WRAP = { x0: -9, len: 28, n: 8, v: 0.9 } as const;          // the other robots: 8 a row, 3.5 m apart, 0.9 m/s, wrapping far outside the frame
// the road: a box truck (cab 2 m, cargo box 5.5 m, 2.5 m wide), its front at x = L
export const LANE = { y0: 5.0, y1: 7.5 } as const;
// the city: the hub (x 0..12, y -8..0) and a street of houses (front walls at y = -1), the motorbike's lane
export const HOUSES = [19, 25, 31, 37, 55] as const;                      // the last one is the viewer's: past an empty plot, the long last stretch
export const FRONT_Y = -1.0;
export const BIKE_Y = { y0: 2.7, y1: 3.5 } as const;
export const CRATE = { x0: -1.15, x1: -0.35, y0: 2.75, y1: 3.45, z0: 0.85, z1: 1.05, floor: 0.88 } as const;   // relative to the bike's x
export const CELL_X = [-1.1, -0.74] as const, CELL_Y = [2.8, 3.12] as const;
export const BIKE_PARK = 7.5;
export const PILE_B: P3 = [6.55, -2.03, 0.5];
export const stepParcel = (k: number): P3 => [HOUSES[k] - PARCEL.w / 2, -0.78, 0.15];

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
const lerp3 = (a: P3, b: P3, k: number): P3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
/** a parcel tossed from `a` to `b` between t0 and t1: a straight line in plan, an arc `lift` m high */
export const hop = (a: P3, b: P3, t: number, t0: number, t1: number, lift: number): P3 => {
  const k = clamp01((t - t0) / Math.max(1e-6, t1 - t0)), p = lerp3(a, b, k);
  return [p[0], p[1], p[2] + 4 * lift * k * (1 - k)];
};
/** eased legs with holds between them: [t0, t1, from, to] */
const legs = (list: readonly (readonly [number, number, number, number])[], t: number): number => {
  let x = list[0][2];
  for (const [a, b, f, to] of list) { if (t < a) return x; x = f + (to - f) * ease((t - a) / Math.max(1e-6, b - a)); }
  return x;
};
const centreOf = (p: P3): P3 => [p[0] + PARCEL.w / 2, p[1] + PARCEL.d / 2, p[2] + PARCEL.h / 2];

export const ZH = 6.4;                              // the hook zoom: the parcel is 74 % of the frame's width (B44)
export const HOOK_Y = 1100;                         // the parcel's centre on screen in the hook and at the loop end: below the three lines of hook text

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
    sting: starts[1] ?? 0,                          // no sting beat: the generated test still reads where the hook ends
    toko: beat("toko").a, sortir: beat("sortir").a, truk: beat("truk").a, murahB: beat("murah").a, kurir: beat("kurir").a, akhir: beat("akhir").a, bukti: beat("bukti").a, pintu: beat("pintu").a, outro, end: total,
    hop: wordAt("hook", "paketmu"), reveal: wordAt("hook", "jarak"),
    tokoW: wordAt("toko", "toko"), resi: wordAt("toko", "resi"), tempel: wordAt("toko", "ditempel"), pindai: wordAt("toko", "dipindai"), status: wordAt("toko", "status"), ubah: wordAt("toko", "berubah"),
    pusat: wordAt("sortir", "pusat"), empat: wordAt("sortir", "empat"), robot: wordAt("sortir", "robot"), ribu: wordAt("sortir", "tiga"), tujuan: wordAt("sortir", "jam"),
    trukW: wordAt("truk", "truk"), banyak: wordAt("truk", "ribuan"), ongkos: wordAt("truk", "sewanya"), murah: wordAt("truk", "juta"),
    dibagiM: wordAt("murah", "dibagi"), km800: wordAt("murah", "kilometer"), seribu: wordAt("murah", "seribu"), rupiahT: wordAt("murah", "rupiah"),
    kota: wordAt("kurir", "kotamu"), dibagi: wordAt("kurir", "dibagi"), kurirW: wordAt("kurir", "kurir"), rute: wordAt("kurir", "rutenya"), lokasi: wordAt("kurir", "lokasi"),
    berhenti: wordAt("akhir", "berhenti"), pintuW: wordAt("akhir", "pintu"), satu: wordAt("akhir", "satu"),
    bar: wordAt("bukti", "upah"), dua: wordAt("bukti", "dua"), rupiahK: wordAt("bukti", "rupiah"), kirim: wordAt("bukti", "kilometer"),
    sampai: wordAt("pintu", "jadi"), mahal: wordAt("pintu", "mahal"), selesai: wordAt("pintu", "selesai"),
  };
  const revealEnd = m.reveal + 1.4;
  const fadeA = outro - 0.5;                       // the set fades from here to the last frame, leaving the parcel on the hook's backdrop

  // ------------------------------------------------------------------------------------------------------------- the toko: a hop on "paketmu"
  const heroLift = (t: number) => 0.09 * Math.sin(Math.PI * clamp01((t - m.hop) / 0.36));
  const labelOut = (t: number) => ramp(t, m.resi, m.resi + 0.5) * (1 - ramp(t, m.tempel, m.tempel + 0.2));   // the label paper slides out of the printer
  const labelPop = (t: number) => Math.sin(Math.PI * clamp01((t - m.tempel) / 0.3));                          // and is pressed on the parcel
  const scan = (t: number) => (t >= m.pindai && t < m.pindai + 0.9 ? 1 : 0) * (0.6 + 0.4 * Math.sin((t - m.pindai) * 40));

  // ------------------------------------------------------------------------------------------------------------- the sorting floor
  const dropT = m.tujuan - 0.35;
  const myRobotX = (t: number) => legs([[m.sortir + 0.3, dropT, -2.5, CHUTE.x], [m.tujuan + 0.5, m.truk + 0.4, CHUTE.x, 12]], t);
  /** the viewer's parcel on the sorting floor: on its robot, slid over the chute, then down through it */
  const sortParcel = (t: number): P3 => {
    const x = (t < m.tujuan + 0.5 ? myRobotX(Math.min(t, dropT)) : CHUTE.x) - PARCEL.w / 2, top = ROBOT.h + ROBOT.tray;
    const y0 = MY_ROW - PARCEL.d / 2, y1 = CHUTE.y - PARCEL.d / 2;
    const slide = ramp(t, dropT + 0.05, m.tujuan + 0.05), fall = clamp01((t - m.tujuan - 0.05) / 0.4);
    return [x, y0 + (y1 - y0) * slide, top - 1.0 * fall * fall];
  };
  const otherRobotX = (row: number, i: number, t: number) => {
    const dir = row % 2 ? 1 : -1, s = (i * WRAP.len) / WRAP.n + row * 1.3 + dir * WRAP.v * t;
    return WRAP.x0 + (((s % WRAP.len) + WRAP.len) % WRAP.len);
  };

  // ------------------------------------------------------------------------------------------------------------- the road
  const truckA = m.truk + 0.5, truckB = m.kurir - 0.3;
  const truckL = (t: number) => 8 + 25 * ease((t - truckA) / (truckB - truckA));

  // ------------------------------------------------------------------------------------------------------------- the city: the motorbike's legs and stops
  const rideStart = m.rute + 0.9;
  const arrive: number[] = [m.akhir + 0.7];
  for (let k = 1; k < 4; k++) arrive.push(arrive[k - 1] + 1.5);
  arrive.push(m.sampai - 0.65);
  const stopX = HOUSES.map((h) => h + 0.72);
  const bikeLegs: [number, number, number, number][] = [[rideStart, arrive[0], BIKE_PARK, stopX[0]]];
  for (let k = 1; k < 5; k++) bikeLegs.push([arrive[k - 1] + 0.6, arrive[k], stopX[k - 1], stopX[k]]);
  const bikeX = (t: number) => legs(bikeLegs, t);
  const drops = [0, 1, 2, 3].map((k) => ({ t0: arrive[k] + 0.12, t1: arrive[k] + 0.55 }));
  const myDrop = { t0: m.sampai - 0.1, t1: m.sampai + 0.35 };
  // the crate's grey parcels and the stop that takes each: cell (x index, y index, layer)
  const crateGrey = [{ c: [0, 0, 1], stop: 0 }, { c: [1, 0, 0], stop: 1 }, { c: [0, 1, 0], stop: 2 }, { c: [0, 0, 0], stop: 3 }] as const;
  const cellAt = (bx: number, c: readonly [number, number, number]): P3 => [bx + CELL_X[c[0]], CELL_Y[c[1]], CRATE.floor + c[2] * PARCEL.h];
  const convA = m.kurir + 0.3;
  /** the viewer's parcel in the city while it is its own thing (on the belt, tossed to pile B, tossed to the crate, tossed to the doorstep); null while it rides in the crate */
  const cityParcel = (t: number): P3 | null => {
    const belt: P3 = [1.5 + 5.05 * ramp(t, convA, m.dibagi), -5.23, 0.8];
    if (t < m.dibagi) return belt;
    if (t < m.kurirW) return hop([6.55, -5.23, 0.8], PILE_B, t, m.dibagi, m.dibagi + 0.5, 0.5);
    const inCrate = cellAt(BIKE_PARK, [1, 1, 0]);
    if (t < m.kurirW + 0.5) return hop(PILE_B, inCrate, t, m.kurirW, m.kurirW + 0.5, 1.1);
    if (t < myDrop.t0) return null;
    return hop(cellAt(stopX[4], [1, 1, 0]), stepParcel(4), t, myDrop.t0, myDrop.t1, 0.6);
  };

  // ------------------------------------------------------------------------------------------------------------- the camera
  /** a camera key: the world point p sits `dy` px below the frame's middle */
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const bikeFocus = (bx: number, zoom = 0.62) => f("kota", [bx - 0.6, 0.6, 1.0], zoom);
  const FOCUS = {
    hook: f("toko", centreOf(HERO_TOKO), ZH, HOOK_Y - 960), wide: f("toko", [1.6, 1.4, 0.8], 1.0), bench: f("toko", [1.8, 1.72, 1.0], 2.3),
    sortWide: f("sortir", [-1.0, MY_ROW, 0.3], 0.85), sortPan: f("sortir", [4.6, 3.8, 0.3], 0.85), sortClose: f("sortir", [5.6, 3.8, 0.3], 1.25),
    gudang: f("kota", [6.5, -2.2, 0.8], 0.55), route: f("kota", [41, 0, 1], 0.125),
    pintu: f("kota", [HOUSES[4] - 0.3, -0.2, 0.7], 1.5), end: f("kota", centreOf(stepParcel(4)), ZH, HOOK_Y - 960),
  } as const;
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const truckFocus = (L: number) => f("jalan", [L - 3.6, 6.2, 2.0], 0.42);
  const WHIP = 0.5;
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.reveal, FOCUS.hook), k(revealEnd, FOCUS.wide),
    k(m.resi - 0.3, FOCUS.wide), k(m.resi + 0.7, FOCUS.bench), k(m.sortir, FOCUS.bench),
    k(m.sortir + WHIP, FOCUS.sortWide), k(m.ribu - 0.1, FOCUS.sortPan), k(m.ribu + 1.0, FOCUS.sortClose), k(m.truk, FOCUS.sortClose),   // the camera rides along with the viewer's robot, then closes on the chute
    k(m.truk + WHIP, truckFocus(truckL(truckA))), k(truckA, truckFocus(truckL(truckA))), k(truckB, truckFocus(truckL(truckB))), k(m.kurir, truckFocus(truckL(truckB))),
    k(m.kurir + WHIP, FOCUS.gudang), k(m.rute - 0.1, FOCUS.gudang), k(m.rute + 1.1, FOCUS.route), k(m.akhir - 0.2, FOCUS.route), k(arrive[0], bikeFocus(stopX[0])),
  ];
  for (let j = 1; j < 5; j++) keys.push(k(arrive[j - 1] + 0.6, bikeFocus(stopX[j - 1])), k(arrive[j], bikeFocus(stopX[j])));
  keys.push(k(m.sampai + 0.4, FOCUS.pintu), k(m.mahal, FOCUS.pintu), k(total, FOCUS.end));
  const placeOf = (t: number): PlaceId => t < m.sortir + WHIP / 2 ? "toko" : t < m.truk + WHIP / 2 ? "sortir" : t < m.kurir + WHIP / 2 ? "jalan" : "kota";

  const tops = [
    { id: "hook", kicker: "", headline: story.beats[idx("hook")].text },
    ...["toko", "sortir", "truk", "murah", "kurir", "akhir", "bukti", "pintu"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text })),
  ].map((x) => ({ ...x, ...beat(x.id) }));
  // the status card under the scene: what the viewer's app says at each place (hidden while the cost bar is up)
  const statuses = [
    { from: m.status, text: "Dikemas" }, { from: m.ubah, text: "Dikirim" }, { from: m.pusat, text: "Di pusat sortir" }, { from: m.trukW, text: "Dalam perjalanan" },
    { from: m.kota, text: "Di gudang kotamu" }, { from: m.kurirW, text: "Dibawa kurir" }, { from: m.sampai + 0.3, text: "Paket diterima" },
  ];
  const statusAt = (t: number) => [...statuses].reverse().find((s) => t >= s.from);
  // the price card: the truck's row on "seribu lima ratus" (gone for the city), both rows again from "upah", the courier's counting to 2.500
  const barOn = (t: number) => ramp(t, m.seribu - 0.3, m.seribu) * (1 - ramp(t, m.kurir - 0.6, m.kurir - 0.2)) + ramp(t, m.bar, m.bar + 0.3) * (1 - ramp(t, m.sampai - 0.4, m.sampai));
  const truckRp = (t: number) => 50 * Math.round(30 * ramp(t, m.seribu - 0.2, m.rupiahT + 0.2));
  const kurirRp = (t: number) => (t < m.bar ? -1 : 50 * Math.round(50 * ramp(t, m.dua - 0.2, m.rupiahK + 0.2)));
  const statusOn = (t: number) => (ramp(t, m.status - 0.05, m.status + 0.3) - ramp(t, fadeA - 0.4, fadeA)) * (1 - clamp01(barOn(t)));

  return {
    m, total, beat, wordAt, tops, placeOf, revealEnd, fadeA,
    cam: (t: number) => cam2At(keys, t),
    heroLift, labelOut, labelPop, scan,
    myRobotX, sortParcel, otherRobotX, truckL, bikeX, drops, myDrop, crateGrey, cellAt, cityParcel, arrive, stopX,
    statusAt, statusOn, barOn, truckRp, kurirRp,
    /** 0 in the plain hook, 1 once the set has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.reveal, revealEnd) * (1 - ramp(t, fadeA, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: HOOK_Y, w: Math.round((PARCEL.w + PARCEL.d) * 0.866 * U * ZH), h: Math.round(((PARCEL.w + PARCEL.d) * 0.5 + PARCEL.h) * U * ZH) });
