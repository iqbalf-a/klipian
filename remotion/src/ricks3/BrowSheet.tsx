/* B97 check sheet: the brow shapes of the ricks face, each with a calm, a focused (frowning) and a surprised face, drawn by the kit itself (draw.ts). A still, not used by any video. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type BrowStyle, type Person } from "./draw.ts";
import { FACE } from "./rig.ts";

const STYLES: BrowStyle[] = ["garis", "lurus", "lengkung", "kacang", "pendek", "tebal"];
const FACES = ["neutral", "focus", "surprise"] as const;
export const BROW_SHEET_SIZE = { width: 2100, height: 1500 };
export const RicksBrowSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, BROW_SHEET_SIZE.width, BROW_SHEET_SIZE.height);
    STYLES.forEach((brow, i) => {
      const y = 150 + i * 230;
      c.fillStyle = "#17141c"; c.font = "800 44px Outfit, Arial"; c.textAlign = "left"; c.fillText(`${String.fromCharCode(65 + i)}  ${brow}`, 40, y + 15);
      FACES.forEach((face, j) => {
        const x = 800 + j * 500, p: Person = { skin: "#ffffff", face: "ricks", brow, hair: "sapuan", hairColor: "#2a1c16", shirt: "#2e6db4", shirt2: "#2e6db4", garment: "buttons", pants: "#2b2d3c", shoe: "#5a3a22", build: "normal" };
        c.save(); c.beginPath(); c.rect(x - 250, y - 115, 500, 230); c.clip();
        drawPerson(c, x, y + 20, 200, p, FACE[face](), { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98] }, { x: -0.6, y: -0.8 });
        c.restore();
      });
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={BROW_SHEET_SIZE.width} height={BROW_SHEET_SIZE.height} /></AbsoluteFill>;
};
