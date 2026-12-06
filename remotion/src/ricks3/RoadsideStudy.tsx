/* Study, not a video (ian 2026-12-06: "coba buat objek dan latar yang sama dengan salah 1 scene ricks clips"): the roadside of a RicksClips3000 short (the verge
   where a seed is planted, then the big tree by the road) rebuilt in code with the ricks3 kit, to measure the gap in objects and background. Everything is made in
   code (B105): a two-lane country road with gravel shoulders and painted lines, a mown verge with tall grass of real blades and dandelions, a wire fence on wooden
   posts, a ploughed field to the horizon, a big tree (a ridged trunk, tapered limbs, clumps of leaves bright outside and dark inside), 3D clouds.
   The road runs along z and the camera looks toward +z, so the kit's sun (SUN, ahead and to the left) throws the fence posts' shadows across the verge.
   B118 test: a crouching sower, a man in a lawn chair in the shade of a roadside umbrella, a man sitting in the grass by the tree and a boy knocked back.
   Render: npx remotion still src/ricks3/entry.tsx RicksRoadsideStudy out/ricks3/roadside-a.png --frame=5 --gl=angle (--frame=40 for the tree, 52 and 59 the fall). */
import React, { useMemo } from "react";
import * as THREE from "three";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, lens, rnd } from "./core.ts";
import { makeCast } from "./act.ts";
import type { Person } from "./draw.ts";
import { PBRMat } from "./pbr.tsx";
import { PHGround } from "./stage.tsx";
import { SUN } from "./Set.tsx";
import { lathe, tube } from "./made.tsx";

type P3 = [number, number, number];
const ROAD = { x0: -8.8, x1: -1.6 }, SHOULDER = 0.6, FENCE_X = 2.6, TREE: P3 = [1.5, 0, 24], HOLE: P3 = [0.55, 0, -4.9];   // a 3.6 m verge between the shoulder and the fence
const col = (h: string) => new THREE.Color(h);
const canvasTex = (w: number, h: number, draw: (x: CanvasRenderingContext2D) => void) => { const c = document.createElement("canvas"); c.width = w; c.height = h; draw(c.getContext("2d")!); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t; };
const mix = (a: THREE.Color, b: THREE.Color, k: number) => a.clone().lerp(b, Math.min(1, Math.max(0, k)));

/** many copies of one geometry, each with its own matrix and colour (the geometry carries a "color" attribute: a shade along the blade or leaf) */
const Instances: React.FC<{ geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[]; shadow?: boolean; rough?: number }> = ({ geo, mats, cols, shadow = true, rough = 0.85 }) => (
  <instancedMesh args={[geo, undefined, mats.length]} castShadow={shadow} receiveShadow
    ref={(im) => { if (!im) return; mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }}>
    <meshStandardMaterial vertexColors side={THREE.DoubleSide} roughness={rough} />
  </instancedMesh>
);
const withShade = (g: THREE.BufferGeometry, shade: (x: number, y: number, z: number) => number) => {
  const p = g.attributes.position, c: number[] = [];
  for (let i = 0; i < p.count; i++) { const s = shade(p.getX(i), p.getY(i), p.getZ(i)); c.push(s, s, s); }
  g.setAttribute("color", new THREE.Float32BufferAttribute(c, 3)); return g;
};

