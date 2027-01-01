/* Cuma mau ke warung, version 2 (look mini): the shop is far away and about to shut, so "kamu" builds something to get there; every fix brings the next problem, until something everybody knows stands there.
   The clock is jam.ts, the world and the men scene.ts, the village kampung.ts. One true event is shown as an old photo: the air tyre of 1887 in Belfast. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DeepCtx, Richify } from "../../src/ricks3/pbr.tsx";
import { Inkify } from "../../src/ricks3/toon.tsx";
import { Mini, Plate } from "../../src/mini/Layar.tsx";
import type { StoryT } from "../../src/schema.ts";
import { C, FOTO, PINJAM, TAGS, TOTAL } from "./jam.ts";
import { createWarungJauh } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const LENS = { blur: 1.1, ao: 0.5, exposure: 0.95, maxblur: 0.007 }, JAUH = { ...LENS, blur: 0.25, maxblur: 0.0025 }, KERTAS = "#efe3c8";
const Lukis: React.FC<React.PropsWithChildren> = ({ children }) => <DeepCtx.Provider value={true}><Inkify><Richify>{children}</Richify></Inkify></DeepCtx.Provider>;

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, foto = t >= FOTO[0] && t < FOTO[1];
  return (
    <Mini make={createWarungJauh} dressing={Lukis} lens={t < C.warung || t >= PINJAM ? JAUH : LENS} words={WORDS} tags={TAGS} total={TOTAL} tag={!foto} filter={foto ? "sepia(0.95) contrast(1.08) brightness(0.72) saturate(0.7)" : "saturate(1.12) contrast(1.055)"}>
      {foto && <>
        <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 48%, transparent 55%, rgba(30,18,6,.6) 100%)" }} />
        <AbsoluteFill style={{ border: `34px solid ${KERTAS}`, boxShadow: "inset 0 0 0 6px rgba(40,30,20,.45)" }} />
        <Plate color={KERTAS}>BELFAST, 1887</Plate>
      </>}
    </Mini>
  );
};
