/* The sound of "Palang parkir ini nggak turun selama mobilmu di bawahnya": about one event a second, each on the frame of its picture (plan.ts, the voice's
   own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the "logam" beat:
   the green car stops on the loop and its metal moves the rhythm), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-pixel", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.logam;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands on the car under the raised arm, the pull-back to the gate
  add(0.1, "claves", "the hook text lands", 0.55);
  add(1.0, "kalimba-e", "the raised arm over the car", 0.3);
  add(m.penjaga, "camera-shutter", "the pull-back: the gate comes in", 0.4);
  add(m.kawatH, "kalimba-a", "kawat: the gate whole", 0.4);
  // alur: the sawn lines, the blue car drives off and the arm comes down, whip to the cut, the slot's depth, the wire
  add(m.garis, "marker-squeak", "garis potongan: the loops' lines", 0.35);
  add(6.6, "engine-rev", "the blue car drives off", 0.35);
  add(8.1, "powerdown-8bit", "the arm comes down behind it", 0.35);
  add(m.alurW, "teleport", "the whip to the cut asphalt", 0.4);
  add(m.sedalam, "rubber-band-twang", "sedalam: the depth bracket", 0.35);
  add(m.sedalam + 1.0, "shaker-tick", "four to five centimetres", 0.3);
  add(m.kawatnya, "music-box", "kawatnya: the wire turns", 0.35);
  add(m.melingkar, "kalimba-e", "melingkar", 0.3);
  // irama: the current switches on and pulses, the numbers, whip to the housing, the rhythm on the screen
  add(m.dialiri, "laser-zap", "the current switches on in the wire", 0.4);
  add(m.bolak, "shaker-tick", "bolak-balik: the arrows flip", 0.3);
  add(m.sepuluh, "xylophone-c", "sepuluh ribu", 0.4);
  add(m.sedetik, "cowbell", "kali sedetik", 0.35);
  add(m.kotakI, "wind-gust", "the whip to the housing", 0.4);
  add(m.kotakI + 0.6, "fan-switch", "the housing opened", 0.35);
  add(m.iramaW - 0.4, "modem-chirp", "the detector's screen", 0.3);
  add(m.iramaW, "heartbeat", "iramanya: the rhythm", 0.45);
  // logam (the turn): the green car stops on the loop, the rings of current under it, the card, the detector knows, the arm rises
  add(turn + 0.03, "gong-soft", "back at the gate: the car on the loop (the turn, the strongest sound)", 1.0);
  add(m.mobil, "car-horn", "the green car rolls in", 0.2);
  add(m.berhenti, "bonk", "berhenti: it stops on the loop", 0.4);
  add(m.logamW, "vibraphone", "logam: the body turns see-through", 0.4);
  add(m.arus, "static-burst", "arus pusar: the rings", 0.35);
  add(m.kumparanL, "marimba-low", "melemahkan kumparan", 0.4);
  add(m.geser, "blip-alert", "bergeser: the two-wave card", 0.4);
  add(m.tahu, "rec-beep", "kotak itu tahu: the light", 0.4);
  add(m.ada, "tambourine", "ada mobil", 0.45);
  add(m.ada + 0.15, "ratchet", "the arm rises", 0.4);
  // tahan: the second loop, the car rolls on it, held, the rear bumper, the arm comes down
  add(m.tahan, "woodblock-hi", "kumparan kedua", 0.4);
  add(28.65, "engine-rev", "the green car rolls under the arm", 0.3);
  add(m.bawahT, "kalimba-a", "tepat di bawah palang", 0.35);
  add(m.ditahan, "finger-snap", "ditahan naik", 0.4);
  add(m.bemper, "wind-gust", "the camera follows the rear bumper", 0.3);
  add(m.lewat, "xylophone-c", "lewat", 0.35);
  add(m.turun, "powerdown-8bit", "the arm comes down", 0.4);
  // orang: the arm up for the blue car, the person steps under it, nothing felt, back to the median, the blue car rolls in
  add(m.orang + 0.1, "ratchet", "the arm rises for the blue car", 0.35);
  add(m.orang + 0.55, "tiny-step", "the person steps under the arm", 0.4);
  add(m.bukan, "crowd-gasp", "bukan badanmu: the loop stays dark", 0.3);
  add(39.35, "tiny-step", "the person steps back", 0.35);
  add(39.9, "engine-rev", "the blue car rolls under the arm", 0.3);
  add(40.95, "jump-8bit", "it stops where it stood at frame 0", 0.3);
  return ev.sort((a, b) => a.t - b.t);
}