// ---------- grass: real blades (a tapered strip bent forward, dark at the root), instanced in clumps ----------------------------------------------
const BLADE = (() => {
  const seg = 4, pos: number[] = [], idx: number[] = [];
  for (let i = 0; i <= seg; i++) { const v = i / seg, w = 0.5 * (1 - v) ** 0.7, z = 0.35 * v * v; pos.push(-w, v, z, w, v, z); }
  for (let i = 0; i < seg; i++) { const a = 2 * i; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx);
  g.setAttribute("normal", new THREE.Float32BufferAttribute(pos.map((_, i) => (i % 3 === 1 ? 1 : 0)), 3));   // normals up: the blades are lit like the ground they grow from
  return withShade(g, (_x, y) => 0.4 + 0.6 * y);
})();
const GREENS = ["#86c23c", "#9bd14a", "#72b032", "#acd95e", "#679f2b", "#b8d86a"].map(col);
type Patch = { x: [number, number]; z: [number, number]; n: number; h: [number, number]; clump?: number; w?: number };
const growGrass = (patches: Patch[], seed: number) => {
  const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler();
  let j = seed;
  for (const p of patches) {
    const per = p.clump ?? 1;
    for (let c = 0; c < p.n / per; c++) {
      const cx = p.x[0] + rnd(j++) * (p.x[1] - p.x[0]), cz = p.z[0] + rnd(j++) * (p.z[1] - p.z[0]), tall = 0.7 + 0.6 * rnd(j++);
      for (let b = 0; b < per; b++) {
        const r = per > 1 ? 0.22 * Math.sqrt(rnd(j++)) : 0, a = rnd(j++) * 6.283, h = (p.h[0] + rnd(j++) * (p.h[1] - p.h[0])) * (per > 1 ? tall * (1 - 0.5 * r / 0.22) : 1);
        q.setFromEuler(e.set((rnd(j++) - 0.5) * 0.5, rnd(j++) * 6.283, (rnd(j++) - 0.5) * 0.5));
        m.compose(V(cx + Math.cos(a) * r, 0, cz + Math.sin(a) * r), q, V(p.w ?? 0.014, h, h)); mats.push(m.clone());
        cols.push(GREENS[Math.floor(rnd(j++) * GREENS.length)].clone().multiplyScalar(0.9 + 0.2 * rnd(j++)));
      }
    }
  }
  return { mats, cols };
};
const VERGE: Patch[] = [
  { x: [-1.0, FENCE_X], z: [-8, 16], n: 36000, h: [0.025, 0.07], w: 0.012 },                       // the mown verge
  { x: [FENCE_X - 0.6, FENCE_X + 0.4], z: [-8, 40], n: 26000, h: [0.35, 0.75], clump: 40 },       // tall grass along the fence
  { x: [-1.0, -0.5], z: [-8, 40], n: 12000, h: [0.3, 0.6], clump: 36 },                          // tall grass at the road's edge
  { x: [-1.2, 2.4], z: [-6.7, -6.1], n: 9000, h: [0.15, 0.34], clump: 40 },                      // the foreground band (the bottom of the near shot)
  { x: [0.0, 2.8], z: [21.5, 26.5], n: 9000, h: [0.25, 0.6], clump: 30 },                        // round the tree's foot
  { x: [-1.0, FENCE_X], z: [16, 40], n: 14000, h: [0.05, 0.14], w: 0.016 },                      // the verge further on
]
const Grass: React.FC = () => { const { mats, cols } = useMemo(() => growGrass(VERGE, 11), []); return <Instances geo={BLADE} mats={mats} cols={cols} shadow={false} />; };
const Dandelions: React.FC = () => {
  const heads = useMemo(() => Array.from({ length: 60 }, (_, i): P3 => { const k = i % 3; return k === 0 ? [FENCE_X - 0.5 + rnd(i) * 0.8, 0.25 + rnd(i + 1) * 0.2, -6 + rnd(i + 2) * 30] : k === 1 ? [-1.1 + rnd(i) * 3.4, 0.12 + rnd(i + 1) * 0.12, -6.7 + rnd(i + 2) * 0.6] : [-0.9 + rnd(i) * 0.5, 0.2 + rnd(i + 1) * 0.2, -6 + rnd(i + 2) * 30]; }), []);
  return <>{heads.map((p, i) => <group key={i} position={p}><mesh rotation={[-Math.PI / 2 + 0.3, 0, 0]}><circleGeometry args={[0.018, 10]} /><meshStandardMaterial color="#ffd21f" roughness={0.6} side={THREE.DoubleSide} /></mesh><mesh position={[0, -p[1] / 2, 0]}><cylinderGeometry args={[0.002, 0.002, p[1], 4]} /><meshStandardMaterial color="#6a9a2c" /></mesh></group>)}</>;
};

