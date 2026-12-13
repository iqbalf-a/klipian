/* B100 no off-stage (ian 2026-12-04: "ada space kosong diluar area scene, itu terlihat aneh, seperti diluar panggung"): the world never ends inside a frame.
   Parts a world places round its set so every shot, the aerial and the high ones too, shows only world: a ground that runs past every frame edge, the buildings behind
   and beside the set, a ceiling that is seen from inside and not from above. All materials made in code (B99, B105), at fixed world spots (B85).
     <PHGround ph="grass" size={140} tile={4} color="#9be070" />      the ground round the set, under it (y just below the set's floor)
     <House p={[x, 0, z]} size={[w, h, d]} wall="#f6d7a7" roof="#e0613a" />   a plastered house with a tiled hip roof, windows and a door on its front (+z)
     <House p={[x, 0, z]} size={[w, h, d]} tile={0.45} windows={n} />          B140 d: roof tiles at their real size, a window every 2 to 3 m of front (n >= w / 3)
     <Ceiling p={[x, y, z]} size={[w, d]} />                                  a ceiling seen from below only: an aerial shot looks through it
   B158 (2026-12-13, ian: "objek lainnya bisa dibuat lebih realistis? misalnya rumah yang objeknya besar"): a House is built from its real parts, near real but cartoon
   (B109): a darker plinth, the walls, a hip (`roofStyle="limas"`, the default) or gable (`roofStyle="pelana"`: its ridge front to back, the plastered gable triangle facing the street) roof of tiles with a fascia board
   round the eaves, ridge tiles and (hip) a gutter with a downpipe; framed windows (a bevelled frame, a cross, a sill, glossy glass, curtains in a seeded colour,
   a dark room behind); a panelled door in a frame with a knob and a step; `storeys={2}` (a ruko: two rows of windows and a floor band, h about 6 m);
   `porch` (a teras: a slab, two turned posts and a small tiled roof over the door, 1.4 m in front of the house: keep it out of the people's walks).
   The box the checks read (B140: the plan plus 0.35 m of eaves, the height plus the roof) is unchanged, the porch excepted. */
import React from "react";
import * as THREE from "three";
import { PBRMat } from "./pbr.tsx";
import { Bevel, Lathe, Tube } from "./shapes.tsx";

type P3 = [number, number, number];
export const PHGround: React.FC<{ ph: string; size?: number; tile?: number; color?: string; y?: number; p?: [number, number] }> = ({ ph, size = 140, tile = 4, color = "#ffffff", y = -0.06, p = [0, 0] }) => (
  <mesh position={[p[0], y, p[1]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><PBRMat ph={ph} rep={[size / tile, size / tile]} color={color} /></mesh>
);
export const Ceiling: React.FC<{ p: P3; size: [number, number]; ph?: string; color?: string }> = ({ p, size, ph = "plaster", color = "#fff6e6" }) => (
  <mesh position={p} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={size} /><PBRMat ph={ph} rep={[size[0] / 3, size[1] / 3]} color={color} /></mesh>
);
// one frame geometry shared by every window (a bevelled outline with four panes cut out: the cross) and by every door, so a street of houses adds meshes, not geometry
const holed = (ow: number, oh: number, holes: [number, number, number, number][], depth: number) => {
  const s = new THREE.Shape([[-ow / 2, -oh / 2], [ow / 2, -oh / 2], [ow / 2, oh / 2], [-ow / 2, oh / 2]].map(([x, y]) => new THREE.Vector2(x, y)));
  for (const [x0, y0, x1, y1] of holes) s.holes.push(new THREE.Path([[x0, y0], [x0, y1], [x1, y1], [x1, y0]].map(([x, y]) => new THREE.Vector2(x, y))));
  const g = new THREE.ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelSize: 0.012, bevelThickness: 0.012, bevelSegments: 4 }); g.computeVertexNormals(); return g;
};
let WIN: THREE.BufferGeometry | null = null, DOOR: THREE.BufferGeometry | null = null;
const winFrame = () => (WIN ??= holed(1.0, 1.26, [[-0.43, 0.025, -0.025, 0.53], [0.025, 0.025, 0.43, 0.53], [-0.43, -0.53, -0.025, -0.025], [0.025, -0.53, 0.43, -0.025]], 0.05));
const doorFrame = () => (DOOR ??= holed(1.1, 2.18, [[-0.45, -1.09, 0.45, 0.97]], 0.07));

