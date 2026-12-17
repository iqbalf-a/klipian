/* Kartu tolmu nggak punya baterai, listriknya dikirim gerbang tol: the timing and the world of this video (pure: no React here). Voice first (B88):
   every beat, move and label lands on the words of the voice (words.json -> story.json). B25: the card bobs, the gate's lanes queue and tap all video
   long, the field pulses; something new every 3 to 4 s.
   signature-moment: nyala | the field lights the chip
   motion-exception: the whips between the reader, the toll plaza and the card on the dashboard are 0.5 s moves over places thousands of px apart */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Cam2, type Key2, type P2, type P3 } from "../../src/iso.ts";

// B106: three places on one strip, SPAN strip px apart, each clipped to its span; the camera whips between neighbours.
export const SPAN = 16000;
export const PLACE = { pembaca: 0, gerbang: SPAN, kartu: 2 * SPAN } as const;
export type PlaceId = keyof typeof PLACE;
export const UNIT: Record<PlaceId, number> = { pembaca: 2600, gerbang: 58, kartu: 5000 };

// ------------------------------------------------------------------------------------------------------------- the card (metres; ID-1 size)
/** a contactless card: length along x, width along y, each of its three layers T thick (drawn a little thicker than the real 0.76 mm card) */
export const CARD = { L: 0.0856, W: 0.054, T: 0.0006 } as const;
/** the chip on the inlay (local card coordinates, centre) and its side; the antenna's turns run round the inlay's edge */
export const CHIP = { x: -0.024, y: 0.006, s: 0.007 } as const;
export const COIL = { in0: 0.004, step: 0.0028, turns: 4 } as const;

// ------------------------------------------------------------------------------------------------------------- place pembaca: the reader on the gate's kiosk
// The kiosk's top at z 0; the reader panel in it, its lid hinged on the far edge (y = RD.y0); under the lid the board with the reader's coil.
export const KIOSK = { x0: -0.3, x1: 0.3, y0: -0.22, y1: 0.2, z0: -1.4 } as const;
export const RD = { x0: -0.1, x1: 0.1, y0: -0.07, y1: 0.07, lid: 0.004 } as const;
export const RCOIL = { in0: 0.012, step: 0.0055, turns: 4 } as const;
export const HOVER = 0.06;                               // the card's height over the reader in the hook (and the loop-back)
export const RULER_X = 0.14;

// ------------------------------------------------------------------------------------------------------------- place gerbang: the toll plaza
// The road runs along x; cars drive towards -x (away to the upper left), so the driver (on the right) sits on the near (+y) side, where each lane's
// kiosk stands on the island. Islands every PITCH m, lanes between them.
export const PITCH = 4.2, LANES = [-6.3, -2.1, 2.1, 6.3] as const, ISLANDS = [-8.4, -4.2, 0, 4.2, 8.4] as const;
export const ISL = { x0: -7.5, x1: 5.5, w: 1.0, h: 0.25 } as const;
export const XSTOP = 0.45;                                // a car's centre when its driver's window is at the kiosk
export const KH = 1.15;                                  // the kiosk's top height
export const ARM = { x: -3.3, len: 2.9, z: 1.0 } as const;
export const CAR = { L: 4.4, W: 1.75 } as const;
export const SLOT = 6.4;
export const HERO_LANE = 2;                              // lane index of the viewer's car (lane y 2.1, its kiosk on island 4.2)

// ------------------------------------------------------------------------------------------------------------- place kartu: the dashboard
export const TRAY = { x0: -0.13, x1: 0.06, y0: -0.07, y1: 0.075 } as const;
export const WALLET = { x0: 0.075, x1: 0.3, y0: -0.05, y1: 0.05, h: 0.004 } as const;
export const CARD_K: P2 = [-0.035, 0.0];                 // the card lying on the tray
export const SLIDE = 0.105;                              // how far the card slides into the wallet's pocket

