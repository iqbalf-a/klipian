/* Peternak ayam yang memberi ayamnya makan kerikil: this video's own world. A village in the morning sun (B134): two chicken runs of bare earth side by side,
   split by a bamboo slat fence and closed in front by a low one; at the back of each a raised bamboo coop with a tiled roof and a ramp; in each run a wooden
   trough of whole shelled corn (Rohim's with grey gravel among the kernels) and seven hens; Rohim's gravel sack with its coconut-shell scoop; the scoop's
   handful flying into the trough; the crops of Darmo's hens swelling on the tenth day; the hen lifted over the front fence for the officer. In front the
   lane with free hens pecking at a gravel heap, at its right the sate stall (a tarp roof on bamboo posts, a counter, the grill with its skewers, charcoal
   glow and smoke, its red sign, a bamboo bench), the crates of the sale; behind the coops vegetable plots and a washing line, the road with three-wheelers
   and hand tractors, houses in rows to the hills; paddies all round (B100, B140).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing is a pure function of the voice's
   seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Steam, Sway, flickerAt } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, U, cap, ell, move, paint, sculpt, sph, torus, turn, rbox as srbox, type Sdf } from "../../src/ricks3/sdf.ts";
import { Gubuk, Sawah } from "../../src/ricks3/fields.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import {
  PETAK, COOPS, CRATES, D_HENS, D_TROUGH, KIPAS, FREE, FRONT_H, GRILL, HEAP, HELD, HELD_AT, LANE, LANE_A, LINCAK, MOVERS, PADDIES, R_HENS, R_TROUGH, ROAD, RUN_X, RUN_Z,
  SACK, SALE, SCOOP, SHARED_H, SIGN_SATE, STALL, STILL, TROUGH_L, T, peck, pebblesFlying, swell, type Hen,
} from "./cast.ts";

type P3 = [number, number, number];
const ring = (r: number, y: number, n = 32): P3[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
/** a closed ball turned from a half circle (B162: it starts and ends on the axis) */
const ball = (r: number, seg = 32) => lathe(Array.from({ length: 13 }, (_, i) => { const a = -Math.PI / 2 + (i / 12) * Math.PI; return [Math.max(0, r * Math.cos(a)), r * Math.sin(a)] as [number, number]; }), seg);
const BAMBOO: MadeMat = { color: "#d8c27a", rough: 0.45, clear: 0.3 };
const WOOD = (c = "#a8774a", rep: [number, number] = [1, 2]): MadeMat => ({ color: c, ph: "wood", rep });

// ---------- a hen: a sculpted body (breast, neck, head and a cocked tail melted into one skin), a red comb and wattle, a turned beak, two eyes, legs and toes ----
const HEN_SDF: Sdf = SU(0.03,
  ell([0, 0.2, 0], [0.15, 0.12, 0.1]), ell([0.08, 0.19, 0], [0.1, 0.1, 0.09]), cap([0.1, 0.24, 0], [0.14, 0.33, 0], 0.045, 0.035), sph([0.15, 0.35, 0], 0.045),
  move(turn(ell([0, 0, 0], [0.035, 0.075, 0.06]), [0, 0, 0.75]), [-0.15, 0.27, 0]));
const COMB_SDF: Sdf = SU(0.008, sph([0.125, 0.39, 0], 0.016), sph([0.15, 0.398, 0], 0.019), sph([0.175, 0.388, 0], 0.015), ell([0.178, 0.31, 0], [0.012, 0.022, 0.01]));
const HEN_PARTS = (): MadeParts => ({
  body: sculpt(HEN_SDF, [[-0.25, 0.05, -0.14], [0.23, 0.43, 0.14]], 72),
  comb: sculpt(COMB_SDF, [[0.1, 0.28, -0.03], [0.2, 0.43, 0.03]], 48),
  beak: lathe([[0, 0], [0.016, 0.002], [0, 0.035]], 32).rotateZ(-Math.PI / 2).translate(0.188, 0.35, 0),
  eye: [-1, 1].map((s) => ball(0.009).translate(0.168, 0.36, s * 0.036)),
  leg: [-1, 1].flatMap((s) => [tube([[0, 0.1, s * 0.035], [0.012, 0.05, s * 0.035], [0, 0.006, s * 0.035]], 0.011, false, 12), tube([[-0.03, 0.006, s * 0.035], [0.05, 0.006, s * 0.035]], 0.007, false, 12)]),
});
const HEN_MAT: Record<string, MadeMat> = { body: { color: "#b8642e", rough: 0.85, sheen: "#ffe6c4" }, comb: { color: "#d8342a", rough: 0.5 }, beak: { color: "#f0b030", rough: 0.4 }, eye: { color: "#141414", rough: 0.15 }, leg: { color: "#e8a830", rough: 0.5 } };
// the swollen crop: a ball of stretched pink skin at the breast, grown out of the feathers (hidden inside the body while it is small)
const CROP_PARTS = (): MadeParts => ({ crop: ball(0.055) });
const CROP_MAT: Record<string, MadeMat> = { crop: { color: "#ec9c86", rough: 0.35, clear: 0.5 } };
const HenM: React.FC<{ p: P3; yaw: number; dip: number; c: string; s?: number; crop?: number; scale?: number }> = ({ p, yaw, dip, c, crop = 0, scale = 1 }) => (
  <group position={p} rotation={[0, yaw, 0]} scale={scale}>
    <group rotation={[0, 0, -0.75 * dip]}>
      <Made id="ayam-hen" parts={HEN_PARTS} mat={HEN_MAT} tint={{ body: c }} />
      {crop > 0.02 && <Made id="ayam-crop" parts={CROP_PARTS} mat={CROP_MAT} pos={[0.12, 0.19 + 0.01 * crop, 0]} scale={0.3 + 1.05 * crop} stands={false} blob={false} />}
    </group>
  </group>
);
const henDraw = (h: Hen, t: number, darmo: boolean, i: number) => {
  const wob = darmo && t >= STILL ? 0 : 0.025;
  // the tenth day: Darmo's hens turn away from the corn to the open side of the run, their full crops to the front
  const tw = darmo ? Math.min(1, Math.max(0, (t - STILL - 0.05 * i) / 0.6)) : 0, away = 0, d = Math.atan2(Math.sin(away - h.yaw), Math.cos(away - h.yaw));
  return <HenM key={`${darmo ? "d" : "r"}${i}`} p={[h.x + wob * Math.sin(t * 0.7 + i), 0, h.z + wob * Math.cos(t * 0.6 + i * 2)]} yaw={h.yaw + d * tw * tw * (3 - 2 * tw)} dip={peck(h, t, darmo)} c={h.c} crop={darmo ? swell(t) : 0} />;
};

