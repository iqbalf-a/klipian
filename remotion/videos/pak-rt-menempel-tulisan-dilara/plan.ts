/* Pak RT Sarmin melarang warga bawa HP ke WC masjid: the timing of this video (pure: no React here, B26). Voice first (B88): every beat, move and number lands on the
   words of the voice (words.json -> story.json). B106: three places on one strip, the camera whips between them: the prayer hall (ruang), the WC corridor of the
   masjid (serambi, the hero door with the sign) and the stall cut open (bilik). B25: something moves about every second and something new every 3 to 4 seconds.
   signature-moment: wasir | the kloset seat presses down into a lens of soft vessels that swell red while the stopwatch runs past five minutes
   motion-exception: the hook's door-to-corridor pull-back and the loop-back outro are 0.7 to 1.6 s re-framings over a long distance, and the whips are 0.45 s */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, isoAt, type Key2, type P2 } from "../../src/iso.ts";

export const U = 500;                              // px per world unit (1 unit = 1 m)
export const O: P2 = [540, 1150];
export const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], U, O);
// B106 b: real measures in metres. A masjid WC door (PVC) is about 0.7 wide and 2.0 tall; an A4 sign is 0.21 x 0.297; a kloset seat is about 0.42 high;
// a person about 1.65 tall; a wall tile 0.25.
export const DOOR = { w: 0.7, h: 2.0, t: 0.04, x1: 0.3, x2: 1.35 } as const;   // the two WC doors in the back wall (WC 1 is Fikri's, with the sign)
export const SIGN = { x: 0.545, z: 1.3, w: 0.21, h: 0.297 } as const;
export const KLOSET = { x: 0.85, y: 0.5, seat: 0.42 } as const;
export const PERSON_M = 1.65;
// B106 a: three places on one strip, SPAN world px apart; order ruang | serambi | bilik so every whip but one goes to a neighbour (the one that passes the
// corridor, ruang -> bilik, is a panel wipe instead)
export const SPAN = 2800;
export const PLACE = { ruang: -SPAN, serambi: 0, bilik: SPAN } as const;

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
export const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));
export const win = (t: number, a: number, b: number, f = 0.25) => ramp(t, a, a + f) * (1 - ramp(t, b - f, b));

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.duration;
  const idx = (id: string) => story.beats.findIndex((b) => b.id === id);
  const beat = (id: string) => { const i = idx(id); return { a: starts[i], b: starts[i] + story.beats[i].dur }; };
  /** the global time a word of a beat starts (nth occurrence), 0.05 s early so the picture is there when the ear gets it (B45 c) */
  const wordAt = (id: string, w: string, nth = 0): number => {
    const b = story.beats[idx(id)];
    const hits = (b.words ?? []).filter((x) => x.w.toLowerCase().replace(/[^a-z0-9-]/g, "") === w);
    return starts[idx(id)] + (hits[nth]?.a ?? 0) - 0.05;
  };
  const outro = total - story.beats[story.beats.length - 1].dur;
  const m = {
    sting: starts[1] ?? 0, outro, end: total,
    protes: beat("protes").a, kira: beat("kira").a, antre: beat("antre").a, catat: beat("catat").a, meringis: beat("meringis").a, fakta: beat("fakta").a,
    wasir: beat("wasir").a, rak: beat("rak").a,
    reveal: 3.1, revealEnd: 4.5,
    fikriIn: wordAt("protes", "fikri"), protesW: wordAt("protes", "protes"), cuma: wordAt("protes", "cuma"), pak: wordAt("protes", "pak"), hpnya: wordAt("protes", "hp-nya"),
    masuk: wordAt("protes", "masuk"), adab: wordAt("kira", "adab"), cemplung: wordAt("kira", "kecemplung"), senyum: wordAt("kira", "senyum"),
    antrean: wordAt("antre", "antrean"), dari: wordAt("antre", "dari"), video: wordAt("antre", "video"), sunyi: wordAt("antre", "sunyi"),
    tulis: wordAt("catat", "mencatat"), masuk2: wordAt("catat", "masuk"), keluar: wordAt("catat", "keluar"), lima: wordAt("catat", "lima"), menit: wordAt("catat", "menit"),
    miring: wordAt("meringis", "miring"), ringis: wordAt("meringis", "meringis"), nggak: wordAt("meringis", "nggak"),
    sodor: wordAt("fakta", "menyodorkan"), riset: wordAt("fakta", "penelitian"), pemain: wordAt("fakta", "pemain"), lebih: wordAt("fakta", "lebih"), lima5: wordAt("fakta", "lima"),
    empat: wordAt("wasir", "empat"), duduk: wordAt("wasir", "duduk"), tekan: wordAt("wasir", "menekan"), pembuluh: wordAt("wasir", "pembuluh"),
    rakW: wordAt("rak", "rak"), tempel: wordAt("rak", "menempel"), tulisan: wordAt("rak", "tulisan"),
  };
  // the camera: world px of the strip (a place's own frame + its PLACE offset)
  const f = (pl: keyof typeof PLACE, p: P2, zoom: number) => [PLACE[pl] + p[0], p[1], zoom] as const;
  const FOCUS = {
    hook: f("serambi", P(SIGN.x, 0, SIGN.z + 0.05), 2.52),
    wide: f("serambi", [1150, 930], 0.52),
    protes: f("serambi", [560, 1000], 0.86),
    kira: f("serambi", [820, 1080], 0.7),
    antre: f("serambi", [1000, 1180], 0.66),
    catat: f("serambi", [800, 900], 0.86),
    rak: f("serambi", [1450, 1330], 0.78),
    bilik: f("bilik", [700, 1020], 0.95), bilikNear: f("bilik", [690, 1060], 1.18), bilikWide: f("bilik", [780, 1000], 0.78),
    ruang: f("ruang", [1000, 1450], 0.62), ruangNear: f("ruang", [860, 1640], 0.92),
  } as const;
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const WHIP = 0.45;
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.reveal, FOCUS.hook), k(m.revealEnd, FOCUS.wide),                                 // the door, then the corridor around it
    k(m.fikriIn + 0.3, FOCUS.wide), k(m.fikriIn + 1.8, FOCUS.protes), k(m.kira, FOCUS.protes),            // Fikri walks in; push to the door and Pak Sarmin
    k(m.kira + 1.2, FOCUS.kira), k(m.antre, FOCUS.kira), k(m.antrean + 0.2, FOCUS.kira), k(m.antrean + 1.5, FOCUS.antre),
    k(m.dari - 0.1, FOCUS.antre), k(m.dari - 0.1 + WHIP, FOCUS.bilik), k(m.sunyi, FOCUS.bilik), k(m.sunyi + 1.4, FOCUS.bilikNear),   // whip: behind the door
    k(m.catat, FOCUS.bilikNear), k(m.catat + WHIP, FOCUS.catat), k(m.keluar - 0.2, FOCUS.catat), k(m.keluar + 1.0, FOCUS.protes),     // whip back: the clock
    k(m.meringis, FOCUS.protes), k(m.meringis + WHIP, FOCUS.ruang), k(m.ringis - 0.3, FOCUS.ruang), k(m.ringis + 1.0, FOCUS.ruangNear),
    k(m.wasir - 0.17, FOCUS.ruangNear), k(m.wasir - 0.17, FOCUS.bilikWide), k(m.duduk, FOCUS.bilikWide), k(m.duduk + 1.4, FOCUS.bilikNear),    // the wipe hides the cut
    k(m.rak, FOCUS.bilikNear), k(m.rak + WHIP, FOCUS.rak), k(m.tempel + 0.6, FOCUS.rak), k(m.outro, FOCUS.wide), k(total, FOCUS.hook),
  ];
  /** which place each beat is in (B106 a, set.json "places") */
  const placeOf = (t: number): keyof typeof PLACE =>
    t < m.dari ? "serambi" : t < m.catat ? "bilik" : t < m.meringis ? "serambi" : t < m.wasir - 0.17 ? "ruang" : t < m.rak ? "bilik" : "serambi";
  return {
    m, total, beat, wordAt, starts, placeOf,
    cam: (t: number) => cam2At(keys, t),
    /** 0 in the hook (only the door on its PVC texture), 1 once the corridor has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.reveal, m.revealEnd) * (1 - ramp(t, outro, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
    /** the door of WC 1 in degrees (negative: it opens inward, into the stall). B106 j: shut at frame 0 and shut, held, at the end */
    door: (t: number) => -78 * (win(t, m.masuk - 0.5, m.masuk + 0.7, 0.35) + win(t, m.keluar - 0.2, m.keluar + 1.1, 0.35)),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y, w, h). B44: the door is 71 % of the width at frame 0 (0.7 m x 433 px/m x 2.52). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 960, w: Math.round(DOOR.w * U * Math.cos(Math.PI / 6) * 2.52), h: 1920 });
