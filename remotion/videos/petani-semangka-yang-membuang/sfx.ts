/* The sound of "Petani semangka yang membuang buah mudanya", written by hand against the shots (B13): a sound on every cut (a swish and castanets in turn),
   the leaves as Wiryo reaches in, the young fruits flying and landing on the pile, the village morning, the banner, the goat, Feri's laugh and his jabs, the
   pills, the seven fruits, the fruit swelling three times, the contest, the scale switching on and reading, Wiryo's heave, the slam (the strongest sound), the
   cut-away's leaves and sugar, the goat's bell on the way home, the next morning. Names only from the locked set (src/catalog.ts) and none of the 10 recent
   videos' (B60). B71 a: no event in the 0.5 s before the signature beat "uji" (the contest day) and none in the 0.5 s before the slam. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { SLAM, T, cutawayAt, landed, shots } from "./cast.ts";

export const music = { track: "bed-island", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the slam and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.hari, SLAM, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["swish-down", "castanets"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.2));
  // ---- the hook and the setup: the young fruits thrown away, the two plots, the prize ----
  add(T.membuang - 0.7, "leaf-rustle", "Wiryo's hand in the leaves", 0.26);
  add(landed(0) - 0.55, "slide-whistle-up", "a young fruit flies", 0.2);
  add(landed(0), "slap-hit", "it lands on the pile", 0.26);
  add(landed(1), "slap-hit", "the second lands on the pile", 0.24);
  add(T.eh + 0.1, "bird-chirp", "the village morning over the plots", 0.2);
  add(T.dibiarin - 0.3, "xylophone-g", "all Feri's fruits left on", 0.22);
  add(T.lomba0, "stamp", "the contest banner", 0.28);
  add(T.kambing, "balloon-squeak", "the goat", 0.26);
  // ---- Feri laughs, Wiryo keeps one ----
  add(T.bang1 + 0.75, "castanets", "Feri ngakak (he hops)", 0.28);
  add(T.q1e + 0.1, "rimshot", "the jab lands", 0.22);
  add(T.pak1 - 0.3, "cloth-rustle", "Wiryo stands up, says nothing", 0.2);
  add(T.satu0 - 0.08, "marker-squeak", "pill: 1 buah", 0.3);
  add(T.tujuh0 - 0.08, "marker-squeak", "pill: 7 buah", 0.3);
  add(T.berderet, "xylophone-g", "seven in a row", 0.22);
  add(T.q2e + 0.1, "rimshot", "the second jab", 0.2);
  add(T.membengkak + 0.05, "plunger-pop", "the fruit swells (the next two pushes stay silent: B71 a, the 0.5 s before the contest day)", 0.26);
  // ---- the contest: the scale, three kilos, the heave, six kilos ----
  add(T.hari + 0.02, "school-bell", "contest day (first sound after the silence)", 0.26);
  add(T.timbangan + 0.1, "drawer-slide", "the scale set up", 0.22);
  add(T.dipasang + 0.2, "rec-beep", "the display switches on", 0.24);
  add(T.tiga - 0.15, "paw-pat", "Feri's melon on the plate", 0.3);
  add(T.tiga - 0.02, "marker-squeak", "pill: 3 kilo", 0.3);
  add(T.tiga + 0.3, "microwave-ding", "the display reads three", 0.22);
  add(T.semW + 0.3, "huh", "Wiryo heaves his up", 0.24);
  add(SLAM, "slap-hit", "enam: the giant melon slams onto the scale (the strongest sound)", 0.85);
  add(SLAM + 0.02, "bedug-boom", "the boom under it", 0.5);
  add(SLAM + 0.04, "photo-flash", "the impact frame", 0.3);
  add(SLAM + 0.12, "marker-squeak", "pill: 6 kilo", 0.3);
  add(SLAM + 0.3, "toaster-pop", "the display jumps to six", 0.26);
  add(SLAM + 0.5, "castanets", "the hall jumps", 0.24);
  // ---- the cut-away: the leaves feed the fruits ----
  add(cutawayAt[0] + 0.02, "paper-tear", "into the leaf (the cut-away)", 0.26);
  add(T.daun2 + 0.05, "leaf-rustle", "the leaf makes food", 0.24);
  add(T.makanan + 0.05, "sparkle", "the sugar", 0.22);
  add(T.berebut + 0.05, "shelf-wobble", "seven fruits jostle", 0.24);
  add(T.kecil2 + 0.05, "balloon-squeak", "all small", 0.22);
  add(T.menerima + 0.05, "soda-fizz", "one fruit gets it all", 0.22);
  add(T.raksasa + 0.05, "bedug-boom", "raksasa", 0.32);
  // ---- the payback ----
  add(T.kambingnya + 0.1, "key-jingle", "the goat's bell on the way home", 0.3);
  add(T.besoknya + 0.05, "bird-chirp", "the next morning", 0.2);
  add(T.jongkok + 0.1, "cloth-rustle", "Feri crouches", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
