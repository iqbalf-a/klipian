/* B123 (ian 2026-12-06: "buatkan desain karakter perempuan yang lebih bagus", then "Baris A"): the approved women of the ricks3 kit, drawn by draw.ts
   from WOMAN_SAMPLES (roles.ts): their own hair (ponytail, pigtails, bob, long, top bun, braid) or a hijab, skirts, a blus or a gamis, long sleeves,
   and the face of option A: lashes, no blush, no lip colour. The last one is a man, for scale. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type Person } from "./draw.ts";
import { FACE } from "./rig.ts";
import { WOMAN_SAMPLES } from "./roles.ts";

const MAN: [string, Person] = ["(laki-laki)", { skin: "#ffffff", face: "ricks", shoe: "#3a2a22", build: "normal", role: "warga", hair: "jabrik", hairColor: "#20181a", shirt: "#2e6db4", shirt2: "#1f4d80", garment: "tee", pants: "#3c3a36", head: "kotak" }];
const ALL = [...WOMAN_SAMPLES, MAN];
const CW = 330, H = 720;
export const WOMEN_SHEET_SIZE = { width: ALL.length * CW, height: H };
export const RicksWomenSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, WOMEN_SHEET_SIZE.width, H);
    c.fillStyle = "#17141c"; c.textAlign = "center"; c.font = "800 30px Outfit, Arial";
    ALL.forEach(([name, p], i) => {
      c.fillText(name, CW / 2 + i * CW, 48);
      drawPerson(c, CW / 2 + i * CW, 220, 150, p, FACE.neutral(), { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98], turn: i % 3 === 1 ? 0.4 : 0 }, { x: -0.6, y: -0.8 });
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={WOMEN_SHEET_SIZE.width} height={H} /></AbsoluteFill>;
};
