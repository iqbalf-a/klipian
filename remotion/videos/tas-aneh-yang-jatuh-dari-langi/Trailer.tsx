/* The trailer at the start, and the loop back to it: three moments out of episode 4 (published, never changed), filmed again from that video's own world and people. Only its effects are
   drawn here, and there are no boards and no captions of its own. */
import React, { useLayoutEffect, useMemo } from "react";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { impactOffset } from "../../src/blocky/camera.ts";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import { Explosion, Lightning, Rays, Shockwave } from "../../src/ricks3/hyper.tsx";
import { DIAL, T as A } from "../di-kota-ini-semua-orang-waji-2/cast.ts";
import { buildCast } from "../di-kota-ini-semua-orang-waji-2/people.ts";
import { buildWorld } from "../di-kota-ini-semua-orang-waji-2/world.ts";
import { camAt, shotAt, clock } from "./cast.ts";

const D: [number, number, number] = [DIAL[0] / 2, DIAL[1] / 2, DIAL[2] / 2 + 1], BLOOM: [number, number, number] = [0.28, 0.45, 1.5];
export const Trailer: React.FC<{ t: number }> = ({ t: t0 }) => {
  const { gl, scene, camera } = useThree(), c = camAt(t0), s = shotAt(t0), t = s.aura?.(clock(t0)) ?? 0;
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]), env = set.world.env(t);
  { const u = t - A.ledak, k = u > 0 && u < 0.5 ? impactOffset(u, 0.5, 0.7) : 0, j = (u > 0 && u < 1 ? 0.1 * (1 - u) : t > A.gemetar0 - 0.3 && t < A.kakak ? 0.03 : 0), x = j * Math.sin(t * 61), y = j * Math.sin(t * 47 + 1) + k; camera.position.set(c.pos[0] + x, Math.max(0.35, c.pos[1] + y), c.pos[2]); camera.lookAt(c.look[0] + x, c.look[1] + y, c.look[2]); (camera as THREE.PerspectiveCamera).fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
  useLayoutEffect(() => { set.world.update(t, camera); set.cast.update(t, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power; });
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2} ref={(g) => { if (g && !set.world.soft.includes(g)) set.world.soft.push(g); }}>
        {t > A.muter && t < A.krek + 0.2 && [0, 1, 2, 3, 4, 5, 6].map((k) => <Lightning key={k} a={[D[0] + 8 * Math.sin(k * 0.9), D[1] + 8 * Math.cos(k * 0.9), D[2]]} b={[D[0] + 15 * Math.sin(k * 0.9 + 0.3), D[1] + 13 * Math.cos(k * 0.9 + 0.3), D[2] + 2]} t={t + 0.04 * k} from={A.muter + 0.1} to={A.krek + 0.2} color="#ffb04a" w={0.16} branches={3} />)}
        <Explosion p={D} t={t} at={A.ledak} size={5.5} ring="#ffb04a" /><Shockwave p={[0, 0.1, -10]} t={t} at={A.ledak} r={26} shards={24} color="#ffe0a0" shard="#c9983f" />
        <Rays p={[D[0], D[1] - 6, D[2] - 3]} t={t} from={A.ledak} to={A.ledak + 0.9} n={22} len={44} colors={["#ffb04a", "#ff7a2a", "#ffe0a0"]} opacity={0.2} fan={Math.PI * 2} />
      </group>
      <OutdoorLens focus={() => Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={s.r > 36 ? 0.15 : 0.9} ao={0.85} hide={set.world.soft} bloom={BLOOM} />
    </>
  );
};
