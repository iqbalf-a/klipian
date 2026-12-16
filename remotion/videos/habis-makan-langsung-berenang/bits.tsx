/* The shared pieces of "Habis makan langsung berenang?": timing helpers, a label, the MITOS tape (B9), the hook text, the hook backdrop (B95: deep
   pool water with its light net, darker than the water the boy is in, B170 b), the whip. This video's own label style (B48): a yellow box with a
   thick black outline and black text, a dashed black leader ending in a filled dot; the verdict is a strip of red tape slapped across the thing
   it judges, white letters. Flat, tokens only. */
import React from "react";
import { BLACK, FONT_BOLD, ISO, RED, SAFE, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 47.3 + 1.7) * 31721.17; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video time and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };

/** A label: a yellow box, thick black outline, black text; a dashed black leader from its nearer side to the point, ending in a filled dot. */
export const Label: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 46 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 50, h = fs * 1.45, p = Math.min(1.15, pop(now, a - 0.05));
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x : x + w;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} strokeDasharray="14 9" />
      <circle cx={tx} cy={ty} r={12 * p} fill={BLACK} />
      <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${p}) translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={6} fill={YELLOW} stroke={BLACK} strokeWidth={6} />
        <text x={25} y={h * 0.7} fontSize={fs} fill={BLACK} style={bold(800)}>{text}</text>
      </g>
    </g>
  );
};

/** The verdict of a myth check (B9): a strip of red tape with white MITOS, slapped across at `a` (it grows from its left end in 0.18 s), drawn in
 *  the frame of the thing it judges (centre (x, y), width w, tilt `rot`). */
export const Pita: React.FC<{ x: number; y: number; w: number; rot: number; a: number; now: number }> = ({ x, y, w, rot, a, now }) => {
  const u = smooth((now - a) / 0.18);
  if (u <= 0) return null;
  const h = w * 0.26, bump = now > a + 0.18 ? 0.06 * Math.exp(-(now - a - 0.18) * 14) : 0;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${1 + bump})`}>
      <clipPath id="pita-clip"><rect x={-w / 2} y={-h} width={w * u} height={h * 2} /></clipPath>
      <g clipPath="url(#pita-clip)">
        <path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w / 2 - 18} 0 L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} L ${-w / 2 + 18} 0 Z`} fill={RED} />
        <rect x={-w / 2 + 24} y={-h / 2 + 10} width={w - 48} height={6} fill={WHITE} opacity={0.45} />
        <text y={h * 0.27} fontSize={h * 0.7} textAnchor="middle" fill={WHITE} letterSpacing={6} style={bold(800)}>MITOS</text>
      </g>
    </g>
  );
};

/** The hook claim (B41, B44): "Habis makan," white, "berenang?" yellow, a black box per line in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 5.15) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Habis makan,", ""], ["", "berenang?"]];
  const widest = Math.max(...lines.map(([a, b]) => textWidthEstimate(a + b, 150)));
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / widest));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={180 + i * (fs + 40)} width={w} height={fs + 30} rx={10} fill={BLACK} />
            <text x={SAFE.left + 38} y={180 + i * (fs + 40) + fs * 0.95} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95, B170 b): deep pool water, its light net (caustics) wavering slowly, and a few bubbles rising. */
export const DalamBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.water[2]} />
    {Array.from({ length: 9 }, (_, j) => (
      <path key={j} d={Array.from({ length: 8 }, (_, i) => `${i ? "L" : "M"} ${i * 160 - 40 + Math.sin(amb * TAU * 3 + j + i) * 30} ${j * 230 - 60 + Math.sin(amb * TAU * 5 + i * 1.7 + j) * 40}`).join(" ")}
        fill="none" stroke={ISO.water[1]} strokeWidth={10} strokeLinejoin="round" opacity={0.55} />
    ))}
    {Array.from({ length: 14 }, (_, i) => { const q = (amb * 3 + hash(i)) % 1; return <circle key={i} cx={hash(i + 9) * 1080 + Math.sin(q * 12 + i) * 14} cy={1960 - q * 2040} r={8 + hash(i + 4) * 14} fill="none" stroke={ISO.water[0]} strokeWidth={4} opacity={0.6} />; })}
  </g>
);

/** The whip: a wall of bubbles sweeps across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35;
  return (
    <g opacity={Math.sin(u * Math.PI)}>
      {Array.from({ length: 60 }, (_, i) => {
        const x = -500 + u * 2100 + (hash(i) - 0.5) * 700, y = hash(i + 30) * 1920, r = 30 + hash(i + 60) * 70;
        return <circle key={i} cx={x} cy={y - u * 200} r={r} fill={i % 3 ? ISO.water[0] : WHITE} opacity={0.85} />;
      })}
    </g>
  );
};
