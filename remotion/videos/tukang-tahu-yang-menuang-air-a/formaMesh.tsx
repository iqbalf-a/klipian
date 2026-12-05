/* The forma props of this video (forma.ts) as three.js meshes: each part's quantised positions and triangles become a BufferGeometry with creased normals (smooth
   under 34 degrees, hard above, as forma's smooth(40) meant) and box-projected UVs in metres. The detail pass (ian 2026-12-05: "lebih detail lagi teksture,
   lighting dan warna"): every part takes a surface made in code, the kit's proctex kinds for wood, cloth and stone, formaTex.ts's finishes for made things
   (brushed steel, chrome, plastic, rubber, paint, enamel, cord); paint, enamel and plastic sit under a clear coat; metals take more of the room reflection;
   each vertex is shaded by its own cavity (folds darker, edges catch a highlight) and by its height over the prop's foot (a soft occlusion near the ground);
   a standing prop casts a soft contact shadow; an open shade shows its white inside. A part's material comes from its name `prop__kind` (MAT below).
   Pure: no file is loaded. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { materialMaps } from "../../src/ricks3/proctex.ts";
import { FORMA } from "./forma.ts";
import { contactMap, finishMaps, type Finish } from "./formaTex.ts";
type P3 = [number, number, number];

type Mat = {
  color: string; metal?: number; rough?: number; ph?: string; fin?: Finish; rep?: [number, number]; clear?: number; env?: number; inner?: string;
  emissive?: string; opacity?: number; sheen?: string; nrm?: number;
};
/** the material of each kind of part (literal colours are allowed in a ricks video's own files, DESIGN 13 g2); `rough` scales the map's roughness */
export const MAT: Record<string, Mat> = {
  "vat__steel": { color: "#e4e9ef", metal: 0.92, fin: "brushed", rep: [3, 3], env: 2.6 }, "vat__band": { color: "#a9b2bc", metal: 0.92, fin: "brushed", rep: [4, 4], env: 2.4 },
  "vat__handle": { color: "#c3cbd4", metal: 0.92, fin: "brushed", rep: [6, 6], env: 2.4 }, "vat__rivet": { color: "#cfd6de", metal: 0.95, fin: "chrome", rep: [8, 8], env: 2.6 },
  "ember__plastic": { color: "#34b868", fin: "plastic", rep: [2, 2], clear: 0.35 }, "ember__rib": { color: "#2b9f58", fin: "plastic", rep: [2, 2], clear: 0.35 },
  "ember__wire": { color: "#a3aeb8", metal: 0.9, fin: "brushed", rep: [8, 8], env: 2.4 }, "ember__grip": { color: "#2e3138", fin: "plastic", rep: [6, 6], clear: 0.3 },
  "gayung__plastic": { color: "#ff6a9a", fin: "plastic", rep: [3, 3], clear: 0.45 }, "gayung__grip": { color: "#ff6a9a", fin: "plastic", rep: [3, 3], clear: 0.45 },
  "keran__chrome": { color: "#eef2f6", metal: 1, fin: "chrome", rep: [4, 4], env: 3 }, "keran__lever": { color: "#e8453c", fin: "plastic", rep: [4, 4], clear: 0.6 },
  "cetak__wood": { color: "#e6ae6c", rough: 0.85, ph: "wood", rep: [2, 2] }, "cetak__slat": { color: "#cc8c46", rough: 0.9, ph: "wood", rep: [2, 1] },
  "cetak__lid": { color: "#ecb87a", rough: 0.85, ph: "wood", rep: [2, 2] },
  "cetak__cloth": { color: "#fdfaf2", ph: "fabric", rep: [3, 3], sheen: "#ffffff" }, "cetak__stone": { color: "#a39d93", ph: "concrete", rep: [1, 1] },
  "drum__blue": { color: "#2370de", fin: "plastic", rep: [2, 2], clear: 0.5 }, "drum__cap": { color: "#2370de", fin: "plastic", rep: [3, 3], clear: 0.5 },
  "kayu__log": { color: "#b57c48", ph: "wood", rep: [3, 1] },
  "lampu__enamel": { color: "#2a9c68", metal: 0.1, fin: "enamel", rep: [4, 4], clear: 1 }, "lampu__white": { color: "#fbf8ef", fin: "enamel", rep: [4, 4], clear: 1 }, "lampu__socket": { color: "#1e1e24", fin: "plastic", rep: [8, 8], clear: 0.4 }, "lampu__cord": { color: "#26262e", fin: "cord", rep: [6, 6] },
  "lampu__bulb": { color: "#fff4c8", emissive: "#ffe9a0" },
  "nampan__wood": { color: "#f2c084", rough: 0.85, ph: "wood", rep: [3, 2] },
  "giling__frame": { color: "#3a5878", metal: 0.4, fin: "paint", rep: [3, 3], clear: 0.7 }, "giling__steel": { color: "#d3d9df", metal: 0.92, fin: "brushed", rep: [3, 3], env: 2.6 },
  "giling__motor": { color: "#2c9464", metal: 0.3, fin: "paint", rep: [3, 3], clear: 0.8 }, "giling__belt": { color: "#25262c", fin: "rubber", rep: [6, 6] },
  "mobil__body": { color: "#2f80dc", metal: 0.45, fin: "paint", rep: [2, 2], clear: 1, env: 1.6 }, "mobil__rail": { color: "#2f80dc", metal: 0.45, fin: "paint", rep: [2, 2], clear: 1, env: 1.6 },
  "mobil__glass": { color: "#bfe6fa", metal: 0.1, rough: 0.05, opacity: 0.6, clear: 1, env: 2 },
  "mobil__frame": { color: "#2a2d36", metal: 0.5, fin: "paint", rep: [3, 3], clear: 0.4 }, "mobil__tyre": { color: "#2a2c32", fin: "rubber", rep: [3, 3] },
  "mobil__hub": { color: "#d3d9df", metal: 0.92, fin: "brushed", rep: [6, 6], env: 2.6 }, "mobil__chrome": { color: "#eef2f6", metal: 1, fin: "chrome", rep: [3, 3], env: 3 },
  "mobil__lamp": { color: "#fff6d0", emissive: "#fff0b0" }, "mobil__tail": { color: "#d8322c", fin: "plastic", rep: [6, 6], clear: 1 },
  "kayu__end": { color: "#e8b47c", ph: "wood", rep: [9, 9] }, "nampan__nail": { color: "#9aa4ad", metal: 0.9, fin: "brushed", rep: [8, 8], env: 2 },
  "giling__bolt": { color: "#c9d0d8", metal: 0.9, fin: "chrome", rep: [8, 8], env: 2.4 },
  // the workshop and the houses (ian 2026-12-05: "lanjut ke tembok dan objek besar lainnya juga"): rep is repeats per metre (a brick course about 8 cm)
  "dapur__brick": { color: "#e8875a", ph: "brick", rep: [0.9, 1.3] }, "dapur__cap": { color: "#e9e2d6", ph: "concrete", rep: [1, 1] },
  "dapur__soot": { color: "#1b1414", rough: 0.95 }, "dapur__iron": { color: "#34363d", metal: 0.7, fin: "paint", rep: [4, 4] },
  "dinding__brick": { color: "#f0946a", ph: "brick", rep: [0.9, 1.3] }, "dinding__trim": { color: "#ece6da", ph: "concrete", rep: [1, 1] },
  "dinding__roster": { color: "#f4efe6", ph: "concrete", rep: [2, 2] },
  "sisi__plaster": { color: "#fff1c9", ph: "plaster", rep: [0.5, 0.5] }, "sisi__trim": { color: "#ece6da", ph: "concrete", rep: [1, 1] },
  "sisi__frame": { color: "#a87444", ph: "wood", rep: [2, 2] }, "sisi__bar": { color: "#2a2d36", metal: 0.6, fin: "paint", rep: [6, 6] },
  "tiang__wood": { color: "#9a6a3e", ph: "wood", rep: [2, 1] }, "tiang__stone": { color: "#a39d93", ph: "concrete", rep: [2, 2] },
  "atap__tile": { color: "#e0613a", ph: "roof", rep: [0.55, 0.77] }, "atap__rafter": { color: "#a87444", ph: "wood", rep: [2, 2] },
  "rak__wood": { color: "#c98a44", ph: "wood", rep: [2, 2] }, "rak__post": { color: "#8a5a2b", ph: "wood", rep: [2, 2] },
  "meja__wood": { color: "#d99a58", ph: "wood", rep: [2, 2] }, "meja__leg": { color: "#8a5a2b", ph: "wood", rep: [2, 2] },
  "papan__wood": { color: "#7a5232", ph: "wood", rep: [2, 2] }, "papan__hook": { color: "#9aa4ad", metal: 0.9, fin: "brushed", rep: [8, 8], env: 2 },
};
for (const h of ["rumahA", "rumahC", "rumahD"]) Object.assign(MAT, {   // the houses round the workshop: the wall and roof colours come from each one's tint
  [`${h}__wall`]: { color: "#f6d7a7", ph: "plaster", rep: [0.4, 0.4] }, [`${h}__trim`]: { color: "#fdfbf3", fin: "paint", rep: [2, 2], clear: 0.3 },
  [`${h}__glass`]: { color: "#2a3b55", metal: 0.4, rough: 0.12, clear: 1, env: 2 }, [`${h}__door`]: { color: "#b9764a", ph: "wood", rep: [2, 2] },
  [`${h}__roof`]: { color: "#e0613a", ph: "roof", rep: [0.6, 0.6] },
});
/** props that stand on something get a contact shadow and the occlusion near their foot (the hanging lamp, the wall tap and the dipper in a hand do not) */
const STANDS = new Set(["vat", "ember", "cetak", "drum", "kayu", "giling", "mobil", "nampan", "dapur", "dinding", "sisi", "tiang", "rak", "meja", "rumahA", "rumahC", "rumahD"]);
// stacked trays, pots sunk in the stove, walls and houses: occlusion only, no blob
const NO_BLOB = new Set(["nampan", "vat", "dapur", "dinding", "sisi", "tiang", "rumahA", "rumahC", "rumahD"]);

