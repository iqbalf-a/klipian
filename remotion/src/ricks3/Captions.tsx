/* ricks3 captions, to the measured spec (out/ricks-ref/measured-section.md): bold white with a black stroke, ONE word at a time (ian's choice, 2026-12-01; the measured reference shows 1-3), centred at 70.8 % of the frame height,
   changing instantly (no pop, no fade). `words` come from the voice (whisper): { w, a, b } with seconds. */
import React from "react";
import { useVideoConfig } from "remotion";
import { CAPTION_Y, captionAt, captionGroups, type CapWord } from "./captionLogic.ts";
export type { CapWord };

export const Captions: React.FC<{ words: CapWord[]; t: number; size?: number }> = ({ words, t, size = 112 }) => {
  const { height } = useVideoConfig(), text = captionAt(captionGroups(words), t).toUpperCase();
  if (!text) return null;
  const fit = Math.min(size, Math.floor((0.9 * 1080) / (text.length * 0.66 + 0.1)));   // a long word shrinks to stay inside 90 % of the width (about 0.66 em a bold capital)
  return <div style={{ position: "absolute", left: 40, right: 40, top: height * CAPTION_Y, transform: "translateY(-50%)", textAlign: "center", fontFamily: "Outfit, Arial Black, sans-serif", fontWeight: 900, fontSize: fit, lineHeight: 1.05, color: "#fff", WebkitTextStroke: `${Math.round(fit * 0.11)}px #000`, paintOrder: "stroke fill" }}>{text}</div>;
};
