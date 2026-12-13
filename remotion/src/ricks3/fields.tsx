/* B158 fields for a ricks3 background (2026-12-13, ian: "objek lainnya bisa dibuat lebih realistis? ... ladang objek besar sebagai background"): a field is built
   like the real one, near real but cartoon (B109), all made in code (B105), at fixed world spots (B85).
     <Sawah area={{ x: [x0, x1], z: [z0, z1] }} stage="hijau" seed={3} />   paddies: glossy water that shows the sky, rounded grass bunds (pematang) between plots
                                                                           of about 7 x 6 m, rice hills planted in straight rows (stage "muda" short and light, "hijau"
                                                                           full and green, "kuning" golden and bowed before the harvest)
     <Bedengan area={{ x: [x0, x1], z: [z0, z1] }} crop="#5fa83a" />       raised soil beds along x with a furrow between, two rows of round plants on each
     <Gubuk p={[x, 0, z]} rot={0} />                                        a field hut: bamboo posts, a raised plank floor, a thatched gable roof
   A field is background: its rice blades and plants stay low-poly (B156 4); a camera that comes close to one plant shows a modelled prop instead.
   Give a field to cast.ts as `FILLED` (B140 b) and keep walks off its water (B107). A camera below 0.8 m inside a paddy gets a `clear` circle of 0.6 m round
   its lens, or one rice blade fills the frame. */
import React, { useMemo } from "react";
import * as THREE from "three";
import { BLADE } from "./underfoot.ts";
import { blobGeometry } from "./shapegeo.ts";
import { Bevel, Tube } from "./shapes.tsx";
import { rnd } from "./core.ts";
import { bunds, riceHills, type Area } from "./fieldsMath.ts";

type P3 = [number, number, number];
const STAGES = {
  // B161: a tuft must read as a tuft from above (9 wide blades fanned out), not a dot: thin sparse blades on bright water read as a glitch pattern from an aerial
  muda: { h: [0.2, 0.34], greens: ["#8cc84a", "#9ed456", "#7dbb40", "#a8d860"], blades: 9, droop: 0.75, w: 0.05 },
  hijau: { h: [0.38, 0.6], greens: ["#6fb236", "#7cbc3e", "#86c63e", "#5fa02e"], blades: 9, droop: 0.6, w: 0.045 },
  kuning: { h: [0.5, 0.72], greens: ["#d9b84a", "#c9a83a", "#e3c45a", "#b89a34"], blades: 9, droop: 0.9, w: 0.045 },
} as const;

/** an instanced mesh of one geometry, each instance its own matrix and colour (set once) */
const Instances: React.FC<{ geo: THREE.BufferGeometry; mats: THREE.Matrix4[]; cols: THREE.Color[]; rough?: number; side?: THREE.Side }> = ({ geo, mats, cols, rough = 0.8, side = THREE.DoubleSide }) => (
  <instancedMesh args={[geo, undefined, mats.length]} castShadow={false} receiveShadow
    ref={(im) => { if (!im) return; mats.forEach((m, i) => { im.setMatrixAt(i, m); im.setColorAt(i, cols[i]); }); im.instanceMatrix.needsUpdate = true; if (im.instanceColor) im.instanceColor.needsUpdate = true; }}>
    <meshStandardMaterial vertexColors side={side} roughness={rough} />
  </instancedMesh>
);

export const Sawah: React.FC<{ area: Area; plot?: [number, number]; stage?: keyof typeof STAGES; seed?: number; y?: number; water?: string; bund?: string; clear?: [number, number, number][] }> =
  ({ area, plot = [7, 6], stage = "hijau", seed = 1, y = -0.04, water = "#7d9a7e", bund = "#7fbf4a", clear = [] }) => {
  const st = STAGES[stage], { xs, zs } = bunds(area, plot), W = area.x[1] - area.x[0], D = area.z[1] - area.z[0];
  const rice = useMemo(() => {
    const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), e = new THREE.Euler(), v = new THREE.Vector3(), sc = new THREE.Vector3();
    const greens = st.greens.map((c) => new THREE.Color(c));
    let j = seed * 7919;
    for (const [x, z] of riceHills(area, plot, clear)) {
      const base = greens[Math.floor(rnd(j++) * greens.length)], hx = x + (rnd(j++) - 0.5) * 0.12, hz = z + (rnd(j++) - 0.5) * 0.1;   // B161: hand planted, never a printed grid (moire from above)
      for (let b = 0; b < st.blades; b++) {
        const yaw = (b / st.blades) * 6.283 + rnd(j++) * 0.6, lean = st.droop * (0.35 + 0.5 * rnd(j++)), h = st.h[0] + (st.h[1] - st.h[0]) * rnd(j++);
        q.setFromEuler(e.set(lean * 0.6, yaw, 0, "YXZ"));
        m.compose(v.set(hx, y, hz), q, sc.set(st.w, h, h * 0.8)); mats.push(m.clone()); cols.push(base.clone().multiplyScalar(0.86 + 0.26 * rnd(j++)));
      }
    }
    return { mats, cols };
  }, [area.x[0], area.x[1], area.z[0], area.z[1], plot[0], plot[1], stage, seed, y, JSON.stringify(clear)]);
  return (
    <group>
      {/* the water: one glossy sheet over the whole area (it shows the sky), a little mud colour in it */}
      <mesh position={[(area.x[0] + area.x[1]) / 2, y, (area.z[0] + area.z[1]) / 2]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
        <planeGeometry args={[W, D]} /><meshPhysicalMaterial color={water} roughness={0.08} metalness={0.1} clearcoat={1} clearcoatRoughness={0.04} envMapIntensity={1.6} />
      </mesh>
      {/* the bunds: rounded grass ridges along both directions, 0.38 m wide, 0.16 high, the outer ones included */}
      {xs.map((x, i) => <Bevel key={`bx${i}`} size={[0.38, 0.16, D + 0.38]} r={0.07} pos={[x, y + 0.05, (area.z[0] + area.z[1]) / 2]} ph="grass" rep={[0.3, D / 1.5]} color={bund} />)}
      {zs.map((z, i) => <Bevel key={`bz${i}`} size={[W + 0.38, 0.16, 0.38]} r={0.07} pos={[(area.x[0] + area.x[1]) / 2, y + 0.05, z]} ph="grass" rep={[W / 1.5, 0.3]} color={bund} />)}
      {/* the rice hills: blades in straight rows (lowpoly: thousands of background blades) */}
      <Instances geo={BLADE} mats={rice.mats} cols={rice.cols} />
    </group>
  );
};

