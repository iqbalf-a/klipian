/* The same scissors standing on edge, seen from above against the tool board: tips to the left, the user's right is up. The upper blade (finger ring)
   lies above the line, the lower blade (thumb ring) below it. `thumb` and `grip` tip each half about the screw (1 closes the gap, -1 widens it),
   `loose` is the play the screw leaves (1 loose, 0 tight). The play is drawn wider than a real one. */
import React from "react";
import { A0, A1, A2, B0, B1, B2, B3, C0, C2, K, L0, P0, P1, P2, S0, S1, S2, S3, S4, W, Y, arrow, bold, box, dot, fill, line, many, mark, rnd, solid, tr } from "./art.tsx";
import { handAbove } from "./tangan.tsx";

export const EDGE = { x: 545, y: 1030, s: 0.84 } as const;
const TILT = 2.05;
export type EdgeState = { thumb: number; grip: number; loose: number; hand?: { side: 1 | -1; in: number }; screwTurn?: number };
const offs = (s: EdgeState) => 3 + 5 * s.loose;
const degs = (s: EdgeState, v: number) => TILT * (1 - 0.94 * s.loose) + TILT * 0.94 * v * s.loose;   // tight: the tips meet by themselves; loose: only when they are pushed
/** the gap between the two inner faces at the tips, in the scissors' own px */
export const tipGap = (s: EdgeState) => { const r = Math.PI / 180; return Math.max(0, 2 * offs(s) + 38 - 520 * (Math.sin(degs(s, s.thumb) * r) + Math.sin(degs(s, s.grip) * r))); };

/** The dark tool board: rows of holes, a hanging label and a loop of string that sway. */
export const board = (t: number) => <g>
  {box(-700, -500, 2600, 3200, 0, P0)}
  {many(13, (r) => many(16, (c) => <>{dot(-90 + c * 84 + (r % 2) * 42, 92 + r * 148, 13, P1)}{dot(-88 + c * 84 + (r % 2) * 42, 96 + r * 148, 10, P2, 0.35)}</>))}
  <g transform={`translate(168 690) rotate(${5 * Math.sin(t * 1.9)})`}>{line("M0 -14 C-10 24 10 40 0 70", C2, 5)}{solid("tag", "M-46 84 L0 60 L46 84 V196 Q46 206 36 206 H-36 Q-46 206 -46 196Z", C0, C2, W, -4, -6, 4)}{dot(0, 88, 9, P1)}{mark(1, 146, 24, B2)}{box(-28, 162, 56, 5, 2, C2)}{box(-28, 176, 38, 5, 2, C2)}{dot(0, -16, 11, S2)}{dot(-2, -18, 6, S0)}</g>
  <g transform={`translate(930 1400) rotate(${-4 * Math.sin(t * 1.5 + 1)})`}>{many(4, (i) => <ellipse key={i} cx={i * 3 - 6} cy={66 + i * 4} rx={44 + i * 4} ry={64 + i * 5} fill="none" stroke={i % 2 ? A2 : A1} strokeWidth={7} />)}{dot(0, 0, 13, S3)}{dot(-2, -3, 8, S1)}</g>
</g>;

/** The blades' thin sides. Upper: its ground back. Lower: its cutting edge and bevel, facing up at us. */
const upperBlade = () => <g>
  {solid("eu", "M86 0 L-516 0 C-530 -1 -533 -7 -522 -11 C-400 -24 -200 -33 86 -34 Z", S1, S3, W, 0, -5, 4)}
  {many(30, (i) => { const x = 40 - rnd(i) * 480, y = -7 - rnd(i + 5) * (20 + (x + 440) * 0.01); return line(`M${x} ${y} h${-30 - rnd(i + 2) * 60}`, i % 3 ? S2 : S0, 2.2, 0.8); })}
  {line("M80 -2 L-514 -1", S4, 4, 0.9)}
</g>;
const lowerBlade = () => <g>
  {solid("el", "M86 0 L-516 0 C-530 1 -533 7 -522 11 C-400 25 -200 34 86 35 Z", S2, S3, S1, 0, -6, 3)}
  {fill("M-60 1 L-518 1 C-528 2 -528 6 -520 8 C-400 15 -200 18 -60 18Z", S0)}{many(46, (i) => line(`M${-66 - i * 9.8} 3 l-4 ${13 - i * 0.14}`, i % 4 ? S1 : S2, 2.2, 0.9))}{line("M-60 1 L-516 1", W, 4)}
</g>;
const bar = (id: string, end: number, y: number) => <g>
  {solid(id, `M70 ${y - 15} L112 ${y - 22} C150 ${y - 27} 200 ${y - 27} 240 ${y - 27} H${end - 27} C${end + 9} ${y - 27} ${end + 9} ${y + 27} ${end - 27} ${y + 27} H240 C200 ${y + 27} 150 ${y + 27} 112 ${y + 22} L70 ${y + 15}Z`, B1, B2, B0, -2, -9, 5)}
  {line(`M130 ${y + 4} H${end - 34}`, B3, 3, 0.5)}{many(7, (i) => box(146 + i * 17, y - 17, 7, 26, 3, B2))}{box(end - 250, y - 17, 190, 7, 3, L0, 0.75)}
