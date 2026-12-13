/* Tukang batu yang membakar batu bata berhari-hari tanpa henti: this video's own world. A village in the sun (B134): two brick yards side by side on bare
   soil; at the left Mardi's clamp, a stepped heap of raw bricks plastered with mud, smoking from its top, its two arched fire mouths glowing with flames, the
   short logs at his side and the big wood pile behind, the raw bricks waiting, the clay heap and the wheelbarrow; his red stack rises course by course once the
   fired bricks come out; at the right Somad's raw bricks in rows drying in the sun, then stacked against his bamboo fence; the night of rain, the puddles in the
   morning, the stack slumped into a mud heap; behind the yards a lane and the mosque under construction (plastered walls, a green dome, a bamboo scaffold with
   the building banner, its front wall rising red at the end); the road behind it with pickups of firewood and motorbikes, houses across it, a far row and a
   mountain; paddies all round; Somad's little clamp and its first fire at the end. Kolam Segaran far behind the cameras at z 100: the sunken pool in
   mortarless brick walls, its water and lily pads, hedges, flower beds, waru, its sign, the village of Trowulan behind (B100, B117 b).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing is a pure function of the voice's
   seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Steam, Sway, flickerAt } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, sculpt, type Sdf } from "../../src/ricks3/sdf.ts";
import { DustCloud, Twinkle } from "../../src/ricks3/hyper.tsx";
import { BLADE } from "../../src/ricks3/underfoot.ts";
import { painted, rnd } from "../../src/ricks3/core.ts";
import {
  CLAMP, DUST_AT, FENCE_H, FENCE_X, FENCE_Z, FEED_PILE, KNOCKS, LANE_A, LANE_B, LAYER_H, LIGHT_AT, LOG, MAS_FRONT, MAS_H, MAS_HD, MAS_HW, MASJID, MINI, MOUTHS, MOUTH_Z,
  BARROW, CLAY, MOVERS, PADDIES, POOL_HD, RAWS, POOL_HW, POOL_Z, RAW_IN_HAND, RED, RED_BRICKS, RED_HD, RED_HW, ROAD, ROWS, SEG, SLUMP, STACK, STACK_HD, STACK_HW, TIERS,
  SEGARAN, afterRain, cutawayAt, miniLayers, redLayers, rowsLeft, slump, stackLayers, wallH,
} from "./cast.ts";

type P3 = [number, number, number];
const ring = (r: number, y: number, n = 32): P3[] => Array.from({ length: n + 1 }, (_, i) => { const a = (i / n) * Math.PI * 2; return [r * Math.cos(a), y, r * Math.sin(a)]; });
const STEEL: MadeMat = { color: "#cfd5dd", metal: 0.85, rough: 0.25 };
const WOOD = (c = "#9a6a42", rep: [number, number] = [1, 2]): MadeMat => ({ color: c, ph: "wood", rep });
const RED_C = "#c4492c", RAW_C = "#cfa77c", MUD_C = "#a8805a";

// ---------- a brick: a rounded box (the raw one sandy, the fired one red); a course of bricks: a long rounded box with the brick finish ----------------------
// B153 one brick everywhere: the loose bricks drying in the rows, the one in a hand and every brick of every stack are the SAME brick (22 x 9 x 11 cm, the same
// colour and finish); a stack is laid brick by brick, each course crosswise to the one below, never a smooth slab
const BL = 0.22, BH = LAYER_H - 0.01, BD = 0.11, GAP = 0.012;
const BRICK_PARTS = (): MadeParts => ({ brick: rbox(BL, BH, BD, 0.008) });
const brickMat = (c: string, wet = 0): MadeMat => c === RED_C ? { color: c, rough: 0.7 - 0.4 * wet, nrm: 1.1, clear: wet } : { color: c, rough: 0.95, nrm: 1.3 };
const RAW_MAT: Record<string, MadeMat> = { brick: brickMat(RAW_C) };
const REDB_MAT: Record<string, MadeMat> = { brick: brickMat(RED_C) };
/** a course of bricks filling hw x hd (metres, half sizes): odd courses turned 90 degrees, so the joints cross like a real stack */
const course = (hw: number, hd: number, odd = false) => (): MadeParts => {
  const lx = odd ? BD : BL, lz = odd ? BL : BD, nx = Math.max(1, Math.floor((2 * hw + GAP) / (lx + GAP))), nz = Math.max(1, Math.floor((2 * hd + GAP) / (lz + GAP)));
  const ox = -((nx - 1) * (lx + GAP)) / 2, oz = -((nz - 1) * (lz + GAP)) / 2, out: THREE.BufferGeometry[] = [];
  for (let i = 0; i < nx; i++) for (let k = 0; k < nz; k++) out.push(rbox(lx, BH, lz, 0.008).translate(ox + i * (lx + GAP), BH / 2, oz + k * (lz + GAP)));
  return { course: out };
};
const COURSE_MAT = (c: string, wet = 0): Record<string, MadeMat> => ({ course: brickMat(c, wet) });

// ---------- the clamp: four tiers of raw bricks plastered with mud, a mud cap, two arched mouths in the front, each framed with fired bricks (an arch outline
// with a hole, extruded), a dark throat; the soot over each mouth ----------------------------------------------------------------------------------------------
const archShape = (w: number, h: number) => { const s = new THREE.Shape(), r = w / 2; s.moveTo(-r, 0); s.lineTo(-r, h - r); s.absarc(0, h - r, r, Math.PI, 0, true); s.lineTo(r, 0); s.closePath(); return s; };
const archRing = () => { const s = archShape(0.56, 0.56), hole = archShape(0.36, 0.42); s.holes.push(new THREE.Path(hole.getPoints(32))); return s; };
const CLAMP_PARTS = (): MadeParts => ({
  tiers: TIERS.map(([hw, hd, y0, y1]) => rbox(hw * 2, y1 - y0, hd * 2, 0.06).translate(0, (y0 + y1) / 2, 0)),
  cap: lathe([[0.62, 0], [0.5, 0.1], [0.2, 0.16], [0, 0.17]], 4 /* lowpoly: a square pyramid cap, 4 faces on purpose */).rotateY(Math.PI / 4).scale(1, 1, 0.75).translate(0, 1.8, 0),
  arches: MOUTHS.map((m) => ext(archRing(), 0.06, 0.01).translate(m[0] - CLAMP[0], 0, MOUTH_Z - CLAMP[2] - 0.02)),
  throats: MOUTHS.map((m) => ext(archShape(0.36, 0.42), 0.02).translate(m[0] - CLAMP[0], 0, MOUTH_Z - CLAMP[2] + 0.005)),
  soot: MOUTHS.map((m) => lathe([[0, 0], [0.3, 0], [0.2, 0.004], [0, 0.004]], 32).rotateX(Math.PI / 2).scale(1, 1.6, 1).translate(m[0] - CLAMP[0], 0.72, MOUTH_Z - CLAMP[2] + 0.004)),
});
const CLAMP_MAT: Record<string, MadeMat> = {
  tiers: { color: MUD_C, ph: "plaster", rep: [3, 1], rough: 0.95, nrm: 1.4 }, cap: { color: "#8a6a4a", rough: 1, nrm: 1.4 },
  arches: { color: RED_C, ph: "brick", rep: [1, 1], rough: 0.8 }, throats: { color: "#1d120c", emissive: "#5a1a06", rough: 1 }, soot: { color: "#3a2a20", rough: 1, opacity: 0.55 },
};
// the flames in a mouth: three turned teardrops that flicker and lick out
const FLAME_PARTS = (): MadeParts => ({ flame: lathe([[0, 0], [0.06, 0.03], [0.07, 0.09], [0.04, 0.17], [0, 0.24]], 48) });
const Flames: React.FC<{ p: P3; t: number; k?: number }> = ({ p, t, k = 1 }) => <>
  {[-0.08, 0, 0.08].map((dx, i) => { const f = (flickerAt(t * 1.7 + i * 0.37, p[0] + i) - 0.9) * 10; return (
    <Made key={i} id="bata-flame" parts={FLAME_PARTS} mat={{ flame: { color: i === 1 ? "#ffd04a" : "#ff7a1a", emissive: i === 1 ? "#ffc23a" : "#ff5a12", rough: 1 } }}
      pos={[p[0] + dx, p[1] - 0.16, p[2] + 0.05]} scale={[k * (0.8 + 0.3 * f), k * (0.7 + 0.6 * f), k * 0.6]} stands={false} blob={false} />); })}
