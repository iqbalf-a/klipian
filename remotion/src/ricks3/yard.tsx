/* B187: the open air in the painted style of craft.tsx: a lawn whose thick blades take the colour of the painted ground they grow from, and a sky with painted clouds over soft hills.
     <Lawn at={[0, 0]} r={9} clear={[[x, z, radius]]} />   blades within r of `at` (put it where the cameras look), painted ground to the horizon; no blade inside a clear circle
     <PaintedSky t={t} />                                   the dome, clouds that drift slowly, two rows of hills; draw it instead of the part "sky" (day only) */
import React, { useMemo } from "react";
import * as THREE from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";
import { BLADE } from "./underfoot.ts";
import { noise3 } from "./craftgeo.ts";
import { rnd } from "./core.ts";
import { useDeep } from "./pbr.tsx";

type P3 = [number, number, number];
type Tones = [string, string, string];
const glsl = (h: string) => { const c = new THREE.Color(h); return `vec3(${c.r.toFixed(4)},${c.g.toFixed(4)},${c.b.toFixed(4)})`; };
/** the painted green at a world spot, the same for the ground and for the blades on it */
const painted = (dark: string, mid: string, light: string) => `
  float gh(vec2 p){ vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
  float gn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(gh(i), gh(i+vec2(1,0)), f.x), mix(gh(i+vec2(0,1)), gh(i+vec2(1,1)), f.x), f.y); }
  vec3 meadow(vec2 p){ float k = .6*gn(p*.42+3.) + .4*gn(p*1.15+9.); return mix(mix(${glsl(dark)}, ${glsl(mid)}, smoothstep(.26,.46,k)), ${glsl(light)}, smoothstep(.52,.74,k)); }`;
const GREEN: Tones = ["#4f9a2e", "#74b83a", "#a3cf4a"], MEADOW = painted(...GREEN);
function groundMaterial(at: [number, number], r: number, tones: Tones = GREEN, fleck = 1) {
  const m = new THREE.MeshStandardMaterial({ roughness: 1 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG = (modelMatrix * vec4(transformed, 1.)).xz;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vG;${painted(...tones)}`).replace("#include <color_fragment>", `
      vec2 g = vG + .25 * vec2(gn(vG*1.7), gn(vG*1.7+40.)); float fine = 1. - smoothstep(.05, .5, max(fwidth(vG.x), fwidth(vG.y)) * 9.), d1 = smoothstep(.62, .72, gn(g*vec2(15.,6.))), d2 = smoothstep(.64, .74, gn(g*vec2(13.,5.)+60.));
      float under = 1. - smoothstep(${(r * 0.55).toFixed(2)}, ${r.toFixed(2)}, distance(vG, vec2(${at[0].toFixed(3)},${at[1].toFixed(3)})));
      diffuseColor.rgb = meadow(vG) * mix(.94, .66, under) * (1. + fine * ${fleck.toFixed(2)} * (.2*d1 - .22*d2));`);
  };
  m.customProgramCacheKey = () => `meadow${at}${r}${tones}${fleck}`; return m;
}
const bladeMaterial = (() => { let m: THREE.MeshStandardMaterial | undefined; return () => { if (m) return m; m = new THREE.MeshStandardMaterial({ vertexColors: true, side: THREE.DoubleSide, roughness: 0.8 });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace("#include <common>", "#include <common>\nvarying vec2 vG; varying float vT;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvG = (modelMatrix * instanceMatrix * vec4(0.,0.,0.,1.)).xz; vT = position.y;");
    s.fragmentShader = s.fragmentShader.replace("#include <common>", `#include <common>\nvarying vec2 vG; varying float vT;${MEADOW}`).replace("#include <color_fragment>", `diffuseColor.rgb = meadow(vG) * mix(.5, 1.06, smoothstep(0., .85, vT)) * (.86 + .28 * gh(floor(vG*97.))) + ${glsl("#3a3a08")} * smoothstep(.6, 1., vT);`)
      .replace("#include <normal_fragment_begin>", "vec3 normal = normalize(vNormal), nonPerturbedNormal = normal;");   // a blade's back is lit like its front
  }; m.customProgramCacheKey = () => "blade-meadow"; return m; }; })();