// lowpoly: hundreds of round background plants, each about 0.3 m
let PLANT: THREE.BufferGeometry | null = null;
const plantGeo = () => (PLANT ??= blobGeometry([1, 0.8, 1], 0.22, 4, 20));

export const Bedengan: React.FC<{ area: Area; crop?: string; soil?: string; seed?: number; bed?: number; gap?: number }> = ({ area, crop = "#5fa83a", soil = "#7a4e30", seed = 1, bed = 1.0, gap = 0.45 }) => {
  const W = area.x[1] - area.x[0], beds = Math.max(1, Math.floor((area.z[1] - area.z[0] + gap) / (bed + gap)));
  const zs = Array.from({ length: beds }, (_, i) => area.z[0] + bed / 2 + i * (bed + gap));
  const plants = useMemo(() => {
    const mats: THREE.Matrix4[] = [], cols: THREE.Color[] = [], m = new THREE.Matrix4(), q = new THREE.Quaternion(), v = new THREE.Vector3(), sc = new THREE.Vector3(), c0 = new THREE.Color(crop);
    let j = seed * 104729;
    for (const z of zs) for (const dz of [-bed / 4, bed / 4]) for (let x = area.x[0] + 0.3; x < area.x[1] - 0.2; x += 0.4) {
      const s = 0.22 + 0.12 * rnd(j++);
      q.setFromAxisAngle(new THREE.Vector3(0, 1, 0), rnd(j++) * 6.283);
      m.compose(v.set(x + (rnd(j++) - 0.5) * 0.08, 0.22 + s * 0.3, z + dz + (rnd(j++) - 0.5) * 0.06), q, sc.set(s, s, s)); mats.push(m.clone());
      cols.push(c0.clone().multiplyScalar(0.8 + 0.4 * rnd(j++)));
    }
    return { mats, cols };
  }, [area.x[0], area.x[1], area.z[0], area.z[1], crop, seed, bed, gap]);
  return (
    <group>
      {/* the beds: rounded mounds of dark soil along x, the furrow between them is the ground */}
      {zs.map((z, i) => <Bevel key={i} size={[W, 0.24, bed]} r={0.09} pos={[(area.x[0] + area.x[1]) / 2, 0.1, z]} color={soil} rough={0.95} />)}
      <Instances geo={plantGeo()} mats={plants.mats} cols={plants.cols} rough={0.7} side={THREE.FrontSide} />
    </group>
  );
};

export const Gubuk: React.FC<{ p: P3; rot?: number; thatch?: string; bamboo?: string }> = ({ p, rot = 0, thatch = "#c9a55c", bamboo = "#d8c27a" }) => (
  /* a field hut 2.2 x 2 m: four bamboo posts, a plank floor 0.6 m up, a thatched gable roof on two more posts, a ridge pole */
  <group position={p} rotation={[0, rot, 0]}>
    {[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([sx, sz], i) => <Tube key={i} pts={[[sx * 1.0, 0, sz * 0.9], [sx * 1.0, 1.9, sz * 0.9]]} r={0.05} color={bamboo} rough={0.5} />)}
    {[-1, 1].map((sx) => <Tube key={`r${sx}`} pts={[[sx * 1.0, 1.9, 0], [sx * 1.0, 2.55, 0]]} r={0.05} color={bamboo} rough={0.5} />)}
    <Bevel size={[2.2, 0.08, 2.0]} r={0.02} pos={[0, 0.6, 0]} ph="planks" rep={[2, 2]} color="#c89a62" />
    {[-1, 1].map((sz) => <group key={sz} position={[0, 2.22, sz * 0.62]} rotation={[sz * 0.62, 0, 0]}><Bevel size={[2.7, 0.12, 1.55]} r={0.04} ph="fabric" rep={[3, 2]} color={thatch} /></group>)}
    <Tube pts={[[-1.4, 2.6, 0], [1.4, 2.6, 0]]} r={0.06} color={bamboo} rough={0.5} />
  </group>
);