</>;

// ---------- logs: a turned cylinder with a bark tone; the short ones he feeds, the big pile (kayu satu truk) of long ones ------------------------------------
const logGeo = (len: number, r: number) => lathe([[0, -len / 2], [r, -len / 2], [r * 1.04, 0], [r, len / 2], [0, len / 2]], 32).rotateZ(Math.PI / 2);
const LOG_PARTS = (): MadeParts => ({ log: logGeo(0.42, 0.045) });
const LOG_MAT: Record<string, MadeMat> = { log: { color: "#8a5a34", ph: "wood", rep: [1, 1], rough: 0.9 } };
const FEED_PARTS = (): MadeParts => ({ logs: [[0, 0.05, 0, 0.1], [0.02, 0.05, 0.1, -0.1], [0.01, 0.13, 0.05, 0.05], [0.03, 0.05, -0.1, 0.2]].map(([x, y, z, yaw]) => logGeo(0.42, 0.045).rotateY(yaw).translate(x, y, z)) });
const PILE_PARTS = (): MadeParts => ({
  logs: Array.from({ length: 34 }, (_, i) => { const row = Math.floor(i / 9), k = i % 9; return logGeo(1.0 + 0.2 * rnd(i), 0.055 + 0.02 * rnd(i + 5)).rotateY(Math.PI / 2 + 0.12 * (rnd(i + 9) - 0.5)).translate(-0.62 + 0.15 * k + 0.07 * (row % 2), 0.06 + 0.1 * row, 0.04 * (rnd(i + 3) - 0.5)); }),
  ends: Array.from({ length: 9 }, (_, k) => lathe([[0, 0], [0.06, 0], [0.06, 0.004], [0, 0.004]], 32).rotateX(Math.PI / 2).translate(-0.62 + 0.15 * k, 0.06, 0.52)),
});
const PILE_MAT: Record<string, MadeMat> = { logs: { color: "#7a4e2e", ph: "wood", rep: [1, 2], rough: 0.9 }, ends: { color: "#d9b07a", rough: 0.8 } };

// ---------- Somad's bamboo fence: posts, two rails, woven slats -------------------------------------------------------------------------------------------
const FENCE_PARTS = (): MadeParts => {
  const L = FENCE_X[1] - FENCE_X[0];
  return {
    posts: Array.from({ length: 6 }, (_, i) => tube([[-L / 2 + (L * i) / 5, 0, 0], [-L / 2 + (L * i) / 5, FENCE_H + 0.08, 0]], 0.04, false, 12)),
    rails: [0.35, 1.05].map((y) => tube([[-L / 2, y, 0.04], [L / 2, y, 0.04]], 0.03, false, 12)),
    slats: Array.from({ length: Math.round(L / 0.09) }, (_, i) => tube([[-L / 2 + 0.05 + i * 0.09, 0.02, 0.02], [-L / 2 + 0.05 + i * 0.09, FENCE_H - 0.04 * (i % 3), 0.02]], 0.022, false, 12)),
  };
};
const FENCE_MAT: Record<string, MadeMat> = { posts: { color: "#c9a85a", rough: 0.5, clear: 0.4 }, rails: { color: "#b8964a", rough: 0.5 }, slats: { color: "#dcc078", rough: 0.6 } };

