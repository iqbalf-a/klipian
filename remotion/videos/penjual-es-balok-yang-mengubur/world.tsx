/* Penjual es balok: this video's own world, drawn on the ricks3 kit's RBox / Cyl and painted() (no kit set part except sky, far and ground).
   A pasar lane: Bagas's stall (a wooden bin full of sawdust with twelve ice blocks under 20 cm of it, a striped tarp, a sign, a sack of sawdust),
   Yoga's stall across the lane (a plank table with ice, a stand fan, a puddle that grows, a bucket), a back fence with bunting, a cart with a parasol, and the far sea with a sailing ship
   for the "kapal es" sentence. Everything moves as a pure function of the world time `t`. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { Cyl, RBox } from "../../src/ricks3/Set.tsx";
import { V, painted, rnd, type Cam } from "../../src/ricks3/core.ts";
import { BIN, BUCKET, CELL, FAN, REVEAL_CELL, SHIP, SHIP_AT, TABLE, T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const smooth = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };

// ---------- painted textures (made once) --------------------------------------------------------------------------------------------------
const useTx = () => useMemo(() => ({
  sawdust: painted(256, 256, (c) => { c.fillStyle = "#d9b27a"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 900; i++) { c.fillStyle = ["#c79a5c", "#ecc88e", "#b98a4e", "#f2d9a8"][i % 4]; const x = rnd(i) * 256, y = rnd(i + 900) * 256; c.save(); c.translate(x, y); c.rotate(rnd(i + 1800) * 3); c.fillRect(-4, -1.2, 8 * (0.5 + rnd(i + 2700)), 2.4); c.restore(); } }, 2, 1),
  awnA: painted(256, 64, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#fff3d6" : "#e0392b"; c.fillRect(i * 32, 0, 32, 64); } c.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * 256, rnd(i + 50) * 64, 18, 2); }, 4, 1),
  awnB: painted(256, 64, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#fff3d6" : "#2f7fd8"; c.fillRect(i * 32, 0, 32, 64); } c.fillStyle = "rgba(0,0,0,.08)"; for (let i = 0; i < 40; i++) c.fillRect(rnd(i + 7) * 256, rnd(i + 90) * 64, 18, 2); }, 4, 1),
  signA: painted(512, 160, (c) => { c.fillStyle = "#1f6f6a"; c.fillRect(0, 0, 512, 160); c.strokeStyle = "#f5b82e"; c.lineWidth = 8; c.strokeRect(8, 8, 496, 144); c.fillStyle = "#fff3d6"; c.font = "900 96px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ES BALOK", 256, 86); }),
  signB: painted(512, 160, (c) => { c.fillStyle = "#e0392b"; c.fillRect(0, 0, 512, 160); c.strokeStyle = "#fff3d6"; c.lineWidth = 8; c.strokeRect(8, 8, 496, 144); c.fillStyle = "#fff3d6"; c.font = "900 84px Arial Black, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("ES KRISTAL", 256, 86); }),
  fence: painted(256, 256, (c) => { c.fillStyle = "#6fa8a0"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? "#5e9890" : "#7ab8ae"; c.fillRect(i * 22, 0, 11, 256); } for (let i = 0; i < 200; i++) { c.fillStyle = "rgba(60,40,30,.12)"; c.fillRect(rnd(i) * 256, rnd(i + 300) * 256, 2, 14 + rnd(i + 600) * 30); } c.fillStyle = "rgba(0,0,0,.18)"; c.fillRect(0, 232, 256, 24); }, 5, 1),
  planks: painted(256, 256, (c) => { c.fillStyle = "#b87a45"; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 6; i++) { c.fillStyle = i % 2 ? "#a86b3a" : "#c28850"; c.fillRect(0, i * 43, 256, 41); c.fillStyle = "rgba(60,30,10,.35)"; c.fillRect(0, i * 43 + 41, 256, 2); } for (let i = 0; i < 160; i++) { c.fillStyle = "rgba(60,30,10,.18)"; c.fillRect(rnd(i) * 256, rnd(i + 200) * 256, 20 + rnd(i + 400) * 40, 1.5); } }, 1, 1),
  sea: painted(512, 512, (c) => { const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#5fc0ee"); g.addColorStop(1, "#1f78c8"); c.fillStyle = g; c.fillRect(0, 0, 512, 512); for (let i = 0; i < 170; i++) { c.strokeStyle = "rgba(255,255,255,.35)"; c.lineWidth = 2.5; const x = rnd(i) * 512, y = rnd(i + 170) * 512; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x + 14, y - 6, x + 30, y); c.stroke(); } }, 14, 9),
  sail: painted(128, 256, (c) => { c.fillStyle = "#f6ecd2"; c.fillRect(0, 0, 128, 256); for (let i = 0; i < 5; i++) { c.fillStyle = "rgba(120,90,50,.18)"; c.fillRect(0, 20 + i * 50, 128, 3); } c.fillStyle = "rgba(120,90,50,.1)"; for (let i = 0; i < 80; i++) c.fillRect(rnd(i) * 128, rnd(i + 80) * 256, 10, 2); }),
  bale: painted(128, 128, (c) => { c.fillStyle = "#d9b27a"; c.fillRect(0, 0, 128, 128); for (let i = 0; i < 160; i++) { c.fillStyle = ["#c79a5c", "#ecc88e", "#b98a4e"][i % 3]; c.fillRect(rnd(i) * 128, rnd(i + 160) * 128, 9, 2); } c.strokeStyle = "#7a5230"; c.lineWidth = 4; c.strokeRect(2, 2, 124, 124); }),
}), []);
type Tx = ReturnType<typeof useTx>;

// ---------- ice ---------------------------------------------------------------------------------------------------------------------------
const Ice: React.FC<{ pos: [number, number, number]; s?: number; sy?: number; lit?: boolean }> = ({ pos, s = 1, sy = 1, lit }) => (
  <group position={pos} scale={[s, s * sy, s]}>
    <RBox size={[0.3, 0.3, 0.3]} pos={[0, 0.15, 0]} color="#b9e8ff" r={0.03} rough={0.12} />
    <RBox size={[0.22, 0.04, 0.22]} pos={[0, 0.31, 0]} color={lit ? "#ffffff" : "#e6f8ff"} r={0.02} rough={0.1} cast={false} />
    <RBox size={[0.06, 0.22, 0.02]} pos={[-0.1, 0.16, 0.152]} color="#ffffff" r={0.01} cast={false} />
  </group>
);

// ---------- Bagas's stall -----------------------------------------------------------------------------------------------------------------
const BinSet: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const reveal = clamp((t - (T.sweep + 0.7)) / 0.5), rise = smooth((t - T.muncul) / 0.9), bury = 0.5 + 0.5 * smooth(t / 2.6), burying = t < 2.98;   // 0..1 how far the hook's sawdust has covered
  return (
    <group>
      <RBox size={[BIN.w, BIN.h, BIN.d]} pos={[BIN.x, BIN.h / 2, BIN.z]} map={tx.planks} rep={[2, 1]} r={0.04} />
      {[-1, 1].map((k) => <RBox key={k} size={[0.08, BIN.h + 0.04, BIN.d + 0.04]} pos={[BIN.x + k * (BIN.w / 2 - 0.04), BIN.h / 2, BIN.z]} color="#8a5a30" r={0.03} />)}
      {Array.from({ length: 12 }, (_, k) => {
        const [cx, cz] = CELL(k), isRev = k === REVEAL_CELL, cover = isRev ? 1 - reveal : burying ? bury : 1, up = isRev ? 0.3 * rise : 0;
        return (
          <group key={k}>
            <Ice pos={[cx, BIN.h - 0.08 + up, cz]} s={0.92} lit={isRev && rise > 0.5} />
            {cover > 0.02 && <group position={[cx, BIN.h - 0.02, cz]} scale={[1, cover, 1]}>
              <RBox size={[0.36, 0.2, 0.38]} pos={[0, 0.1, 0]} map={tx.sawdust} rep={[1, 1]} r={0.08} rough={1} />
              <mesh position={[0.02 * (k % 3 - 1), 0.2, 0]} scale={[1, 0.45, 1]} castShadow><sphereGeometry args={[0.17 + 0.03 * rnd(k), 14, 10]} /><meshStandardMaterial map={tx.sawdust} roughness={1} /></mesh>
            </group>}
          </group>
        );
      })}
      {/* the loose sawdust the hook's scooping throws up */}
      {t < 3 && Array.from({ length: 5 }, (_, i) => { const u = (t * 0.8 + i / 5) % 1; return <mesh key={i} position={[BIN.x - 0.7 + 1.3 * u + 0.1 * Math.sin(i * 3), 1.0 - 0.5 * u * u + 0.12 * Math.sin(u * 9 + i), BIN.z - 0.05]} scale={0.04}><sphereGeometry args={[1, 6, 5]} /><meshStandardMaterial color="#d9b27a" roughness={1} /></mesh>; })}
      {/* the sack the sawdust comes from, the tarp, its poles and the sign */}
      <group position={[BIN.x - 1.45, 0, 0.4]}><RBox size={[0.55, 0.72, 0.4]} pos={[0, 0.36, 0]} color="#e8d8b0" r={0.16} rough={1} /><RBox size={[0.22, 0.12, 0.2]} pos={[0, 0.76, 0]} color="#e8d8b0" r={0.05} rough={1} /><RBox size={[0.46, 0.08, 0.02]} pos={[0, 0.5, 0.2]} color="#c0392b" r={0.02} cast={false} /></group>
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cyl key={`${sx}${sz}`} r={0.045} h={2.4} pos={[BIN.x + sx * 1.3, 1.2, BIN.z + sz * 0.5 - 0.2]} color="#8a5a30" seg={8} rough={0.9} />))}
      <group position={[BIN.x, 2.42, BIN.z - 0.2]} rotation={[0.18, 0, 0]}><RBox size={[3.0, 0.08, 1.5]} pos={[0, 0, 0]} map={tx.awnA} rep={[1, 1]} r={0.03} /></group>
      <RBox size={[1.2, 0.38, 0.06]} pos={[BIN.x, 2.12, BIN.z + 0.55]} map={tx.signA} r={0.03} rough={0.6} />
    </group>
  );
};