/** a tuft: seven thick blades fanned from one root, 1 high */
const TUFT = (() => mergeGeometries(Array.from({ length: 7 }, (_, i) => { const h = 0.6 + 0.4 * rnd(i + 3), a = i * 2.4; return BLADE.clone().applyMatrix4(new THREE.Matrix4().compose(new THREE.Vector3(Math.sin(a) * 0.22, 0, Math.cos(a) * 0.22), new THREE.Quaternion().setFromEuler(new THREE.Euler(0.35 + 0.25 * rnd(i + 20), a, 0, "YXZ")), new THREE.Vector3(0.3, h, 1))); }))!)();
{ const n = TUFT.getAttribute("normal"); for (let i = 0; i < n.count; i++) n.setXYZ(i, 0, 1, 0); }
export const Lawn: React.FC<{ at?: [number, number]; r?: number; clear?: [number, number, number][]; h?: number; seed?: number; size?: number; y?: number }> = ({ at = [0, 0], r = 9, clear = [], h = 0.075, seed = 1, size = 260, y = -0.004 }) => {
  const key = JSON.stringify([at, r, clear, h, seed]);
  const mats = useMemo(() => {
    const out: THREE.Matrix4[] = [], N = Math.round(330 * r * r), q = new THREE.Quaternion(), up = new THREE.Vector3(0, 1, 0);
    for (let i = 0; i < N; i++) { const k = seed * 1e5 + i * 5, u = rnd(k), d = r * u ** 0.62, a = rnd(k + 1) * Math.PI * 2, x = at[0] + Math.sin(a) * d, z = at[1] + Math.cos(a) * d;
      if (clear.some(([cx, cz, cr]) => Math.hypot(x - cx, z - cz) < cr)) continue;
      const lush = noise3(x * 0.8, 3, z * 0.8), hh = h * (0.55 + 0.9 * lush + 0.35 * rnd(k + 2)) * Math.min(1, (1.02 - d / r) * 4);   // the blades sink into the ground at the edge of the patch
      out.push(new THREE.Matrix4().compose(new THREE.Vector3(x, y, z), q.setFromAxisAngle(up, rnd(k + 3) * 6.283), new THREE.Vector3(0.075 * (0.8 + 0.5 * rnd(k + 4)), hh, 0.075))); }
    return out;
  }, [key]);
  const mat = useMemo(() => groundMaterial(at, r), [key]);
  return <>
    <mesh position={[0, y, 0]} rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow><planeGeometry args={[size, size]} /></mesh>
    <instancedMesh key={key} args={[TUFT, undefined, mats.length]} material={bladeMaterial()} receiveShadow frustumCulled={false} userData={{ underfoot: true }} ref={(im) => { if (!im) return; mats.forEach((m, i) => im.setMatrixAt(i, m)); im.instanceMatrix.needsUpdate = true; }} />
  </>;
};

