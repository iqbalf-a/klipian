/* Alasan ilmiah di balik larangan membuka payung: this video's own world, a cartoon (B87), built on the ricks3 kit's RBox / Cyl, the flat helper textures and plain basic-material
   meshes (rain, drops): no standard or physical material is written out here.
   A small Indonesian house seen like a doll's house: a living room (tiles) with a coral sofa, a side table with a plant, a rug, a kitchen corner with a sink and a stack of plates, a window with rain
   streaks, a shelf of books, a wall clock, a pendant lamp hanging from a beam (it swings when the umbrella rim hits it); to the right a porch with a door, a doormat, boots, a bucket, a plant pot,
   a roofed eave and the rain outside. The umbrella is a cone whose radius and height follow `umbOpen(t)` (cast.ts), the three puddles grow under its rim after the voice says "genangan".
   Everything moves as a pure function of the world time `t` (the voice's seconds). */
import React, { useMemo } from "react";
import { Cyl, RBox } from "../../src/ricks3/Set.tsx";
import { rnd } from "../../src/ricks3/core.ts";
import { flatGrain, flatPlanks, flatStripes, flatTiles } from "../../src/ricks3/flat.ts";
import { LAMP, PUD, SINK, T, UMB, umbOpen } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const useTx = () => useMemo(() => ({
  tiles: flatTiles("#ffe9b8", "#e8c98a"), planks: flatPlanks("#f2a23a", "#c8701e"), grass: flatGrain("#6fd04a", "#58bb3e", 1, 1, 30), mat: flatStripes("#e0392b", "#fff3d6", 1, 1, 6), rug: flatStripes("#2f7fd8", "#fff3d6", 1, 1, 10),
}), []);
type Tx = ReturnType<typeof useTx>;

// ---------- the umbrella: a cone that opens, a shaft, a handle and eight rib tips ----------------------------------------------------------------------
const UMB_RED = "#ff4a3d";
export const Umbrella: React.FC<{ t: number }> = ({ t }) => {
  const [gx, gy, gz] = UMB(t), u = umbOpen(t), apex = gy + 0.62, R = 0.05 + 0.53 * u, h = 0.8 - 0.54 * u, rim = apex - h, L = Math.hypot(R, h), phi = Math.atan2(R, -h);
  return (
    <group>
      <Cyl r={0.013} h={0.95} pos={[gx, apex - 0.475, gz]} color="#3a3a4c" seg={6} />
      <Cyl r={0.03} h={0.12} pos={[gx, apex - 0.99, gz]} color="#7a4a22" seg={8} />
      <Cyl r={0.014} rb={R} h={h} pos={[gx, apex - h / 2, gz]} color={UMB_RED} seg={16} />
      {/* eight ribs along the cone and a yellow tip on each */}
      {Array.from({ length: 8 }, (_, i) => { const a = (i + 0.5) * Math.PI / 4; return (
        <group key={i}>
          <group position={[gx, apex, gz]} rotation={[0, Math.PI / 2 - a, 0]}><group rotation={[phi, 0, 0]}><Cyl r={0.011} h={L * 1.01} pos={[0, L / 2, 0]} color="#2a2238" seg={5} /></group></group>
          <Cyl r={0.022} h={0.07} pos={[gx + R * Math.cos(a), rim - 0.01, gz + R * Math.sin(a)]} color="#ffd447" seg={6} />
        </group>); })}
      <Cyl r={0.03} h={0.05} pos={[gx, apex + 0.02, gz]} color="#ffd447" seg={8} />
    </group>
  );
};

// ---------- the pendant lamp: a cord from the beam, a shade and a bulb; it swings after the rim hits it ------------------------------------------------------
const Lamp: React.FC<{ t: number }> = ({ t }) => {
  const s = t - 26.9, th = s > 0 ? 0.24 * Math.exp(-s * 0.85) * Math.sin(2 * Math.PI * s / 1.6) : 0;
  return (
    <group position={[LAMP.x, LAMP.pivotY, LAMP.z]} rotation={[0, 0, th]}>
      <Cyl r={0.012} h={1.4} pos={[0, -0.7, 0]} color="#2a2238" seg={6} />
      <Cyl r={0.1} rb={0.26} h={0.28} pos={[0, LAMP.shadeY - LAMP.pivotY, 0]} color="#ffb02e" seg={16} />
      <Cyl r={0.07} h={0.1} pos={[0, LAMP.shadeY - LAMP.pivotY - 0.16, 0]} color="#fff6b0" seg={10} />
    </group>
  );
};