// ---------- the mosque: a plinth, plastered walls (back, sides), the front corner columns, the roof slab, a drum and a green dome with its finial and a
// crescent; the bamboo scaffold in front with its banner; the lamp on the column -----------------------------------------------------------------------------
const crescent = () => { const s = new THREE.Shape(); s.absarc(0, 0, 0.12, 0, Math.PI * 2, false); const h = new THREE.Path(); h.absarc(0.05, 0.02, 0.1, 0, Math.PI * 2, true); s.holes.push(h); return s; };
const MAS_PARTS = (): MadeParts => ({
  plinth: rbox(MAS_HW * 2 + 0.6, 0.18, MAS_HD * 2 + 0.6, 0.02).translate(0, 0.09, 0),
  walls: [rbox(MAS_HW * 2, MAS_H, 0.22, 0.02).translate(0, MAS_H / 2 + 0.18, -MAS_HD + 0.11), rbox(0.22, MAS_H, MAS_HD * 2, 0.02).translate(-MAS_HW + 0.11, MAS_H / 2 + 0.18, 0), rbox(0.22, MAS_H, MAS_HD * 2, 0.02).translate(MAS_HW - 0.11, MAS_H / 2 + 0.18, 0)],
  columns: [-1, 1].map((s) => rbox(0.34, MAS_H, 0.34, 0.03).translate(s * (MAS_HW - 0.17), MAS_H / 2 + 0.18, MAS_HD - 0.17)),
  slab: rbox(MAS_HW * 2 + 0.5, 0.22, MAS_HD * 2 + 0.5, 0.04).translate(0, MAS_H + 0.29, 0),
  drum: lathe([[0, 0], [1.25, 0], [1.25, 0.45], [0, 0.45]], 48).translate(0, MAS_H + 0.4, 0),
  dome: lathe(Array.from({ length: 17 }, (_, i) => { const a = (i / 16) * Math.PI / 2; return [1.32 * Math.cos(a) * (1 + 0.08 * Math.sin(a * 2)), 1.25 * Math.sin(a)] as [number, number]; }), 48).translate(0, MAS_H + 0.85, 0),
  finial: lathe([[0, 0], [0.08, 0], [0.05, 0.25], [0.1, 0.35], [0.03, 0.5], [0, 0.55]], 32).translate(0, MAS_H + 2.08, 0),
  moon: ext(crescent(), 0.02).translate(0, MAS_H + 2.75, 0),
});
const MAS_MAT: Record<string, MadeMat> = {
  plinth: { color: "#c9c2b4", ph: "tiles", rep: [6, 4] }, walls: { color: "#f2efe2", ph: "plaster", rep: [3, 2] }, columns: { color: "#e6dfc8", ph: "plaster", rep: [1, 2] },
  slab: { color: "#e8e2d0", ph: "concrete", rep: [4, 3] }, drum: { color: "#f2efe2", ph: "plaster", rep: [4, 1] }, dome: { color: "#2f9b6a", rough: 0.35, clear: 0.8 },
  finial: { color: "#e0b83a", metal: 0.9, rough: 0.25 }, moon: { color: "#e0b83a", metal: 0.9, rough: 0.25 },
};
const SCAF_PARTS = (): MadeParts => ({
  poles: [-2.0, -0.7, 0.7, 2.0].map((x) => tube([[x, 0, 0], [x, 2.9, 0]], 0.035, false, 12)),
  bars: [1.0, 2.0, 2.8].map((y) => tube([[-2.1, y, 0.02], [2.1, y, 0.02]], 0.03, false, 12)),
  ties: [-2.0, -0.7, 0.7, 2.0].flatMap((x) => [1.0, 2.0].map((y) => tube(ring(0.05, 0, 12).map(([a, , b]) => [x + a, y + b * 0.3, 0.02 + b] as P3), 0.01, true, 12))),
  plank: rbox(4.2, 0.04, 0.3, 0.01).translate(0, 1.04, 0.1),
});
const SCAF_MAT: Record<string, MadeMat> = { poles: { color: "#c9a85a", rough: 0.5, clear: 0.4 }, bars: { color: "#b8964a", rough: 0.5 }, ties: { color: "#3a2a1c", rough: 0.9 }, plank: WOOD("#a8784a", [3, 1]) };
const Sign: React.FC<{ p: P3; w: number; h: number; lines: [string, number, string][]; bg: string; rot?: number }> = ({ p, w, h, lines, bg, rot = 0 }) => {
  const tex = useMemo(() => painted(Math.round(220 * w), Math.round(220 * h), (c) => {
    const W = Math.round(220 * w), H = Math.round(220 * h);
    c.fillStyle = bg; c.fillRect(0, 0, W, H); c.fillStyle = "#ffffff"; c.fillRect(0, 10, W, 8); c.fillRect(0, H - 18, W, 8);
    c.textAlign = "center"; c.textBaseline = "middle";
    // B153 text fits its board: the font shrinks until the line is 88 % of the board's width (60 px of PEMBANGUNAN MASJID ran off a 3.2 m banner)
    lines.forEach(([s, size, col], i) => { let fs = size; c.font = `900 ${fs}px Arial Black, sans-serif`; while (c.measureText(s).width > W * 0.88 && fs > 8) { fs -= 1; c.font = `900 ${fs}px Arial Black, sans-serif`; } c.fillStyle = col; c.fillText(s, W / 2, (H * (i + 1)) / (lines.length + 1) + 4); });
  }), [w, h, bg]);
  return <group position={p} rotation={[0, rot, 0]}><mesh><planeGeometry args={[w, h]} /><meshStandardMaterial map={tex} roughness={0.7} side={THREE.DoubleSide} /></mesh></group>;
};
const LAMP_PARTS = (): MadeParts => ({ arm: tube([[0, 0, 0], [0, 0.05, 0.22]], 0.012, false, 12), shade: lathe([[0.02, 0], [0.09, -0.05], [0.1, -0.07], [0.02, -0.02]], 48).translate(0, 0.05, 0.22), lampglass: lathe([[0, 0], [0.04, -0.02], [0.03, -0.07], [0, -0.08]], 32).translate(0, 0.03, 0.22) });
const LAMP_MAT: Record<string, MadeMat> = { arm: STEEL, shade: { color: "#2f6b4a", fin: "paint", inner: "#f2f0e8" }, lampglass: { color: "#fff6d8", emissive: "#ffe9a8" } };

// ---------- the road and its traffic: pickups with a load of firewood, motorbikes ---------------------------------------------------------------------------
const wheels = (xs: number[], zs: number[], r: number) => xs.flatMap((x) => zs.map((z) => tube(ring(r, 0, 24).map(([a, , b]) => [a, b, 0] as P3), r * 0.32, true, 12).translate(x, r, z)));
const PICKUP_PARTS = (): MadeParts => ({
  cab: rbox(1.3, 0.95, 1.55, 0.14).translate(1.05, 1.02, 0), hood: rbox(0.75, 0.5, 1.55, 0.1).translate(1.95, 0.8, 0), glass: rbox(0.05, 0.42, 1.3, 0.02).translate(1.72, 1.25, 0),
  tray: rbox(2.0, 0.42, 1.6, 0.04).translate(-0.6, 0.72, 0), wheels: wheels([1.75, -0.95], [-0.72, 0.72], 0.32),
  load: Array.from({ length: 14 }, (_, i) => logGeo(1.8, 0.07).translate(-0.6, 1.0 + 0.12 * Math.floor(i / 7), -0.6 + 0.18 * (i % 7) + 0.06 * Math.floor(i / 7))),
  lights: [-0.55, 0.55].map((z) => lathe([[0, 0], [0.08, 0], [0.08, 0.03], [0, 0.03]], 32).rotateZ(-Math.PI / 2).translate(2.33, 0.85, z)),
});
const PICKUP_MAT: Record<string, MadeMat> = { cab: { color: "#2f6fd8", fin: "paint", clear: 0.9 }, hood: { color: "#2f6fd8", fin: "paint", clear: 0.9 }, glass: { color: "#2a3440", metal: 0.4, rough: 0.1, clear: 1 },
  tray: { color: "#2a5cb8", fin: "paint", clear: 0.6, inner: "#3a3d44" }, wheels: { color: "#22242b", rough: 0.8 }, load: { color: "#7a4e2e", ph: "wood", rep: [2, 1] }, lights: { color: "#fff6d8", emissive: "#fff1b8" } };
const MOTOR_PARTS = (): MadeParts => ({
  body: rbox(0.9, 0.32, 0.3, 0.1).translate(0, 0.55, 0), seat: rbox(0.55, 0.1, 0.28, 0.04).translate(-0.15, 0.76, 0), wheels: wheels([0.55, -0.55], [0], 0.28),
  fork: tube([[0.55, 0.28, 0], [0.45, 0.75, 0], [0.42, 0.95, 0]], 0.022, false, 12), bar: tube([[0.42, 0.97, -0.3], [0.44, 0.95, 0], [0.42, 0.97, 0.3]], 0.016, false, 12),
  rider: rbox(0.3, 0.55, 0.36, 0.12).translate(-0.1, 1.1, 0), helmet: lathe(Array.from({ length: 9 }, (_, i) => { const a = (i / 8) * Math.PI / 2; return [0.15 * Math.cos(a), 0.15 * Math.sin(a)] as [number, number]; }), 32).translate(-0.05, 1.42, 0),
});
const MOTOR_MAT: Record<string, MadeMat> = { body: { color: "#e8453c", fin: "paint", clear: 0.9 }, seat: { color: "#1f1f24", rough: 0.5 }, wheels: { color: "#22242b", rough: 0.8 }, fork: STEEL, bar: { color: "#2b2d36", rough: 0.4 },
  rider: { color: "#f6b820", ph: "fabric", rep: [1, 1] }, helmet: { color: "#f2f0e8", fin: "paint", clear: 0.9 } };