// ---------- the fence: weathered posts every 3.2 m and four wires; the field beyond, ploughed in rows to the horizon ------------------------------
const POST = withShade(lathe([[0.07, 0], [0.065, 0.6], [0.06, 1.12], [0.04, 1.16], [0, 1.17]], 9), () => 1);
const WIRES = [0.32, 0.58, 0.84, 1.08].map((y) => tube([[FENCE_X, y, -10], [FENCE_X, y, 180]], 0.004, false, 4));
const WIRE_SHADOWS = [0.32, 0.58, 0.84, 1.08].map((y) => tube([[FENCE_X, y, -10], [FENCE_X, y, 60]], 0.02, false, 4));
/** casts a shadow, draws nothing: a thin thing's shadow made readable (the wire's shadow across the verge) */
const ShadowOnly: React.FC<{ geo: THREE.BufferGeometry }> = ({ geo }) => <mesh geometry={geo} castShadow><meshBasicMaterial transparent opacity={0} depthWrite={false} /></mesh>;
const Fence: React.FC = () => (
  <group>
    {WIRE_SHADOWS.map((g, i) => <ShadowOnly key={i} geo={g} />)}
    {Array.from({ length: 60 }, (_, i) => <mesh key={i} geometry={POST} position={[FENCE_X + (rnd(i) - 0.5) * 0.06, 0, -10 + i * 3.2]} rotation={[(rnd(i + 1) - 0.5) * 0.06, rnd(i + 2) * 3, (rnd(i + 3) - 0.5) * 0.06]} castShadow receiveShadow><PBRMat ph="wood" rep={[1, 3]} color="#6e6458" rough={1} /></mesh>)}
    {WIRES.map((g, i) => <mesh key={i} geometry={g}><meshStandardMaterial color="#3a3d42" metalness={0.7} roughness={0.5} /></mesh>)}
  </group>
);
const useFieldTex = () => useMemo(() => {
  const c = document.createElement("canvas"); c.width = c.height = 512; const x = c.getContext("2d")!;
  x.fillStyle = "#b69a68"; x.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 32; i++) { x.fillStyle = "rgba(92,68,42,0.4)"; x.fillRect(0, i * 16 + rnd(i) * 3, 512, 5 + rnd(i + 1) * 3); x.fillStyle = "rgba(236,214,160,0.35)"; x.fillRect(0, i * 16 + 8 + rnd(i + 2) * 2, 512, 3); }
  for (let i = 0; i < 9000; i++) { x.fillStyle = rnd(i) > 0.5 ? "rgba(70,52,32,0.3)" : "rgba(246,230,186,0.3)"; x.fillRect(rnd(i + 1) * 512, rnd(i + 2) * 512, 3, 1); }   // stubble
  const t = new THREE.CanvasTexture(c); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 16; t.repeat.set(30, 30); return t;
}, []);
const Fields: React.FC = () => {
  const tex = useFieldTex();
  return <>{[[FENCE_X + 0.1, 240], [ROAD.x0 - 6, -240]].map(([x0, w], i) => <mesh key={i} rotation={[-Math.PI / 2, 0, 0]} position={[x0 + w / 2, 0.004, 100]} receiveShadow><planeGeometry args={[Math.abs(w), 280]} /><meshStandardMaterial map={tex} roughness={1} /></mesh>)}</>;
};

// ---------- the road: asphalt, gravel shoulders, a white edge line, white dashes in the middle, a yellow line on the far side -------------------
const grain = (base: string, dark: string, light: string, n: number, rep: [number, number]) => { const t = canvasTex(512, 512, (x) => { x.fillStyle = base; x.fillRect(0, 0, 512, 512); for (let i = 0; i < n; i++) { const r = 0.6 + 2.2 * rnd(i + 3); x.fillStyle = rnd(i) > 0.5 ? dark : light; x.beginPath(); x.arc(rnd(i + 1) * 512, rnd(i + 2) * 512, r, 0, 6.283); x.fill(); } }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 16; return t; };
const Strip: React.FC<{ x0: number; x1: number; y: number; children: React.ReactNode; z0?: number; z1?: number }> = ({ x0, x1, y, children, z0 = -20, z1 = 220 }) => (
  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[(x0 + x1) / 2, y, (z0 + z1) / 2]} receiveShadow><planeGeometry args={[x1 - x0, z1 - z0]} />{children}</mesh>
);
const Road: React.FC = () => {
  const asphalt = useMemo(() => grain("#55575c", "rgba(30,31,35,0.55)", "rgba(150,150,150,0.45)", 26000, [4, 130]), []), gravel = useMemo(() => grain("#9d978b", "rgba(80,76,68,0.6)", "rgba(222,216,204,0.6)", 22000, [1, 240]), []);
  return (
  <group>
    <Strip x0={ROAD.x0} x1={ROAD.x1} y={0.012}><meshStandardMaterial map={asphalt} roughness={0.95} /></Strip>
    {[[ROAD.x1, ROAD.x1 + SHOULDER], [ROAD.x0 - SHOULDER, ROAD.x0]].map(([a, b]) => <Strip key={a} x0={a} x1={b} y={0.01}><meshStandardMaterial map={gravel} roughness={1} /></Strip>)}
    <Strip x0={ROAD.x1 - 0.32} x1={ROAD.x1 - 0.2} y={0.016}><meshStandardMaterial color="#f2f2ec" roughness={0.6} /></Strip>
    <Strip x0={ROAD.x0 + 0.2} x1={ROAD.x0 + 0.32} y={0.016}><meshStandardMaterial color="#f0c43a" roughness={0.6} /></Strip>
    {Array.from({ length: 24 }, (_, i) => <Strip key={i} x0={(ROAD.x0 + ROAD.x1) / 2 - 0.06} x1={(ROAD.x0 + ROAD.x1) / 2 + 0.06} y={0.016} z0={-20 + i * 10} z1={-17 + i * 10}><meshStandardMaterial color="#f2f2ec" roughness={0.6} /></Strip>)}
  </group>
  );
};

