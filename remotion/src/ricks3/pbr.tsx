/* The "rich" set look (test, ian 2026-12-04: "objeknya sangat kuat bahkan mirip aslinya", RicksClips3000; "Ya, pakai Poly Haven"): real materials from Poly Haven CC0
   textures (public/textures/ph/<id>_Diffuse|nor_gl|Rough.jpg, 1k), clean and bright, lit by the sun, a hemisphere and a room environment for reflections.
   A world asks `useLook()` and, when it is "rich", draws <PBRMat ph="kitchen_wood" rep={[2, 1]} /> where the cartoon look draws a flat texture. */
import React, { createContext, useContext, useLayoutEffect, useMemo, useState } from "react";
import { continueRender, delayRender, staticFile } from "remotion";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import type { Look } from "./toon.tsx";

export const LookCtx = createContext<Look>("toon-line");
export const useLook = () => useContext(LookCtx);

type Maps = { map: THREE.Texture; normalMap: THREE.Texture; roughnessMap: THREE.Texture };
const cache = new Map<string, Promise<Maps>>();
const loader = new THREE.TextureLoader();
const load = (id: string): Promise<Maps> => {
  const hit = cache.get(id); if (hit) return hit;
  const one = (m: string, srgb: boolean) => loader.loadAsync(staticFile(`textures/ph/${id}_${m}.jpg`)).then((t) => { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.anisotropy = 8; if (srgb) t.colorSpace = THREE.SRGBColorSpace; return t; });
  const p = Promise.all([one("Diffuse", true), one("nor_gl", false), one("Rough", false)]).then(([map, normalMap, roughnessMap]) => ({ map, normalMap, roughnessMap }));
  cache.set(id, p); return p;
};
/** the three maps of a Poly Haven texture, repeated rep[0] x rep[1]; null until loaded (the render waits) */
export const usePH = (id: string, rep: [number, number] = [1, 1]): Maps | null => {
  const [m, setM] = useState<Maps | null>(null), [h] = useState(() => delayRender(`texture ${id}`)), advance = useThree((s) => s.advance);
  useLayoutEffect(() => { load(id).then(setM, (e) => { console.error(e); continueRender(h); }); }, [id, h]);
  // the canvas only draws on a frame change: once the maps are on the material, draw it again, then let the render go on
  useLayoutEffect(() => { if (m) { advance(performance.now()); requestAnimationFrame(() => { advance(performance.now()); continueRender(h); }); } }, [m, h, advance]);
  return useMemo(() => {
    if (!m) return null;
    const r = (t: THREE.Texture) => { const c = t.clone(); c.repeat.set(rep[0], rep[1]); c.needsUpdate = true; return c; };
    return { map: r(m.map), normalMap: r(m.normalMap), roughnessMap: r(m.roughnessMap) };
  }, [m, rep[0], rep[1]]);
};
/** a standard material with a Poly Haven texture, tinted by `color` (white = the photo's own colour) */
export const PBRMat: React.FC<{ ph: string; rep?: [number, number]; color?: string; rough?: number; metal?: number; normal?: number }> = ({ ph, rep = [1, 1], color = "#ffffff", rough = 1, metal = 0, normal = 1 }) => {
  const m = usePH(ph, rep);
  return <meshStandardMaterial key={m ? "maps" : "none"} color={color} map={m?.map ?? null} normalMap={m?.normalMap ?? null} normalScale={new THREE.Vector2(normal, normal)} roughnessMap={m?.roughnessMap ?? null} roughness={rough} metalness={metal} />;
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
