/* The 8 s bengkel motion test, written on the ricks3 kit (act.ts + core.ts): a cast, a blocking, a track of beats per person and a shot list. No drawing code here.
   Blocking from above (x to the screen right, z to the camera; lanes never cross):
        z 0.1  bike (rear wheel x 0.83, front wheel x -0.33; nobody stands in line with a wheel)
        z 0.8  pump x 0.57
        z 0.9  MECHANIC x 0.15 (bent over the pump, then stands to listen)      z 1.0  KID x -0.9 (left, listens, laughs)
        z 1.3  DRIVER walks in from the right edge along his own lane and stops at x 1.25; speaker - listener 1.1 m, kid - mechanic 0.95 m
   Timeline: 0-2.3 s she pumps (burst of 4 strokes); the driver walks in (0-3.0); 3.3-5.25 he points at the tyre and talks; the kid laughs and hops from 4.85; she pumps again from 5.8. Cut at 4.6 s. */
import type { Person } from "./draw.ts";
import { bump, kf1, type Ease } from "./rig.ts";
import { makeCast, type Beat, type Member } from "./act.ts";
import { V, type Shot } from "./core.ts";

export const MOTION_SECONDS = 8;
export const CUT = 4.6;
export const MECH: Person = { skin: "#f7d6b8", hair: "bun", hairColor: "#4a2c1c", hat: "bandana", hatColor: "#e0392b", shirt: "#3f6fd8", shirt2: "#2a4fa8", garment: "buttons", pants: "#2a4fa8", shoe: "#2b2d3c", build: "normal", grime: true, rag: "#e0553a" };
export const DRIVER: Person = { skin: "#f2cca4", hair: "short", hairColor: "#1d1a22", shirt: "#2fae5a", shirt2: "#1f8a45", garment: "jacket", pants: "#2b2d3c", shoe: "#f4f0e0", build: "normal" };
export const KID: Person = { skin: "#f7d6b8", hair: "fringe", hairColor: "#2a1c1c", shirt: "#ffffff", shirt2: "#e0392b", hem: "#e0392b", garment: "uniform", pants: "#e0392b", shoe: "#f4f0e0", build: "slim", backpack: "#2aa8b8" };

export const BIKE = { x: 0.25, z: 0.1 };
const MX = 0.15, MZ = 0.9, KX = -0.8, DXE = 1.25;
export const PUMP = { x: MX + 0.42, z: 0.8 };
const TYRE: [number, number, number] = [BIKE.x + 0.6, 0.55, BIKE.z];   // the top of the rear tyre
export const BLOCKING = { mech: [MX, MZ], kid: [KX, 1.0], driverStart: [DXE + 2.75, 1.3], driverEnd: [DXE, 1.3], pump: [PUMP.x, PUMP.z], bike: [BIKE.x, BIKE.z] };

// the pump: strokes of 0.55 s (1.8 per second), a burst of 4, a hold, a second burst of 4; the handle travels 0.5 m (37 % of her height)
type Keys = [number, number, Ease?][];
const STROKE = 0.55, A0 = 0.15, B0 = 5.8, N = 4;
const strokes = (t0: number): Keys => { const k: Keys = []; for (let i = 0; i < N; i++) { const s = t0 + i * STROKE; k.push([s + 0.2, 0, "in"], [s + STROKE, 1, "out"]); } return k; };
const PUMP_KEYS: Keys = [[0, 1], [A0, 1], ...strokes(A0), [B0, 1], ...strokes(B0)];
export const pumpH = (t: number) => kf1(PUMP_KEYS, t);
export const pumpTop = (t: number) => 0.58 + 0.5 * pumpH(t);
const bottoms = [A0, B0].flatMap((s) => [...Array(N)].map((_, i) => s + i * STROKE + 0.2));
const squash = (t: number) => bottoms.reduce((m, b) => Math.max(m, bump(t, b, 0.04, 0.2)), 0);

const WORDS: [number, number][] = [[3.55, 3.85], [3.9, 4.3], [4.35, 4.65], [4.8, 5.2], [5.25, 5.55], [5.7, 6.15], [6.25, 6.5], [6.6, 7.15], [7.3, 7.7]];
const members: Member[] = [
  { name: "mech", person: MECH, at: [MX, MZ], seed: 3 },
  { name: "driver", person: DRIVER, at: [DXE + 2.75, 1.3], seed: 7, prop: { hand: "r", kind: "helmet" } },
  { name: "kid", person: KID, at: [KX, 1.0], W: 0.44, seed: 11 },
];
const pump: [number, number, number] = [PUMP.x, 0.5, PUMP.z];
const tracks: Record<string, Beat[]> = {
  mech: [
    { t: -1, dur: 3.7, operate: { grip: (t) => [PUMP.x, pumpTop(t), PUMP.z], lean: (t) => 26 + 7 * (1 - pumpH(t)), height: (t) => 0.98 + 0.17 * pumpH(t) - 0.1 * squash(t), bob: pumpH, stance: 0.4 } },
    { t: 5.6, dur: 3.5, operate: { grip: (t) => [PUMP.x, pumpTop(t), PUMP.z], lean: (t) => 26 + 7 * (1 - pumpH(t)), height: (t) => 0.98 + 0.17 * pumpH(t) - 0.1 * squash(t), bob: pumpH, stance: 0.4 } },
    { t: 0, attend: pump, amt: 0.45 }, { t: 2.0, attend: "driver", amt: 0.8 }, { t: 4.2, attend: TYRE, amt: 0.5 }, { t: 4.95, attend: "driver", amt: 0.8 }, { t: 6.0, attend: pump, amt: 0.45 },
    { t: 2.2, stance: "hip", hand: "l" }, { t: 2.2, stance: "listen", hand: "r" }, { t: 2.6, lean: 6 }, { t: 5.6, lean: 0 },
  ],
  driver: [
    { t: 0, walk: [DXE, 1.3], dur: 3.0 }, { t: 0, attend: "mech", amt: 0.55 }, { t: 3.0, stance: "chest", hand: "l" }, { t: 3.0, stance: "rest", hand: "r" },
    { t: 3.3, point: TYRE, dur: 1.6, lean: 14, dip: 0.06 },
    { t: 3.5, talk: WORDS, accents: [3.95, 4.85, 5.75, 6.65], beats: [5.85, 6.7], lift: [4.0, 5.3], seed: 5 },
  ],
  kid: [
    { t: 1.6, attend: "driver", amt: 0.6 }, { t: 1.6, stance: "listen" },
    { t: 4.85, face: "laugh", dur: 1.4 }, { t: 4.85, hop: 2, dur: 0.95 },
  ],
};
export const cast = makeCast(members, tracks);
export const actors = (t: number) => cast.actors(t);

const cam = (x: number, y: number, z: number, lx = x, ly = 1.0): { pos: ReturnType<typeof V>; look: ReturnType<typeof V> } => ({ pos: V(x, y, z), look: V(lx, ly, 0.9) });
/** a slow push, one cut at 4.6 s to a medium shot; both frames hold all three people (x -1.05 .. 1.55) */
export const shots: Shot[] = [
  { from: 0, a: cam(0.25, 1.3, 8.7, 0.3), b: cam(0.3, 1.22, 8.1), ease: "io" },
  { from: CUT, a: cam(0.3, 1.2, 8.3), b: cam(0.3, 1.12, 7.9), ease: "io" },
];
