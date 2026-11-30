/* ricks3 captions, to the measured spec (out/ricks-ref/measured-section.md): bold white with a black stroke, 1-3 words at a time, centred at 70.8 % of the frame height,
   changing instantly (no pop, no fade). `words` come from the voice (whisper): { w, a, b } with seconds. */
import React from "react";
import { useVideoConfig } from "remotion";
import { CAPTION_Y, captionAt, captionGroups, type CapWord } from "./captionLogic.ts";
export type { CapWord };

export const Captions: React.FC<{ words: CapWord[]; t: number; size?: number }> = ({ words, t, size = 112 }) => {
  const { height } = useVideoConfig(), text = captionAt(captionGroups(words), t).toUpperCase();
  if (!text) return null;
  return <div style={{ position: "absolute", left: 40, right: 40, top: height * CAPTION_Y, transform: "translateY(-50%)", textAlign: "center", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: size, lineHeight: 1.05, color: "#fff", WebkitTextStroke: `${Math.round(size * 0.11)}px #000`, paintOrder: "stroke fill" }}>{text}</div>;
};
