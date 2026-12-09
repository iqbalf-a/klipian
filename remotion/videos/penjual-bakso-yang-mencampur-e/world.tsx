/* Penjual bakso yang mencampur es batu ke daging gilingnya: this video's own world. A busy street outside a factory gate on a sunny day (B134): two bakso
   gerobak side by side on the tiled pavement, each with a steaming soup drum, a meat grinder and a basin of batter on its top; Udin's has a styrofoam box of ice
   cubes (cold mist over his pale batter), Teguh's a tray of warm meat (his batter turns glossy and oily, a heat haze over it, the grinder shaking as it roars);
   the factory behind its fence and gate with a painted sign, the canteen's stacks of bowls on a meja by the gate; for the test a folding meja with a plate,
   a plank on the ground and a metre pole; the bakso that bounces and the one that cracks and leaks oil; parked motorbikes on the road in front, chickens
   pecking at the left, bunting along the fence, houses all round (B100). Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is
   loaded (B105). Every moving thing is a pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, sculpt, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import {
  BALL_R, BALL_T, BALL_U, BIKES, BOARD, BOUNCE, BOWLS, BUCKET, CART_TOP, CRACK, FENCE_Z, GRIND_S, HOPPER_Y, ICE_HAND, MEAT_HAND, MEJA, MEJA_TOP, PINCH, POLE, T,
  T_BASIN, T_CART, T_DRUM, T_GRIND, T_TRAY, U_BASIN, U_CART, U_DRUM, U_GRIND, U_ICEBOX, bucketShown, cutawayAt, feeding, iceCyc, pinching, pouring, roar, testShown, warm,
} from "./cast.ts";

type P3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const mixC = (a: string, b: string, u: number) => "#" + new THREE.Color(a).lerp(new THREE.Color(b), clamp(u)).getHexString();
const ring = (r: number, y: number, n = 32): P3[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
const STEEL: MadeMat = { color: "#cfd5dd", metal: 0.85, rough: 0.25 };

// ---------- the gerobak ----------------------------------------------------------------------------------------------------------------------------------------
// parts: the cabinet (a rounded box) with a glass front, the top board, two spoked wheels (tube rings, tube spokes) on an axle, a push bar (tube), two legs at the
// other end, the bakso shown behind the glass (turned balls on a turned plate)
const GEROBAK_PARTS = (): MadeParts => ({
  body: rbox(1.5, 0.66, 0.58, 0.05).translate(0, 0.62, 0),
  top: rbox(1.58, 0.05, 0.66, 0.02).translate(0, CART_TOP - 0.025, 0),
  glass: rbox(1.1, 0.34, 0.02, 0.01).translate(-0.05, 0.66, 0.295),
  trim: [tube([[-0.62, 0.48, 0.3], [0.52, 0.48, 0.3]], 0.012, false, 8), tube([[-0.62, 0.84, 0.3], [0.52, 0.84, 0.3]], 0.012, false, 8)],
  wheels: [-1, 1].flatMap((s) => [tube(ring(0.2, 0, 32).map(([x, , z]) => [x, z, 0] as P3), 0.025, true, 10).translate(0.45, 0.2, s * 0.32),
    ...[0, 1, 2].map((k) => { const a = (k / 3) * Math.PI; return tube([[-0.19 * Math.cos(a), -0.19 * Math.sin(a), 0], [0.19 * Math.cos(a), 0.19 * Math.sin(a), 0]], 0.01, false, 6).translate(0.45, 0.2, s * 0.32); })]),
  axle: tube([[0.45, 0.2, -0.34], [0.45, 0.2, 0.34]], 0.02, false, 8),
  legs: [-1, 1].map((s) => tube([[-0.68, 0.3, s * 0.26], [-0.7, 0.0, s * 0.27]], 0.022, false, 8)),
  bar: tube([[0.75, 0.75, -0.3], [0.98, 0.9, -0.3], [0.98, 0.9, 0.3], [0.75, 0.75, 0.3]], 0.02, false, 8),
  shown: Array.from({ length: 9 }, (_, i) => lathe([[0, 0], [0.035, 0.012], [0.045, 0.045], [0.035, 0.078], [0, 0.09]], 16).translate(-0.45 + 0.1 * (i % 5), 0.52 + 0.08 * Math.floor(i / 5), 0.12 - 0.05 * (i % 2))),
});
const gerobakMat = (paint: string): Record<string, MadeMat> => ({
  body: { color: paint, fin: "paint", clear: 0.8, rough: 0.3 }, top: STEEL, glass: { color: "#dff4ff", opacity: 0.35, rough: 0.05, clear: 1 }, trim: STEEL,
  wheels: { color: "#2b2d36", rough: 0.6 }, axle: STEEL, legs: STEEL, bar: STEEL, shown: { color: "#b59a86", rough: 0.6 },
});
/** the painted name board on the cabinet's front, under the glass */
const NameBoard: React.FC<{ text: string; bg: string }> = ({ text, bg }) => {
  const tex = useMemo(() => painted(512, 96, (c) => {
    c.fillStyle = bg; c.fillRect(0, 0, 512, 96); c.fillStyle = "#ffffff"; c.font = "900 58px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(text, 256, 52);
  }), [text, bg]);
  return <mesh position={[-0.05, 0.4, 0.296]}><planeGeometry args={[1.1, 0.2]} /><meshStandardMaterial map={tex} roughness={0.4} /></mesh>;
};

