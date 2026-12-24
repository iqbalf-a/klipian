/* B100 no off-stage (ian 2026-12-04: "ada space kosong diluar area scene, itu terlihat aneh, seperti diluar panggung"): the world never ends inside a frame.
   Parts a world places round its set so every shot, the aerial and the high ones too, shows only world: a ground that runs past every frame edge, the buildings behind
   and beside the set, a ceiling that is seen from inside and not from above. All materials made in code (B99, B105), at fixed world spots (B85).
     <PHGround ph="grass" size={140} tile={4} color="#9be070" />      the ground round the set, under it (y just below the set's floor)
     <House p={[x, 0, z]} size={[w, h, d]} wall="#f6d7a7" roof="#e0613a" />   a plastered house with a tiled hip roof, windows and a door on its front (+z)
     <House p={[x, 0, z]} size={[w, h, d]} tile={0.45} windows={n} />          B140 d: roof tiles at their real size, a window every 2 to 3 m of front (n >= w / 3)
     <Ceiling p={[x, y, z]} size={[w, d]} />                                  a ceiling seen from below only: an aerial shot looks through it
   B159 (2026-12-13, ian: "design rumahnya sangat kaku" ... "keduanya bergantian"): a House is RumahKampung or RumahMinimalis (rumah.tsx), built from real parts
   (clay or concrete tiles in relief, deep eaves with a soffit, stone plinths, wooden or aluminium frames, a teras or a carport, life on the teras), fitted inside
   its size; the box the checks read (B140) is the plan plus EAVES (0.5 m) and the height plus the roof. */
import React from "react";
import { PBRMat } from "./pbr.tsx";
import { rnd } from "./core.ts";
import { RumahKampung, RumahMinimalis } from "./rumah.tsx";
import { RumahKeping } from "./keping.tsx";

type P3 = [number, number, number];
export const PHGround: React.FC<{ ph: string; size?: number; tile?: number; color?: string; y?: number; p?: [number, number] }> = ({ ph, size = 140, tile = 4, color = "#ffffff", y = -0.06, p = [0, 0] }) => (
  <mesh position={[p[0], y, p[1]]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[size, size]} /><PBRMat ph={ph} rep={[size / tile, size / tile]} color={color} /></mesh>
);
export const Ceiling: React.FC<{ p: P3; size: [number, number]; ph?: string; color?: string }> = ({ p, size, ph = "plaster", color = "#fff6e6" }) => (
  <mesh position={p} rotation={[Math.PI / 2, 0, 0]}><planeGeometry args={size} /><PBRMat ph={ph} rep={[size[0] / 3, size[1] / 3]} color={color} /></mesh>
);
/** B159 (ian 2026-12-13: "design rumahnya sangat kaku" ... "keduanya bergantian"): a house is RumahKampung (a hip roof of clay tiles over a teras) or
    RumahMinimalis (a front gable of flat tiles, a carport on a wide plot), from rumah.tsx, fitted inside `size` (w, the height of the walls' top, d) so a video's
    plan is unchanged; `kind` picks one, else `roofStyle` ("limas" kampung, "pelana" minimalis), else the house's spot (about half of a street each, mixed).
    `pitch`, `tile` and `porch` are read by the checks and older calls only: each kind has its own roof angle, real-size tiles and (kampung) a teras. */
export const houseKind = (p: P3, kind?: "kampung" | "minimalis", roofStyle?: "limas" | "pelana") =>
  kind ?? (roofStyle === "limas" ? "kampung" : roofStyle === "pelana" ? "minimalis" : rnd(Math.round(p[0] * 3.1 + p[2] * 7.7)) < 0.5 ? "kampung" : "minimalis");
export const House: React.FC<{ p: P3; size: [number, number, number]; wall?: string; roof?: string; rot?: number; windows?: number; door?: boolean; pitch?: number; tile?: number;
  roofStyle?: "limas" | "pelana"; storeys?: 1 | 2; porch?: boolean; trim?: string; seed?: number; kind?: "kampung" | "minimalis"; yard?: boolean; fence?: boolean; /** built from pieces (keping.tsx) */ craft?: boolean }> =
  ({ p, size, wall = "#f6d7a7", roof = "#e0613a", rot = 0, windows = 2, door = true, roofStyle, storeys, trim = "#f7f3ea", seed, kind, yard, fence, craft }) => {
  const k = houseKind(p, kind, roofStyle), sd = seed ?? Math.round(Math.abs(p[0] * 5 + p[2] * 3)) + 1, fit = { p, rot, size, windows, door, storeys, wall, roof, seed: sd, yard };
  if (craft) return <RumahKeping {...fit} trim={trim} kind={k} />;
  return k === "kampung" ? <RumahKampung {...fit} trim={trim} /> : <RumahMinimalis {...fit} fence={fence} />;
};
