/* Tukang cor yang menyiram lantai barunya: this video's own world. A village lane of paving bricks on a sunny morning: on the left Bang Sapto's new garage slab,
   dark and glistening under the water of his hose (a green hose from the garden tap on his front wall, a spray gun, the water arcing onto the slab and splashing),
   the calendar on his wall, his brick stack and the PROYEK GUDANG board with the crowbar leaning on its post; on the right Bang Rusdi's new slab, grey and damp on
   day one (his bull float on it), pale and dry from day two, hairline cracks running across it on day three, a chunk knocked out of its edge on day eight; his sand
   pile and his washing line. Houses face each other all down the lane, walls between them, a power pole with its wires, planters (B100).
   Every prop is MADE in code (B112, made.tsx) or SCULPTED (B113, sdf.ts); nothing is loaded (B105). Every moving thing (the hose, the gun, the water, the float,
   the crowbar, the broom, the cracks, the chips) is a pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useEffect, useMemo } from "react";
import * as THREE from "three";
import { Dust, Glow, LightPool, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Made, ext, lathe, rbox, tube, type MadeMat, type MadeParts } from "../../src/ricks3/made.tsx";
import { SU, ell, paint, sculpt, sph, type Sdf } from "../../src/ricks3/sdf.ts";
import { Burst, DustCloud, Shockwave, Twinkle } from "../../src/ricks3/hyper.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import {
  AIM, BAR, BAR_LEN, BRICKS, BROOM, CAL, FLOAT, FLOAT_LEN, LINE, NOZ, POLE, SAND, SIGN, SLAB_R, SLAB_S, SLAB_Y, STRIKE_R, STRIKE_S, T, TAP,
  dayAt, floatShown, sprayOn,
} from "./cast.ts";

type P3 = [number, number, number];
const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const UP = new THREE.Vector3(0, 1, 0);
const quatTo = (from: THREE.Vector3, d: Pt) => new THREE.Quaternion().setFromUnitVectors(from, new THREE.Vector3(...d).normalize());

// ---------- the two new slabs ------------------------------------------------------------------------------------------------------------------------------
const SW = SLAB_S.x[1] - SLAB_S.x[0], SD = SLAB_S.z[1] - SLAB_S.z[0];
// a slab: one rounded plate 5 cm thick (its top at SLAB_Y), and the timber form boards still nailed round its three yard sides
const SLAB_PARTS = (side: 1 | -1) => (): MadeParts => ({
  slab: rbox(SW, 0.05, SD, 0.012),
  boards: [rbox(0.03, 0.07, SD + 0.06, 0.006).translate(-side * (SW / 2 + 0.015), 0.01, 0), rbox(SW, 0.07, 0.03, 0.006).translate(0, 0.01, SD / 2 + 0.015), rbox(SW, 0.07, 0.03, 0.006).translate(0, 0.01, -SD / 2 - 0.015)],
  stakes: [-1, 1].flatMap((sz) => [-0.9, 0, 0.9].map((x) => rbox(0.04, 0.16, 0.04, 0.006).translate(x, 0.02, sz * (SD / 2 + 0.05)))),
});
const BOARD: MadeMat = { color: "#e2b57a", ph: "planks", rep: [3, 1] };
const WET_MAT: Record<string, MadeMat> = { slab: { color: "#59606a", ph: "plaster", rep: [1.5, 1.5], clear: 1, rough: 0.12, env: 2.2 }, boards: { ...BOARD, color: "#b98a58" }, stakes: BOARD };
const FRESH_MAT: Record<string, MadeMat> = { slab: { color: "#8d9198", ph: "plaster", rep: [1.5, 1.5], clear: 0.35, rough: 0.4 }, boards: BOARD, stakes: BOARD };
const DRY_MAT: Record<string, MadeMat> = { slab: { color: "#e4e1da", ph: "plaster", rep: [1.5, 1.5], rough: 1.0 }, boards: { ...BOARD, color: "#efcf9a" }, stakes: BOARD };
// puddles on Sapto's slab: flat soft blobs of standing water, glassy
const blob = (cx: number, cz: number, rx: number, rz: number, seed: number) => {
  const s = new THREE.Shape(); for (let i = 0; i <= 40; i++) { const a = (i / 40) * Math.PI * 2, k = 1 + 0.18 * Math.sin(a * 3 + seed) + 0.1 * Math.sin(a * 5 + seed * 2); (i ? s.lineTo : s.moveTo).call(s, cx + rx * k * Math.cos(a), cz + rz * k * Math.sin(a)); }
  return ext(s, 0.003).rotateX(Math.PI / 2);
};
const PUDDLE_PARTS = (): MadeParts => ({ water: [blob(-0.6, -0.5, 0.45, 0.3, 1), blob(0.5, 0.7, 0.35, 0.25, 2), blob(0.9, -0.9, 0.25, 0.18, 3), blob(-0.9, 1.1, 0.3, 0.2, 4)] });

/** the hairline cracks on Rusdi's slab: random walks of 10 cm steps from five starts, each grown over 1.6 s from "garis-garis" (more from the chip on "gompal") */
type Crack = { pts: P3[]; at: number; grow: number };
const walk = (x: number, z: number, a: number, n: number, seed: number): P3[] => { const out: P3[] = [[x, SLAB_Y + 0.002, z]]; for (let i = 0; i < n; i++) { a += (rnd(seed * 31 + i) - 0.5) * 0.9; x += 0.1 * Math.cos(a); z += 0.1 * Math.sin(a); out.push([x, SLAB_Y + 0.002, z]); } return out; };
const CRACKS: Crack[] = [
  { pts: walk(2.5, -1.3, 1.2, 16, 1), at: T.garis, grow: 1.6 }, { pts: walk(3.9, -0.9, 2.3, 14, 2), at: T.garis + 0.3, grow: 1.5 }, { pts: walk(2.9, 0.4, -0.3, 12, 3), at: T.garis + 0.6, grow: 1.4 },
  { pts: walk(3.5, 1.4, -2.0, 13, 4), at: T.garis + 0.9, grow: 1.5 }, { pts: walk(3.0, -0.15, 0.6, 9, 5), at: T.garis + 0.55, grow: 1.2 },
  ...[0, 1, 2, 3, 4].map((i) => ({ pts: walk(STRIKE_R[0] + 0.1, STRIKE_R[2], -1.2 + 0.6 * i, 5, 9 + i), at: T.gompal + 0.02, grow: 0.25 })),
];
const CrackLines: React.FC<{ t: number }> = ({ t }) => {
  const geos = useMemo(() => CRACKS.map((c) => c.pts.slice(1).map((_, k) => tube(c.pts.slice(0, k + 2), 0.006, false, 5))), []);
  useEffect(() => () => geos.flat().forEach((g) => g.dispose()), [geos]);
  return <>{CRACKS.map((c, i) => { const k = Math.floor(clamp((t - c.at) / c.grow) * (c.pts.length - 1)); return k < 1 ? null : <mesh key={i} geometry={geos[i][k - 1]}><meshStandardMaterial color="#34312e" roughness={0.9} /></mesh>; })}</>;
};