// ---------- Yoga's stall: the ice shrinks, the puddle grows, the fan spins, the bucket, and at the end the sawdust -------------------------
const YogaSet: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const melt = clamp((t - (T.fan + 1.5)) / 10), fanOn = clamp((t - (T.fan - 0.1)) / 0.9), ang = fanOn * (t - (T.fan - 0.1)) * 11, puddle = 0.18 + 0.75 * smooth((t - T.q4) / 11) + 0.1 * smooth((t - T.seberang) / 3);
  const buried = smooth((t - (T.akhir + 0.5)) / 1.7), bucketIn = smooth((t - (T.seberang - 0.3)) / 0.35);
  const sc = 1 - 0.62 * melt;
  return (
    <group>
      <RBox size={[TABLE.w, TABLE.h, TABLE.d]} pos={[TABLE.x, TABLE.h / 2, TABLE.z]} map={tx.planks} rep={[1.5, 1]} r={0.04} />
      <RBox size={[TABLE.w + 0.1, 0.06, TABLE.d + 0.1]} pos={[TABLE.x, TABLE.h + 0.03, TABLE.z]} color="#f1e8d4" r={0.025} />
      {[-0.52, -0.17, 0.18, 0.53].map((dx, i) => <Ice key={i} pos={[TABLE.x + dx, TABLE.h + 0.06, TABLE.z + (i % 2 ? 0.1 : -0.1)]} s={sc} sy={sc} />)}
      {/* the puddle under the table, growing */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[TABLE.x + 0.3, 0.012, TABLE.z + 0.62]}><circleGeometry args={[puddle, 28]} /><meshStandardMaterial color="#7cc8f4" roughness={0.1} transparent opacity={0.8} /></mesh>
      {/* the stand fan: a ring with spokes, four big blades that spin from 22.3 s, a motor behind */}
      <group position={[FAN.x, 0, FAN.z]}>
        <Cyl r={0.2} h={0.05} pos={[0, 0.03, 0]} color="#2b2d3c" /><Cyl r={0.025} h={1.1} pos={[0, 0.58, 0]} color="#dfe3ec" metal={0.7} rough={0.3} />
        <group position={[0, 1.2, 0.05]} rotation={[0, -0.35, 0]}>
          <Cyl r={0.1} h={0.2} pos={[0, 0, -0.12]} rot={[Math.PI / 2, 0, 0]} color="#2b2d3c" />
          <group rotation={[0, 0, ang]}>{[0, 1, 2, 3].map((i) => <group key={i} rotation={[0, 0, (i * Math.PI) / 2]}><RBox size={[0.17, 0.3, 0.02]} pos={[0.02, 0.19, 0]} rot={[0.35, 0, 0.15]} color={i % 2 ? "#ffd447" : "#f6f2e4"} r={0.01} cast={false} /></group>)}<Cyl r={0.06} h={0.06} pos={[0, 0, 0.02]} rot={[Math.PI / 2, 0, 0]} color="#e0392b" /></group>
          <mesh position={[0, 0, 0.0]}><torusGeometry args={[0.36, 0.014, 6, 32]} /><meshStandardMaterial color="#9aa0b4" metalness={0.6} roughness={0.3} /></mesh>
          {[0, 1, 2].map((i) => <RBox key={i} size={[0.72, 0.012, 0.012]} pos={[0, 0, 0.005]} rot={[0, 0, (i * Math.PI) / 3]} color="#9aa0b4" r={0.004} cast={false} />)}
        </group>
      </group>
      {/* the bucket of water, set down as Yoga stands there */}
      <group position={[BUCKET.x, 0, BUCKET.z]} scale={bucketIn}><Cyl r={0.2} rb={0.16} h={0.36} pos={[0, 0.18, 0]} color="#2f9bd8" rough={0.4} /><mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.34, 0]}><circleGeometry args={[0.18, 20]} /><meshStandardMaterial color="#9ce0ff" roughness={0.1} /></mesh></group>
      {/* the end: sawdust heaped over his ice */}
      {buried > 0.01 && <group position={[TABLE.x, TABLE.h + 0.06, TABLE.z]} scale={[1, buried, 1]}>{[-0.55, -0.18, 0.18, 0.55].map((dx, i) => <mesh key={i} position={[dx, 0.12, i % 2 ? 0.1 : -0.1]} scale={[1, 0.8, 1]} castShadow><sphereGeometry args={[0.22, 14, 10]} /><meshStandardMaterial map={tx.sawdust} roughness={1} /></mesh>)}<RBox size={[1.5, 0.12, 0.6]} pos={[0, 0.06, 0]} map={tx.sawdust} r={0.05} rough={1} /></group>}
      {[-1, 1].flatMap((sx) => [-1, 1].map((sz) => <Cyl key={`${sx}${sz}`} r={0.045} h={2.3} pos={[TABLE.x + sx * 1.0, 1.15, TABLE.z + sz * 0.5 - 0.2]} color="#7a5230" seg={8} rough={0.9} />))}
      <group position={[TABLE.x, 2.32, TABLE.z - 0.2]} rotation={[0.18, 0, 0]}><RBox size={[2.2, 0.08, 1.5]} pos={[0, 0, 0]} map={tx.awnB} r={0.03} /></group>
      <RBox size={[1.15, 0.36, 0.06]} pos={[TABLE.x, 2.0, TABLE.z + 0.55]} map={tx.signB} r={0.03} rough={0.6} />
    </group>
  );
};

