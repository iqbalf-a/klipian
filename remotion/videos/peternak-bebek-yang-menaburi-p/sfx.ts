/* The sound of "Peternak bebek yang menaburi pakan bebeknya dengan kulit kerang", written by hand against the shots (B13): a sound on every cut (a swish
   and a wooden pop in turn), the shell chips pouring, the ducks, the afternoon, the bran, the pills, Kasim's laugh and his two jabs, the eggs laid, the
   third week's cracking eggs (the strongest sound), the soft egg, the collector's taps and the crack, the cut-away's calcium, the night and the gizzard,
   the stamp, the buying and the sack. Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the
   0.5 s before the signature beat "retak" (the third week) and none in the 0.5 s before the eggs start to crack. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { CUT1, CUT2, EGG_CRACK, PENG_CRACK, TAP, T, shots } from "./cast.ts";

export const music = { track: "bed-picnic", level: 0.8 } as const;

const CRACK0 = T.banyak - 0.1;
// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the cracking and the cut-aways' entries, which have
// their own sounds (B111: no time written as a number)
const OWN = [T.minggu, CRACK0, CUT1[0], CUT1[1], CUT2[0], CUT2[1]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o + 0.05 || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["swish", "pop-wood"];
const QUIET = (t: number) => (t > T.minggu - 0.55 && t < T.minggu) || (t > CRACK0 - 0.55 && t < CRACK0);

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => { if (!QUIET(t)) ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why }); };
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.2));
  // ---- the hook: the afternoon, the shell chips into the trough, the ducks ----
  add(T.danu0, "bird-chirp", "the afternoon in the village", 0.14);
  add(T.menaburi + 0.1, "crunch", "the shell chips pour from the bucket", 0.3);
  add(T.kulit0 + 0.1, "duck-quack", "the ducks rush to the trough", 0.24);
  // ---- the setup: Kasim's pen, the salted-egg stall ----
  add(T.kandang + 0.2, "frog-croak", "the pond of the next pen", 0.12);
  add(T.pak0 + 0.1, "puff", "Kasim tips his bran", 0.18);
  add(T.pengepul0 + 0.1, "stick-creak", "the stall's bamboo rack", 0.16);
  add(T.mulus0 - 0.1, "coin", "only the smooth eggs", 0.2);
  // ---- Kasim laughs, Danu says nothing ----
  add(T.ngakak + 0.05, "balloon-squeak", "Pak Kasim ngakak (he hops)", 0.22);
  add(T.q1e + 0.08, "thump", "the jab lands", 0.26);
  add(T.menabur + 0.1, "crunch", "Danu pours again", 0.26);
  add(T.sore - 0.2, "cicada-buzz", "every afternoon", 0.12);
  // ---- the bran, the eggs laid ----
  add(T.dua - 0.08, "castanets", "pill: 2 kandang", 0.3);
  add(T.makan + 0.05, "puff", "the bran in both troughs", 0.22);
  add(T.bebek1 + 0.1, "duck-quack", "Kasim's ducks", 0.2);
  add(T.bertelur0 - 0.1, "cork-pop", "an egg in the nest", 0.2);
  add(T.q2e + 0.05, "hi-hat", "the second jab", 0.24);
  // ---- the third week: the eggs crack (B71 a: silence before) ----
  add(T.minggu + 0.02, "castanets", "pill: minggu ke-3", 0.28);
  add(EGG_CRACK, "egg-crack", "the egg in Kasim's hand cracks", 0.3);
  add(CRACK0 + 0.05, "egg-crack", "retak di keranjang: the eggs crack (the strongest sound)", 0.6);
  add(CRACK0 + 0.5, "egg-crack", "more eggs crack", 0.42);
  add(CRACK0 + 0.95, "egg-crack", "more eggs crack", 0.34);
  add(T.lembek + 0.1, "plunger-pop", "the soft egg slumps", 0.24);
  add(T.mulus1 + 0.05, "coin", "Danu's eggs are smooth", 0.22);
  // ---- the collector taps ----
  add(T.datang, "chain-rattle", "the collector puts his crate down", 0.16);
  TAP.forEach((p) => add(p, "brick-click", "a tap on an egg", 0.26));
  add(PENG_CRACK, "egg-crack", "the tapped egg cracks", 0.34);
  add(T.q3e + 0.05, "thump", "nggak bisa diasinin", 0.22);
  // ---- the cut-away ----
  add(CUT1[0] + 0.02, "sticker-peel", "into the egg (the cut-away)", 0.26);
  add(T.kalsium0, "coin-drop", "the calcium builds the shell", 0.22);
  add(T.butuh + 0.1, "phone-buzz", "the calcium runs low", 0.16);
  add(CUT1[1] + 0.05, "crunch", "the shell chips are calcium", 0.2);
  add(CUT2[0] + 0.02, "sticker-peel", "the gizzard at night", 0.22);
  add(T.nyangkut + 0.05, "gulp", "the chips stay in the gizzard", 0.22);
  add(T.malam, "owl-hoot", "night", 0.18);
  add(T.malam + 0.3, "cricket", "night", 0.1);
  add(T.larut + 0.1, "bath-bubbles", "the chips dissolve", 0.2);
  add(T.dibuat1 + 0.1, "stapler", "the stamp: kulit tebal", 0.3);
  // ---- the buying, the sack ----
  add(T.memborong + 0.2, "coin-jar-shake", "all of Danu's eggs bought", 0.26);
  add(T.sekarung + 0.3, "crunch", "the sack of shell changes hands", 0.22);
  add(T.q4e - 0.1, "duck-quack", "Biar bertelur kerang, Sim.", 0.26);
  return ev.sort((a, b) => a.t - b.t);
}
