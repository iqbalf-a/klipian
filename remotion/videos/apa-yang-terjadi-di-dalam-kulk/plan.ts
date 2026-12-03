/* Pintu kulkas dibiarkan terbuka? Dapurmu malah makin panas: the timing of this video (pure: no React here). Voice first (B88): every beat, move and number lands
   on the words of the voice (words.json -> story.json). B25: something moves about every second and something new comes every 3 to 4 seconds.
   signature-moment: belakang | heat leaves the back
   motion-exception: the hook's plain-to-set reveal and the loop-back outro are 0.7 to 1.6 s moves across a long distance (re-framings, not beat pushes) */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, type Key2 } from "../../src/iso.ts";

export const U = 600;                              // px per world unit (1 unit about 1 m)
export const O: readonly [number, number] = [560, 1230];
export const FRIDGE = { x1: 0.7, y1: 0.6, h: 1.35 } as const;   // the body is [0,0,0] to [x1, y1, h]; the door hinge is on the left of the front face
export const DOOR_MAX = 76;                        // degrees: the door swings out to the left of the frame, so it never leaves the picture

const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const ease = (k: number) => { const c = clamp01(k); return c < 0.5 ? 4 * c * c * c : 1 - Math.pow(-2 * c + 2, 3) / 2; };
const ramp = (t: number, a: number, b: number) => ease((t - a) / Math.max(1e-6, b - a));

export function makePlan(story: StoryT) {
  const starts = story.beats.map((_, i) => story.beats.slice(0, i).reduce((a, b) => a + b.dur, 0));
  const total = story.duration;                    // the beats add up to it (to a float rounding error)
  const idx = (id: string) => story.beats.findIndex((b) => b.id === id);
  const beat = (id: string) => { const i = idx(id); return { a: starts[i], b: starts[i] + story.beats[i].dur }; };
  /** the global time a word of a beat starts (nth occurrence), 0.05 s early so the picture is there when the ear gets it (B45) */
  const wordAt = (id: string, w: string, nth = 0): number => {
    const b = story.beats[idx(id)];
    const hits = (b.words ?? []).filter((x) => x.w.toLowerCase().replace(/[^a-z0-9-]/g, "") === w);
    return starts[idx(id)] + (hits[nth]?.a ?? 0) - 0.05;
  };
  const outro = total - story.beats[story.beats.length - 1].dur;
  const m = {
    sting: starts[1] ?? 0,                          // no sting beat (nointip): the generated test still reads where the hook ends
    udara: beat("udara").a, kompresor: beat("kompresor").a, listrik: beat("listrik").a, ac: beat("ac").a, belakang: beat("belakang").a, tutup: beat("tutup").a, outro, end: total,
    reveal: 2.6, revealEnd: 4.3,
    closeAt: wordAt("tutup", "tutup"),
    pillCycles: wordAt("kompresor", "dua"), pillWatt: wordAt("listrik", "tujuh"), pillMyth: wordAt("belakang", "kulkas"),
    heatOut: wordAt("belakang", "dibuang"), heatAdd: wordAt("belakang", "ditambah"), roomWarm: wordAt("belakang", "ruangan"),
    comp: wordAt("kompresor", "kompresor"), fast: wordAt("kompresor", "menyala"),
  };
  // the camera: world px at the drawing's own scale (REST = the hook: the fridge fills the frame); every key is a re-framing of 0.8 to 1.6 s
  const FOCUS = { hook: [540, 960, 1], open: [430, 800, 1.05], side: [770, 815, 1.05], meter: [1200, 1090, 1.3], wide: [900, 900, 0.52], room: [1240, 1010, 0.58] } as const;
  const k = (t: number, f: readonly [number, number, number]): Key2 => ({ t, x: f[0], y: f[1], zoom: f[2] });
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.reveal, FOCUS.hook), k(m.revealEnd, FOCUS.wide),
    k(m.udara + 0.2, FOCUS.wide), k(m.udara + 1.6, FOCUS.open), k(m.kompresor - 0.1, FOCUS.open),
    k(m.kompresor + 1.0, FOCUS.side), k(m.listrik - 0.1, FOCUS.side),
    k(m.listrik + 1.1, FOCUS.meter), k(m.ac - 0.1, FOCUS.meter),
    k(m.ac + 1.3, FOCUS.wide), k(m.belakang - 0.1, FOCUS.wide),
    k(m.belakang + 1.0, FOCUS.side), k(m.roomWarm - 0.5, FOCUS.side), k(m.roomWarm + 0.9, FOCUS.room), k(m.tutup - 0.1, FOCUS.room),
    k(m.tutup + 1.3, FOCUS.open), k(m.closeAt + 0.6, FOCUS.open), k(total, FOCUS.hook),
  ];
  const tops = [
    { id: "hook", kicker: "", headline: story.beats[idx("hook")].text },
    ...["udara", "kompresor", "listrik", "ac", "belakang", "tutup"].map((id) => ({ id, kicker: { udara: "udara masuk", kompresor: "mesin kulkas", listrik: "tagihan listrik", ac: "ide nekat", belakang: "ke mana panasnya", tutup: "jadi" }[id] as string, headline: story.beats[idx(id)].text })),
  ].map((x) => ({ ...x, ...beat(x.id) }));

  /** the door angle in degrees: ajar at frame 0, swung open, shut on the word "tutup", and ajar again as the loop comes home */
  const door = (t: number): number => {
    const open = 62 + (DOOR_MAX - 62) * ramp(t, 0.3, 1.6);
    const shut = 1 - ramp(t, m.closeAt, m.closeAt + 0.55);
    const again = ramp(t, outro, total);
    return t < m.closeAt ? open : t < outro ? open * shut : 62 * again;
  };
  const state = (t: number) => {
    const opened = Math.min(1, door(t) / 40);
    return {
      door: door(t),
      warmIn: opened * ramp(t, m.udara + 0.6, m.udara + 1.4) * (1 - ramp(t, m.kompresor + 1, m.kompresor + 2)) + 0.0,
      cold: opened,                                                                                      // the cold mist that spills from the open door
      cabin: t < m.udara ? 0.4 : 0.4 + 0.3 * Math.sin((t - m.udara) * 1.7) * opened,                        // the cabin gauge: naik turun
      comp: t < m.comp ? 0 : t < m.fast ? (Math.floor((t - m.comp) / 1.6) % 2 === 0 ? 1 : 0) : (Math.floor((t - m.fast) / 0.45) % 2 === 0 ? 1 : 0) * (t < m.tutup ? 1 : 0),
      meter: (t < m.listrik - 1 ? 0 : 1) * ramp(t, m.listrik - 1, m.listrik + 1.5) * (1 - ramp(t, m.closeAt, m.closeAt + 1)),
      heatOut: ramp(t, m.heatOut, m.heatOut + 0.9) * (1 - ramp(t, m.closeAt, m.closeAt + 1)),
      heatAdd: ramp(t, m.heatAdd, m.heatAdd + 0.9) * (1 - ramp(t, m.closeAt, m.closeAt + 1)),
      room: 0.3 + 0.5 * ramp(t, m.heatOut, m.roomWarm + 1.8) * (1 - ramp(t, outro, total)),
    };
  };
  return {
    m, total, beat, wordAt, tops, state,
    cam: (t: number) => cam2At(keys, t),
    /** 0 in the plain hook, 1 once the set has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.reveal, m.revealEnd) * (1 - ramp(t, outro, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 586, y: 1060, w: 676, h: 1140 });
