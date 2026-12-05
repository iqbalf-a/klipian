/* The forma props of this video (forma.ts, modelled with the forma MCP before B112) as three.js meshes: each part's quantised positions and triangles are
   decoded here and shaded by the kit (src/ricks3/made.tsx: cavity and foot occlusion, creased normals, box UVs, finishes, contact shadow, B108/B112), the
   same way a made prop is. A part's material comes from its name `prop__kind` (MAT below). Pure: no file is loaded. A new video writes its props with
   made.tsx's builders instead (B112); forma stays optional. */
import React, { useMemo } from "react";
import type * as THREE from "three";
import { ContactShadow, MadeMesh, madeGeometry, type Box, type MadeMat } from "../../src/ricks3/made.tsx";
import { FORMA } from "./forma.ts";
type P3 = [number, number, number];

/** the material of each kind of part (literal colours are allowed in a ricks video's own files, DESIGN 13 g2); `rough` scales the map's roughness */
export const MAT: Record<string, MadeMat> = {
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
const BOX = new Map<string, Box>();
function propBox(prop: string) {
  const hit = BOX.get(prop); if (hit) return hit;
  const min: P3 = [Infinity, Infinity, Infinity], max: P3 = [-Infinity, -Infinity, -Infinity];
  for (const [n, f] of Object.entries(FORMA)) if (n.startsWith(prop + "__")) for (let k = 0; k < 3; k++) { min[k] = Math.min(min[k], f.o[k]); max[k] = Math.max(max[k], f.o[k] + Q * f.s[k]); }
  const b = { min, max }; BOX.set(prop, b); return b;
}

const GEO = new Map<string, THREE.BufferGeometry>();
/** the shaded geometry of one forma part (built once per process) */
export function formaGeo(name: string): THREE.BufferGeometry {
  const hit = GEO.get(name); if (hit) return hit;
  const f = FORMA[name]; if (!f) throw new Error(`forma part ${name} is not in forma.ts`);
  const q = new Uint16Array(bytes(f.p)), pos = new Float32Array(q.length);
  for (let i = 0; i < q.length; i++) pos[i] = f.o[i % 3] + q[i] * f.s[i % 3];
  const prop = name.split("__")[0], g = madeGeometry(pos, new Uint16Array(bytes(f.i)), { box: propBox(prop), stands: STANDS.has(prop) });
  GEO.set(name, g); return g;
}

/** one forma prop: every part whose name starts with `prop__`; `tint` recolours parts by kind (e.g. { plastic: "#ffd447" }) */
export const Forma: React.FC<{ prop: string; pos?: P3; rot?: P3; scale?: number | P3; tint?: Record<string, string>; only?: string[] }> = ({ prop, pos, rot, scale, tint, only }) => {
  const names = useMemo(() => Object.keys(FORMA).filter((n) => n.startsWith(prop + "__") && (!only || only.includes(n.slice(prop.length + 2)))), [prop, only?.join()]);
  return (
    <group position={pos} rotation={rot} scale={scale}>
      {names.map((n) => <MadeMesh key={n} geo={formaGeo(n)} mat={MAT[n]} tint={tint?.[n.slice(prop.length + 2)]} />)}
      {STANDS.has(prop) && !NO_BLOB.has(prop) && <ContactShadow box={propBox(prop)} />}
    </group>
  );
};
