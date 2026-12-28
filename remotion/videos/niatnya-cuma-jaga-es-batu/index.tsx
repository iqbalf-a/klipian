/* Niatnya cuma jaga es batu (look mini): keep one ice cube from melting; every fix brings the next problem, until a fridge stands on the terrace. The clock is jam.ts, the world and the men scene.ts. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DeepCtx, Richify } from "../../src/ricks3/pbr.tsx";
import { Inkify } from "../../src/ricks3/toon.tsx";
import { Mini } from "../../src/mini/Layar.tsx";
import { clamp } from "../../src/mini/alat.ts";
import type { StoryT } from "../../src/schema.ts";
import { ROOF, SUN, TAGS, TOTAL } from "./jam.ts";
import { createEs } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const Terrace: React.FC<React.PropsWithChildren> = ({ children }) => (
  <DeepCtx.Provider value={true}>
    <Inkify><Richify>{children}</Richify></Inkify>
  </DeepCtx.Provider>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, glare = clamp((t - SUN) * 3) * clamp((ROOF - t) * 4);
  return (
    <Mini make={createEs} dressing={Terrace} filter="saturate(1.12) contrast(1.065)"
      lens={{ blur: 1.45, ao: 0.55, exposure: 0.93, maxblur: 0.011 }} words={WORDS} tags={TAGS} total={TOTAL}>
      <AbsoluteFill style={{ opacity: glare, background: "radial-gradient(circle at 12% 6%, rgba(255,250,215,.95) 0, rgba(255,214,110,.38) 16%, rgba(255,170,60,.18) 42%, transparent 66%)" }} />
    </Mini>
  );
};
