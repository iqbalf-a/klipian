/* B120 check sheet: one person per role of roles.ts, dressed the way the role allows, drawn by the kit itself (draw.ts). A still, not used by any video. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { drawPerson, type Person } from "./draw.ts";
import { FACE } from "./rig.ts";
import { ROLE_SAMPLES, roleProblems } from "./roles.ts";

const COLS = 6, CW = 360, RH = 660;
export const ROLE_SHEET_SIZE = { width: COLS * CW, height: Math.ceil(ROLE_SAMPLES.length / COLS) * RH };
export const RicksRoleSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, ROLE_SHEET_SIZE.width, ROLE_SHEET_SIZE.height);
    ROLE_SAMPLES.forEach(([role, look], i) => {
      const x = CW / 2 + (i % COLS) * CW, y = 230 + Math.floor(i / COLS) * RH, p: Person = look, bad = roleProblems(p);
      drawPerson(c, x, y, 160, p, FACE.neutral(), { legs: "stand", lArm: [0.14, 0.5, 0.2, 0.98], rArm: [0.14, 0.5, 0.2, 0.98], turn: i % 3 === 1 ? 0.4 : 0 }, { x: -0.6, y: -0.8 });
      c.fillStyle = bad.length ? "#c0392b" : "#17141c"; c.font = "800 34px Outfit, Arial"; c.textAlign = "center"; c.fillText(role + (bad.length ? " ✗" : ""), x, y - 150);
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={ROLE_SHEET_SIZE.width} height={ROLE_SHEET_SIZE.height} /></AbsoluteFill>;
};
