/* Telur baru dibeli: this video's own world, drawn on the ricks3 kit's RBox / Cyl and painted() (no kit set part except the sky).
   A test kitchen: a tiled back wall with a hood, a steel work counter with five cooking stations (a cold-start pot, a boiling pot, a steamer, a pressure cooker, and an oven beside it),
   two cartons of 18 eggs, a peeling board that fills with torn eggs, a chalk board with the saying, a score board of grades, a little cart in front with the result tray, a hanging
   rack of pans, jars, a wall dial, a crate of cartons and a pot of herbs. Everything moves as a pure function of the world time `t` (the voice's seconds). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Cyl, RBox } from "../../src/ricks3/Set.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import { BOARD_Z, COUNTER, POT_Z, RESULT_Z, ST, T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const TOP = COUNTER.top, STEEL = "#cfd6de";

const sign = (txt: string, bg: string, fg: string, w = 512, h = 160, fs = 92) => painted(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 9; c.strokeRect(9, 9, w - 18, h - 18); c.fillStyle = fg; c.font = `900 ${fs}px Arial Black, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, h / 2 + 6); });
const useTx = () => useMemo(() => ({
  tile: painted(256, 256, (c) => { c.fillStyle = "#e9f1ec"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? "#dcebe4" : "#f4f9f6"; c.fillRect(i * 64 + 2, j * 64 + 2, 60, 60); } c.fillStyle = "rgba(0,0,0,.05)"; for (let i = 0; i < 60; i++) c.fillRect(rnd(i) * 256, rnd(i + 60) * 256, 12, 2); }, 7, 2),
  lino: painted(256, 256, (c) => { for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) { c.fillStyle = (i + j) % 2 ? "#8da8b8" : "#a3bccb"; c.fillRect(i * 64, j * 64, 64, 64); } c.fillStyle = "rgba(255,255,255,.12)"; for (let i = 0; i < 50; i++) c.fillRect(rnd(i + 5) * 256, rnd(i + 80) * 256, 16, 2); }, 24, 10),
  steel: painted(256, 128, (c) => { const g = c.createLinearGradient(0, 0, 256, 0); g.addColorStop(0, "#c4ccd6"); g.addColorStop(0.5, "#e6ebf1"); g.addColorStop(1, "#c4ccd6"); c.fillStyle = g; c.fillRect(0, 0, 256, 128); c.fillStyle = "rgba(255,255,255,.35)"; for (let i = 0; i < 40; i++) c.fillRect(rnd(i + 11) * 256, rnd(i + 91) * 128, 30, 1.5); }, 4, 1),
  cardboard: painted(128, 128, (c) => { c.fillStyle = "#c9a56f"; c.fillRect(0, 0, 128, 128); c.fillStyle = "rgba(90,60,20,.22)"; for (let i = 0; i < 60; i++) c.fillRect(rnd(i + 21) * 128, rnd(i + 51) * 128, 10, 2); }),
  chalk: painted(768, 400, (c) => { c.fillStyle = "#26423a"; c.fillRect(0, 0, 768, 400); c.strokeStyle = "#8a5d30"; c.lineWidth = 16; c.strokeRect(8, 8, 752, 384); c.fillStyle = "rgba(255,255,255,.07)"; for (let i = 0; i < 40; i++) c.fillRect(rnd(i + 3) * 760, rnd(i + 99) * 390, 110, 6); c.fillStyle = "#f6f1de"; c.font = "900 86px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("TELUR SEGAR", 384, 130); c.fillText("LEBIH SUSAH", 384, 235); c.fillText("DIKUPAS", 384, 330); }),
  score: painted(512, 400, (c) => { c.fillStyle = "#fff8e6"; c.fillRect(0, 0, 512, 400); c.strokeStyle = "#2b3a55"; c.lineWidth = 12; c.strokeRect(6, 6, 500, 388); c.fillStyle = "#2b3a55"; c.font = "900 50px Arial Black, sans-serif"; c.textAlign = "left"; c.textBaseline = "middle"; ["DINGIN", "MENDIDIH", "KUKUS", "PRESTO", "OVEN"].forEach((s, i) => { c.fillText(s, 28, 52 + i * 72); c.fillRect(24, 88 + i * 72, 464, 3); }); }),
  segar: sign("SEGAR", "#fff3d6", "#d9482b", 320, 120, 70), sebulan: sign("1 BULAN", "#fff3d6", "#2b6fb4", 320, 120, 62),
  pDingin: sign("DINGIN", "#2f7fd8", "#fff3d6", 400, 130, 78), pMendidih: sign("MENDIDIH", "#e0392b", "#fff3d6", 460, 130, 66), pKukus: sign("KUKUS", "#2fa19a", "#fff3d6", 400, 130, 78), pPresto: sign("PRESTO", "#8e5bd6", "#fff3d6", 400, 130, 78), pOven: sign("OVEN", "#f08a2c", "#2b1f3a", 360, 130, 78),
  gA: sign("A", "#2f9b4a", "#fff3d6", 128, 128, 90), gB: sign("B", "#2f7fd8", "#fff3d6", 128, 128, 90), gC: sign("C", "#e0a21c", "#2b1f3a", 128, 128, 90),
  eggTorn: painted(128, 128, (c) => { c.fillStyle = "#fff6e4"; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 16; i++) { c.fillStyle = i % 3 ? "#d9b98a" : "#e9d3a8"; c.beginPath(); c.ellipse(rnd(i) * 128, rnd(i + 20) * 128, 8 + rnd(i + 40) * 10, 6 + rnd(i + 60) * 8, rnd(i + 3) * 3, 0, 7); c.fill(); } c.fillStyle = "#c9a874"; for (let i = 0; i < 8; i++) c.fillRect(rnd(i + 70) * 120, rnd(i + 90) * 120, 8, 5); }),
}), []);
type Tx = ReturnType<typeof useTx>;

// ---------- eggs ----------------------------------------------------------------------------------------------------------------------
const EGG_S: [number, number, number] = [0.058, 0.077, 0.058];
const Egg: React.FC<{ p: [number, number, number]; col?: string; s?: number; tx?: THREE.Texture; rot?: [number, number, number] }> = ({ p, col = "#f3d9b0", s = 1, tx, rot = [0, 0, 0] }) => (
  <mesh position={p} scale={[EGG_S[0] * s, EGG_S[1] * s, EGG_S[2] * s]} rotation={rot} castShadow><sphereGeometry args={[1, 18, 14]} /><meshStandardMaterial color={col} map={tx} roughness={tx ? 0.9 : 0.55} /></mesh>
);
const Carton: React.FC<{ x: number; z: number; tag: THREE.Texture; col: string; tx: Tx }> = ({ x, z, tag, col, tx }) => (
  <group position={[x, TOP, z]}>
    <RBox size={[0.6, 0.06, 0.34]} pos={[0, 0.03, 0]} map={tx.cardboard} r={0.015} />
    {Array.from({ length: 18 }, (_, i) => <Egg key={i} p={[-0.255 + (i % 6) * 0.102, 0.1, -0.1 + Math.floor(i / 6) * 0.1]} col={col} />)}
    <mesh position={[0, 0.42, -0.05]} rotation={[-0.25, 0, 0]}><planeGeometry args={[0.4, 0.15]} /><meshStandardMaterial map={tag} /></mesh>
    <Cyl r={0.008} h={0.3} pos={[0, 0.2, -0.05]} color="#8a5a30" seg={6} />
  </group>
);

// ---------- steam and bubbles ---------------------------------------------------------------------------------------------------------
const Steam: React.FC<{ p: [number, number, number]; t: number; on: number; k?: number }> = ({ p, t, on, k = 1 }) => on <= 0.01 ? null : (
  <group position={p}>{Array.from({ length: 6 }, (_, i) => { const u = (t * 0.55 * k + i / 6) % 1; return <mesh key={i} position={[0.05 * Math.sin(i * 2 + t * 1.2) * (0.4 + u), 0.08 + 0.7 * u, 0.03 * Math.cos(i * 3)]} scale={0.07 + 0.11 * u}><sphereGeometry args={[1, 10, 8]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.55 * on * (1 - u)} depthWrite={false} /></mesh>; })}</group>
);
const Bubbles: React.FC<{ p: [number, number, number]; t: number; r: number; n: number; speed: number }> = ({ p, t, r, n, speed }) => speed <= 0 ? null : (
  <group position={p}>{Array.from({ length: n }, (_, i) => { const u = (t * speed + rnd(i)) % 1; return <mesh key={i} position={[(rnd(i + 5) - 0.5) * 2 * r, 0.015 + 0.03 * Math.sin(u * 6.28), (rnd(i + 9) - 0.5) * 2 * r]} scale={0.012 + 0.03 * u}><sphereGeometry args={[1, 8, 6]} /><meshBasicMaterial color="#eaf8ff" transparent opacity={0.9 * (1 - 0.3 * u)} /></mesh>; })}</group>
);
const Water: React.FC<{ r: number; y: number; col?: string }> = ({ r, y, col = "#8fd0f0" }) => <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, y, 0]}><circleGeometry args={[r, 28]} /><meshStandardMaterial color={col} roughness={0.12} /></mesh>;
const Pot: React.FC<{ r: number; h: number; col?: string }> = ({ r, h, col = STEEL }) => (
  <group><Cyl r={r} h={h} pos={[0, h / 2, 0]} color={col} metal={0.7} rough={0.3} seg={24} /><Cyl r={0.03} h={0.05} pos={[r + 0.05, h * 0.72, 0]} rot={[0, 0, Math.PI / 2]} color="#2b2d3c" seg={8} /><Cyl r={0.03} h={0.05} pos={[-r - 0.05, h * 0.72, 0]} rot={[0, 0, Math.PI / 2]} color="#2b2d3c" seg={8} /></group>
);
const Hob: React.FC<{ glow: number }> = ({ glow }) => (
  <group><RBox size={[0.62, 0.04, 0.5]} pos={[0, 0.02, 0]} color="#22252e" r={0.015} /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.045, 0]}><ringGeometry args={[0.16, 0.2, 28]} /><meshStandardMaterial color={glow > 0.05 ? "#ff7a3c" : "#454a5a"} emissive={glow > 0.05 ? "#ff5a1c" : "#000000"} emissiveIntensity={0.5 * glow} /></mesh></group>
);

// ---------- the work counter and its stations -------------------------------------------------------------------------------------------
const Counter: React.FC<{ tx: Tx }> = ({ tx }) => (
  <group>
    <RBox size={[COUNTER.x1 - COUNTER.x0, TOP - 0.04, COUNTER.d]} pos={[(COUNTER.x0 + COUNTER.x1) / 2, (TOP - 0.04) / 2, COUNTER.z]} color="#7aa7a2" r={0.03} />
    <RBox size={[COUNTER.x1 - COUNTER.x0 + 0.1, 0.05, COUNTER.d + 0.1]} pos={[(COUNTER.x0 + COUNTER.x1) / 2, TOP - 0.025, COUNTER.z]} map={tx.steel} rep={[3, 1]} metal={0.55} rough={0.3} r={0.02} />
    {Array.from({ length: 11 }, (_, i) => <RBox key={i} size={[0.52, 0.5, 0.02]} pos={[COUNTER.x0 + 0.35 + i * 0.6, 0.34, COUNTER.z + COUNTER.d / 2 + 0.005]} color={i % 2 ? "#6a9892" : "#86b5af"} r={0.01} cast={false} />)}
    <RBox size={[COUNTER.x1 - COUNTER.x0 + 0.1, 0.12, 0.06]} pos={[(COUNTER.x0 + COUNTER.x1) / 2, 0.06, COUNTER.z + COUNTER.d / 2]} color="#2b3a55" r={0.02} />
  </group>
);

const Stations: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const inCold = smooth((t - (T.air + 0.9)) / 0.35), coldBub = t > T.air + 3 && t < T.dikupas + 3 ? 0.35 : t > T.dingin2 && t < T.dua ? 0.35 : 0, boilOn = clamp((t - (T.lima - 0.5)) / 1.5) * (t < T.dikupas + 2 && t >= T.uji ? 0 : 1);
  const plunge = (t - (T.mendidih - 0.35)) / 0.5, eggsIn = smooth((t - (T.mendidih + 0.1)) / 0.1), ripple = clamp((t - (T.mendidih + 0.05)) / 1.0);
  const boilBub = boilOn > 0.2 ? 2.2 : 0, steamBoil = boilOn, steamer = clamp((t - (T.kukus - 0.6)) / 1.0) * (t >= T.lima ? 1 : 0), presto = clamp((t - (T.presto - 0.8)) / 1.0) * (t >= T.lima ? 1 : 0), ovenGlow = clamp((t - (T.oven1 - 0.8)) / 1.0) * (t >= T.lima ? 1 : 0);
  const valve = 0.02 * Math.sin(t * 22) * presto, puff = presto > 0.2 ? 1 : 0;
  return (
    <group>
      {/* cold-start pot */}
      <group position={[ST.cold, TOP, POT_Z]}>
        <Hob glow={t > T.air + 1 && t < T.dua ? 0.6 : 0} /><group position={[0, 0.05, 0]}><Pot r={0.22} h={0.24} /><Water r={0.205} y={0.2} col="#9ad8f2" />
          {[0, 1, 2, 3, 4, 5].map((i) => <Egg key={i} p={[-0.1 + (i % 3) * 0.1, 0.19 + (1 - inCold) * 0.5, -0.05 + Math.floor(i / 3) * 0.1]} s={0.9 * (inCold > 0.01 ? 1 : 0)} />)}
          <Bubbles p={[0, 0.2, 0]} t={t} r={0.18} n={5} speed={coldBub * 0.5} /></group>
      </group>
      {/* boiling pot (the plunge) */}
      <group position={[ST.boil, TOP, POT_Z]}>
        <Hob glow={boilOn} /><group position={[0, 0.05, 0]}><Pot r={0.24} h={0.26} /><Water r={0.225} y={0.22} col="#a8e4f8" />
          <Bubbles p={[0, 0.22, 0]} t={t} r={0.2} n={14} speed={boilBub} />
          {plunge > 0 && plunge < 1.01 && [0, 1, 2, 3].map((i) => { const u = clamp(plunge); return <Egg key={i} p={[-0.06 + i * 0.05 - 0.3 * (1 - u), 0.22 + 0.7 * (1 - u * u) * (1 - 0.15 * i), 0.02 * i]} s={1.0} />; })}
          {eggsIn > 0 && [0, 1, 2, 3].map((i) => <Egg key={i} p={[-0.075 + i * 0.05, 0.2, -0.03 + (i % 2) * 0.06]} s={0.95} />)}
          {ripple > 0 && ripple < 1 && <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.225, 0]}><ringGeometry args={[0.05 + 0.15 * ripple, 0.06 + 0.15 * ripple, 24]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.8 * (1 - ripple)} /></mesh>}
        </group>
        <Steam p={[0, 0.34, 0]} t={t} on={steamBoil} />
      </group>
      {/* steamer: two tiers and a lid */}
      <group position={[ST.steam, TOP, POT_Z]}>
        <Hob glow={steamer} /><group position={[0, 0.05, 0]}><Pot r={0.2} h={0.2} /><Cyl r={0.2} h={0.16} pos={[0, 0.28, 0]} color="#e5c27a" rough={0.8} seg={24} /><Cyl r={0.2} h={0.16} pos={[0, 0.44, 0]} color="#d9ab5c" rough={0.8} seg={24} />
          <Cyl r={0.22} h={0.04} pos={[0, 0.54, 0]} color="#c48f45" rough={0.8} seg={24} /><Cyl r={0.04} h={0.06} pos={[0, 0.59, 0]} color="#8a5a30" seg={10} /></group>
        <Steam p={[0, 0.62, 0]} t={t} on={steamer} k={1.1} />
      </group>
      {/* pressure cooker with a rocking valve */}
      <group position={[ST.presto, TOP, POT_Z]}>
        <Hob glow={presto} /><group position={[0, 0.05, 0]}><Cyl r={0.2} h={0.3} pos={[0, 0.15, 0]} color="#7c4ec2" metal={0.4} rough={0.35} seg={24} /><Cyl r={0.215} h={0.07} pos={[0, 0.33, 0]} color="#cfd6de" metal={0.7} rough={0.3} seg={24} />
          <RBox size={[0.18, 0.05, 0.05]} pos={[0.3, 0.28, 0]} color="#2b2d3c" r={0.015} /><RBox size={[0.18, 0.05, 0.05]} pos={[-0.3, 0.28, 0]} color="#2b2d3c" r={0.015} />
          <Cyl r={0.025} h={0.07} pos={[0.04, 0.42 + valve, 0]} color="#e0392b" seg={10} /></group>
        <Steam p={[0.04, 0.5, 0]} t={t} on={puff} k={1.6} />
      </group>
      {/* oven on the floor beside the counter */}
      <group position={[ST.oven, 0, 0.5]}>
        <RBox size={[0.95, 0.95, 0.72]} pos={[0, 0.475, 0]} color="#dfe5ec" metal={0.4} rough={0.35} r={0.04} />
        <RBox size={[0.7, 0.5, 0.04]} pos={[0, 0.45, 0.37]} color="#2b2f3b" r={0.02} />
        <mesh position={[0, 0.45, 0.395]}><planeGeometry args={[0.6, 0.4]} /><meshStandardMaterial color={ovenGlow > 0.05 ? "#ff9a3c" : "#3a3f52"} emissive={ovenGlow > 0.05 ? "#ff6a1a" : "#000000"} emissiveIntensity={0.9 * ovenGlow} /></mesh>
        {[-0.2, 0, 0.2].map((x, i) => <Egg key={i} p={[x, 0.35, 0.4]} s={0.9} col={ovenGlow > 0.05 ? "#ffd9a0" : "#9aa0b4"} />)}
        {[-0.25, 0, 0.25].map((x, i) => <Cyl key={i} r={0.04} h={0.04} pos={[x, 0.85, 0.37]} rot={[Math.PI / 2, 0, 0]} color="#2b2d3c" seg={10} />)}
        <RBox size={[0.78, 0.03, 0.03]} pos={[0, 0.73, 0.42]} color="#8f97a6" r={0.01} />
      </group>
    </group>
  );
};