// ---------- the lane: back fence, bunting, a cart with a parasol, crates -------------------------------------------------------------------------
const Lane: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const flags = useMemo(() => Array.from({ length: 22 }, (_, i) => ({ x: -5.5 + i * 0.5, c: ["#e0392b", "#f5b82e", "#2f9bd8", "#4fb644", "#fff3d6", "#e86aa8"][i % 6] })), []);
  return (
    <group>
      <RBox size={[14, 2.5, 0.16]} pos={[-0.2, 1.25, -2.4]} map={tx.fence} rep={[1, 1]} r={0.04} />
      <RBox size={[14.2, 0.14, 0.3]} pos={[-0.2, 2.56, -2.4]} color="#4a6e6a" r={0.05} />
      {flags.map((f, i) => <mesh key={i} position={[f.x, 3.0 - 0.18 * Math.sin((i / 21) * Math.PI) + 0.02 * Math.sin(t * 2 + i), -1.2]} rotation={[0, 0, Math.PI + 0.05 * Math.sin(t * 2 + i)]}><coneGeometry args={[0.15, 0.3, 3]} /><meshStandardMaterial color={f.c} roughness={0.8} side={THREE.DoubleSide} /></mesh>)}
      {/* a cart with a parasol, far left, and stacked crates, far right */}
      <group position={[-4.3, 0, -0.6]}><RBox size={[1.3, 0.12, 0.8]} pos={[0, 0.78, 0]} map={tx.planks} r={0.03} /><RBox size={[1.2, 0.4, 0.7]} pos={[0, 0.54, 0]} color="#2f7fd8" r={0.05} /><Cyl r={0.34} h={0.07} pos={[-0.5, 0.34, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#2b2d3c" /><Cyl r={0.34} h={0.07} pos={[0.5, 0.34, 0.42]} rot={[Math.PI / 2, 0, 0]} color="#2b2d3c" /><Cyl r={0.03} h={1.9} pos={[0, 1.7, 0]} color="#dfe3ec" /><mesh position={[0, 2.5, 0]}><coneGeometry args={[1.0, 0.45, 12]} /><meshStandardMaterial color="#f5b82e" roughness={0.7} side={THREE.DoubleSide} /></mesh></group>
      {[[4.2, 0, -0.7, 0.1], [4.2, 0.55, -0.7, -0.15], [3.6, 0, -0.5, 0.3]].map(([x, y, z, r], i) => <RBox key={i} size={[0.62, 0.55, 0.62]} pos={[x, y + 0.275, z]} rot={[0, r, 0]} map={tx.planks} rep={[1, 1]} r={0.03} />)}
      {/* sacks of sawdust, a bin and a stool on the lane floor, so the front is never bare (B46 j) */}
      {[[-3.0, 1.3, 0.1], [-2.55, 1.55, -0.2], [-2.8, 1.0, 0.3]].map(([x, z, r], i) => <group key={i} position={[x, 0, z]} rotation={[0, r, 0]}><RBox size={[0.5, 0.62, 0.34]} pos={[0, 0.31, 0]} color="#e8d8b0" r={0.15} rough={1} /><RBox size={[0.2, 0.1, 0.18]} pos={[0, 0.66, 0]} color="#e8d8b0" r={0.05} rough={1} /></group>)}
      <group position={[3.4, 0, 1.6]}><Cyl r={0.26} rb={0.22} h={0.78} pos={[0, 0.39, 0]} color="#3d8f4a" rough={0.5} /><Cyl r={0.28} h={0.06} pos={[0, 0.8, 0]} color="#2f6f3a" /></group>
      <group position={[0.1, 0, 1.2]}><Cyl r={0.2} h={0.05} pos={[0, 0.42, 0]} color="#f5b82e" />{[0, 1, 2].map((i) => <Cyl key={i} r={0.02} h={0.42} pos={[0.13 * Math.cos(i * 2.1), 0.21, 0.13 * Math.sin(i * 2.1)]} color="#9aa0b4" seg={6} />)}</group>
      {/* birds over the lane (something always moves, B46 j) */}
      {[0, 1, 2].map((i) => { const x = ((t * (0.7 + 0.2 * i) + i * 7) % 16) - 8, y = 5.2 + i * 0.6 + 0.15 * Math.sin(t * 2 + i); return <group key={i} position={[x, y, -6 - i]}><mesh rotation={[0, 0, 0.5 * Math.sin(t * 9 + i)]} position={[-0.12, 0, 0]}><boxGeometry args={[0.28, 0.03, 0.08]} /><meshBasicMaterial color="#2a2e48" /></mesh><mesh rotation={[0, 0, -0.5 * Math.sin(t * 9 + i)]} position={[0.12, 0, 0]}><boxGeometry args={[0.28, 0.03, 0.08]} /><meshBasicMaterial color="#2a2e48" /></mesh></group>; })}
    </group>
  );
};

// ---------- the sea and the ship (49.44 s on): a three-masted ice ship whose hold is wrapped in sawdust bales ------------------------------------
const ShipSet: React.FC<{ t: number; tx: Tx }> = ({ t, tx }) => {
  const k = t - SHIP_AT[0], x = SHIP.x0 + SHIP.speed * k, bob = 0.05 * Math.sin(t * 1.6), roll = 0.02 * Math.sin(t * 1.3);
  const sailBulge = (i: number) => 0.06 * Math.sin(t * 1.4 + i);
  return (
    <group>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[70, 0.04, -20]}><planeGeometry args={[100, 90]} /><meshStandardMaterial map={tx.sea} roughness={0.35} /></mesh>
      {Array.from({ length: 14 }, (_, i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[48 + i * 3.2 + ((t * 0.6 + i) % 1.5), 0.06, -4 + (i % 5) * 2.4]}><planeGeometry args={[1.1, 0.12]} /><meshBasicMaterial color="#e8f6ff" transparent opacity={0.7} /></mesh>)}
      <group position={[x, bob, 0]} rotation={[0, 0, roll]}>
        <RBox size={[5.0, 0.8, 1.7]} pos={[0, 0.5, 0]} color="#8c4a2b" r={0.12} rough={0.8} />
        <RBox size={[1.0, 0.8, 1.2]} pos={[2.8, 0.7, 0]} rot={[0, 0, -0.35]} color="#8c4a2b" r={0.1} rough={0.8} />
        <RBox size={[5.1, 0.12, 1.8]} pos={[0, 0.96, 0]} color="#e8d8b0" r={0.04} />
        <RBox size={[5.0, 0.12, 0.1]} pos={[0, 0.36, 0.86]} color="#f5b82e" r={0.03} cast={false} />
        {[-1.6, -0.55, 0.5].map((bx, i) => [0, 1].map((r) => <RBox key={`${i}${r}`} size={[0.6, 0.5, 0.7]} pos={[bx + 0.05 * r, 1.27 + 0.0, -0.4 + r * 0.8]} map={tx.bale} r={0.07} />))}
        <RBox size={[1.0, 0.75, 1.2]} pos={[-2.0, 1.4, 0]} color="#f1e8d4" r={0.07} /><RBox size={[1.1, 0.12, 1.3]} pos={[-2.0, 1.82, 0]} color="#c0392b" r={0.04} />
        {[-1.4, 0.1, 1.5].map((mx, i) => (
          <group key={i} position={[mx, 0, 0]}>
            <Cyl r={0.05} h={4.2 - 0.3 * i} pos={[0, 2.9 - 0.15 * i, 0]} color="#7a5230" seg={8} />
            {[0, 1].map((j) => <group key={j}><mesh position={[0.0, 2.15 + j * 1.35 - 0.1 * i, 0.1 + sailBulge(i + j)]}><planeGeometry args={[1.05, 1.15]} /><meshStandardMaterial map={tx.sail} roughness={0.9} side={THREE.DoubleSide} /></mesh><RBox size={[1.15, 0.06, 0.06]} pos={[0, 2.75 + j * 1.35 - 0.1 * i, 0.05]} color="#7a5230" r={0.02} cast={false} /></group>)}
          </group>
        ))}
        <mesh position={[1.5, 4.95, 0]} rotation={[0, 0, 0.1 * Math.sin(t * 5)]}><planeGeometry args={[0.5, 0.28]} /><meshBasicMaterial color="#e0392b" side={THREE.DoubleSide} /></mesh>
      </group>
    </group>
  );
};