// ---------- the troughs: a U of planks given its length, end boards, two feet; a heap of kernels (Rohim's with grey gravel among them) ------------------------
const U_SHAPE = (() => { const s = new THREE.Shape(); ([[-0.1, 0], [0.1, 0], [0.1, 0.14], [0.075, 0.14], [0.075, 0.03], [-0.075, 0.03], [-0.075, 0.14], [-0.1, 0.14]] as [number, number][]).forEach(([x, y], i) => (i ? s.lineTo(x, y) : s.moveTo(x, y))); s.closePath(); return s; })();
const KERNEL = (i: number) => lathe([[0, 0], [0.007, 0.002], [0.008, 0.006], [0.005, 0.01], [0, 0.011]], 32).scale(1, 1, 0.7).rotateX(rnd(i) * 3).rotateZ(rnd(i + 5) * 3);
const PEBBLE = (i: number, r = 0.012) => ball(r, 32).scale(1.2, 0.7, 1).rotateY(rnd(i) * 3);
const TROUGH_PARTS = (gravel: boolean) => (): MadeParts => ({
  trough: [ext(U_SHAPE, TROUGH_L, 0.004).rotateY(Math.PI / 2).translate(-TROUGH_L / 2, 0.04, 0), ...[-1, 1].map((s) => rbox(0.02, 0.135, 0.19, 0.006).translate(s * (TROUGH_L / 2 - 0.012), 0.11, 0))],
  feet: [-1, 1].map((s) => rbox(0.08, 0.04, 0.26, 0.01).translate(s * (TROUGH_L / 2 - 0.12), 0.02, 0)),
  corn: Array.from({ length: 220 }, (_, i) => { const x = (rnd(i + 3) - 0.5) * (TROUGH_L - 0.12), z = (rnd(i + 9) - 0.5) * 0.12, mound = 1 - (2 * x / TROUGH_L) ** 2;
    return KERNEL(i).scale(1.35, 1.35, 1.35).translate(x, 0.11 + 0.065 * mound * rnd(i + 13), z); }),
  ...(gravel ? { gravel: Array.from({ length: 22 }, (_, i) => PEBBLE(i + 40, 0.016).translate((rnd(i + 21) - 0.5) * (TROUGH_L - 0.16), 0.15 + 0.04 * rnd(i + 27), (rnd(i + 33) - 0.5) * 0.1)) } : {}),
});
const TROUGH_MAT: Record<string, MadeMat> = { trough: WOOD("#9a6a42"), feet: WOOD("#7a5232"), corn: { color: "#f2b630", rough: 0.4, clear: 0.4 }, gravel: { color: "#8f8a82", rough: 0.9, nrm: 1.2 } };
const FLY_PARTS = (): MadeParts => ({ pebble: PEBBLE(7, 0.014) });

// ---------- the coconut-shell scoop: its grip at the origin, the shell turned from a closed profile, a short handle, the handful of gravel in it --------------
const SCOOP_PARTS = (): MadeParts => ({
  shell: lathe([[0, 0], [0.05, 0.004], [0.078, 0.025], [0.088, 0.055], [0.084, 0.062], [0.074, 0.04], [0.045, 0.016], [0, 0.01]], 48).translate(-0.2, -0.09, 0),
  handle: tube([[-0.118, -0.035, 0], [-0.05, -0.012, 0], [0, 0, 0]], 0.012, false, 12),
  isi: sculpt(U(...Array.from({ length: 9 }, (_, i) => sph([-0.2 + 0.045 * Math.cos(i * 2.3) * (i % 3) / 2, -0.04 + 0.008 * (i % 2), 0.045 * Math.sin(i * 2.3) * (i % 3) / 2], 0.022))), [[-0.29, -0.08, -0.08], [-0.11, 0.0, 0.08]], 40),
});
const SCOOP_MAT: Record<string, MadeMat> = { shell: { color: "#6b4228", rough: 0.6, nrm: 1.3, inner: "#c89a6a" }, handle: WOOD("#8a5a32"), isi: { color: "#8f8a82", rough: 0.9, nrm: 1.2 } };

