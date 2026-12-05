/* B112: MADE props, the default way to model a ricks3 prop or a big object (a pot, a stove, a lamp, a wall, a house) with three.js geometry written in code
   (B105: nothing loaded, so it works in any checkout and in the AI-chat skill zips). A prop is a few named PARTS, each part a three.js geometry (LatheGeometry,
   TubeGeometry, ExtrudeGeometry with holes, RoundedBoxGeometry, SphereGeometry, or several merged) in the prop's own metres, foot at y 0, and a MATERIAL per
   part (MadeMat: a proctex kind `ph` for wood, cloth, stone, brick, roof, plaster, or a finish `fin` from finish.ts for made things: brushed steel, chrome,
   plastic, rubber, paint, enamel, cord; clear coat, sheen, room reflection). The kit shades every part the same way (the B108 look, first made for the forma
   props of the tahu video): zero-area triangles dropped (B110: their NaN normal blanks the frame through the post passes), each vertex darkened by its own
   cavity (folds darker, edges catch light) and by its height over the prop's foot (a standing prop's soft occlusion near the ground), creased normals (smooth
   under 34 degrees, hard above), box-projected UVs in metres (a map's `rep` is repeats per metre), and a soft contact shadow under a standing prop.
   Builders below (lathe, tube, ext, rbox, archPts, rect, weld, flip) keep a part short; madeExample.tsx is the worked example (a steel pot, a brick stove). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries, mergeVertices, toCreasedNormals } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { materialMaps } from "./proctex.ts";
import { contactMap, finishMaps, type Finish } from "./finish.ts";
import type { Sdf } from "./sdf.ts";

type P3 = [number, number, number];
export type Box = { min: P3; max: P3 };

/** a part's material: `color` (tinted by the map), `ph` (proctex kind) or `fin` (finish), `rep` repeats per metre, `metal`, `rough` (scales the map's roughness),
    `clear` (clear coat 0..1: paint, enamel, plastic), `env` (room reflection, metals 2 to 3), `sheen` (cloth), `emissive` (a bulb, a lamp), `opacity` (glass),
    `inner` (an open shade or bowl: the inside's colour), `nrm` (relief strength, else the finish's own) */
export type MadeMat = {
  color: string; metal?: number; rough?: number; ph?: string; fin?: Finish; rep?: [number, number]; clear?: number; env?: number; inner?: string;
  emissive?: string; opacity?: number; sheen?: string; nrm?: number;
};

const smooth = (a: number, b: number, x: number) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };

/** a part's shaded geometry from positions and triangles: `box` is the whole prop's box (for the foot occlusion), `stands` = it stands on something,
    `sdf` = a sculpted part's distance function (sdf.ts), which gives its exact normals and occlusion */
export function madeGeometry(pos: Float32Array, tris: ArrayLike<number>, opt: { box: Box; stands: boolean; sdf?: Sdf }): THREE.BufferGeometry {
  const keep: number[] = [];
  for (let t = 0; t < tris.length; t += 3) {   // drop zero-area triangles (B110): their NaN normal, once a pixel hits one, spreads through bloom and DOF and blanks the frame
    const [a, b, c] = [tris[t], tris[t + 1], tris[t + 2]].map((k) => new THREE.Vector3(pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]));
    if (b.clone().sub(a).cross(c.clone().sub(a)).lengthSq() > 1e-14) keep.push(tris[t], tris[t + 1], tris[t + 2]);
  }
  const idx = new Uint32Array(keep), g0 = new THREE.BufferGeometry();
  if (opt.sdf) return sculptedGeometry(pos, idx, opt.sdf, opt.box, opt.stands);
  g0.setAttribute("position", new THREE.BufferAttribute(pos, 3)); g0.setIndex(new THREE.BufferAttribute(idx, 1)); g0.computeVertexNormals();
  // cavity: the mean cosine between a vertex's normal and the edges to its neighbours (> 0 a fold, < 0 an edge)
  const nv = pos.length / 3, nrm = g0.getAttribute("normal").array as Float32Array, acc = new Float32Array(nv), cnt = new Uint16Array(nv);
  const edge = (a: number, b: number) => {
    const dx = pos[3 * b] - pos[3 * a], dy = pos[3 * b + 1] - pos[3 * a + 1], dz = pos[3 * b + 2] - pos[3 * a + 2], l = Math.hypot(dx, dy, dz);
    if (l < 1e-6) return; acc[a] += (nrm[3 * a] * dx + nrm[3 * a + 1] * dy + nrm[3 * a + 2] * dz) / l; cnt[a]++;
  };
  for (let t = 0; t < idx.length; t += 3) { const a = idx[t], b = idx[t + 1], c = idx[t + 2]; edge(a, b); edge(a, c); edge(b, a); edge(b, c); edge(c, a); edge(c, b); }
  const { box, stands } = opt, hgt = box.max[1] - box.min[1], shade = new Float32Array(nv);
  for (let v = 0; v < nv; v++) {
    const c = cnt[v] ? acc[v] / cnt[v] : 0, cav = Math.min(1.12, Math.max(0.5, 1 - 1.1 * Math.max(0, c) + 0.3 * Math.max(0, -c)));
    const ground = stands ? 0.68 + 0.32 * smooth(0, Math.min(0.35, Math.max(0.12, 0.3 * hgt)), pos[3 * v + 1] - box.min[1]) : 1;   // a wall darkens only its foot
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
  return g;
}

