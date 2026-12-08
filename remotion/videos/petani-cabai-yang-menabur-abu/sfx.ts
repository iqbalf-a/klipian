/* The sound of "Petani cabai yang menabur abu dapur ke kebunnya", written by hand against the shots (B13): a sound on every cut (a high and a low woodblock in
   turn), the ash sown, the bag patted, Ujang's laugh and his two lines, the stove, the pills, the yellowing and the dropping flowers, the granules thrown, the
   harvest, the scale slammed down by the full basket (the strongest sound), the half basket, the cut-away's steps and the payback. Names only from the locked
   set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the 0.5 s before the signature beat "panen" (the harvest day) and none in
   the 0.5 s before the slam. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { SLAM, T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-funk", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the slam and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.hari, SLAM, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["wood-tap-hi", "wood-tap-lo"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook and the setup: the ash, the bag, the order ----
  add(T.abu0 + 0.05, "tiptoe-plucks", "the ash falls round the plant", 0.3);
  add(T.sekarung + 0.1, "sack-thud", "Ujang pats his full bag", 0.32);
  add(T.lima - 0.08, "saron-hit", "pill: 50 kilo", 0.3);
  add(T.kades0 - 0.05, "kentongan-knock", "Pak Kades at the lane", 0.22);
  // ---- Ujang laughs, Wawan keeps sowing ----
  add(T.haha, "boing-small", "Hahaha (Ujang hops)", 0.32);
  add(T.q1 + 0.3, "note-flick", "kebun kok dikasih", 0.22);
  add(T.kotoran + 0.05, "ladle-tap", "the clay stove and its ash", 0.3);
  add(T.segenggam + 0.1, "tiptoe-plucks", "a handful of ash a plant", 0.26);
  // ---- two weeks: yellow leaves, falling flowers, more fertiliser ----
  add(T.dua - 0.08, "saron-hit", "pill: 2 minggu", 0.3);
  add(T.dua + 0.5, "rooster-crow", "the days go by", 0.18);
  add(T.kuning - 0.1, "note-run-down", "Ujang's leaves turn yellow", 0.28);
  add(T.rontok - 0.05, "wind-chime", "the flowers drop", 0.24);
  add(T.tambah + 0.1, "coin-jar-shake", "the granules thrown", 0.28);
  add(T.q2 + 0.25, "note-flick", "kurang makan aja", 0.22);
  add(T.kebun2 + 0.3, "glass-tap", "Wawan's bed still green", 0.2);
  // ---- the harvest: the scale, the slam, the half basket ----
  add(T.hari + 0.02, "suspense-sting", "harvest day (first sound after the silence)", 0.3);
  add(T.pak1 + 0.4, "sandal-flap", "Pak Kades walks in", 0.22);
  add(T.timbangan + 0.1, "metal-ting-hi", "the hanging scale held up", 0.26);
  add(T.ker0 + 0.1, "zip-up", "Wawan lifts his basket onto the hook", 0.24);
  add(SLAM, "dramatic-boom", "penuh: the basket slams the scale down (the strongest sound)", 0.9);
  add(SLAM + 0.03, "slowmo-whomp", "the hit-stop", 0.5);
  add(SLAM + 0.15, "metal-ting-hi", "the needle spins", 0.3);
  add(SLAM + 0.3, "crowd-ooh", "the watchers gasp", 0.3);
  add(T.setengah + 0.05, "rubber-squeak", "setengah: the needle barely moves", 0.3);
  // ---- the cut-away: the soil ----
  add(cutawayAt[0] + 0.02, "xray-scan", "into the soil (the cut-away)", 0.3);
  add(T.akar + 0.1, "knuckle-knock", "the food gets locked", 0.26);
  add(T.abuC + 0.05, "scan-sweep", "the ash falls in", 0.26);
  add(T.kalsium + 0.05, "focus-beep", "Ca and K", 0.24);
  add(T.asamnya + 0.1, "magnifier-ping", "the gauge swings to PAS", 0.28);
  add(T.akarnya + 0.05, "reveal-chord", "the roots feed again", 0.32);
  // ---- the payback ----
  add(T.jatuh + 0.02, "jingle-sting", "the order goes to Wawan", 0.32);
  add(T.jatuh + 0.1, "angklung-shake", "Wawan hops", 0.24);
  add(T.baskom + 0.1, "pan-clang", "Ujang's empty basin", 0.24);
  return ev.sort((a, b) => a.t - b.t);
}