const bytes = (b64: string) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0)).buffer;
const Q = 65535;
/** the box of a whole prop (all its parts), from the quantisation ranges */
const BOX = new Map<string, { min: P3; max: P3 }>();
function propBox(prop: string) {
  const hit = BOX.get(prop); if (hit) return hit;
  const min: P3 = [Infinity, Infinity, Infinity], max: P3 = [-Infinity, -Infinity, -Infinity];
  for (const [n, f] of Object.entries(FORMA)) if (n.startsWith(prop + "__")) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], f.o[k]); max[k] = Math.max(max[k], f.o[k] + Q * f.s[k]); }
  const b = { min, max }; BOX.set(prop, b); return b;
}
const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

const GEO = new Map<string, THREE.BufferGeometry>();
/** the geometry of one forma part with UVs and vertex shading (built once per process) */
export function formaGeo(name: string): THREE.BufferGeometry {
  const hit = GEO.get(name); if (hit) return hit;
  const f = FORMA[name]; if (!f) throw new Error(`forma part ${name} is not in forma.ts`);
  const q = new Uint16Array(bytes(f.p)), pos = new Float32Array(q.length);
  for (let i = 0; i < q.length; i++) pos[i] = f.o[i % 3] + q[i] * f.s[i % 3];
  const all = new Uint16Array(bytes(f.i)), keep: number[] = [];
  for (let t = 0; t < all.length; t += 3) {   // drop zero-area triangles (forma booleans leave some): their NaN normal, once a pixel hits one, spreads through bloom and DOF and blanks the frame
    const [a, b, c] = [all[t], all[t + 1], all[t + 2]].map((k) => new THREE.Vector3(pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]));
    if (b.clone().sub(a).cross(c.clone().sub(a)).lengthSq() > 1e-14) keep.push(all[t], all[t + 1], all[t + 2]);
  }
  const idx = new Uint16Array(keep), g0 = new THREE.BufferGeometry();
  g0.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g0.setIndex(new THREE.BufferAttribute(idx, 1)); g0.computeVertexNormals();
  // cavity: the mean cosine between a vertex's normal and the edges to its neighbours (> 0 a fold, < 0 an edge)
  const nv = pos.length / 3, nrm = g0.getAttribute("normal").array as Float32Array, acc = new Float32Array(nv), cnt = new Uint16Array(nv);
  const edge = (a: number, b: number) => {
    const dx = pos[3 * b] - pos[3 * a], dy = pos[3 * b + 1] - pos[3 * a + 1], dz = pos[3 * b + 2] - pos[3 * a + 2], l = Math.hypot(dx, dy, dz);
    if (l < 1e-6) return; acc[a] += (nrm[3 * a] * dx + nrm[3 * a + 1] * dy + nrm[3 * a + 2] * dz) / l; cnt[a]++;
  };
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; edge(a, b); edge(a, c); edge(b, a); edge(b, c); edge(c, a); edge(c, b); }
  const prop = name.split("__")[0], box = propBox(prop), foot = STANDS.has(prop), hgt = box.max[1] - box.min[1];
  const shade = new Float32Array(nv);
  for (let v = 0; v < nv; v++) {
    const c = cnt[v] ? acc[v] / cnt[v] : 0, cav = Math.min(1.12, Math.max(0.5, 1 - 1.1 * Math.max(0, c) + 0.3 * Math.max(0, -c)));
    const ground = foot ? 0.68 + 0.32 * smooth(0, Math.min(0.35, Math.max(0.12, 0.3 * hgt)), pos[3 * v + 1] - box.min[1]) : 1;   // a wall darkens only its foot
    shade[v] = cav * ground;
  }
  const g = toCreasedNormals(g0, (34 * Math.PI) / 180);   // un-indexed: its vertex k is the old vertex idx[k]
  const P = g.getAttribute("position"), N = g.getAttribute("normal"), uv = new Float32Array(P.count * 2), col = new Float32Array(P.count * 3);
  for (let i = 0; i < P.count; i++) {   // box projection: each face takes the plane it faces most
    const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i)), az = Math.abs(N.getZ(i));
    const [u, v] = ax >= ay && ax >= az ? [P.getZ(i), P.getY(i)] : ay >= az ? [P.getX(i), P.getZ(i)] : [P.getX(i), P.getY(i)];
    uv[2 * i] = u; uv[2 * i + 1] = v;
    const s = shade[idx[i]]; col[3 * i] = col[3 * i + 1] = col[3 * i + 2] = s;
  }
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeBoundingSphere();
  GEO.set(name, g); return g;
}

