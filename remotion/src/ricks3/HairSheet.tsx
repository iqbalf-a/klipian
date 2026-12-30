/* B97 / B121. The actual kit draws the same person head-on and in three-quarter view. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type Person, type Pose } from "./draw.ts";
import { PORTRAITS } from "./portraits.ts";
import { FACE } from "./rig.ts";

const tileW = 512, tileH = 480;
export const HAIR_SHEET_SIZE = { width: tileW * 4, height: Math.ceil(PORTRAITS.length / 4) * tileH };
export const RicksHairSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!;
    c.fillStyle = "#23313b";
    c.fillRect(0, 0, HAIR_SHEET_SIZE.width, HAIR_SHEET_SIZE.height);
    PORTRAITS.forEach((portrait, i) => {
      const { hair, head, eyeForm } = portrait;
      const shirt = ["#377771", "#ae4537", "#415b8d", "#c77a2a"][(i + Math.floor(i / 4)) % 4];
      const p: Person = { ...portrait, skin: "#ffffff", face: "ricks", shirt, shirt2: "#faf1d6",
        garment: portrait.lashes ? "blus" : "buttons", pants: "#2b2d3c", shoe: "#5a3a22", build: "normal" };
      c.save();
      c.translate((i % 4) * tileW, Math.floor(i / 4) * tileH);
      c.fillStyle = i < 8 ? "#e2f0eb" : "#f6f0e5";
      c.fillRect(2, 2, tileW - 4, tileH - 4);
      c.fillStyle = "#1c3339";
      c.font = "bold 32px Arial";
      c.fillText(String(i + 1).padStart(2, "0") + "   " + hair, 26, 45);
      c.font = "23px Arial";
      c.fillText(head + "  /  " + eyeForm, 26, 78);
      const pose: Pose = { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98] };
      const light = { x: -0.6, y: -0.8 };
      const f = FACE.neutral();
      drawPerson(c, 390, 184, 105, p, { ...f, turn: -0.78 }, { ...pose, turn: -0.6 }, light);
      c.beginPath(); c.rect(2, 88, 298, tileH - 90); c.clip();
      drawPerson(c, 151, 252, 204, p, { ...f, turn: 0 }, pose, light);
      c.restore();
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={HAIR_SHEET_SIZE.width} height={HAIR_SHEET_SIZE.height} /></AbsoluteFill>;
};
