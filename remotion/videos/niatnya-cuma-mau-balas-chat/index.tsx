/* Cuma mau balas chat (look mini): a hill stands between the phone and the mast, so "kamu" builds something to stand on; every fix brings the next problem, until something everybody knows stands there.
   The clock is jam.ts, the world and the men scene.ts, the tea village bukit.ts. One true event is shown as an old photo: the ball of Taipei 101 in the typhoon of August 2015. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DeepCtx, Richify } from "../../src/ricks3/pbr.tsx";
import { Inkify } from "../../src/ricks3/toon.tsx";
import { Mini, Plate } from "../../src/mini/Layar.tsx";
import type { StoryT } from "../../src/schema.ts";
import { C, FOTO, TAGS, TOTAL } from "./jam.ts";
import { createBalasChat } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const LENS = { blur: 0.9, ao: 0.5, exposure: 0.95, maxblur: 0.006 }, JAUH = { ...LENS, blur: 0.15, maxblur: 0.0015 }, KERTAS = "#efe3c8";
/** the shots that show the whole place */
const LUAS: [number, number][] = [[0, C.gagal], [C.bukit, C.bata], [C.naik, C.hujan], [C.aman, C.belum], [C.layar, C.oleng], [C.silang, C.mabuk], [C.hasil, C.habis], [C.bawah2, TOTAL + 1]];
const Lukis: React.FC<React.PropsWithChildren> = ({ children }) => <DeepCtx.Provider value={true}><Inkify><Richify>{children}</Richify></Inkify></DeepCtx.Provider>;

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, foto = t >= FOTO[0] && t < FOTO[1], gelap = t < C.cantol ? Math.min(1, Math.max(0, (t - 26.5) / 0.9)) : 0;
  return (
    <Mini make={createBalasChat} dressing={Lukis} lens={LUAS.some(([a, b]) => t >= a && t < b) ? JAUH : LENS} words={WORDS} tags={TAGS} total={TOTAL} tag={!foto} filter={foto ? "sepia(0.95) contrast(1.08) brightness(0.72) saturate(0.7)" : `saturate(${1.12 - 0.17 * gelap}) contrast(1.055) brightness(${1 - 0.14 * gelap})`}>
      {foto && <>
        <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 48%, transparent 55%, rgba(30,18,6,.6) 100%)" }} />
        <AbsoluteFill style={{ border: `34px solid ${KERTAS}`, boxShadow: "inset 0 0 0 6px rgba(40,30,20,.45)" }} />
        <Plate color={KERTAS}>TAIPEI, 2015</Plate>
      </>}
    </Mini>
  );
};