// ---------- the gravel sack: a sculpted soft sack with a rolled rim and a printed band, the gravel heaped in its open top ------------------------------------
const SACK_BASE: Sdf = SU(0.04, srbox([0, 0.19, 0], [0.17, 0.17, 0.13], 0.06), torus([0, 0.355, 0], 0.15, 0.025));
const SACK_PARTS = (): MadeParts => ({
  sack: sculpt(SACK_BASE, [[-0.23, 0, -0.19], [0.23, 0.4, 0.19]], 64),
  band: sculpt(paint(SACK_BASE, srbox([0, 0.17, 0], [0.3, 0.045, 0.3])), [[-0.23, 0.1, -0.19], [0.23, 0.24, 0.19]], 64),
  isi: sculpt(U(...Array.from({ length: 14 }, (_, i) => sph([0.11 * Math.cos(i * 2.1) * (i % 4) / 3, 0.36 + 0.012 * (i % 3), 0.08 * Math.sin(i * 2.1) * (i % 4) / 3], 0.028))), [[-0.16, 0.31, -0.13], [0.16, 0.42, 0.13]], 48),
});
const SACK_MAT: Record<string, MadeMat> = { sack: { color: "#ece6d4", ph: "fabric", rep: [4, 4] }, band: { color: "#2f6fd8", rough: 0.6 }, isi: { color: "#8f8a82", rough: 0.9, nrm: 1.2 } };

// ---------- a raised bamboo coop: stilts, a plank floor, plank back and sides, a front of slats with a dark doorway, a tiled gable roof, gables, a ramp --------
const GABLE = (() => { const s = new THREE.Shape(); s.moveTo(-0.8, 0); s.lineTo(0.8, 0); s.lineTo(0, 0.5); s.closePath(); return s; })();
const COOP_PARTS = (): MadeParts => ({
  posts: [[-1.4, -0.72], [1.4, -0.72], [1.4, 0.72], [-1.4, 0.72]].map(([x, z]) => tube([[x, 0, z], [x, 0.63, z]], 0.045, false, 16)),
  floor: rbox(3.0, 0.08, 1.6, 0.02).translate(0, 0.66, 0),
  walls: [rbox(3.0, 0.95, 0.04, 0.01).translate(0, 1.175, -0.78), ...[-1, 1].map((s) => rbox(0.04, 0.95, 1.52, 0.01).translate(s * 1.48, 1.175, 0))],
  slats: Array.from({ length: 28 }, (_, i) => i).filter((i) => i < 12 || i > 15).map((i) => rbox(0.045, 0.95, 0.03, 0.008).translate(-1.4 + i * 0.104, 1.175, 0.79)),
  dark: rbox(0.4, 0.8, 0.02, 0.005).translate(0.0, 1.12, 0.7),
  roof: [-1, 1].map((s) => rbox(3.4, 0.05, 1.0, 0.015).rotateX(s * 0.5).translate(0, 1.9, s * 0.44)),
  gables: [-1, 1].map((s) => ext(GABLE, 0.03).rotateY(Math.PI / 2).translate(s * 1.49 - 0.015, 1.65, 0)),
  ramp: [rbox(0.28, 0.03, 0.95, 0.01).rotateX(0.82).translate(0.6, 0.34, 1.1), ...Array.from({ length: 5 }, (_, i) => rbox(0.28, 0.02, 0.025, 0.006).rotateX(0.82).translate(0.6, 0.12 + i * 0.11, 1.33 - i * 0.1))],
});
const COOP_MAT: Record<string, MadeMat> = { posts: BAMBOO, floor: { color: "#b8895a", ph: "planks", rep: [3, 2] }, walls: { color: "#c09a62", ph: "planks", rep: [3, 1] }, slats: BAMBOO,
  dark: { color: "#2a2018", rough: 1 }, roof: { color: "#c0503a", ph: "roof", rep: [4, 2] }, gables: WOOD("#a8774a"), ramp: WOOD("#9a6a42") };

// ---------- the bamboo slat fences: posts every 1.3 m, two rails, slats every 12 cm (built along +x; the shared and side fences are turned) ------------------
const FENCE_PARTS = (len: number, h: number) => (): MadeParts => {
  const n = Math.round(len / 1.3);
  return {
    posts: Array.from({ length: n + 1 }, (_, i) => tube([[-len / 2 + (i * len) / n, 0, 0], [-len / 2 + (i * len) / n, h + 0.06, 0]], 0.03, false, 12)),
    rails: [0.18, h - 0.1].map((y) => tube([[-len / 2, y, 0.035], [len / 2, y, 0.035]], 0.018, false, 12)),
    slats: Array.from({ length: Math.floor(len / 0.12) }, (_, i) => rbox(0.035, h - 0.04, 0.015, 0.005).translate(-len / 2 + 0.06 + i * 0.12, (h - 0.04) / 2 + 0.02, 0.06)),
  };
};
const FENCE_MAT: Record<string, MadeMat> = { posts: WOOD("#8a5a32"), rails: BAMBOO, slats: BAMBOO };
const RUN_D = RUN_Z[1] - RUN_Z[0];
const FRONT_FENCE = FENCE_PARTS(2 * RUN_X, FRONT_H), SIDE_FENCE = FENCE_PARTS(RUN_D, SHARED_H);

