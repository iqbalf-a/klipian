/* The shared pieces of "Bayi digundul biar rambutnya tebal?": timing helpers, a label card, a key-phrase card, the verdict stamp (B9), the hook text,
   the hook backdrop (B95: the baby's own skin with fine cut hairs drifting down), the whip. This video's own label style (B48): square-cornered
   cards with a short yellow bar, a leader line ending in a small square; the stamp is a notched rubber-stamp plate. Flat, tokens only. */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, ISO, SAFE, SKIN_A, SKIN_B, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 53.3 + 1.7) * 31337.77; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video time and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };

/** A label card with a leader line to a point of the picture (world units): square corners, a yellow bar on its left, the line ends in a square. */
export const Label: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 46 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 62, h = fs * 1.45, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x : x + w;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} />
      <rect x={tx - 9 * p} y={ty - 9 * p} width={18 * p} height={18 * p} fill={BLACK} transform={`rotate(45 ${tx} ${ty})`} />
      <g transform={`translate(${x + (1 - p) * (tx > x ? -20 : 20)} ${y})`}>
        <rect width={w} height={h} rx={6} fill={BLACK} />
        <rect width={12} height={h} rx={4} fill={YELLOW} />
        <text x={34} y={h * 0.7} fontSize={fs} fill={WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A key phrase on screen: a square-cornered black card, the first part yellow and the rest white, a yellow bar under it; it slides in from the
 *  left edge of its box at `a`. */
export const Card: React.FC<{ x: number; y: number; key1: string; rest?: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, key1, rest, a, out, now, fs = 72 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const label = rest ? `${key1} ${rest}` : key1;
  const w = textWidthEstimate(label, fs) + 70, h = fs * 1.38, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x - (1 - p) * 60} ${y}) translate(${-w / 2} ${-h / 2})`}>
      <rect width={w} height={h} rx={8} fill={BLACK} />
      <rect x={0} y={h - 12} width={w * Math.min(1, p)} height={12} rx={4} fill={YELLOW} />
      <text x={35} y={h * 0.7} fontSize={fs} fill={YELLOW} style={bold(800)}>{key1}{rest && <tspan fill={WHITE}>{` ${rest}`}</tspan>}</text>
    </g>
  );
};

/** The verdict stamp of a myth check (B9): MITOS, white on black, on a notched plate with a thin white inner line, slammed down at `a` (it grows
 *  from big to its size) and tilted to the right. */
export const Stamp: React.FC<{ x: number; y: number; a: number; out: number; now: number }> = ({ x, y, a, out, now }) => {
  const o = win(now, a - 0.02, out, 0.15);
  if (o <= 0) return null;
  const u = clamp01((now - a + 0.02) / 0.18), fs = 104, w = textWidthEstimate("MITOS", fs) + 110, h = fs * 1.55, n = 22;
  const s = 1.6 - 0.6 * u + (u >= 1 ? 0.04 * Math.exp(-(now - a - 0.16) * 14) : 0);
  const plate = `M ${n} 0 L ${w - n} 0 L ${w} ${n} L ${w} ${h - n} L ${w - n} ${h} L ${n} ${h} L 0 ${h - n} L 0 ${n} Z`;
  return (
    <g opacity={o * Math.min(1, u * 2)} transform={`translate(${x} ${y}) scale(${s}) rotate(8) translate(${-w / 2} ${-h / 2})`}>
      <path d={plate} fill={BLACK} />
      <path d={plate} fill="none" stroke={WHITE} strokeWidth={5} transform={`translate(${w * 0.04} ${h * 0.07}) scale(0.92 0.86)`} />
      <text x={55} y={h * 0.69} fontSize={fs} fill={WHITE} letterSpacing={8} style={bold(800)}>MITOS</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Gundul bikin" white, "rambut tebal?" yellow, a black box per line in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.55) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Gundul bikin", ""], ["", "rambut tebal?"]];
  const widest = Math.max(...lines.map(([a, b]) => textWidthEstimate(a + b, 150)));
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / widest));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={180 + i * (fs + 40)} width={w} height={fs + 30} rx={22} fill={BLACK} />
            <text x={SAFE.left + 38} y={180 + i * (fs + 40) + fs * 0.95} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95): the baby's own skin, soft round patches in two skin tones, with fine cut hairs (small curls) drifting down slowly; darker than the face
 *  so the head (lighter skin) and the black boxes read at 200 px. */
export const KulitBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={SKIN_B} />
    {Array.from({ length: 24 }, (_, i) => <circle key={i} cx={hash(i + 2) * 1180 - 50} cy={hash(i + 40) * 2000 - 40} r={90 + hash(i + 9) * 150} fill={SKIN_A} opacity={0.16} />)}
    {Array.from({ length: 40 }, (_, i) => {
      const q = (amb * 3 + hash(i + 17)) % 1, x = hash(i + 61) * 1080 + Math.sin(q * TAU * 2 + i) * 26, y = -60 + q * 2060, r = 9 + hash(i + 5) * 9;
      return <path key={i} d={`M ${x - r} ${y} q ${r * 0.5} ${-r} ${r} 0 t ${r} 0`} fill="none" stroke={i % 3 ? G2 : G1} strokeWidth={3.5} strokeLinecap="round" opacity={0.4} transform={`rotate(${q * 360 + i * 25} ${x} ${y})`} />;
    })}
  </g>
);

/** The whip: soft streaks in the video's colours across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI), cols = [WHITE, SKIN_A, ISO.water[0], ISO.brain[0]];
  return (
    <g opacity={o * 0.85}>
      {Array.from({ length: 22 }, (_, i) => {
        const x = ((hash(i + 5) * 1900 - u * 1800) % 1900 + 1900) % 1900 - 400, y = hash(i + 70) * 1920, len = 260 + hash(i + 33) * 460;
        return <rect key={i} x={x} y={y} width={len} height={18 + (i % 3) * 10} rx={14} fill={cols[i % 4]} />;
      })}
    </g>
  );
};