const Traffic: React.FC<{ t: number }> = ({ t }) => <>{MOVERS.map((m) => { const [x, z] = m.at(t), a = m.kind === "pickup", fwd = z === LANE_A;
  return <group key={m.id} position={[x, 0, z]} rotation={[0, fwd ? 0 : Math.PI, 0]}><Made id={`bata-${m.kind}`} parts={a ? PICKUP_PARTS : MOTOR_PARTS} mat={a ? PICKUP_MAT : MOTOR_MAT} /></group>; })}</>;

// ---------- the ground: the two yards' soil, the lane, the mosque yard, the road ----------------------------------------------------------------------------
const GROUND_PARTS = (): MadeParts => ({
  yards: [rbox(6.8, 0.02, 4.4, 0.01).translate(-2.8, 0, -0.9), rbox(5.4, 0.02, 4.0, 0.01).translate(3.1, 0, -0.5)],
  lane: rbox(16, 0.02, 1.3, 0.01).translate(0, 0.004, -3.75),
  masyard: rbox(7.6, 0.02, 1.5, 0.01).translate(0, 0.004, -4.9),
});
const GROUND_MAT: Record<string, MadeMat> = { yards: { color: "#b08458", rough: 1, nrm: 1.3 }, lane: { color: "#cdb08a", rough: 1 }, masyard: { color: "#c9c2b4", ph: "concrete", rep: [4, 1] } };
const ROAD_PARTS = (): MadeParts => ({
  asphalt: rbox(160, 0.02, ROAD[1] - ROAD[0], 0.01).translate(0, 0.002, (ROAD[0] + ROAD[1]) / 2),
  dash: Array.from({ length: 40 }, (_, i) => rbox(1.4, 0.01, 0.1, 0.004).translate(-78 + i * 4, 0.014, (LANE_A + LANE_B) / 2)),
  verges: [rbox(160, 0.03, 0.4, 0.01).translate(0, 0.004, ROAD[1] + 0.2), rbox(160, 0.03, 0.4, 0.01).translate(0, 0.004, ROAD[0] - 0.2)],
});
const ROAD_MAT: Record<string, MadeMat> = { asphalt: { color: "#5d6066", rough: 0.9, ph: "concrete", rep: [80, 2] }, dash: { color: "#fbfbf3", rough: 0.6 }, verges: { color: "#b8b0a0", ph: "concrete", rep: [80, 1] } };
// a puddle after the rain: a flat turned disc with a glossy dark top
const PUDDLE_PARTS = (): MadeParts => ({ water: lathe([[0, 0], [0.5, 0], [0.48, 0.006], [0, 0.008]], 48) });
const PUDDLES: [number, number, number][] = [[-0.3, 0.3, 0.9], [0.6, -1.1, 0.7], [-3.9, 0.6, 1.0], [4.2, 0.9, 0.8], [1.6, -3.7, 1.1]];
// the mud heap Somad's stack becomes: a flattened blob, wet and brown
const MUD_SDF: Sdf = SU(0.12, ell([0, 0.06, 0], [0.75, 0.12, 0.5]), ell([0.2, 0.14, -0.05], [0.35, 0.12, 0.28]), ell([-0.3, 0.1, 0.1], [0.3, 0.09, 0.25]));
const MUD_PARTS = (): MadeParts => ({ heap: sculpt(MUD_SDF, [[-1.1, 0, -0.8], [1.1, 0.32, 0.8]], 48) });
const MUD_MAT: Record<string, MadeMat> = { heap: { color: "#7a5236", rough: 0.25, clear: 0.9 } };
// the paddies round the village (the clay comes from them): water under rows of rice hills (instanced blades), the bunds between
const Instances: React.FC<{ geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[] }> = ({ geo, mats, cols }) => (
  <instancedMesh args={[geo, undefined, mats.length]} receiveShadow
    ref={(im) => { if (!im) return; mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }}>
    <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={0.8} />
  </instancedMesh>
);
const RICE_GREENS = ["#86c63e", "#98d24e", "#74b436", "#a6d85e", "#7cbc3e"].map((c) => new THREE.Color(c));
const useRice = () => useMemo(() => {
  const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
  let j = 11;
  for (const p of PADDIES) for (let x = p.x[0] + 0.15; x < p.x[1]; x += 0.44) for (let z = p.z[0] + 0.15; z < p.z[1]; z += 0.38) {
    if (Math.abs(((x + 30) % 7) - 3.5) < 0.25 || Math.abs(((z + 30) % 6) - 3) < 0.22) continue;   // the bunds
    const hx = x + (rnd(j++) - 0.5) * 0.06, hz = z + (rnd(j++) - 0.5) * 0.06, base = RICE_GREENS[Math.floor(rnd(j++) * RICE_GREENS.length)];
    for (let b = 0; b < 5; b++) {
      q.setFromEuler(e.set((rnd(j++) - 0.5) * 0.7, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.7)); const h = 0.3 + 0.22 * rnd(j++);
      m.compose(v.set(hx + (rnd(j++) - 0.5) * 0.05, -0.04, hz + (rnd(j++) - 0.5) * 0.05), q, sc.set(0.02, h, h)); mats.push(m.clone()); cols.push(base.clone().multiplyScalar(0.88 + 0.24 * rnd(j++)));
    }
  }
  return { mats, cols };
}, []);
const Rice: React.FC = () => { const { mats, cols } = useRice(); return <Instances geo={BLADE} mats={mats} cols={cols} />; };
const PADDY_PARTS = (): MadeParts => ({ water: PADDIES.map((p) => rbox(p.x[1] - p.x[0], 0.02, p.z[1] - p.z[0], 0.01).translate((p.x[0] + p.x[1]) / 2, -0.05, (p.z[0] + p.z[1]) / 2)) });
// the clay heap Mardi digs from (a sculpted mound with a hoe stuck in it), his wheelbarrow (a turned tray, a wheel, two handles, two legs)
const CLAY_SDF: Sdf = SU(0.15, ell([0, 0.2, 0], [0.62, 0.32, 0.48]), ell([0.25, 0.35, 0.1], [0.32, 0.22, 0.28]), ell([-0.3, 0.25, -0.1], [0.3, 0.2, 0.26]));
const CLAY_PARTS = (): MadeParts => ({ heap: sculpt(CLAY_SDF, [[-0.95, 0, -0.75], [0.95, 0.62, 0.75]], 40), handle: tube([[0.1, 0.5, 0], [0.35, 1.25, 0.1]], 0.022, false, 12), blade: rbox(0.2, 0.02, 0.16, 0.01).rotateZ(0.9).translate(0.06, 0.42, 0) });
const CLAY_MAT: Record<string, MadeMat> = { heap: { color: "#9a6a44", rough: 0.6, clear: 0.3 }, handle: WOOD("#a8784a"), blade: STEEL };
const BARROW_PARTS = (): MadeParts => ({
  tray: lathe([[0, 0], [0.3, 0], [0.42, 0.24], [0.41, 0.25], [0, 0.03]], 4 /* lowpoly: a four-sided tray, its corners on purpose */).rotateY(Math.PI / 4).scale(1.3, 1, 0.9).translate(0, 0.32, 0),
  wheel: tube(ring(0.17, 0, 24).map(([a, , b]) => [a, b, 0] as P3), 0.05, true, 12).rotateY(Math.PI / 2).translate(0.62, 0.17, 0),
  handles: [-1, 1].map((s) => tube([[0.62, 0.17, 0], [0.1, 0.38, s * 0.26], [-0.62, 0.55, s * 0.28]], 0.02, false, 12)),
  legs: [-1, 1].map((s) => tube([[-0.2, 0.36, s * 0.24], [-0.24, 0, s * 0.26]], 0.018, false, 12)),
  load: sculpt(SU(0.1, ell([0, 0.5, 0], [0.38, 0.12, 0.26])), [[-0.5, 0.35, -0.35], [0.5, 0.68, 0.35]], 28),
});
const BARROW_MAT: Record<string, MadeMat> = { tray: { color: "#2f9b4a", fin: "paint", clear: 0.6 }, wheel: { color: "#22242b", rough: 0.8 }, handles: STEEL, legs: STEEL, load: { color: "#9a6a44", rough: 0.6 } };
// the mountains on the skyline
const GUNUNG_PARTS = (): MadeParts => ({ cone: lathe([[1, 0], [0.82, 0.12], [0.5, 0.42], [0.2, 0.82], [0.08, 0.95], [0, 0.97]], 48) });

