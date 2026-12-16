/* Mesin sortir bandara menemukan kopermu cuma dengan menghitung jarak: the timing and the world of this video (pure: no React here). Voice first (B88):
   every beat, move and label lands on the words of the voice (words.json -> story.json). B25: the sorter's trays run all video long, people walk, the
   scanner belt runs; something new every 3 to 4 s.
   signature-moment: hitung | the count carries the bag
   motion-exception: the whips between the check-in hall, the scanner tunnel and the sorter hall are 0.5 s moves over places thousands of px apart; the
   camera rides along with the viewer's tray while the voice follows it (the hook, the count, the tilt), so those stretches move at the tray's speed */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

// B106: three places on one strip, SPAN strip px apart, each clipped to its span; the camera whips between neighbours.
export const SPAN = 16000;
export const PLACE = { konter: 0, pindai: SPAN, sortir: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
export const UNIT: Record<PlaceId, number> = { konter: 80, pindai: 300, sortir: 70 };

// ------------------------------------------------------------------------------------------------------------- the suitcase (metres)
/** a hard-shell suitcase lying on its back: length along x, width along y, height (its thickness) along z */
export const BAG = { L: 0.7, W: 0.46, H: 0.27 } as const;

// ------------------------------------------------------------------------------------------------------------- the check-in hall (place konter; x to the lower right, y to the lower left, z up)
// A row of counters along x. Each counter: the agent's desk, then the weighing belt running along y from the passenger (+y) back to the wall (-y),
// where it goes through an opening with rubber flaps. The viewer's counter is number 0.
export const DESK = { y0: -1.0, y1: -0.35, z: 1.05 } as const;
export const SCALE = { x0: 0.45, x1: 1.25, y0: -2.75, y1: 0.55, z: 0.36 } as const;
export const WALL_Y = -2.75, COUNTER_GAP = 3.4;
export const PAX: P2 = [1.75, 1.25];                 // the viewer, standing at the scale's front
export const BAG_FLOOR: P2 = [0.85, 1.25];          // the bag beside them before it goes on the scale
export const BAG_SCALE_Y = -0.05;                   // where it stands on the scale

// ------------------------------------------------------------------------------------------------------------- the scanner tunnel (place pindai)
// The collector belt runs along x (towards +x) behind the wall; the tunnel's arch stands over it at x 0, with readers above, on both sides and under a
// gap in the belt. The near side's cover is cut away (DESIGN-iso 9: an opened thing shows its depth) so the readers inside are seen.
export const BELT = { y0: -0.5, y1: 0.5, z: 0.72, gap: 0.08 } as const;
export const ARCH = { x0: -0.45, x1: 0.45, y0: -0.85, y1: 0.85, z: 1.95, post: 0.12 } as const;
export const TUNNEL_WALL_X = -2.6;

// ------------------------------------------------------------------------------------------------------------- the sorter hall (place sortir)
// One straight run of the tilt-tray sorter along x (trays travel towards +x), its trays on a frame at TZ; the loop's turns and return run are outside
// every frame (they wrap at +-RUN). Chutes leave on the near (+y) side down to the baggage dollies; the induction belt joins from the far side.
export const TZ = 1.1, TRAY = { L: 1.3, W: 1.1, T: 0.06, lip: 0.05 } as const, PITCH = 1.5, RUN = 60, N_TRAY = (2 * RUN) / PITCH;
export const CHUTE = { y0: 0.55, y1: 3.4, w: 1.4, zTop: 0.98, zEnd: 0.52, gap: 4.5 } as const;
export const DOLLY = { y0: 3.6, y1: 5.4, w: 1.5, z: 0.48 } as const;
export const INDUCT = { y0: -6.5, y1: -0.55, w: 1.0 } as const;
export const XI = -30;                                // the induction point: the viewer's bag goes onto its tray here
export const MES_Y = -3.6;                            // the manual encoding desk on the far side, past a side chute

// ------------------------------------------------------------------------------------------------------------- the strip
const CENTER: Record<PlaceId, P3> = { konter: [0.8, 0, 0.8], pindai: [0, 0, 0.9], sortir: [XI, 0, TZ] };
const orig = (pl: PlaceId): P2 => { const o0 = isoAt(CENTER[pl], UNIT[pl], [0, 0]); return [540 - o0[0], 960 - o0[1]]; };
export const ORIGIN: Record<PlaceId, P2> = { konter: orig("konter"), pindai: orig("pindai"), sortir: orig("sortir") };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, UNIT[pl], ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// the hook framing (B44): the viewer's tray with the suitcase on it, 75 % of the frame's width, under the three lines of hook text
const ENV = (() => {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const x of [-TRAY.L / 2, TRAY.L / 2]) for (const y of [-TRAY.W / 2, TRAY.W / 2]) for (const z of [TZ - 0.35, TZ + TRAY.T + BAG.H]) {
    const q = isoAt([x, y, z], 1, [0, 0]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]);
  }
  return { x0, x1, y0, y1 };
})();
export const ZH = (0.75 * 1080) / ((ENV.x1 - ENV.x0) * UNIT.sortir);
export const HOOK_Y = 1230;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
export const wrap = (v: number, lo: number, hi: number) => lo + ((((v - lo) % (hi - lo)) + (hi - lo)) % (hi - lo));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;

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
    sting: beat("label").a, label: beat("label").a, baca: beat("baca").a, hitung: beat("hitung").a, miring: beat("miring").a, hasil: beat("hasil").a, outro, end: total,
    menghitungH: wordAt("hook", "menghitung"), jarak: wordAt("hook", "jarak"), ia: wordAt("hook", "ia"),
    konter: wordAt("label", "konter"), kopermuL: wordAt("label", "kopermu"), labelW: wordAt("label", "label"), bergaris: wordAt("label", "bergaris"),
    sepuluh: wordAt("label", "sepuluh"), nomor: wordAt("label", "nomor"), plat: wordAt("label", "plat"), kode: wordAt("label", "kode"), urut: wordAt("label", "urut"),
    balik: wordAt("baca", "balik"), lewat: wordAt("baca", "lewat"), dinding: wordAt("baca", "dinding"), terowongan: wordAt("baca", "terowongan"), kamera: wordAt("baca", "kameranya"),
    banyak: wordAt("baca", "banyak"), terselip: wordAt("baca", "terselip"), terbaca: wordAt("baca", "terbaca"), sistem: wordAt("baca", "sistem"), pesawat: wordAt("baca", "pesawat"),
    jalurS: wordAt("hitung", "jalur"), nggak: wordAt("hitung", "nggak"), kopermuH: wordAt("hitung", "kopermu"), naik: wordAt("hitung", "naik"), nampan: wordAt("hitung", "nampan"),
    mesin: wordAt("hitung", "mesin"), putaran: wordAt("hitung", "putaran"), tiap: wordAt("hitung", "tiap"), posisi: wordAt("hitung", "posisi"), ingatan: wordAt("hitung", "ingatannya"),
    melaju: wordAt("miring", "melaju"), tiga: wordAt("miring", "tiga"), saat: wordAt("miring", "saat"), pas: wordAt("miring", "pas"), pesawatmu: wordAt("miring", "pesawatmu"),
    miringW: wordAt("miring", "miring"), meluncur: wordAt("miring", "meluncur"), turun: wordAt("miring", "turun"),
    gagal: wordAt("hasil", "gagal"), dibelokkan: wordAt("hasil", "dibelokkan"), petugas: wordAt("hasil", "petugas"), sisanya: wordAt("hasil", "sisanya"),
    dua: wordAt("hasil", "dua"), sehari: wordAt("hasil", "sehari"), terminal: wordAt("hasil", "terminal"), semuanya: wordAt("hasil", "semuanya"),
  };
  const revealEnd = m.jarak + 0.5;               // the pull-back ends on "jarak": the sorter comes in round the tray
  const fadeA = outro - 0.5;

  // ------------------------------------------------------------------------------------------------------------- the sorter
  // Every tray moves V m/s and wraps at +-RUN; V * total is one whole round of the run, so every tray (and the viewer's) is back where it began.
  const V = (2 * RUN) / total;
  const tOn = m.naik + 0.45;                                          // the viewer's bag lands on its tray at XI
  const tTilt = m.miringW - 0.2;                                      // its tray tilts on "miring"
  const trayX = (i: number, t: number) => wrap(-RUN + i * PITCH + V * t, -RUN, RUN);
  // the viewer's tray: the one that is at XI on tOn
  const J = Math.round(wrap(XI - V * tOn + RUN, 0, 2 * RUN) / PITCH) % N_TRAY;
  const xJ0 = wrap(-RUN + J * PITCH, -RUN, RUN);
  const jx = (t: number) => wrap(xJ0 + V * t, -RUN, RUN);
  // the snapped J moves the landing by under half a pitch: the chute and the induction follow the tray, not the other way round
  const XIr = jx(tOn), XCr = jx(tTilt + 0.35);                       // the tilt ends right over chute 7
  const chuteX = (n: number) => XCr + (n - 7) * CHUTE.gap;            // chutes numbered along the run, the viewer's is 7
  const tNo = m.dibelokkan + 0.1;                                      // the bag whose label was not read tilts off to the far side on "dibelokkan"
  const R = (J + 9) % N_TRAY;                                          // its tray, a few trays ahead of the viewer's
  const XM = wrap(-RUN + R * PITCH + V * tNo, -RUN, RUN);
  const XD = (chuteX(2) + chuteX(3)) / 2;                            // the drive unit with its counted wheel, between two chutes on the near side
  /** the drive wheel's turns (it turns once per metre of the trays' travel: 1 m round its rim at r 0.16 m) */
  const turns = (t: number) => V * t;
  /** where the viewer's suitcase is and how it lies. `tray` true while it rides its tray; `tilt` the tray's (and the bag's) tilt in radians to +y */
  const bag = (t: number): { at: P3; tray: boolean; tilt: number; slope: number; seen: boolean } => {
    const tx = jx(t);
    // on its tray; while the tray tilts the bag slides to the tray's low edge
    const onTray = (tt: number) => ({ at: [jx(tt), tt > tTilt && tt < 54.5 ? (TRAY.W / 2) * ramp(tt, tTilt, tTilt + 0.35) : 0, TZ + TRAY.T] as P3, tray: true, tilt: trayTilt(tt), slope: 0, seen: true });
    if (t > 54.5 || t < m.label) return onTray(t);                    // the hook and the loop-back (out of every frame before it comes back on)
    if (t < tOn - 1.4) return { at: [tx, 0, TZ], tray: true, tilt: 0, slope: 0, seen: false };
    if (t < tOn) { const k = ease((t - (tOn - 1.4)) / 1.4); return { at: [XIr, lerp(INDUCT.y0 + 1.2, 0, k), TZ + TRAY.T], tray: false, tilt: 0, slope: 0, seen: true }; }
    if (t < tTilt + 0.35) return onTray(t);
    // slides off its tray, down the chute, into the dolly
    const s0 = tTilt + 0.35, s1 = m.turun + 0.15, kk = clamp01((t - s0) / (s1 - s0));   // steady: clear of the next tray at once
    const y = lerp(TRAY.W / 2 + 0.05, DOLLY.y0 + 0.7, kk), slope = Math.atan2(CHUTE.zTop - CHUTE.zEnd, CHUTE.y1 - CHUTE.y0);
    const z = y < CHUTE.y1 ? lerp(CHUTE.zTop, CHUTE.zEnd, (y - CHUTE.y0) / (CHUTE.y1 - CHUTE.y0)) + 0.03 : DOLLY.z + 0.04;
    return { at: [XCr, y, Math.min(TZ, z)], tray: false, tilt: 0, slope: y < CHUTE.y1 ? slope : 0, seen: true };
  };
  /** a tray's tilt: the viewer's on "miring", the unread bag's to the far side on "dibelokkan" */
  const trayTilt = (t: number, i = J) => {
    const a = 0.5;
    if (i === J) return a * (ramp(t, tTilt, tTilt + 0.35) - ramp(t, tTilt + 1.4, tTilt + 2.0));
    if (i === R) return -a * (ramp(t, tNo, tNo + 0.35) - ramp(t, tNo + 1.4, tNo + 2.0));
    return 0;
  };
  /** the unread bag: rides tray R until it tilts, then slides down the side chute to the desk */
  const noRead = (t: number): { at: P3; tray: boolean } | null => {
    const xr = wrap(-RUN + R * PITCH + V * t, -RUN, RUN);
    if (t < tNo + 0.35) return t > 40 ? { at: [xr, 0, TZ + TRAY.T], tray: true } : null;
    const k = clamp01((t - tNo - 0.35) / 1.2), y = lerp(-TRAY.W / 2 - 0.05, MES_Y + 1.1, k);   // steady: clear before the next tray comes (DESIGN-iso 12)
    return { at: [XM, y, lerp(TZ, 0.82, k)], tray: false };
  };

  // the people of the halls and the scanner belt's bags: all on the loop clock (whole cycles in the video, B29)
  const walker = (x0: number, dir: 1 | -1, t: number, span = 30) => wrap(x0 + (dir * 2 * span * t) / total, -span, span);
  /** the check-in: the viewer's bag stands beside them, goes on the scale on "kopermu", gets its label, then the belt takes it into the wall */
  const konterBag = (t: number): { at: P3; on: "floor" | "scale" | "belt"; tag: number } => {
    const tag = ramp(t, m.bergaris - 0.2, m.bergaris + 0.4);
    if (t < m.kopermuL - 0.2) return { at: [BAG_FLOOR[0], BAG_FLOOR[1], 0], on: "floor", tag: 0 };
    if (t < m.kopermuL + 0.5) { const k = ease((t - m.kopermuL + 0.2) / 0.7); return { at: [lerp(BAG_FLOOR[0], 0.85, k), lerp(BAG_FLOOR[1], BAG_SCALE_Y, k), lerp(0, SCALE.z, k) + Math.sin(k * Math.PI) * 0.35], on: "scale", tag }; }
    const go = m.urut + 0.3;
    if (t < go) return { at: [0.85, BAG_SCALE_Y, SCALE.z], on: "scale", tag };
    return { at: [0.85, BAG_SCALE_Y - 0.9 * (t - go), SCALE.z], on: "belt", tag };
  };
  /** the scanner belt: the viewer's bag passes the arch on "kameranya ... banyak sisi" */
  const tScan = m.terselip - 0.2;                                       // the bag is over the belt's gap (the reader under it) on "terselip"
  const pindaiX = (t: number) => (t - tScan) * 0.3;
  /** how strongly the readers light the bag (0..1) */
  const scan = (t: number) => ramp(t, m.kamera - 0.1, m.kamera + 0.4) * (1 - ramp(t, m.terbaca + 0.2, m.terbaca + 0.6));

  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  /** riding along with the viewer's tray: its centre at screen y `sy` */
  const ride = (t: number, zoom: number, sy: number, dx = 0) => { const q = stripAt("sortir", [jx(t) + dx, 0, TZ]); return { x: q[0], y: q[1] - (sy - 960) / zoom, zoom }; };
  /** a pindai focus moved along the belt with the viewer's bag */
  const follow = (fc: readonly [number, number, number], t: number) => { const a = stripAt("pindai", [pindaiX(t), 0, 0]), b = stripAt("pindai", [0, 0, 0]); return [fc[0] + a[0] - b[0], fc[1] + a[1] - b[1], fc[2]] as const; };
  const FOCUS = {
    kWide: f("konter", [0.4, 0.4, 0.9], 1.15, 30),
    kScale: f("konter", [0.85, 0.2, 0.7], 2.3, 60),
    kTag: f("konter", [0.6, -0.2, 0.9], 2.6, 160),
    kWall: f("konter", [0.85, -1.6, 0.7], 1.8, 60),
    pWide: f("pindai", [-0.4, 0, 0.9], 0.62, 60),
    pScan: f("pindai", [0, 0, 1.0], 1.0, 40),
    pTuck: f("pindai", [0, 0.2, 0.7], 1.55, 0),
    sHall: f("sortir", [XIr + 6, 1.2, 0.6], 0.62, 40),
    sInduct: f("sortir", [XIr, -2.2, 1.0], 1.35, 60),
    sDrive: f("sortir", [XD - 0.3, 0.6, 0.8], 1.9, 60),
    sChute: f("sortir", [XCr, 2.6, 0.7], 1.3, 0),
    sDesk: f("sortir", [XM, -2.4, 0.8], 1.45, 40),
    sAll: f("sortir", [XCr - 2, 0.8, 0.6], 0.5, 0),
  } as const;
  const WHIP = 0.5;
  // MOVE: ride with the viewer's tray (the hook), pull back to the run as the sorter comes in; whip to the check-in hall, push onto the scale and the
  // label; follow the bag to the wall; whip behind the wall to the scanner tunnel, push onto the arch while it reads; whip to the sorter hall: the
  // induction belt, the drive's counted wheel, then ride with the tray again until it tilts; settle on the chute; pan to the desk; pull back on the
  // whole hall; whip into the riding hook framing to close the loop
  const keys: Key2[] = [
    k(m.konter - 0.1, FOCUS.kWide), k(m.kopermuL - 0.1, FOCUS.kWide), k(m.labelW, FOCUS.kScale), k(m.bergaris + 0.4, FOCUS.kTag), k(m.urut + 0.2, FOCUS.kTag),
    k(m.baca + 0.2, FOCUS.kWall), k(m.balik, FOCUS.kWall), k(m.balik + WHIP, FOCUS.pWide), k(m.lewat, FOCUS.pWide),
    // the camera keeps the viewer's bag in the frame as the belt carries it through and out of the arch
    k(m.kamera + 0.3, follow(FOCUS.pScan, m.kamera + 0.3)), k(m.terselip - 0.2, follow(FOCUS.pScan, m.terselip - 0.2)), k(m.terselip + 0.3, follow(FOCUS.pTuck, m.terselip + 0.3)),
    k(m.sistem, follow(FOCUS.pTuck, m.sistem)), k(m.pesawat, follow(FOCUS.pScan, m.pesawat)), k(m.hitung, follow(FOCUS.pScan, m.hitung)),
    k(m.hitung + WHIP, FOCUS.sHall), k(m.nggak + 0.3, FOCUS.sHall), k(m.kopermuH, FOCUS.sInduct), k(m.mesin - 0.3, FOCUS.sInduct),
    k(m.mesin + 0.4, FOCUS.sDrive), k(m.tiap - 0.2, FOCUS.sDrive),
  ];
  const keys2: Key2[] = [
    k(m.turun - 0.6, FOCUS.sChute), k(m.hasil + 0.3, FOCUS.sChute), k(m.dibelokkan - 0.3, FOCUS.sDesk), k(m.petugas + 0.5, FOCUS.sDesk),
    k(m.sisanya + 0.6, FOCUS.sAll), k(m.semuanya - 0.1, FOCUS.sAll),
  ];
  const rideA = m.tiap + 0.6;                                          // the camera has caught the tray after the wheel
  const cam = (t: number): Cam2 => {
    // the hook: riding with the tray, then pulling back on "menghitung jarak"
    if (t < m.konter - 0.1) {
      const z = Math.exp(lerp(Math.log(ZH), Math.log(1.05), ramp(t, m.ia, revealEnd)));
      const hook = ride(t, ZH, HOOK_Y), wide = ride(t, 1.05, 1080, 2.5);
      const kk = ramp(t, m.ia, revealEnd), base = { x: lerp(hook.x, wide.x, kk), y: lerp(hook.y, wide.y, kk), zoom: z };
      const w = ramp(t, m.konter - 0.1 - WHIP, m.konter - 0.1), to = cam2At(keys, m.konter - 0.1);
      return { x: lerp(base.x, to.x, w), y: lerp(base.y, to.y, w), zoom: Math.exp(lerp(Math.log(base.zoom), Math.log(to.zoom), w)) };
    }
    if (t < rideA - 0.9) return cam2At(keys, t);
    // the count and the tilt: riding with the tray, the memory card above it; settle on the chute once the bag slides
    if (t < m.turun - 0.6) {
      const r = ride(t, 1.7, 1180), from = cam2At(keys, t), w = ramp(t, rideA - 0.9, rideA), to = cam2At(keys2, m.turun - 0.6), w2 = ramp(t, tTilt + 0.1, m.turun - 0.6);
      const a = { x: lerp(from.x, r.x, w), y: lerp(from.y, r.y, w), zoom: Math.exp(lerp(Math.log(from.zoom), Math.log(r.zoom), w)) };
      return { x: lerp(a.x, to.x, w2), y: lerp(a.y, to.y, w2), zoom: Math.exp(lerp(Math.log(a.zoom), Math.log(to.zoom), w2)) };
    }
    if (t < m.semuanya - 0.1) return cam2At(keys2, t);
    // the loop-back: whip into the riding hook framing
    const from = cam2At(keys2, m.semuanya - 0.1), h = ride(t, ZH, HOOK_Y), w = ramp(t, m.semuanya - 0.1, m.semuanya + 0.6);
    return { x: lerp(from.x, h.x, w), y: lerp(from.y, h.y, w), zoom: Math.exp(lerp(Math.log(from.zoom), Math.log(h.zoom), w)) };
  };
  const placeOf = (t: number): PlaceId => t < m.konter - 0.1 - WHIP / 2 ? "sortir" : t < m.balik + WHIP / 2 ? "konter" : t < m.hitung + WHIP / 2 ? "pindai" : "sortir";

  const tops = ["label", "baca", "hitung", "miring", "hasil"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: beat(id).a, b: Math.min(beat(id).b, outro) }));

  return {
    m, total, beat, wordAt, tops, revealEnd, fadeA, cam, placeOf, V, J, R, XIr, XCr, XM, XD, chuteX, trayX, jx, turns, bag, trayTilt, noRead, walker, konterBag,
    pindaiX, scan, tOn, tTilt,
    /** 0 in the plain hook, 1 once the sorter hall has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.ia, revealEnd) * (1 - ramp(t, fadeA, total - 0.06)),
    loopWeight: (t: number) => ramp(t, outro, total),
    /** the label card (place konter): the ten digits, big */
    tagCard: (t: number) => ramp(t, m.sepuluh - 0.2, m.sepuluh + 0.2) * (1 - ramp(t, m.urut + 0.7, m.urut + 1.0)),
    /** the memory card (the signature): the count and the bag's place in it, from "Tiap putaran" until the bag slides */
    memCard: (t: number) => ramp(t, m.tiap - 0.1, m.tiap + 0.3) * (1 - ramp(t, m.meluncur, m.meluncur + 0.4)),
    /** the count the sorter keeps for the viewer's bag, from its landing on the tray (the encoder's metres, 1 a metre) */
    count: (t: number) => Math.max(0, V * (Math.min(t, tTilt) - tOn)),
    target: V * (tTilt - tOn),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: HOOK_Y, w: Math.round((ENV.x1 - ENV.x0) * UNIT.sortir * ZH), h: Math.round((ENV.y1 - ENV.y0) * UNIT.sortir * ZH) });
