/* Hand-written sound effects for mitos-mandi-malam-hari-bisa-me (B13, B15, B60, B71 a).
   Only uses sounds FREE across the 10 most recent videos, plus the fixed channel jingles.
   Free pool used: rain-patter, page-flip, water-splash, glass-break, kettle-whistle, fire-crackle,
   ukulele-strum, hi-hat, punch-soft.
   B71 a silence before the turn (`fakta` at 41.0 s): NO event in [40.5, 41.0); strongest hit at 41.0 s. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";

export const music = { track: "bed-groove", level: 0.28 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const f = (t: number) => Math.round(t * 30) / 30;
  const raw: SfxEvent[] = [
    // hook (0..3 s)
    { t: 0.0, name: "water-splash", vol: 0.52, why: "hook lung hero + water splash" },
    { t: 0.5, name: "hi-hat", vol: 0.30, why: "hook text appears" },
    { t: 1.3, name: "rain-patter", vol: 0.36, why: "droplets on lung" },
    { t: 2.2, name: "page-flip", vol: 0.34, why: "hook tension beat" },

    // sting (3..4 s)
    { t: 3.0, name: "jingle-sting", vol: 0.55, why: "Intip yuk! sting" },

    // konflik (4..10 s)
    { t: 4.0, name: "page-flip", vol: 0.42, why: "enter bathroom set" },
    { t: 4.5, name: "rain-patter", vol: 0.35, why: "shower running" },
    { t: 5.5, name: "hi-hat", vol: 0.30, why: "Mas Raka steps in" },
    { t: 6.4, name: "water-splash", vol: 0.34, why: "shower spray" },
    { t: 7.1, name: "punch-soft", vol: 0.48, why: "Bude Ani stops him" },
    { t: 8.2, name: "hi-hat", vol: 0.28, why: "speech bubble pop" },
    { t: 9.2, name: "ukulele-strum", vol: 0.30, why: "end of conflict beat" },

    // dugaan (10..17 s)
    { t: 10.0, name: "page-flip", vol: 0.44, why: "wipe to myth view" },
    { t: 10.8, name: "water-splash", vol: 0.38, why: "imagined water arrows" },
    { t: 11.9, name: "rain-patter", vol: 0.32, why: "night chill drops" },
    { t: 13.0, name: "hi-hat", vol: 0.28, why: "myth chest highlight" },
    { t: 14.1, name: "rain-patter", vol: 0.26, why: "rising question bubbles" },
    { t: 15.2, name: "hi-hat", vol: 0.26, why: "camera push" },
    { t: 16.2, name: "page-flip", vol: 0.36, why: "prepare skin zoom" },

    // kulit (17..25 s)
    { t: 17.0, name: "ukulele-strum", vol: 0.42, why: "enter skin cross-section" },
    { t: 17.8, name: "water-splash", vol: 0.45, why: "droplet hits barrier" },
    { t: 18.8, name: "water-splash", vol: 0.40, why: "second droplet bounces" },
    { t: 19.6, name: "hi-hat", vol: 0.32, why: "epidermis label" },
    { t: 20.8, name: "rain-patter", vol: 0.34, why: "water repelled" },
    { t: 22.0, name: "ukulele-strum", vol: 0.28, why: "tight cell barrier" },
    { t: 23.2, name: "hi-hat", vol: 0.28, why: "barrier sealed" },
    { t: 24.3, name: "page-flip", vol: 0.38, why: "transition to airway" },

    // jalur (25..33 s)
    { t: 25.2, name: "ukulele-strum", vol: 0.42, why: "enter chest cutaway" },
    { t: 26.0, name: "kettle-whistle", vol: 0.24, why: "air flowing down trachea" },
    { t: 27.2, name: "hi-hat", vol: 0.30, why: "bronchi label" },
    { t: 28.4, name: "rain-patter", vol: 0.28, why: "oxygen particles" },
    { t: 29.6, name: "punch-soft", vol: 0.38, why: "skin route blocked" },
    { t: 30.8, name: "hi-hat", vol: 0.28, why: "clean lungs pulse" },
    { t: 32.0, name: "page-flip", vol: 0.36, why: "camera pan to vessels" },

    // suhu (33..41 s) — note B71 a: NO sound in [40.5, 41.0)
    { t: 33.2, name: "fire-crackle", vol: 0.30, why: "cold reaction beat" },
    { t: 34.2, name: "hi-hat", vol: 0.30, why: "vessel narrows" },
    { t: 35.4, name: "rain-patter", vol: 0.28, why: "blood flow slows" },
    { t: 36.4, name: "glass-break", vol: 0.22, why: "shiver wave" },
    { t: 37.6, name: "rain-patter", vol: 0.26, why: "cold drops" },
    { t: 38.8, name: "hi-hat", vol: 0.24, why: "before breath hold" },

    // fakta (41..49 s) — strongest hit at 41.0 s!
    { t: 41.0, name: "punch-soft", vol: 0.92, why: "MITOS verdict stamp hit" },
    { t: 41.8, name: "ukulele-strum", vol: 0.45, why: "verdict reveal" },
    { t: 43.0, name: "fire-crackle", vol: 0.34, why: "bacteria/virus inflammation" },
    { t: 44.2, name: "water-splash", vol: 0.38, why: "fluid in alveoli" },
    { t: 45.1, name: "page-flip", vol: 0.40, why: "source card appears" },
    { t: 46.4, name: "hi-hat", vol: 0.30, why: "pneumonia label" },
    { t: 47.8, name: "ukulele-strum", vol: 0.28, why: "clear myth badge" },

    // tips (49..56 s)
    { t: 49.0, name: "page-flip", vol: 0.42, why: "return to warm bathroom" },
    { t: 49.8, name: "kettle-whistle", vol: 0.26, why: "warm shower steam" },
    { t: 51.0, name: "rain-patter", vol: 0.32, why: "warm water flow" },
    { t: 52.2, name: "ukulele-strum", vol: 0.38, why: "warm water tip card" },
    { t: 53.5, name: "hi-hat", vol: 0.30, why: "towel drying tip" },
    { t: 54.8, name: "water-splash", vol: 0.30, why: "final splash before loop" },

    // outro (56..60 s) — jingle-outro finishes before 60 s (B30)
    { t: 56.2, name: "page-flip", vol: 0.34, why: "loop transition" },
    { t: Math.max(56.5, total - 2.3), name: "jingle-outro", vol: 0.48, why: "outro loop jingle" },
  ];

  return raw
    .filter((e) => e.t < total - 0.1)
    .map((e) => ({ ...e, t: f(e.t) }));
}