// ---------- Kolam Segaran: the grass round a sunken pool (four big slabs with a hole), the brick walls going down to the water, a brick coping, the pool
// floor, the water and its lily pads; waru (a trunk tube, a sculpted crown); hedges and flower beds; the sign on two posts -------------------------------------
const PW = POOL_HW, PD = POOL_HD, DEPTH = 1.7;
// lily pads on the water: flat turned discs, a few pink buds
const LOTUS_PARTS = (): MadeParts => ({
  pads: Array.from({ length: 14 }, (_, i) => lathe([[0, 0], [0.32 + 0.1 * rnd(i), 0], [0.3 + 0.1 * rnd(i), 0.012], [0, 0.014]], 32).translate(-5.2 + 0.8 * i + 0.4 * rnd(i + 3), 0, -2.4 + 4.6 * rnd(i + 7))),
  buds: Array.from({ length: 5 }, (_, i) => lathe([[0, 0], [0.06, 0.04], [0.05, 0.12], [0, 0.18]], 32).translate(-4.4 + 2.2 * i, 0.01, -1.2 + 2.0 * rnd(i + 21))),
});
const LOTUS_MAT: Record<string, MadeMat> = { pads: { color: "#4f9a3a", rough: 0.4, clear: 0.6 }, buds: { color: "#f28ab0", rough: 0.5 } };
const SEG_PARTS = (): MadeParts => ({
  slabs: [rbox(60, 2, 60, 0.02).translate(-30 - PW, -1, POOL_Z), rbox(60, 2, 60, 0.02).translate(30 + PW, -1, POOL_Z), rbox(PW * 2, 2, 30, 0.02).translate(0, -1, POOL_Z + PD + 15), rbox(PW * 2, 2, 30, 0.02).translate(0, -1, POOL_Z - PD - 15)],
});
const POOLWALL_PARTS = (): MadeParts => ({
  walls: [rbox(PW * 2, DEPTH, 0.3, 0.02).translate(0, -DEPTH / 2, POOL_Z - PD + 0.15), rbox(PW * 2, DEPTH, 0.3, 0.02).translate(0, -DEPTH / 2, POOL_Z + PD - 0.15), rbox(0.3, DEPTH, PD * 2, 0.02).translate(-PW + 0.15, -DEPTH / 2, POOL_Z), rbox(0.3, DEPTH, PD * 2, 0.02).translate(PW - 0.15, -DEPTH / 2, POOL_Z)],
  coping: [rbox(PW * 2 + 0.5, 0.14, 0.4, 0.02).translate(0, 0.05, POOL_Z - PD - 0.05), rbox(PW * 2 + 0.5, 0.14, 0.4, 0.02).translate(0, 0.05, POOL_Z + PD + 0.05), rbox(0.4, 0.14, PD * 2 + 0.5, 0.02).translate(-PW - 0.05, 0.05, POOL_Z), rbox(0.4, 0.14, PD * 2 + 0.5, 0.02).translate(PW + 0.05, 0.05, POOL_Z)],
  ledge: [rbox(PW * 2 - 0.6, 0.12, 0.35, 0.02).translate(0, -0.75, POOL_Z - PD + 0.45)],
});
const POOLWALL_MAT: Record<string, MadeMat> = { walls: { color: "#b5553a", ph: "brick", rep: [10, 3] }, coping: { color: "#a84a32", ph: "brick", rep: [8, 1] }, ledge: { color: "#a84a32", ph: "brick", rep: [8, 1] } };
const WARU_SDF: Sdf = SU(0.25, ell([0, 3.2, 0], [1.5, 1.1, 1.4]), ell([0.8, 2.8, 0.3], [0.9, 0.8, 0.9]), ell([-0.8, 2.9, -0.2], [1.0, 0.8, 0.9]), ell([0.1, 3.9, 0], [0.9, 0.7, 0.9]));
const WARU_PARTS = (): MadeParts => ({ trunk: tube([[0, 0, 0], [0.05, 1.4, 0], [-0.05, 2.6, 0.05]], 0.16, false, 16), crown: sculpt(WARU_SDF, [[-2.0, 1.8, -1.6], [2.0, 4.8, 1.6]], 40) });
const WARU_MAT: Record<string, MadeMat> = { trunk: { color: "#6b4a30", ph: "wood", rep: [1, 2] }, crown: { color: "#4f9a3a", rough: 0.8, sheen: "#a6d86a" } };
const WARUS: [number, number, number][] = [[-9, -12.5, 1], [-3, -13.5, 1.15], [4, -12.8, 0.95], [10, -13.2, 1.1], [-12, -4, 1.05], [12.5, -5, 1], [-10, 2.5, 0.9]];
// the hedges along the back and the sides of the pool: a chain of sculpted bushes; flower beds at their foot
const HEDGE_SDF: Sdf = SU(0.2, ell([-1.2, 0.45, 0], [0.75, 0.5, 0.55]), ell([0, 0.55, 0.05], [0.8, 0.6, 0.6]), ell([1.2, 0.45, -0.05], [0.75, 0.5, 0.55]));
const HEDGE_PARTS = (): MadeParts => ({ bush: sculpt(HEDGE_SDF, [[-2.1, 0, -0.75], [2.1, 1.2, 0.75]], 40), flowers: Array.from({ length: 9 }, (_, i) => lathe([[0, 0], [0.06, 0.02], [0.05, 0.05], [0, 0.06]], 32).translate(-1.8 + 0.45 * i, 0.05, 0.62)) });
const HEDGE_MAT: Record<string, MadeMat> = { bush: { color: "#3f8a34", rough: 0.85, sheen: "#9ad06a" }, flowers: { color: "#e8453c", rough: 0.5 } };
const HEDGES: [number, number, number][] = [[-8, -10.6, 0], [-4, -10.6, 0], [0, -10.6, 0], [4, -10.6, 0], [8, -10.6, 0], [-7.6, -7.6, Math.PI / 2], [-7.6, -3.6, Math.PI / 2], [7.6, -7.6, Math.PI / 2], [7.6, -3.6, Math.PI / 2], [-9.6, 0.6, 0], [9.6, 0.6, 0]];
// the flower beds on the lawns round the pool: a low brick border, a chain of low sculpted shrubs, flowers in two colours
const BED_SDF: Sdf = SU(0.12, ell([-1.4, 0.16, 0], [0.55, 0.2, 0.32]), ell([-0.45, 0.2, 0.03], [0.55, 0.24, 0.34]), ell([0.5, 0.17, -0.02], [0.55, 0.2, 0.32]), ell([1.4, 0.19, 0], [0.55, 0.22, 0.33]));
const BLOOM_PARTS = (): MadeParts => ({
  border: rbox(3.9, 0.12, 0.9, 0.04).translate(0, 0.06, 0), shrubs: sculpt(BED_SDF, [[-2.0, 0, -0.45], [2.0, 0.48, 0.45]], 36),
  red: Array.from({ length: 8 }, (_, i) => lathe([[0, 0], [0.05, 0.02], [0.045, 0.045], [0, 0.05]], 32).translate(-1.7 + 0.48 * i, 0.34 + 0.05 * Math.sin(i), 0.18)),
  yellow: Array.from({ length: 8 }, (_, i) => lathe([[0, 0], [0.05, 0.02], [0.045, 0.045], [0, 0.05]], 32).translate(-1.5 + 0.46 * i, 0.38, -0.12)),
});
const BLOOM_MAT: Record<string, MadeMat> = { border: { color: "#b5553a", ph: "brick", rep: [4, 1] }, shrubs: { color: "#4f9a3a", rough: 0.8, sheen: "#a6d86a" }, red: { color: "#e8453c", rough: 0.5 }, yellow: { color: "#ffd21f", rough: 0.5 } };
const BLOOMS: [number, number, number][] = [
  ...[-7.5, -3.0, 1.5, 6.0].flatMap((x) => (x === 1.5 ? [4.2, 5.9] : [0.3, 2.0, 3.7]).map((z) => [x, z, 0]) as [number, number, number][]),   // the low camera on the edge (C25) stands where x 1.5 would start
  ...[-9.6, 9.6].flatMap((x) => [[x, -7.0, Math.PI / 2], [x, -2.6, Math.PI / 2], [x, 2.6, Math.PI / 2]] as [number, number, number][]),
];

