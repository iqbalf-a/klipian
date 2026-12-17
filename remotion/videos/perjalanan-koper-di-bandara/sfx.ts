/* The sound of "Mesin sortir bandara menemukan kopermu cuma dengan menghitung jarak": about one event a second, each on the frame of its picture (plan.ts,
   the voice's own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the
   "hitung" beat: the label is never read again, the machine only counts), and the first sound after it is the strongest of the video. B12: nothing in
   the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { makePlan } from "./plan.ts";

export const music = { track: "bed-campfire", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.hitung;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands on the tray riding along, the distance chip ticks, the pull-back to the run
  add(0.1, "suspense-sting", "the hook text lands on the riding tray", 0.5);
  add(1.0, "countdown-beep", "the distance chip ticks", 0.25);
  add(2.2, "wood-tap-lo", "the tray rides over a joint of the run", 0.3);
  add(3.3, "countdown-beep", "the distance chip ticks", 0.25);
  add(m.ia, "train-whistle", "the pull-back: the sorter hall comes in", 0.35);
  add(m.jarak, "clay-pot-tap", "jarak: the run whole", 0.35);
  // label: whip to the check-in hall, the bag goes on the scale, the printer, the tag card and its two marks, the belt takes it
  add(m.konter - 0.15, "spray-can", "the whip to the check-in hall", 0.4);
  add(m.kopermuL + 0.4, "brick-tumble", "the suitcase lands on the scale", 0.45);
  add(m.labelW, "can-tap", "the agent prints the label", 0.35);
  add(m.labelW + 0.25, "zip-up", "the label slides out of the printer", 0.35);
  add(m.bergaris, "cloth-snap", "the label wraps the handle", 0.35);
  add(m.sepuluh - 0.1, "toaster-pop", "the label card opens", 0.4);
  add(m.nomor, "screen-tap", "nomor plat", 0.3);
  add(m.kode, "saron-hit", "kode maskapai marked", 0.4);
  add(m.urut, "saron-hit", "nomor urut marked", 0.35);
  add(m.urut + 0.4, "sandal-flap", "the belt takes the bag towards the wall", 0.3);
  // baca: whip behind the wall, the flaps, the tunnel, the readers light, read, the flight known
  add(m.balik, "spray-can", "the whip behind the wall", 0.4);
  add(m.dinding + 0.3, "cloth-snap", "the bag pushes through the rubber flaps", 0.3);
  add(m.terowongan, "toggle-on", "the tunnel's readers", 0.35);
  add(m.kamera, "xray-scan", "the readers light the bag", 0.45);
  add(m.banyak, "robot-chirp", "from many sides", 0.3);
  add(m.terselip, "screen-tap", "the reader under the belt", 0.3);
  add(m.terbaca, "success-fanfare", "terbaca!", 0.4);
  add(m.sistem, "can-tap", "the system looks up the flight", 0.3);
  add(m.pesawat - 0.3, "elevator-ding", "Jalur 7", 0.4);
  add(m.pesawat + 0.8, "sandal-flap", "the bag rolls on out of the tunnel", 0.25);
  // hitung (the turn): whip to the sorter hall (the strongest sound), no reading, the induction, the tray, the wheel, the count
  add(turn + 0.03, "gong-wobble", "the sorter hall: the label is never read again (the turn, the strongest sound)", 1.0);
  add(m.jalurS, "wood-tap-lo", "the run of trays", 0.3);
  add(m.nggak, "power-down", "nggak dibaca lagi", 0.25);
  add(m.kopermuH, "sandal-flap", "the bag rides the induction belt", 0.35);
  add(P.tOn, "door-knock", "the bag lands on its tray", 0.5);
  add(m.mesin + 0.2, "spray-can", "the camera to the drive", 0.3);
  add(m.putaran, "lighter-flick", "the wheel's turns counted", 0.35);
  add(m.putaran + 0.6, "brick-click-lo", "a turn counted", 0.25);
  add(m.tiap, "toaster-pop", "the memory card opens", 0.35);
  add(m.tiap + 0.6, "brick-clack-hi", "a turn counted", 0.25);
  add(m.posisi, "coin-8bit", "the bag's dot moves with the count", 0.3);
  add(m.posisi + 0.9, "brick-click-lo", "a turn counted", 0.25);
  add(m.ingatan, "anvil-ting", "in its memory", 0.3);
  // miring: the speed, the count reaches the chute, the sign lights, the tilt, the slide, the landing
  add(m.melaju, "steam-hiss", "the trays race", 0.3);
  add(m.tiga, "bike-bell", "3 m/detik", 0.35);
  add(m.saat, "brick-clack-hi", "a turn counted", 0.25);
  add(m.pas, "doorbell", "the count matches: chute 7 lights", 0.45);
  add(m.pesawatmu, "elevator-ding", "the chute of your flight", 0.3);
  add(m.miringW - 0.15, "brake-squeal", "the tray tilts", 0.45);
  add(m.meluncur, "sizzle", "the suitcase slides down the chute", 0.4);
  add(m.turun + 0.1, "brick-tumble", "it lands in the dolly", 0.45);
  // hasil: the unread bag tilts off, the desk, the hall, the number, the loop-back whip
  add(m.gagal, "sad-trombone", "gagal terbaca", 0.25);
  add(m.dibelokkan + 0.1, "brake-squeal", "its tray tilts to the far side", 0.35);
  add(m.dibelokkan + 0.6, "sizzle", "it slides to the desk", 0.3);
  add(m.petugas, "can-tap", "the person keys it in", 0.35);
  add(m.sisanya, "train-whistle", "the pull-back over the hall", 0.3);
  add(m.dua, "applause-small", "12–15 ribu koper sehari", 0.35);
  add(m.terminal, "clay-pot-tap", "Terminal 3", 0.3);
  add(m.semuanya, "spray-can", "the whip back to the riding tray", 0.4);
  add(m.semuanya + 1.0, "countdown-beep", "the distance chip ticks again", 0.25);
  return ev.sort((a, b) => a.t - b.t);
}
