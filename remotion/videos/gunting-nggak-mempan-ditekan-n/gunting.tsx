/* The scissors lying flat, tips to the left, seen from the user's left: the near blade is the lower one and its handle is the thumb ring (right-handed
   scissors, the upper blade lies on the right of the user). The pivot is 0,0; the tips are at x -530. `open` turns each half by that many degrees. */
import React from "react";
import { B0, B1, B2, B3, L0, L1, S0, S1, S2, S3, S4, W, box, dot, fill, line, many, mark, mono, rnd, solid } from "./art.tsx";

const BLADE = "M74 -36 L-38 -46 C-60 -42 -70 -27 -84 -20 L-530 -3 C-537 2 -535 8 -527 12 C-420 46 -262 78 -92 84 C-40 86 14 72 74 46 Z";
const flip = (d: string) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, x, y) => `${x} ${-Number(y)}`);
const THUMB = "M58 -40 C124 -46 176 -72 232 -130 C284 -188 372 -218 454 -204 C536 -188 574 -134 558 -78 C541 -22 470 -3 396 -11 C330 -17 270 -8 212 14 C160 33 112 42 62 42 C50 20 48 -18 58 -40 Z";
const FINGERS = "M58 40 C124 46 170 64 218 106 C266 170 354 238 472 234 C582 228 640 170 629 106 C618 42 542 10 454 11 C380 12 322 14 264 3 C202 -12 132 -36 62 -42 C50 -20 48 18 58 40 Z";
const hole = (cx: number, cy: number, rx: number, ry: number) => `M${cx - rx} ${cy} a${rx} ${ry} 0 1 0 ${rx * 2} 0 a${rx} ${ry} 0 1 0 ${-rx * 2} 0 Z`;
export const THUMB_HOLE = [414, -107, 99, 58] as const, FINGER_HOLE = [444, 122, 140, 74] as const;

/** The near half: the lower blade with its bevel, the screw, the thumb ring. */
export function near(id: string, open: number, slot = -24, dull = 0) {
  const [cx, cy, rx, ry] = THUMB_HOLE;
  return <g transform={`rotate(${-open})`}>
    {solid(`${id}a`, BLADE, S1, S2, S0, -3, -7, 4)}
    {/* the spine: a dark ground edge along the back of the blade */}
    {fill("M-527 12 C-420 46 -262 78 -92 84 C-74 85 -50 84 -30 82 L-34 71 C-60 72 -80 71 -94 70 C-262 64 -420 35 -524 5 Z", S3)}
    {line("M-500 13 C-400 42 -260 66 -96 71", S0, 3, 0.7)}
    {/* long polishing lines on the flat of the blade */}
    {many(26, (i) => { const x = -110 - rnd(i) * 300, y = 20 + rnd(i + 40) * (34 + (x + 410) * 0.06); return line(`M${x} ${y} l${-30 - rnd(i + 9) * 60} ${-3 - rnd(i) * 5}`, i % 3 ? S2 : S0, 2, 0.55); })}
    {/* the bevel and its grinding marks, across the edge */}
    {fill("M-84 -20 L-530 -3 C-536 2 -534 6 -529 8 L-92 6 Z", S0)}
    {fill("M-92 6 L-529 8 L-527 11 L-92 13 Z", S2)}
    {many(44, (i) => { const x = -96 - i * 9.7, k = (x + 530) / 446; return line(`M${x} ${-19.5 * k - 1} l${-5 - rnd(i) * 4} ${(21 * k + 7) * (0.72 + rnd(i + 7) * 0.28)}`, i % 4 ? S1 : S2, 2.2, 0.8); })}
    {line("M-86 -19 L-528 -3", dull ? S1 : W, dull ? 5 : 3)}
    {mark(-196, 52, 33, S3, 3)}{mono(-322, 38, 15, "STAINLESS", S3)}
    {/* the metal neck going into the plastic */}
    {fill("M20 -38 L92 -40 L100 42 L20 58 Z", S2)}{many(3, (i) => line(`M${48 + i * 9} -34 V46`, S3, 2.5, 0.6))}
    {solid(`${id}b`, THUMB + hole(cx, cy, rx, ry), B1, B2, B0)}
    {line("M96 20 C170 10 214 -22 262 -40", B3, 4, 0.55)}
    {many(7, (i) => line(`M${150 + i * 13} ${-26 - i * 11} l15 17`, B2, 5, 0.9))}
    <ellipse cx={cx} cy={cy} rx={rx + 2} ry={ry + 2} fill="none" stroke={L1} strokeWidth={17} />
    <ellipse cx={cx - 1} cy={cy - 3} rx={rx + 3} ry={ry + 3} fill="none" stroke={L0} strokeWidth={9} />
    {screw(slot)}
  </g>;
}

/** The pivot screw: a washer, a domed head, a slot. */
export const screw = (slot: number) => <g>
  {dot(2, 4, 41, S4, 0.7)}{dot(0, 0, 39, S2)}{dot(-2, -3, 36, S0)}{dot(0, 0, 30, S3)}{dot(-2, -3, 28, S1)}{line("M-21 -12 A24 24 0 0 1 2 -26", W, 5)}
  <g transform={`rotate(${slot})`}>{box(-24, -5, 48, 11, 4, S4)}{box(-22, 3, 44, 3, 1.5, S0, 0.7)}</g>
</g>;

/** The far half: the upper blade with its flat inner face, the finger ring. */
export function far(id: string, open: number) {
  const [cx, cy, rx, ry] = FINGER_HOLE;
  return <g transform={`rotate(${open})`}>
    {solid(`${id}c`, flip(BLADE), S2, S3, S1, -3, -6, 4)}
    {/* the hollow-ground inner face: long lines along the blade, a bright rubbed track at the edge */}
    {fill("M-90 16 L-526 2 L-524 -3 L-90 -8 Z", S1, 0.9)}
    {many(30, (i) => { const x = -100 - rnd(i + 3) * 330, y = -14 - rnd(i + 70) * (36 + (x + 430) * 0.07); return line(`M${x} ${y} l${-36 - rnd(i) * 54} ${4 + rnd(i) * 4}`, i % 3 ? S3 : S1, 2, 0.6); })}
    {line("M-86 19 L-528 3", W, 3, 0.95)}
    {fill("M20 38 L92 40 L100 -42 L20 -58 Z", S3)}
    {solid(`${id}d`, FINGERS + hole(cx, cy, rx, ry), B1, B2, B0)}
    {line("M100 -22 C172 -12 220 16 268 36", B3, 4, 0.55)}
    {many(7, (i) => line(`M${158 + i * 13} ${44 + i * 9} l14 -17`, B2, 5, 0.9))}
    <ellipse cx={cx} cy={cy} rx={rx + 2} ry={ry + 2} fill="none" stroke={L1} strokeWidth={18} />
    <ellipse cx={cx - 1} cy={cy - 3} rx={rx + 3} ry={ry + 3} fill="none" stroke={L0} strokeWidth={9} />
  </g>;
}

/** Where the two edges cross for an opening angle (x from the pivot, negative): the only point that cuts. */
export function bite(open: number) {
  const a = (Math.max(0.35, open) * Math.PI) / 180;
  for (let x = -84; x > -530; x -= 2) { const y = -20 + ((-84 - x) / 446) * 17; if (y * Math.cos(a) - x * Math.sin(a) >= 0) return x * Math.cos(a) + y * Math.sin(a); }
  return -528;
}
/** the opening angle that puts the contact at x */
export const openFor = (x: number) => (Math.atan(((-20 + ((-84 - x) / 446) * 17)) / x) * 180) / Math.PI;
void React;
