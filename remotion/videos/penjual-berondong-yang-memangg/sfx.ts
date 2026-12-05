/* The sound of "Penjual berondong dan tabung besi", written by hand against the shots (B13): a sound on every cut (swish and hi-hat in turn), the coals, the latch,
   Tegar's laugh and his tins, the ten-minute wait, the boiling pressure, the hoop, the bang and the rain of puffed rice, the cut-away's tags and pops, the landing.
   Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60): the free pool was 16 names, these use all 16. B71 a: no event in the
   0.5 s before the signature beat "dor" (Tegar walks up) and none in the 0.5 s before the bang itself; the strongest sound (door-slam, 0.9) lands on DOR.
   Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { T, cutawayAt, shots } from "./cast.ts";

export const music = { track: "bed-picnic", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the bang and the cut-away's entry, which have their own sounds
// (B111: no time written as a number)
const OWN = [T.mas1, T.dor, cutawayAt[0]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["swish", "hi-hat"];

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why });
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.22));
  // ---- the hook and the setup: the coals, the locked lid, the fire, the field ----
  add(T.memanggang - 0.49, "fire-crackle", "the coals under the drum", 0.26);
  add(T.dikunci + 0.02, "egg-crack", "dikunci: the latch clicks", 0.3);
  add(T.api + 0.02, "fire-crackle", "di atas api", 0.32);
  add(T.pas + 0.05, "ukulele-strum", "school is out, the boys come", 0.2);
  // ---- Tegar laughs ----
  add(T.keripik + 0.02, "knife-chop", "the chip tins clack", 0.24);
  add(T.ketawa - 0.05, "ukulele-strum", "Tegar ketawa", 0.3);
  add(T.q1 + 0.05, "key-blip", "Tegar points at the drum", 0.22);
  add(T.gosong + 0.05, "fire-crackle", "gosong nanti", 0.22);
  // ---- the long wait ----
  add(T.tabung2 + 0.05, "fire-crackle", "the drum keeps turning", 0.24);
  add(T.sepuluh - 0.08, "key-blip", "pill: 10 menit", 0.3);
  add(T.menit + 0.05, "yawn", "ten long minutes", 0.26);
  add(T.anak + 0.05, "kettle-whistle", "the pressure builds inside", 0.18);
  // ---- the signature beat: Tegar walks up, Juned fits the sack, lifts the hammer ... DOR ----
  add(T.mas1 + 0.02, "swish", "Tegar walks up (first sound after the silence)", 0.3);
  add(T.q2 + 0.05, "key-blip", "kok nggak dibuka", 0.22);
  add(T.karung + 0.02, "knife-chop", "the hoop clanks onto the drum's mouth", 0.3);
  add(T.mengangkat + 0.05, "kettle-whistle", "the hammer goes up, the drum screams", 0.32);
  add(T.dor, "door-slam", "DOR: the lid knocked open (the strongest sound)", 0.9);
  add(T.dor + 0.03, "glass-break", "the bang cracks across the field", 0.5);
  add(T.dor + 0.1, "punch-soft", "the boys hop", 0.32);
  add(T.dor + 1.3, "rain-patter", "the puffed rice rains down", 0.4);
  add(T.karung2 + 0.02, "punch-soft", "the sack balloons", 0.3);
  // ---- the cut-away: inside the drum ----
  add(cutawayAt[0] + 0.02, "page-flip", "into the drum (the cut-away)", 0.3);
  add(T.air + 0.02, "water-splash", "a drop of water in every grain", 0.24);
  add(T.uap + 0.02, "kettle-whistle", "the water turns to steam", 0.24);
  add(T.dua - 0.08, "page-flip", "tag: 12x tekanan udara", 0.28);
  add(T.tutup + 0.02, "egg-crack", "the lid swings open", 0.3);
  add(T.mengembang + 0.02, "egg-crack", "the grains pop", 0.32);
  add(T.meledak + 0.02, "egg-crack", "meledak", 0.32);
  add(T.berondong - 0.05, "page-flip", "tag: jadi berondong", 0.28);
  // ---- the payback: Tegar thrown up, the queue ----
  add(T.terpental + 0.02, "bone-crack", "Tegar is thrown up", 0.32);
  add(T.terpental + 1.1, "punch-soft", "he lands on his feet", 0.4);
  add(T.kaget + 0.05, "ukulele-strum", "everyone laughs", 0.28);
  add(T.antre + 0.02, "page-flip", "first in the queue", 0.22);
  add(T.nonton + 0.05, "fire-crackle", "back to the drum over the coals", 0.24);
  return ev.sort((a, b) => a.t - b.t);
}
