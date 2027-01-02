/* Looking at the tips: a section through the two blades and the sheet between them. The upper blade is on the left of the frame (the user's right, seen from
   the front), the lower one on the right. `gap` between the inner faces, `over` how far the edges have passed each other, `split` how far the fibres have parted,
   `dull` the radius of worn edges. The handles stand far behind, out of the light, and lean the way they are pushed. */
import React from "react";
import { B2, B3, C0, C1, C2, CR, D0, D1, D2, S0, S1, S2, S3, S4, W, box, dot, fill, line, many, mark, mixDark, rnd } from "./art.tsx";

export type Front = { gap: number; over: number; split: number; dull: number; sheet: number; lean: number };
const TH = 12, DEEP = 78, FAR = 0.9;

export const hall = (t: number, lean: number, handles = true) => <g>
  {box(-700, -500, 2600, 3200, 0, D0)}
  {many(7, (i) => fill(`M${-420 + i * 320 + 22 * Math.sin(t * 0.5 + i)} 2300 L${260 + i * 320} -300 h${70 + rnd(i) * 90} L${-300 + i * 320} 2300Z`, D1, 0.5))}
  {handles && many(2, (k) => <g key={k} transform={`translate(${540 + (k ? -26 : 26) * lean} ${k ? 1236 : 392})`}>{box(-64, 0, 128, 306, 64, mixDark(B2))}{box(-46, 34, 18, 236, 9, B3, 0.9)}{many(5, (i) => box(-10, (k ? 44 : 158) + i * 26, 46, 10, 5, D0, 0.7))}
    <g transform={`translate(28 ${k ? 236 : 94}) rotate(-90)`}>{mark(0, 0, 26, B3)}</g></g>)}
  {many(18, (i) => dot((rnd(i) * 1200 + t * (9 + rnd(i + 3) * 16)) % 1200 - 60, 420 + rnd(i + 40) * 1150 + 14 * Math.sin(t * 1.4 + i), 2.5 + rnd(i + 8) * 3.5, D2, 0.8))}
</g>;

/** The sheet's height at u (from the cut line): down under the upper blade, up over the lower one, steep in the gap. */
const sag = (u: number, half: number, h: number) => { const s = Math.abs(u); return s < half ? -h * Math.sin((Math.PI / 2) * (u / half)) : -Math.sign(u) * h * Math.exp(-(((s - half) / 190) ** 2)); };
function ribbon(half: number, h: number, from: number, to: number, v0: number, v1: number) {
  const us: number[] = []; for (let u = from; u < to; u += Math.abs(u) < half + 30 ? Math.max(1.5, half / 9) : 14) us.push(u); us.push(to);
  const pt = (u: number, v: number) => { const d = (sag(u + 1, half, h) - sag(u - 1, half, h)) / 2, n = Math.hypot(1, d); return `${(u - (d / n) * v).toFixed(1)} ${(sag(u, half, h) + v / n).toFixed(1)}`; };
  return `M${us.map((u) => pt(u, v0)).join(" L")} L${us.reverse().map((u) => pt(u, v1)).join(" L")}Z`;
}
/** one point of the sheet with the sheet's own bend, for a fibre that belongs to it */
const on = (half: number, h: number, u: number, v: number) => { const d = (sag(u + 1, half, h) - sag(u - 1, half, h)) / 2, n = Math.hypot(1, d); return [u - (d / n) * v, sag(u, half, h) + v / n] as const; };

