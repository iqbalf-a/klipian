/* Study, not a video (ian 2026-12-13: "design rumahnya sangat kaku, bisa coba alternatif lain yang mendekati ril? coba buat objek rumah dulu"): the two houses of
   rumah.tsx alone at the origin (inside the sun's shadow box), one still per second: 0 to 2 RumahKampung (three-quarter, the teras, from above), 3 to 5
   RumahMinimalis (the same), 6 a street of kit Houses (B159: the two kinds mixed by their spot), as a video sees one. A man by the road gives the scale.
   Render: npx remotion still src/ricks3/entry.tsx RicksHouseStudy out/ricks3/house-<n>.png --frame=<15 + 30 n> --gl=angle (n = 0 to 6) */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { V, lens } from "./core.ts";
import { makeCast } from "./act.ts";
import { CAST_P } from "./SetSheet.tsx";
import { PBRMat } from "./pbr.tsx";
import { House, PHGround } from "./stage.tsx";

export const HOUSE_STUDY_SECONDS = 7;
const STREET: [number, number, number, string, string][] = [[-16, 7, 3.3, "#fde2c4", "#c94a32"], [-8, 7.5, 3.6, "#e4ecf8", "#b8452f"], [0, 7, 3.4, "#fff1c4", "#d8553a"], [8, 9.5, 3.5, "#d4ecd9", "#4a4f56"], [16.5, 7, 6.5, "#f6d0d8", "#c94a32"]];
const three = (x: number) => lens({ pos: V(x * 12.5, 1.8, 19), look: V(x * 0.4, 2.2, 2.0), size: "wide", angle: "threeq" }, 46);
const def: SceneDef = {
  seconds: HOUSE_STUDY_SECONDS,
  cast: makeCast([{ name: "warga", person: CAST_P.bapak, at: [2.6, 7.6], W: 0.5, seed: 3 }], { warga: [{ t: 0, attend: [0, 1.6, 0], amt: 0.4 }] }),
  shots: [
    { from: 0, target: "RumahKampung, three-quarter from the road", a: three(-1) },
    { from: 1, target: "RumahKampung, the teras (medium)", a: lens({ pos: V(-3.4, 1.6, 10.2), look: V(0.2, 1.7, 4.6), size: "medium", angle: "eye" }, 50) },
    { from: 2, target: "RumahKampung from above", a: lens({ pos: V(-11, 15, 20), look: V(0, 1.5, 1.5), size: "aerial", angle: "high" }, 42) },
    { from: 3, target: "RumahMinimalis, three-quarter from the road", a: three(1) },
    { from: 4, target: "RumahMinimalis, the door and the window (medium)", a: lens({ pos: V(-5.6, 1.6, 10.8), look: V(-2.2, 1.9, 4.6), size: "medium", angle: "eye" }, 50) },
    { from: 5, target: "RumahMinimalis from above", a: lens({ pos: V(11, 15, 20), look: V(1.2, 1.5, 1.5), size: "aerial", angle: "high" }, 42) },
    { from: 6, target: "a street of kit Houses, wide from the road", a: lens({ pos: V(-4, 3.2, 24), look: V(0, 2.4, 0), size: "wide", angle: "high" }, 48) },
  ],
  parts: [{ part: "sky" }, { part: "bike", at: [5.4, 3.2], rot: 1.4 }],
  extras: (t) => (
    <>
      <PHGround ph="grass" color="#9ccf55" tile={2} />
      <mesh position={[0, -0.03, 11.5]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[80, 5.5]} /><PBRMat ph="concrete" rep={[26, 2]} color="#7a7d80" /></mesh>
      {t < 3 ? <House kind="kampung" p={[0, 0, 0]} size={[9, 3.55, 9.4]} wall="#f3e2c0" roof="#c4532f" windows={2} seed={1} yard />
        : t < 6 ? <House kind="minimalis" p={[0, 0, 0]} size={[9.7, 3.6, 9]} wall="#f1efe9" roof="#4a4f56" windows={3} seed={2} yard fence />
        : STREET.map(([x, w, h, wall, roof], i) => <House key={i} p={[x, 0, 0]} size={[w, h, 6]} wall={wall} roof={roof} tile={0.45} windows={3} />)}
    </>
  ),
};
export const RicksHouseStudy: React.FC = () => <RicksScene def={def} />;
