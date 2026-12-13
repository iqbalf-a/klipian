/* The sound of "Satu injakan rem bikin macet berjalan mundur 20 km per jam": about one event a second, each on the frame of its picture (plan.ts, the voice's
   own word times). B60: every name is one that none of the 10 most recent videos uses. B71 a: no event in the 0.5 s before the turn (the "mundur" beat:
   the cars leave at 40, the jam runs back at 20), and the first sound after it is the strongest of the video. B12: nothing in the outro. */
import type { SfxEvent } from "../../src/sfx.ts";
import type { SfxName } from "../../src/catalog.ts";
import type { StoryT } from "../../src/schema.ts";
import { FPS } from "../../src/timeline.ts";
import { TAU, makePlan } from "./plan.ts";

export const music = { track: "bed-train", level: 0.8 } as const;

export function sfx(story: StoryT): SfxEvent[] {
  const P = makePlan(story), m = P.m, ev: SfxEvent[] = [];
  const turn = m.mundur;
  const add = (t: number, name: SfxName, why: string, vol = 0.6) => {
    const tt = Math.round(Math.max(0, t) * FPS) / FPS;
    if (tt > turn - 0.5 && tt < turn) return;                         // the silence before the turn
    if (tt >= m.outro) return;                                        // the outro is silent (B12)
    ev.push({ t: tt, name, vol, why });
  };
  // the hook: the text lands, the viewer's brake, the cars behind stopping one by one (each 1.26 s after the one in front)
  add(0.1, "paper-slap", "the hook text lands", 0.6);
  add(m.remW, "brake-squeal", "rem: the viewer's brake lights flash", 0.8);
  for (let j = 2; j < 8; j++) { const ts = -2.6 + j * TAU; if (ts > 0.3 && ts < m.uji - 0.2) add(ts, "slowmo-tick", "a car behind brakes: the next light comes on", 0.4); }
  add(m.mundurH, "slide-whistle-down", "mundur: the wave runs back", 0.5);
  add(m.duaH, "focus-beep", "the label: 20 km/jam", 0.6);
  // uji: the whip to the ring
  add(m.uji + 0.05, "whoosh", "the whip to the test ring", 0.7);
  add(m.jepang, "chime", "Jepang", 0.4);
  add(m.duaU, "pop", "the pill: 22 mobil", 0.7);
  add(m.bundar, "scan-sweep", "the ring road", 0.45);
  add(m.meter, "zip", "the white line runs once round: 230 m", 0.6);
  add(m.hambatan, "glass-tap", "tanpa hambatan", 0.4);
  // rem: the chain of brakes
  add(m.lancar, "whoosh-soft", "the cars cruise", 0.4);
  add(m.lalu, "key-blip", "the camera rides with the cars", 0.3);
  add(m.ngerem1, "rubber-squeak", "a little brake", 0.6);
  add(m.ngerem2, "brake-squeal", "a deeper brake", 0.6);
  add(m.lagi, "brake-squeal", "deeper again", 0.8);
  add(m.lagi + 0.25, "double-beat", "the chain grows", 0.5);
  // stop: three minutes later
  add(m.menit - 0.1, "slowmo-whomp", "the flash: three minutes on", 0.8);
  add(m.menit + 0.4, "countdown-beep", "the pill: +3 menit", 0.4);
  add(m.lima, "metal-ting-hi", "the label: 5 cars stopped", 0.6);
  add(m.kosong, "boing-small", "the empty road ahead", 0.5);
  add(m.tiap, "wood-tap-hi", "the front car pulls away", 0.5);
  add(m.tiap + 0.9, "wood-tap-lo", "the next one follows", 0.5);
  add(m.tiap + 1.7, "wood-tap-hi", "and the next", 0.4);
  // mundur: the turn
  add(turn + 0.05, "reveal-chord", "the turn: out at 40, back at 20", 1.0);
  add(m.empat, "power-up", "the label: 40 km/jam", 0.6);
  add(m.gelombang, "slide-whistle-down", "the arrow points back round the ring", 0.6);
  add(m.duaM, "focus-beep", "the label: 20 km/jam", 0.6);
  add(m.sama + 0.05, "whoosh", "the whip to the real toll road", 0.7);
  add(m.sama + 0.55, "magnifier-ping", "the label on the real road", 0.5);
  // jarak: the 3 s gap, the gentle brake, the push into the viewer's car
  add(m.jaga, "lock-click", "jaga jarak", 0.5);
  add(m.tigaJ, "countdown-beep", "the bracket: 3 detik", 0.5);
  add(m.biar, "rubber-squeak", "the car ahead brakes", 0.4);
  add(m.biar + 0.6, "brake-squeal", "the viewer brakes gently", 0.3);
  add(m.pelan + 0.4, "riser-swell", "the push back into the hook", 0.5);
  return ev;
}