// ---------- the sky ----------
const canvasTex = (w: number, h: number, draw: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; return t; };
/** a painted cumulus: a flat foot and round heads; three flat tones laid as the same heads moved toward the light, brushed */
const cloud = (seed: number) => canvasTex(1024, 512, (x) => {
  const heads = Array.from({ length: 15 }, (_, i) => { const u = i / 14, m = Math.sin(u * Math.PI) ** 0.8; return [150 + u * 724 + (rnd(seed + i) - 0.5) * 40, 372 - m * (60 + 130 * rnd(seed + i + 50)), 34 + m * (52 + 50 * rnd(seed + i + 90))]; });
  const lay = (dx: number, dy: number, k: number, col: string, blur: number) => { x.filter = `blur(${blur}px)`; x.fillStyle = col; x.beginPath(); for (const [px, py, r] of heads) { x.moveTo(px + dx + r * k, py + dy); x.arc(px + dx, py + dy, r * k, 0, 7); } x.fill(); };
  x.save(); x.beginPath(); x.rect(0, 0, 1024, 408); x.clip(); lay(0, 0, 1, "#9fc3e4", 3); x.fillStyle = "#9fc3e4"; x.filter = "blur(3px)"; x.beginPath(); x.ellipse(512, 372, 400, 40, 0, 0, 7); x.fill(); x.restore();
  x.globalCompositeOperation = "source-atop"; lay(-8, -18, 0.9, "#d3e5f5", 7); lay(-18, -36, 0.74, "#ffffff", 9); x.filter = "blur(5px)";
  for (let i = 0; i < 46; i++) { x.fillStyle = i % 2 ? "rgba(255,255,255,.28)" : "rgba(150,185,220,.16)"; x.beginPath(); x.ellipse(140 + 744 * rnd(seed + i + 300), 170 + 220 * rnd(seed + i + 400), 34 + 50 * rnd(seed + i), 6 + 8 * rnd(seed + i + 7), -0.12, 0, 7); x.fill(); }
});
/** places round the whole circle, so any camera direction has a few: [angle, height, width] */
const CLOUDS: P3[] = Array.from({ length: 20 }, (_, i) => [(i / 20) * Math.PI * 2 + rnd(i + 3) * 0.3, 24 + 34 * (i % 3) + 14 * rnd(i * 7 + 1), 78 + 62 * rnd(i * 5 + 2)]);
/** a row of hills all round: a wall of land with a rolling top, lit from above by its own two tones */
const hills = (r: number, h: number, seed: number, low: string, top: string) => { const N = 240, pos: number[] = [], col: number[] = [], idx: number[] = [], a = new THREE.Color(low), b = new THREE.Color(top);
  for (let i = 0; i <= N; i++) { const t = (i / N) * Math.PI * 2, y = h * (0.35 + 0.9 * noise3(Math.cos(t) * 3.4 + seed, 1, Math.sin(t) * 3.4) + 0.12 * noise3(Math.cos(t) * 22 + seed, 5, Math.sin(t) * 22)); for (const [yy, c] of [[-1, a], [y, b]] as [number, THREE.Color][]) { pos.push(Math.sin(t) * r, yy, Math.cos(t) * r); col.push(c.r, c.g, c.b); } if (i < N) { const p = i * 2; idx.push(p, p + 1, p + 2, p + 1, p + 3, p + 2); } }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute("color", new THREE.Float32BufferAttribute(col, 3)); g.setIndex(idx); return g; };
/** bare painted ground (asphalt, sand, clay, a concrete floor) in three tones, dark to light; `fleck` = how strong its brush flecks are */
export const PaintedGround: React.FC<{ tones: Tones; size: [number, number]; at?: P3; fleck?: number }> = ({ tones, size, at = [0, -0.004, 0], fleck = 0.5 }) => {
  const mat = useMemo(() => groundMaterial([1e4, 1e4], 1, tones, fleck), [tones.join(), fleck]);
  return <mesh position={at} rotation={[-Math.PI / 2, 0, 0]} material={mat} receiveShadow><planeGeometry args={size} /></mesh>;
};
export const PaintedSky: React.FC<{ t?: number; /** the two rows of hills (false in a city, at sea) */ land?: boolean }> = ({ t = 0, land: withLand = true }) => {
  const deep = useDeep(), dome = useMemo(() => canvasTex(8, 1024, (x) => { const g = x.createLinearGradient(0, 0, 0, 1024); for (const [k, c] of (deep ? [[0, "#1257d8"], [0.25, "#1f6cee"], [0.4, "#3b86f6"], [0.49, "#7fb4fa"], [0.52, "#a5ccfb"], [1, "#a5ccfb"]] : [[0, "#2f7fd6"], [0.25, "#4d9ce6"], [0.4, "#86c2f2"], [0.49, "#cfe9fb"], [0.52, "#e6f4fd"], [1, "#e6f4fd"]]) as [number, string][]) g.addColorStop(k, c); x.fillStyle = g; x.fillRect(0, 0, 8, 1024); }), [deep]);
  const tex = useMemo(() => [11, 47, 83, 131].map(cloud), []), land = useMemo(() => [hills(172, 17, 2, "#a9d2d6", "#74afbd"), hills(140, 9, 7, "#9ccb80", "#5fa257")], []);
  return <>
    <mesh renderOrder={-3}><sphereGeometry args={[200, 32, 32]} /><meshBasicMaterial map={dome} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} /></mesh>
    {CLOUDS.map(([a, y, w], i) => { const b = a + t * 0.0016; return <sprite key={i} renderOrder={-2} position={[Math.sin(b) * 180, y, Math.cos(b) * 180]} scale={[w, w / 2, 1]}><spriteMaterial map={tex[i % 4]} transparent depthWrite={false} fog={false} toneMapped={false} /></sprite>; })}
    {withLand && land.map((g, i) => <mesh key={i} geometry={g}><meshBasicMaterial vertexColors side={THREE.DoubleSide} fog={false} toneMapped={false} /></mesh>)}
  </>;
};