// the soup drum: a tall turned aluminium drum, a domed lid with a knob, two side handles
const DRUM_PARTS = (): MadeParts => ({
  drum: lathe([[0, 0], [0.17, 0], [0.18, 0.02], [0.18, 0.34], [0.175, 0.36], [0.16, 0.36], [0.16, 0.02], [0, 0.02]], 40),
  lid: lathe([[0, 0.38], [0.185, 0.36], [0.16, 0.4], [0.06, 0.43], [0, 0.435]], 40), knob: lathe([[0, 0.43], [0.03, 0.43], [0.025, 0.47], [0, 0.48]], 16),
  handles: [-1, 1].map((s) => tube([[s * 0.17, 0.28, -0.05], [s * 0.22, 0.29, 0], [s * 0.17, 0.28, 0.05]], 0.01, false, 6)),
});
const DRUM_MAT: Record<string, MadeMat> = { drum: { color: "#d9dee5", metal: 0.85, rough: 0.3 }, lid: { color: "#d9dee5", metal: 0.85, rough: 0.3 }, knob: { color: "#1f1f24", rough: 0.4 }, handles: STEEL };

// the meat grinder: a base block, the motor (a turned body lying along x), the hopper (a wide turned funnel) on the neck, the barrel to the front with its face plate
const GRINDER_PARTS = (): MadeParts => ({
  base: rbox(0.3, 0.08, 0.26, 0.02).translate(0, 0.04, -0.02),
  motor: lathe([[0, 0], [0.09, 0], [0.1, 0.03], [0.1, 0.22], [0.08, 0.25], [0, 0.25]], 32).rotateZ(Math.PI / 2).translate(0.13, 0.2, -0.05),
  neck: lathe([[0, 0], [0.055, 0], [0.055, 0.16], [0, 0.16]], 24).translate(0, 0.14, 0.0),
  hopper: lathe([[0.05, 0], [0.06, 0], [0.16, 0.12], [0.17, 0.14], [0.16, 0.14], [0.055, 0.015]], 40).translate(0, 0.3, 0.0),
  barrel: lathe([[0, 0], [0.06, 0], [0.06, 0.2], [0.07, 0.2], [0.07, 0.23], [0, 0.23]], 24).rotateX(Math.PI / 2).translate(0, 0.22, -0.02),
  plate: lathe([[0, 0], [0.066, 0], [0.066, 0.012], [0, 0.012]], 24).rotateX(Math.PI / 2).translate(0, 0.22, 0.215),
});
const GRINDER_MAT: Record<string, MadeMat> = { base: { color: "#3a3f4a", rough: 0.5 }, motor: { color: "#e8eaee", fin: "paint", clear: 0.7 }, neck: STEEL, hopper: STEEL, barrel: STEEL, plate: { color: "#9aa3ad", metal: 0.9, rough: 0.35 } };

// the batter basin: a turned enamel basin, the batter a low dome inside
const BASIN_PARTS = (): MadeParts => ({
  body: lathe([[0, 0], [0.1, 0], [0.16, 0.08], [0.165, 0.09], [0.155, 0.09], [0.095, 0.008], [0, 0.008]], 40),
  batter: lathe([[0, 0.02], [0.14, 0.05], [0.1, 0.08], [0, 0.095]], 32),
});
const basinMat = (rim: string, batter: string, gloss: number): Record<string, MadeMat> => ({ body: { color: rim, rough: 0.2, clear: 0.8 }, batter: { color: batter, rough: 1 - gloss, clear: gloss } });

