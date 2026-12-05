/* Penjual kelapa muda dan karung basah: this video's own world (B99, B100, B105: everything made in code, materials from proctex.ts, props modelled from shapes.tsx).
   A roadside corner at midday: two coconut stalls on either side of a concrete side lane, each a wooden bench under a slanted plank roof with a painted sign; Gilang's heap of
   green coconuts under a jute sack that is dark when wet and pale when dry, two buckets and a dipper; Tigor's heap under a blue plastic tarp; a machete, a stool and a straw
   jar on each side; two coconut palms that sway, the shophouses behind, the builders' truck parked on the main road. The sack, the dipper, the coconut that changes hands and
   Tigor's own sack follow the same hand paths as the cast (cast.ts), as pure functions of the voice's seconds `t`. Written new for this topic (B89). */
import React, { useMemo } from "react";
import { Dust, Glow, LightPool, Steam, Sway } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Bevel, Blob, Extrude, Lathe, Tube } from "../../src/ricks3/shapes.tsx";
import { RBox } from "../../src/ricks3/Set.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import { BENCH_G, BENCH_T, BUCKET1, BUCKET2, DRAPE, GIVE, DRINK, POURS, SPLASH, T, TOP, TRUCK, T_WRAP, drapeU, pourAt, stockG, tWrapU, wetG } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const sm = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const lerpHex = (a: string, b: string, u: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, "0")).join(""); };
const PLASTIC = { metal: 0, rough: 0.42 }, METAL = { metal: 0.85, rough: 0.25 }, WOODY = { metal: 0, rough: 0.6 };
const SACK_DRY = "#e0c28a", SACK_WET = "#5a3a1e";

