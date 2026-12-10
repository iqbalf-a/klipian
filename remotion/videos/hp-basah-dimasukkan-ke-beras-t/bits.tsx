/* The shared pieces of "HP basah dimasukkan ke beras": timing helpers, a tag, a pill for a spoken number (B45), the hook text, the rice-grain backdrop
   of the hook (B95), the whip, the lens ring, a falling drop and a rice grain. Flat, two tones per part, no outlines, tokens only; drawn new for this video
   (B89). One text at a time besides the caption: a tag or a pill only shows when no top text is up. */
import React from "react";
import { BLACK, FONT_BOLD, G1, ISO, SAFE, WHITE, YELLOW, YELLOW_D, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 71.7 + 3.1) * 24634.633; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video clock and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };

/** A label with a leader line to a point of the picture (world units), big enough for a phone (B45). */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number; dark?: boolean }> = ({ x, y, text, tx, ty, a, out, now, fs = 46, dark }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 50, h = fs * 1.5, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x + 10 : x + w - 10;
  const ink = dark ? WHITE : BLACK;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={ink} strokeWidth={5} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={10 * p} fill={ink} />
      <g transform={`translate(${x} ${y + (1 - p) * 14})`}>
        <rect width={w} height={h} rx={h / 2} fill={dark ? WHITE : BLACK} />
        <text x={25} y={h * 0.68} fontSize={fs} fill={dark ? BLACK : WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A spoken number on screen (B45): a yellow tab with the figure in black and a dark underside, popping in at `a`. */
export const Pill: React.FC<{ x: number; y: number; text: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, a, out, now, fs = 66 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 64, h = fs * 1.4, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${-4 * (1 - p)}) scale(${0.6 + 0.4 * p}) translate(${-w / 2} ${-h / 2})`}>
      <rect y={9} width={w} height={h} rx={18} fill={YELLOW_D} />
      <rect width={w} height={h} rx={18} fill={YELLOW} />
      <text x={32} y={h * 0.7} fontSize={fs} fill={BLACK} style={bold(800)}>{text}</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Beras" and "keringkan" white, "gagal" and "HP" yellow, a black box per line in the top third; it fades with the hook
 *  frame and comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.25) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Beras ", "gagal"], ["keringkan ", "HP"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("keringkan HP", 150)));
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

/** One grain of uncooked rice at (x, y): a slim oval with a lighter tip, turned by `r` degrees. */
export const Butir: React.FC<{ x: number; y: number; r: number; s?: number; c?: string; o?: number }> = ({ x, y, r, s = 1, c = WHITE, o = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`} opacity={o}>
    <ellipse rx={11} ry={4.6} fill={c} />
    <ellipse cx={-3} cy={-1.4} rx={5} ry={1.8} fill={WHITE} opacity={0.8} />
  </g>
);

/** The hook backdrop (B95): the hero's own material, rice, drawn pale: a cream ground scattered with grains at low contrast, a few grains drifting
 *  down, so the bowl, the phone and the black boxes read at 200 px. */
export const RiceBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.cloudWhite[1]} />
    {Array.from({ length: 260 }, (_, i) => (
      <Butir key={i} x={hash(i) * 1120 - 20} y={hash(i + 500) * 1960 - 20} r={hash(i + 900) * 180} s={1.4 + hash(i + 77) * 0.6} c={i % 3 ? WHITE : ISO.sand[0]} o={0.25 + hash(i + 33) * 0.3} />
    ))}
    {Array.from({ length: 10 }, (_, i) => {
      const q = (amb * 4 + hash(i + 7)) % 1;
      return <Butir key={`f${i}`} x={hash(i + 41) * 1080} y={-40 + q * 2000} r={q * 540 + i * 30} s={1.8} c={WHITE} o={0.55} />;
    })}
  </g>
);

/** The whip: a fast smear of white and blue drops across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.8}>
      {Array.from({ length: 26 }, (_, i) => {
        const x = ((hash(i + 3) * 1700 - u * 1400) % 1700 + 1700) % 1700 - 300, y = hash(i + 60) * 1920, len = 160 + hash(i + 90) * 320, r = 7 + (i % 4) * 4;
        return <g key={i}><rect x={x} y={y - r} width={len} height={r * 2} rx={r} fill={i % 3 ? WHITE : ISO.water[0]} /><circle cx={x} cy={y} r={r * 1.5} fill={i % 3 ? WHITE : ISO.water[0]} /></g>;
      })}
    </g>
  );
};

/** The lens ring around the circle that opens into the phone. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 18} fill="none" stroke={G1} strokeWidth={36} />
    <circle cx={x} cy={y} r={r - 3} fill="none" stroke={YELLOW} strokeWidth={9} />
  </g>
);

/** A drop of water falling from (x, y) from time `at` for `dur` s: it stretches as it falls and breaks into two specks where it lands (`land` px below). */
export const Tetes: React.FC<{ x: number; y: number; at: number; now: number; land?: number; dur?: number; s?: number }> = ({ x, y, at, now, land = 140, dur = 0.5, s = 1 }) => {
  const d = (now - at) / dur;
  if (d < 0 || d > 1.3) return null;
  if (d > 1) {
    const e = (d - 1) / 0.3;
    return <g opacity={1 - e}>{[-1, 1].map((sd) => <circle key={sd} cx={x + sd * 18 * e * s} cy={y + land - 10 * Math.sin(e * Math.PI) * s} r={4 * s} fill={ISO.water[1]} />)}</g>;
  }
  const yy = y + land * d * d;
  return (
    <g transform={`translate(${x} ${yy}) scale(${s})`}>
      <path d={`M 0 ${-14 - 10 * d} Q 9 -2 0 8 Q -9 -2 0 ${-14 - 10 * d} Z`} fill={ISO.water[1]} />
      <circle cx={-2.5} cy={-1} r={2.4} fill={WHITE} opacity={0.8} />
    </g>
  );
};
