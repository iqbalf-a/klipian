/* Check sheet of the reacting faces (rig.ts MOODS), each to the camera, turned to both sides and in the middle of a spoken line, on four different faces, over the five older
   faces. The people go through makeCast, so what is shown is what a video gets. A still, not used by any video. */
import React, { useLayoutEffect, useRef } from "react";
import { AbsoluteFill } from "remotion";
import { makeCast, type Beat } from "./act.ts";
import { drawPerson } from "./draw.ts";
import { MOODS, type FaceName } from "./rig.ts";
import { ROLE_SAMPLES } from "./roles.ts";

const CW = 340, RH = 400, LEFT = 230, TOP = 90, W = 190;
const OLD: FaceName[] = ["neutral", "focus", "talk", "laugh", "surprise"];
const ROWS: { label: string; role: string; faces: FaceName[]; to?: number; talk?: boolean }[] = [
  { label: "ke kamera", role: "warga", faces: MOODS }, { label: "ke kanan", role: "pegawai", faces: MOODS, to: 1 }, { label: "ke kiri", role: "penjual", faces: MOODS, to: -1 },
  { label: "sambil bicara", role: "operator", faces: MOODS, to: 1, talk: true }, { label: "mimik lama", role: "warga", faces: OLD },
];
export const MOOD_SHEET_SIZE = { width: LEFT + 7 * CW, height: TOP + ROWS.length * RH };
const actorOf = (role: string, face: FaceName, to?: number, talk?: boolean) => {
  const beats: Beat[] = [{ t: 0, face, dur: 9 }];
  if (to) beats.push({ t: 0, attend: [3 * to, 0.62, 2] });
  if (talk) beats.push({ t: 1.9, talk: [[2, 2.6, "ban"]] });
  return makeCast([{ name: "a", person: ROLE_SAMPLES.find(([r]) => r === role)![1], at: [0, 0] }], { a: beats }).actors(2.3)[0];
};
export const RicksMoodSheet: React.FC = () => {
  const ref = useRef<HTMLCanvasElement>(null);
  useLayoutEffect(() => {
    const c = ref.current!.getContext("2d")!; c.fillStyle = "#e9ece4"; c.fillRect(0, 0, MOOD_SHEET_SIZE.width, MOOD_SHEET_SIZE.height);
    const text = (s: string, x: number, y: number, align: CanvasTextAlign) => { c.fillStyle = "#17141c"; c.font = "800 38px Outfit, Arial"; c.textAlign = align; c.fillText(s, x, y); };
    ROWS.forEach(({ label, role, faces, to, talk }, r) => {
      const top = TOP + r * RH; label.split(" ").forEach((w, i) => text(w, 24, top + 170 + i * 44, "left"));
      faces.forEach((face, i) => {
        const x = LEFT + (i + 0.5) * CW, a = actorOf(role, face, to, talk);
        if (r === 0 || faces === OLD) text(face, x, r === 0 ? 60 : top + 34, "center");
        c.save(); c.beginPath(); c.rect(x - CW / 2, top, CW, RH - 10); c.clip(); drawPerson(c, x, top + 180, W, a.person, a.face, a.pose, { x: -0.6, y: -0.8 }); c.restore();
      });
    });
  }, []);
  return <AbsoluteFill><canvas ref={ref} width={MOOD_SHEET_SIZE.width} height={MOOD_SHEET_SIZE.height} /></AbsoluteFill>;
};
