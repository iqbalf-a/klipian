/* The "rich" set look (B99, ian 2026-12-04, RicksClips3000: "objeknya sangat kuat bahkan mirip aslinya"): real-looking materials, clean and bright, lit by the sun,
   a hemisphere and a room environment for reflections. B105 (ian 2026-12-04: no downloaded assets, the skill works outside this repo): every material is MADE IN
   CODE by proctex.ts (wood, planks, plaster, tiles, terracotta, grass, concrete, roof, brick, fabric; the old Poly Haven ids are aliases), nothing is loaded.
   A world asks `useLook()` and, when it is "rich", draws <PBRMat ph="wood" rep={[2, 1]} /> where the cartoon look draws a flat texture. */
import React, { createContext, useContext, useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Look } from "./toon.tsx";
import { materialMaps, type Maps } from "./proctex.ts";

export const LookCtx = createContext<Look>("toon-line");
export const useLook = () => useContext(LookCtx);
/** B210: the scene sets `tone: "deep"` (every new video) */
export const DeepCtx = createContext(false);
export const useDeep = () => useContext(DeepCtx);

/** the three maps of a material kind made in code (proctex.ts), repeated rep[0] x rep[1] */
export const usePH = (id: string, rep: [number, number] = [1, 1]): Maps => useMemo(() => {
  const m = materialMaps(id), r = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(rep[0], rep[1]); c.needsUpdate = true; return c; };
  return { map: r(m.map), normalMap: r(m.normalMap), roughnessMap: r(m.roughnessMap) };
}, [id, rep[0], rep[1]]);
/** a standard material of a kind made in code, tinted by `color` (white = the kind's own colour) */
export const PBRMat: React.FC<{ ph: string; rep?: [number, number]; color?: string; rough?: number; metal?: number; normal?: number }> = ({ ph, rep = [1, 1], color = "#ffffff", rough = 1, metal = 0, normal = 1 }) => {
  const m = usePH(ph, rep);
  return <meshStandardMaterial color={color} map={m.map} normalMap={m.normalMap} normalScale={new THREE.Vector2(normal, normal)} roughnessMap={m.roughnessMap} roughness={rough} metalness={metal} />;
};
/** a soft room environment for reflections and fill (no HDRI download) */
export const RichEnv: React.FC<{ intensity?: number }> = ({ intensity = 0.35 }) => {
  const { gl, scene } = useThree();
  useLayoutEffect(() => {
    const pm = new THREE.PMREMGenerator(gl), env = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = env; scene.environmentIntensity = intensity;
    return () => { scene.environment = null; env.dispose(); pm.dispose(); };
  }, [gl, scene, intensity]);
  return null;
};

/** look "rich": a world's toon materials (a video's own `meshToonMaterial`) become standard ones with the same colour and map, so every object reflects the light */
export const Richify: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const g = React.useRef<THREE.Group>(null);
  useLayoutEffect(() => {
    g.current?.traverse((o) => {
      const mesh = o as THREE.Mesh, m = mesh.material as THREE.MeshToonMaterial | undefined;
      if (!mesh.isMesh || !m || !(m as THREE.MeshToonMaterial).isMeshToonMaterial) return;
      mesh.material = new THREE.MeshStandardMaterial({ color: m.color, map: m.map, side: m.side, transparent: m.transparent, opacity: m.opacity, roughness: 0.45 });
      mesh.castShadow = mesh.receiveShadow = true;
    });
  });
  return <group ref={g}>{children}</group>;
};
