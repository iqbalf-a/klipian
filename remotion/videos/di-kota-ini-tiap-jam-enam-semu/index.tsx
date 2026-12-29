import React, { useMemo, useLayoutEffect } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";
import { BlockTitle, BlockTag, BlockCaptions } from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import { Shockwave, CubeDebris, DustCloud, SpeedLines, ColorRing, Rays } from "../../src/ricks3/hyper.tsx";
import { build } from "./world.ts";
import { stage, W, sat, end, type V } from "./shots.ts";
import type { StoryT } from "../../src/schema.ts";
import data from "./story.json";
import words from "./words.json";
export const story = data as unknown as StoryT;
const caps = words.map((q) => ({ ...q, w: q.w.replace(/[“”]/g, "") }));
const hits: [number, V, number][] = [
  [68, [0, 0.4, 0], 4],
  [70, [14, 0.4, 0], 5],
  [80, [0, 3, 4], 11],
  [161, [0, 3, 0], 5],
  [166, [0, 0, 0], 5],
  [272, [0, 1.77, -1], 2],
  [275, [4, 1, 0], 7],
  [278, [0, 3, 0], 14],
  [284, [0, 0.1, 0], 20],
  [321, [0, 1, 0], 4],
];
const bloom: [number, number, number] = [0.21, 0.31, 1.54];
function Picture({ t, fx }: { t: number; fx: boolean }) {
  const { gl, scene, camera } = useThree(),
    world = useMemo(() => build(gl), [gl]),
    lens = camera as PerspectiveCamera;
  const { eye, aim, live, at } = stage(t),
    dist = Math.hypot(...eye.map((x, j) => x - aim[j]));
  useLayoutEffect(() => () => world.dispose(), [world]);
  useLayoutEffect(() => {
    const impulse = fx ? hits.reduce((a, [j]) => a + (t >= W[j] ? (1 - sat((t - W[j]) / 0.42)) ** 3 : 0), 0) : 0;
    lens.position.set(...eye);
    lens.lookAt(aim[0], aim[1] + 0.013 * dist * impulse * Math.sin(74 * t), aim[2]);
    lens.fov = 48 + impulse * 4;
    lens.updateProjectionMatrix();
    lens.updateMatrixWorld(true);
    world.update(t, lens, scene);
  });
  return (
    <>
      <primitive object={world.root} />
      <group
        ref={(g) => {
          if (g && !world.soft.includes(g)) world.soft.push(g);
        }}
      >
        {fx &&
          hits.map(
            ([j, p, r]) =>
              Math.abs(t - W[j]) < 1.35 && (
                <React.Fragment key={j}>
                  <Shockwave p={p} t={t} at={W[j]} color="#ffb536" r={r * 1.3} />
                  <ColorRing t={t} p={p} at={W[j] + 0.09} r={r} color={j > 279 ? "#58ffff" : "#ffd45c"} life={0.86} />
                  <CubeDebris
                    t={t}
                    p={p}
                    at={W[j]}
                    n={26}
                    speed={r * 1.7}
                    size={Math.min(0.23, r * 0.035)}
                    colors={["#fc6327", "#ffe583", "#43e5df"]}
                  />
                  <DustCloud t={t} p={p} at={W[j]} life={0.63} n={10} spread={r * 0.69} size={Math.min(0.47, r * 0.087)} />
                </React.Fragment>
              ),
          )}
        {fx && at(275, 279) && (
          <Rays
            p={[4, 1, -1]}
            t={t}
            from={W[275]}
            to={W[279]}
            len={14}
            fan={6.28}
            n={29}
            opacity={0.59}
            colors={["#ff891d", "#ffef85"]}
          />
        )}
      </group>
      <OutdoorLens
        focus={() => dist}
        ao={live ? 0 : 0.85}
        hide={world.soft}
        blur={live || dist > 16 ? 0.08 : 0.44}
        bloom={bloom}
        exposure={at(154, 325) ? 1.35 : 1.06}
      />
    </>
  );
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ layoutDebug }) => {
  const f = useCurrentFrame(),
    { fps, durationInFrames } = useVideoConfig(),
    loop = f / fps >= end,
    t = loop ? 0 : f / fps;
  return (
    <AbsoluteFill>
      <ThreeCanvas width={1080} height={1920} shadows camera={{ near: 0.048, far: 700 }} gl={{ antialias: false }}>
        <Picture t={t} fx={!layoutDebug} />
      </ThreeCanvas>
      {!layoutDebug &&
        [68, 80, 161, 192, 275, 278, 321].map((j) => (
          <SpeedLines key={j} t={t} from={W[j]} to={W[j] + 0.49} inner={0.25} ink n={37} />
        ))}
      <BlockTitle
        t={t + 0.5}
        rows={[
          [["WAJIB"], ["MAIN"]],
          [
            ["PETAK", true],
            ["UMPET", true],
          ],
        ]}
        size={91}
        top={104}
        alpha={loop ? sat(1 - (durationInFrames - f - 1) / (0.5 * fps)) : sat((W[12] - t - 0.22) / 0.36)}
      />
      {(
        [
          [13, 18, "3 TAHUN"],
          [80, 85, "2.000 ORANG"],
          [123, 126, "SISA 1"],
          [184, 196, "TAYANG ULANG"],
          [220, 224, "LANGSUNG"],
          [260, 263, "10 DETIK"],
          [293, 301, "SIARAN LANGSUNG"],
          [310, 311, "3"],
          [311, 312, "2"],
          [321, 322, "0"],
        ] as [number, number, string][]
      ).map(([i, j, text]) => (
        <BlockTag key={i} a={W[i]} b={W[j] - 0.06} text={text} t={t} size={text.length > 10 ? 69 : 97} top={141} />
      ))}
      {f > 0 && !loop && <BlockCaptions words={caps} t={t} />}
    </AbsoluteFill>
  );
};
