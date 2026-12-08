/* The shared pieces of "Bu Yanti menjemur kasur": timing helpers, a tag, the hook text, the ticking backdrop of the hook, the whip, the lens ring, the dust
   that flies off a beaten mattress, the pill for a spoken number (B45). Flat, two tones per part, no outlines, tokens only; everything drawn new for this
   video (B89). One text at a time besides the caption: a tag or a pill only shows when no top text is up. */
import React from "react";
import { BLACK, FONT_BOLD, FONT_MONO, G1, G3, ISO, SAFE, THEMES, WHITE, YELLOW, YELLOW_D, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const mono = { fontFamily: `"${FONT_MONO}", monospace`, fontWeight: 500 } as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 57.3 + 11.9) * 31871.217; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video clock, the ambient loop phase (0..1 over the video, B29) and the camera's x. */
export type PlaceProps = { now: number; amb: number; camX: number };
const SKY = THEMES.sky;

/** A label with a leader line to a point of the picture (world units), big enough for a phone (B45). */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 50 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 56, h = fs * 1.5, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x + 10 : x + w - 10;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={6} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={11 * p} fill={BLACK} />
      <g transform={`translate(${x} ${y + (1 - p) * 16})`}>
        <rect width={w} height={h} rx={14} fill={BLACK} />
        <text x={28} y={h * 0.67} fontSize={fs} fill={WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A spoken number on screen (B45): a yellow pill with the figure in black, popping in at `a`. */
export const Pill: React.FC<{ x: number; y: number; text: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, a, out, now, fs = 64 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 70, h = fs * 1.45, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p}) translate(${-w / 2} ${-h / 2})`}>
      <rect y={8} width={w} height={h} rx={h / 2} fill={YELLOW_D} />
      <rect width={w} height={h} rx={h / 2} fill={YELLOW} />
      <text x={35} y={h * 0.7} fontSize={fs} fill={BLACK} style={bold(800)}>{text}</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Kasur" and "tiap" white, "dijemur" and "Minggu" yellow, black boxes in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.25) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Kasur ", "dijemur"], ["tiap ", "Minggu"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("Kasur dijemur", 150)));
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

/** The hook backdrop (B95): the hero's own material, the blue-and-white ticking of the kapok mattress, drawn pale: wide and narrow stripes on a cream
 *  ground, a row of tufted dimples, and loose kapok tufts drifting across, so the mattress, the beater and the black boxes read at 200 px. */
export const TickingBackdrop: React.FC<{ amb: number }> = ({ amb }) => {
  const dx = 24 * Math.sin(amb * TAU * 2);
  return (
    <g>
      <rect width={1080} height={1920} fill={SKY.wall} />
      <g transform={`translate(${dx - 60} 0)`}>
        {Array.from({ length: 14 }, (_, i) => (
          <g key={i}>
            <rect x={i * 90} y={0} width={34} height={1920} fill={SKY.ring} opacity={0.75} />
            <rect x={i * 90 + 50} y={0} width={8} height={1920} fill={SKY.floorEdge} opacity={0.45} />
          </g>
        ))}
        {Array.from({ length: 13 }, (_, i) => Array.from({ length: 9 }, (_, j) => <circle key={`${i}-${j}`} cx={i * 90 + 72 + (j % 2) * 45} cy={110 + j * 220} r={7} fill={SKY.floorEdge} opacity={0.5} />))}
      </g>
      {Array.from({ length: 9 }, (_, i) => {
        const q = (amb * 3 + hash(i + 4)) % 1, x = (hash(i + 21) * 1200 + q * 260) % 1180 - 50, y = 1950 - q * 2100;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${q * 200})`} opacity={0.6}><circle r={14} fill={WHITE} /><circle cx={12} cy={-6} r={10} fill={WHITE} /><circle cx={-10} cy={6} r={9} fill={G3} opacity={0.4} /></g>;
      })}
    </g>
  );
};

/** The whip: soft diagonal streaks across the frame for 0.35 s while the camera slides to the next place (sky-blue in the dry beats). */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.85} transform="rotate(8 540 960)">
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={((hash(i + 8) * 1500 + u * 1100) % 1500) - 360} y={-100 + hash(i + 40) * 2120} width={300 + hash(i + 70) * 380} height={10 + (i % 3) * 6} rx={8} fill={i % 3 ? WHITE : ISO.water[0]} />)}
    </g>
  );
};

/** The lens ring around the circle that opens into the kapok of the mattress. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 16} fill="none" stroke={G1} strokeWidth={32} />
    <circle cx={x} cy={y} r={r - 4} fill="none" stroke={YELLOW_D} strokeWidth={8} />
  </g>
);

/** Dust flying off a beaten mattress (kepul): pale puffs and specks that burst out from the hit and fade over `dur`. */
export const Kepul: React.FC<{ x: number; y: number; at: number; now: number; dur?: number; s?: number; dir?: 1 | -1 }> = ({ x, y, at, now, dur = 0.9, s = 1, dir = -1 }) => {
  const d = (now - at) / dur;
  if (d < 0 || d > 1) return null;
  const e = 1 - (1 - d) * (1 - d);
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - d}>
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const q = ((i - 2.5) / 2.5) * 0.9 + (dir < 0 ? Math.PI : 0);
        return <circle key={i} cx={Math.cos(q) * 70 * e} cy={Math.sin(q) * 70 * e - 30 * e} r={(16 + (i % 3) * 6) * (0.5 + e)} fill={i % 2 ? G3 : ISO.cloudWhite[1]} opacity={0.75} />;
      })}
      {Array.from({ length: 8 }, (_, i) => <circle key={`s${i}`} cx={dir * (40 + hash(i) * 110) * e} cy={(hash(i + 9) - 0.6) * 140 * e} r={4 + (i % 3)} fill={ISO.sand[2]} />)}
    </g>
  );
};
