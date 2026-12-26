/* Niatnya cuma mau beli bakso (look mini): the cart is across the gorge; every fix brings the next problem, until a suspension bridge hangs there. The clock is jam.ts,
   the world and the men scene.ts. Two true events are shown as an old photo: Niagara 1848 and Tacoma 1940. */
import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Mini, Plate } from "../../src/mini/Layar.tsx";
import { clamp } from "../../src/mini/alat.ts";
import type { StoryT } from "../../src/schema.ts";
import { NIAGARA, TACOMA, TAGS, TOTAL, WIRES } from "./jam.ts";
import { createJb } from "./scene.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;

const LENS = { blur: 1.1, ao: 0.6, exposure: 0.9, maxblur: 0.007 };
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, niagara = t >= NIAGARA[0] && t < NIAGARA[1], tacoma = t >= TACOMA[0] && t < TACOMA[1], old = niagara || tacoma, paper = niagara ? "#efe3c8" : "#e9e9e6";
  const count = t >= WIRES[0] - 0.05 && t < 70.1, wires = Math.round(27572 * clamp((t - WIRES[0]) / 1.35) ** 0.7);
  return (
    <Mini make={createJb} lens={LENS} words={WORDS} tags={TAGS} total={TOTAL} tag={!old && !count}
      filter={niagara ? "sepia(0.95) contrast(1.08) brightness(0.72) saturate(0.7)" : tacoma ? `grayscale(1) contrast(1.25) brightness(${1 + 0.05 * Math.sin(t * 41)})` : undefined}>
      {old && <>
        <AbsoluteFill style={{ background: "radial-gradient(75% 60% at 50% 48%, transparent 55%, rgba(30,18,6,.6) 100%)" }} />
        <AbsoluteFill style={{ border: `34px solid ${paper}`, boxShadow: "inset 0 0 0 6px rgba(40,30,20,.45)" }} />
        <Plate color={paper}>{niagara ? "NIAGARA, 1848" : "TACOMA, 1940"}</Plate>
      </>}
      {count && <Plate><span style={{ display: "inline-block", minWidth: 190, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{wires.toLocaleString("id-ID")}</span> KAWAT</Plate>}
    </Mini>
  );
};