/** B113 a sculpted part: the mesher's triangles are uneven, so the normals and the cavity come from the distance function itself (its gradient, and how
    much of a short walk out along the normal is still near the shape), smooth everywhere; UVs by each face's own plane, as above */
function sculptedGeometry(pos: Float32Array, idx: Uint32Array, f: Sdf, box: Box, stands: boolean): THREE.BufferGeometry {
  const nv = pos.length / 3, nrm = new Float32Array(nv * 3), shade = new Float32Array(nv), e = 1e-4;
  const size = Math.max(box.max[0] - box.min[0], box.max[1] - box.min[1], box.max[2] - box.min[2]), step = 0.02 * size, hgt = box.max[1] - box.min[1];
  for (let v = 0; v < nv; v++) {
    const x = pos[3 * v], y = pos[3 * v + 1], z = pos[3 * v + 2];
    let gx = f(x + e, y, z) - f(x - e, y, z), gy = f(x, y + e, z) - f(x, y - e, z), gz = f(x, y, z + e) - f(x, y, z - e);
    const l = Math.hypot(gx, gy, gz) || 1; gx /= l; gy /= l; gz /= l; nrm[3 * v] = gx; nrm[3 * v + 1] = gy; nrm[3 * v + 2] = gz;
    let occ = 0;
    for (let i = 1; i <= 4; i++) { const d = i * step; occ += Math.max(0, d - f(x + gx * d, y + gy * d, z + gz * d)) / d / 2 ** i; }
    const ground = stands ? 0.68 + 0.32 * smooth(0, Math.min(0.35, Math.max(0.12, 0.3 * hgt)), y - box.min[1]) : 1;
    shade[v] = Math.min(1.05, Math.max(0.5, 1.05 - 1.1 * occ)) * ground;
  }
  const n = idx.length, P = new Float32Array(n * 3), N = new Float32Array(n * 3), uv = new Float32Array(n * 2), col = new Float32Array(n * 3);
  for (let t = 0; t < n; t += 3) {
    const [a, b, c] = [idx[t], idx[t + 1], idx[t + 2]], ax = Math.abs(nrm[3 * a] + nrm[3 * b] + nrm[3 * c]), ay = Math.abs(nrm[3 * a + 1] + nrm[3 * b + 1] + nrm[3 * c + 1]), az = Math.abs(nrm[3 * a + 2] + nrm[3 * b + 2] + nrm[3 * c + 2]);
    [a, b, c].forEach((k, j) => {
      const o = t + j; P.set(pos.subarray(3 * k, 3 * k + 3), 3 * o); N.set(nrm.subarray(3 * k, 3 * k + 3), 3 * o); col.fill(shade[k], 3 * o, 3 * o + 3);
      const [px, py, pz] = [pos[3 * k], pos[3 * k + 1], pos[3 * k + 2]], [u, w] = ax >= ay && ax >= az ? [pz, py] : ay >= az ? [px, pz] : [px, py];
      uv[2 * o] = u; uv[2 * o + 1] = w;
    });
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute("position", new THREE.BufferAttribute(P, 3)); g.setAttribute("normal", new THREE.BufferAttribute(N, 3));
  g.setAttribute("uv", new THREE.BufferAttribute(uv, 2)); g.setAttribute("color", new THREE.BufferAttribute(col, 3)); g.computeBoundingSphere();
  return g;
}

/** the maps of a part's surface, repeated rep times per metre (cloned per repeat, cached) */
const MAPS = new Map<string, { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture } | null>();
function madeMaps(m: MadeMat) {
  const key = `${m.ph ?? m.fin ?? "-"}:${m.rep?.join("x") ?? "1x1"}`, hit = MAPS.get(key); if (hit !== undefined) return hit;
  const src = m.ph ? materialMaps(m.ph) : m.fin ? finishMaps(m.fin) : null, rep = m.rep ?? [1, 1];
  const r = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(rep[0], rep[1]); c.needsUpdate = true; return c; };
  const out = src && { map: r(src.map), normalMap: r(src.normalMap), roughnessMap: r(src.roughnessMap) };
  MAPS.set(key, out); return out;
}