// ---------- the tree: a ridged, flared trunk, tapered limbs, and clumps of leaves (bright and yellow where the sun hits, dark inside) -------------
const TRUNK = (() => {
  const g = new THREE.CylinderGeometry(0.3, 0.44, 4.0, 48, 32, true).translate(0, 2.0, 0), p = g.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), z = p.getZ(i), a = Math.atan2(z, x), r = Math.hypot(x, z);
    const rr = r * (1 + 0.05 * Math.sin(a * 11 + 2 * Math.sin(y * 1.3)) + 0.025 * Math.sin(a * 27 + y * 4)) + 0.32 * Math.exp(-y * 3.5) * (0.7 + 0.3 * Math.sin(a * 5));   // bark ridges, roots flaring at the foot
    p.setXYZ(i, Math.cos(a) * rr + 0.012 * y * y, y, Math.sin(a) * rr);   // a slight lean
  }
  g.computeVertexNormals(); return g;
})();
const limb = (pts: P3[], r0: number, r1: number) => {
  const c = new THREE.CatmullRomCurve3(pts.map((q) => V(...q))), n = 20, rad = 10, g = new THREE.TubeGeometry(c, n, 1, rad, false), p = g.attributes.position;
  for (let i = 0; i <= n; i++) { const P = c.getPointAt(i / n), r = r0 + (r1 - r0) * (i / n); for (let j = 0; j <= rad; j++) { const k = i * (rad + 1) + j, v = V(p.getX(k), p.getY(k), p.getZ(k)).sub(P).multiplyScalar(r).add(P); p.setXYZ(k, v.x, v.y, v.z); } }
  g.computeVertexNormals(); return g;
};
// the crown: a wide, uneven dome of leaf clumps at many depths; four main limbs split off the trunk at 3.8 m, each forks to the clumps on its side,
// and one long low limb reaches out sideways under the crown (the branch you see under a big roadside tree)
const CROWN = V(0.2, 8.0, 0), CROWN_R = V(6.0, 3.6, 5.6), FORK: P3 = [0.19, 3.8, 0];
const LOW_CLUMP = { c: V(-3.9, 5.7, 1.1), R: 1.4 };
const CLUMPS_ = Array.from({ length: 70 }, (_, i) => {
  const a = rnd(i + 11) * 6.283, u = rnd(i + 12) * 2 - 1, sh = 0.35 + 0.65 * Math.sqrt(rnd(i + 13)), d = V(Math.sqrt(1 - u * u) * Math.cos(a), Math.max(-0.45, u), Math.sqrt(1 - u * u) * Math.sin(a));
  return { c: CROWN.clone().add(V(d.x * CROWN_R.x * sh, d.y * CROWN_R.y * sh, d.z * CROWN_R.z * sh)), R: 1.3 + 0.8 * rnd(i + 14) };   // big clumps that overlap into one mass
});
const CLUMPS = [...CLUMPS_, LOW_CLUMP];
const MAINS = [0.4, 2.0, 3.5, 5.0].map((az, i): P3 => [FORK[0] + Math.cos(az) * 2.8, 6.0 + 0.7 * rnd(i + 70), Math.sin(az) * 2.4]);
const LIMBS = [
  ...MAINS.map((m, i) => limb([FORK, [FORK[0] + (m[0] - FORK[0]) * 0.45, 4.6 + 0.2 * i, m[2] * 0.4], m], 0.2, 0.1)),
  ...CLUMPS.map((k) => { const m = MAINS.reduce((b, q) => (Math.hypot(q[0] - k.c.x, q[2] - k.c.z) < Math.hypot(b[0] - k.c.x, b[2] - k.c.z) ? q : b)); return limb([m, [(m[0] + k.c.x) / 2, (m[1] + k.c.y) / 2 + 0.3, (m[2] + k.c.z) / 2], [k.c.x, k.c.y - 0.2 * k.R, k.c.z]], 0.09, 0.025); }),
  limb([[FORK[0], 3.3, 0], [-1.8, 4.1, 0.6], [-3.6, 5.2, 1.0]], 0.15, 0.05),   // the long low limb, ending inside a low clump
];
const LEAF = (() => { const s = new THREE.Shape(); s.moveTo(0, 0); s.quadraticCurveTo(0.11, 0.07, 0, 0.19); s.quadraticCurveTo(-0.11, 0.07, 0, 0); return withShade(new THREE.ShapeGeometry(s, 4), (_x, y) => 0.85 + 0.15 * (y / 0.19)); })();
const LEAF_DARK = col("#22391a"), LEAF_MID = col("#5f9230"), LEAF_LIT = col("#d6e870");
const useLeaves = () => useMemo(() => {
  const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), spin = new THREE.Quaternion(), Z = V(0, 0, 1);
  let j = 500;
  CLUMPS.forEach(({ c, R }) => {
    const out = c.clone().sub(CROWN).divide(CROWN_R), outer = Math.min(1, out.length()), crownLit = 0.5 + 0.5 * out.normalize().dot(SUN), low = Math.max(0, (CROWN.y - c.y) / CROWN_R.y);
    for (let i = 0; i < Math.round(260 * R * R); i++) {
      const d = V(rnd(j++) - 0.5, rnd(j++) - 0.5, rnd(j++) - 0.5).normalize(), depth = 0.55 + 0.45 * Math.sqrt(rnd(j++)), p = c.clone().addScaledVector(d, R * depth);
      q.setFromUnitVectors(Z, d.clone().add(V(rnd(j++) - 0.5, rnd(j++) - 0.5, rnd(j++) - 0.5).multiplyScalar(1.2)).normalize()); spin.setFromAxisAngle(Z, rnd(j++) * 6.283); q.multiply(spin);
      const s = 1.3 + 0.8 * rnd(j++); m.compose(p, q, V(s, s, s)); mats.push(m.clone());
      const lit = (0.5 + 0.5 * d.dot(SUN)) * ((depth - 0.55) / 0.45) * (0.35 + 0.65 * crownLit) * (0.55 + 0.45 * outer) * (1 - 0.45 * low) + 0.1 * rnd(j++);
      cols.push(lit < 0.25 ? mix(LEAF_DARK, LEAF_MID, lit / 0.25) : mix(LEAF_MID, LEAF_LIT, (lit - 0.25) / 0.3));
    }
  });
  return { mats, cols };
}, []);
const BARK = "#3e3934";
const Tree: React.FC = () => {
  const { mats, cols } = useLeaves();
  return (
    <group position={TREE}>
      <mesh geometry={TRUNK} castShadow receiveShadow><PBRMat ph="wood" rep={[3, 2]} color={BARK} rough={1} normal={2} /></mesh>
      {LIMBS.map((g, i) => <mesh key={i} geometry={g} castShadow><PBRMat ph="wood" rep={[1, 2]} color={BARK} rough={1} /></mesh>)}
      {CLUMPS.map(({ c, R }, i) => <mesh key={i} position={c} scale={R * 0.55}><icosahedronGeometry args={[1, 2]} /><meshStandardMaterial color="#263f19" roughness={1} /></mesh>)}
      <Instances geo={LEAF} mats={mats} cols={cols} rough={0.7} />
    </group>
  );
};

