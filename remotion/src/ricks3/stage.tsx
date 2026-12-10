/* B100 no off-stage (ian 2026-12-04: "ada space kosong diluar area scene, itu terlihat aneh, seperti diluar panggung"): the world never ends inside a frame.
   Parts a world places round its set so every shot, the aerial and the high ones too, shows only world: a ground that runs past every frame edge, the buildings behind
   and beside the set, a ceiling that is seen from inside and not from above. All materials made in code (B99, B105), at fixed world spots (B85).
     <PHGround ph="grass" size={140} tile={4} color="#9be070" />      the ground round the set, under it (y just below the set's floor)
     <House p={[x, 0, z]} size={[w, h, d]} wall="#f6d7a7" roof="#e0613a" />   a plastered house with a tiled hip roof, windows and a door on its front (+z)
     <House p={[x, 0, z]} size={[w, h, d]} tile={0.45} windows={n} />          B140 d: roof tiles at their real size, a window every 2 to 3 m of front (n >= w / 3)
     <Ceiling p={[x, y, z]} size={[w, d]} />                                  a ceiling seen from below only: an aerial shot looks through it */
import React from "react";
import { PBRMat } from "./pbr.tsx";

type P3 = [number, number, number];
export const PHGround: React.FC<{ ph: string; size?: number; tile?: number; color?: string; y?: number; p?: [number, number] }> = ({ ph, size = 140, tile = 4, color = "#ffffff", y = -0.06, p = [0, 0] }) => (
  <mesh position={[p[0], y, p[1]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><PBRMat ph={ph} rep={[size / tile, size / tile]} color={color} /></mesh>
);
export const Ceiling: React.FC<{ p: P3; size: [number, number]; ph?: string; color?: string }> = ({ p, size, ph = "plaster", color = "#fff6e6" }) => (
  <mesh position={p} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={size} /><PBRMat ph={ph} rep={[size[0] / 3, size[1] / 3]} color={color} /></mesh>
);
export const House: React.FC<{ p: P3; size: [number, number, number]; wall?: string; roof?: string; rot?: number; windows?: number; door?: boolean; pitch?: number; tile?: number }> = ({ p, size: [w, h, d], wall = "#f6d7a7", roof = "#e0613a", rot = 0, windows = 2, door = true, pitch = 0.38, tile }) => {
  const rr = Math.hypot(w, d) / 2 + 0.35, rh = Math.min(w, d) * pitch;
  // B140 d: `tile` (metres) sizes the roof tiles to the house, so a big roof is not a few stretched tiles; without it the old fixed repeat (videos before B140)
  const roofRep: [number, number] = tile ? [(2 * (w + d) + 2.8) / tile, Math.hypot(rh, Math.max(w, d) / 2 + 0.35) / (tile * 0.8)] : [3, 2];
  return (
    <group position={p} rotation={[0, rot, 0]}>
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><PBRMat ph="plaster" rep={[w / 2.5, h / 2.5]} color={wall} /></mesh>
      {/* the hip roof: a four-sided pyramid of clay tiles, stretched to the house's plan */}
      <mesh position={[0, h + rh / 2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[(w + 0.7) / (rr * Math.SQRT2), 1, (d + 0.7) / (rr * Math.SQRT2)]} castShadow><coneGeometry args={[rr, rh, 4, 1]} /><PBRMat ph="roof" rep={roofRep} color={roof} /></mesh>
      {Array.from({ length: windows }, (_, i) => { const x = (i + 1) * (w / (windows + 1)) - w / 2 + (door ? 0.4 : 0); return (
        <group key={i} position={[x, h * 0.58, d / 2 + 0.03]}>
          <mesh><boxGeometry args={[0.95, 0.95, 0.06]} /><meshStandardMaterial color="#fdfbf3" roughness={0.5} /></mesh>
          <mesh position={[0, 0, 0.035]}><planeGeometry args={[0.8, 0.8]} /><meshStandardMaterial color="#2a3b55" roughness={0.12} metalness={0.4} /></mesh>
          <mesh position={[0, 0, 0.04]}><boxGeometry args={[0.04, 0.8, 0.02]} /><meshStandardMaterial color="#fdfbf3" /></mesh>
        </group>); })}
      {door && <mesh position={[-w / 2 + 0.9, 1.0, d / 2 + 0.03]}><boxGeometry args={[0.9, 2.0, 0.06]} /><PBRMat ph="wood" rep={[1, 2]} color="#b9764a" /></mesh>}
    </group>
  );
};