// ---------- the three puddles under the rim, and the drops that make them ---------------------------------------------------------------------------------
const Puddles: React.FC<{ t: number }> = ({ t }) => {
  const starts = [T.menetes, T.keramik, T.tiga], size = [0.17, 0.2, 0.17];
  const drops = t > T.air - 0.3 && t < 54.9;
  return (
    <group>
      {PUD.map(([x, z], i) => { const k = smooth((t - starts[i]) / 1.4); return k > 0.01 && <Cyl key={i} r={size[i] * k} h={0.012} pos={[x, 0.008, z]} color="#7fc8f0" seg={24} />; })}
      {drops && PUD.map(([x, z], i) => { const u = (t * 1.6 + i * 0.37) % 1; return <Cyl key={i} r={0.016} h={0.06} pos={[x, 0.02 + 1.45 * (1 - u * u), z]} color="#4aa6e0" seg={6} />; })}
    </group>
  );
};

// ---------- rain: streaks outside the porch, and slanted streaks on the window glass ------------------------------------------------------------------------
const RAIN = Array.from({ length: 90 }, (_, i) => ({ x: 4.0 + rnd(i + 1) * 4.5, z: -1.4 + rnd(i + 2) * 5.6, y: rnd(i + 3) * 3.6, v: 5 + rnd(i + 4) * 2 }));
const Rain: React.FC<{ t: number }> = ({ t }) => (
  <group>
    {RAIN.map((r, i) => <mesh key={i} position={[r.x, 3.6 - ((r.y + t * r.v) % 3.6), r.z]}><boxGeometry args={[0.014, 0.34, 0.014]} /><meshBasicMaterial color="#8cc8f0" /></mesh>)}
    {Array.from({ length: 10 }, (_, i) => <mesh key={i} position={[0.95 + 0.1 * i, 2.58 - (((i * 0.37) + t * 0.9) % 1) * 0.9, -1.84]} rotation={[0, 0, 0.18]}><boxGeometry args={[0.016, 0.16, 0.01]} /><meshBasicMaterial color="#ffffff" /></mesh>)}
  </group>
);