/** the maps of a part's surface, repeated rep times per metre (cloned per repeat, cached) */
const MAPS = new Map<string, { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture } | null>();
function partMaps(m: Mat) {
  const key = `${m.ph ?? m.fin ?? "-"}:${m.rep?.join("x") ?? "1x1"}`, hit = MAPS.get(key); if (hit !== undefined) return hit;
  const src = m.ph ? materialMaps(m.ph) : m.fin ? finishMaps(m.fin) : null, rep = m.rep ?? [1, 1];
  const r = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(rep[0], rep[1]); c.needsUpdate = true; return c; };
  const out = src && { map: r(src.map), normalMap: r(src.normalMap), roughnessMap: r(src.roughnessMap) };
  MAPS.set(key, out); return out;
}

/** how much each finish's relief shows: a clean product, so the peel and the grain are only seen in a highlight, the brushing as a fine sheen */
const NRM: Record<string, number> = { brushed: 0.12, chrome: 0.05, plastic: 0.1, paint: 0.06, enamel: 0.08, rubber: 0.9, cord: 0.6 };

const PartMesh: React.FC<{ name: string; tint?: string }> = ({ name, tint }) => {
  const geo = useMemo(() => formaGeo(name), [name]);
  const m = MAT[name] ?? { color: "#ff00ff" }, color = tint ?? m.color, maps = partMaps(m);
  const common = {
    metalness: m.metal ?? 0, roughness: maps ? (m.rough ?? 1) : (m.rough ?? 0.5), vertexColors: true, envMapIntensity: m.env ?? 1,
    map: maps?.map, normalMap: maps?.normalMap, roughnessMap: maps?.roughnessMap, normalScale: new THREE.Vector2(m.nrm ?? NRM[m.fin ?? "-"] ?? 1, m.nrm ?? NRM[m.fin ?? "-"] ?? 1),
    emissive: m.emissive ?? "#000000", emissiveIntensity: m.emissive ? 1.4 : 0, transparent: !!m.opacity, opacity: m.opacity ?? 1,
  };
  const mat = (side: THREE.Side, c = color) => m.clear || m.sheen
    ? <meshPhysicalMaterial {...common} color={c} side={side} clearcoat={m.clear ?? 0} clearcoatRoughness={0.08} sheen={m.sheen ? 0.6 : 0} sheenColor={m.sheen ?? "#000000"} sheenRoughness={0.6} />
    : <meshStandardMaterial {...common} color={c} side={side} />;
  return m.inner
    ? <><mesh geometry={geo} castShadow receiveShadow>{mat(THREE.FrontSide)}</mesh><mesh geometry={geo} receiveShadow>{mat(THREE.BackSide, m.inner)}</mesh></>
    : <mesh geometry={geo} castShadow={!m.opacity} receiveShadow>{mat(THREE.FrontSide)}</mesh>;   // forma parts are closed: front faces only, so a camera inside a house or wall sees through it as the kit's boxes do
};