// ---------- the chip knocked out of Rusdi's slab (gompal) ----------------------------------------------------------------------------------------------------
const ragged = (r: number, seed: number) => { const s = new THREE.Shape(); for (let i = 0; i <= 18; i++) { const a = (i / 18) * Math.PI * 2, k = r * (0.7 + 0.45 * rnd(seed + i)); (i ? s.lineTo : s.moveTo).call(s, k * Math.cos(a), k * Math.sin(a) * 0.8); } return s; };
const HOLE_PARTS = (): MadeParts => ({ rim: ext(ragged(0.2, 3), 0.006).rotateX(Math.PI / 2), pit: ext(ragged(0.13, 7), 0.008).rotateX(Math.PI / 2).translate(0, 0.002, 0) });
const HOLE_MAT: Record<string, MadeMat> = { rim: { color: "#a9a499", ph: "concrete", rep: [6, 6], rough: 1 }, pit: { color: "#6b665e", ph: "concrete", rep: [8, 8], rough: 1 } };
// one chunk of broken concrete: a lumpy stone, sculpted
const CHUNK_SDF: Sdf = SU(0.02, ell([0, 0.03, 0], [0.05, 0.03, 0.04]), sph([0.025, 0.04, 0.015], 0.025), sph([-0.02, 0.035, -0.02], 0.022));
const CHUNK_PARTS = (): MadeParts => ({ stone: sculpt(CHUNK_SDF, [[-0.08, -0.01, -0.07], [0.08, 0.08, 0.07]], 28) });
const CHUNKS = Array.from({ length: 14 }, (_, i) => ({ vx: -0.6 - 1.4 * rnd(i + 1), vy: 1.6 + 1.6 * rnd(i + 2), vz: (rnd(i + 3) - 0.5) * 2.2, s: 0.5 + 0.9 * rnd(i + 4), spin: 6 + 8 * rnd(i + 5) }));
const Chips: React.FC<{ t: number }> = ({ t }) => {
  const u0 = t - T.gompal; if (u0 < 0) return null;
  return <>{CHUNKS.map((c, i) => {
    const land = (c.vy + Math.sqrt(c.vy * c.vy + 2 * 9.8 * 0.02)) / 9.8, u = Math.min(u0, land), y = Math.max(0.0, SLAB_Y + c.vy * u - 4.9 * u * u);
    return <Made key={i} id="cor-chunk" parts={CHUNK_PARTS} mat={{ stone: { color: i % 3 ? "#e3dfd5" : "#c9c4b9", ph: "concrete", rep: [8, 8] } }} stands={false} pos={[STRIKE_R[0] + c.vx * u, y, STRIKE_R[2] + c.vz * u]} rot={[u * c.spin, u * c.spin * 0.7, 0]} scale={c.s} />;
  })}</>;
};

