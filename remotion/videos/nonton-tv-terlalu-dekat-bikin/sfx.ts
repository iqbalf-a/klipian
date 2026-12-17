/* The sound of "Nonton TV terlalu dekat?" (37.46 s), written by hand against the scenes (B13): the set's hum at night, the boy leaning in, the
   glasses dropping on his nose, his doubtful "huh"; the 1960s shop's colour bars, the rays and the meter's needle, the technician's steps, the
   creak of the pulled set and the screwdriver, the green tick; the clinic's rocket cartoon, the model eye ringing green, the boy rubbing his
   eyes and yawning; the living room's cat, the cutaway of the eye focusing, the hop back to the seat and forward again, the new glasses; the
   arrow on the sign snapping and the stamp; the eye check's lenses, the chart rows, the kite. Names only from the locked catalog
   (src/catalog.ts) and none that the 10 most recent videos use (B60); no name on more than a quarter of the events (B15).
   B71 a: nothing in the 0.5 s before the turn ("Jadi", 28.9 s), then the strongest sound of the video (bedug-boom, 0.85) lands on it.
   Imported from plain .ts modules only (B26). */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { S, W, WHIPS } from "./plan.ts";

export const music = { track: "bed-glow", level: 0.7 } as const;

export function sfx(_story: StoryT): SfxEvent[] {
  const ev: SfxEvent[] = [];
  const add = (t: number, name: SfxName, vol: number, why: string) => ev.push({ t: Math.ceil(Math.max(0, t) * FPS - 1e-6) / FPS, name, vol, why });
  const top = (t: number, why: string) => add(t, "pencil-tap", 0.22, why);
  const tag = (t: number, why: string) => add(t, "pizzicato", 0.26, why);

  // hook: the set's hum, the lean, the glasses, the doubt
  add(0, "hum", 0.18, "frame 0: the boy at the lit set, its hum");
  add(W.terlalu0, "cloth-rustle", 0.25, "terlalu dekat: he leans in closer");
  add(W.matanya0, "glass-ting", 0.3, "matanya: the thick glasses drop on his nose");
  add(W.minus0, "note-run-down", 0.22, "minus: his eyes shrink behind the lenses");
  add(W.benar, "huh", 0.3, "Benar begitu?: he turns to us, doubtful");
  WHIPS.forEach((t) => add(t, "swipe", 0.28, "picture noise sweeps to the next place"));
  // asal: the shop, the colour bars, the rays, the technician, the plate
  add(4.3, "swish-soft", 0.2, "the hook fades into the 1960s shop");
  top(S.asal + 0.05, "top text: TAHUN 60-AN");
  add(W.tahun, "toy-piano", 0.2, "tahun enam puluhan: the price tag swings");
  add(7.7, "kick-soft", 0.2, "the camera pushes in on the set");
  add(W.berwarna, "photo-flash", 0.25, "berwarna: the colour bars light up");
  add(W.bocor, "radar-blip", 0.28, "bocor: the rays spread from the set's base");
  add(9.3, "radar-blip", 0.22, "the meter's needle jumps to red");
  tag(W.radiasi - 0.05, "label: radiasi");
  add(W.lalu, "footstep", 0.3, "lalu: the technician walks in");
  add(10.95, "footstep", 0.26, "his second step");
  add(W.menarik, "gate-squeak", 0.28, "menarik: he pulls the set toward him");
  add(W.memperbaiki, "usb-plug", 0.25, "memperbaikinya: the metal plate goes under the set");
  add(12.4, "zipper-pull", 0.2, "the screwdriver turns");
  add(12.65, "triangle-ding", 0.28, "the rays stop, the green tick");
  // layar: the clinic, the set playing, the model eye, the doctor, the boy rubs his eyes
  top(S.layar + 0.05, "top text: KATA AHLI MATA");
  add(W.tidak0, "microwave-ding", 0.22, "tidak begitu: the meter reads green");
  add(15.7, "kick-soft", 0.18, "the camera pushes in on the doctor and the model eye");
  add(W.kata, "clap-hands", 0.2, "Kata ahli mata: the doctor points at the model eye");
  add(W.duduk, "paw-pat", 0.25, "duduk dekat layar: the boy scoots closer to the set");
  add(W.tidak1, "sonar-ping", 0.28, "tidak merusak mata: the model eye rings green");
  tag(W.tidak1 - 0.05, "label: mata aman");
  add(W.paling + 0.1, "sniff", 0.25, "paling: the boy rubs his eyes");
  add(W.lelah, "yawn", 0.3, "lelah: his eyelids droop");
  // anak: the living room, the cat, the cutaway, the hops, the glasses
  top(S.anak + 0.05, "top text: KENAPA MENDEKAT");
  add(21.3, "kitten-mew", 0.18, "the cat on the seat's arm flicks its tail");
  add(W.matanya, "glockenspiel", 0.22, "matanya: the cutaway of his eye opens");
  add(W.kuat, "slide-whistle-up", 0.2, "kuat: the lens thickens and the lines meet");
  tag(W.melihat - 0.05, "label: fokus dekat");
  add(24.2, "bongo-lo", 0.28, "Tapi: he hops back to the seat");
  add(24.6, "bongo-hi", 0.25, "he lands on the seat and squints");
  tag(24.85, "label: buram, the blurred picture he sees");
  add(W.mendekat, "bongo-lo", 0.25, "mendekat: he hops forward again");
  add(W.minus2 - 0.4, "magic-twinkle", 0.28, "minus: glasses appear on him");
  tag(W.minus2 - 0.05, "label: mata minus");
  add(27.95, "swish-down", 0.2, "the camera rises to the parents' sign");
  // hasil: 0.5 s of silence (28.4 to 28.9), then the strongest sound on the turn
  add(S.hasil, "bedug-boom", 0.85, "Jadi: the parents' sign (the turn)");
  add(W.tidak3, "paper-tear", 0.35, "tidak bikin minus: the arrow snaps in two");
  add(W.minus3, "tin-roll", 0.2, "the two halves swing down");
  add(W.mitos - 0.03, "stamp", 0.45, "mitos: the MITOS stamp lands");
  // periksa: the boy pressed to the screen, the eye check, the kite
  add(32.3, "swish-soft", 0.2, "the camera drops to the boy at the set");
  add(W.menempel, "punch-soft", 0.22, "menempel: he presses up to the screen");
  top(34.3, "top text: YANG PERLU");
  add(34.1, "key-jingle", 0.22, "periksakan: the trial frame goes on");
  add(W.matanya3, "scribble-pen", 0.2, "the chart's next row lights up");
  add(35.0, "scribble-pen", 0.18, "the next row");
  add(W.istirahatkan, "leaf-rustle", 0.22, "istirahatkan: he turns to the garden, the kite");
  add(36.3, "steel-drum", 0.2, "he closes his eyes a moment");
  add(S.outro, "hum", 0.18, "the hook comes back for the loop");
  return ev.sort((a, b) => a.t - b.t);
}