// Udin's ice box: a styrofoam box (rounded box, hollow look by a darker inner top), its lid leaning on the back, ice cubes heaped inside
const ICEBOX_PARTS = (): MadeParts => ({
  box: rbox(0.36, 0.22, 0.28, 0.02).translate(0, 0.11, 0),
  inner: rbox(0.32, 0.01, 0.24, 0.005).translate(0, 0.215, 0),
  lid: rbox(0.36, 0.03, 0.28, 0.015).rotateX(-1.25).translate(0, 0.3, -0.17),
  cubes: Array.from({ length: 14 }, (_, i) => rbox(0.05, 0.05, 0.05, 0.01).rotateY(rnd(i) * 2).rotateX(rnd(i + 3)).translate(-0.13 + 0.26 * rnd(i + 5), 0.235 + 0.02 * rnd(i + 7), -0.09 + 0.18 * rnd(i + 9))),
});
const ICE: MadeMat = { color: "#d8f1ff", rough: 0.05, clear: 1, opacity: 0.85 };
const ICEBOX_MAT: Record<string, MadeMat> = { box: { color: "#f7f7f2", ph: "plaster", rep: [2, 1], rough: 0.9 }, inner: { color: "#c9d7df", rough: 0.9 }, lid: { color: "#f7f7f2", ph: "plaster", rep: [2, 1] }, cubes: ICE };
// Teguh's meat tray: a stainless tray, red meat chunks (sculpted lumps) on it
const MEAT_SDF: Sdf = SU(0.02, ...Array.from({ length: 7 }, (_, i) => ell([-0.12 + 0.04 * i, 0.03, -0.05 + 0.1 * rnd(i + 2)], [0.045, 0.03 + 0.01 * rnd(i), 0.04])));
const TRAY_PARTS = (): MadeParts => ({ tray: rbox(0.38, 0.03, 0.26, 0.012).translate(0, 0.015, 0), meat: sculpt(MEAT_SDF, [[-0.2, 0, -0.12], [0.2, 0.08, 0.12]], 44) });
const TRAY_MAT: Record<string, MadeMat> = { tray: STEEL, meat: { color: "#c8474a", rough: 0.6, sheen: "#ff9a9a" } };

// ---------- the small moving things: the ice thrown in, the meat pushed in -------------------------------------------------------------------------------------
const CUBE_PARTS = (): MadeParts => ({ cube: rbox(0.045, 0.045, 0.045, 0.01) });
const IceThrow: React.FC<{ t: number }> = ({ t }) => {
  if (!pouring(t)) return null;
  const h = ICE_HAND(t), k = iceCyc(t), over = k > 0.85;   // the cubes leave the hand over the hopper and drop in
  const drop = ((t % 1.0) + 1.0) % 1.0;
  return <>
    {!over && [0, 1, 2].map((i) => <Made key={i} id="bakso-cube" parts={CUBE_PARTS} mat={{ cube: ICE }} pos={[h[0] + 0.03 * (i - 1), h[1] - 0.03, h[2] + 0.02 * i]} rot={[i, i * 2, 0]} stands={false} />)}
    {over && [0, 1, 2].map((i) => <Made key={`d${i}`} id="bakso-cube" parts={CUBE_PARTS} mat={{ cube: ICE }} pos={[U_GRIND[0] + 0.04 * (i - 1), HOPPER_Y + 0.1 - 0.5 * (drop - 0.45) * (drop - 0.45), U_GRIND[2] + 0.02 * i]} rot={[t * 4 + i, i, 0]} stands={false} />)}
  </>;
};
const LUMP_PARTS = (): MadeParts => ({ lump: lathe([[0, 0], [0.035, 0.01], [0.04, 0.035], [0.025, 0.06], [0, 0.065]], 16) });
const MeatHand: React.FC<{ t: number }> = ({ t }) => !feeding(t) ? null : <Made id="bakso-lump" parts={LUMP_PARTS} mat={{ lump: { color: "#c8474a", rough: 0.6 } }} pos={[MEAT_HAND(t)[0], MEAT_HAND(t)[1] - 0.05, MEAT_HAND(t)[2]]} stands={false} />;
/** the sticky strand Udin pulls up from his batter */
const Strand: React.FC<{ t: number }> = ({ t }) => {
  if (!pinching(t)) return null;
  const p = PINCH(t), y0 = CART_TOP + 0.09, len = p[1] - y0;
  return len < 0.02 ? null : <mesh position={[p[0], y0 + len / 2, p[2]]}><cylinderGeometry args={[0.008, 0.016, len, 10]} /><meshStandardMaterial color="#e8b8b0" roughness={0.6} /></mesh>;
};