// ---------- the hose, the spray gun and the water -----------------------------------------------------------------------------------------------------------
// the spray gun, pointing along +x from the grip: a turned barrel with a knurled collar, a pistol grip, a trigger lever and a brass nozzle
const GUN_PARTS = (): MadeParts => ({
  barrel: lathe([[0, -0.02], [0.018, -0.02], [0.02, 0.0], [0.016, 0.12], [0, 0.12]], 24).rotateZ(-Math.PI / 2),
  collar: lathe([[0.019, -0.045], [0.023, -0.04], [0.023, -0.015], [0.019, -0.01]], 24).rotateZ(-Math.PI / 2),
  grip: rbox(0.03, 0.11, 0.032, 0.012).rotateZ(0.25).translate(-0.01, -0.06, 0),
  trigger: rbox(0.012, 0.07, 0.02, 0.005).rotateZ(0.4).translate(0.035, -0.045, 0),
  tip: lathe([[0, 0.12], [0.012, 0.12], [0.009, 0.16], [0, 0.16]], 20).rotateZ(-Math.PI / 2),
});
const GUN_MAT: Record<string, MadeMat> = {
  barrel: { color: "#ffcf33", fin: "plastic", clear: 0.7 }, collar: { color: "#2f2f37", fin: "rubber" }, grip: { color: "#2f9b4a", fin: "rubber" },
  trigger: { color: "#ffcf33", fin: "plastic", clear: 0.6 }, tip: { color: "#d4a94a", metal: 0.9, fin: "brushed", env: 2.6 },
};
const Hose: React.FC<{ to: Pt }> = ({ to }) => {
  const key = to.map((v) => v.toFixed(3)).join(",");
  const geo = useMemo(() => {
    const pts: P3[] = [TAP, [TAP[0] + 0.05, 0.05, TAP[2] + 0.18], [-3.9, 0.03, -1.25], [-1.95, 0.03, -0.35], [to[0] - 0.4, 0.03, to[2] - 0.12], [to[0] - 0.12, to[1] - 0.42, to[2] - 0.02], [to[0] - 0.02, to[1] - 0.06, to[2]]];
    return tube(pts, 0.017, false, 10);
  }, [key]);
  useEffect(() => () => geo.dispose(), [geo]);
  return <mesh geometry={geo} castShadow><meshStandardMaterial color="#35b35a" roughness={0.45} /></mesh>;
};
const arc = (a: Pt, b: Pt, s: number, h: number): Pt => [a[0] + (b[0] - a[0]) * s, a[1] + (b[1] - a[1]) * s + 4 * h * s * (1 - s), a[2] + (b[2] - a[2]) * s];
const DROPS = Array.from({ length: 34 }, (_, i) => ({ o: rnd(i + 1), sp: 1.4 + 0.6 * rnd(i + 2), jx: rnd(i + 3) - 0.5, jz: rnd(i + 4) - 0.5, r: 0.008 + 0.01 * rnd(i + 5) }));
/** the water from the gun's tip to where it lands: a clear stream, drops along it, a splash of mist and rings */
const Water: React.FC<{ t: number; from: Pt; to: Pt }> = ({ t, from, to }) => {
  const h = 0.12 + 0.12 * Math.hypot(to[0] - from[0], to[2] - from[2]);
  const key = [...from, ...to].map((v) => v.toFixed(3)).join(",");
  const geo = useMemo(() => tube(Array.from({ length: 14 }, (_, i) => arc(from, to, i / 13, h)), 0.011, false, 8), [key]);
  useEffect(() => () => geo.dispose(), [geo]);
  return (
    <group>
      <mesh geometry={geo}><meshStandardMaterial color="#d6f0ff" transparent opacity={0.55} roughness={0.05} emissive="#8fd0ff" emissiveIntensity={0.25} depthWrite={false} /></mesh>
      {DROPS.map((d, i) => { const s = (d.o + t * d.sp) % 1, p = arc(from, to, s, h), w = 0.12 * s; return <mesh key={i} position={[p[0] + d.jx * w, p[1] + 0.03 * d.jz * s, p[2] + d.jz * w]} scale={d.r}><icosahedronGeometry args={[1, 1]} /><meshStandardMaterial color="#eaf7ff" transparent opacity={0.8} roughness={0.05} /></mesh>; })}
      {[0, 1, 2].map((i) => { const u = (t * 1.8 + i / 3) % 1; return <mesh key={`r${i}`} position={[to[0], SLAB_Y + 0.004, to[2]]} rotation={[-Math.PI / 2, 0, 0]}><ringGeometry args={[0.05 + 0.32 * u, 0.065 + 0.32 * u, 32]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.5 * (1 - u)} depthWrite={false} /></mesh>; })}
      <LightPool p={[to[0], SLAB_Y + 0.006, to[2]]} r={0.2} color="#ffffff" strength={0.14} t={t} />
    </group>
  );
};

