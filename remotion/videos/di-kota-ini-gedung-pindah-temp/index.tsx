/* Di kota ini, gedung pindah tempat tiap malam (look blocky, Soft 3D; the world-rule story of profiles/blok-town.md rule 16): the buildings walk every night and only the
   hero's little house stays. He switches off the porch lamp he was told never to touch, the city loses its way and marches to the cliff, and the headlight of Bang Jarot's
   sleeping motorbike calls it home. Fiction, no facts (B148). The moments, the staging and the shots are in cast.ts, the places in world.ts, the people in people.ts. */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { DustCloud, ScreenFlash } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { bldAt, camAt, FROZEN, LOOP_AT, place, shotAt, T, TOTAL } from "./cast.ts";
import { Lens } from "./lens.tsx";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildWorld } from "./world.ts";

export const story = storyJson as unknown as StoryT;

const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]);
  const c = camAt(t), env = set.world.env(t), wide = (shotAt(t).r ?? 26) > 44;
  useLayoutEffect(() => {
    camera.position.set(...c.pos); camera.lookAt(...c.look); (camera as THREE.PerspectiveCamera).fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    set.world.update(t, camera); set.cast.update(t, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power;
  });
  const stop = t > T.berhenti && t < T.satu1 ? Object.keys(FROZEN).map((id) => ({ id, b: bldAt(id, t)!, at: T.berhenti + 0.1 + FROZEN[id] })) : [];
  const sit = t > T.cukur - 0.2 && t < T.nasabah ? [-1, 1] : [];
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2}>
        {stop.map(({ id, b, at }) => <DustCloud key={id} p={[b.x / 2, 0.1, b.z / 2]} t={t} at={at} size={0.9} n={9} spread={4.2} color="#b9c2d8" shade="#76809c" life={0.9} />)}
        {sit.map((s) => <DustCloud key={s} p={[(-600 + s * 4.6) / 2, 0.1, 404.6 / 2]} t={t} at={T.cukur + 0.25} size={0.6} n={8} spread={2.4} life={0.7} />)}
      </group>
      <Lens focus={Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={wide ? 0.25 : 1} />
    </>
  );
};

const HOOK: [string, boolean?][][] = [[["GEDUNG DI SINI"]], [["PINDAH", true], ["SENDIRI"]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? (T.hookEnd - t) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.45) : 0);
/** the tower's steps left to the edge, one per stride */
const left = (t: number) => Math.max(7, 10 - Math.floor(Math.max(0, t - T.menara - 1.0) / 0.5));

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, old = t >= T.kata - 0.1 && t < T.semalam - 0.15;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0a1230" }}>
      <AbsoluteFill style={{ filter: old ? "sepia(.72) contrast(1.05) brightness(1.08)" : undefined }}>
        <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 46, near: 0.2, far: 420 }} gl={{ antialias: false }}><Stage t={t} /></ThreeCanvas>
      </AbsoluteFill>
      <ScreenFlash t={t} at={T.bohlam + 0.05} dur={0.18} color="#fff2c8" peak={0.55} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="HARI INI DI SINI" t={t} a={T.nyempil} b={T.nasabah - 0.15} size={78} top={230} color="#1d78d8" />
      <BlockTag text="PETA KE-SERIBU" t={t} a={T.peta} b={T.mangkal - 0.1} size={80} top={250} />
      <BlockTag text="JANGAN DIMATIIN" t={t} a={T.lampu0} b={T.kutanya - 0.1} size={80} top={250} color="#e8322a" />
      <BlockTag text={`${left(t)} LANGKAH LAGI`} t={t} a={T.menara} b={T.di - 0.2} size={92} top={250} color="#e8322a" />
      <BlockTag text="30 BOHLAM" t={t} a={T.tiga} b={T.nggak2 - 0.1} size={96} top={260} />
      {place(t) && t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