// Segaran's own sky: the kit's sky dome is centred on the village and the camera sees 220 m, so at z 100 a camera looking away from the village sees black;
// a painted gradient dome round the park, drawn only while the story is there (it would cover the village sky otherwise)
const SegaranSky: React.FC = () => {
  const tex = useMemo(() => painted(8, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "#3f9be8"); g.addColorStop(0.42, "#8ccbf5"); g.addColorStop(0.5, "#d4ebfb"); g.addColorStop(1, "#d4ebfb"); c.fillStyle = g; c.fillRect(0, 0, 8, 256); }), []);
  return <mesh><sphereGeometry args={[120, 32, 20]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} /></mesh>;
};
const Segaran: React.FC<{ t: number }> = ({ t }) => (
  <group position={SEG}>
    {t >= SEGARAN[0] - 0.05 && t < SEGARAN[1] + 0.05 && <SegaranSky />}
    <PHGround ph="concrete" color="#4f6a5c" tile={3} size={40} y={-DEPTH} p={[0, POOL_Z]} />
    <Made id="bata-segaran-slabs" parts={SEG_PARTS} mat={{ slabs: { color: "#8fc25e", ph: "grass", rep: [30, 30] } }} blob={false} stands={false} />
    <Made id="bata-segaran-walls" parts={POOLWALL_PARTS} mat={POOLWALL_MAT} blob={false} stands={false} />
    <mesh position={[0, -0.95, POOL_Z]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[PW * 2 - 0.3, PD * 2 - 0.3]} /><meshStandardMaterial color="#3f7f7a" roughness={0.08} metalness={0.2} transparent opacity={0.93} /></mesh>
    <Made id="bata-segaran-lotus" parts={LOTUS_PARTS} mat={LOTUS_MAT} pos={[0, -0.94, POOL_Z]} stands={false} blob={false} />
    <LightPool p={[0, -0.93, POOL_Z]} r={2.6} color="#e8fbff" strength={0.12} t={t} stretch={1.4} />
    {BLOOMS.map(([x, z, r], i) => <Made key={`b${i}`} id="bata-segaran-bloom" parts={BLOOM_PARTS} mat={BLOOM_MAT} pos={[x, 0, z]} rot={[0, r, 0]} />)}
    {HEDGES.map(([x, z, r], i) => <Made key={`h${i}`} id="bata-segaran-hedge" parts={HEDGE_PARTS} mat={HEDGE_MAT} pos={[x, 0, z]} rot={[0, r, 0]} />)}
    {WARUS.map(([x, z, s], i) => <Made key={i} id="bata-segaran-waru" parts={WARU_PARTS} mat={WARU_MAT} pos={[x, 0, z]} scale={s} rot={[0, i * 1.3, 0]} />)}
    <group position={[-3.0, 0, -1.9]}>
      {[-0.6, 0.6].map((x) => <Made key={x} id="bata-segaran-post" parts={() => ({ post: tube([[0, 0, 0], [0, 1.5, 0]], 0.04, false, 12) })} mat={{ post: STEEL }} pos={[x, 0, 0]} />)}
      <Sign p={[0, 1.4, 0.02]} w={1.6} h={0.5} bg="#6b3a22" lines={[["KOLAM SEGARAN", 54, "#ffe6b0"]]} />
    </group>
    {/* the village of Trowulan behind the park: a row of houses, a second row, more waru between them */}
    <House p={[-11, 0, -19]} size={[6.5, 3.4, 5]} wall="#fde2c4" roof="#c94a32" tile={0.45} windows={3} />
    <House p={[-3.5, 0, -20]} size={[6.5, 3.7, 5]} wall="#e4ecf8" roof="#b8452f" tile={0.45} windows={3} />
    <House p={[4, 0, -19]} size={[6.5, 4.0, 5]} wall="#fff1c4" roof="#d8553a" tile={0.45} windows={3} />
    <House p={[11.5, 0, -20]} size={[6.5, 3.4, 5]} wall="#d4ecd9" roof="#c94a32" tile={0.45} windows={3} />
    <House p={[-14, 0, -28]} size={[7, 4.6, 5]} wall="#f6d0d8" roof="#b8452f" tile={0.45} windows={3} door={false} />
    <House p={[-6, 0, -28]} size={[7, 5.1, 5]} wall="#cfe8f2" roof="#d8553a" tile={0.45} windows={3} door={false} />
    <House p={[2, 0, -28]} size={[7, 4.6, 5]} wall="#fde2c4" roof="#c94a32" tile={0.45} windows={3} door={false} />
    <House p={[10, 0, -28]} size={[7, 5.1, 5]} wall="#e4ecf8" roof="#b8452f" tile={0.45} windows={3} door={false} />
    <House p={[17, 0, -28]} size={[7, 4.6, 5]} wall="#fff1c4" roof="#d8553a" tile={0.45} windows={3} door={false} />
    {([[-15, -14.5, 1.1], [-7.5, -15, 0.95], [0, -14.2, 1.15], [7.5, -15, 1.0], [15, -14.6, 1.05]] as [number, number, number][]).map(([x, z, k], i) => <Made key={`w${i}`} id="bata-segaran-waru" parts={WARU_PARTS} mat={WARU_MAT} pos={[x, 0, z]} scale={k} rot={[0, i * 2.1, 0]} />)}
  </group>
);

