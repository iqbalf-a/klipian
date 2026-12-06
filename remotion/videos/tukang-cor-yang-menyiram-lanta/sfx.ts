/* The sound of "Tukang cor yang menyiram lantai barunya", written by hand against the shots (B13): a sound on every cut (a swipe and a low woodblock in turn),
   the hose, Rusdi's laugh and taunts, the calendar's marks, the cracks, the crowbar's ring and the chip, the cut-away's tags, the win and the hand-over.
   Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the 0.5 s before the signature beat "linggis"
   (the day-8 calendar) and none in the 0.5 s before the blow on Sapto's slab; the strongest sound (anvil-ting, 0.9) lands on "berdenting".
   Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { HANDOFF, T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-breeze", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the two blows and the cut-away's entry, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.hari8, T.denting, T.gompal, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["swipe", "woodblock-lo"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook and the setup: the hose, the float, the board ----
  add(T.menyiram - 0.5, "wave-wash", "the hose drums on the new slab", 0.3);
  add(T.bangR + 0.05, "wheel-squeak", "Rusdi pushes his float", 0.2);
  add(T.proyek + 0.05, "triangle-ding", "proyek gudang: the board", 0.26);
  // ---- Rusdi laughs ----
  add(T.ngakak - 0.05, "spring-boing", "Rusdi ngakak (he hops)", 0.32);
  add(T.q1 + 0.6, "bongo-hi", "dimandiin?", 0.22);
  add(T.q1e - 0.3, "bongo-lo", "biar wangi?", 0.22);
  add(T.sapto1 + 0.1, "sniff", "Sapto says nothing", 0.3);
  add(T.semprot + 0.02, "wave-wash", "menyemprotnya pakai selang", 0.32);
  add(T.tujuh - 0.08, "notify-ding", "pill: 7 hari", 0.3);
  // ---- day 2: the dry slab, the pacing, the taunt ----
  add(T.hari2 + 0.05, "pencil-tap", "day 2 crossed off", 0.34);
  add(T.terang - 0.1, "magic-twinkle", "kering dan terang", 0.2);
  add(T.q2mid + 0.05, "bongo-hi", "punyamu masih mandi?", 0.22);
  // ---- day 3: the cracks ----
  add(T.hari3 + 0.05, "pencil-tap", "day 3 crossed off", 0.34);
  add(T.garis + 0.1, "tape-rip", "the cracks run across the slab", 0.3);
  add(T.retak + 0.05, "scissors-snip", "retak rambut", 0.3);
  add(T.gelap + 0.02, "wave-wash", "Sapto's slab still wet", 0.24);
  // ---- day 8: the crowbar ----
  add(T.hari8 + 0.02, "pencil-tap", "day 8 (first sound after the silence)", 0.36);
  add(T.juragan2 + 0.05, "chain-rattle", "the juragan lifts the crowbar", 0.3);
  add(T.hantam + 0.2, "drum-roll", "the wind-up", 0.22);
  add(T.denting, "anvil-ting", "berdenting: the bar rings off Sapto's slab (the strongest sound)", 0.9);
  add(T.denting + 0.05, "glass-clink", "the ring's shimmer", 0.4);
  add(T.gompal, "bonk", "gompal: the bar bites Rusdi's slab", 0.7);
  add(T.gompal + 0.08, "stapler", "the chips crack off", 0.4);
  add(T.gompal + 0.35, "crowd-gasp", "the neighbours gasp", 0.34);
  // ---- the cut-away: inside the concrete ----
  add(cutawayAt[0] + 0.02, "teleport", "into the concrete (the cut-away)", 0.3);
  add(T.semen + 0.05, "radar-blip", "tag: bukan karena kering", 0.26);
  add(T.bereaksi + 0.05, "harp-gliss", "the crystals grow with the water", 0.3);
  add(T.menguap + 0.02, "power-down", "the water goes", 0.26);
  add(T.retakC + 0.02, "tape-rip", "the crack runs through", 0.3);
  add(T.separuh + 0.02, "low-battery", "only half as strong", 0.32);
  add(T.dibasahi + 0.02, "toggle-on", "the wet slab's bar fills", 0.3);
  // ---- the payback ----
  add(T.jatuh + 0.02, "cash-register", "the warehouse job goes to Sapto", 0.34);
  add(T.jatuh + 0.1, "spring-boing", "Sapto hops", 0.26);
  add(T.sodor + 0.05, "swipe", "the hose is held out", 0.24);
  add(HANDOFF + 0.5, "wave-wash", "Rusdi's turn to spray", 0.3);
  return ev.sort((a, b) => a.t - b.t);
}
