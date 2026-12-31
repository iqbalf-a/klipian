import React, { useLayoutEffect, useMemo } from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";
import type { StoryT } from "../../src/schema.ts";
import {
  BlockTitle,
  BlockTag,
  BlockCaptions,
} from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import {
  Shockwave,
  CubeDebris,
  ColorRing,
  Rays,
  SpeedLines,
} from "../../src/ricks3/hyper.tsx";
import { build } from "./world.ts";
import { W, sat, end } from "./cast.ts";
import data from "./story.json";
import words from "./words.json";
import type { V } from "./forms.ts";
export const story = data as unknown as StoryT;
const bloom: [number, number, number] = [0.25, 0.31, 1.49];
const caps = words.map((x) => ({ ...x, w: x.w.replace(/[“”]/g, "") }));
const splashes: [number, V, number][] = [
  [33, [0, -0.38, 1.7], 1.5],
  [40, [1, -0.31, 1.8], 1.7],
  [103, [0, -0.33, 1.6], 1.51],
  [127, [0.71, 1.75, 0.78], 0.83],
  [131, [0, 0.06, 0.71], 3.7],
  [142, [-2, 0.1, -6], 5.5],
  [178, [0, -0.2, 0], 4],
  [181, [0, 9.3, -1], 5.2],
  [203, [0, 1, 0], 16],
  [265, [1.4, 1.44, 0], 2.2],
  [286, [0, 2.25, -1], 3],
  [300, [0, 2, 3], 6],
  [302, [0, 0.05, -0.47], 3.81],
  [316, [0, -0.36, 1.88], 1.7],
];
function Stage({ t, fx }: { t: number; fx: boolean }) {
  const { scene, gl, camera } = useThree(),
    world = useMemo(() => build(gl), [gl]);
  const { dist } = world.update(t, camera as PerspectiveCamera, scene);
  useLayoutEffect(() => () => world.dispose(), [world]);
  return (
    <>
      <primitive object={world.root} />
      <group
        ref={(o) => {
          if (o && !world.hidden.includes(o)) world.hidden.push(o);
        }}
      >
        {fx &&
          splashes.map(([i, p, r]) => {
            const at = W[i],
              sun = i === 127 || i === 265 || i === 286 || i === 302;
            if (t < at || t >= at + 0.72) return null;
            const c = sun ? "#ffb52b" : "#6cfaff";
            return (
              <React.Fragment key={i}>
                <Shockwave p={p} t={t} at={at} r={r} color={c} />
                <ColorRing
                  p={p}
                  t={t}
                  at={at + 0.09}
                  r={r * 0.87}
                  life={0.58}
                  color={c}
                />
                <CubeDebris
                  p={p}
                  t={t}
                  at={at}
                  n={43}
                  speed={r * 1.96}
                  size={Math.min(0.16, 0.051 * r)}
                  colors={
                    sun
                      ? ["#ff541a", "#ffde24", "#ffff91"]
                      : ["#a7fdff", "#42c3e7", "#edfaff"]
                  }
                />
                {r > 3 && (
                  <Rays
                    p={[p[0], p[1], p[2] - 1.8]}
                    t={t}
                    from={at}
                    to={at + 0.51}
                    n={27}
                    fan={6.28}
                    opacity={0.19}
                    len={r * 1.93}
                    colors={[c, "#fffed6"]}
                  />
                )}
              </React.Fragment>
            );
          })}
      </group>
      <OutdoorLens
        focus={() => dist}
        ao={0.85}
        hide={world.hidden}
        bloom={bloom}
        exposure={t >= W[181] && t < W[302] ? 1.27 : 1.07}
        blur={dist > 10 ? 0.08 : 0.34}
      />
    </>
  );
}
const tags: [number, number, string][] = [
  [96, 99, "+100 RIBU?"],
  [146, 150, "7 KAPAL LAGI"],
  [178, 179, "GULUNG!"],
  [220, 223, "MANCING MANUSIA?!"],
  [252, 253, "3"],
  [253, 254, "2"],
  [266, 267, "1"],
  [274, 277, "KEKECILAN!"],
];
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({
  layoutDebug,
}) => {
  const frame = useCurrentFrame(),
    { durationInFrames, fps } = useVideoConfig(),
    loop = frame / fps >= end,
    t = loop ? 0 : frame / fps;
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1920}
        shadows
        camera={{ near: 0.035, far: 650 }}
        gl={{ antialias: false }}
      >
        <Stage t={t} fx={!layoutDebug} />
      </ThreeCanvas>
      {!layoutDebug &&
        [131, 142, 178, 181, 265, 289, 300].map((i) => (
          <SpeedLines
            key={i}
            t={t}
            from={W[i]}
            to={W[i] + 0.5}
            inner={0.28}
            ink
            n={32}
          />
        ))}
      <BlockTitle
        rows={[
          [["JANGAN"], ["AMBIL", true]],
          [["YANG"], ["NGAPUNG!", true]],
        ]}
        t={t + 0.53}
        top={106}
        size={88}
        alpha={
          loop
            ? sat(1 - (durationInFrames - 1 - frame) / (0.5 * fps))
            : sat((W[10] - t - 0.19) / 0.31)
        }
      />
      {tags.map(([a, b, s]) => (
        <BlockTag
          key={a}
          text={s}
          a={W[a]}
          b={W[b] - 0.06}
          top={167}
          size={s.length > 10 ? 68 : 106}
          t={t}
        />
      ))}
      {!loop && frame > 0 && <BlockCaptions words={caps} t={t} />}
    </AbsoluteFill>
  );
};