// ---------- the sky: big cumulus clouds of melted balls, flat underneath, far beyond the fog -----------------------------------------------------
const PaleSky: React.FC = () => {
  const tex = useMemo(() => canvasTex(8, 512, (x) => { const g = x.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, "#7fa8d6"); g.addColorStop(0.32, "#a9c6e4"); g.addColorStop(0.47, "#dde8f1"); g.addColorStop(0.5, "#e8eef2"); g.addColorStop(1, "#e8eef2"); x.fillStyle = g; x.fillRect(0, 0, 8, 512); }), []);
  return <mesh><sphereGeometry args={[200, 32, 24]} /><meshBasicMaterial map={tex} side={THREE.BackSide} fog={false} toneMapped={false} depthWrite={false} /></mesh>;
};
/** a soft cloud drawn as many blurred puffs, white on top and grey-blue underneath, on a sprite that always faces the camera */
const cloudTex = (seed: number, flat: number) => canvasTex(512, 256, (x) => {
  x.filter = "blur(5px)";
  for (let i = 0; i < 70; i++) {
    const u = rnd(seed + i), v = rnd(seed + i + 100), px = 60 + u * 392, py = 150 - flat * 40 - Math.sin(u * Math.PI) * (70 - flat * 40) * (0.4 + 0.6 * v) + 20, r = 26 + 34 * rnd(seed + i + 200) * Math.sin(u * Math.PI);
    const shade = Math.min(1, Math.max(0, (py - 70) / 100)), c = `rgba(${Math.round(255 - 105 * shade)},${Math.round(255 - 95 * shade)},${Math.round(255 - 78 * shade)},`;
    const g = x.createRadialGradient(px, py, 0, px, py, r); g.addColorStop(0, c + "0.9)"); g.addColorStop(0.6, c + "0.55)"); g.addColorStop(1, c + "0)");
    x.fillStyle = g; x.beginPath(); x.arc(px, py, r, 0, 6.283); x.fill();
  }
});
const CLOUDS: { p: P3; w: number; flat: number }[] = [{ p: [-60, 40, 170], w: 200, flat: 0.5 }, { p: [30, 58, 180], w: 220, flat: 0.8 }, { p: [80, 30, 160], w: 130, flat: 0.2 }, { p: [-120, 62, 140], w: 200, flat: 0.8 }, { p: [-25, 24, 185], w: 110, flat: 0.3 }, { p: [130, 50, 110], w: 170, flat: 0.6 }, { p: [-70, 75, 90], w: 160, flat: 0.9 }];
const Clouds: React.FC = () => {
  const texs = useMemo(() => CLOUDS.map((c, i) => cloudTex(i * 977 + 5, c.flat)), []);
  return <>{CLOUDS.map((c, i) => <sprite key={i} position={c.p} scale={[c.w, c.w / 2, 1]}><spriteMaterial map={texs[i]} transparent depthWrite={false} fog={false} /></sprite>)}</>;
};

