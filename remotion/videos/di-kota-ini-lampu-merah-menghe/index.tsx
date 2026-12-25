/* Di kota ini, lampu merah menghentikan semuanya (look blocky, Soft 3D; the world-rule story of profiles/blok-town.md rule 16): at a red light everything stops, cars, birds,
   water, the sun; only the hero still moves, and secretly mends the city while it stands. The day he goes on strike the light stays red, until he finds his own toe over the
   line. Fiction, no facts (B148). The moments, the staging and the shots are in cast.ts, the city in world.ts, the people in people.ts. */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { AngerMark, DustCloud, Question, ScreenFlash, Sweat } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { camAt, HIT, lampAt, LOOP_AT, placeOf, shotAt, T, TOTAL, type Who } from "./cast.ts";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildWorld } from "./world.ts";

export const story = storyJson as unknown as StoryT;

const over = (w: Who, t: number, dy = 4.3): [number, number, number] => { const p = placeOf(w, t).p; return [p[0] / 2, (p[1] + dy) / 2, p[2] / 2]; };
const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { gl, scene, camera } = useThree();
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]);
  const c = camAt(t), env = set.world.env(t), wide = (shotAt(t).r ?? 26) > 30;
  useLayoutEffect(() => {
    camera.position.set(...c.pos); camera.lookAt(...c.look); (camera as THREE.PerspectiveCamera).fov = c.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    set.world.update(t, camera); set.cast.update(t, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power;
  });
  const pole: [number, number, number] = [9.4 / 2, 6.9 / 2, -8 / 2];
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2} ref={(g) => { if (g && !set.world.soft.includes(g)) set.world.soft.push(g); }}>
        <Question p={over("hero", T.nggak + 1, 4.0)} t={t} from={T.nggak + 0.5} to={T.baru - 0.3} size={0.4} />
        <Question p={over("abang", T.satukota + 1)} t={t} from={T.satukota + 0.5} to={T.wasis3 - 0.1} size={0.42} />
        <AngerMark p={[over("wasis", T.nuduh)[0] - 0.35, over("wasis", T.nuduh)[1] - 0.15, over("wasis", T.nuduh)[2] + 0.25]} t={t} from={T.nuduh - 0.2} to={T.jadi - 0.2} size={0.3} />
        <AngerMark p={[over("hero", T.aku2 + 1)[0] + 0.4, over("hero", T.aku2 + 1)[1] - 0.45, over("hero", T.aku2 + 1)[2] + 0.2]} t={t} from={T.aku2 + 0.2} to={T.makan - 0.15} size={0.3} />
        <Sweat p={over("maling", T.manjat, 3.6)} t={t} from={T.manjat - 0.1} to={T.dari - 0.1} size={0.14} />
        {[T.tiup + 0.1, T.tiup + 0.42].map((a) => <DustCloud key={a} p={[pole[0] + 0.1, pole[1] - 1.35, pole[2] + 0.25]} t={t} at={a} size={0.15} n={6} spread={0.7} color="#ffffff" shade="#dfe8f2" life={0.6} />)}
        <DustCloud p={[(16.5) / 2, 0.1, -9.4 / 2]} t={t} at={T.ibu - 0.05} size={0.3} n={7} spread={0.9} life={0.6} />
      </group>
      <OutdoorLens focus={() => Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={wide ? 0.25 : 1} hide={set.world.soft} />
    </>
  );
};

const HOOK: [string, boolean?][][] = [[["LAMPU MERAH"]], [["SEMUA", true], ["MEMBEKU"]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? (T.hookEnd - t) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.45) : 0);
const flash = (t: number) => (lampAt(t) === "red" ? 1 : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fc4e0" }}>
      {/* a stopped city loses a little of its colour, so the eye reads "stopped" before the voice says it */}
      <AbsoluteFill style={{ filter: flash(t) ? "saturate(.84) contrast(1.03)" : undefined }}>
        <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 46, near: 0.2, far: 460 }} gl={{ antialias: false }}><Stage t={t} /></ThreeCanvas>
      </AbsoluteFill>
      <ScreenFlash t={t} at={HIT.poke} dur={0.1} color="#ffffff" peak={0.18} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="MOGOK KERJA" t={t} a={T.aku2} b={T.makan - 0.15} size={86} top={250} color="#e8322a" />
      <BlockTag text="1 JAM" t={t} a={T.satujam} b={T.duajam - 0.12} size={110} top={250} color="#1d78d8" />
      <BlockTag text="2 JAM" t={t} a={T.duajam} b={T.masih - 0.12} size={110} top={250} color="#1d78d8" />
      <BlockTag text="JEMPOLKU" t={t} a={T.jempol} b={T.tarik} size={90} top={250} color="#e8322a" />
      {t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