// ---------- the sate stall: bamboo posts, a tarp roof, a plank counter with two soy-sauce jars; the grill on legs with charcoal and skewers; the bench ----------
const STALL_PARTS = (): MadeParts => ({
  posts: [[-1.2, -0.75], [1.2, -0.75], [1.2, 0.8], [-1.2, 0.8]].map(([x, z]) => tube([[x, 0, z], [x, 2.15, z]], 0.045, false, 16)),
  tarp: rbox(2.8, 0.04, 2.0, 0.015).rotateX(0.16).translate(0, 2.2, 0.05),
  counter: rbox(2.2, 0.78, 0.5, 0.03).translate(0, 0.39, -0.45),
  jars: [-0.6, -0.35].map((x) => lathe([[0, 0], [0.05, 0], [0.055, 0.05], [0.05, 0.14], [0.025, 0.17], [0.025, 0.2], [0, 0.2]], 48).translate(x, 0.78, -0.45)),
  cap: [-0.6, -0.35].map((x) => lathe([[0, 0], [0.03, 0], [0.03, 0.025], [0, 0.025]], 32).translate(x, 0.98, -0.45)),
  plates: [0.3, 0.65].map((x) => lathe([[0, 0], [0.1, 0.004], [0.13, 0.02], [0.125, 0.024], [0.095, 0.01], [0, 0.008]], 48).translate(x, 0.78, -0.42)),
});
const STALL_MAT: Record<string, MadeMat> = { posts: BAMBOO, tarp: { color: "#2f8a5a", ph: "fabric", rep: [3, 2] }, counter: { color: "#b8895a", ph: "planks", rep: [2, 1] },
  jars: { color: "#3a2416", rough: 0.1, clear: 1, opacity: 0.85 }, cap: { color: "#d8342a", fin: "plastic", clear: 0.6 }, plates: { color: "#f4f2ea", rough: 0.2, clear: 0.8 } };
const GRILL_PARTS = (): MadeParts => ({
  legs: [[-0.45, -0.1], [0.45, -0.1], [0.45, 0.1], [-0.45, 0.1]].map(([x, z]) => tube([[x, 0, z], [x, 0.62, z]], 0.016, false, 12)),
  box: rbox(1.0, 0.14, 0.26, 0.02).translate(0, 0.69, 0),
  coal: rbox(0.9, 0.025, 0.19, 0.008).translate(0, 0.768, 0),
  sticks: Array.from({ length: 9 }, (_, i) => tube([[-0.36 + i * 0.09, 0.795, -0.2], [-0.36 + i * 0.09, 0.795, 0.2]], 0.004, false, 12)),
  meat: Array.from({ length: 36 }, (_, i) => ball(0.017, 32).scale(1, 0.85, 1.2).translate(-0.36 + Math.floor(i / 4) * 0.09, 0.8, -0.075 + (i % 4) * 0.05)),
});
const GRILL_MAT: Record<string, MadeMat> = { legs: { color: "#3a3d44", metal: 0.85, rough: 0.35 }, box: { color: "#3a3d44", metal: 0.85, rough: 0.35 }, coal: { color: "#2a1a12", emissive: "#ff6a1a" },
  sticks: { color: "#e8d2a0", rough: 0.6 }, meat: { color: "#8a3a1e", rough: 0.35, clear: 0.6 } };
const KIPAS_SHAPE = (() => { const s = new THREE.Shape(); s.moveTo(-0.1, 0.02); s.quadraticCurveTo(-0.11, 0.18, 0, 0.19); s.quadraticCurveTo(0.11, 0.18, 0.1, 0.02); s.closePath(); return s; })();
const KIPAS_PARTS = (): MadeParts => ({ leaf: ext(KIPAS_SHAPE, 0.006, 0.002).translate(0, 0, -0.003), handle: tube([[0, -0.08, 0], [0, 0.04, 0]], 0.009, false, 12) });
const KIPAS_MAT: Record<string, MadeMat> = { leaf: { color: "#d8c27a", ph: "fabric", rep: [6, 6] }, handle: WOOD("#8a5a32") };
const BENCH_PARTS = (): MadeParts => ({ seat: rbox(1.3, 0.05, 0.45, 0.012).translate(0, 0.4, 0), legs: [[-0.58, -0.18], [0.58, -0.18], [0.58, 0.18], [-0.58, 0.18]].map(([x, z]) => tube([[x, 0, z], [x, 0.38, z]], 0.03, false, 12)),
  plate: lathe([[0, 0], [0.1, 0.004], [0.13, 0.02], [0.125, 0.024], [0.095, 0.01], [0, 0.008]], 48).translate(0.42, 0.425, 0) });