// ---------- the room: floor, walls, window, door, clock, shelf ----------------------------------------------------------------------------------------------
const Shell: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const hand = (t * 6) % 360;
  return (
    <group>
      <RBox size={[6.0, 0.1, 5.4]} pos={[-0.7, -0.05, 0.7]} map={tx.tiles} rep={[10, 9]} r={0.02} cast={false} />
      <RBox size={[2.1, 0.1, 4.6]} pos={[3.35, -0.05, 0.3]} map={tx.planks} rep={[2, 4]} r={0.02} cast={false} />
      <RBox size={[80, 0.1, 80]} pos={[8, -0.12, 0]} map={tx.grass} rep={[40, 40]} r={0.02} cast={false} />
      {/* the back wall (teal) with a red skirting, a window, a door */}
      <RBox size={[10.2, 3.6, 0.12]} pos={[1.4, 1.8, -2.0]} color="#8fe0cf" r={0.02} />
      <RBox size={[10.2, 0.14, 0.04]} pos={[1.4, 0.07, -1.93]} color="#3a8f86" r={0.01} cast={false} />
      <RBox size={[0.12, 3.6, 5.6]} pos={[-3.7, 1.8, 0.8]} color="#7fd4c2" r={0.02} />
      <RBox size={[1.2, 1.0, 0.06]} pos={[1.45, 2.15, -1.92]} color="#ffffff" r={0.015} cast={false} />
      <RBox size={[1.04, 0.84, 0.05]} pos={[1.45, 2.15, -1.9]} color="#9fd8f4" r={0.01} cast={false} />
      <RBox size={[0.05, 0.84, 0.06]} pos={[1.45, 2.15, -1.88]} color="#ffffff" r={0.005} cast={false} /><RBox size={[1.04, 0.05, 0.06]} pos={[1.45, 2.15, -1.88]} color="#ffffff" r={0.005} cast={false} />
      <RBox size={[1.05, 2.2, 0.08]} pos={[3.1, 1.1, -1.92]} color="#c0723a" r={0.02} /><RBox size={[0.82, 2.0, 0.04]} pos={[3.1, 1.05, -1.87]} color="#e8924a" r={0.02} cast={false} />
      <Cyl r={0.04} h={0.06} pos={[3.42, 1.05, -1.84]} rot={[Math.PI / 2, 0, 0]} color="#ffd447" seg={10} />
      {/* wall clock and a shelf of books, a picture */}
      <group position={[-2.0, 2.55, -1.92]}><Cyl r={0.3} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#fff3d6" seg={24} /><RBox size={[0.025, 0.22, 0.02]} pos={[0, 0.09, 0.04]} rot={[0, 0, -hand * Math.PI / 180 * 0.05]} color="#2a2238" r={0.005} cast={false} /><RBox size={[0.02, 0.16, 0.02]} pos={[0.04, 0, 0.04]} rot={[0, 0, Math.PI / 3]} color="#2a2238" r={0.005} cast={false} /></group>
      <RBox size={[1.5, 0.05, 0.26]} pos={[-0.15, 1.85, -1.82]} color="#f2a23a" r={0.015} />
      {["#e0392b", "#2f7fd8", "#ffd447", "#8e5bd6", "#2fa86b", "#e0392b", "#2f7fd8"].map((c, i) => <RBox key={i} size={[0.1, 0.28 + 0.05 * (i % 3), 0.18]} pos={[-0.75 + i * 0.16, 2.01 + 0.025 * (i % 3), -1.82]} color={c} r={0.01} cast={false} />)}
      <RBox size={[0.7, 0.55, 0.05]} pos={[-1.0, 1.15, -1.92]} color="#fff3d6" r={0.01} cast={false} /><RBox size={[0.56, 0.4, 0.05]} pos={[-1.0, 1.15, -1.9]} color="#ffb02e" r={0.01} cast={false} />
      {/* the beam the lamp hangs from, the porch eave and its posts */}
      <RBox size={[5.9, 0.12, 0.14]} pos={[-0.7, 3.36, 0.2]} color="#c0723a" r={0.02} />
      <RBox size={[1.9, 0.1, 3.4]} pos={[3.2, 2.85, 0.5]} color="#e0392b" r={0.02} />
      <Cyl r={0.06} h={2.85} pos={[4.1, 1.42, 2.1]} color="#fff3d6" seg={8} /><Cyl r={0.06} h={2.85} pos={[4.1, 1.42, -1.0]} color="#fff3d6" seg={8} />
    </group>
  );
};

