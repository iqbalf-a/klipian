/* Modelled props in code (test 2026-12-04, ian: "aset lebih mirip channel ricks, hanya three.js, tanpa aset unduhan"): RicksClips3000's objects are whole 3D models with
   a real silhouette (a rolled rim, a bulging body, a curved handle, a spout, bolts, wheels), not boxes. Three shapes make most of them, all built from numbers:
   - <Lathe>: a profile [radius, height][] turned round the y axis (pots, kettles, jars, bowls, cups, bottles, lamp shades, stool seats, knobs);
   - <Tube>: a smooth tube through points (handles, spouts, cords, bars, pipes, frames, wire racks);
   - <Bevel>: a box with rounded edges (counters, doors, drawers, boards, phones, books);
   - <Extrude>: a flat silhouette given a thickness and rounded edges (knives, scissors, keys, sandals, chair backs, sign boards, leaves, bread slices);
   - <Blob>: a lumpy, stretched sphere (fruit, vegetables, rocks, bread, buns, cushions, bags, bushes).
   Each takes `color`, `metal` and `rough` (a pot: metal 0.85 rough 0.25; ceramic 0 / 0.25; plastic 0 / 0.45; painted wood 0 / 0.6), or `ph` (+ `rep`) for a
   material made in code (proctex.ts: wood, planks, plaster, tiles, terracotta, grass, concrete, roof, brick, fabric) tinted by `color`. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { PBRMat } from "./pbr.tsx";
import { blobGeometry, extrudeGeometry } from "./shapegeo.ts";

type P3 = [number, number, number];
type Look = { color?: string; metal?: number; rough?: number; pos?: P3; rot?: P3; scale?: number | P3; map?: THREE.Texture; ph?: string; rep?: [number, number] };
const Std: React.FC<Look & { side?: THREE.Side }> = ({ color = "#ffffff", metal = 0, rough = 0.5, map, side, ph, rep }) =>
  ph ? <PBRMat ph={ph} rep={rep} color={color} metal={metal} /> : <meshStandardMaterial color={color} metalness={metal} roughness={rough} map={map ?? null} side={side} />;

/** a profile turned round the y axis: points [radius, height] from the bottom centre up; a wall is the outside going up and the inside coming down */
export const Lathe: React.FC<Look & { profile: [number, number][]; seg?: number }> = ({ profile, seg = 48, pos, rot, scale, ...m }) => {
  // B156: three's own lathe normals are smooth across the seam (computeVertexNormals() split them there); its last profile point's normal comes unnormalised
  const geo = useMemo(() => { const g = new THREE.LatheGeometry(profile.map(([r, y]) => new THREE.Vector2(Math.max(r, 1e-4), y)), seg); g.normalizeNormals(); return g; }, [JSON.stringify(profile), seg]);
  return <mesh geometry={geo} position={pos} rotation={rot} scale={scale} castShadow receiveShadow><Std {...m} side={THREE.DoubleSide} /></mesh>;
};

/** a smooth tube through points (closed for a ring) */
export const Tube: React.FC<Look & { pts: P3[]; r: number; closed?: boolean; seg?: number }> = ({ pts, r, closed = false, seg = 64, pos, rot, scale, ...m }) => {
  const geo = useMemo(() => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), seg, r, 12, closed), [JSON.stringify(pts), r, closed, seg]);
  return <mesh geometry={geo} position={pos} rotation={rot} scale={scale} castShadow><Std {...m} /></mesh>;
};

/** a box with rounded edges (radius `r`) */
export const Bevel: React.FC<Look & { size: P3; r?: number }> = ({ size, r = 0.02, pos, rot, scale, ...m }) => {
  const geo = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 4, Math.min(r, Math.min(...size) / 2 - 1e-4)), [size[0], size[1], size[2], r]);
  return <mesh geometry={geo} position={pos} rotation={rot} scale={scale} castShadow receiveShadow><Std {...m} /></mesh>;
};

/** a flat silhouette [x, y][] (metres) `depth` thick with rounded edges `bevel`, centred on its thickness (lay it down with rot={[-Math.PI / 2, 0, 0]}) */
export const Extrude: React.FC<Look & { outline: [number, number][]; depth: number; bevel?: number }> = ({ outline, depth, bevel = 0.004, pos, rot, scale, ...m }) => {
  const geo = useMemo(() => extrudeGeometry(outline, depth, bevel), [JSON.stringify(outline), depth, bevel]);
  return <mesh geometry={geo} position={pos} rotation={rot} scale={scale} castShadow receiveShadow><Std {...m} /></mesh>;
};

/** a lumpy shape `size` wide, high and deep: `lumpy` 0 (smooth egg) to 0.3 (a rock), `seed` makes each one different */
export const Blob: React.FC<Look & { size: P3; lumpy?: number; seed?: number; seg?: number }> = ({ size, lumpy = 0.12, seed = 1, seg = 48, pos, rot, scale, ...m }) => {
  const geo = useMemo(() => blobGeometry(size, lumpy, seed, seg), [size[0], size[1], size[2], lumpy, seed, seg]);
  return <mesh geometry={geo} position={pos} rotation={rot} scale={scale} castShadow receiveShadow><Std {...m} /></mesh>;
};

/** a soft beam of light from a window or a lamp: a frustum from `from` to `to`, glowing, seen through (no depth write) */
export const Beam: React.FC<{ from: P3; to: P3; r0: number; r1: number; color?: string; strength?: number }> = ({ from, to, r0, r1, color = "#fff1c0", strength = 0.16 }) => {
  const a = new THREE.Vector3(...from), b = new THREE.Vector3(...to), len = a.distanceTo(b), mid = a.clone().add(b).multiplyScalar(0.5);
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), a.clone().sub(b).normalize());
  return (
    <mesh position={mid} quaternion={q} renderOrder={3}>
      <cylinderGeometry args={[r0, r1, len, 24, 1, true]} />
      <meshBasicMaterial color={color} transparent opacity={strength} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} />
    </mesh>
  );
};