// ---------- the bull float, the crowbar and the broom --------------------------------------------------------------------------------------------------------
const PLATE_PARTS = (): MadeParts => ({ plate: rbox(0.24, 0.02, 0.9, 0.008), bracket: [tube([[0, 0.01, -0.12], [-0.05, 0.06, 0], [0, 0.01, 0.12]], 0.008), rbox(0.05, 0.03, 0.05, 0.008).translate(-0.05, 0.06, 0)] });
const PLATE_MAT: Record<string, MadeMat> = { plate: { color: "#c9ced6", metal: 0.85, fin: "brushed", rep: [6, 6], env: 2.6 }, bracket: { color: "#7d838c", metal: 0.85, fin: "brushed" } };
const HANDLE_PARTS = (): MadeParts => ({ pole: tube([[0, 0, 0], [-FLOAT_LEN, 0, 0]], 0.015, false, 10), cap: lathe([[0, 0], [0.019, 0], [0.019, 0.05], [0, 0.06]], 16).rotateZ(Math.PI / 2).translate(-FLOAT_LEN + 0.02, 0, 0) });
const HANDLE_MAT: Record<string, MadeMat> = { pole: { color: "#d9dde3", metal: 0.8, fin: "brushed", env: 2.4 }, cap: { color: "#e8453c", fin: "rubber" } };
// the crowbar: a hexagonal steel bar (a six-sided turn), a flattened chisel at the foot, a point at the top; drawn up +y from the chisel's edge
const BAR_PARTS = (): MadeParts => ({
  shaft: lathe([[0, 0.085], [0.0165, 0.09], [0.0165, BAR_LEN - 0.08], [0.011, BAR_LEN - 0.02], [0, BAR_LEN]], 6),
  chisel: lathe([[0, 0], [0.007, 0], [0.017, 0.095], [0, 0.095]], 6).scale(1.7, 1, 0.5),
});
const BAR_MAT: Record<string, MadeMat> = { shaft: { color: "#434a55", metal: 0.85, fin: "brushed", rep: [2, 10], env: 2.6 }, chisel: { color: "#cfd4db", metal: 0.95, fin: "brushed", env: 2.8 } };
const BROOM_LEN = 1.25;
const BROOM_PARTS = (): MadeParts => ({
  stick: tube([[0, 0, 0], [0, BROOM_LEN - 0.3, 0]], 0.014, false, 8),
  tie: lathe([[0.022, BROOM_LEN - 0.36], [0.026, BROOM_LEN - 0.33], [0.022, BROOM_LEN - 0.3]], 16),
  ribs: lathe([[0, BROOM_LEN - 0.34], [0.03, BROOM_LEN - 0.34], [0.13, BROOM_LEN], [0, BROOM_LEN + 0.01]], 28).scale(1, 1, 0.3),
});
const BROOM_MAT: Record<string, MadeMat> = { stick: { color: "#c99a5c", ph: "wood", rep: [1, 4] }, tie: { color: "#d6303a", fin: "cord", rep: [20, 20] }, ribs: { color: "#d9bf7a", ph: "fabric", rep: [20, 4] } };