/** the soft shadow on the ground under a standing prop */
const Contact: React.FC<{ prop: string }> = ({ prop }) => {
  const b = propBox(prop), w = (b.max[0] - b.min[0]) * 1.3, d = (b.max[2] - b.min[2]) * 1.3;
  return (
    <mesh position={[(b.min[0] + b.max[0]) / 2, b.min[1] + 0.004, (b.min[2] + b.max[2]) / 2]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
      <planeGeometry args={[w, d]} />
      <meshBasicMaterial map={contactMap()} color="#000000" transparent opacity={0.42} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
    </mesh>
  );
};

/** one forma prop: every part whose name starts with `prop__`; `tint` recolours parts by kind (e.g. { plastic: "#ffd447" }) */
export const Forma: React.FC<{ prop: string; pos?: P3; rot?: P3; scale?: number | P3; tint?: Record<string, string>; only?: string[] }> = ({ prop, pos, rot, scale, tint, only }) => {
  const names = useMemo(() => Object.keys(FORMA).filter((n) => n.startsWith(prop + "__") && (!only || only.includes(n.slice(prop.length + 2)))), [prop, only?.join()]);
  return (
    <group position={pos} rotation={rot} scale={scale}>
      {names.map((n) => <PartMesh key={n} name={n} tint={tint?.[n.slice(prop.length + 2)]} />)}
      {STANDS.has(prop) && !NO_BLOB.has(prop) && <Contact prop={prop} />}
    </group>
  );
};