const BENCH_MAT: Record<string, MadeMat> = { seat: BAMBOO, legs: BAMBOO, plate: { color: "#f4f2ea", rough: 0.2, clear: 0.8 } };
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number, string][]; bg: string; rot?: number }> = ({ p, w, h, lines, bg, rot = 0 }) => {
  const tex = useMemo(() => painted(Math.round(220 * w), Math.round(220 * h), (c) => {
    const W = Math.round(220 * w), H = Math.round(220 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.fillRect(0, 8, W, 6); c.fillRect(0, H - 14, W, 6);
    c.textAlign = "center"; c.textBaseline = "middle";
    // B153 text fits its board: the font shrinks until the line is 88 % of the board's width
    lines.forEach(([s, size, col], i) => { let fs = size; c.font = `900 ${fs}px Arial Black, sans-serif`; while (c.measureText(s).width > W * 0.88 && fs > 8) { fs -= 1; c.font = `900 ${fs}px Arial Black, sans-serif`; } c.fillStyle = col; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1) + 2); });
  }), [w, h, bg]);
  return <group position={p} rotation={[0, rot, 0]}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.7} side={THREE.DoubleSide} /></mesh></group>;
};

// ---------- the gravel heap on the lane, the bamboo crates of the sale, the washing line --------------------------------------------------------------------
const HEAP_SDF: Sdf = SU(0.06, ell([0, 0.04, 0], [0.3, 0.12, 0.24]), ...Array.from({ length: 10 }, (_, i) => sph([0.22 * Math.cos(i * 2.4) * (i % 3) / 2, 0.08 + 0.02 * (i % 2), 0.18 * Math.sin(i * 2.4) * (i % 3) / 2], 0.05)));
const HEAP_PARTS = (): MadeParts => ({ heap: sculpt(HEAP_SDF, [[-0.38, 0, -0.32], [0.38, 0.22, 0.32]], 56), stones: Array.from({ length: 16 }, (_, i) => PEBBLE(i + 70, 0.018).translate(0.45 * Math.cos(i * 1.7) * (0.8 + 0.3 * rnd(i)), 0.006, 0.36 * Math.sin(i * 1.7) * (0.8 + 0.3 * rnd(i + 1)))) });
const HEAP_MAT: Record<string, MadeMat> = { heap: { color: "#9a958c", rough: 0.95, nrm: 1.4 }, stones: { color: "#86817a", rough: 0.9 } };
const CRATE_PARTS = (): MadeParts => ({
  frame: [...[[-0.3, -0.2], [0.3, -0.2], [0.3, 0.2], [-0.3, 0.2]].map(([x, z]) => tube([[x, 0, z], [x, 0.42, z]], 0.016, false, 12)),
    ...[0.01, 0.41].flatMap((y) => [tube([[-0.3, y, -0.2], [0.3, y, -0.2], [0.3, y, 0.2], [-0.3, y, 0.2]], 0.014, true, 12)])],
  slats: [...Array.from({ length: 7 }, (_, i) => [-1, 1].map((s) => tube([[-0.27 + i * 0.09, 0.02, s * 0.2], [-0.27 + i * 0.09, 0.4, s * 0.2]], 0.007, false, 12))).flat(),
    ...Array.from({ length: 5 }, (_, i) => [-1, 1].map((s) => tube([[s * 0.3, 0.02, -0.16 + i * 0.08], [s * 0.3, 0.4, -0.16 + i * 0.08]], 0.007, false, 12))).flat()],
  lid: rbox(0.6, 0.02, 0.4, 0.008).translate(0, 0.42, 0),
});
const CRATE_MAT: Record<string, MadeMat> = { frame: BAMBOO, slats: { color: "#c8b06a", rough: 0.5 }, lid: { color: "#c8b06a", ph: "fabric", rep: [4, 3] } };
const CRATE_SPOTS: P3[] = [-1, 0, 1].flatMap((i) => [0, 1].map((k) => [CRATES[0] + i * 0.42, k * 0.44, CRATES[2] + (k ? 0.02 : 0)] as P3));
const LINE_PARTS = (): MadeParts => ({ poles: [-1.5, 1.5].map((x) => tube([[x, 0, 0], [x, 1.75, 0]], 0.03, false, 12)), line: tube([[-1.5, 1.7, 0], [0, 1.62, 0], [1.5, 1.7, 0]], 0.006, false, 12) });
const CLOTHES: [number, string, number][] = [[-1.05, "#e8453c", 0.55], [-0.45, "#f6d23a", 0.42], [0.15, "#4ab0c8", 0.6], [0.75, "#ffffff", 0.5]];