// ---------- the test: the folding meja, the plate, the plank, the metre pole, the balls --------------------------------------------------------------------------
const MEJA_PARTS = (): MadeParts => ({
  top: rbox(0.5, 0.03, 0.4, 0.01).translate(0, MEJA_TOP - 0.015, 0),
  legs: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => tube([[a * 0.2, MEJA_TOP - 0.03, b * 0.15], [a * 0.22, 0, b * 0.17]], 0.012, false, 6)),
  plate: lathe([[0, 0], [0.08, 0], [0.13, 0.025], [0.14, 0.03], [0.13, 0.03], [0.08, 0.008], [0, 0.008]], 40).translate(0, MEJA_TOP, 0),
});
const MEJA_MAT: Record<string, MadeMat> = { top: { color: "#e9edf2", ph: "planks", rep: [2, 1] }, legs: STEEL, plate: { color: "#fbfbf6", rough: 0.15, clear: 0.9 } };
const PLANK_PARTS = (): MadeParts => ({ plank: rbox(0.9, 0.03, 0.45, 0.01).translate(0, 0.015, 0) });
const POLE_PARTS = (): MadeParts => ({ pole: rbox(0.06, 1.15, 0.04, 0.01).translate(0, 0.575, 0), foot: lathe([[0, 0], [0.12, 0], [0.1, 0.03], [0, 0.04]], 24) });
const PoleMarks: React.FC = () => {
  const tex = useMemo(() => painted(64, 1024, (c) => {
    c.fillStyle = "#ffd447"; c.fillRect(0, 0, 64, 1024); c.fillStyle = "#1b1d22";
    for (let k = 0; k <= 10; k++) { const y = 1024 - (k / 10) * (1000 / 1.15) * 1.024 - 6; c.fillRect(0, y, k % 5 ? 30 : 64, k % 5 ? 4 : 8); }
    c.fillStyle = "#e8261c"; c.fillRect(0, 1024 - 891 - 10, 64, 18);
  }), []);
  return <mesh position={[0, 0.575, 0.021]}><planeGeometry args={[0.06, 1.15]} /><meshStandardMaterial map={tex} roughness={0.5} /></mesh>;
};
const BALL_PARTS = (): MadeParts => ({ ball: lathe([[0, -BALL_R], [BALL_R * 0.7, -BALL_R * 0.72], [BALL_R, 0], [BALL_R * 0.7, BALL_R * 0.72], [0, BALL_R]], 28) });
const HALF_PARTS = (): MadeParts => ({ half: lathe([[0, 0], [BALL_R, 0], [BALL_R * 0.72, BALL_R * 0.7], [0, BALL_R]], 24) });
const BALL_U_MAT: Record<string, MadeMat> = { ball: { color: "#c9b3a0", rough: 0.55 } };
const BALL_T_MAT: Record<string, MadeMat> = { ball: { color: "#a8805e", rough: 0.15, clear: 0.9 } };
const HALF_MAT: Record<string, MadeMat> = { half: { color: "#a8805e", rough: 0.2, clear: 0.8 } };
const OIL_PARTS = (): MadeParts => ({ oil: lathe([[0, 0], [0.2, 0], [0.19, 0.004], [0, 0.006]], 40) });
const Balls: React.FC<{ t: number }> = ({ t }) => {
  const u = BALL_U(t), cracked = t >= CRACK, b = BALL_T(t), oil = sm((t - T.berminyak2 + 0.4) / 1.2) * 0.85 + (cracked ? 0.15 : 0);
  return <>
    <Made id="bakso-ball-u" parts={BALL_PARTS} mat={BALL_U_MAT} pos={u} stands={false} />
    {!cracked && <Made id="bakso-ball-t" parts={BALL_PARTS} mat={BALL_T_MAT} pos={b} stands={false} />}
    {cracked && [-1, 1].map((s) => { const k = sm((t - CRACK) / 0.25); return <Made key={s} id="bakso-half" parts={HALF_PARTS} mat={HALF_MAT} pos={[b[0] + s * 0.07 * k, 0.03, b[2] + s * 0.02 * k]} rot={[0, 0, s * (Math.PI / 2) * k]} stands={false} />; })}
    {cracked && <Made id="bakso-oil" parts={OIL_PARTS} mat={{ oil: { color: "#f2b623", rough: 0.02, clear: 1, opacity: 0.8 } }} pos={[b[0], 0.031, b[2]]} scale={[0.25 + oil, 1, 0.25 + oil * 0.8]} stands={false} />}
  </>;
};

