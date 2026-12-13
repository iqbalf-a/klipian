/* The shared pieces of "Habis makan permen anak jadi hiperaktif?": timing helpers, a tag, a chip, the verdict stamp (B9), the hook text, the sugar
   backdrop of the hook (B95: the lollipop's own material, candy stripes and sugar crystals), the whip. Flat, two tones per part, no outlines, tokens
   only. One text at a time besides the caption: a tag or a chip only shows when no top text is up. */
import React from "react";
import { BLACK, FONT_BOLD, ISO, SAFE, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 71.7 + 3.1) * 24634.633; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video time and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };

/** A label with a leader line to a point of the picture (world units), big enough for a phone (B45). */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 44 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 50, h = fs * 1.5, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x + 10 : x + w - 10;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={10 * p} fill={BLACK} />
      <g transform={`translate(${x} ${y + (1 - p) * 14})`}>
        <rect width={w} height={h} rx={h / 2} fill={BLACK} />
        <text x={25} y={h * 0.68} fontSize={fs} fill={WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A key phrase on screen: a black chip, the first part yellow and the rest white; it drops in from above at `a`. */
export const Chip: React.FC<{ x: number; y: number; key1: string; rest?: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, key1, rest, a, out, now, fs = 70 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const label = rest ? `${key1} ${rest}` : key1;
  const w = textWidthEstimate(label, fs) + 70, h = fs * 1.36, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x} ${y - (1 - p) * 90}) translate(${-w / 2} ${-h / 2})`}>
      <rect width={w} height={h} rx={h / 2} fill={BLACK} />
      <text x={35} y={h * 0.72} fontSize={fs} fill={YELLOW} style={bold(800)}>{key1}{rest && <tspan fill={WHITE}>{` ${rest}`}</tspan>}</text>
    </g>
  );
};

/** The verdict stamp of a myth check (B9): MITOS, white on black inside a yellow ring, dropped in at `a` with a bounce and a tilt to the left. */
export const Stamp: React.FC<{ x: number; y: number; a: number; out: number; now: number }> = ({ x, y, a, out, now }) => {
  const o = win(now, a - 0.02, out, 0.15);
  if (o <= 0) return null;
  const p = pop(now, a - 0.02), fs = 100, w = textWidthEstimate("MITOS", fs) + 90, h = fs * 1.4;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p}) rotate(${-7 - (1 - p) * 12}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={-12} y={-12} width={w + 24} height={h + 24} rx={(h + 24) / 2} fill={YELLOW} />
      <rect width={w} height={h} rx={h / 2} fill={BLACK} />
      <text x={45} y={h * 0.72} fontSize={fs} fill={WHITE} letterSpacing={6} style={bold(800)}>MITOS</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Permen bikin" white, "hiperaktif?" yellow, a black box per line in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.55) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Permen bikin", ""], ["", "hiperaktif?"]];
  const widest = Math.max(...lines.map(([a, b]) => textWidthEstimate(a + b, 150)));
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / widest));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={190 + i * (fs + 44)} width={w} height={fs + 30} rx={22} fill={BLACK} />
            <text x={SAFE.left + 38} y={190 + i * (fs + 44) + fs * 0.95} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95): the lollipop's own material, broad diagonal candy stripes in two soft pinks, sprinkled with sugar crystals (small
 *  rotated squares) that drift up slowly; low contrast so the lollipop and the black boxes read at 200 px. */
export const GulaBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.brain[1]} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${-900 + i * 240} 1920 L ${-780 + i * 240} 1920 L ${360 + i * 240} 0 L ${240 + i * 240} 0 Z`} fill={ISO.brain[0]} opacity={0.55} />)}
    {Array.from({ length: 46 }, (_, i) => {
      const q = (amb * 2 + hash(i + 7)) % 1, x = hash(i + 41) * 1080, y = 1980 - q * 2100, s = 10 + hash(i) * 16;
      return <rect key={i} x={x - s / 2} y={y - s / 2} width={s} height={s} rx={3} fill={WHITE} opacity={0.35 + 0.3 * hash(i + 3)} transform={`rotate(${45 + hash(i + 9) * 40} ${x} ${y})`} />;
    })}
  </g>
);

/** The whip: confetti streaks across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI), cols = [WHITE, ISO.brain[1], ISO.water[0], ISO.leaf[0]];
  return (
    <g opacity={o * 0.85}>
      {Array.from({ length: 26 }, (_, i) => {
        const x = ((hash(i + 3) * 1800 - u * 1700) % 1800 + 1800) % 1800 - 360, y = hash(i + 60) * 1920, len = 220 + hash(i + 90) * 420;
        return <rect key={i} x={x} y={y} width={len} height={12 + (i % 4) * 6} rx={9} fill={cols[i % 4]} />;
      })}
    </g>
  );
};
