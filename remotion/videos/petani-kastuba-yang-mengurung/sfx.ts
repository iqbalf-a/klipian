/* The sounds, each on the frame of its picture (times from cast.ts). No name of the last ten videos. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { StoryT } from "../../src/schema.ts";
import { IRIS, LOOP_IN, T, shots } from "./cast.ts";

export const music = { track: "bed-waltz", level: 0.8, loop: true } as const;
/** the silence before the turn: nothing sounds from here to the click of the torch */
const QUIET: [number, number] = [T.nyala - 0.55, T.nyala + 0.08];
export function sfx(_story: StoryT): SfxEvent[] {
  const out: SfxEvent[] = [], add = (t: number, name: SfxEvent["name"], vol: number, why: string) => { if (t < QUIET[0] - 0.2 || t >= QUIET[1]) out.push({ t: Math.round(Math.max(0, t) * 30) / 30, name, vol, why }); };
  add(T.mas + 0.03, "cloth-rustle", 0.3, "the black cloth slides"); add(T.kurung, "castanets", 0.12, "the rings run on their rail"); add(T.gelap + 0.1, "fabric-flap", 0.24, "the daylight is gone");
  add(T.kastuba - 0.24, "spray-can", 0.16, "Tigor sprays the leaves"); add(T.kastuba + 0.6, "spray-can", 0.1, "and again"); add(T.merah, "magic-twinkle", 0.2, "the red example"); add(T.dapat + 0.2, "stamp", 0.2, "the hotel's board"); add(T.tiga, "cash-register", 0.24, "three hundred pots");
  add(T.ngakak, "spring-boing", 0.22, "Tigor hops with laughter"); add(T.q1 + 0.15, "bongo-hi", 0.2, "he points at the cloth"); add(T.salah, "bongo-lo", 0.2, "the second jab"); add(T.diam + 0.1, "bird-chirp", 0.2, "Galih says nothing");
  add(T.tiap - 0.42, "tick", 0.3, "four o'clock"); add(T.tiap + 0.08, "tick", 0.24, "tick"); add(T.kain + 0.1, "cloth-rustle", 0.3, "he pulls it shut"); add(T.empat - 0.1, "gecko-chirp", 0.24, "night"); add(T.empat + 0.1, "note-run-down", 0.16, "fourteen hours run by"); add(T.baru, "rooster-crow", 0.2, "morning"); add(T.baru + 0.35, "cloth-snap", 0.24, "open again");
  add(T.kebun - 0.1, "cricket", 0.18, "night at Tigor's"); add(T.lampu + 0.1, "glass-ting", 0.18, "the bulbs"); add(T.biar, "xylophone-g", 0.18, "growing fast");
  add(T.sebulan, "harp-gliss", 0.2, "a month on"); add(T.pucuk + 0.05, "wind-chime", 0.18, "the tips begin to turn"); add(T.merah2, "saron-hit", 0.26, "red"); add(T.punya, "cowbell", 0.18, "Tigor's side"); add(T.tinggi - 0.1, "slide-whistle-up", 0.16, "tall"); add(T.tapi + 0.45, "huh", 0.2, "all green"); add(T.panik + 0.7, "crowd-gasp", 0.16, "panic");
  for (let i = 0; i < 4; i++) add(T.lampu2 + 0.2 + i * 0.3, i % 2 ? "plip-hi" : "plip-mid", 0.24, "one more string of lamps"); add(T.kurang, "punch-soft", 0.16, "not bright enough");
  for (let i = 0; i < 5; i++) add(T.suatu + 0.12 + i * 0.3, "tiny-step", 0.26, "on tiptoe"); add(T.intip + 0.1, "stick-creak", 0.18, "he lifts the edge");
  add(T.nyala + 0.12, "fan-switch", 0.36, "the torch clicks on"); add(T.nyala + 0.35, "gong-soft", 0.26, "the beam cuts through the dark"); add(T.matikan - 0.02, "rimshot", 0.2, "Galih shouts"); add(T.lompat, "jump-8bit", 0.12, "up he goes"); add(T.lompat + 0.62, "dramatic-boom", 0.3, "and lands");
  add(IRIS[0], "zoom-whoosh", 0.24, "into the light"); add(T.ukur, "sonar-ping", 0.18, "the plant measures"); add(T.panjang, "drawer-slide", 0.18, "the night grows long"); add(T.kalau + 0.2, "bedug-boom", 0.24, "dark without a break"); add(T.daun, "pizzicato", 0.22, "the upper leaves"); add(T.merah3, "angklung-shake", 0.28, "red"); add(T.cahaya, "laser-zap", 0.1, "a little light"); add(T.bisa - 0.6, "glass-break", 0.2, "the night is broken"); add(T.tunda, "powerdown-8bit", 0.12, "weeks late");
  add(T.hari - 0.1, "car-horn", 0.1, "delivery day"); add(T.lirik, "sniff", 0.2, "the man from the hotel looks closer"); add(T.ini, "wood-tap-hi", 0.2, "is this"); add(T.bayam, "balloon-squeak", 0.16, "or spinach"); add(T.pesan + 1.05, "coin", 0.24, "the order changes hands"); add(T.galih5, "applause-small", 0.22, "the order is his");
  add(T.sore + 0.2, "sandal-flap", 0.2, "Tigor comes back"); add(T.sarung, "steel-drum", 0.18, "a sarong"); add(T.cukup + 0.1, "marimba-low", 0.2, "is it enough?"); add(LOOP_IN + 0.5, "cloth-rustle", 0.28, "the black cloth again");
  const busy = (t: number) => out.some((e) => Math.abs(e.t - t) < 0.22);
  shots.slice(1).forEach((s, i) => { if (!busy(s.from) && (s.from < T.suatu - 0.6 || s.from > T.suatu) && (s.from < QUIET[0] - 0.2 || s.from > QUIET[1])) add(s.from, i % 2 ? "swish-soft" : "swish", s.glide ? 0.1 : 0.14, `${s.glide ? "glide" : "cut"}: ${s.target}`); });
  return out.sort((a, b) => a.t - b.t);
}