const sign = (txt: string, bg: string, fg: string, w = 1024, h = 220, fs = 130) => painted(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = fg; c.font = `900 ${fs}px Arial Black, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, h / 2 + 6); });

// ---------- a young coconut: a green husk, slightly pointed at the top, a pale flat crown (Blob = the husk, Lathe = the crown cap) ------------------------------
const Coconut: React.FC<{ p: Pt; s?: number; seed?: number; open?: boolean }> = ({ p, s = 1, seed = 1, open }) => (
  <group position={p} scale={s}>
    <Blob size={[0.22, 0.25, 0.22]} lumpy={0.06} seed={seed} color={["#5cb83a", "#4fa832", "#6cc444"][seed % 3]} metal={0} rough={0.45} />
    <Lathe profile={[[0, 0.11], [0.05, 0.105], [0.07, 0.09], [0.0, 0.135]]} color="#d9e8a0" metal={0} rough={0.5} seg={20} />
    {open && <><Lathe profile={[[0, 0.118], [0.05, 0.118], [0.05, 0.122], [0, 0.122]]} color="#fdfbf3" seg={20} /><Tube pts={[[0.01, 0.12, 0], [0.02, 0.22, 0.01], [0.05, 0.27, 0.02]]} r={0.006} color="#e8453c" {...PLASTIC} seg={10} /></>}
  </group>
);
/** a pyramid heap of coconuts on a bench top (n left of 10, the top ones go first) */
const HEAP = [[-0.45, 0, -0.12], [-0.15, 0, -0.12], [0.15, 0, -0.12], [0.45, 0, -0.12], [-0.3, 0, 0.12], [0, 0, 0.12], [0.3, 0, 0.12], [-0.3, 0.2, 0], [0, 0.2, 0], [0.3, 0.2, 0], [0, 0.38, 0]] as const;
const Heap: React.FC<{ x: number; z: number; n?: number }> = ({ x, z, n = HEAP.length }) => (
  <group position={[x, TOP + 0.12, z]}>{HEAP.slice(0, n).map((c, i) => <Coconut key={i} p={[c[0], c[1], c[2]]} seed={i + 2} />)}</group>
);

// ---------- the sack: a lumpy jute dome that hangs from the held edge (u = 0) and settles over the heap (u = 1); its colour is how wet it is -----------------
const Sack: React.FC<{ x: number; z: number; edge: Pt; u: number; wet: number; h?: number; drip?: number; t: number }> = ({ x, z, edge, u, wet, h = 1, drip = 0, t }) => {
  const color = lerpHex(SACK_DRY, SACK_WET, wet), cy = TOP + 0.12 + 0.28 * h;
  const lift = (1 - u) * (edge[1] - cy - 0.1);
  return (
    <group>
      <group position={[x, cy + lift * 0.75, z]} rotation={[-(1 - u) * 0.7, 0, 0]} scale={[1, 0.55 + 0.45 * u, 1]}>
        <Blob size={[1.25, 0.62 * h, 0.72]} lumpy={0.1} seed={7} ph="fabric" rep={[3, 3]} color={color} />
      </group>
      {/* water running off a wet sack: a few drops falling from the hem */}
      {drip > 0 && Array.from({ length: 6 }, (_, i) => { const k = (t * 1.6 + rnd(i + 3)) % 1; return <mesh key={i} position={[x - 0.5 + 0.2 * i, TOP + 0.05 - 0.5 * k, z + 0.34]} scale={drip}><sphereGeometry args={[0.014, 8, 6]} /><meshStandardMaterial color="#9fd4f5" roughness={0.1} transparent opacity={0.8 * (1 - k)} /></mesh>; })}
    </group>
  );
};

// ---------- a bench: four legs (Tube), a plank top (Bevel with planks), a lower shelf; a stall roof on posts with a sign ----------------------------------------------
const Stall: React.FC<{ x: number; z: number; roof: string; signTx: ReturnType<typeof sign>; t: number }> = ({ x, z, roof, signTx, t }) => (
  <group position={[x, 0, z]}>
    <Bevel size={[2.0, 0.07, 0.72]} r={0.015} pos={[0, TOP - 0.035, 0]} ph="planks" rep={[3, 1]} color="#e9a85a" {...WOODY} />
    <Bevel size={[1.8, 0.04, 0.55]} r={0.01} pos={[0, 0.18, 0]} ph="wood" rep={[2, 1]} color="#c98a44" />
    {[[-0.92, -0.3], [0.92, -0.3], [-0.92, 0.3], [0.92, 0.3]].map(([lx, lz], i) => <Tube key={i} pts={[[lx, 0, lz], [lx * 0.99, TOP - 0.07, lz]]} r={0.03} color="#8a5a2b" {...WOODY} seg={6} />)}
    {/* the roof: four bamboo posts, a slanted plank roof, a painted sign on its front edge */}
    {[[-1.05, 0.45], [1.05, 0.45], [-1.05, -0.95], [1.05, -0.95]].map(([px, pz], i) => <Tube key={i} pts={[[px, 0, pz], [px, pz > 0 ? 2.35 : 2.6, pz]]} r={0.04} color="#d9b46a" {...WOODY} seg={6} />)}
    <Bevel size={[2.4, 0.06, 1.7]} r={0.02} pos={[0, 2.5, -0.25]} rot={[-0.16, 0, 0]} ph="planks" rep={[4, 2]} color={roof} />
    <mesh position={[0, 2.22, 0.5]}><planeGeometry args={[1.9, 0.4]} /><meshStandardMaterial map={signTx} roughness={0.6} /></mesh>
    {/* a fringe of dry palm leaves along the roof edge that moves in the hot wind */}
    <Sway t={t} amp={3} period={2.6} axis="x" p={[0, 2.38, 0.6]}>
      {Array.from({ length: 10 }, (_, i) => <Extrude key={i} outline={[[-0.04, 0], [0.04, 0], [0.02, -0.28], [0, -0.32], [-0.02, -0.28]]} depth={0.01} bevel={0.002} pos={[-1.08 + 0.24 * i, 0, 0]} rot={[0.1, 0, 0.08 * Math.sin(i)]} color="#c9b25a" metal={0} rough={0.8} />)}
    </Sway>
    {/* a plastic stool and a machete on the bench */}
    <Lathe profile={[[0, 0.42], [0.17, 0.42], [0.18, 0.39], [0.15, 0.36], [0.19, 0.0], [0.17, 0.0], [0.13, 0.35], [0, 0.35]]} pos={[1.35, 0, -0.75]} color="#e8453c" {...PLASTIC} seg={24} />
    <Extrude outline={[[0, 0], [0.32, 0.01], [0.38, 0.05], [0.33, 0.07], [0, 0.04]]} depth={0.008} pos={[0.55, TOP + 0.01, 0.22]} rot={[-Math.PI / 2, 0, 0.3]} color="#dfe6ee" {...METAL} />
    <Bevel size={[0.14, 0.03, 0.035]} r={0.01} pos={[0.5, TOP + 0.02, 0.24]} rot={[0, -0.3, 0]} color="#5a3418" {...WOODY} />
  </group>
);

// ---------- a bucket (Lathe: a tapered wall with a rolled rim, a wire handle Tube) and the dipper (Lathe cup + Tube handle) -------------------------------------
const Bucket: React.FC<{ p: Pt; color: string; full: number }> = ({ p, color, full }) => (
  <group position={p}>
    <Lathe profile={[[0, 0], [0.13, 0], [0.16, 0.34], [0.175, 0.35], [0.17, 0.365], [0.15, 0.35], [0.12, 0.01], [0, 0.01]]} color={color} {...PLASTIC} seg={28} />
    {full > 0.02 && <mesh position={[0, 0.03 + 0.29 * full, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.13 + 0.03 * full, 24]} /><meshStandardMaterial color="#6fc3f0" roughness={0.08} metalness={0.1} /></mesh>}
    <Tube pts={[[-0.165, 0.33, 0], [-0.12, 0.48, 0], [0, 0.53, 0], [0.12, 0.48, 0], [0.165, 0.33, 0]]} r={0.006} color="#7a8691" {...METAL} seg={16} />
  </group>
);
const Dipper: React.FC<{ p: Pt; tilt: number }> = ({ p, tilt }) => (
  <group position={p} rotation={[0, 0, tilt]}>
    <Tube pts={[[0, 0, 0], [0.12, -0.02, 0], [0.22, -0.06, 0]]} r={0.012} color="#2f7fd8" {...PLASTIC} seg={10} />
    <Lathe profile={[[0, 0], [0.06, 0.0], [0.075, 0.09], [0.07, 0.095], [0.055, 0.01], [0, 0.01]]} pos={[0.27, -0.12, 0]} color="#2f7fd8" {...PLASTIC} seg={20} />
  </group>
);
/** the water poured from the dipper: an arc of drops from the dipper's lip down to the sack */
const Pour: React.FC<{ from: Pt; t: number; k: number }> = ({ from, t, k }) => k <= 0.05 ? null : (
  <group>{Array.from({ length: 14 }, (_, i) => { const u = ((t * 2.2 + i / 14) % 1); return <mesh key={i} position={[from[0] + 0.3 - 0.15 * u, from[1] - 0.15 - 0.6 * u * u, from[2] + 0.04 * Math.sin(i)]} scale={k}><sphereGeometry args={[0.022, 8, 6]} /><meshStandardMaterial color="#8fd0f7" roughness={0.05} transparent opacity={0.85} /></mesh>; })}</group>
);

// ---------- Tigor's tarp: a shiny blue plastic dome with folds, tied down with a cord; it lifts away on the new morning ------------------------------------------
const Tarp: React.FC<{ x: number; z: number; off: number; t: number }> = ({ x, z, off, t }) => off >= 1 ? null : (
  <group position={[x + 1.4 * off, TOP + 0.38 + 0.4 * Math.sin(off * Math.PI), z]} rotation={[0, 0, -0.6 * off]}>
    <Blob size={[1.3, 0.6, 0.76]} lumpy={0.05} seed={4} color="#2f7fd8" metal={0.05} rough={0.22} />
    <Tube pts={[[-0.62, -0.05, 0.3], [0, 0.02 + 0.005 * Math.sin(t * 3), 0.37], [0.62, -0.05, 0.3]]} r={0.01} color="#ffcf33" {...PLASTIC} seg={16} />
  </group>
);

// ---------- the builders' truck: a cab and an open bed with plank sides, round tyres, parked along the road --------------------------------------------------------
const Wheel: React.FC<{ p: Pt }> = ({ p }) => (
  <group position={p} rotation={[Math.PI / 2, 0, 0]}>
    <Lathe profile={[[0.0, -0.11], [0.2, -0.11], [0.3, -0.09], [0.33, 0], [0.3, 0.09], [0.2, 0.11], [0, 0.11]]} color="#2b2d3c" metal={0} rough={0.8} seg={28} />
    <Lathe profile={[[0, 0.112], [0.15, 0.112], [0.15, 0.12], [0, 0.125]]} color="#dfe6ee" {...METAL} seg={20} />
  </group>
);
const Truck: React.FC = () => (
  <group position={[TRUCK.x, 0, TRUCK.z]}>
    <Bevel size={[1.4, 1.3, 1.7]} r={0.12} pos={[1.15, 1.05, 0]} color="#ffcf33" metal={0.2} rough={0.35} />
    <Bevel size={[0.06, 0.55, 1.4]} r={0.03} pos={[1.86, 1.3, 0]} color="#9fd4f5" metal={0.1} rough={0.05} />
    <Bevel size={[2.3, 0.12, 1.8]} r={0.03} pos={[-0.75, 0.68, 0]} color="#3b3b4f" {...METAL} />
    {[[-0.75, 0.88], [-0.75, -0.88]].map(([bx, bz], i) => <Bevel key={i} size={[2.3, 0.6, 0.06]} r={0.02} pos={[bx, 1.05, bz]} ph="planks" rep={[3, 1]} color="#2fb06a" />)}
    <Bevel size={[0.06, 0.6, 1.8]} r={0.02} pos={[-1.88, 1.05, 0]} ph="planks" rep={[2, 1]} color="#2fb06a" />
    {[[1.2, 0.85], [1.2, -0.85], [-1.3, 0.85], [-1.3, -0.85]].map(([wx, wz], i) => <Wheel key={i} p={[wx, 0.33, wz]} />)}
    <Tube pts={[[1.86, 0.55, -0.85], [1.9, 0.5, 0], [1.86, 0.55, 0.85]]} r={0.04} color="#dfe6ee" {...METAL} seg={16} />
    {/* sand sacks and a wheelbarrow handle in the bed */}
    {[-1.4, -0.9, -0.4].map((bx, i) => <Blob key={i} size={[0.42, 0.24, 0.32]} lumpy={0.12} seed={20 + i} ph="fabric" rep={[2, 2]} color="#f4efe2" pos={[bx, 0.86, 0.3 - 0.3 * (i % 2)]} />)}
  </group>
);

// ---------- a coconut palm: a curved trunk (Tube with rings) and fronds (Extrude) that sway ------------------------------------------------------------------
const Palm: React.FC<{ p: Pt; t: number; phase: number; lean?: number }> = ({ p, t, phase, lean = 0.6 }) => {
  const top: Pt = [lean, 5.2, 0.2];
  return (
    <group position={p}>
      <Tube pts={[[0, 0, 0], [lean * 0.2, 1.8, 0.05], [lean * 0.6, 3.6, 0.15], top]} r={0.16} color="#a07a52" metal={0} rough={0.8} seg={24} />
      {[1.0, 1.9, 2.8, 3.7, 4.5].map((y, i) => <Lathe key={i} profile={[[0.17, -0.03], [0.19, 0], [0.17, 0.03]]} pos={[lean * (y / 5.2) ** 1.4, y, 0.04 * i]} color="#7e5a36" seg={16} />)}
      <Sway t={t} amp={5} period={3.4} phase={phase} p={top}>
        {Array.from({ length: 8 }, (_, i) => (
          <group key={i} rotation={[0, (i / 8) * Math.PI * 2, -0.5 - 0.15 * (i % 2)]}>
            <Extrude outline={[[0, -0.05], [0.8, -0.18], [1.6, -0.2], [2.2, -0.05], [1.6, 0.12], [0.8, 0.14], [0, 0.05]]} depth={0.02} bevel={0.004} rot={[Math.PI / 2, 0, 0]} color={i % 2 ? "#3fae49" : "#4fc157"} metal={0} rough={0.55} />
          </group>
        ))}
        {[0, 2.1, 4.2].map((a, i) => <Coconut key={i} p={[0.18 * Math.cos(a), -0.25, 0.18 * Math.sin(a)]} s={0.9} seed={i} />)}
      </Sway>
    </group>
  );
};

// ---------- B100 no off-stage: shophouses behind, the main road and the houses across it, ground that runs past every frame edge --------------------------------
const Surround: React.FC = () => (
  <group>
    <PHGround ph="grass" size={160} tile={3} color="#b8ef7a" />
    <RBox size={[1.4, 0.04, 6]} pos={[0.1, -0.03, -1.0]} ph="concrete" phRep={[1, 4]} color="#ece6da" />
    <mesh position={[0, -0.035, 3.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 3.8]} /><meshStandardMaterial color="#5b5f6b" roughness={0.9} /></mesh>
    {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-26 + 4 * i, -0.03, 3.3]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.6, 0.12]} /><meshStandardMaterial color="#fdfbf3" roughness={0.7} /></mesh>)}
    <RBox size={[30, 0.12, 0.3]} pos={[0, 0.0, 1.3]} ph="concrete" phRep={[20, 1]} color="#d9d2c3" />
    <House p={[-3.2, 0, -4.4]} size={[5.2, 3.6, 3.2]} wall="#ffe08a" roof="#e0613a" />
    <House p={[2.8, 0, -4.4]} size={[5.0, 3.4, 3.2]} wall="#a6ecd0" roof="#d4532f" />
    <House p={[-9.6, 0, -4.0]} size={[6, 3.2, 4]} wall="#ffd1dc" roof="#c8492b" />
    <House p={[9.2, 0, -4.2]} size={[6, 3.5, 4]} wall="#cfe3ff" roof="#e57a3c" />
    <House p={[-4, 0, -11]} size={[8, 3.6, 5]} wall="#fff1c9" roof="#d4532f" />
    <House p={[6, 0, -11.5]} size={[9, 3.2, 5]} wall="#f2d7ff" roof="#e0613a" />
    <House p={[-15, 0, -1]} size={[6, 3.1, 7]} wall="#ffe0b8" roof="#c8492b" rot={Math.PI / 2} />
    <House p={[16, 0, -1]} size={[7, 3.3, 6]} wall="#d6f5c9" roof="#e57a3c" rot={-Math.PI / 2} />
    <House p={[-6, 0, 15]} size={[8, 3.3, 5]} wall="#ffe7a8" roof="#d4532f" rot={Math.PI} />
    <House p={[5, 0, 15.5]} size={[8, 3.1, 5]} wall="#c9f0ec" roof="#e0613a" rot={Math.PI} />
  </group>
);

export const World: React.FC<{ t: number }> = ({ t }) => {
  const tx = useMemo(() => ({ g: sign("KELAPA MUDA", "#2f9b4a", "#fff3d6"), t: sign("KELAPA SEGAR", "#2f7fd8", "#ffd447") }), []);
  const newDay = t >= T.besok;
  const dip = (() => { for (const t0 of POURS) { const k = pourAt(t, t0); if (k > 0.001) return { p: SPLASH(t0)(t), tilt: -1.6 * sm((t - (t0 + 0.4)) / 0.3) * k, k }; } return null; })();
  const left = Math.round(11 * stockG(t)), mist = t >= T.rahasia - 0.1 && t < T.ludes ? 1 : t >= T.tapi && t < T.jam12 ? 0.35 : 0;
  const coconutGive = t >= T.menyodor - 0.1 && t < T.besok + 0.4 ? (t < T.q3e + 0.1 ? GIVE(t) : DRINK(t)) : null;
  return (
    <group>
      <Surround />
      <Glow p={[-6, 14, -18]} r={2.6} color="#fff3b0" t={t} strength={0.9} />
      <LightPool p={[BENCH_G.x, 0.01, 0.4]} r={1.3} color="#fff1c0" strength={0.35} t={t} stretch={1.6} />
      <LightPool p={[BENCH_T.x, 0.01, 0.4]} r={1.3} color="#fff1c0" strength={0.35} t={t} stretch={1.6} />
      <Dust box={[[-3.5, 0.3, -1.2], [3.8, 2.4, 1.2]]} t={t} n={36} color="#fff6d8" />
      <Stall x={BENCH_G.x} z={BENCH_G.z} roof="#7fd6b8" signTx={tx.g} t={t} />
      <Stall x={BENCH_T.x} z={BENCH_T.z} roof="#ff9a6a" signTx={tx.t} t={t + 1.1} />
      <Heap x={BENCH_G.x} z={BENCH_G.z} n={newDay ? 11 : left} />
      <Sack x={BENCH_G.x} z={BENCH_G.z} edge={DRAPE(t)} u={drapeU(t)} wet={newDay ? 1 : wetG(t)} h={newDay ? 1 : 0.3 + 0.7 * stockG(t)} drip={wetG(t) > 0.7 && !newDay ? 1 : 0} t={t} />
      {/* evaporation off the wet sack: faint from the clue on, strong on the reveal */}
      {mist > 0 && [-0.4, 0, 0.4].map((dx, i) => <Steam key={i} p={[BENCH_G.x + dx, TOP + 0.55, BENCH_G.z]} t={t + i * 0.7} n={6} h={0.9 * mist + 0.3} w={0.22} />)}
      <Heap x={BENCH_T.x} z={BENCH_T.z} />
      <Tarp x={BENCH_T.x} z={BENCH_T.z} off={sm((t - (T.ikut - 0.1)) / 0.6)} t={t} />
      {t >= T.ikut && <Sack x={BENCH_T.x} z={BENCH_T.z} edge={T_WRAP(t)} u={tWrapU(t)} wet={1} drip={tWrapU(t) > 0.9 ? 1 : 0} t={t} />}
      {/* heat off Tigor's tarp in the sun: a shimmer once the clue says "terjemur" */}
      {t >= T.terjemur - 0.2 && t < T.ludes && <Steam p={[BENCH_T.x, TOP + 0.75, BENCH_T.z]} t={t} n={5} h={0.6} w={0.4} color="#fff3d6" />}
      <Bucket p={BUCKET1} color="#e8453c" full={t < T.menyiram ? 0.9 : t < T.dua ? 0.5 : 0.0} />
      <Bucket p={BUCKET2} color="#ffcf33" full={t < T.siram ? 0.8 : 0.0} />
      {dip ? <><Dipper p={dip.p} tilt={dip.tilt} /><Pour from={dip.p} t={t} k={sm((-dip.tilt - 0.8) / 0.6)} /></> : <Dipper p={[BUCKET1[0] + 0.05, 0.42, BUCKET1[2]]} tilt={0.9} />}
      {coconutGive && <Coconut p={coconutGive} s={0.9} seed={5} open />}
      <Truck />
      <Palm p={[-4.6, 0, -1.6]} t={t} phase={0.3} lean={0.7} />
      <Palm p={[4.4, 0, -2.2]} t={t} phase={1.7} lean={-0.6} />
    </group>
  );
};
