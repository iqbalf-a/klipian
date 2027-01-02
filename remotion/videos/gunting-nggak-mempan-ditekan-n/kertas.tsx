/* The paper strip on the mat: rules, a margin, punched holes, its own mark. Its cut runs across the middle (y 0). `jam` folds it into the blades,
   `cut` opens the slit from the right edge, `drop` takes the lower half away. Width 2 * HALF, from TOP to BOTTOM. */
import React from "react";
import { C0, C1, C2, CM, CR, M1, W, box, dot, fill, line, many, mark, rnd } from "./art.tsx";

export const HALF = 136, TOP = -500, BOTTOM = 1560;

function sheet(id: string, edge: string, upper: boolean) {
  return <g>
    <clipPath id={id}><path d={edge} /></clipPath>
    {fill(edge, C0)}
    <g clipPath={`url(#${id})`}>
      {many(34, (i) => box(-HALF, TOP + 96 + i * 62, HALF * 2, 4, 0, CR, 0.75))}
      {box(-HALF + 40, TOP, 4, BOTTOM - TOP, 0, CM, 0.8)}
      {many(90, (i) => line(`M${-HALF + rnd(i) * HALF * 2} ${TOP + rnd(i + 50) * (BOTTOM - TOP)} l${8 + rnd(i) * 12} ${rnd(i + 5) * 8 - 4}`, C1, 2.4, 0.75))}
      {box(HALF - 12, TOP, 12, BOTTOM - TOP, 0, C1)}{box(-HALF, TOP, 4, BOTTOM - TOP, 0, W)}
      {upper ? <>{many(4, (i) => <g key={i}>{dot(-78 + i * 52, TOP + 36, 15, C2)}{dot(-77 + i * 52, TOP + 38, 13, M1)}</g>)}{mark(64, TOP + 82, 24, CM)}</> : box(-HALF, BOTTOM - 9, HALF * 2, 9, 0, C1)}
    </g>
  </g>;
}

export function upperHalf(id: string, jam: number, cut: number) {
  const b = 46 * jam * (1 - cut);
  return <g>
    {sheet(id, `M${-HALF} ${TOP} H${HALF} V-140 C${HALF} -70 ${HALF - b * 0.9} -40 ${HALF - b * 0.5} 0 L${-HALF} 0 Z`, true)}
    {jam > 0.02 && cut < 0.02 && creases(jam, -1)}
  </g>;
}
export function lowerHalf(id: string, jam: number, cut: number) {
  const b = 46 * jam * (1 - cut);
  return <g>
    {sheet(id, `M${-HALF} 0 L${HALF - b * 0.5} 0 C${HALF - b} 50 ${HALF} 90 ${HALF} 150 V${BOTTOM} H${-HALF} Z`, false)}
    {jam > 0.02 && cut < 0.02 && creases(jam, 1)}
  </g>;
}
/** The sheet folded up between the blades: sharp facets, each with its own light, the rules broken over them. It sits under the near blade. */
export const fold = (jam: number, x0: number) => {
  if (jam < 0.03) return null;
  const h = 96 * jam, w = 70 + 96 * jam, pt = (x: number, y: number) => `${(x0 + x * w).toFixed(1)} ${(-y * h).toFixed(1)}`, base = -26;
  const a = `${x0 + 30} ${-base}`, b = pt(0.02, 0.74), c = pt(-0.3, 1.1), d = pt(-0.62, 0.66), e = pt(-0.9, 0.84), g = `${x0 - w * 1.3} ${-base}`, m1 = `${x0 - w * 0.12} ${-base}`, m2 = `${x0 - w * 0.5} ${-base}`, m3 = `${x0 - w * 0.86} ${-base}`;
  return <g>
    {fill(`M${a} L${b} L${m1}Z`, C2)}{fill(`M${m1} L${b} L${c} L${m2}Z`, W)}{fill(`M${m2} L${c} L${d} L${m3}Z`, C1)}{fill(`M${m3} L${d} L${e} L${g}Z`, C0)}
    {line(`M${pt(-0.06, 0.42)} L${pt(-0.34, 0.66)}`, CR, 4)}{line(`M${pt(-0.34, 0.66)} L${pt(-0.64, 0.34)}`, CR, 4, 0.8)}{line(`M${pt(-0.64, 0.34)} L${pt(-0.96, 0.5)}`, CR, 4)}
    {line(`M${b} L${c} L${d} L${e}`, W, 5)}{line(`M${c} L${m2}`, C2, 4, 0.7)}{line(`M${d} L${m3}`, C2, 3, 0.6)}
  </g>;
};
/** creases that run out from the bite: long thin wedges, one side in the light */
const creases = (jam: number, side: 1 | -1) => many(5, (i) => {
  const x = HALF - 14 - i * 34, len = (40 + 88 * jam) * (0.66 + rnd(i + (side > 0 ? 9 : 2)) * 0.46), lean = [20, 2, -18, -38, -60][i] * (0.7 + 0.5 * jam), y = side * (side > 0 ? 42 : 4);
  return <g opacity={Math.min(1, jam * 1.7)}>{fill(`M${x - 15} ${y} L${x + lean} ${y + side * len} L${x + 2} ${y}Z`, C1)}{fill(`M${x + 2} ${y} L${x + lean} ${y + side * len} L${x + 15} ${y}Z`, W)}{line(`M${x + 2} ${y} L${x + lean} ${y + side * len}`, C2, 2, 0.75)}</g>;
});
void [React, dot];