/** how much each finish's relief shows: a clean product, so the peel and the grain are only seen in a highlight, the brushing as a fine sheen */
const NRM: Record<string, number> = { brushed: 0.12, chrome: 0.05, plastic: 0.1, paint: 0.06, enamel: 0.08, rubber: 0.9, cord: 0.6 };

/** one shaded part: front faces only (a made part is closed, so a camera inside a house or wall sees through it as the kit's boxes do); an `inner` part
    also draws its back faces in the inner colour */
export const MadeMesh: React.FC<{ geo: THREE.BufferGeometry; mat?: MadeMat; tint?: string }> = ({ geo, mat, tint }) => {
  const m = mat ?? { color: "#ff00ff" }, color = tint ?? m.color, maps = madeMaps(m);
  const common = {
    metalness: m.metal ?? 0, roughness: maps ? (m.rough ?? 1) : (m.rough ?? 0.5), vertexColors: true, envMapIntensity: m.env ?? 1,
    map: maps?.map, normalMap: maps?.normalMap, roughnessMap: maps?.roughnessMap, normalScale: new THREE.Vector2(m.nrm ?? NRM[m.fin ?? "-"] ?? 1, m.nrm ?? NRM[m.fin ?? "-"] ?? 1),
    emissive: m.emissive ?? "#000000", emissiveIntensity: m.emissive ? 1.4 : 0, transparent: !!m.opacity, opacity: m.opacity ?? 1,
  };
  const material = (side: THREE.Side, c = color) => m.clear || m.sheen
    ? <meshPhysicalMaterial {...common} color={c} side={side} clearcoat={m.clear ?? 0} clearcoatRoughness={0.08} sheen={m.sheen ? 0.6 : 0} sheenColor={m.sheen ?? "#000000"} sheenRoughness={0.6} />
    : <meshStandardMaterial {...common} color={c} side={side} />;
  return m.inner
    ? <><mesh geometry={geo} castShadow receiveShadow>{material(THREE.FrontSide)}</mesh><mesh geometry={geo} receiveShadow>{material(THREE.BackSide, m.inner)}</mesh></>
    : <mesh geometry={geo} castShadow={!m.opacity} receiveShadow>{material(THREE.FrontSide)}</mesh>;
};

/** the soft shadow on the ground under a standing prop's box */
export const ContactShadow: React.FC<{ box: Box }> = ({ box: b }) => (
  <mesh position={[(b.min[0] + b.max[0]) / 2, b.min[1] + 0.004, (b.min[2] + b.max[2]) / 2]} rotation={[-Math.PI / 2, 0, 0]} renderOrder={1}>
    <planeGeometry args={[(b.max[0] - b.min[0]) * 1.3, (b.max[2] - b.min[2]) * 1.3]} />
    <meshBasicMaterial map={contactMap()} color="#000000" transparent opacity={0.42} depthWrite={false} polygonOffset polygonOffsetFactor={-2} />
  </mesh>
);

