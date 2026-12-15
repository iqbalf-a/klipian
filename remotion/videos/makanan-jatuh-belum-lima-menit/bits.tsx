/* The shared pieces of "Makanan jatuh, belum lima menit?": timing helpers, a germ, a label, a key-phrase pill, the verdict badge (B9), the hook
   text, the hook backdrop (B95: watermelon flesh with its seeds, in the flesh's dark tone, B170 b), the whip. This video's own label style (B48): a
   white rounded tag with black text and a black leader that ends in a ring; the key-phrase pill is yellow with black text; the verdict is a round
   black badge with a dashed white ring. Flat, tokens only. */
import React from "react";
import { BLACK, FONT_BOLD, G1, ISO, SAFE, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 61.7 + 2.3) * 24117.31; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video time and the ambient loop phase (0..1 over the video, B29). */
export type PlaceProps = { now: number; amb: number };

/** A germ as the study's bacterium looks under a microscope: a rod with round ends, a lighter core and a few wavy tails; it wiggles on the loop
 *  phase. No face (B44). `s` its length in px. */
export const Kuman: React.FC<{ x: number; y: number; s: number; a?: number; amb: number; seed: number }> = ({ x, y, s, a = 0, amb, seed }) => {
  const wig = Math.sin(amb * TAU * 37 + seed * 7) * 6;
  return (
    <g transform={`translate(${x} ${y}) rotate(${a + wig})`}>
      {[-0.25, 0, 0.25].map((q, i) => <path key={i} d={`M ${-s * 0.45} ${q * s * 0.4} q ${-s * 0.12} ${Math.sin(amb * TAU * 53 + i + seed) * s * 0.1} ${-s * 0.24} 0 t ${-s * 0.22} 0`} fill="none" stroke={ISO.leaf[2]} strokeWidth={Math.max(1.5, s * 0.04)} strokeLinecap="round" />)}
      <rect x={-s / 2} y={-s * 0.19} width={s} height={s * 0.38} rx={s * 0.19} fill={ISO.leaf[1]} />
      <rect x={-s * 0.34} y={-s * 0.07} width={s * 0.62} height={s * 0.12} rx={s * 0.06} fill={ISO.leaf[0]} />
    </g>
  );
};

/** A label: a white rounded tag with black text; a black leader from its nearer side to the point, ending in a small ring. */
export const Label: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 46 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 56, h = fs * 1.5, p = Math.min(1.2, pop(now, a - 0.05));
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x : x + w;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} />
      <circle cx={tx} cy={ty} r={11 * p} fill="none" stroke={BLACK} strokeWidth={5} />
      <g transform={`translate(${x + w / 2} ${y + h / 2}) scale(${p}) translate(${-w / 2} ${-h / 2})`}>
        <rect width={w} height={h} rx={h / 2} fill={WHITE} />
        <text x={28} y={h * 0.68} fontSize={fs} fill={BLACK} style={bold(800)}>{text}</text>
      </g>
    </g>
  );
};

/** A key phrase on screen: a yellow pill with black text, the first part heavier; it pops up from below at `a`. */
export const Pill: React.FC<{ x: number; y: number; key1: string; rest?: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, key1, rest, a, out, now, fs = 72 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const label = rest ? `${key1} ${rest}` : key1;
  const w = textWidthEstimate(label, fs) + 80, h = fs * 1.42, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x} ${y + (1 - Math.min(1, p)) * 50}) scale(${0.85 + 0.15 * Math.min(1.1, p)}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={6} y={10} width={w} height={h} rx={h / 2} fill={BLACK} opacity={0.25} />
      <rect width={w} height={h} rx={h / 2} fill={YELLOW} />
      <text x={40} y={h * 0.7} fontSize={fs} fill={BLACK} style={bold(800)}>{key1}{rest && <tspan style={bold(600)}>{` ${rest}`}</tspan>}</text>
    </g>
  );
};

/** The verdict of a myth check (B9): MITOS, white on a round black badge with a dashed white ring; it spins in a quarter turn and lands at `a`. */
export const Badge: React.FC<{ x: number; y: number; a: number; out: number; now: number }> = ({ x, y, a, out, now }) => {
  const o = win(now, a - 0.02, out, 0.15);
  if (o <= 0) return null;
  const u = smooth((now - a + 0.02) / 0.25), r = 150;
  return (
    <g opacity={o * Math.min(1, u * 2)} transform={`translate(${x} ${y}) rotate(${-12 - 80 * (1 - u)}) scale(${0.5 + 0.5 * u + (u >= 1 ? 0.05 * Math.exp(-(now - a - 0.25) * 12) : 0)})`}>
      <circle r={r} fill={BLACK} />
      <circle r={r - 18} fill="none" stroke={WHITE} strokeWidth={5} strokeDasharray="14 10" />
      <text y={30} fontSize={88} textAnchor="middle" fill={WHITE} letterSpacing={4} style={bold(800)}>MITOS</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Belum 5 menit," white, "aman?" yellow, a black box per line in the top third; it fades with the hook frame and comes
 *  back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 4.2) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Belum 5 menit,", ""], ["", "aman?"]];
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

/** The hook backdrop (B95, B170 b): watermelon flesh in its dark tone, lighter juicy streaks and black teardrop seeds drifting slowly. */
export const DagingBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.organ[2]} />
    {Array.from({ length: 16 }, (_, i) => <path key={i} d={`M ${hash(i + 3) * 1100 - 40} ${hash(i + 7) * 2000 - 60} q 60 120 20 260`} fill="none" stroke={ISO.organ[1]} strokeWidth={34} strokeLinecap="round" opacity={0.35} />)}
    {Array.from({ length: 34 }, (_, i) => {
      const q = (amb * 2 + hash(i + 19)) % 1, x = hash(i + 41) * 1080, y = -60 + q * 2040, r = 13 + hash(i + 5) * 7;
      return <path key={i} d={`M ${x} ${y - r} Q ${x + r * 0.8} ${y + r * 0.4} ${x} ${y + r} Q ${x - r * 0.8} ${y + r * 0.4} ${x} ${y - r} Z`} fill={G1} opacity={0.75} transform={`rotate(${hash(i) * 60 - 30} ${x} ${y})`} />;
    })}
  </g>
);

/** The whip: diagonal bands in the video's colours wipe across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, cols = [ISO.organ[1], WHITE, ISO.leaf[1], YELLOW];
  return (
    <g opacity={Math.sin(u * Math.PI) * 0.9}>
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-1400 + u * 2600 + i * 70} y={-400} width={46} height={2800} fill={cols[i % 4]} transform={`rotate(24 540 960)`} />)}
    </g>
  );
};