// ---------- the peeling board: torn eggs pile up; the result tray: nine smooth, one torn ------------------------------------------------
const Board: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const n = t < T.sobek ? 1 : t < T.banyak ? 2 : 2 + Math.floor(clamp((t - T.banyak) / (T.mustahil - T.banyak + 1)) * 5), later = t >= T.q2 ? 1 : 0, shells = t > T.dikupas ? 4 : 2;
  const smoothBack = t >= T.dikupas ? 1 : 0;
  return (
    <group position={[ST.board, TOP, BOARD_Z]}>
      <RBox size={[0.62, 0.04, 0.34]} pos={[0, 0.02, 0]} color="#b9854b" r={0.02} />
      {Array.from({ length: Math.min(7, n + later) }, (_, i) => <Egg key={i} p={[-0.2 + (i % 4) * 0.12, 0.09, -0.05 + Math.floor(i / 4) * 0.12]} s={0.95} tx={tx.eggTorn} col="#fff6e4" rot={[0.5 * i, i, 0.3 * i]} />)}
      {Array.from({ length: shells }, (_, i) => <RBox key={i} size={[0.06, 0.012, 0.045]} pos={[0.12 + i * 0.05, 0.05, 0.1 - 0.03 * i]} rot={[0, i * 0.8, 0]} color="#d9b98a" r={0.004} cast={false} />)}
      {smoothBack > 0 && <Egg p={[0.2, 0.09, 0.0]} col="#fffaf0" s={0.9} />}
    </group>
  );
};
const ResultTray: React.FC<{ t: number }> = ({ t }) => (
  <group position={[ST.result, 0, RESULT_Z]}>
    <Cyl r={0.5} h={0.04} pos={[0, 0.62, 0]} color="#e8d8b0" seg={28} /><Cyl r={0.05} h={0.6} pos={[0, 0.3, 0]} color="#8a5a30" seg={10} /><Cyl r={0.3} h={0.04} pos={[0, 0.02, 0]} color="#8a5a30" seg={20} />
    <RBox size={[0.84, 0.03, 0.42]} pos={[0, 0.66, 0]} color="#f1e8d4" r={0.012} />
    {Array.from({ length: 10 }, (_, i) => { const a = T.sembilan - 0.3 + i * 0.09, k = smooth((t - a) / 0.2), torn = i === 9; return <Egg key={i} p={[-0.36 + (i % 5) * 0.18, 0.72 + (1 - k) * 0.4, -0.1 + Math.floor(i / 5) * 0.2]} col={torn ? "#fff6e4" : "#fffdf5"} s={k} />; })}
  </group>
);