const HOLE_GEO = withShade(lathe([[0, -0.01], [0.1, -0.012], [0.14, 0.012], [0.2, 0.032], [0.27, 0.018], [0.34, 0.0]], 40), () => 1);
const SOWER: Person = { skin: "#ffffff", hair: "jambul", hairColor: "#2b1a10", shirt: "#f2a93b", shirt2: "#fff1d6", garment: "buttons", pants: "#3b4a6b", shoe: "#ece6d8", build: "slim", face: "ricks" };

// ---------- B118 test: a lawn chair on the shoulder under a tilted roadside umbrella (the man in it sits in its shade, the sower in the sun), a man sitting in
// the tall grass by the tree, a boy knocked back off his feet ---------------------------------------------------------------------------------------
// NOTE the kit reads a target's world x as the screen side (cameras that look toward -z); these cameras look toward +z, so a target meant on screen right is given at a larger x
const CHAIR: P3 = [-1.3, 0, -0.6], CHAIR_YAW = Math.PI / 2;   // on the gravel, side-on to the camera, its front to the road (screen right)
const LOUNGE_AT: [number, number] = [CHAIR[0] + 0.1, CHAIR[2]];   // the card through the seat, the hips at its back: the near arm of the chair is in front of the body, the legs come out over the front
const CHAIR_TUBES = [-1, 1].flatMap((s) => [
  tube([[s * 0.28, 0, -0.25], [s * 0.28, 0.3, -0.235], [s * 0.28, 0.37, -0.2], [s * 0.28, 0.37, 0.18], [s * 0.28, 0.3, 0.22], [s * 0.28, 0, 0.25]], 0.012),   // a U-shaped leg loop
  tube([[s * 0.27, 0.37, 0.18], [s * 0.27, 0.95, 0.34]], 0.011),   // the back upright, leaning back
  tube([[s * 0.28, 0.37, -0.21], [s * 0.29, 0.6, -0.3]], 0.01),   // the arm's front post
  tube([[s * 0.27, 0.6, 0.27], [s * 0.29, 0.6, -0.32]], 0.018),   // the arm rest
]).concat([tube([[-0.28, 0.37, -0.2], [0.28, 0.37, -0.2]], 0.012), tube([[-0.28, 0.37, 0.18], [0.28, 0.37, 0.18]], 0.012), tube([[-0.27, 0.95, 0.34], [0.27, 0.95, 0.34]], 0.012)]);
const WEB = ["#2f9a6a", "#eef1ea"];
const LawnChair: React.FC = () => (
  <group position={CHAIR} rotation={[0, CHAIR_YAW, 0]}>
    {CHAIR_TUBES.map((g, i) => <mesh key={i} geometry={g} castShadow><meshStandardMaterial color="#c9cdd2" metalness={0.85} roughness={0.32} /></mesh>)}
    {/* the webbing: strips front to back and across, woven green and white, on the seat and on the back */}
    {Array.from({ length: 6 }, (_, i) => <mesh key={`s${i}`} position={[-0.25 + (i + 0.5) * (0.5 / 6), 0.366, -0.01]} castShadow><boxGeometry args={[0.07, 0.006, 0.4]} /><meshStandardMaterial color={WEB[i % 2]} roughness={0.7} /></mesh>)}
    {Array.from({ length: 5 }, (_, j) => <mesh key={`c${j}`} position={[0, 0.372, -0.17 + j * 0.085]} castShadow><boxGeometry args={[0.56, 0.006, 0.065]} /><meshStandardMaterial color={WEB[(j + 1) % 2]} roughness={0.7} /></mesh>)}
    <group position={[0, 0.66, 0.26]} rotation={[0.27, 0, 0]}>
      {Array.from({ length: 6 }, (_, i) => <mesh key={`b${i}`} position={[-0.25 + (i + 0.5) * (0.5 / 6), 0, 0]} castShadow><boxGeometry args={[0.07, 0.58, 0.006]} /><meshStandardMaterial color={WEB[i % 2]} roughness={0.7} /></mesh>)}
      {Array.from({ length: 6 }, (_, j) => <mesh key={`h${j}`} position={[0, -0.24 + j * 0.095, 0.004]} castShadow><boxGeometry args={[0.54, 0.065, 0.006]} /><meshStandardMaterial color={WEB[(j + 1) % 2]} roughness={0.7} /></mesh>)}
    </group>
  </group>
);
/** a roadside umbrella tilted 25 degrees toward the sun so its shade falls on the chair (the shade of a canopy 1.85 m up lands 2.7 m away from it at this sun):
    a pole and eight panels, red and white (the canopy is a lathe cut into eighths) */
