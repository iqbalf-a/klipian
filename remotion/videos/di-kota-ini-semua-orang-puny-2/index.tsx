import { Effects } from "./effects.tsx";
import { focusTimes } from "./action.ts";
import { SpeedLines } from "../../src/ricks3/hyper.tsx";
import React, { useMemo, useLayoutEffect } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import {
  BlockCaptions,
  BlockTitle,
  BlockTag,
} from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import json from "./story.json";
import words from "./words.json";
import { world } from "./world.ts";
import { tags } from "./tags.ts";
export const story = json as unknown as StoryT;
export function Stage({ t }: { t: number }) {
  const state = useMemo(world, []),
    camera = useThree((s) => s.camera);
  useLayoutEffect(() => state.update(t, camera), [t, state, camera]);
  return (
    <>
      <color attach="background" args={["#49bcfa"]} />
      <fog attach="fog" args={["#b8eaff", 24, 91]} />
      <primitive object={state.root} />
      <Effects t={t} />
    </>
  );
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1920}
        camera={{ fov: 46, near: 0.1, far: 150 }}
      >
        <Stage t={t} />
      </ThreeCanvas>
      {focusTimes.map(([from, to]) => (
        <SpeedLines key={from} t={t} from={from} to={to} inner={0.18} n={86} />
      ))}
      <BlockTitle
        rows={[[["AKU LEVEL 0"]], [["MEREKA MATI?!", true]]]}
        t={t}
        alpha={t < 4.16 || t >= 153.62 ? 1 : 0}
      />
      {tags.map(([a, b, text]) => (
        <BlockTag key={a} a={a} b={b} text={text} size={83} t={t} top={260} />
      ))}
      <BlockCaptions t={t >= 153.62 ? 0 : t} words={words} />
    </AbsoluteFill>
  );
};
