/* Niatnya cuma mau jualan es teh (look mini): nobody comes by, so "kamu" gets friends to sell too; every fix brings the next problem, until something everybody knows stands there. The clock is jam.ts,
   the world and the men scene.ts. One true event is shown as an old photo: the moving belt of 1898 in London. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DeepCtx, Richify } from "../../src/ricks3/pbr.tsx";
import { Inkify } from "../../src/ricks3/toon.tsx";
import { Mini, Plate } from "../../src/mini/Layar.tsx";
import { seg } from "../../src/mini/alat.ts";
import type { StoryT } from "../../src/schema.ts";
import { HARRODS, OVEN, TAGS, TOTAL } from "./jam.ts";
import { createEs } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const LENS = { blur: 1.1, ao: 0.5, exposure: 0.95, maxblur: 0.007 }, KERTAS = "#efe3c8";
const Lukis: React.FC<React.PropsWithChildren> = ({ children }) => <DeepCtx.Provider value={true}><Inkify><Richify>{children}</Richify></Inkify></DeepCtx.Provider>;

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, foto = t >= HARRODS[0] && t < HARRODS[1], panas = t < 53.42 ? seg(t, OVEN - 0.1, OVEN + 0.3) : 0;
  return (
    <Mini make={createEs} dressing={Lukis} lens={LENS} words={WORDS} tags={TAGS} total={TOTAL} tag={!foto} filter={foto ? "sepia(0.95) contrast(1.08) brightness(0.72) saturate(0.7)" : "saturate(1.12) contrast(1.055)"}>
      {panas > 0 && <AbsoluteFill style={{ opacity: panas, mixBlendMode: "multiply", background: "radial-gradient(80% 60% at 50% 42%, #ffd9a0 20%, #ff8a3c 100%)" }} />}
      {foto && <>
        <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 48%, transparent 55%, rgba(30,18,6,.6) 100%)" }} />
        <AbsoluteFill style={{ border: `34px solid ${KERTAS}`, boxShadow: "inset 0 0 0 6px rgba(40,30,20,.45)" }} />
        <Plate color={KERTAS}>HARRODS, 1898</Plate>
      </>}
    </Mini>
  );
};