// ---------- foreground: a sack and a bucket cut by the bottom corners of the frame, placed from the camera (never over the acting) -------------
const Corner: React.FC<{ cam: Cam; tx: Tx }> = ({ cam, tx }) => {
  const f = cam.look.clone().sub(cam.pos).setY(0).normalize(), r = new THREE.Vector3().crossVectors(f, V(0, 1, 0)).normalize(), at = (d: number, s: number) => cam.pos.clone().addScaledVector(f, d).addScaledVector(r, s), L = at(3.0, -0.8), R = at(3.2, 0.82);
  return (
    <>
      <group position={[L.x, 0, L.z]}><RBox size={[0.5, 0.62, 0.36]} pos={[0, 0.31, 0]} color="#e8d8b0" r={0.15} rough={1} /><RBox size={[0.2, 0.1, 0.18]} pos={[0, 0.66, 0]} color="#e8d8b0" r={0.05} rough={1} /></group>
      <group position={[R.x, 0, R.z]}><Cyl r={0.22} rb={0.18} h={0.42} pos={[0, 0.21, 0]} color="#e86aa8" rough={0.4} /></group>
      {tx && null}
    </>
  );
};

export const World: React.FC<{ t: number; cam: Cam }> = ({ t, cam }) => {
  const tx = useTx(), near = cam.pos.x < 30;
  return (
    <>
      <Lane t={t} tx={tx} />
      <BinSet t={t} tx={tx} />
      <YogaSet t={t} tx={tx} />
      <ShipSet t={t} tx={tx} />
      {near && <Corner cam={cam} tx={tx} />}
    </>
  );
};