export const House: React.FC<{ p: P3; size: [number, number, number]; wall?: string; roof?: string; rot?: number; windows?: number; door?: boolean; pitch?: number; tile?: number;
  roofStyle?: "limas" | "pelana"; storeys?: 1 | 2; porch?: boolean; trim?: string; seed?: number }> = ({ p, size: [w, h, d], wall = "#f6d7a7", roof = "#e0613a", rot = 0, windows = 2, door = true, pitch = 0.38, tile, roofStyle = "limas", storeys = 1, porch = false, trim = "#fdfbf3", seed = 1 }) => {
  const rr = Math.hypot(w, d) / 2 + 0.35, rh = Math.min(w, d) * pitch, ex = w / 2 + 0.35, ez = d / 2 + 0.35;
  // B140 d: `tile` (metres) sizes the roof tiles to the house, so a big roof is not a few stretched tiles; without it the old fixed repeat (videos before B140)
  const roofRep: [number, number] = tile ? [(2 * (w + d) + 2.8) / tile, Math.hypot(rh, Math.max(w, d) / 2 + 0.35) / (tile * 0.8)] : [3, 2];
  const ridge = new THREE.Color(roof).multiplyScalar(0.78).getStyle(), plinth = new THREE.Color(wall).multiplyScalar(0.72).getStyle();
  const CURTAINS = ["#e9c46a", "#f4a3a8", "#9cc9e8", "#b8e0a8", "#f6f0e0", "#d7b3e8"], cur = (i: number) => CURTAINS[Math.floor(Math.abs(Math.sin((seed + 1) * 12.9898 + i * 78.233) * 43758.5453)) % CURTAINS.length];
  const rows = storeys === 2 ? [1.55, h / 2 + 1.45] : [h * 0.58];
  const slopeX = Math.hypot(ex, rh), tiltX = Math.atan2(rh, ex);
  return (
    <group position={p} rotation={[0, rot, 0]}>
      {/* walls, the plinth a shade darker and 3 cm proud of them */}
      <mesh position={[0, h / 2, 0]} castShadow receiveShadow><boxGeometry args={[w, h, d]} /><PBRMat ph="plaster" rep={[w / 2.5, h / 2.5]} color={wall} /></mesh>
      <Bevel size={[w + 0.06, 0.34, d + 0.06]} r={0.03} pos={[0, 0.17, 0]} color={plinth} rough={0.8} />
      {storeys === 2 && <Bevel size={[w + 0.12, 0.16, d + 0.12]} r={0.04} pos={[0, h / 2, 0]} color={trim} rough={0.5} />}
      {roofStyle === "limas" ? (<>
        {/* the hip roof: a four-sided pyramid of clay tiles over the plan and its eaves, ridge tiles up its four hips, a finial */}
        <mesh position={[0, h + rh / 2, 0]} rotation={[0, Math.PI / 4, 0]} scale={[(w + 0.7) / (rr * Math.SQRT2), 1, (d + 0.7) / (rr * Math.SQRT2)]} castShadow><coneGeometry args={[rr, rh, 4, 1]} /><PBRMat ph="roof" rep={roofRep} color={roof} /></mesh>
        {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz], i) => <Tube key={i} pts={[[sx * ex, h + 0.02, sz * ez], [0, h + rh + 0.02, 0]]} r={0.055} color={ridge} rough={0.6} />)}
        <Lathe profile={[[0.09, 0], [0.07, 0.08], [0.03, 0.2], [0, 0.26]]} pos={[0, h + rh - 0.02, 0]} color={ridge} rough={0.5} />
      </>) : (<>
        {/* the gable roof: its ridge runs front to back, so the plastered gable triangle faces the street (side by side, a ridge along the front reads as a flat lid);
            two tiled slopes down to the side eaves, barge boards on the gable edges, a ridge of tiles */}
        {[-1, 1].map((sx) => <group key={sx} position={[(sx * ex) / 2, h + rh / 2, 0]} rotation={[0, 0, -sx * tiltX]}>
          <Bevel size={[slopeX + 0.04, 0.07, d + 0.7]} r={0.02} ph="roof" rep={tile ? [slopeX / (tile * 0.8), (d + 0.7) / tile] : [1, 3]} color={roof} />
        </group>)}
        <mesh position={[0, h, -d / 2]} castShadow><extrudeGeometry args={[new THREE.Shape([new THREE.Vector2(-w / 2, 0), new THREE.Vector2(w / 2, 0), new THREE.Vector2(0, rh - 0.05)]), { depth: d, bevelEnabled: false }]} /><PBRMat ph="plaster" rep={[w / 2.5, rh / 2.5]} color={wall} /></mesh>
        <Tube pts={[[0, h + rh + 0.03, -ez], [0, h + rh + 0.03, ez]]} r={0.07} color={ridge} rough={0.6} />
        {[-1, 1].flatMap((sz) => [-1, 1].map((sx) => <Tube key={`${sx}${sz}`} pts={[[sx * ex, h - 0.02, sz * (ez + 0.01)], [0, h + rh, sz * (ez + 0.01)]]} r={0.045} color={trim} rough={0.5} />))}
      </>)}
      {/* the fascia board round the eaves and a gutter with its downpipe along the front */}
      {roofStyle === "limas" && [-1, 1].map((sz) => <Bevel key={`fz${sz}`} size={[w + 0.74, 0.16, 0.04]} r={0.012} pos={[0, h - 0.04, sz * (ez + 0.01)]} color={trim} rough={0.5} />)}
      {[-1, 1].map((sx) => <Bevel key={`fx${sx}`} size={[0.04, 0.16, d + 0.74]} r={0.012} pos={[sx * (ex + 0.01), h - 0.04, 0]} color={trim} rough={0.5} />)}
      {roofStyle === "limas" && <><Tube pts={[[-ex, h - 0.14, ez + 0.07], [ex, h - 0.14, ez + 0.07]]} r={0.05} color="#9aa3ab" metal={0.3} rough={0.4} />
      <Tube pts={[[ex - 0.1, h - 0.14, ez + 0.07], [ex - 0.1, h - 0.6, ez + 0.07], [w / 2 + 0.06, h - 0.9, d / 2 + 0.06], [w / 2 + 0.06, 0.12, d / 2 + 0.06]]} r={0.035} color="#9aa3ab" metal={0.3} rough={0.4} /></>}
      {rows.flatMap((y, row) => Array.from({ length: windows }, (_, i) => { const x = (i + 1) * (w / (windows + 1)) - w / 2 + (door && row === 0 ? 0.4 : 0); return (
        /* a window: the dark room behind, two curtains, glossy glass, a bevelled frame with a cross, a sill under it */
        <group key={`${row}-${i}`} position={[x, y, d / 2]}>
          <mesh position={[0, 0, 0.012]}><planeGeometry args={[0.86, 1.06]} /><meshStandardMaterial color="#1f2a36" roughness={0.9} /></mesh>
          {[-1, 1].map((s) => <mesh key={s} position={[s * 0.3, 0, 0.018]}><planeGeometry args={[0.26, 1.04]} /><PBRMat ph="fabric" rep={[1, 2]} color={cur(i + row * 7)} /></mesh>)}
          <mesh position={[0, 0, 0.03]}><planeGeometry args={[0.86, 1.06]} /><meshPhysicalMaterial color="#bcd6ee" transparent opacity={0.32} roughness={0.05} metalness={0.2} clearcoat={1} clearcoatRoughness={0.05} envMapIntensity={2} /></mesh>
          <mesh geometry={winFrame()} position={[0, 0, 0.012]} castShadow><meshStandardMaterial color={trim} roughness={0.45} /></mesh>
          <Bevel size={[1.16, 0.06, 0.16]} r={0.02} pos={[0, -0.66, 0.07]} color={trim} rough={0.5} />
        </group>); }))}
      {door && (
        /* the door: a frame, a panelled leaf, a round knob, a concrete step */
        <group position={[-w / 2 + 0.9, 0, d / 2]}>
          <mesh geometry={doorFrame()} position={[0, 1.09, 0.012]} castShadow><meshStandardMaterial color={trim} roughness={0.45} /></mesh>
          <Bevel size={[0.9, 2.0, 0.06]} r={0.015} pos={[0, 1.04, 0.03]} ph="wood" rep={[1, 2]} color="#b9764a" />
          {[0.62, 1.42].map((py) => <Bevel key={py} size={[0.62, 0.56, 0.03]} r={0.02} pos={[0, py, 0.07]} ph="wood" rep={[1, 1]} color="#a8683f" />)}
          <Lathe profile={[[0.0001, 0], [0.025, 0.005], [0.03, 0.03], [0.0001, 0.045]]} rot={[Math.PI / 2, 0, 0]} pos={[0.32, 1.0, 0.06]} color="#d8b24a" metal={0.85} rough={0.25} />
          <Bevel size={[1.2, 0.14, 0.4]} r={0.02} pos={[0, 0.07, 0.24]} ph="concrete" rep={[1, 0.5]} color="#d9d4cc" />
        </group>)}
      {porch && door && (
        /* the teras: a tiled slab, two turned posts, a small tiled roof sloping out over the door */
        <group position={[-w / 2 + 0.9, 0, d / 2]}>
          <Bevel size={[2.4, 0.12, 1.5]} r={0.03} pos={[0, 0.06, 0.75]} ph="tiles" rep={[4, 2.5]} color="#e9e2d6" />
          {[-1, 1].map((s) => <Lathe key={s} profile={[[0.09, 0], [0.09, 0.12], [0.06, 0.2], [0.055, 2.2], [0.08, 2.3], [0.08, 2.38], [0.0001, 2.38]]} pos={[s * 1.05, 0.12, 1.35]} color={trim} rough={0.5} />)}
          <group position={[0, 2.62, 0.78]} rotation={[0.22, 0, 0]}><Bevel size={[2.7, 0.06, 1.75]} r={0.02} ph="roof" rep={tile ? [2.7 / tile, 1.75 / (tile * 0.8)] : [2, 1]} color={roof} /></group>
        </group>)}
    </group>
  );
};