// ---------- the furniture: sofa, side table + plant, rug, kitchen corner with its plates, porch things ------------------------------------------------
const Furniture: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const n = t < T.taruh ? 3 : t < T.piring2 ? 3 + Math.floor(clamp((t - T.taruh) / 1.0) * 3) : 6 + Math.floor(clamp((t - T.piring2) / 2.4) * 8);
  return (
    <group>
      <RBox size={[1.8, 0.38, 0.8]} pos={[-1.3, 0.2, -1.45]} color="#e8665a" r={0.06} /><RBox size={[1.8, 0.62, 0.22]} pos={[-1.3, 0.62, -1.82]} color="#d4524a" r={0.06} />
      <RBox size={[0.22, 0.52, 0.8]} pos={[-2.1, 0.4, -1.45]} color="#d4524a" r={0.05} /><RBox size={[0.22, 0.52, 0.8]} pos={[-0.5, 0.4, -1.45]} color="#d4524a" r={0.05} />
      <RBox size={[0.5, 0.2, 0.12]} pos={[-1.7, 0.56, -1.55]} rot={[0.2, 0, 0.1]} color="#ffd447" r={0.04} cast={false} />
      <RBox size={[1.6, 0.02, 1.0]} pos={[-1.5, 0.012, 0.2]} map={tx.rug} rep={[1, 1]} r={0.005} cast={false} />
      <RBox size={[0.4, 0.5, 0.4]} pos={[0.15, 0.25, -1.6]} color="#f2a23a" r={0.03} /><Cyl r={0.12} rb={0.09} h={0.2} pos={[0.15, 0.6, -1.6]} color="#2f7fd8" seg={12} />
      {[0, 1, 2, 3, 4].map((i) => <Cyl key={i} r={0.02} rb={0.1} h={0.4} pos={[0.15 + 0.1 * Math.cos(i * 1.26 + 0.3), 0.9 + 0.04 * (i % 2), -1.6 + 0.1 * Math.sin(i * 1.26 + 0.3)]} rot={[0.3 * Math.sin(i * 1.26 + 0.3), 0, -0.3 * Math.cos(i * 1.26 + 0.3)]} color="#3fc04a" seg={6} />)}
      {/* the kitchen corner: a counter, a sink, a tap and the plates */}
      <RBox size={[1.5, 0.9, 0.6]} pos={[SINK.x, 0.45, -1.6]} color="#ffd447" r={0.03} /><RBox size={[1.56, 0.05, 0.66]} pos={[SINK.x, 0.925, -1.6]} color="#fff3d6" r={0.015} />
      <RBox size={[0.5, 0.03, 0.34]} pos={[SINK.x + 0.45, 0.955, -1.6]} color="#7fa8c8" r={0.01} cast={false} />
      <Cyl r={0.02} h={0.3} pos={[SINK.x + 0.45, 1.1, -1.82]} color="#cfd6de" seg={8} /><Cyl r={0.018} h={0.16} pos={[SINK.x + 0.45, 1.24, -1.72]} rot={[Math.PI / 2, 0, 0]} color="#cfd6de" seg={8} />
      {Array.from({ length: n }, (_, i) => <Cyl key={i} r={0.13} rb={0.1} h={0.026} pos={[SINK.x - 0.3 + 0.012 * Math.sin(i * 2.3), 0.95 + i * 0.027, -1.55]} color={i % 2 ? "#ffffff" : "#8fc8f4"} seg={18} />)}
      {t >= T.mencuci - 0.9 && <Cyl r={0.13} rb={0.1} h={0.026} pos={[SINK.x + 0.1 * Math.sin(t * 5.2), 0.97 + 0.03 * Math.sin(t * 3.7 + 1), SINK.z - 0.3]} color="#ffd8a8" seg={18} />}
      {/* the porch: a doormat, boots, a bucket, a plant pot, a bench */}
      <RBox size={[0.9, 0.03, 0.55]} pos={[3.1, 0.015, -0.9]} map={tx.mat} rep={[1, 1]} r={0.01} cast={false} />
      <Cyl r={0.06} h={0.3} pos={[2.7, 0.15, -1.55]} color="#2fa86b" seg={10} /><Cyl r={0.06} h={0.3} pos={[2.85, 0.15, -1.55]} color="#2fa86b" seg={10} /><RBox size={[0.1, 0.06, 0.18]} pos={[2.7, 0.03, -1.46]} color="#1f7a4d" r={0.01} cast={false} /><RBox size={[0.1, 0.06, 0.18]} pos={[2.85, 0.03, -1.46]} color="#1f7a4d" r={0.01} cast={false} />
      <Cyl r={0.2} rb={0.16} h={0.36} pos={[3.9, 0.18, -1.5]} color="#3a8fe0" seg={14} />
      <Cyl r={0.2} rb={0.15} h={0.34} pos={[3.55, 0.17, -1.65]} color="#c0723a" seg={12} />{[0, 1, 2, 3].map((i) => <Cyl key={i} r={0.02} rb={0.09} h={0.42} pos={[3.55 + 0.08 * Math.cos(i * 1.6), 0.55, -1.65 + 0.08 * Math.sin(i * 1.6)]} rot={[0.25 * Math.sin(i * 1.6), 0, -0.25 * Math.cos(i * 1.6)]} color="#3fc04a" seg={6} />)}
      <RBox size={[1.0, 0.07, 0.34]} pos={[4.0, 0.45, 0.3]} color="#f2a23a" r={0.02} /><RBox size={[0.07, 0.45, 0.3]} pos={[3.6, 0.22, 0.3]} color="#c8701e" r={0.015} /><RBox size={[0.07, 0.45, 0.3]} pos={[4.4, 0.22, 0.3]} color="#c8701e" r={0.015} />
    </group>
  );
};

export const World: React.FC<{ t: number }> = ({ t }) => {
  const tx = useTx();
  return (
    <>
      <Shell t={t} tx={tx} />
      <Furniture t={t} tx={tx} />
      <Lamp t={t} />
      <Puddles t={t} />
      <Rain t={t} />
      <Umbrella t={t} />
    </>
  );
};