const POLE_BASE = V(-0.13, 0, -0.26), POLE_TOP = V(0.6, 1.85, -0.02), POLE_DIR = POLE_TOP.clone().sub(POLE_BASE).normalize();
const PANEL = (k: number) => new THREE.LatheGeometry([[0, 0.3], [0.3, 0.25], [0.8, 0.12], [1.3, -0.02], [1.31, -0.08]].map(([r, y]) => new THREE.Vector2(r, y)), 6, (k * Math.PI) / 4, Math.PI / 4);
const PANELS = Array.from({ length: 8 }, (_, k) => PANEL(k)), POLE = tube([POLE_BASE.toArray() as P3, POLE_TOP.clone().addScaledVector(POLE_DIR, 0.3).toArray() as P3], 0.02);
const Umbrella: React.FC = () => (
  <>
    <mesh geometry={POLE} castShadow><meshStandardMaterial color="#e8e4da" metalness={0.5} roughness={0.4} /></mesh>
    <group position={POLE_TOP} quaternion={new THREE.Quaternion().setFromUnitVectors(V(0, 1, 0), POLE_DIR)}>
      {PANELS.map((g, k) => <mesh key={k} geometry={g} castShadow receiveShadow><meshStandardMaterial color={k % 2 ? "#f4f0e6" : "#d9412f"} roughness={0.6} side={THREE.DoubleSide} /></mesh>)}
    </group>
  </>
);
const LOUNGER: Person = { skin: "#ffffff", hair: "cepak", hairColor: "#3a2a1c", hat: "cap", hatColor: "#d43c30", hatColor2: "#ffffff", shirt: "#2a9d8f", shirt2: "#e6f4f1", garment: "vest", pants: "#5b5046", shoe: "#2d2a26", build: "normal", face: "ricks" };
const RESTER: Person = { skin: "#ffffff", hair: "keriting", hairColor: "#1e1612", shirt: "#4a6fd1", shirt2: "#dfe7fb", garment: "jacket", pants: "#2f3a33", shoe: "#8a5a3a", build: "round", face: "ricks" };
const BOY: Person = { skin: "#ffffff", hair: "jabrik", hairColor: "#24180f", shirt: "#f6d548", shirt2: "#fff7d0", garment: "buttons", pants: "#7a4a2a", shoe: "#f1efe9", build: "slim", face: "ricks" };
export const ROADSIDE_STUDY_SECONDS = 2;
const def: SceneDef = {   // frames: 5 the crouch and the chair in the umbrella's shade, 40 the tree, 47 / 52 / 59 the fall
  seconds: ROADSIDE_STUDY_SECONDS,
  cast: makeCast([{ name: "sower", person: SOWER, at: [0.9, -4.5], W: 0.5, seed: 4 }, { name: "lounger", person: LOUNGER, at: LOUNGE_AT, W: 0.5, seed: 7 }, { name: "rester", person: RESTER, at: [0.5, 22.4], W: 0.5, seed: 2 }, { name: "boy", person: BOY, at: [-0.9, 20.0], W: 0.42, seed: 9 }], {
    sower: [{ t: 0, attend: [1.25, 0, HOLE[2]], amt: 0.8 }, { t: -0.5, body: "crouch", dur: 1.4 }],   // the hole, on screen right
    lounger: [{ t: 0, attend: [1, 1, -1.8], amt: 0.5 }, { t: -1, body: "sit", seat: 0.4, dur: 5 }],
    rester: [{ t: -1, body: "sit", seat: 0, dur: 5 }],
    boy: [{ t: 0, attend: [1.5, 1.2, 24], amt: 0.6 }, { t: 1.55, body: "fall", dur: 1 }],
  }),
  shots: [
    { from: 0, target: "the verge, the hole, the road and the fence (low, a wide lens)", a: lens({ pos: V(0.45, 1.15, -7.6), look: V(0.1, -0.52, 2.4), size: "medium", angle: "eye" }, 62) },
    { from: 1, target: "the big tree by the road (from the road, looking up)", a: lens({ pos: V(-2.6, 1.0, 12.8), look: V(0.49, 3.98, 22.3), size: "wide", angle: "low" }, 60) },
    { from: 1.5, target: "the man sitting in the grass by the tree and the boy knocked back (from the road)", a: lens({ pos: V(-2.4, 0.9, 17.6), look: V(-0.2, 0.55, 21.4), size: "medium", angle: "eye" }, 45) },
  ],
  parts: [],
  extras: (t) => (
    <>
      <PHGround ph="grass" color="#9ccf55" tile={2} />
      <PaleSky /><Clouds /><Grass /><Dandelions /><Fence /><Fields /><Road />
      <mesh geometry={HOLE_GEO} position={HOLE} receiveShadow><PBRMat ph="concrete" rep={[1, 1]} color="#6f4c33" rough={1} /></mesh>
      <mesh position={[HOLE[0] + 0.03, 0.02, HOLE[2]]} scale={[0.03, 0.022, 0.025]}><sphereGeometry args={[1, 12, 10]} /><meshStandardMaterial color="#8a6a3c" roughness={0.8} /></mesh>
      {t >= 1 && <Tree />}
      <LawnChair /><Umbrella />
    </>
  ),
};
export const RicksRoadsideStudy: React.FC = () => <RicksScene def={def} />;
