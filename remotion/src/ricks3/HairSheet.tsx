/* B97 check sheet: the eight drawn hair cuts and the shoes of the ricks face, drawn by the kit itself (draw.ts), one person each. A still, not used by any video. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type HairCut, type Person } from "./draw.ts";
import { FACE } from "./rig.ts";

const CUTS: [HairCut, string, string, string][] = [
  ["acak", "#4a2c1c", "#c0392b", "talk"], ["sapuan", "#20181a", "#2e6db4", "neutral"], ["jabrik", "#2a2230", "#3d8b5a", "focus"], ["belah", "#3a2416", "#d98a1f", "talk"],
  ["jambul", "#171419", "#7a4fb0", "neutral"], ["cepak", "#5a5350", "#2a8c8c", "focus"], ["keriting", "#2b1b14", "#b8324f", "talk"], ["undercut", "#6b3a1e", "#4d4d6b", "surprise"],
];
export const HAIR_SHEET_SIZE = { width: 2000, height: 1700 };
export const RicksHairSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, HAIR_SHEET_SIZE.width, HAIR_SHEET_SIZE.height);
    CUTS.forEach(([hair, hc, shirt, face], i) => {
      const x = 250 + (i % 4) * 500, y = 300 + Math.floor(i / 4) * 820, p: Person = { skin: "#ffffff", face: "ricks", hair, hairColor: hc, shirt, shirt2: shirt, garment: "buttons", pants: "#2b2d3c", shoe: "#5a3a22", build: "normal" };
      const f = FACE[face as keyof typeof FACE](); if (face === "talk") f.mouth = { shape: "talk", x: 0.01 };
      drawPerson(c, x, y, 220, p, f, { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98], turn: i % 2 ? 0.4 : 0 }, { x: -0.6, y: -0.8 });
      c.fillStyle = "#17141c"; c.font = "800 40px Outfit, Arial"; c.textAlign = "center"; c.fillText(hair, x, y - 150);
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={HAIR_SHEET_SIZE.width} height={HAIR_SHEET_SIZE.height} /></AbsoluteFill>;
};