function paper(f: Front) {
  const half = Math.max(5, f.gap / 2 + f.dull * 0.62), h = Math.max(0, f.over + TH * (f.dull ? 0.5 : 1)), cut = f.split > 0.001, far = 640 * f.sheet * 2;
  const parts: [number, number][] = cut ? [[-640, -3], [3, 640]] : [[-640, -640 + far]];
  const face = (x0: number, x1: number) => {                       // the sheet going away behind the cut edge
    const us: number[] = []; for (let u = x0; u < x1; u += Math.abs(u) < half + 30 ? Math.max(1.5, half / 9) : 14) us.push(u); us.push(x1);
    return `M${us.map((u) => `${u.toFixed(1)} ${(sag(u, half, h) - TH).toFixed(1)}`).join(" L")} L${us.reverse().map((u) => `${(u * FAR).toFixed(1)} ${(sag(u, half, h * 0.86) - TH - DEEP).toFixed(1)}`).join(" L")}Z`;
  };
  const pull = f.gap > 16 || f.dull ? 0 : Math.min(1, Math.max(0, (f.over + 13) / 24)), hold = 1 - Math.min(1, f.split * 2.6), ty = h + TH;
  return <g>{parts.map(([a, b], k) => <g key={k} transform={cut ? `translate(${(k ? 9 : -9) * f.split} ${(k ? -10 : 34) * f.split}) rotate(${(k ? -1.2 : -2.4) * f.split})` : undefined}>
    {fill(face(a, b), C0)}
    {many(21, (i) => { const u = -620 + i * 62; return u < a || u > b ? null : line(`M${u} ${sag(u, half, h) - TH} L${u * FAR} ${sag(u, half, h * 0.86) - TH - DEEP}`, CR, 4.5); })}
    {fill(ribbon(half, h, a, b, -TH, TH), C1)}{fill(ribbon(half, h, a, b, 3, TH), C2)}{fill(ribbon(half, h, a, b, -TH - 1, -TH + 5), W)}
    {many(120, (i) => { const u = -630 + rnd(i) * 1260; if (u < a + 6 || u > b - 20) return null; const v = -6 + rnd(i + 60) * 15, [x0, y0] = on(half, h, u, v), [x1, y1] = on(half, h, u + 9 + rnd(i + 9) * 16, v + rnd(i + 5) * 5 - 2.5); return line(`M${x0} ${y0} L${x1} ${y1}`, v > 3 ? C1 : C2, 2, 0.8); })}
    {cut && many(9, (i) => { const u = k ? a : b, [x, y] = on(half, h, u, -10 + i * 2.6); return line(`M${x} ${y} q${(k ? -1 : 1) * (6 + rnd(i + k) * 8)} ${rnd(i + 4) * 8 - 4} ${(k ? -1 : 1) * (9 + rnd(i * 3 + k) * 15)} ${rnd(i + 2) * 22 - 6}`, i % 2 ? C0 : W, 3.4); })}
  </g>)}
    {pull > 0.02 && hold > 0.02 && many(7, (i) => { const y = -ty * 0.9 + (i * ty * 1.8) / 6, x = 10 + 15 * pull + rnd(i) * 10; return line(`M${-x} ${y + 9 * pull} Q${-x * 0.3} ${y + 3} 0 ${y} Q${x * 0.3} ${y - 3} ${x} ${y - 9 * pull}`, i % 2 ? W : C2, 3.2 * hold, 0.9); })}
  </g>;
}

/** One blade: its body going away behind, then the cut face with hatching, the bevel and the burr. `side` -1 is the upper blade on the left. */
function blade(id: string, side: -1 | 1, f: Front) {
  const r = f.dull, x = -f.gap / 2, y = f.over, T = 168, H = 352, B = 168;
  const shape = (o: number) => `M${x} ${y - (r ? r * 1.25 : 0)} V${y - H - o + 10} Q${x} ${y - H - o} ${x - 12} ${y - H - o} H${x - T - o + 34} Q${x - T - o} ${y - H - o} ${x - T - o} ${y - H - o + 34} V${y - B - o * 0.4} L${x - 30 - r * 0.5} ${y - 34 - r * 0.42} ${r ? `Q${x - r * 0.1} ${y - r * 0.02} ${x} ${y - r * 1.25}` : `L${x} ${y}`}Z`;
  return <g transform={side > 0 ? "rotate(180)" : undefined}>
    {fill(shape(40), S4)}{fill(shape(26), S3)}
    <clipPath id={`${id}b`}><path d={shape(26)} /></clipPath><g clipPath={`url(#${id}b)`}>{many(15, (i) => line(`M${x - T - 30} ${y - H + i * 30} h34`, S2, 3, 0.7))}{many(14, (i) => { const k = i / 14; return line(`M${x - T - 6 + k * (T - 30)} ${y - B - 2 + k * (B - 32)} l-20 22`, S2, 3.5, 0.8); })}</g>
    {solid2(id, shape(0))}
    <clipPath id={`${id}h`}><path d={shape(0)} /></clipPath>
    <g clipPath={`url(#${id}h)`}>{many(26, (i) => line(`M${x - T - 180 + i * 26} ${y + 30} l360 -420`, S2, 3, 0.55))}{many(20, (i) => dot(x - 12 - rnd(i) * (T - 20), y - 60 - rnd(i + 7) * (H - 80), 2 + rnd(i) * 2, S3, 0.5))}
      {line(`M${x - 4} ${y - H} V${y - 8}`, W, 7)}{line(`M${x - T} ${y - B} L${x - 30} ${y - 34} L${x} ${y}`, S0, 9)}</g>
    {r ? <><g clipPath={`url(#${id}h)`}>{many(4, (i) => dot(x - 12 - i * 13, y - r * 0.95 - i * 9, 3.4 - i * 0.4, S4, 0.8))}</g>{line(`M${x - 34} ${y - r * 0.78} Q${x - r * 0.2} ${y - r * 0.28} ${x - 3} ${y - r * 1.1}`, W, 6)}</> : line(`M${x - 22} ${y - 26} L${x} ${y}`, W, 6)}
  </g>;
}
const solid2 = (id: string, d: string) => <g><clipPath id={id}><path d={d} /></clipPath><path d={d} fill={S3} /><g clipPath={`url(#${id})`}><path d={d} fill={S1} transform="translate(5 -5)" /></g></g>;

/** The whole section, centred on 0,0. */
export function tips(id: string, f: Front) {
  return <g>
    {fill(`M${-f.gap / 2} -300 H${f.gap / 2} V300 H${-f.gap / 2}Z`, D1, 0)}
    {f.sheet > 0.001 && <g>{paper(f)}</g>}
    {blade(`${id}u`, -1, f)}{blade(`${id}l`, 1, f)}
  </g>;
}
void React;
