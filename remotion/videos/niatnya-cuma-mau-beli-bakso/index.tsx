/* Niatnya cuma mau beli bakso (look mini): the cart is across the gorge; every fix brings the next problem, until a suspension bridge hangs there. The clock is jam.ts,
   the world and the men scene.ts. Two true events are shown as an old photo: Niagara 1848 and Tacoma 1940. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { DeepCtx, Richify } from "../../src/ricks3/pbr.tsx";
import { Inkify } from "../../src/ricks3/toon.tsx";
import { Ruko } from "../../src/ricks3/places.tsx";
import { Mini, Plate } from "../../src/mini/Layar.tsx";
import { clamp } from "../../src/mini/alat.ts";
import type { StoryT } from "../../src/schema.ts";
import { NIAGARA, TACOMA, TAGS, TOTAL, WIRES } from "./jam.ts";
import { createJb } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const LENS = { blur: 1.2, ao: 0.5, exposure: 0.96, maxblur: 0.008 };
const Gorge: React.FC<React.PropsWithChildren> = ({ children }) => (
  <DeepCtx.Provider value={true}>
    <Inkify><Richify>
      {children}
      <group position={[23.7, -0.04, -0.35]} rotation={[0, -Math.PI / 2, 0]} scale={0.3}>
        {["#407778", "#a3764d", "#526b7b", "#42796f", "#b08563"].map((wall, i) => (
          <Ruko key={i} p={[(i - 2) * 5.4 + (i < 2 ? -2.2 : 2.2), -0.05, -Math.abs(i - 2) * 0.75]}
            seed={21 + i} w={5.23} d={5} wall={wall} floors={i === 0 ? 3 : 2} sign="" signBg="#486467"
            awning={i % 2 ? ["#ce9a59", "#f3deb6"] : ["#327d82", "#f2dfb9"]} />
        ))}
      </group>
    </Richify></Inkify>
  </DeepCtx.Provider>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, niagara = t >= NIAGARA[0] && t < NIAGARA[1], tacoma = t >= TACOMA[0] && t < TACOMA[1], old = niagara || tacoma, paper = niagara ? "#efe3c8" : "#e9e9e6";
  const count = t >= WIRES[0] - 0.05 && t < 70.1, wires = Math.round(27572 * clamp((t - WIRES[0]) / 1.35) ** 0.7);
  return (
    <Mini make={createJb} dressing={Gorge} lens={LENS} words={WORDS} tags={TAGS} total={TOTAL} tag={!old && !count}
      filter={niagara ? "sepia(0.95) contrast(1.08) brightness(0.72) saturate(0.7)" : tacoma ? `grayscale(1) contrast(1.25) brightness(${1 + 0.05 * Math.sin(t * 41)})` : "saturate(1.12) contrast(1.055)"}>
      {old && <>
        <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 48%, transparent 55%, rgba(30,18,6,.6) 100%)" }} />
        <AbsoluteFill style={{ border: `34px solid ${paper}`, boxShadow: "inset 0 0 0 6px rgba(40,30,20,.45)" }} />
        <Plate color={paper}>{niagara ? "NIAGARA, 1848" : "TACOMA, 1940"}</Plate>
      </>}
      {count && <Plate><span style={{ display: "inline-block", minWidth: 200, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{wires.toLocaleString("id-ID")}</span> KAWAT</Plate>}
    </Mini>
  );
};