// ---------- the road and its traffic: three-wheelers with sacks, hand tractors with a trailer (both heading +x in their own frame) ----------------------------
const wheels = (xs: number[], zs: number[], r: number) => xs.flatMap((x) => zs.map((z) => tube(ring(r, 0, 24).map(([a, , b]) => [a, b, 0] as P3), r * 0.32, true, 12).translate(x, r, z)));
const TOSSA_PARTS = (): MadeParts => ({
  cab: rbox(0.6, 0.75, 0.8, 0.12).translate(0.95, 0.72, 0), wheels: [...wheels([1.2], [0], 0.22), ...wheels([-0.25], [-0.52, 0.52], 0.22)],
  bak: rbox(1.4, 0.32, 1.1, 0.03).translate(-0.25, 0.56, 0), rider: rbox(0.3, 0.5, 0.34, 0.1).translate(0.82, 1.3, 0),
  caping: lathe([[0, 0.14], [0.2, 0.02], [0.22, 0], [0, 0.01]], 48).translate(0.82, 1.6, 0),
  load: Array.from({ length: 4 }, (_, i) => rbox(0.5, 0.24, 0.42, 0.1).translate(-0.6 + (i % 2) * 0.6, 0.84, -0.22 + Math.floor(i / 2) * 0.46)),
});
const TOSSA_MAT: Record<string, MadeMat> = { cab: { color: "#d8342a", fin: "paint", clear: 0.9 }, wheels: { color: "#22242b", rough: 0.8 }, bak: { color: "#2f6fd8", fin: "paint", clear: 0.6, inner: "#3a3d44" },
  rider: { color: "#3f8a5a", ph: "fabric", rep: [1, 1] }, caping: { color: "#e6cf8e", ph: "fabric", rep: [4, 4] }, load: { color: "#ece6d4", ph: "fabric", rep: [3, 3] } };
const TRAKTOR_PARTS = (): MadeParts => ({
  engine: rbox(0.55, 0.4, 0.45, 0.06).translate(0.45, 0.72, 0), wheels: [...wheels([0.45], [-0.4, 0.4], 0.32), ...wheels([-1.4], [-0.5, 0.5], 0.2)],
  bars: [-1, 1].map((s) => tube([[0.3, 0.75, s * 0.16], [-0.2, 0.85, s * 0.28], [-0.55, 0.95, s * 0.3]], 0.018, false, 12)),
  trailer: rbox(1.2, 0.3, 1.0, 0.03).translate(-1.3, 0.55, 0), driver: rbox(0.3, 0.45, 0.34, 0.1).translate(-0.8, 1.0, 0),
  caping: lathe([[0, 0.14], [0.2, 0.02], [0.22, 0], [0, 0.01]], 48).translate(-0.8, 1.27, 0),
});
const TRAKTOR_MAT: Record<string, MadeMat> = { engine: { color: "#e8862a", fin: "paint", clear: 0.8 }, wheels: { color: "#22242b", rough: 0.8 }, bars: { color: "#3a3d44", metal: 0.8, rough: 0.4 },
  trailer: { color: "#8a6a42", ph: "wood", rep: [2, 1] }, driver: { color: "#b8452f", ph: "fabric", rep: [1, 1] }, caping: { color: "#d8c27a", ph: "fabric", rep: [4, 4] } };
const Traffic: React.FC<{ t: number }> = ({ t }) => <>{MOVERS.map((m) => { const [x, z] = m.at(t), a = m.kind === "tossa", fwd = z === LANE_A;
  return <group key={m.id} position={[x, 0, z]} rotation={[0, fwd ? 0 : Math.PI, 0]}><Made id={`ayam-${m.kind}`} parts={a ? TOSSA_PARTS : TRAKTOR_PARTS} mat={a ? TOSSA_MAT : TRAKTOR_MAT} /></group>; })}</>;

// ---------- the ground: the runs' earth, the strip under the coops, the lane, the stall's floor, the road (B162: edge to edge or 8 mm apart, all under 2.5 cm) ----
const GROUND_PARTS = (): MadeParts => ({
  runs: [rbox(2 * RUN_X, 0.02, RUN_D, 0.01).translate(0, 0, (RUN_Z[0] + RUN_Z[1]) / 2), rbox(2 * RUN_X, 0.02, 1.8, 0.01).translate(0, 0, RUN_Z[0] - 0.9)],
  lane: rbox(70, 0.02, LANE[1] - LANE[0], 0.01).translate(0, 0.004, (LANE[0] + LANE[1]) / 2),
  stall: rbox(2.8, 0.02, 2.0, 0.01).translate(STALL[0], 0.008, 0.4),
});
const GROUND_MAT: Record<string, MadeMat> = { runs: { color: "#a88a64", rough: 1, nrm: 1.3 }, lane: { color: "#cbb894", rough: 1, nrm: 1.2 }, stall: { color: "#c9c2b4", ph: "concrete", rep: [2, 2] } };
const ROAD_PARTS = (): MadeParts => ({
  asphalt: rbox(160, 0.02, ROAD[1] - ROAD[0], 0.01).translate(0, 0.002, (ROAD[0] + ROAD[1]) / 2),
  dash: Array.from({ length: 40 }, (_, i) => rbox(1.4, 0.01, 0.1, 0.004).translate(-78 + i * 4, 0.014, (ROAD[0] + ROAD[1]) / 2)),
  verges: [rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[1] + 0.25), rbox(160, 0.02, 0.5, 0.01).translate(0, 0.004, ROAD[0] - 0.25)],
});
const ROAD_MAT: Record<string, MadeMat> = { asphalt: { color: "#5d6066", rough: 0.9, ph: "concrete", rep: [80, 2] }, dash: { color: "#fbfbf3", rough: 0.6 }, verges: { color: "#b8b0a0", ph: "concrete", rep: [80, 1] } };
const HILL_PARTS = (): MadeParts => ({ cone: lathe([[1, 0], [0.82, 0.12], [0.5, 0.42], [0.2, 0.82], [0.08, 0.95], [0, 0.97]], 48) });