// ---------- the yards ----------------------------------------------------------------------------------------------------------------------------------------
// the garden tap: a pipe up the wall, an elbow, a brass tap with a red wheel
const TAP_PARTS = (): MadeParts => ({
  pipe: tube([[0, 0, 0], [0, TAP[1] - 0.05, 0], [0.04, TAP[1], 0.02]], 0.014, false, 10),
  tap: lathe([[0, 0], [0.02, 0], [0.022, 0.05], [0.014, 0.08], [0, 0.08]], 20).rotateZ(-Math.PI / 2).translate(0.03, TAP[1], 0.02),
  wheel: new THREE.TorusGeometry(0.03, 0.007, 8, 20).translate(0.06, TAP[1] + 0.06, 0.02),
});
const TAP_MAT: Record<string, MadeMat> = { pipe: { color: "#e9ecef", fin: "plastic", clear: 0.5 }, tap: { color: "#d4a94a", metal: 0.9, fin: "brushed", env: 2.6 }, wheel: { color: "#d6303a", fin: "paint", clear: 0.6 } };
// the PROYEK GUDANG board: two square timber posts, a framed board between them (the painted face is its own plane)
const SIGN_PARTS = (): MadeParts => ({
  posts: [SIGN.x[0], SIGN.x[1]].map((x) => rbox(0.08, 2.3, 0.08, 0.01).translate(x - (SIGN.x[0] + SIGN.x[1]) / 2, 1.15, 0)),
  board: rbox(1.36, 0.72, 0.04, 0.01).translate(0, 1.68, 0.05),
});
const SIGN_MAT: Record<string, MadeMat> = { posts: { color: "#b5814e", ph: "wood", rep: [1, 4] }, board: { color: "#f7f3e6", ph: "planks", rep: [2, 1] } };
const SignFace: React.FC = () => {
  const tex = useMemo(() => painted(1024, 540, (c) => {
    c.fillStyle = "#1e5fb4"; c.fillRect(0, 0, 1024, 540); c.strokeStyle = "#ffd447"; c.lineWidth = 18; c.strokeRect(18, 18, 988, 504);
    c.fillStyle = "#ffffff"; c.font = "900 168px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("PROYEK", 512, 175); c.fillStyle = "#ffd447"; c.fillText("GUDANG", 512, 370);
  }), []);
  return <mesh position={[(SIGN.x[0] + SIGN.x[1]) / 2, 1.68, SIGN.z + 0.075]}><planeGeometry args={[1.28, 0.66]} /><meshStandardMaterial map={tex} roughness={0.6} /></mesh>;
};
/** the calendar on Sapto's front wall: a month of days, an X on every day gone, the day of the shot ringed in red (day 1, 2, 3, then 8 after the seven) */
const CalendarFace: React.FC<{ day: number }> = ({ day }) => {
  const texs = useMemo(() => Object.fromEntries([1, 2, 3, 8].map((d) => [d, painted(512, 640, (c) => {
    c.fillStyle = "#fffdf6"; c.fillRect(0, 0, 512, 640); c.fillStyle = "#e8453c"; c.fillRect(0, 0, 512, 150);
    c.fillStyle = "#ffffff"; c.font = "900 76px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MINGGU INI", 256, 80);
    for (let i = 0; i < 12; i++) {
      const n = i + 1, x = 64 + (i % 4) * 128, y = 225 + Math.floor(i / 4) * 140;
      c.fillStyle = "#26232e"; c.font = "900 74px Arial Black, sans-serif"; c.fillText(String(n), x, y);
      if (n < d) { c.strokeStyle = "#e8453c"; c.lineWidth = 14; c.lineCap = "round"; c.beginPath(); c.moveTo(x - 42, y - 42); c.lineTo(x + 42, y + 42); c.moveTo(x + 42, y - 42); c.lineTo(x - 42, y + 42); c.stroke(); }
      if (n === d) { c.strokeStyle = "#e8453c"; c.lineWidth = 12; c.beginPath(); c.arc(x, y, 56, 0, Math.PI * 2); c.stroke(); }
    }
  })])), []);
  return (
    <group position={CAL} rotation={[0, Math.PI / 2, 0]}>
      <mesh position={[0, 0, -0.005]}><planeGeometry args={[0.6, 0.76]} /><meshStandardMaterial color="#5a3a22" roughness={0.8} /></mesh>
      <mesh><planeGeometry args={[0.52, 0.65]} /><meshStandardMaterial map={texs[day]} roughness={0.7} /></mesh>
    </group>
  );
};
// the brick stack: three layers of red bricks laid crosswise, on two planks
const BRICK_PARTS = (): MadeParts => ({
  bricks: [0, 1, 2].flatMap((l) => Array.from({ length: 12 }, (_, i) => { const a = l % 2 ? Math.PI / 2 : 0, u = (i % 4) - 1.5, v = Math.floor(i / 4) - 1; const b = rbox(0.22, 0.075, 0.105, 0.012).rotateY(a); return l % 2 ? b.translate(v * 0.24, 0.07 + l * 0.08, u * 0.115) : b.translate(u * 0.23, 0.07 + l * 0.08, v * 0.115); })),
  planks: [-0.12, 0.12].map((z) => rbox(0.95, 0.03, 0.12, 0.008).translate(0, 0.015, z)),
});
const BRICK_MAT: Record<string, MadeMat> = { bricks: { color: "#cf5f3e", ph: "terracotta", rep: [6, 6] }, planks: { color: "#d9a868", ph: "planks", rep: [2, 1] } };
// the sand pile: a soft heap melted from a few eggs, a shovel stuck in it
const SAND_SDF: Sdf = SU(0.25, ell([0, 0, 0], [0.62, 0.42, 0.5]), ell([0.25, 0, 0.15], [0.4, 0.3, 0.35]), ell([-0.3, 0, -0.1], [0.38, 0.25, 0.33]));
const SAND_PARTS = (): MadeParts => ({
  sand: sculpt(SAND_SDF, [[-0.9, 0, -0.75], [0.9, 0.5, 0.75]], 60),
  shovel: [tube([[0.1, 0.25, 0.05], [0.28, 1.05, 0.12]], 0.016, false, 8), ext((() => { const s = new THREE.Shape(); s.moveTo(-0.11, 0); s.lineTo(0.11, 0); s.lineTo(0.1, -0.2); s.quadraticCurveTo(0, -0.3, -0.1, -0.2); s.closePath(); return s; })(), 0.006).rotateZ(-0.22).translate(0.1, 0.32, 0.05)],
});
const SAND_MAT: Record<string, MadeMat> = { sand: { color: "#ecc98c", ph: "concrete", rep: [8, 8], rough: 1 }, shovel: { color: "#3b6fd0", fin: "paint", clear: 0.6, metal: 0.3 } };
// the power pole: a tapered concrete pole, a steel cross arm, three insulators; the wires are their own tubes
const POLE_H = 7.4;
const POLE_PARTS = (): MadeParts => ({
  pole: lathe([[0, 0], [0.15, 0], [0.14, 0.4], [0.1, POLE_H], [0, POLE_H]], 20),
  arm: rbox(1.6, 0.08, 0.08, 0.01).translate(0, POLE_H - 0.35, 0),
  ins: [-0.65, 0, 0.65].map((x) => lathe([[0, 0], [0.035, 0], [0.045, 0.03], [0.03, 0.06], [0.045, 0.09], [0.03, 0.12], [0, 0.13]], 16).translate(x, POLE_H - 0.31, 0)),
});
const POLE_MAT: Record<string, MadeMat> = { pole: { color: "#d8d4cb", ph: "concrete", rep: [1, 4] }, arm: { color: "#7d838c", metal: 0.8, fin: "brushed" }, ins: { color: "#f2f4f0", fin: "enamel", clear: 0.9 } };
const WIRES_PARTS = (): MadeParts => ({
  wire: [-0.65, 0, 0.65].flatMap((x) => [-1, 1].map((s) => tube([[POLE.x + x, POLE_H - 0.18, POLE.z], [POLE.x + x * 0.8, POLE_H - 0.9, POLE.z + s * 9], [POLE.x + x * 0.6, POLE_H - 0.2, POLE.z + s * 18]], 0.008, false, 6))),
});
// the washing line: two T posts and a sagging line; the washing hangs from it (Sway)
const LINE_PARTS = (): MadeParts => ({
  posts: LINE.x.flatMap((x) => [tube([[x, 0, LINE.z], [x, 1.9, LINE.z]], 0.025, false, 8), tube([[x, 1.85, LINE.z - 0.25], [x, 1.85, LINE.z + 0.25]], 0.018, false, 8)]),
  line: tube([[LINE.x[0], 1.84, LINE.z], [(LINE.x[0] + LINE.x[1]) / 2, 1.74, LINE.z], [LINE.x[1], 1.84, LINE.z]], 0.006, false, 6),
});
const tee = () => { const s = new THREE.Shape(); s.moveTo(-0.14, 0); s.lineTo(-0.26, -0.1); s.lineTo(-0.2, -0.19); s.lineTo(-0.14, -0.14); s.lineTo(-0.14, -0.55); s.lineTo(0.14, -0.55); s.lineTo(0.14, -0.14); s.lineTo(0.2, -0.19); s.lineTo(0.26, -0.1); s.lineTo(0.14, 0); s.quadraticCurveTo(0, -0.07, -0.14, 0); return s; };
const SHIRT_PARTS = (): MadeParts => ({ cloth: ext(tee(), 0.012, 0.004), pegs: [-0.1, 0.1].map((x) => rbox(0.015, 0.05, 0.02, 0.004).translate(x, 0.0, 0.006)) });
const TOWEL_PARTS = (): MadeParts => ({ cloth: rbox(0.42, 0.62, 0.012, 0.004).translate(0, -0.31, 0), stripe: rbox(0.425, 0.06, 0.014, 0.003).translate(0, -0.5, 0), pegs: [-0.15, 0.15].map((x) => rbox(0.015, 0.05, 0.02, 0.004).translate(x, 0.0, 0.007)) });
// a planter: a turned terracotta planter, a clump of tall leaves sculpted as bent blades melted at the root
const LEAVES: Sdf = SU(0.03, ...Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * Math.PI * 2, r = 0.09; return ell([r * Math.cos(a), 0.42 + 0.06 * (i % 3), r * Math.sin(a)], [0.035, 0.26, 0.05]); }));
const PLANTER_PARTS = (): MadeParts => ({
  planter: lathe([[0, 0], [0.12, 0], [0.16, 0.28], [0.18, 0.3], [0.18, 0.32], [0.155, 0.32], [0.13, 0.05], [0, 0.05]], 40),
  leaves: sculpt(LEAVES, [[-0.25, 0.1, -0.25], [0.25, 0.8, 0.25]], 46),
  tips: sculpt(paint(LEAVES, ell([0, 0.75, 0], [0.4, 0.1, 0.4])), [[-0.25, 0.1, -0.25], [0.25, 0.8, 0.25]], 46),
});
const PLANTER_MAT: Record<string, MadeMat> = { planter: { color: "#d66a43", ph: "terracotta", rep: [2, 2], inner: "#5a3520" }, leaves: { color: "#2f9a4a", rough: 0.8, sheen: "#bff0a0" }, tips: { color: "#d8e86a", rough: 0.8 } };
// a garden wall between two houses: a plastered wall with a tiled cap
const WALL_PARTS = (): MadeParts => ({ wall: rbox(5.9, 1.4, 0.16, 0.02).translate(0, 0.7, 0), cap: rbox(6.0, 0.06, 0.24, 0.01).translate(0, 1.43, 0) });
const WALL_MAT: Record<string, MadeMat> = { wall: { color: "#f3e7cf", ph: "plaster", rep: [2, 1] }, cap: { color: "#c94a32", ph: "terracotta", rep: [8, 1] } };