// ---------- the canteen bowls, the factory, the fence, the bunting -------------------------------------------------------------------------------------------
const BOWL = (y: number) => lathe([[0, 0], [0.05, 0], [0.09, 0.04], [0.1, 0.06], [0.095, 0.06], [0.085, 0.042], [0.045, 0.006], [0, 0.006]], 28).translate(0, y, 0);
const BOWLS_PARTS = (): MadeParts => ({
  top: rbox(0.8, 0.04, 0.6, 0.01).translate(0, 0.73, 0),
  legs: [[-1, -1], [1, -1], [-1, 1], [1, 1]].map(([a, b]) => tube([[a * 0.36, 0.72, b * 0.26], [a * 0.36, 0, b * 0.26]], 0.018, false, 6)),
  bowls: [[-0.25, -0.14], [0, -0.14], [0.25, -0.14], [-0.25, 0.14], [0, 0.14], [0.25, 0.14]].flatMap(([x, z]) => Array.from({ length: 7 }, (_, k) => BOWL(0.75 + 0.025 * k).translate(x, 0, z))),
});
const BOWLS_MAT: Record<string, MadeMat> = { top: { color: "#c98d5a", ph: "wood", rep: [2, 1] }, legs: STEEL, bowls: { color: "#fbfbf6", rough: 0.15, clear: 0.9 } };
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number][]; bg: string; fg: string; rot?: number }> = ({ p, w, h, lines, bg, fg, rot = 0 }) => {
  const tex = useMemo(() => painted(Math.round(256 * w), Math.round(256 * h), (c) => {
    const W = Math.round(256 * w), H = Math.round(256 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.strokeStyle = fg; c.lineWidth = 10; c.strokeRect(8, 8, W - 16, H - 16);
    c.fillStyle = fg; c.textAlign = "center"; c.textBaseline = "middle";
    lines.forEach(([s, size], i) => { c.font = `900 ${size}px Arial Black, sans-serif`; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1)); });
  }), [w, h, bg, fg]);
  return <group position={p} rotation={[0, rot, 0]}><mesh><boxGeometry args={[w, h, 0.05]} /><meshStandardMaterial color={bg} roughness={0.5} /></mesh><mesh position={[0, 0, 0.026]}><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.45} /></mesh></group>;
};
const FENCE_PARTS = (): MadeParts => ({
  wall: [[-12, -0.9], [0.9, 12]].map(([a, b]) => rbox(b - a, 1.5, 0.22, 0.03).translate((a + b) / 2, 0.75, 0)),
  posts: [-1, 1].map((s) => rbox(0.34, 2.6, 0.34, 0.03).translate(s * 1.05, 1.3, 0)),
  arch: rbox(2.44, 0.12, 0.2, 0.03).translate(0, 2.65, 0),
});
const FENCE_MAT: Record<string, MadeMat> = { wall: { color: "#f2efe6", ph: "plaster", rep: [12, 1] }, posts: { color: "#d8d2c4", ph: "brick", rep: [1, 3] }, arch: { color: "#2f6fd8", fin: "paint", clear: 0.7 } };
const FLAG = () => { const s = new THREE.Shape(); s.moveTo(-0.09, 0); s.lineTo(0.09, 0); s.lineTo(0, -0.2); s.closePath(); return s; };
const FLAG_COLS = ["#e8453c", "#ffd447", "#2f9b4a", "#2f6fd8", "#f08a2c"];
const BUNTING = (c: number) => (): MadeParts => ({ flags: Array.from({ length: 26 }, (_, i) => i).filter((i) => i % 5 === c).map((i) => ext(FLAG(), 0.004).translate(-11 + i * 0.88, 0, 0)) });
const ROPE_PARTS = (): MadeParts => ({ rope: tube(Array.from({ length: 27 }, (_, i) => [-11.4 + i * 0.88, -0.04 * Math.sin((i * Math.PI) / 2) ** 2, 0] as P3), 0.006, false, 6) });

