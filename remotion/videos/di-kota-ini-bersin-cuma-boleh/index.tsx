/* Di kota ini, bersin cuma boleh sekali setahun (look blocky, Soft 3D; the world-rule story of profiles/blok-town.md rule 16): everybody gets one sneeze a year and it hits like
   a storm; mine have been shut in with a clothes peg for twelve years, until the dust of everybody else's comes down on the city as a black ceiling. Fiction, no facts (B148).
   The moments, the staging and the shots are in cast.ts, the city and the cloud in world.ts, the people in people.ts; the peaks are the table of TREATMENT.md (B198). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import { impactOffset } from "../../src/blocky/camera.ts";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { DustCloud, Rays, ScreenFlash, SpeedLines, Streaks, Sweat } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { camAt, clock, FLY, GANG, LOOP_AT, placeOf, shotAt, SPOT, T, TCHI, TOTAL, type Who } from "./cast.ts";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildWorld } from "./world.ts";

export const story = storyJson as unknown as StoryT;

const over = (w: Who, t: number, dy = 4.0, dx = 0): [number, number, number] => { const p = placeOf(w, t).p; return [(p[0] + dx) / 2, (p[1] + dy) / 2, p[2] / 2]; };
/** the peaks: [second, studs of shake, degrees of lens punch] (TREATMENT.md) */
const PEAKS: [number, number, number][] = [[T.bersin + 0.04, 0.5, 6], [T.rtBersin + 0.08, 0.16, 6], [T.ngipas, 0.2, 4], [T.ngeringin, 0.14, 4], [T.nikahan, 0.3, 6], [T.turun, 0.5, 5], [T.dilepas, 0.08, 5], [TCHI + 0.02, 3.2, 7], [T.dua + 0.72, 0.3, 4], [T.saking + 0.1, 0.6, 4]];
const kick = (t: number) => PEAKS.reduce((s, [a, amp, f]) => { const u = (t - a) / 0.5; return u < 0 || u >= 1 ? s : { y: s.y + impactOffset(t - a, 0.5, amp), fov: s.fov + f * (1 - u) ** 3 }; }, { y: 0, fov: 0 });
/** the storm of the big sneeze and the slide keep the lens trembling */
const tremble = (t: number) => (t > T.dua + 0.6 && t < T.bolong - 0.2 ? 0.07 : t > T.saking && t < T.mundur + 0.9 ? 0.12 : 0);

const Stage: React.FC<{ t: number }> = ({ t: t0 }) => {
  const { gl, scene, camera } = useThree(), t = clock(t0);
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]);
  const c = camAt(t0), env = set.world.env(t0), wide = shotAt(t0).r > 36;
  useLayoutEffect(() => {
    const k = kick(t), j = tremble(t), jx = j * Math.sin(t * 61), jy = j * Math.sin(t * 47 + 1) + k.y; camera.position.set(c.pos[0] + jx, c.pos[1] + jy, c.pos[2]); camera.lookAt(c.look[0] + jx, c.look[1] + jy, c.look[2]); (camera as THREE.PerspectiveCamera).fov = c.fov + k.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    set.world.update(t0, camera); set.cast.update(t0, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power;
  });
  const fly = (i: number) => (u: number): [number, number, number] => { const p = placeOf((["c0", "c1", "c2", "c4"] as Who[])[i], u).p; return [p[0] / 2, (p[1] + 1.4) / 2, p[2] / 2]; };
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2} ref={(g) => { if (g && !set.world.soft.includes(g)) set.world.soft.push(g); }}>
        <DustCloud p={[-1.4, 0.1, -7.4]} t={t} at={T.bersin + 0.1} size={0.4} n={12} spread={3.2} life={0.9} />
        <DustCloud p={[(GANG.x0 + 6) / 2, 0.1, GANG.z / 2]} t={t} at={T.rtBersin + 0.12} size={0.34} n={12} spread={2.4} life={0.9} />
        {[0, 1, 2, 3].map((i) => <Streaks key={i} path={fly(i)} t={t} from={FLY} to={FLY + 0.6} n={7} len={1.5} r={0.34} color="#ffffff" />)}
        {[0, 1, 2].map((i) => <DustCloud key={i} p={[(-2.8 + 2.8 * i) / 2, 0.08, -10.2]} t={t} at={T.semua + 0.1 + 0.14 * i} size={0.24} n={8} spread={1.2} life={0.7} />)}
        <Sweat p={over("hero", T.aku, 3.5, 0.2)} t={t} from={T.aku - 0.1} to={T.sekarang - 0.1} size={0.15} />
        <Sweat p={over("hero", T.jangan, 3.5, -0.1)} t={t} from={T.jangan + 0.6} to={T.masalah - 0.12} size={0.1} />
        <Sweat p={over("adik", T.jangan3 + 0.3, 2.7, 0.1)} t={t} from={T.jangan3 + 0.2} to={LOOP_AT} size={0.12} />
        <Rays p={[SPOT[0] / 2, 26, SPOT[2] / 2 - 6]} t={t} from={T.semua2 + 0.3} to={T.biru + 0.1} len={22} n={22} colors={["#fff2c4", "#ffe08a", "#ffffff"]} opacity={0.55} fan={Math.PI * 2} />
      </group>
      <OutdoorLens focus={() => Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={wide ? 0.2 : 1} ao={t > T.ngumpul - 0.12 && t < T.biru - 0.1 ? 0 : 0.85} hide={set.world.soft} />
    </>
  );
};

const HOOK: [string, boolean?][][] = [[["BERSIN"]], [["SEKALI", true], ["SETAHUN"]]];
const hookAlpha = (t: number) => (t < T.dan - 0.32 ? 1 : t < T.dan - 0.12 ? (T.dan - 0.12 - t) / 0.2 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.45) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fc4e0" }}>
      <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 46, near: 0.2, far: 900 }} gl={{ antialias: false }}><Stage t={t} /></ThreeCanvas>
      <SpeedLines t={t} from={T.bersin + 0.04} to={T.bersin + 0.6} cx={0.35} cy={0.55} ink={false} inner={0.19} />
      <SpeedLines t={t} from={T.rtBersin + 0.06} to={T.rtBersin + 0.52} cx={0.5} cy={0.45} ink={false} inner={0.19} />
      <SpeedLines t={t} from={T.dilepas} to={T.dilepas + 0.6} cx={0.44} cy={0.45} ink={false} inner={0.19} />
      <SpeedLines t={t} from={T.dua + 0.72} to={T.semua2 + 0.05} cx={0.45} cy={0.5} ink={false} inner={0.2} />
      <ScreenFlash t={t} at={TCHI - 0.02} dur={0.18} color="#ffffff" peak={0.7} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="40 RUMAH" t={t} a={T.empat} b={T.orang - 0.2} size={96} top={250} color="#e8322a" />
      <BlockTag text="UMUR 12" t={t} a={T.umurku + 0.3} b={T.jatahku - 0.1} size={100} top={250} color="#1d78d8" />
      <BlockTag text="JATAH: 12" t={t} a={T.jatahku} b={T.jatahEnd + 0.5} size={100} top={250} color="#e8322a" />
      <BlockTag text="JAM 9" t={t} a={T.jam9 + 0.7} b={T.jam10 - 0.12} size={110} top={250} color="#1d78d8" />
      <BlockTag text="JAM 10" t={t} a={T.jam10} b={T.jam11 - 0.12} size={110} top={250} color="#1d78d8" />
      <BlockTag text="JAM 11" t={t} a={T.jam11} b={T.satu - 0.3} size={110} top={250} color="#e8322a" />
      {t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
