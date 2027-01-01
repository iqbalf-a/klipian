import React, { useMemo, useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { useCurrentFrame, useVideoConfig, AbsoluteFill } from "remotion";
import type { PerspectiveCamera } from "three";
import {
  BlockTitle,
  BlockCaptions,
  BlockTag,
} from "../../src/blocky/BlockText.tsx";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import { SpeedLines, Shockwave, Rays } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import data from "./story.json";
import words from "./words.json";
import { end, shots, start, W } from "./cast.ts";
import { build } from "./world.ts";
import { sat, type V } from "./art.ts";
export const story = data as unknown as StoryT;
const parkingShot = shots.findIndex((shot) => shot[1] === "traffic");
const drawerShot = shots.findIndex((shot) => shot[0] === 169);
const caps = words.map((x) => ({ ...x, w: x.w.replace(/[“”]/g, "") }));
const tags: [number, number, string][] = [
  [15, 16, "MASINIS?!"],
  [140, 144, "30 TAHUN?!"],
  [147, 152, "1 MENIT"],
  [161, 165, "40 RIBU!"],
  [220, 224, "30 DETIK"],
  [259, 260, "3"],
  [260, 261, "2"],
  [261, 262, "1"],
  [312, 313, "TELAT."],
  [334, 336, "SATURNUS"],
];
const hits = [15, 59, 75, 98, 121, 160, 166, 230, 263, 273, 281, 285];
const bloom: [number, number, number] = [0.24, 0.35, 1.5];
function Stage({ t }: { t: number }) {
  const { camera, gl, scene } = useThree(),
    world = useMemo(() => build(gl), [gl]);
  useLayoutEffect(() => () => world.dispose(), [world]);
  const { aim, eye, distance } = world.update(
    t,
    camera as PerspectiveCamera,
    scene,
  );
  const p = aim.map((x, i) => x + ((x - eye[i]) * 2.53) / distance) as V;
  const hit = hits.find((i) => t >= W[i] && t < W[i] + 0.5);
  return (
    <>
      <primitive object={world.root} />
      <group
        ref={(o) => {
          if (o && !world.hidden.includes(o)) world.hidden.push(o);
        }}
      >
        {hit && (
          <>
            <Shockwave
              p={p}
              t={t}
              at={W[hit]}
              r={distance * 0.58}
              color={hit === 273 ? "#c9ff55" : "#ffb72b"}
            />
            <Rays
              p={p}
              t={t}
              from={W[hit]}
              to={W[hit] + 0.46}
              n={31}
              fan={6.28}
              opacity={0.18}
              len={distance * 0.87}
              colors={["#ffce36", "#faffbe"]}
            />
          </>
        )}
      </group>
      <OutdoorLens
        focus={() => distance}
        blur={distance > 9 ? 0.17 : 0.35}
        ao={0.85}
        hide={world.hidden}
        bloom={bloom}
        exposure={1.07}
      />
    </>
  );
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({
  layoutDebug,
}) => {
  const f = useCurrentFrame(),
    { fps } = useVideoConfig(),
    durationInFrames = story.beats.reduce(
      (n, b) => n + Math.round(b.dur * fps),
      0,
    ),
    loop = f / fps >= end,
    t = loop ? 0 : f / fps;
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1920}
        shadows
        gl={{ antialias: false }}
        camera={{ near: 0.035, far: 580 }}
      >
        <Stage t={t} />
      </ThreeCanvas>
      {!layoutDebug &&
        [59, 75, 98, 160, 230, 263, 269, 273, 281, 285, 308].map((i) => (
          <SpeedLines
            key={i}
            t={t}
            from={W[i]}
            to={W[i] + 0.43}
            n={31}
            inner={0.32}
            ink
          />
        ))}
      <BlockTitle
        rows={[
          [["DILARANG"], ["DADAH", true]],
          [["KE"], ["KERETA", true], ["MERAH"]],
        ]}
        t={t + 0.52}
        size={79}
        top={112}
        alpha={
          loop
            ? sat(1 - (durationInFrames - 1 - f) / (0.5 * fps))
            : sat((W[8] - t - 0.08) / 0.29)
        }
      />
      {tags.map(([a, b, text]) => (
        <BlockTag
          key={a}
          a={W[a]}
          b={W[b] - 0.07}
          size={text.length > 7 ? 76 : 101}
          top={168}
          text={text}
          t={t}
        />
      ))}
      {!loop && f > 0 && (
        <AbsoluteFill
          style={{
            transform:
              (t >= start(parkingShot) && t < start(parkingShot + 1)) ||
              (t >= W[129] && t < W[140]) ||
              (t >= start(drawerShot) && t < W[200])
                ? "translateY(184px)"
                : undefined,
          }}
        >
          <BlockCaptions words={caps} t={t} />
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};