// ---------- the parked motorbikes, the chickens -------------------------------------------------------------------------------------------------------------------
// a motorbike: two wheels (tube rings with a turned hub), the frame (a side silhouette extruded thin), the seat (a rounded box), the fork and the handlebar (tubes), a headlight (turned)
const bikeSide = () => { const s = new THREE.Shape(); s.moveTo(-0.55, 0.35); s.lineTo(-0.2, 0.3); s.lineTo(0.25, 0.32); s.lineTo(0.45, 0.62); s.lineTo(0.3, 0.66); s.lineTo(0.05, 0.5); s.lineTo(-0.5, 0.56); s.closePath(); return s; };
const BIKE_PARTS = (): MadeParts => ({
  wheels: [-0.55, 0.55].map((x) => tube(ring(0.25, 0, 32).map(([a, , b]) => [a, b, 0] as P3), 0.045, true, 10).translate(x, 0.27, 0)),
  hubs: [-0.55, 0.55].map((x) => lathe([[0, -0.05], [0.07, -0.05], [0.07, 0.05], [0, 0.05]], 16).rotateX(Math.PI / 2).translate(x, 0.27, 0)),
  frame: ext(bikeSide(), 0.18, 0.02).translate(0, 0, -0.09),
  seat: rbox(0.5, 0.08, 0.22, 0.04).translate(-0.2, 0.62, 0),
  fork: tube([[0.55, 0.27, 0], [0.47, 0.6, 0], [0.42, 0.85, 0]], 0.02, false, 8),
  bar: tube([[0.42, 0.88, -0.3], [0.44, 0.86, 0], [0.42, 0.88, 0.3]], 0.016, false, 8),
  lamp: lathe([[0, 0], [0.06, 0], [0.065, 0.05], [0, 0.05]], 20).rotateZ(-Math.PI / 2).translate(0.47, 0.76, 0),
});
const bikeMat = (paint: string): Record<string, MadeMat> => ({ wheels: { color: "#22242b", rough: 0.7 }, hubs: STEEL, frame: { color: paint, fin: "paint", clear: 0.9, rough: 0.2 }, seat: { color: "#1f1f24", rough: 0.5 }, fork: STEEL, bar: { color: "#2b2d36", rough: 0.4 }, lamp: { color: "#fff6d8", emissive: "#fff1b8", rough: 0.1 } });
const BIKE_COLS = ["#e8453c", "#2f6fd8", "#1f1f24", "#f2f0e8"];
// a chicken: a sculpted body (a plump egg with a raised tail and a round head), a red comb, a yellow beak, two thin legs
const HEN_SDF: Sdf = SU(0.03, ell([0, 0.2, 0], [0.13, 0.1, 0.09]), ell([-0.12, 0.27, 0], [0.05, 0.08, 0.04]), ell([0.12, 0.32, 0], [0.055, 0.055, 0.05]));
const HEN_PARTS = (): MadeParts => ({
  body: sculpt(HEN_SDF, [[-0.2, 0.08, -0.12], [0.2, 0.4, 0.12]], 40),
  comb: lathe([[0, 0], [0.02, 0.005], [0.015, 0.03], [0, 0.035]], 10).translate(0.12, 0.365, 0),
  beak: lathe([[0, 0], [0.012, 0.004], [0, 0.03]], 8).rotateZ(-Math.PI / 2).translate(0.17, 0.32, 0),
  legs: [-1, 1].map((s) => tube([[0.01, 0.12, s * 0.035], [0.02, 0.0, s * 0.04]], 0.007, false, 6)),
});
const henMat = (c: string): Record<string, MadeMat> => ({ body: { color: c, rough: 0.8 }, comb: { color: "#e8261c", rough: 0.5 }, beak: { color: "#f6b820", rough: 0.4 }, legs: { color: "#f0a020", rough: 0.6 } });
const HENS = [{ x: -4.6, z: 2.6, c: "#f6efe2", ph: 0 }, { x: -3.6, z: 3.3, c: "#b8642a", ph: 2.1 }, { x: -5.6, z: 3.0, c: "#3a2a24", ph: 4.0 }];
const Hens: React.FC<{ t: number }> = ({ t }) => <>{HENS.map((h, i) => {
  const wx = h.x + 0.45 * Math.sin(t * 0.35 + h.ph), wz = h.z + 0.3 * Math.sin(t * 0.27 + h.ph * 1.7), dir = Math.cos(t * 0.35 + h.ph) >= 0 ? 0 : Math.PI;
  const peck = Math.max(0, Math.sin(t * 5.5 + h.ph * 3)) ** 6;   // a quick dip every so often
  return <group key={i} position={[wx, 0, wz]} rotation={[0, dir, 0]}><group rotation={[0, 0, -0.5 * peck]}><Made id={`bakso-hen${i}`} parts={HEN_PARTS} mat={henMat(h.c)} /></group></group>;
})}</>;

// ---------- the ground: the road, the kerb and gutter, the tiled pavement -------------------------------------------------------------------------------------------
const PAVE_PARTS = (): MadeParts => ({ pave: rbox(32, 0.08, 5.6, 0.02).translate(0, 0.04 - 0.08, -0.4) });
const KERB_PARTS = (): MadeParts => ({ kerb: rbox(32, 0.14, 0.2, 0.02).translate(0, 0.0, 2.38), gutter: rbox(32, 0.02, 0.3, 0.01).translate(0, -0.05, 2.65) });
const ROADLINE_PARTS = (): MadeParts => ({ dash: Array.from({ length: 12 }, (_, i) => rbox(1.4, 0.01, 0.12, 0.005).translate(-15 + i * 2.8, -0.055, 6.2)) });

