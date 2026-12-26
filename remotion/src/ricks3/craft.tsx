/* B184: draws what craftgeo.ts builds, with a painted surface. <Craft id kind parts={() => craft([...])} /> */
import React, { useMemo } from "react";
import * as THREE from "three";
import type { Kind } from "./craftgeo.ts";
import { useDeep } from "./pbr.tsx";
export { bar, block, craft, noise3, round, warp, type Kind, type Piece } from "./craftgeo.ts";

type P3 = [number, number, number];
/** the painted surface: two-tone brush strokes and a real relief from the same strokes, in each piece's own space */
function paintMaterial(rough: number, metal: number, strokes: number, broad = false) {
  const m = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: rough, metalness: metal });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aP; varying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = aP;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>
      varying vec3 vP;
      float h3(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
      float n3(vec3 p){ vec3 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
      float stroke(vec3 p){ return ${broad ? ".72*n3(p*.4) + .28*n3(p*.84+7.)" : ".6*n3(p) + .28*n3(p*2.3+7.) + .12*n3(p*5.1+3.)"}; }`)
      .replace("#include <color_fragment>", `#include <color_fragment>
      float st = stroke(vP); diffuseColor.rgb *= 1. + ${strokes.toFixed(2)} * (mix(st, smoothstep(.4, .58, st), .55) - .5);
      diffuseColor.rgb *= 1. - ${(strokes * 0.9).toFixed(2)} * smoothstep(.36, .26, st);`)
      .replace("#include <normal_fragment_maps>", `#include <normal_fragment_maps>
      { vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); float hx = dFdx(st), hy = dFdy(st); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float det = dot(px, r1);
        normal = normalize(abs(det) * normal - .006 * sign(det) * (hx * r1 + hy * r2)); }`);
  };
  m.customProgramCacheKey = () => `craft${strokes}${broad ? "b" : ""}`;
  return m;
}
const MAT: Partial<Record<Kind | "plaster-b" | "stone-b", THREE.Material>> = {}, BUILT = new Map<string, THREE.BufferGeometry>();
/** B210: in a deep scene walls and stone have broad patches in place of fine grain */
const matOf = (k: Kind, deep = false) => deep && (k === "plaster" || k === "stone") ? (MAT[`${k}-b`] ??= paintMaterial(0.86, 0, 0.3, true)) : (MAT[k] ??= k === "paint" ? paintMaterial(0.48, 0.1, 0.16) : k === "metal" ? paintMaterial(0.42, 0.75, 0.3) : k === "leaf" ? paintMaterial(0.7, 0, 0.3) : paintMaterial(0.86, 0, k === "stone" ? 0.3 : k === "clay" ? 0.36 : k === "plaster" ? 0.13 : 0.55));
/** one crafted part, built once per id */
export const Craft: React.FC<{ id: string; kind: Kind; parts: () => THREE.BufferGeometry; pos?: P3; rot?: P3; /** false: casts no shadow (a roof over an indoor set) */ cast?: boolean }> = ({ id, kind, parts, pos, rot, cast = true }) => {
  const g = useMemo(() => { const hit = BUILT.get(id); if (hit) return hit; const b = parts(); BUILT.set(id, b); return b; }, [id]);
  return <mesh geometry={g} material={matOf(kind, useDeep())} position={pos} rotation={rot} castShadow={cast} receiveShadow />;
};