// ---------- the wall: tiles, hood, chalk board, score board, rack of pans, jars, a dial ---------------------------------------------------
const Wall: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const strike = smooth((t - (T.jawab - 0.3)) / 0.35), hand = (t * 6) % 360;
  const rows: [string, number][] = [["DINGIN", T.cara2 + 0.75], ["MENDIDIH", T.menang2 - 0.1], ["KUKUS", T.menang2 + 0.1], ["PRESTO", 0], ["OVEN", T.oven2 + 0.1]];
  const grades = ["C", "A", "A", "B", "C"];
  return (
    <group>
      <RBox size={[16, 3.6, 0.16]} pos={[0, 1.8, -2.4]} map={tx.tile} rep={[1, 1]} r={0.03} />
      <RBox size={[16, 0.1, 0.5]} pos={[0, 0.05, -2.2]} color="#3f5f73" r={0.03} />
      {/* the hood over the cooking line */}
      <RBox size={[6.2, 0.5, 1.1]} pos={[0.4, 2.7, -1.75]} map={tx.steel} rep={[3, 1]} metal={0.5} rough={0.3} r={0.04} /><RBox size={[1.0, 0.8, 0.9]} pos={[0.4, 3.3, -2.0]} color="#b7c0cc" metal={0.5} rough={0.35} r={0.04} />
      {/* the chalk board with the saying, and the strike through it on "jawabannya" */}
      <RBox size={[2.2, 1.15, 0.06]} pos={[1.6, 1.45, -2.28]} map={tx.chalk} rep={[1, 1]} r={0.02} rough={0.95} />
      {strike > 0.01 && <group position={[1.6, 1.45, -2.24]} rotation={[0, 0, -0.35]}><RBox size={[2.4 * strike, 0.1, 0.03]} pos={[0, 0, 0]} color="#e0392b" r={0.02} cast={false} /></group>}
      {/* the score board: a grade chip per method, each on its word */}
      {t > T.ganti - 0.3 && <RBox size={[1.7, 1.36, 0.06]} pos={[-1.2, 1.5, -2.28]} map={tx.score} rep={[1, 1]} r={0.02} rough={0.9} />}
      {rows.map(([name, at], i) => { const k = smooth((t - (name === "PRESTO" ? T.menang2 + 0.4 : at)) / 0.2), m = grades[i] === "A" ? tx.gA : grades[i] === "B" ? tx.gB : tx.gC; return k > 0 && <mesh key={name} position={[-0.7, 2.0 - i * 0.2448, -2.24]} scale={[k, k, k]}><planeGeometry args={[0.2, 0.2]} /><meshBasicMaterial map={m} transparent /></mesh>; })}
      {/* hanging pans, a rack of ladles, jars and a wall dial */}
      <RBox size={[3.0, 0.05, 0.05]} pos={[-3.6, 2.3, -2.2]} color="#9aa0b4" r={0.015} />
      {[0, 1, 2, 3].map((i) => <group key={i} position={[-4.8 + i * 0.7, 1.95, -2.2]}><Cyl r={0.2} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color={["#2b2d3c", "#cfd6de", "#c0723a", "#2b2d3c"][i]} metal={0.6} rough={0.35} seg={20} /><Cyl r={0.018} h={0.4} pos={[0, 0.3, 0]} color="#8a5a30" seg={6} /></group>)}
      <RBox size={[3.2, 0.06, 0.34]} pos={[-3.9, 1.35, -2.18]} color="#a8763a" r={0.02} />
      {[0, 1, 2, 3, 4].map((i) => <Cyl key={i} r={0.1} h={0.24 + 0.04 * (i % 3)} pos={[-5.2 + i * 0.5, 1.5 + 0.02 * (i % 3), -2.18]} color={["#e8d8b0", "#c0392b", "#f5b82e", "#3d8f4a", "#e8d8b0"][i]} seg={14} rough={0.6} />)}
      <group position={[4.2, 2.3, -2.28]}><Cyl r={0.32} h={0.05} pos={[0, 0, 0]} rot={[Math.PI / 2, 0, 0]} color="#fff8e6" seg={28} /><RBox size={[0.025, 0.24, 0.02]} pos={[0, 0.1, 0.04]} rot={[0, 0, -hand * Math.PI / 180 * 0.05]} color="#2b2d3c" r={0.005} cast={false} /><RBox size={[0.02, 0.17, 0.02]} pos={[0.05, 0, 0.04]} rot={[0, 0, Math.PI / 3]} color="#2b2d3c" r={0.005} cast={false} /></group>
    </group>
  );
};