/** a made part placed from a point along a direction (a bar, a stick, a handle) */
const Along: React.FC<{ at: Pt; dir: Pt; from?: THREE.Vector3; children: React.ReactNode }> = ({ at, dir, from = UP, children }) => <group position={at} quaternion={quatTo(from, dir)}>{children}</group>;

export const World: React.FC<{ t: number }> = ({ t }) => {
  const day = dayAt(t), noz = NOZ(t), aim = AIM(t), d: Pt = [aim[0] - noz[0], 0, aim[2] - noz[2]], dl = Math.hypot(d[0], d[2]) || 1;
  const yaw = Math.atan2(-d[2] / dl, d[0] / dl), tip: Pt = [noz[0] + 0.16 * Math.cos(yaw) * Math.cos(0.35), noz[1] + 0.16 * Math.sin(0.35), noz[2] - 0.16 * Math.sin(yaw) * Math.cos(0.35)];
  const fl = FLOAT(t), bar = BAR(t), br = BROOM(t), cut = t >= T.rahasia - 0.2 && t < T.proyek2;
  const ring = Math.exp(-Math.max(0, t - T.denting) / 0.25) * (t >= T.denting ? 1 : 0);
  return (
    <>
      <PHGround ph="brick" color="#e3d2c6" tile={2} />
      {/* the two new slabs */}
      <Made id="cor-slab-sapto" parts={SLAB_PARTS(-1)} mat={WET_MAT} stands={false} pos={[(SLAB_S.x[0] + SLAB_S.x[1]) / 2, 0, 0]} />
      <Made id="cor-puddles" parts={PUDDLE_PARTS} mat={{ water: { color: "#3f4650", rough: 0.03, clear: 1, env: 2.6, metal: 0.15 } }} stands={false} pos={[(SLAB_S.x[0] + SLAB_S.x[1]) / 2, SLAB_Y + 0.004, 0]} />
      <LightPool p={[-3.1, SLAB_Y + 0.008, -0.6]} r={0.6} color="#ffffff" strength={0.06 + 0.025 * Math.sin(t * 2.3)} t={t} />
      {day === 1
        ? <Made id="cor-slab-rusdi-fresh" parts={SLAB_PARTS(1)} mat={FRESH_MAT} stands={false} pos={[(SLAB_R.x[0] + SLAB_R.x[1]) / 2, 0, 0]} />
        : <Made id="cor-slab-rusdi-dry" parts={SLAB_PARTS(1)} mat={DRY_MAT} stands={false} pos={[(SLAB_R.x[0] + SLAB_R.x[1]) / 2, 0, 0]} />}
      <CrackLines t={t} />
      {t >= T.gompal && <Made id="cor-hole" parts={HOLE_PARTS} mat={HOLE_MAT} stands={false} pos={[STRIKE_R[0] + 0.05, SLAB_Y + 0.004, STRIKE_R[2]]} />}
      <Chips t={t} />
      {/* the hose, the gun and the water */}
      <Made id="cor-tap" parts={TAP_PARTS} mat={TAP_MAT} pos={[TAP[0], 0, TAP[2]]} />
      <Hose to={noz} />
      <group position={noz} rotation={[0, yaw, 0.35]}><Made id="cor-gun" parts={GUN_PARTS} mat={GUN_MAT} stands={false} /></group>
      {sprayOn(t) && !cut && <Water t={t} from={tip} to={aim} />}
      {/* Rusdi's bull float (day 1) */}
      {floatShown(t) && <>
        <group position={fl.plate}><Made id="cor-float-plate" parts={PLATE_PARTS} mat={PLATE_MAT} stands={false} /></group>
        <Along at={[fl.plate[0] - 0.05, fl.plate[1] + 0.06, fl.plate[2]]} dir={[fl.end[0] - fl.plate[0], fl.end[1] - fl.plate[1], fl.end[2] - fl.plate[2]]} from={new THREE.Vector3(-1, 0, 0)}><Made id="cor-float-handle" parts={HANDLE_PARTS} mat={HANDLE_MAT} stands={false} /></Along>
      </>}
      {/* the crowbar, and what it does: Sapto's slab rings (sparks, a flash, a ring), Rusdi's slab chips (dust, a shockwave of grit) */}
      <Along at={bar.tip} dir={bar.dir}><Made id="cor-crowbar" parts={BAR_PARTS} mat={BAR_MAT} stands={false} /></Along>
      <Burst p={[STRIKE_S[0], 0.22, STRIKE_S[2]]} t={t} at={T.denting} size={1.3} />
      <Twinkle p={[STRIKE_S[0] + 0.35, 1.2, STRIKE_S[2]]} t={t} at={T.denting + 0.12} size={0.9} />
      <Shockwave p={[STRIKE_S[0], SLAB_Y + 0.01, STRIKE_S[2]]} t={t} at={T.denting} r={1.6} shards={0} />
      {ring > 0.02 && <><Glow p={[STRIKE_S[0], 0.12, STRIKE_S[2]]} r={0.5} color="#fff3c4" strength={0.9 * ring} /><pointLight position={[STRIKE_S[0], 0.3, STRIKE_S[2]]} intensity={8 * ring} distance={3} color="#fff1c0" /></>}
      <DustCloud p={[STRIKE_R[0], 0.05, STRIKE_R[2]]} t={t} at={T.gompal} size={0.4} n={9} spread={1.3} color="#f1ede4" shade="#c9c3b6" />
      <Shockwave p={[STRIKE_R[0], SLAB_Y + 0.01, STRIKE_R[2]]} t={t} at={T.gompal} r={2.2} shards={9} shard="#e4e0d6" />
      {/* the neighbour's broom */}
      <Along at={br.grip} dir={[br.foot[0] - br.grip[0], br.foot[1] - br.grip[1], br.foot[2] - br.grip[2]]}><Made id="cor-broom" parts={BROOM_PARTS} mat={BROOM_MAT} stands={false} /></Along>
      {/* Sapto's yard: the calendar, the bricks, the board */}
      <CalendarFace day={day} />
      <Made id="cor-bricks" parts={BRICK_PARTS} mat={BRICK_MAT} pos={[BRICKS.x, 0, BRICKS.z]} />
      <Made id="cor-sign" parts={SIGN_PARTS} mat={SIGN_MAT} pos={[(SIGN.x[0] + SIGN.x[1]) / 2, 0, SIGN.z]} />
      <SignFace />
      {/* Rusdi's yard: the sand pile and the washing */}
      <Made id="cor-sand" parts={SAND_PARTS} mat={SAND_MAT} pos={[SAND.x, 0, SAND.z]} rot={[0, 0.4, 0]} />
      <Made id="cor-line" parts={LINE_PARTS} mat={{ posts: { color: "#9aa1aa", metal: 0.8, fin: "brushed" }, line: { color: "#f4f1ea", fin: "cord", rep: [40, 40] } }} />
      {[{ x: 2.45, c: "#ff7a2e", k: "shirt" }, { x: 2.95, c: "#2f7fd8", k: "towel" }, { x: 3.45, c: "#ffd447", k: "shirt" }, { x: 3.8, c: "#e8566a", k: "towel" }].map((w, i) => (
        <Sway key={i} t={t} amp={6} period={2.4 + 0.35 * i} phase={i * 1.3} axis="x" p={[w.x, 1.78 + 0.04 * Math.abs(w.x - 3), LINE.z]}>
          {w.k === "shirt"
            ? <Made id="cor-shirt" parts={SHIRT_PARTS} mat={{ cloth: { color: w.c, ph: "fabric", rep: [6, 6] }, pegs: { color: "#3cc4b0", fin: "plastic" } }} tint={{ cloth: w.c }} stands={false} />
            : <Made id="cor-towel" parts={TOWEL_PARTS} mat={{ cloth: { color: w.c, ph: "fabric", rep: [8, 8] }, stripe: { color: "#fff6e6", ph: "fabric", rep: [8, 8] }, pegs: { color: "#ffd447", fin: "plastic" } }} tint={{ cloth: w.c }} stands={false} />}
        </Sway>
      ))}
      {/* the lane: the pole and its wires, planters, the houses and the walls between them */}
      <Made id="cor-pole" parts={POLE_PARTS} mat={POLE_MAT} pos={[POLE.x, 0, POLE.z]} rot={[0, Math.PI / 2, 0]} />
      <Made id="cor-wires" parts={WIRES_PARTS} mat={{ wire: { color: "#26232e", rough: 0.6 } }} stands={false} />
      {([[-4.05, 2.4, 0], [-3.0, 2.45, 1], [4.05, -2.3, 2], [4.05, 2.1, 3], [-4.05, -4.9, 4], [4.0, 5.2, 5]] as const).map(([x, z, i]) => (
        <Sway key={i} t={t} amp={2} period={3.2 + 0.4 * i} phase={i} p={[x, 0, z]}><Made id="cor-planter" parts={PLANTER_PARTS} mat={PLANTER_MAT} /></Sway>
      ))}
      <House p={[-7.3, 0, 0]} size={[7.6, 3.2, 6]} wall="#f7e3b5" roof="#c94a32" rot={Math.PI / 2} />
      <House p={[7.3, 0, 0]} size={[7.6, 3.2, 6]} wall="#cfe8f2" roof="#d8553a" rot={-Math.PI / 2} />
      <House p={[-7.3, 0, -9]} size={[7.6, 3, 6]} wall="#f3c9d2" roof="#e0613a" rot={Math.PI / 2} />
      <House p={[7.3, 0, -9]} size={[7.6, 3.3, 6]} wall="#e9f0c8" roof="#b8452f" rot={-Math.PI / 2} />
      <House p={[-7.3, 0, 9]} size={[7.6, 3.1, 6]} wall="#d9ecd0" roof="#d8553a" rot={Math.PI / 2} />
      <House p={[7.3, 0, 9]} size={[7.6, 3, 6]} wall="#ffe0a8" roof="#c94a32" rot={-Math.PI / 2} />
      <House p={[0, 0, -18]} size={[9, 3.4, 5]} wall="#f6d7a7" roof="#c94a32" />
      <House p={[0, 0, 18]} size={[9, 3.4, 5]} wall="#e4d4f2" roof="#e0613a" rot={Math.PI} />
      {[[-7.3, -4.5], [7.3, -4.5], [-7.3, 4.5], [7.3, 4.5], [-7.3, -13.5], [7.3, -13.5], [-7.3, 13.5], [7.3, 13.5]].map(([x, z], i) => <Made key={i} id="cor-wall" parts={WALL_PARTS} mat={WALL_MAT} blob={false} pos={[x, 0, z]} />)}
      <Dust box={[[-3, 0.3, -2.5], [3.5, 2.6, 2.5]]} t={t} n={32} />
    </>
  );
};