</g>;

/** Everything on edge, in the order the eye meets it from above. */
export function onEdge(s: EdgeState, children?: React.ReactNode) {
  const gp = offs(s), up = `translate(0 ${-gp}) rotate(${-degs(s, s.grip)})`, low = `translate(0 ${gp}) rotate(${degs(s, s.thumb)})`, h = s.hand;
  const hand = (part: "under" | "over") => h && h.in > 0 && <g transform={`translate(${900 * (1 - h.in)} ${h.side * -6 * s.grip}) scale(1 ${h.side})`}>{handAbove(part, s.thumb * h.side)}</g>;
  return <g>
    <g transform={low}>{lowerBlade()}</g>
    {hand("under")}
    <g transform={up}>{bar("bu", 636, -7)}{upperBlade()}</g>
    {pivot(s)}
    {hand("over")}
    <g transform={low}>{fill("M30 0 H96 V30 H30Z", S2)}{bar("bl", 562, 9)}</g>
    {children}
  </g>;
}
function pivot(s: EdgeState) {
  const gp = offs(s), play = 9 * s.loose, a = ((s.screwTurn ?? 0) * Math.PI) / 180, n = Math.cos(a);
  return <g>
    {box(-10, -48, 20, 100 + play, 3, S3)}{many(9, (i) => line(`M-10 ${-40 + i * 11} L10 ${-35 + i * 11}`, S1, 3))}
    <g transform={`translate(0 ${-gp - 34})`}>{solid("nut", "M-31 0 V-20 L-22 -27 H22 L31 -20 V0Z", S1, S3, W, -2, -4, 3)}{box(-11, -26, 3, 26, 1, S3)}{box(12, -26, 3, 26, 1, S3)}</g>
    <g transform={`translate(0 ${gp + 34 + play})`}>{box(-41, 0, 82, 9, 4, S2)}{box(-39, 0, 78, 3, 1.5, W)}{solid("scr", "M-33 9 H33 C33 30 20 40 0 40 C-20 40 -33 30 -33 9Z", S1, S3, W, -2, -5, 3)}{box(-4 - 6 * Math.abs(n) + 8 * Math.sin(a), 22, 8 + 12 * Math.abs(n), 20, 2, S4)}</g>
  </g>;
}

/** The screwdriver, pushed up into the slot. `turn` in degrees: the flutes and the print wander to the right, clockwise for the one who turns it. */
export function driver(turn: number, y: number) {
  const R = 50, phi = (turn * Math.PI) / 180;
  return <g transform={tr(0, y)}>
    {fill("M-15 -6 H15 L12 34 H-12Z", S1)}{box(-12, 30, 24, 236, 4, S2)}{box(-8, 30, 6, 236, 3, W)}{box(6, 34, 5, 230, 2, S3)}
    {solid("col", "M-26 250 H26 L32 292 H-32Z", S1, S3, W, -3, -4, 3)}
    {solid("drv", "M-36 288 H36 C58 300 54 326 50 344 V566 C50 604 28 618 0 618 C-28 618 -50 604 -50 566 V344 C-54 326 -58 300 -36 288Z", A1, A2, A0, -6, -8, 5)}
    {many(8, (i) => { const a = phi + (i * Math.PI) / 4, c = Math.cos(a); return c <= 0.05 ? null : box(R * 0.94 * Math.sin(a) - 5 * c, 350, 10 * c, 218, 5 * c, i === 0 ? A0 : A2, 0.55 + 0.35 * c); })}
    {(() => { const a = phi + Math.PI / 8, c = Math.cos(a); return c <= 0.1 ? null : <g transform={`translate(${R * 0.94 * Math.sin(a)} 462) scale(${c} 1) rotate(-90)`}>{bold(0, 9, 27, "INTIP", W)}</g>; })()}
  </g>;
}
/** A push arrow with its name: dir 1 points down, -1 up. It grows from its tail. */
export const shove = (x: number, y: number, dir: 1 | -1, o: number, label: string, beat = 0) => o <= 0.01 ? null : <g opacity={Math.min(1, o * 1.6)}>
  <g transform={`translate(${x} ${y + dir * beat * 9}) rotate(${dir * 90})`}>{arrow(40 + 118 * o, 44)}</g>
  {tag(x - (label.length > 4 ? 178 : 140), y + dir * 84, label)}
</g>;
export const tag = (x: number, y: number, label: string, o = 1, dark = false) => { const w = 54 + label.length * 27; return <g opacity={o}>{box(x - w / 2, y - 37, w, 74, 37, dark ? K : W)}{bold(x, y + 16, 46, label, dark ? Y : K)}</g>; };
