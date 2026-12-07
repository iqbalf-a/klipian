/* B128 check sheet: three people at the turns a camera gives them (-1 = a full three-quarter to the screen's left, 0 = to the camera, 1 = a full three-quarter right),
   drawn by the kit itself (draw.ts). The RicksClips3000 three-quarter: both eyes and the mouth well over to the facing side, the hair mass behind, the costume line and
   the shoes turned. A still, not used by any video. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type Person } from "./draw.ts";
import { FACE } from "./rig.ts";

const PEOPLE: Person[] = [
  { skin: "#ffffff", face: "ricks", hair: "cepak", hairColor: "#2a1a12", hat: "bandana", hatColor: "#e8453c", shirt: "#3a9ad9", shirt2: "#2a78b0", garment: "buttons", pants: "#3b3b4f", shoe: "#f0c040", build: "normal", headAspect: 0.88 },
  { skin: "#ffffff", face: "ricks", hair: "belah", hairColor: "#1a1410", shirt: "#f08a2c", shirt2: "#c96a18", garment: "vest", pants: "#5a3d2b", shoe: "#2f2f3a", build: "round", mustache: true, headAspect: 0.94 },
  { skin: "#ffffff", face: "ricks", hair: "undercut", hairColor: "#5a3418", hat: "ranger", hatColor: "#d9b46a", shirt: "#46b8a8", shirt2: "#2f938a", garment: "vest", pants: "#7a3b2a", shoe: "#3a5fb0", build: "slim", headAspect: 0.88 },
];
const TURNS = [-1, -0.5, 0, 0.5, 1];
export const TURN_SHEET_SIZE = { width: 2000, height: 1950 };
export const RicksTurnSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, TURN_SHEET_SIZE.width, TURN_SHEET_SIZE.height);
    PEOPLE.forEach((p, r) => TURNS.forEach((turn, i) => {
      const x = 200 + i * 400, y = 230 + r * 640, f = { ...FACE.neutral(), turn };
      drawPerson(c, x, y, 150, p, f, { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98], turn: turn * 0.85 }, { x: -0.6, y: -0.8 });
      c.fillStyle = "#17141c"; c.font = "800 36px Outfit, Arial"; c.textAlign = "center"; c.fillText(`turn ${turn}`, x, y - 150);
    }));
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={TURN_SHEET_SIZE.width} height={TURN_SHEET_SIZE.height} /></AbsoluteFill>;
};
