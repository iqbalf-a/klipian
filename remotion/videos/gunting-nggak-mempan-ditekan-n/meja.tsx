/* The cutting mat seen from above, with the scissors flat on it. Mover list: the scissors, the strip, the whetstone, the hand, the tape's loose end, two scraps. */
import React from "react";
import { A0, A1, A2, C0, C1, C2, CR, H0, H1, H2, K, M0, M1, M2, M3, Q0, Q1, Q2, QA, QB, S0, S1, S2, S3, W, Y, box, dot, fill, line, many, mark, mono, rnd, solid, tr } from "./art.tsx";
import { bite, far, near } from "./gunting.tsx";
import { fold, lowerHalf, upperHalf } from "./kertas.tsx";
import { FLAT, type Plan, ease, flatState, keys, pulse, snap } from "./plan.ts";

/** Brushed steel, the blade's own material in a dark tone, behind the hook. */
export const steel = (h: number) => <g>
  {box(-400, -400, 1880, 2720, 0, H0)}
  {many(9, (i) => box(-400, -60 + i * 236, 1880, 96 + rnd(i) * 70, 0, i % 2 ? H1 : H2, 0.28))}
  {many(150, (i) => box(-200 + rnd(i) * 1100 + 5 * Math.sin(h * 1.7 + i), -40 + rnd(i + 200) * 2000, 130 + rnd(i + 60) * 420, 2 + rnd(i + 31) * 3, 1, i % 3 ? H1 : H2, 0.34 + rnd(i + 11) * 0.4))}
</g>;

export function mat(t: number) {
  return <g>
    {box(-900, -700, 2900, 3400, 0, M0)}
    {many(26, (i) => box(-900 + i * 110, -700, i % 5 === 3 ? 4 : 2, 3400, 0, M2, i % 5 === 3 ? 0.85 : 0.6))}
    {many(32, (i) => box(-900, -700 + i * 110, 2900, i % 5 === 2 ? 4 : 2, 0, M2, i % 5 === 2 ? 0.85 : 0.6))}
    {line("M-240 2010 L980 790", M2, 3, 0.5)}
    {many(38, (i) => line(`M${rnd(i) * 1300 - 100} ${rnd(i + 80) * 2000} l${30 + rnd(i) * 90} ${rnd(i + 4) * 50 - 25}`, M1, 2.5, 0.7))}
    {many(3, (i) => fill(`M${-500 + i * 760 + 26 * Math.sin(t * 0.55 + i)} -700 h${190 + i * 60} l-900 3400 h${-190 - i * 60}Z`, M3, 0.13))}
    {/* the ruler along the top right */}
    <g transform={tr(1112, 620, 1, 90)}>{solid("rul", "M-180 0 H900 V96 H-180Z", S1, S2, S0, -4, -5, 3)}{many(52, (i) => box(-164 + i * 20, 2, 3, i % 5 ? 20 : 36, 0, S3))}{many(10, (i) => mono(-164 + i * 100 + 16, 66, 24, String(i), S3))}{mark(402, 74, 19, S3)}</g>
    {/* a roll of tape, its loose end lifting */}
    <g transform={tr(850, 706)}>{dot(4, 8, 128, M1, 0.8)}{dot(0, 0, 124, A2)}{dot(-3, -4, 120, A1)}{many(5, (i) => <circle key={i} cx={0} cy={0} r={82 + i * 9} fill="none" stroke={i % 2 ? A2 : A0} strokeWidth={3} opacity={0.7} />)}{dot(0, 0, 74, W)}{dot(3, 4, 66, M1)}
      <g transform={`rotate(${-8 + 7 * Math.sin(t * 2.2)} 92 -84)`}>{fill("M70 -104 L214 -150 L222 -112 L96 -66Z", A1)}{fill("M214 -150 l7 8 l-3 8 l6 8 l-2 14 l-10 3 l2 -34Z", A0)}</g>{mark(0, 12, 21, A1)}</g>
    {/* scraps of paper that stir */}
    {many(3, (i) => <g transform={tr([930, 600, 560][i] + 4 * Math.sin(t * 1.3 + i), [1530, 1560, 690][i], 1, [20, -34, 62][i] + 9 * Math.sin(t * (1.1 + i * 0.3) + i * 2))}>{fill("M-34 -14 L30 -18 L36 12 L-28 18Z", C2)}{fill("M-36 -17 L28 -21 L34 9 L-30 15Z", C0)}{box(-26, -6, 50, 3, 1, CR)}</g>)}
  </g>;
}

