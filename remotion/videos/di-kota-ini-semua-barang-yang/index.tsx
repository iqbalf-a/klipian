import React, { useMemo, useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import type { PerspectiveCamera } from "three";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import {
  BlockTitle,
  BlockTag,
  BlockCaptions,
} from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import { SpeedLines, ScreenFlash } from "../../src/ricks3/hyper.tsx";
import { build } from "./world.ts";
import { beats, W, sat, end } from "./cast.ts";
import type { StoryT } from "../../src/schema.ts";
import data from "./story.json";
import words from "./words.json";
export const story = data as unknown as StoryT;
const bloom: [number, number, number] = [0.29, 0.4, 1.46];
const caps = words.map((x) => ({ ...x, w: x.w.replace(/[“”]/g, "") }));
function Stage({ t }: { t: number }) {
  const { camera, scene, gl } = useThree();
  const world = useMemo(() => build(gl), [gl]);
  useLayoutEffect(() => () => world.dispose(), [world]);
  const { dist, dark } = world.update(t, camera as PerspectiveCamera, scene);
  return (
    <>
      <primitive object={world.root} />
      <OutdoorLens
        focus={() => dist}
        exposure={dark ? 1.32 : 1.04}
        bloom={bloom}
        hide={world.hidden}
        blur={dist > 9 ? 0.18 : 0.42}
        ao={0.85}
      />
    </>
  );
}
export const tags: [number, number, string][] = [
  [25, 30, "3 KALI"],
  [36, 38, "2 KALI"],
  [46, 47, "3!"],
  [74, 76, "3 PUTARAN"],
  [95, 97, "2 KALI"],
  [101, 105, "3!"],
  [218, 219, "1"],
  [219, 221, "2"],
  [221, 223, "3!"],
  [237, 239, "3!"],
  [273, 276, "20.00"],
  [276, 277, "3"],
  [277, 278, "2"],
  [278, 279, "1!"],
  [328, 330, "3 KALI"],
  [347, 349, "3!"],
];
export const Video: React.FC<{
  story: StoryT;
  layoutDebug?: boolean;
  sample?: number;
}> = ({ sample, layoutDebug }) => {
  const f = useCurrentFrame(),
    { fps } = useVideoConfig(),
    total = story.beats.reduce((n, b) => n + Math.round(b.dur * fps), 0);
  const frame = sample ?? f,
    sec = frame / fps,
    loop = sec >= end,
    t = loop ? 0 : sec;
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1920}
        camera={{ near: 0.028, far: 440 }}
        shadows
        gl={{ antialias: false }}
      >
        <Stage t={t} />
      </ThreeCanvas>
      {!layoutDebug &&
        beats.map((j) => (
          <SpeedLines
            key={j}
            t={t}
            from={W[j]}
            to={W[j] + 0.565}
            inner={0.225}
            n={37}
            ink={(t >= W[18] && t < W[115]) || (t >= W[330] && t < W[351])}
          />
        ))}
      {!layoutDebug &&
        [49, 111, 227, 242, 285, 294, 351].map((j) => (
          <ScreenFlash
            key={j}
            t={t}
            at={W[j] + 0.027}
            dur={0.197}
            peak={0.29}
            color={j === 294 ? "#ffbf6a" : "#83eaff"}
          />
        ))}
      <BlockTitle
        rows={[
          [["BARANG"], ["HILANG", true]],
          [["JATUH"], ["KE"], ["BULAN", true]],
        ]}
        size={80}
        top={121}
        alpha={
          loop
            ? sat(1 - (total - frame - 1) / (0.5 * fps))
            : sat((W[10] - t - 0.17) / 0.27)
        }
        t={t + 0.65}
      />
      {tags.map(([a, b, text]) => (
        <AbsoluteFill
          key={a}
          style={{
            transform: a >= 218 && a <= 221 ? "translateX(-284px)" : undefined,
          }}
        >
          <BlockTag
            a={W[a]}
            b={W[b] - 0.07}
            key={a}
            top={a >= 218 && a <= 221 ? 271 : 173}
            size={text.length > 6 ? 77 : 102}
            text={text}
            t={t}
          />
        </AbsoluteFill>
      ))}
      {!loop && frame > 0 && (
        <AbsoluteFill
          style={{
            transform:
              (t >= W[156] && t < W[168]) || (t >= W[246] && t < W[250])
                ? "translateY(155px)"
                : undefined,
          }}
        >
          <BlockCaptions words={caps} t={t} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