// ---------- the front of the room: egg cartons in a crate, a pot of herbs, a stool, a floor drain ---------------------------------------------------
const Front: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => (
  <group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 2]}><planeGeometry args={[60, 30]} /><meshStandardMaterial map={tx.lino} roughness={0.5} /></mesh>
    <group position={[-3.7, 0, 1.55]}>{[0, 1, 2].map((i) => <RBox key={i} size={[0.6, 0.34, 0.42]} pos={[0, 0.17 + i * 0.35, 0]} rot={[0, 0.12 * i, 0]} map={tx.cardboard} r={0.025} />)}<RBox size={[0.4, 0.1, 0.02]} pos={[0, 0.5, 0.22]} color="#fff3d6" r={0.01} cast={false} /></group>
    <group position={[3.5, 0, 1.55]}><Cyl r={0.26} rb={0.2} h={0.5} pos={[0, 0.25, 0]} color="#c0723a" seg={16} rough={0.8} />{[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[0.15 * Math.cos(i * 1.3), 0.7 + 0.1 * (i % 2), 0.12 * Math.sin(i * 1.3)]} rotation={[0, 0, 0.3 * Math.sin(t * 1.4 + i)]} scale={[0.1, 0.34, 0.1]}><sphereGeometry args={[1, 8, 6]} /><meshStandardMaterial color="#3f9a4a" roughness={0.8} /></mesh>)}</group>
    <group position={[2.2, 0, 1.4]}><Cyl r={0.2} h={0.05} pos={[0, 0.5, 0]} color="#2f7fd8" seg={16} />{[0, 1, 2].map((i) => <Cyl key={i} r={0.018} h={0.5} pos={[0.13 * Math.cos(i * 2.1), 0.25, 0.13 * Math.sin(i * 2.1)]} color="#9aa0b4" seg={6} />)}</group>
    <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-0.3, 0.004, 2.6]}><circleGeometry args={[0.16, 16]} /><meshStandardMaterial color="#5f7886" metalness={0.6} roughness={0.4} /></mesh>
    {/* the notepad where the cook writes at the end, and its pencil */}
    <group position={[ST.pad, TOP, 0.82]}><RBox size={[0.3, 0.025, 0.4]} pos={[0, 0.013, 0]} color="#fff8e6" r={0.008} /><RBox size={[0.3, 0.012, 0.03]} pos={[0, 0.03, -0.18]} color="#2fa19a" r={0.005} cast={false} /></group>
  </group>
);