// ------------------------------------------------------------------------------------------------------------- the strip
const CENTER: Record<PlaceId, P3> = { pembaca: [0, 0, 0.04], gerbang: [0, 3, 1], kartu: [0, 0, 0] };
const orig = (pl: PlaceId): P2 => { const o0 = isoAt(CENTER[pl], UNIT[pl], [0, 0]); return [540 - o0[0], 960 - o0[1]]; };
export const ORIGIN: Record<PlaceId, P2> = { pembaca: orig("pembaca"), gerbang: orig("gerbang"), kartu: orig("kartu") };
export const stripAt = (pl: PlaceId, p: P3): P2 => { const q = isoAt(p, UNIT[pl], ORIGIN[pl]); return [q[0] + PLACE[pl], q[1]]; };

// the hook framing (B44): the card hovering over the reader, 75 % of the frame's width, under the three lines of hook text
const ENV = (() => {
  let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
  for (const x of [-CARD.L / 2, CARD.L / 2]) for (const y of [-CARD.W / 2, CARD.W / 2]) for (const z of [HOVER, HOVER + 3 * CARD.T]) {
    const q = isoAt([x, y, z], 1, [0, 0]); x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]);
  }
  return { x0, x1, y0, y1 };
})();
export const ZH = (0.75 * 1080) / ((ENV.x1 - ENV.x0) * UNIT.pembaca);
export const HOOK_Y = 1240;

