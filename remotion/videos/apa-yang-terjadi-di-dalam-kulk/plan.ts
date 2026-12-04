/* Pintu kulkas dibiarkan terbuka? Dapurmu malah makin panas: the timing of this video (pure: no React here). Voice first (B88): every beat, move and number lands
   on the words of the voice (words.json -> story.json). B25: something moves about every second and something new comes every 3 to 4 seconds.
   signature-moment: belakang | heat leaves the back
   motion-exception: the hook's plain-to-set reveal and the loop-back outro are 0.7 to 1.6 s moves across a long distance (re-framings, not beat pushes) */
import type { StoryT } from "../../src/schema.ts";
import { cam2At, type Key2 } from "../../src/iso.ts";

export const U = 600;                              // px per world unit (1 unit about 1 m)
export const O: readonly [number, number] = [560, 1230];
// B106: a real two-door fridge (about 62 cm wide, 66 cm deep with its doors, 150 cm tall, the freezer on top): the body is [0,0,0] to [w, d, h], the doors are
// slabs t thick in front of it (y = d to d + t), the main door's hinge is the front left corner, the freezer starts at z = split
export const FRIDGE = { w: 0.62, d: 0.6, t: 0.06, h: 1.5, split: 1.05 } as const;
// B106: four places on one strip, SPAN world px apart (each drawn in its own iso frame and clipped to its span); the camera whips between them
export const SPAN = 2600;
export const PLACE = { dapur: 0, penampang: SPAN, meteran: 2 * SPAN, belakang: -SPAN }   // belakang sits left of the kitchen: every whip goes to a neighbour or passes one place as const;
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
    comp: wordAt("kompresor", "kompresor"), fast: wordAt("kompresor", "menyala"), termo: wordAt("kompresor", "termostat"),
  };
  // the camera: world px of the strip (a place's own frame + its PLACE offset). Inside a place every key is a re-framing of 0.8 to 1.6 s; between places a 0.5 s whip
  const f = (pl: keyof typeof PLACE, x: number, y: number, zoom: number) => [PLACE[pl] + x, y, zoom] as const;
  const FOCUS = {
    hook: f("dapur", 500, 980, 0.85), wide: f("dapur", 860, 900, 0.5), open: f("dapur", 420, 930, 0.95),
    cut: f("penampang", 560, 980, 0.8), cutTop: f("penampang", 470, 640, 1.1), cutLow: f("penampang", 640, 950, 0.95),
    meterWide: f("meteran", 700, 900, 0.6), meter: f("meteran", 760, 760, 1.15),
    back: f("belakang", 560, 1450, 0.72), room: f("belakang", 1250, 1250, 0.55),
  } as const;
  const k = (t: number, fc: readonly [number, number, number]): Key2 => ({ t, x: fc[0], y: fc[1], zoom: fc[2] });
  const WHIP = 0.5;
  const keys: Key2[] = [
    k(0, FOCUS.hook), k(m.reveal, FOCUS.hook), k(m.revealEnd, FOCUS.wide),
    k(m.udara + 0.2, FOCUS.wide), k(m.udara + 1.6, FOCUS.open), k(m.kompresor, FOCUS.open),
    k(m.kompresor + WHIP, FOCUS.cut), k(m.termo - 0.1, FOCUS.cut), k(m.termo + 1.0, FOCUS.cutTop), k(m.comp - 0.1, FOCUS.cutTop), k(m.comp + 1.1, FOCUS.cutLow), k(m.listrik, FOCUS.cutLow),
    k(m.listrik + WHIP, FOCUS.meterWide), k(m.listrik + 2.0, FOCUS.meter), k(m.ac, FOCUS.meter),
    k(m.ac + WHIP, FOCUS.wide), k(m.belakang, FOCUS.wide),
    k(m.belakang + WHIP, FOCUS.back), k(m.roomWarm - 0.5, FOCUS.back), k(m.roomWarm + 0.9, FOCUS.room), k(m.tutup, FOCUS.room),
    k(m.tutup + WHIP, FOCUS.open), k(m.closeAt + 0.6, FOCUS.open), k(total, FOCUS.hook),
  ];
  /** which place each beat is in (B106, set.json "places") */
  const placeOf = (t: number): keyof typeof PLACE => t < m.kompresor ? "dapur" : t < m.listrik ? "penampang" : t < m.ac ? "meteran" : t < m.belakang ? "dapur" : t < m.tutup ? "belakang" : "dapur";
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
    cam: (t: number) => cam2At(keys, t), placeOf,
    /** 0 in the plain hook, 1 once the set has come in; back to 0 in the loop-back */
    setW: (t: number) => ramp(t, m.reveal, m.revealEnd) * (1 - ramp(t, outro, total)),
    loopWeight: (t: number) => ramp(t, outro, total),
  };
}

/** The hero's box at time t, in the 1080 px frame (x, y, w, h). klipian's report measures its share of the width (B44: 70 to 80 % at frame 0). */
export const HERO_BOX_AT = (_t: number) => ({ x: 540, y: 955, w: 652, h: 1092 });   // the fridge with its door ajar at the hook camera (500, 980, 0.85)
