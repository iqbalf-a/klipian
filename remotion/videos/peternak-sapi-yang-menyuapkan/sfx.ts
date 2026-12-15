/* The sound of "Peternak sapi yang menyuapkan magnet ke sapinya", written by hand against the shots (B13): a sound on every cut (a soft swish and a
   pizzicato in turn), the magnet's click and the bull's gulp, the brush, the birds of the morning, the pills, Bowo's laugh and his jab, the grass, the
   sickle in the lot, the nails and wire, the second week's arching back (the strongest sound), the leaves over the untouched tub, the footsteps of the
   committee and the officer, the groans, the cut-away's scan, the nail's stab and the magnet's pull, the halters' chains, the money of the sale and
   Bowo's squeaky balloon. Names only from the locked set (src/catalog.ts) and none of the 10 recent videos' (B60). B71 a: no event in the 0.5 s before
   the signature beat "lengkung" (the second week) and none in the 0.5 s before the back arches. Chosen new for this topic (B89). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { ARCH0, CUT1, CUT2, LEAVE, PULLS, T, shots } from "./cast.ts";

export const music = { track: "bed-groove", level: 0.8 } as const;

// the shot cuts of cast.ts (shots[1..].from), minus the ones in the 0.5 s before the signature beat, the arch and the cut-aways' entries, which have their own
// sounds (B111: no time written as a number)
const OWN = [T.minggu, ARCH0, CUT1[0], CUT1[1], CUT2[0], CUT2[1]];
const CUTS = shots.slice(1).map((s) => s.from).filter((t) => OWN.every((o) => t > o + 0.05 || o - t > 0.55));
const CUT_NAMES: SfxName[] = ["swish-soft", "pizzicato"];
const QUIET = (t: number) => (t > T.minggu - 0.55 && t < T.minggu) || (t > ARCH0 - 0.55 && t < ARCH0);

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, why: string, vol = 0.4) => { if (!QUIET(t)) ev.push({ t: Math.round(Math.max(0, t) * FPS) / FPS, name, vol, why }); };
  CUTS.forEach((t, i) => add(t, CUT_NAMES[i % CUT_NAMES.length], "a cut to the next shot", 0.2));
  // ---- the hook: the morning, the magnet into the mouth, the gulp ----
  add(T.ilham0, "bird-chirp", "the morning in the village", 0.14);
  add(T.magnet0 + 0.05, "usb-plug", "the magnet slides in", 0.3);
  add(T.sapinya0 - 0.1, "gulp", "the bull swallows it", 0.34);
  // ---- the setup: Bowo's brush, the committee ----
  add(T.pak0 + 0.1, "paw-pat", "Bowo brushes his bull", 0.16);
  add(T.panitia0 + 0.1, "stapler", "the committee's ledger", 0.18);
  add(T.sehat - 0.1, "glass-ting", "paling sehat", 0.22);
  // ---- Bowo laughs ----
  add(T.ngakak + 0.05, "duck-quack", "Pak Bowo ngakak (he hops)", 0.22);
  add(T.q1e + 0.08, "rimshot", "the jab lands", 0.26);
  add(T.diam + 0.05, "hum", "Ilham says nothing", 0.14);
  add(T.mengusap + 0.1, "paw-pat", "the hand on the neck", 0.16);
  // ---- the grass, the lot, the nails and wire ----
  add(T.dua - 0.08, "steel-drum", "pill: 2 kandang", 0.3);
  add(T.makan + 0.05, "leaf-rustle", "the grass in the trough", 0.22);
  add(T.lahan + 0.1, "swipe", "the sickle in the lot", 0.18);
  add(T.paku0 + 0.05, "key-jingle", "nails in the grass", 0.24);
  add(T.kawat0 + 0.05, "chain-rattle", "wire in the grass", 0.2);
  // ---- the second week: the back arches (B71 a: silence before) ----
  add(T.minggu + 0.02, "steel-drum", "pill: minggu ke-2", 0.28);
  add(ARCH0 + 0.1, "gate-squeak", "melengkung: the back arches (the strongest sound)", 0.6);
  add(T.melengkungE + 0.05, "kick-soft", "the bull stands still", 0.34);
  add(T.disentuh0 + 0.1, "leaf-rustle", "the untouched grass", 0.14);
  add(T.mengunyah, "gulp", "Ilham's bull still chews", 0.18);
  // ---- a week before kurban: the committee and the officer ----
  add(T.seminggu - 0.08, "steel-drum", "pill: H-7 kurban", 0.28);
  add(T.datang, "footstep", "footsteps on the yard", 0.22);
  add(T.datang + 0.55, "footstep", "footsteps on the yard", 0.2);
  PULLS.forEach((p) => add(p + 0.35, "yawn", "the bull groans", 0.32));
  add(T.q2e + 0.05, "huh", "ada besi di perutnya", 0.22);
  // ---- the cut-away ----
  add(CUT1[0] + 0.02, "radar-blip", "into the cow (the cut-away)", 0.26);
  add(T.ditelan, "gulp", "ditelan tanpa dikunyah", 0.24);
  add(T.jatuh + 0.1, "tin-roll", "the nail falls in", 0.22);
  add(T.menusuk0, "punch-soft", "the nail stabs the wall", 0.3);
  add(CUT1[1] + 0.05, "hum", "Ilham's bull chews calmly", 0.14);
  add(CUT2[0] + 0.02, "radar-blip", "the magnet in the stomach", 0.22);
  add(T.menarik + 0.1, "coin-drop", "the iron pulled onto the magnet", 0.26);
  // ---- the sale, the magnet ----
  add(LEAVE + 0.1, "chain-rattle", "the halters", 0.2);
  add(T.tiga - 0.08, "steel-drum", "pill: 3 sapi", 0.3);
  add(T.tiga + 0.4, "cash-register", "three bulls sold", 0.24);
  add(T.sebatang + 0.3, "glass-ting", "the magnet changes hands", 0.2);
  add(T.q3e - 0.1, "balloon-squeak", "Biar jadi kompas, Wo.", 0.2);
  return ev.sort((a, b) => a.t - b.t);
}