export const World: React.FC<{ t: number }> = ({ t }) => {
  const cut = t >= cutawayAt[0] && t < cutawayAt[1], w = warm(t), r = roar(t), jitter: P3 = [0.006 * r * Math.sin(t * 90), 0.004 * r * Math.sin(t * 117), 0.005 * r * Math.cos(t * 83)];
  return (
    <>
      <PHGround ph="concrete" color="#8f949c" tile={4} />
      <Made id="bakso-pave" parts={PAVE_PARTS} mat={{ pave: { color: "#e6ddd0", ph: "tiles", rep: [32, 6] } }} blob={false} stands={false} />
      <Made id="bakso-kerb" parts={KERB_PARTS} mat={{ kerb: { color: "#d8d2c4", ph: "concrete", rep: [30, 1] }, gutter: { color: "#5a5f66", rough: 0.9 } }} blob={false} stands={false} />
      <Made id="bakso-dash" parts={ROADLINE_PARTS} mat={{ dash: { color: "#fbfbf3", rough: 0.6 } }} blob={false} stands={false} />
      {/* Udin's gerobak: the drum, the ice box, the grinder, the cold pale batter */}
      <group position={U_CART}>
        <Made id="bakso-gerobak-u" parts={GEROBAK_PARTS} mat={gerobakMat("#2f6fd8")} scale={[-1, 1, 1]} />
        <NameBoard text="BAKSO UDIN" bg="#24406e" />
      </group>
      <Made id="bakso-drum" parts={DRUM_PARTS} mat={DRUM_MAT} pos={U_DRUM} stands={false} />
      <Steam p={[U_DRUM[0], CART_TOP + 0.48, U_DRUM[2]]} t={t} n={6} h={0.9} w={0.14} />
      <Made id="bakso-icebox" parts={ICEBOX_PARTS} mat={ICEBOX_MAT} pos={U_ICEBOX} stands={false} />
      <Steam p={[U_ICEBOX[0], CART_TOP + 0.24, U_ICEBOX[2]]} t={t + 3} n={4} h={0.25} w={0.12} color="#eaf8ff" />
      <Made id="bakso-grinder" parts={GRINDER_PARTS} mat={GRINDER_MAT} pos={U_GRIND} scale={GRIND_S} stands={false} />
      <Made id="bakso-basin-u" parts={BASIN_PARTS} mat={basinMat("#f4f6f8", "#e6c3b8", 0.1)} pos={U_BASIN} stands={false} />
      <Steam p={[U_BASIN[0], CART_TOP + 0.1, U_BASIN[2]]} t={t + 1.5} n={4} h={0.22} w={0.1} color="#eaf8ff" />
      <IceThrow t={t} />
      <Strand t={t} />
      {/* Teguh's gerobak: the drum, the meat tray, the roaring grinder, the batter that warms and turns oily */}
      <group position={T_CART}>
        <Made id="bakso-gerobak-t" parts={GEROBAK_PARTS} mat={gerobakMat("#2f9b4a")} />
        <NameBoard text="BAKSO TEGUH" bg="#1f6b34" />
      </group>
      <Made id="bakso-drum" parts={DRUM_PARTS} mat={DRUM_MAT} pos={T_DRUM} stands={false} />
      <Steam p={[T_DRUM[0], CART_TOP + 0.48, T_DRUM[2]]} t={t + 2} n={6} h={0.9} w={0.14} />
      <Made id="bakso-tray" parts={TRAY_PARTS} mat={TRAY_MAT} pos={T_TRAY} stands={false} />
      <Made id="bakso-grinder" parts={GRINDER_PARTS} mat={GRINDER_MAT} pos={[T_GRIND[0] + jitter[0], T_GRIND[1] + Math.abs(jitter[1]), T_GRIND[2] + jitter[2]]} scale={GRIND_S} stands={false} />
      <Made id="bakso-basin-t" parts={BASIN_PARTS} mat={basinMat("#f4f6f8", "#d9a07a", 0.2)} tint={{ batter: mixC("#d9a07a", "#d79a3c", w) }} pos={T_BASIN} stands={false} />
      {w > 0.05 && <Steam p={[T_BASIN[0], CART_TOP + 0.1, T_BASIN[2]]} t={t} n={5} h={0.35 * w} w={0.12} color="#fff1d8" />}
      {w > 0.05 && <Made id="bakso-oilsheen" parts={OIL_PARTS} mat={{ oil: { color: "#f2b623", rough: 0.02, clear: 1, opacity: 0.6 } }} pos={[T_BASIN[0], CART_TOP + 0.096, T_BASIN[2]]} scale={[0.45 * w, 1, 0.45 * w]} stands={false} />}
      <MeatHand t={t} />
      {/* the test */}
      {testShown(t) && <>
        <Made id="bakso-meja" parts={MEJA_PARTS} mat={MEJA_MAT} pos={MEJA} />
        <Made id="bakso-plank" parts={PLANK_PARTS} mat={{ plank: { color: "#d9a35a", ph: "planks", rep: [3, 1] } }} pos={BOARD} />
        <group position={POLE}><Made id="bakso-pole" parts={POLE_PARTS} mat={{ pole: { color: "#ffd447", fin: "paint" }, foot: { color: "#2b2d36", rough: 0.5 } }} /><PoleMarks /></group>
        <Balls t={t} />
      </>}
      {!cut && <>
        <Burst p={[BOARD[0], 0.25, BOARD[2] + 0.1]} t={t} at={BOUNCE} size={1.1} />
        <DustCloud p={[BOARD[0], 0.08, BOARD[2] + 0.1]} t={t} at={CRACK} size={0.25} n={8} spread={0.9} color="#f2b623" shade="#a8805e" />
      </>}
      {/* the next morning: Teguh's empty bucket */}
      {bucketShown(t) && <Made id="bakso-bucket" parts={BUCKET_PARTS} mat={BUCKET_MAT} pos={BUCKET(t)} stands={false} />}
      {/* the canteen bowls by the gate, the factory, its fence, sign and bunting */}
      <Made id="bakso-bowls" parts={BOWLS_PARTS} mat={BOWLS_MAT} pos={BOWLS} />
      <Sign p={[BOWLS[0], 1.35, BOWLS[2] - 0.25]} w={1.3} h={0.42} lines={[["KANTIN", 70]]} bg="#e8453c" fg="#ffffff" />
      <Made id="bakso-fence" parts={FENCE_PARTS} mat={FENCE_MAT} pos={[0, 0, FENCE_Z]} />
      <Sign p={[0, 3.05, FENCE_Z]} w={3.2} h={0.6} lines={[["PABRIK SANDAL MAKMUR", 52]]} bg="#2f6fd8" fg="#ffffff" />
      <group position={[0, 1.62, FENCE_Z + 0.13]}>
        <Made id="bakso-rope" parts={ROPE_PARTS} mat={{ rope: { color: "#3a3a3a", rough: 0.6 } }} stands={false} />
        {FLAG_COLS.map((c, k) => <Sway key={k} t={t} amp={6} period={2.4 + 0.3 * k} phase={k} axis="x"><Made id={`bakso-flags${k}`} parts={BUNTING(k)} mat={{ flags: { color: c, rough: 0.6 } }} stands={false} /></Sway>)}
      </group>
      <House p={[0, 0, -9]} size={[13, 4.6, 6]} wall="#dfe7ef" roof="#b8452f" />
      <House p={[-10.5, 0, -7]} size={[7, 3.3, 5]} wall="#ffe0a8" roof="#d8553a" />
      <House p={[10.5, 0, -7]} size={[7, 3.4, 5]} wall="#d4ecd9" roof="#c94a32" />
      <House p={[-14.5, 0, 1]} size={[6, 3.2, 7]} wall="#f6d0d8" roof="#b8452f" rot={Math.PI / 2} />
      <House p={[14.5, 0, 1]} size={[6, 3.3, 7]} wall="#fbe0b0" roof="#e0613a" rot={-Math.PI / 2} />
      <House p={[-6, 0, 12.5]} size={[8, 3.2, 5]} wall="#cfe8f2" roof="#c94a32" rot={Math.PI} />
      <House p={[5, 0, 12.5]} size={[8, 3.4, 5]} wall="#fff1c4" roof="#d8553a" rot={Math.PI} />
      {/* the parked motorbikes, the chickens */}
      {BIKES.map(([x, z, yaw], i) => <Made key={i} id={`bakso-bike${i}`} parts={BIKE_PARTS} mat={bikeMat(BIKE_COLS[i])} pos={[x, 0, z]} rot={[0, yaw, 0]} />)}
      <Hens t={t} />
      {/* the sunlight on the pavement, the dust in the air */}
      <LightPool p={[-2.2, 0.01, 1.0]} r={1.8} color="#fff1b8" strength={0.16} t={t} stretch={1.6} />
      <LightPool p={[2.2, 0.01, 1.0]} r={1.8} color="#fff1b8" strength={0.14} t={t} stretch={1.6} />
      <Dust box={[[-6, 0.3, -2.8], [6, 2.6, 3.0]]} t={t} n={34} color="#fff6d8" />
    </>
  );
};

// the bucket: a turned plastic bucket with a rolled rim and a wire handle
const BUCKET_PARTS = (): MadeParts => ({
  body: lathe([[0, 0], [0.11, 0], [0.14, 0.26], [0.15, 0.27], [0.14, 0.28], [0.13, 0.27], [0.1, 0.012], [0, 0.012]], 40),
  handle: tube([[-0.145, 0.25, 0], [-0.1, 0.36, 0], [0, 0.39, 0], [0.1, 0.36, 0], [0.145, 0.25, 0]], 0.006, false, 6),
});
const BUCKET_MAT: Record<string, MadeMat> = { body: { color: "#2f9bd8", rough: 0.35, clear: 0.5 }, handle: STEEL };