const TAU = Math.PI * 2;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
export const wrap = (v: number, lo: number, hi: number) => lo + ((((v - lo) % (hi - lo)) + (hi - lo)) % (hi - lo));
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
/** a car leaving the kiosk: 1.8 m/s² for 3 s, then steady */
const away = (tau: number) => tau <= 0 ? 0 : tau < 3 ? 0.9 * tau * tau : 8.1 + 5.4 * (tau - 3);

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
    sting: beat("isi").a, isi: beat("isi").a, mati: beat("mati").a, medan: beat("medan").a, nyala: beat("nyala").a, hasil: beat("hasil").a, outro, end: total,
    baterai: wordAt("hook", "baterai"), listriknya: wordAt("hook", "listriknya"), gerbangH: wordAt("hook", "gerbang"), udara: wordAt("hook", "udara"),
    oktober: wordAt("isi", "oktober"), uang: wordAt("isi", "uang"), elektronik: wordAt("isi", "elektronik"), dalam: wordAt("isi", "dalam"),
    chipI: wordAt("isi", "chip"), kawat: wordAt("isi", "kawat"), melingkar: wordAt("isi", "melingkar"), tepinya: wordAt("isi", "tepinya"),
    saldomu: wordAt("mati", "saldomu"), tersimpan: wordAt("mati", "tersimpan"), tapi: wordAt("mati", "tapi"), dompet: wordAt("mati", "dompet"),
    chipnyaM: wordAt("mati", "chipnya"), total: wordAt("mati", "total"), lalu: wordAt("mati", "lalu"), mana: wordAt("mati", "mana"),
    kumparan: wordAt("medan", "kumparan"), memancarkan: wordAt("medan", "memancarkan"), magnet: wordAt("medan", "magnet"), bolak: wordAt("medan", "bolak-balik"),
    tiga: wordAt("medan", "tiga"), juta: wordAt("medan", "juta"), detik: wordAt("medan", "detik"),
    dekat: wordAt("nyala", "dekat"), paling: wordAt("nyala", "paling"), sepuluh: wordAt("nyala", "sepuluh"), senti: wordAt("nyala", "senti"), jarak: wordAt("nyala", "jarak"),
    menembus: wordAt("nyala", "menembus"), lilitan: wordAt("nyala", "lilitan"), membangkitkan: wordAt("nyala", "membangkitkan"), listrik: wordAt("nyala", "listrik"),
    chipnya: wordAt("nyala", "chipnya"), hidup: wordAt("nyala", "hidup"),
    saldo: wordAt("hasil", "saldo"), dipotong: wordAt("hasil", "dipotong"), ditulis: wordAt("hasil", "ditulis"), palang: wordAt("hasil", "palang"),
    terbuka: wordAt("hasil", "terbuka"), menjauh: wordAt("hasil", "menjauh"), kembali: wordAt("hasil", "kembali"), tanpa: wordAt("hasil", "tanpa"),
  };
  const revealEnd = m.gerbangH + 0.6;            // the pull-back off the card ends on "gerbang tol"
  const WHIP = 0.5;
  const toGate = m.isi - 0.2, toCard = m.dalam - 0.15, toReader = m.medan - 0.1, toGate2 = m.palang - 0.1, toHook = m.kembali - 0.1;

  // ------------------------------------------------------------------------------------------------------------- the card
  const bobK = Math.max(1, Math.round(total / 4));
  const bob = (t: number) => 0.0025 * Math.cos((TAU * bobK * t) / total);   // cos: still at the seam, so the loop's last frame meets frame 0
  /** the card's height over the reader (place pembaca): hovering in the hook and the loop-back; lifted out of the frame while the reader opens, down
      to 10 cm on "sepuluh senti", in to the hover height on "jarak" */
  const cardZ = (t: number) => {
    if (t > toGate2 && t < toGate2 + 1.4) return 0.34;   // lifted away while the lid shuts (the camera is at the plaza then)
    if (t < toGate || t >= toGate2 + 1.4) return HOVER + bob(t);   // gone from the reader while the camera is away: it is not there when the lid opens
    const zz = lerp(0.34, 0.1, ramp(t, m.dekat - 0.2, m.senti + 0.3));
    const k = ramp(t, m.jarak, m.jarak + 0.6);
    return lerp(zz, HOVER + bob(t), k);
  };
  /** the lid of the reader: 0 shut, 1 open (place pembaca) */
  const lid = (t: number) => ramp(t, m.kumparan - 0.45, m.kumparan + 0.2) * (1 - ramp(t, toGate2 + 0.6, toGate2 + 1.2));
  /** the field over the reader's coil: 0 none, 1 full */
  const field = (t: number) => ramp(t, m.memancarkan, m.magnet + 0.4) * (1 - ramp(t, toGate2 + 0.6, toGate2 + 1.2));
  /** the hook's waves (the claim, before the coil is shown) */
  const waves = (t: number) => ramp(t, m.listriknya, m.listriknya + 0.4) * (1 - ramp(t, toGate - WHIP - 0.3, toGate - WHIP));
  /** how lit the chip is (place pembaca): a glimpse in the hook on "udara", the signature on "Chipnya hidup" */
  const chipLit = (t: number) => Math.max(ramp(t, m.udara, m.udara + 0.25) * (1 - ramp(t, toGate - WHIP - 0.3, toGate - WHIP)), ramp(t, m.chipnya, m.chipnya + 0.2) * (1 - ramp(t, m.palang - 0.3, m.palang)));
  /** the current round the card's coil */
  const current = (t: number) => ramp(t, m.membangkitkan, m.membangkitkan + 0.4) * (1 - ramp(t, toGate2 + 0.6, toGate2 + 1.2));
  /** the card seen through (its top layer faded) so its coil shows */
  const xray = (t: number) => ramp(t, m.menembus - 0.2, m.lilitan + 0.2) * (1 - ramp(t, m.palang - 0.3, m.palang));
  /** the layers apart (place kartu) */
  const explode = (t: number) => ramp(t, m.dalam, m.dalam + 0.7) * (1 - ramp(t, m.tapi, m.tapi + 0.45));
  /** the card's slide into the wallet (place kartu): 0 on the tray, 1 in the pocket */
  const slide = (t: number) => ramp(t, m.dompet - 0.25, m.dompet + 0.6);
  /** the ruler beside the card (place pembaca) */
  const ruler = (t: number) => ramp(t, m.paling - 0.2, m.paling + 0.2) * (1 - ramp(t, m.menembus + 0.6, m.menembus + 1.0));

  // ------------------------------------------------------------------------------------------------------------- the toll plaza
  // Every other lane: a car stops at the kiosk, taps, the arm opens, it leaves, the queue moves up one car; whole cycles in the video (the loop clock).
  const NC = [6, 5, 0, 7];                                             // cycles per video per lane (lane 2 is the viewer's)
  const PH = [0.13, 0.57, 0, 0.81];
  const cycle = (lane: number, t: number) => (t * NC[lane]) / total + PH[lane];
  /** the cars of a lane at t: their index (for colour) and centre x */
  const laneCars = (lane: number, t: number): { i: number; x: number }[] => {
    const out: { i: number; x: number }[] = [];
    if (lane === HERO_LANE) {
      // the viewer's car waits at the kiosk until the arm opens on "terbuka", then leaves; the queue behind moves up one car
      const go = m.terbuka + 0.25;
      out.push({ i: -1, x: XSTOP - away(t - go) });
      const step = ramp(t, go + 1.0, go + 2.6);   // after the viewer's car is well clear
      for (let s = 1; s <= 5; s++) out.push({ i: s, x: XSTOP + (s - step) * SLOT });
      return out;
    }
    const P = total / NC[lane], u = cycle(lane, t), f0 = Math.floor(u);
    for (let i = f0 - 1; i <= f0 + 6; i++) {
      const c = u - i;                                                   // >= 0: it has left the kiosk; < 0: it waits in the queue
      if (c > 1.8 || c < -6) continue;
      if (c >= 0) { out.push({ i, x: XSTOP - away(c * P) }); continue; }
      const k = -Math.floor(c), slot = k - ease(clamp01((c + k - 0.3) / 0.4));   // the queue moves up once the car ahead is well away
      out.push({ i, x: XSTOP + slot * SLOT });
    }
    return out;
  };
  /** a lane's arm: 0 shut, 1 open (the viewer's on "terbuka") */
  const armOpen = (lane: number, t: number) => {
    if (lane === HERO_LANE) return ramp(t, m.palang, m.terbuka + 0.35);
    const f = cycle(lane, t) - Math.floor(cycle(lane, t));
    return f > 0.7 ? ramp(f, 0.88, 1) : 1 - ramp(f, 0.42, 0.56);
  };
  /** the viewer's driver holds the card out at the kiosk until "menjauh" */
  const reach = (t: number) => 1 - ramp(t, m.menjauh - 0.2, m.menjauh + 0.3);
  const walker = (x0: number, dir: 1 | -1, t: number, span = 30) => wrap(x0 + (dir * 2 * span * t) / total, -span, span);

  // ------------------------------------------------------------------------------------------------------------- the camera
  const f = (pl: PlaceId, p: P3, zoom: number, dy = 0) => { const q = stripAt(pl, p); return [q[0], q[1] - dy / zoom, zoom] as const; };
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const hookCam = (_t: number) => { const q = stripAt("pembaca", [0, 0, HOVER]);   // fixed: the card bobs in the frame, the frame does not (B41: the loop meets frame 0)
    return { x: q[0], y: q[1] - (HOOK_Y - 960) / ZH, zoom: ZH }; };
  const FOCUS = {
    rWide: f("pembaca", [0, 0, 0.05], 1.0, 160),
    gWide: f("gerbang", [-0.5, 2.6, 1.0], 1.0, 120),
    gTap: f("gerbang", [0.1, 3.4, 1.0], 2.3, 120),
    kCard: f("kartu", [0.04, 0.0, 0.0], 1.05, 120),
    kChip: f("kartu", [CARD_K[0] + CHIP.x, CHIP.y - 0.04, 0.02], 2.1, 120),
    kCoil: f("kartu", [CARD_K[0], -0.03, 0.02], 1.5, 120),
    kSaldo: f("kartu", [CARD_K[0] + CHIP.x, CHIP.y, 0.0], 1.9, -60),
    kWallet: f("kartu", [0.09, 0.0, 0.0], 1.2, 140),
    kAsk: f("kartu", [0.09, 0.0, 0.0], 1.4, 140),
    rLid: f("pembaca", [0, 0, 0.0], 1.25, 120),
    rField: f("pembaca", [0, 0, 0.08], 0.92, 120),
    rRuler: f("pembaca", [0.04, 0, 0.12], 0.95, 120),
    rCard: f("pembaca", [0, 0, 0.05], 1.6, 120),
    rChip: f("pembaca", [CHIP.x / 2, CHIP.y / 2, HOVER], 3.15, 60),   // the signature: the card about 65 % of the width, the lit chip left of centre
    gGo: f("gerbang", [-1.5, 3.0, 1.0], 1.9, 120),
    gOut: f("gerbang", [-4.5, 2.5, 1.0], 1.45, 120),
  } as const;
  // HOLD+PULL: the hook, the card big under the text over the shut reader, pulling back onto the reader on "Listriknya ... gerbang tol"
  // WHIP+PUSH: to the toll plaza wide (the queues, the office), pushing onto the viewer's tap at the kiosk
  // WHIP+PUSH+PAN: to the card on the dashboard, its layers apart; onto the chip, along the coil, the saldo, sliding with it to the wallet, the question
  // WHIP+HOLD: to the reader, the lid flips open on the coil, the field rises and flips (held wide while it counts)
  // DROP+PUSH: the card comes down by the ruler into the field, push in on it, onto the lit chip (the signature)
  // WHIP+TRACK: to the plaza, the arm opens, the viewer's car pulls away
  // WHIP+HOLD: into the hook framing over the reader (the loop)
  const keys: Key2[] = [
    k(toGate, FOCUS.gWide), k(m.uang - 0.4, FOCUS.gWide), k(m.elektronik + 0.5, FOCUS.gTap), k(toCard - WHIP, FOCUS.gTap),
    k(toCard, FOCUS.kCard), k(m.chipI - 0.3, FOCUS.kCard), k(m.chipI + 0.3, FOCUS.kChip), k(m.kawat - 0.2, FOCUS.kChip), k(m.melingkar + 0.3, FOCUS.kCoil),
    k(m.saldomu - 0.2, FOCUS.kCoil), k(m.tersimpan + 0.2, FOCUS.kSaldo), k(m.tapi - 0.1, FOCUS.kSaldo), k(m.dompet + 0.4, FOCUS.kWallet), k(m.lalu, FOCUS.kWallet),
    k(m.mana + 0.4, FOCUS.kAsk), k(toReader - WHIP, FOCUS.kAsk),
    k(toReader, FOCUS.rLid), k(m.kumparan + 0.4, FOCUS.rLid), k(m.magnet + 0.2, FOCUS.rField), k(m.detik, FOCUS.rField),
    k(m.paling, FOCUS.rRuler), k(m.senti + 0.2, FOCUS.rRuler), k(m.menembus, FOCUS.rCard), k(m.listrik, FOCUS.rCard), k(m.chipnya, FOCUS.rChip),
    k(m.ditulis + 0.4, FOCUS.rChip), k(toGate2 - WHIP, FOCUS.rCard),
    k(toGate2, FOCUS.gGo), k(m.menjauh, FOCUS.gGo), k(toHook - WHIP, FOCUS.gOut), k(toHook, FOCUS.gOut),
  ];
  const cam = (t: number): Cam2 => {
    if (t < toGate - WHIP) {
      // the hook: the card big under the text, pulling back onto the reader on "Listriknya ... gerbang tol"
      const h = hookCam(t), w = FOCUS.rWide, kk = ramp(t, m.listriknya, revealEnd);
      return { x: lerp(h.x, w[0], kk), y: lerp(h.y, w[1], kk), zoom: Math.exp(lerp(Math.log(h.zoom), Math.log(w[2]), kk)) };
    }
    if (t < toGate) {
      const a = FOCUS.rWide, b = cam2At(keys, toGate), w = ramp(t, toGate - WHIP, toGate);
      return { x: lerp(a[0], b.x, w), y: lerp(a[1], b.y, w), zoom: Math.exp(lerp(Math.log(a[2]), Math.log(b.zoom), w)) };
    }
    if (t < toHook) return cam2At(keys, t);
    // the loop-back: whip into the hook framing
    const from = cam2At(keys, toHook), h = hookCam(t), w = ramp(t, toHook, toHook + 0.6);
    return { x: lerp(from.x, h.x, w), y: lerp(from.y, h.y, w), zoom: Math.exp(lerp(Math.log(from.zoom), Math.log(h.zoom), w)) };
  };

  const tops = ["isi", "mati", "medan", "nyala", "hasil"].map((id) => ({ id, kicker: story.beats[idx(id)].kicker ?? "", headline: story.beats[idx(id)].text, a: id === "isi" ? toCard - 0.1 : beat(id).a, b: Math.min(beat(id).b, outro) }));   // isi opens on the plaza, where the top line (the card's insides) has nothing to name yet

  return {
    m, total, beat, wordAt, tops, revealEnd, cam, cardZ, lid, field, waves, chipLit, current, xray, explode, slide, ruler, laneCars, armOpen, reach, walker,
    toGate, toCard, toReader, toGate2, toHook,
    loopWeight: (t: number) => ramp(t, outro, total),
    /** the saldo card (place kartu, then the rewrite at the reader) */
    saldoCard: (t: number) => Math.max(ramp(t, m.saldomu, m.saldomu + 0.3) * (1 - ramp(t, m.tapi - 0.3, m.tapi)), ramp(t, m.saldo - 0.1, m.saldo + 0.25) * (1 - ramp(t, m.palang - 0.3, m.palang))),
    /** the rewrite: the bar shortens on "dipotong", the cells are written again on "ditulis ulang" */
    cut: (t: number) => ramp(t, m.dipotong, m.dipotong + 0.4),
    write: (t: number) => clamp01((t - m.ditulis) / 0.6),
    /** the counter of the field's flips per second (place pembaca) */
    flips: (t: number) => ramp(t, m.tiga - 0.1, m.tiga + 0.15) * (1 - ramp(t, m.dekat - 0.3, m.dekat)),
    flipCount: (t: number) => 13_560_000 * ease(clamp01((t - m.tiga) / Math.max(0.3, m.detik - m.tiga))),
    /** the field's own direction (shown slowed down millions of times): it flips faster once the voice says "bolak-balik" */
    flipSign: (t: number) => Math.sin(TAU * (t < m.bolak ? 1.0 : 2.2) * t),
    ask: (t: number) => ramp(t, m.lalu, m.lalu + 0.3) * (1 - ramp(t, toReader - WHIP - 0.2, toReader - WHIP)),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y = its centre, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
/** the card's box for the style report: the hook framing (75 %), and its main shot, the push onto the lit chip in the folder story's nyala beat (65 %) */
const SIG_AT = [30.86, 39.7] as const;
export const HERO_BOX_AT = (t: number) => t >= SIG_AT[0] && t < SIG_AT[1]
  ? { x: 540, y: 960, w: Math.round(CARD.L * UNIT.pembaca * 3.15), h: Math.round(CARD.W * UNIT.pembaca * 3.15) }
  : t < 1 ? { x: 540, y: HOOK_Y, w: Math.round((ENV.x1 - ENV.x0) * UNIT.pembaca * ZH), h: Math.round((ENV.y1 - ENV.y0) * UNIT.pembaca * ZH) } : { x: 540, y: 960, w: 0, h: 0 };