// ---- builders: each returns a plain three.js geometry in metres ----
/** position only and un-indexed, so parts of any builder merge */
const bare = (g: THREE.BufferGeometry) => { const n = g.index ? g.toNonIndexed() : g.clone(); for (const k of Object.keys(n.attributes)) if (k !== "position") n.deleteAttribute(k); return n; };
/** several geometries as one part, welded to an indexed mesh (the cavity shading needs shared vertices) */
export const weld = (gs: THREE.BufferGeometry | THREE.BufferGeometry[]) => mergeVertices(mergeGeometries((Array.isArray(gs) ? gs : [gs]).map(bare)), 1e-5);
/** the same faces turned inside out: the inside of a tunnel, a mouth, a bowl seen from within */
export const flip = (g: THREE.BufferGeometry) => { const n = bare(g), p = n.getAttribute("position") as THREE.BufferAttribute; for (let i = 0; i < p.count; i += 3) { const x = p.getX(i + 1), y = p.getY(i + 1), z = p.getZ(i + 1); p.setXYZ(i + 1, p.getX(i + 2), p.getY(i + 2), p.getZ(i + 2)); p.setXYZ(i + 2, x, y, z); } return n; };
/** a profile [radius, height][] turned round the y axis: pots, kettles, jars, bottles, bowls, cups, lamp shades, knobs, posts */
export const lathe = (pts: [number, number][], seg = 96) => new THREE.LatheGeometry(pts.map(([r, y]) => new THREE.Vector2(r, y)), seg);
/** a round tube through points: handles, spouts, cords, rails, pipes, frames */
export const tube = (pts: P3[], r: number, closed = false, radial = 16) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.map((p) => new THREE.Vector3(...p)), closed), Math.max(24, pts.length * 12), r, radial, closed);
/** a flat outline (a Shape, holes allowed) given a depth along +z from z 0, with rounded edges: a stove front with its mouths, a cap with pot holes, a sign, a frame */
export const ext = (s: THREE.Shape, depth: number, bevel = 0) => new THREE.ExtrudeGeometry(s, { depth, curveSegments: 24, bevelEnabled: bevel > 0, bevelSize: bevel, bevelThickness: bevel, bevelSegments: 3 });
/** a box with rounded edges, centred: counters, boards, doors, a chimney */
export const rbox = (w: number, h: number, d: number, r = 0.02) => new RoundedBoxGeometry(w, h, d, 2, r);
/** a rectangle as a Shape (add holes with shape.holes.push) */
export const rect = (x0: number, y0: number, x1: number, y1: number) => { const s = new THREE.Shape(); s.moveTo(x0, y0); s.lineTo(x1, y0); s.lineTo(x1, y1); s.lineTo(x0, y1); s.closePath(); return s; };
/** an arch's outline from the left foot of its curve to the right: straight sides up to `spring`, then half an ellipse of `rise` */
export const archPts = (cx: number, hw: number, spring: number, rise: number, n = 24): [number, number][] =>
  Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI - (Math.PI * i) / n; return [cx + hw * Math.cos(a), spring + rise * Math.sin(a)] as [number, number]; });

// ---- a whole prop ----
export type MadeParts = Record<string, THREE.BufferGeometry | THREE.BufferGeometry[]>;
type Built = { geos: Record<string, THREE.BufferGeometry>; box: Box };
const BUILT = new Map<string, Built>();
/** a prop's parts built and shaded once per process, by id (the build runs on the first frame only) */
export function madeProp(id: string, build: () => MadeParts, stands: boolean): Built {
  const hit = BUILT.get(id); if (hit) return hit;
  // a sculpted part (sdf.ts) comes welded and keeps its distance function; the rest are welded here
  const welded = Object.entries(build()).map(([k, g]) => [k, !Array.isArray(g) && g.userData.sdf ? g : weld(g)] as const);
  const bb = new THREE.Box3(); for (const [, g] of welded) { g.computeBoundingBox(); bb.union(g.boundingBox!); }
  const box: Box = { min: bb.min.toArray() as P3, max: bb.max.toArray() as P3 };
  const geos = Object.fromEntries(welded.map(([k, g]) => [k, madeGeometry(new Float32Array(g.getAttribute("position").array), g.index!.array, { box, stands, sdf: g.userData.sdf })]));
  const out = { geos, box }; BUILT.set(id, out); return out;
}

/** one made prop: `id` names it (one build per id), `parts` builds its named parts, `mat` gives each part's material; `stands` (default true) = it stands on
    something (occlusion at the foot and a contact shadow; `blob={false}` keeps the occlusion without the shadow: a pot sunk in a stove, stacked trays, a wall);
    `tint` recolours parts by name, `only` keeps some parts */
export const Made: React.FC<{
  id: string; parts: () => MadeParts; mat: Record<string, MadeMat>; stands?: boolean; blob?: boolean;
  pos?: P3; rot?: P3; scale?: number | P3; tint?: Record<string, string>; only?: string[];
}> = ({ id, parts, mat, stands = true, blob = true, pos, rot, scale, tint, only }) => {
  const p = useMemo(() => madeProp(id, parts, stands), [id]);
  return (
    <group position={pos} rotation={rot} scale={scale}>
      {Object.entries(p.geos).filter(([k]) => !only || only.includes(k)).map(([k, g]) => <MadeMesh key={k} geo={g} mat={mat[k]} tint={tint?.[k]} />)}
      {stands && blob && <ContactShadow box={p.box} />}
    </group>
  );
};
