/* The forma props of this video (forma.ts) as three.js meshes: each part's quantised positions and triangles become a BufferGeometry with creased normals (smooth
   under 34 degrees, hard above, as forma's smooth(40) meant) and box-projected UVs, so the wooden parts take the proctex wood (B99) like the kit's shapes do.
   A part's material comes from its name `prop__kind` (MAT below); a prop is drawn by its prefix: <Forma prop="vat" pos={...} />. Pure: no file is loaded. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { PBRMat } from "../../src/ricks3/pbr.tsx";
type P3 = [number, number, number];
import { FORMA } from "./forma.ts";

type Mat = { color: string; metal?: number; rough?: number; ph?: string; rep?: [number, number]; emissive?: string; opacity?: number };
/** the material of each kind of part (literal colours are allowed in a ricks video's own files, DESIGN 13 g2) */
export const MAT: Record<string, Mat> = {
  "vat__steel": { color: "#dfe4ea", metal: 0.85, rough: 0.25 }, "vat__band": { color: "#b9c0c8", metal: 0.85, rough: 0.3 }, "vat__handle": { color: "#c9d0d8", metal: 0.85, rough: 0.28 },
  "ember__plastic": { color: "#3fae6a", rough: 0.45 }, "ember__rib": { color: "#36985c", rough: 0.45 }, "ember__wire": { color: "#8a96a0", metal: 0.8, rough: 0.35 },
  "gayung__plastic": { color: "#ff6f9e", rough: 0.42 }, "gayung__grip": { color: "#ff6f9e", rough: 0.42 },
  "keran__chrome": { color: "#e8ecf0", metal: 1, rough: 0.15 }, "keran__lever": { color: "#e8453c", rough: 0.4 },
  "cetak__wood": { color: "#e0a868", rough: 0.6, ph: "wood", rep: [2, 2] }, "cetak__slat": { color: "#c98a44", rough: 0.65, ph: "wood", rep: [2, 1] }, "cetak__lid": { color: "#e8b478", rough: 0.6, ph: "wood", rep: [2, 2] },
  "cetak__cloth": { color: "#fbf8ef", rough: 0.9, ph: "fabric", rep: [3, 3] }, "cetak__stone": { color: "#9a958c", rough: 0.85, ph: "concrete", rep: [1, 1] },
  "drum__blue": { color: "#2f78e0", rough: 0.38 }, "drum__cap": { color: "#f4f6f8", rough: 0.4 },
  "kayu__log": { color: "#b07a48", rough: 0.85, ph: "wood", rep: [3, 1] },
  "lampu__enamel": { color: "#2f9b6a", metal: 0.3, rough: 0.3 }, "lampu__cord": { color: "#1e1e24", rough: 0.6 }, "lampu__bulb": { color: "#fff4c8", emissive: "#ffe9a0", rough: 0.2 },
  "nampan__wood": { color: "#e9b46e", rough: 0.6, ph: "planks", rep: [2, 1] },
  "giling__frame": { color: "#3d566e", metal: 0.6, rough: 0.4 }, "giling__steel": { color: "#d3d9df", metal: 0.85, rough: 0.28 }, "giling__motor": { color: "#2f8f62", metal: 0.4, rough: 0.35 }, "giling__belt": { color: "#202126", rough: 0.8 },
  "mobil__body": { color: "#3d8fe0", metal: 0.35, rough: 0.28 }, "mobil__rail": { color: "#3d8fe0", metal: 0.35, rough: 0.3 }, "mobil__glass": { color: "#bfe6fa", metal: 0.1, rough: 0.05, opacity: 0.65 },
  "mobil__frame": { color: "#2a2d36", metal: 0.6, rough: 0.4 }, "mobil__tyre": { color: "#25272d", rough: 0.85 }, "mobil__hub": { color: "#d3d9df", metal: 0.85, rough: 0.25 },
  "mobil__chrome": { color: "#e4e8ec", metal: 0.9, rough: 0.2 }, "mobil__lamp": { color: "#fff6d0", emissive: "#fff0b0", rough: 0.2 },
};

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
const GEO = new Map<string, THREE.BufferGeometry>();
/** the geometry of one forma part (built once per process) */
export function formaGeo(name: string): THREE.BufferGeometry {
  const hit = GEO.get(name); if (hit) return hit;
  const f = FORMA[name]; if (!f) throw new Error(`forma part ${name} is not in forma.ts`);
  const q = new Uint16Array(bytes(f.p)), pos = new Float32Array(q.length);
  for (let i = 0; i < q.length; i++) pos[i] = f.o[i % 3] + q[i] * f.s[i % 3];
  const g0 = new THREE.BufferGeometry(); g0.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g0.setIndex(new THREE.BufferAttribute(new Uint16Array(bytes(f.i)), 1));
  const g = toCreasedNormals(g0, (34 * Math.PI) / 180);
  const P = g.getAttribute("position"), N = g.getAttribute("normal"), uv = new Float32Array(P.count * 2);
  for (let i = 0; i < P.count; i++) {   // box projection: each face takes the plane it faces most
    const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i)), az = Math.abs(N.getZ(i));
    const [u, v] = ax >= ay && ax >= az ? [P.getZ(i), P.getY(i)] : ay >= az ? [P.getX(i), P.getZ(i)] : [P.getX(i), P.getY(i)];
    uv[2 * i] = u; uv[2 * i + 1] = v;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.computeBoundingSphere();
  GEO.set(name, g); return g;
}

const PartMesh: React.FC<{ name: string; tint?: string }> = ({ name, tint }) => {
  const geo = useMemo(() => formaGeo(name), [name]);
  const m = MAT[name] ?? { color: "#ff00ff" }, color = tint ?? m.color;
  return (
    <mesh geometry={geo} castShadow={!m.opacity} receiveShadow>
      {m.ph ? <PBRMat ph={m.ph} rep={m.rep ?? [1, 1]} color={color} metal={m.metal ?? 0} />
        : <meshStandardMaterial color={color} metalness={m.metal ?? 0} roughness={m.rough ?? 0.5} emissive={m.emissive ?? "#000000"} emissiveIntensity={m.emissive ? 1.4 : 0} transparent={!!m.opacity} opacity={m.opacity ?? 1} side={THREE.DoubleSide} />}
    </mesh>
  );
};

/** one forma prop: every part whose name starts with `prop__`; `tint` recolours parts by kind (e.g. { plastic: "#ffd447" }) */
export const Forma: React.FC<{ prop: string; pos?: P3; rot?: P3; scale?: number | P3; tint?: Record<string, string>; only?: string[] }> = ({ prop, pos, rot, scale, tint, only }) => {
  const names = useMemo(() => Object.keys(FORMA).filter((n) => n.startsWith(prop + "__") && (!only || only.includes(n.slice(prop.length + 2)))), [prop, only?.join()]);
  return <group position={pos} rotation={rot} scale={scale}>{names.map((n) => <PartMesh key={n} name={n} tint={tint?.[n.slice(prop.length + 2)]} />)}</group>;
};
