import React, { useMemo, useLayoutEffect } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";
import { BlockTitle, BlockCaptions, BlockTag } from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import {
  Shockwave,
  ColorRing,
  Lightning,
  Rays,
  DustCloud,
  CubeDebris,
  Twinkle,
  SpeedLines,
} from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import script from "./story.json";
import words from "./words.json";
import { build } from "./world.ts";
import { W, end, clamp, view, hits, type V } from "./route.ts";
export const story = script as unknown as StoryT;
const captions = words.map((q) => ({ ...q, w: q.w.replace(/[“”]/g, "") }));
function Marks({ t }: { t: number }) {
  const impacts: [number, V, number][] = [
    [15, [0, 0.12, 0], 0.94],
    [40, [0, 0.71, 0], 0.81],
    [63, [0, 0.12, 0], 1.37],
    [148, [0, 0.43, 0], 1.24],
    [164, [0, 0.17, 0], 1.5],
  ];
  return (
    <>
      <Twinkle p={[0.23, 1.01, 0.59]} t={t} at={W[220]} size={0.082} color="#ffcd55" />
      {impacts.map(
        ([i, p, r]) =>
          Math.abs(t - W[i]) < 1.25 && (
            <React.Fragment key={i}>
              <Shockwave p={p} t={t} at={W[i]} color="#ffbb38" r={r * 1.62} />
              <DustCloud p={p} t={t} at={W[i]} n={11} life={0.66} size={r * 0.094} spread={r * 0.76} />
              <CubeDebris
                p={p}
                t={t}
                at={W[i]}
                size={r * 0.048}
                n={17}
                speed={r * 1.76}
                colors={["#ffa627", "#ef5350", "#ffdf91"]}
              />
            </React.Fragment>
          ),
      )}
      {(
        [
          [29, [0, 17, 0], 17],
          [207, [7.5, 8.6, 0], 2],
          [229, [0, 1.7, 0], 4.7],
        ] as [number, V, number][]
      ).map(
        ([i, p, r]) =>
          Math.abs(t - W[i]) < 2 &&
          [0, 0.16, 0.32].map((offset) => (
            <ColorRing
              key={i + offset}
              p={p}
              t={t}
              at={W[i] + offset}
              color={i === 207 ? "#ff3652" : "#3beafa"}
              r={r}
              life={1.48}
            />
          )),
      )}
      {t >= W[29] &&
        t < W[31] &&
        [-1, 1].map((s) => (
          <Lightning key={s} a={[s * 6, 17, 0]} b={[s * 9, 5, 2]} t={t} from={W[29]} to={W[31]} w={0.21} color="#50dfff" />
        ))}
      {t >= W[176] && t < W[178] && (
        <Lightning t={t} a={[0, 10, 0.5]} b={[0.4, 8.6, 0]} from={W[176]} to={W[178]} w={0.064} color="#ffcf27" />
      )}
      {t >= W[229] && t < W[234] && (
        <Rays
          p={[0, 1.85, -1.52]}
          t={t}
          from={W[229]}
          to={W[234]}
          len={9.4}
          n={28}
          fan={6.28}
          colors={["#fca740", "#ff5cb7", "#4bebff"]}
          opacity={0.71}
        />
      )}
      {t >= W[281] && t < W[285] && <Twinkle p={[0.24, 1.32, 0.56]} t={t} at={W[281]} size={0.33} color="#ffe666" />}
    </>
  );
}
const bloom: [number, number, number] = [0.2, 0.34, 1.61];
function Scene({ t, fx }: { t: number; fx: boolean }) {
  const { gl, camera, scene } = useThree(),
    world = useMemo(() => build(gl), [gl]),
    lens = camera as PerspectiveCamera;
  const { eye, aim, fov } = view(t);
  const focus = Math.hypot(...eye.map((x, i) => x - aim[i]));
  useLayoutEffect(() => () => world.dispose(), [world]);
  useLayoutEffect(() => {
    const i = hits.find((j) => t >= W[j] && t < W[j] + 0.5),
      hit = i && fx ? (1 - 2 * (t - W[i])) ** 3 : 0;
    const dy = hit * Math.min(0.46, 0.015 * focus) * Math.sin(75 * t);
    lens.position.set(eye[0], eye[1] + dy, eye[2]);
    lens.lookAt(aim[0], aim[1] + dy, aim[2]);
    lens.fov = fov + 5 * hit;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld(true);
    world.update(t, lens, scene);
  });
  return (
    <>
      <primitive object={world.root} />
      <group
        scale={2}
        ref={(g) => {
          if (g && !world.soft.includes(g)) world.soft.push(g);
        }}
      >
        {fx && <Marks t={t} />}
      </group>
      <OutdoorLens
        focus={() => focus}
        blur={focus < 3 ? 0.085 : focus > 24 ? 0.12 : 0.67}
        bloom={bloom}
        hide={world.soft}
        ao={0.85}
      />
    </>
  );
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ layoutDebug }) => {
  const frame = useCurrentFrame(),
    { fps, durationInFrames } = useVideoConfig(),
    loop = frame / fps >= end,
    t = loop ? 0 : frame / fps;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={1080} height={1920} shadows camera={{ near: 0.06, far: 1300 }} gl={{ antialias: false }}>
        <Scene t={t} fx={!layoutDebug} />
      </ThreeCanvas>
      {!layoutDebug &&
        [15, 29, 63, 164, 207, 229].map((i) => (
          <SpeedLines key={i} t={t} from={W[i]} to={W[i] + 0.57} inner={0.24} ink n={37} />
        ))}
      <BlockTitle
        t={t + 0.42}
        top={111}
        size={91}
        rows={[
          [["WAJIB"], ["PAKAI"]],
          [
            ["TOPI", true],
            ["BESI", true],
          ],
        ]}
        alpha={loop ? clamp(1 - (durationInFrames - 1 - frame) / (0.5 * fps)) : clamp((W[9] - 0.24 - t) / 0.32)}
      />
      <BlockTag text="10 DETIK" t={t} a={W[82]} b={W[84] - 0.24} top={142} size={110} />
      <BlockTag text="LANGKA!" t={t} a={W[281]} b={W[282]} top={140} size={124} />
      {frame > 0 && !loop && <BlockCaptions words={captions} t={t} />}
    </AbsoluteFill>
  );
};