/** The whetstone: a coarse and a fine grit glued together, worn hollow in the middle. */
export const stone = (x: number, y: number, r: number, z = 1) => <g transform={tr(x, y, z, r)}>
  {box(-196, -52, 404, 138, 16, M1, 0.8)}
  {solid("stn", "M-200 -60 Q0 -42 200 -60 Q208 -60 208 -52 V68 Q208 76 200 76 H-200 Q-208 76 -208 68 V-52 Q-208 -60 -200 -60Z", QA, QB, Q0, -4, -6, 4)}
  {fill("M-208 14 H208 V68 Q208 76 200 76 H-200 Q-208 76 -208 68Z", Q1)}{box(-208, 12, 416, 5, 0, Q2)}{fill("M-208 56 H208 V68 Q208 76 200 76 H-200 Q-208 76 -208 68Z", Q2, 0.7)}
  {many(70, (i) => dot(-196 + rnd(i) * 392, -40 + rnd(i + 90) * 46, 1.6 + rnd(i) * 2.2, i % 3 ? QB : S1, 0.75))}{many(44, (i) => dot(-196 + rnd(i + 20) * 392, 24 + rnd(i + 130) * 28, 1.5 + rnd(i) * 1.6, i % 2 ? Q2 : Q0))}
  {mark(118, 49, 25, Q2)}{mono(-124, 46, 20, "240/1000", Q2)}
</g>;

/** The strip and the scissors in one drawing: far blade, sheet, fold, near blade. */
export function work(p: Plan, t: number, id: string, extra?: { under?: React.ReactNode; over?: React.ReactNode; paper?: boolean }) {
  const s = flatState(p, t), x0 = Math.max(-182, bite(s.open)) - 4;
  return <g transform={tr(FLAT.x, FLAT.y, FLAT.s)}>
    {extra?.under}
    {far(id, s.open)}
    {extra?.paper !== false && <g transform={`translate(${FLAT.paper} 0)`}>
      <g transform={`translate(${-34 * s.drop} ${96 * s.drop}) rotate(${-7 * s.drop})`}>{lowerHalf(`${id}lo`, s.jam, s.cut)}{s.cut > 0.02 && ragged(s.cut, 1)}</g>
      <g transform={`translate(0 ${-16 * s.drop})`}>{upperHalf(`${id}up`, s.jam, s.cut)}{s.cut > 0.02 && ragged(s.cut, -1)}</g>
      {s.cut > 0.02 && s.drop < 0.02 && box(136 - 272 * s.cut, -3, 272 * s.cut, 6, 0, M1)}
    </g>}
    {extra?.paper !== false && s.cut < 0.02 && fold(s.jam, x0)}
    {near(id, s.open)}
    {extra?.over}
  </g>;
}
const ragged = (cut: number, side: number) => many(26, (i) => { const x = 134 - i * 10.4; return x < 136 - 272 * cut ? null : line(`M${x} 0 l${rnd(i) * 5 - 2} ${side * (4 + rnd(i + 3) * 6)}`, W, 3); });

export function alas(p: Plan, t: number, extra?: { under?: React.ReactNode; over?: React.ReactNode }) {
  const { T } = p;
  const sx = keys(t, [[T.kira - 0.1, 1260], [T.tumpulKah + 0.05, 486], [T.eits + 0.02, 452], [T.jangan, 460], [T.jangan + 0.5, 716]]);
  const sy = keys(t, [[T.kira - 0.1, 1560], [T.tumpulKah + 0.05, 1356], [T.eits + 0.02, 1316], [T.jangan, 1326], [T.jangan + 0.5, 1466]]);
  const rot = keys(t, [[T.kira - 0.1, 24], [T.tumpulKah + 0.05, -3], [T.eits + 0.02, -6], [T.jangan, -2], [T.jangan + 0.5, 11]]);
  return <g>{mat(t)}{work(p, t, "m", extra)}{stone(sx, sy, rot, 0.86)}</g>;
}
export const hookWork = (p: Plan, t: number) => work(p, t, "h");
void [React, K, Y, C1, S2, Q0, M3, pulse, snap, ease];