export const World: React.FC<{ t: number }> = ({ t }) => {
  const tx = useTx();
  return (
    <>
      <Front t={t} tx={tx} />
      <Wall t={t} tx={tx} />
      <Counter tx={tx} />
      <Carton x={ST.tray1} z={0.6} tag={tx.segar} col="#fffaf0" tx={tx} />
      <Carton x={ST.tray2} z={0.6} tag={tx.sebulan} col="#f3d9b0" tx={tx} />
      <Board t={t} tx={tx} />
      <Stations t={t} tx={tx} />
      <ResultTray t={t} />
      {/* the five method signs, each popping in on its word (B45) */}
      {([[ST.cold, tx.pDingin, T.dari - 0.05, 0.4], [ST.boil, tx.pMendidih, T.mendidih1 - 0.1, 0.46], [ST.steam, tx.pKukus, T.kukus - 0.1, 0.4], [ST.presto, tx.pPresto, T.presto - 0.1, 0.4], [ST.oven, tx.pOven, T.oven1 - 0.1, 0.36]] as const).map(([x, m, a, w], i) => {
        const k = smooth((t - a) / 0.2) * (t < T.alasan ? 1 : 0), y = i === 4 ? 1.35 : 1.5;
        return k > 0.01 && <mesh key={i} position={[x, y + 0.04 * Math.sin(t * 2 + i), i === 4 ? 0.9 : 0.68]} scale={[k, k, k]}><planeGeometry args={[w * 1.5, w * 0.46]} /><meshBasicMaterial map={m} transparent /></mesh>;
      })}
    </>
  );
};