export const World: React.FC<{ t: number; night?: boolean }> = ({ t, night }) => {
  const cut = t >= cutawayAt[0] && t < cutawayAt[1], s = slump(t), wet = afterRain(t) ? 1 : 0, log = LOG(t);
  const reds = redLayers(t), stack = stackLayers(t), rows = rowsLeft(t), mini = miniLayers(t), wall = wallH(t), raw = RAW_IN_HAND(t);
  const courses = Math.max(1, Math.floor(wall / 0.25)), fire = night ? 3.2 : 1.2;
  return (
    <>
      <PHGround ph="grass" color="#9cc96a" tile={4} />
      <Made id="bata-ground" parts={GROUND_PARTS} mat={GROUND_MAT} blob={false} stands={false} />
      <Made id="bata-road" parts={ROAD_PARTS} mat={ROAD_MAT} blob={false} stands={false} />
      <Made id="bata-paddywater" parts={PADDY_PARTS} mat={{ water: { color: "#7fb7a8", rough: 0.1, clear: 1 } }} blob={false} stands={false} />
      <Rice />
      {RAWS.map((r, i) => Array.from({ length: 7 }, (_, k) => <Made key={`${i}${k}`} id={`bata-waitcourse-${k % 2}`} parts={course(0.4, 0.25, k % 2 === 1)} mat={COURSE_MAT(RAW_C)} pos={[r[0], k * LAYER_H, r[2]]} stands={k === 0} blob={k === 0} />))}
      <Made id="bata-clay" parts={CLAY_PARTS} mat={CLAY_MAT} pos={CLAY} />
      <Made id="bata-barrow" parts={BARROW_PARTS} mat={BARROW_MAT} pos={BARROW} rot={[0, 0.5, 0]} />
      {/* Mardi's clamp, its fire and its smoke */}
      <Made id="bata-clamp" parts={CLAMP_PARTS} mat={CLAMP_MAT} pos={CLAMP} />
      {MOUTHS.map((m, i) => <React.Fragment key={i}>
        <Flames p={[m[0], m[1] + 0.02, m[2]]} t={t} k={1.0} />
        <Glow p={[m[0], m[1] + 0.05, m[2] + 0.12]} r={0.42} color="#ff9a3a" t={t + i} flicker strength={0.75} />
        <pointLight position={[m[0], 0.3, m[2] + 0.35]} color="#ff8a3c" intensity={fire * flickerAt(t + i, m[0])} distance={4} decay={2} />
      </React.Fragment>)}
      <LightPool p={[-2.7, 0.02, MOUTH_Z + 0.7]} r={1.4} color="#ffb060" strength={night ? 0.35 : 0.16} t={t} flicker stretch={0.7} />
      <Steam p={[CLAMP[0], 1.95, CLAMP[2]]} t={t} n={11} h={3.4} w={0.7} color="#9a948c" />
      <Steam p={[CLAMP[0] - 0.6, 1.5, CLAMP[2] + 0.2]} t={t + 1.1} n={5} h={1.8} w={0.4} color="#b0aaa2" />
      <Made id="bata-feedlogs" parts={FEED_PARTS} mat={{ logs: LOG_MAT.log }} pos={FEED_PILE} />
      <Made id="bata-woodpile" parts={PILE_PARTS} mat={PILE_MAT} pos={[-4.9, 0, -0.9]} />
      {log && <Made id="bata-log" parts={LOG_PARTS} mat={LOG_MAT} pos={log.p} rot={[0, log.yaw, 0]} stands={false} blob={false} />}
      {/* Mardi's red stack and the two bricks he knocks */}
      {Array.from({ length: reds }, (_, i) => <Made key={i} id={`bata-redcourse-${i % 2}`} parts={course(RED_HW, RED_HD, i % 2 === 1)} mat={COURSE_MAT(RED_C, wet * 0.8)} pos={[RED[0], i * LAYER_H, RED[2]]} stands={i === 0} blob={i === 0} />)}
      {RED_BRICKS(t).map((p, i) => <Made key={i} id="bata-redbrick" parts={BRICK_PARTS} mat={REDB_MAT} pos={p} rot={[0, 0.2, Math.PI / 2]} stands={false} blob={false} />)}
      {!cut && KNOCKS.map((a, i) => <Twinkle key={i} p={[-1.1, 1.08, -0.46]} t={t} at={a} size={0.45} />)}
      {/* Somad's rows, his stack, the slump, the mud */}
      {Array.from({ length: rows }, (_, i) => { const ix = i % ROWS.nx, iz = Math.floor(i / ROWS.nx);
        return <Made key={i} id="bata-rawbrick" parts={BRICK_PARTS} mat={RAW_MAT} pos={[ROWS.x[0] + ((ROWS.x[1] - ROWS.x[0]) * ix) / (ROWS.nx - 1), BH / 2, ROWS.z[0] + ((ROWS.z[1] - ROWS.z[0]) * iz) / (ROWS.nz - 1)]} rot={[0, 0.06 * (rnd(i) - 0.5), 0]} stands={false} blob={false} />; })}
      {s < 1 && <group position={[STACK[0], 0, STACK[2]]} scale={[1 + 0.45 * s, 1 - 0.88 * s, 1 + 0.35 * s]} rotation={[0, 0, 0.12 * s]}>
        {Array.from({ length: stack }, (_, i) => <Made key={i} id={`bata-rawcourse-${i % 2}`} parts={course(STACK_HW, STACK_HD, i % 2 === 1)} mat={COURSE_MAT(s > 0 ? "#a8784e" : RAW_C)} pos={[0.04 * s * i, i * LAYER_H, 0]} stands={i === 0} blob={i === 0} />)}
      </group>}
      {s > 0 && <Made id="bata-mud" parts={MUD_PARTS} mat={MUD_MAT} pos={[STACK[0], 0, STACK[2] + 0.1]} scale={[0.3 + 0.9 * s, 0.4 + 0.8 * s, 0.3 + 0.9 * s]} stands={false} />}
      {!cut && <DustCloud p={[STACK[0], 0.4, STACK[2] + 0.2]} t={t} at={SLUMP} size={0.3} n={9} spread={1.0} color="#9a6a42" shade="#6b4a30" />}
      {raw && <Made id="bata-rawbrick" parts={BRICK_PARTS} mat={RAW_MAT} pos={raw} rot={[0, -0.2, Math.PI / 2]} stands={false} blob={false} />}
      {!cut && raw && DUST_AT.map((a, i) => <DustCloud key={i} p={raw} t={t} at={a} size={0.06} n={6} spread={0.25} color="#cfa77c" shade="#9a7a52" life={0.8} />)}
      <Made id="bata-fence" parts={FENCE_PARTS} mat={FENCE_MAT} pos={[(FENCE_X[0] + FENCE_X[1]) / 2, 0, FENCE_Z]} />
      {/* Somad's little clamp and its first fire */}
      {Array.from({ length: mini }, (_, i) => <Made key={i} id={`bata-minicourse-${i}`} parts={course(0.5 - 0.035 * i, 0.42 - 0.03 * i, i % 2 === 1)} mat={COURSE_MAT(RAW_C)} pos={[MINI[0], i * LAYER_H, MINI[2]]} stands={i === 0} blob={i === 0} />)}
      {t >= LIGHT_AT && <>
        <Flames p={[MINI[0] - 0.42, 0.16, MINI[2] + 0.3]} t={t} k={Math.min(1, (t - LIGHT_AT) / 0.4) * 0.8} />
        <Glow p={[MINI[0] - 0.42, 0.2, MINI[2] + 0.42]} r={0.35} color="#ff9a3a" t={t} flicker strength={0.7} />
      </>}
      {/* the puddles after the night of rain */}
      {wet > 0 && PUDDLES.map(([x, z, r], i) => <Made key={i} id="bata-puddle" parts={PUDDLE_PARTS} mat={{ water: { color: "#6f8f9a", rough: 0.05, clear: 1, opacity: 0.8 } }} pos={[x, 0.004, z]} scale={[r, 1, r * 0.7]} stands={false} blob={false} />)}
      {/* the mosque: its body, the front wall rising, the scaffold, the banner, the lamp */}
      <Made id="bata-masjid" parts={MAS_PARTS} mat={MAS_MAT} pos={MASJID} />
      {[-1, 1].map((side) => Array.from({ length: courses }, (_, i) => <Made key={`${side}${i}`} id="bata-wallcourse" parts={() => ({ course: rbox(1.62, 0.24, 0.22, 0.01).translate(0, 0.12, 0) })} mat={{ course: { color: RED_C, ph: "brick", rep: [3, 1] } }}
        pos={[side * 1.42, 0.18 + i * 0.25, MAS_FRONT - 0.11]} stands={false} blob={false} />))}
      <Made id="bata-scaffold" parts={SCAF_PARTS} mat={SCAF_MAT} pos={[0, 0.18, MAS_FRONT + 0.28]} />
      <Sway t={t} amp={2} period={2.6} axis="x" p={[0.4, 2.25, MAS_FRONT + 0.33]}>
        <Sign p={[0, -0.3, 0]} w={1.0} h={0.46} bg="#2f6b4a" lines={[["PEMBANGUNAN", 62, "#ffffff"], ["MASJID", 62, "#ffffff"]]} />
      </Sway>
      <Made id="bata-lamp" parts={LAMP_PARTS} mat={LAMP_MAT} pos={[MAS_HW - 0.17, 2.3, MAS_FRONT + 0.17]} stands={false} />
      <Glow p={[MAS_HW - 0.17, 2.3, MAS_FRONT + 0.4]} r={0.3} color="#ffe9a8" t={t} strength={night ? 0.9 : 0.25} />
      {night && <pointLight position={[MAS_HW - 0.17, 2.2, MAS_FRONT + 0.6]} color="#ffd9a0" intensity={4.5} distance={6} decay={2} />}
      {/* the road and its traffic, the village across it, the mountains */}
      <Traffic t={t} />
      <House p={[-18, 0, -16]} size={[7, 3.3, 5]} wall="#fde2c4" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[-10, 0, -16]} size={[6.5, 3.5, 5]} wall="#e4ecf8" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[-2.5, 0, -16.5]} size={[7, 3.4, 5]} wall="#fff1c4" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[5, 0, -16]} size={[6.5, 3.6, 5]} wall="#d4ecd9" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[12.5, 0, -16.5]} size={[7, 3.3, 5]} wall="#f6d0d8" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[20, 0, -16]} size={[6.5, 3.5, 5]} wall="#cfe8f2" roof="#e0613a" tile={0.45} windows={3} />
      <House p={[-13, 0, -23]} size={[8, 5.0, 5]} wall="#d4ecd9" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[-3, 0, -23.5]} size={[7, 4.4, 5]} wall="#f6d0d8" roof="#d8553a" tile={0.45} windows={3} />
      <House p={[7, 0, -23]} size={[8, 5.4, 5]} wall="#fff1c4" roof="#c94a32" tile={0.45} windows={3} />
      <House p={[17, 0, -23.5]} size={[7, 4.6, 5]} wall="#e4ecf8" roof="#b8452f" tile={0.45} windows={3} />
      <House p={[-26, 0, -30]} size={[9, 6.2, 6]} wall="#cfe8f2" roof="#c94a32" tile={0.45} windows={3} door={false} />
      <House p={[-8, 0, -32]} size={[8, 5.0, 6]} wall="#fde2c4" roof="#d8553a" tile={0.45} windows={3} door={false} />
      <House p={[8, 0, -31]} size={[9, 6.8, 6]} wall="#d4ecd9" roof="#b8452f" tile={0.45} windows={3} door={false} />
      <House p={[24, 0, -32]} size={[8, 5.2, 6]} wall="#fff1c4" roof="#c94a32" tile={0.45} windows={3} door={false} />
      <House p={[-11, 0, 16]} size={[8, 3.4, 5]} wall="#e4ecf8" roof="#c94a32" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[0, 0, 17]} size={[8, 3.6, 5]} wall="#fde2c4" roof="#d8553a" rot={Math.PI} tile={0.45} windows={3} />
      <House p={[11, 0, 16]} size={[8, 3.4, 5]} wall="#d4ecd9" roof="#b8452f" rot={Math.PI} tile={0.45} windows={3} />
      <Made id="bata-gunung" parts={GUNUNG_PARTS} mat={{ cone: { color: "#7f9fb8", rough: 1 } }} pos={[25, 0, -120]} scale={[70, 30, 50]} blob={false} />
      <Made id="bata-gunung" parts={GUNUNG_PARTS} mat={{ cone: { color: "#8eaac0", rough: 1 } }} pos={[-50, 0, -130]} scale={[60, 22, 45]} blob={false} />
      {/* the sun on the yards and the dust in the air (not at night) */}
      {!night && <LightPool p={[3.0, 0.02, -0.4]} r={2.2} color="#fff1b8" strength={0.12} t={t} stretch={1.6} />}
      {!night && <Dust box={[[-6, 0.2, -4.5], [6, 2.4, 2.4]]} t={t} n={34} color="#fff6d8" />}
      <Segaran t={t} />
    </>
  );
};