export const World: React.FC<{ t: number }> = ({ t }) => {
  const scoop = SCOOP(t), sack = SACK(t), loaded = t < T.rohimE + 0.22 && (pebblesFlying(t).length === 0), fan = KIPAS(t), held = HELD_AT(t);
  return (
    <>
      <PHGround ph="grass" color="#9cc96a" tile={4} />
      <Made id="ayam-ground" parts={GROUND_PARTS} mat={GROUND_MAT} blob={false} stands={false} />
      <Made id="ayam-road" parts={ROAD_PARTS} mat={ROAD_MAT} blob={false} stands={false} />
      {PADDIES.map((p, i) => <Sawah key={i} area={p} seed={i + 4} stage="hijau" plot={[6, 5]} clear={i === 0 ? [[-15, 10, 2.2]] : []} />)}
      <Gubuk p={[-15, 0, 10]} rot={-0.4} />
      <Sawah area={PETAK} seed={9} stage="muda" plot={[4, 1]} />
      {/* the runs: fences, coops, troughs, hens */}
      <Made id="ayam-fence-front" parts={FRONT_FENCE} mat={FENCE_MAT} pos={[0, 0, RUN_Z[1]]} blob={false} />
      {[-RUN_X, 0, RUN_X].map((x) => <Made key={x} id="ayam-fence-side" parts={SIDE_FENCE} mat={FENCE_MAT} pos={[x, 0, (RUN_Z[0] + RUN_Z[1]) / 2]} rot={[0, Math.PI / 2, 0]} blob={false} />)}
      {COOPS.map((c, i) => <Made key={i} id="ayam-coop" parts={COOP_PARTS} mat={COOP_MAT} pos={c} tint={i ? { roof: "#a8442e" } : undefined} />)}
      <Made id="ayam-trough-r" parts={TROUGH_PARTS(true)} mat={TROUGH_MAT} pos={R_TROUGH} />
      <Made id="ayam-trough-d" parts={TROUGH_PARTS(false)} mat={TROUGH_MAT} pos={D_TROUGH} />
      {R_HENS.map((h, i) => henDraw(h, t, false, i))}
      {D_HENS.map((h, i) => i === HELD ? null : henDraw(h, t, true, i))}
      <HenM p={held} yaw={0} dip={held[1] > 0.05 ? 0 : peck(D_HENS[HELD], t, true)} c={D_HENS[HELD].c} crop={swell(t)} />
      {/* Rohim's gravel: the sack, the scoop, the handful in flight */}
      <Made id="ayam-sack" parts={SACK_PARTS} mat={SACK_MAT} pos={[sack[0], sack[1] - 0.21, sack[2]]} stands={sack[1] < 0.3} blob={sack[1] < 0.3} />
      <group position={scoop.p} rotation={[0, 0, scoop.tilt]}><Made id="ayam-scoop" parts={SCOOP_PARTS} mat={SCOOP_MAT} only={loaded ? undefined : ["shell", "handle"]} stands={false} blob={false} /></group>
      {pebblesFlying(t).map((p, i) => <Made key={i} id="ayam-fly" parts={FLY_PARTS} mat={{ pebble: TROUGH_MAT.gravel }} pos={p} stands={false} blob={false} />)}
      {/* the lane: the gravel heap and the free hens, the crates of the sale */}
      <Made id="ayam-heap" parts={HEAP_PARTS} mat={HEAP_MAT} pos={HEAP} />
      {FREE.map((h, i) => <HenM key={i} p={[h.x + 0.2 * Math.sin(t * 0.35 + i * 1.7), 0, h.z + 0.12 * Math.cos(t * 0.3 + i)]} yaw={h.yaw + 0.4 * Math.sin(t * 0.35 + i * 1.7)} dip={peck(h, t + i * 0.3, false)} c={h.c} />)}
      {t >= SALE - 0.1 && CRATE_SPOTS.map((p, i) => <React.Fragment key={i}>
        <Made id="ayam-crate" parts={CRATE_PARTS} mat={CRATE_MAT} pos={p} stands={p[1] < 0.1} blob={p[1] < 0.1} />
        <HenM p={[p[0] - 0.02, p[1] + 0.025, p[2]]} yaw={i % 2 ? 0.3 : Math.PI - 0.3} dip={0.15 * Math.max(0, Math.sin(t * 2 + i))} c={R_HENS[i % R_HENS.length].c} scale={0.9} />
      </React.Fragment>)}
      {/* the sate stall: grill, charcoal glow and smoke, the boss's fan, the sign, the bench */}
      <Made id="ayam-stall" parts={STALL_PARTS} mat={STALL_MAT} pos={STALL} />
      <Made id="ayam-grill" parts={GRILL_PARTS} mat={GRILL_MAT} pos={GRILL} />
      <Glow p={[GRILL[0], 0.8, GRILL[2] + 0.05]} r={0.5} color="#ff8a3a" t={t} flicker strength={0.5} />
      <pointLight position={[GRILL[0], 1.0, GRILL[2] + 0.3]} color="#ff9a4a" intensity={1.2 * flickerAt(t, 7)} distance={3} decay={2} />
      <Steam p={[GRILL[0], 0.85, GRILL[2]]} t={t} n={10} h={2.2} w={0.5} color="#d8d4cc" />
      <group position={fan.p} rotation={[fan.a, 0.3, 0]}><Made id="ayam-kipas" parts={KIPAS_PARTS} mat={KIPAS_MAT} stands={false} blob={false} /></group>
      <Sway t={t} amp={1.5} period={2.8} axis="x" p={SIGN_SATE.p}>
        <Sign p={[0, 0, 0]} w={SIGN_SATE.w} h={SIGN_SATE.h} bg="#c4302b" lines={[["SATE AYAM", 60, "#ffffff"]]} />
      </Sway>
      <Made id="ayam-bench" parts={BENCH_PARTS} mat={BENCH_MAT} pos={[LINCAK[0], 0, LINCAK[2] - 0.05]} />
      {/* the washing line behind Rohim's coop, its clothes in the breeze */}
      <Made id="ayam-line" parts={LINE_PARTS} mat={{ poles: BAMBOO, line: { color: "#f2f0e8", rough: 0.6 } }} pos={[-2.8, 0, -4.45]} />
      {CLOTHES.map(([x, c, w], i) => <Sway key={i} t={t} amp={6} period={2.2 + 0.3 * i} phase={i} axis="x" p={[-2.8 + x, 1.64, -4.45]}>
        <mesh position={[0, -0.28, 0]}><planeGeometry args={[w, 0.56]} /><meshStandardMaterial color={c} roughness={0.8} side={THREE.DoubleSide} /></mesh>
      </Sway>)}
      {/* the road and its traffic, the village behind it, the hills */}
      <Traffic t={t} />
      <House p={[-17, 0, -12]} size={[7, 3.4, 5]} wall="#f6e2c0" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[-9, 0, -12.5]} size={[6.5, 3.6, 5]} wall="#dfeaf4" roof="#d8553a" tile={0.45} windows={3} porch seed={3} />
      <House p={[-1.5, 0, -12]} size={[7, 3.3, 5]} wall="#fbeed0" roof="#b8452f" tile={0.45} windows={3} roofStyle="pelana" seed={5} />
      <House p={[6, 0, -12.5]} size={[6.5, 3.7, 5]} wall="#d9ecd4" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[13.5, 0, -12]} size={[7, 3.4, 5]} wall="#f4d6dc" roof="#d8553a" tile={0.45} windows={3} porch seed={7} />
      <House p={[21, 0, -12.5]} size={[6.5, 3.5, 5]} wall="#d2e6f0" roof="#e0613a" tile={0.45} windows={3} />
      <House p={[-14, 0, -19]} size={[8, 5.0, 5]} wall="#d9ecd4" roof="#b8452f" tile={0.45} windows={3} storeys={2} seed={8} />
      <House p={[-4, 0, -19.5]} size={[7, 4.4, 5]} wall="#f4d6dc" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[6, 0, -19]} size={[8, 5.4, 5]} wall="#fbeed0" roof="#c94a32" tile={0.45} windows={3} roofStyle="pelana" seed={4} />
      <House p={[16, 0, -19.5]} size={[7, 4.6, 5]} wall="#dfeaf4" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[-24, 0, -27]} size={[9, 6.2, 6]} wall="#d2e6f0" roof="#c94a32" tile={0.45} windows={3} door={false} storeys={2} seed={9} />
      <House p={[-7, 0, -28]} size={[8, 5.0, 6]} wall="#f6e2c0" roof="#d8553a" tile={0.45} windows={3} door={false} />
      <House p={[9, 0, -27]} size={[9, 6.8, 6]} wall="#d9ecd4" roof="#b8452f" tile={0.45} windows={3} door={false} storeys={2} seed={6} />
      <House p={[25, 0, -28]} size={[8, 5.2, 6]} wall="#fbeed0" roof="#c94a32" tile={0.45} windows={3} door={false} />
      <House p={[-10, 0, 25]} size={[8, 3.4, 5]} wall="#dfeaf4" roof="#c94a32" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[1, 0, 26]} size={[8, 3.6, 5]} wall="#f6e2c0" roof="#d8553a" rot={Math.PI} tile={0.45} windows={3} roofStyle="pelana" seed={2} />
      <House p={[12, 0, 25]} size={[8, 3.4, 5]} wall="#d9ecd4" roof="#b8452f" rot={Math.PI} tile={0.45} windows={3} />
      <Made id="ayam-hill" parts={HILL_PARTS} mat={{ cone: { color: "#7f9fb8", rough: 1 } }} pos={[-30, 0, -115]} scale={[70, 28, 50]} blob={false} />
      <Made id="ayam-hill" parts={HILL_PARTS} mat={{ cone: { color: "#8eaac0", rough: 1 } }} pos={[40, 0, -125]} scale={[60, 22, 45]} blob={false} />
      {/* the morning sun on the runs and the dust in the air */}
      <LightPool p={[-1.2, 0.02, 0.4]} r={2.4} color="#fff1b8" strength={0.12} t={t} stretch={1.6} />
      <Dust box={[[-6, 0.2, -3.5], [6, 2.4, 3.2]]} t={t} n={34} color="#fff6d8" />
    </>
  );
};
