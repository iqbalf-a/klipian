/* The shared pieces of "Cabut satu uban, tumbuh tujuh": timing helpers, a tag, a number chip for a spoken number (B45), the verdict stamp (B9), the hook
   text, the hair-strand backdrop of the hook (B95), the whip, the lens reticle and one strand of hair. Flat, two tones per part, no outlines, tokens
   only; drawn new for this video (B89). One text at a time besides the caption: a tag or a chip only shows when no top text is up. */
import React from "react";
import { BLACK, FONT_BOLD, G1, G2, G3, G4, SAFE, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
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
        <rect width={w} height={h} rx={14} fill={dark ? WHITE : BLACK} />
        <text x={25} y={h * 0.68} fontSize={fs} fill={dark ? BLACK : WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** A spoken number on screen (B45): a black chip, the figure in yellow and the word in white; it drops in at `a`. */
export const Chip: React.FC<{ x: number; y: number; num: string; word?: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, num, word, a, out, now, fs = 70 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const label = word ? `${num} ${word}` : num;
  const w = textWidthEstimate(label, fs) + 70, h = fs * 1.36, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x} ${y - (1 - p) * 40}) scale(${0.7 + 0.3 * p}) translate(${-w / 2} ${-h / 2})`}>
      <rect width={w} height={h} rx={h / 2} fill={BLACK} />
      <text x={35} y={h * 0.72} fontSize={fs} fill={YELLOW} style={bold(800)}>{num}{word && <tspan fill={WHITE}>{` ${word}`}</tspan>}</text>
    </g>
  );
};

/** The verdict stamp of a myth check (B9): MITOS, white on black, stamped in at `a` with a little overshoot and a tilt. */
export const Stamp: React.FC<{ x: number; y: number; a: number; out: number; now: number }> = ({ x, y, a, out, now }) => {
  const o = win(now, a - 0.02, out, 0.15);
  if (o <= 0) return null;
  const p = pop(now, a - 0.02), fs = 96, w = textWidthEstimate("MITOS", fs) + 90, h = fs * 1.4;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(-8) scale(${1.6 - 0.6 * p}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={-10} y={-10} width={w + 20} height={h + 20} rx={26} fill={WHITE} />
      <rect width={w} height={h} rx={18} fill={BLACK} />
      <text x={45} y={h * 0.72} fontSize={fs} fill={WHITE} letterSpacing={6} style={bold(800)}>MITOS</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Tumbuh" white, "7 uban?" yellow, then "Mitos" in yellow, a black box per line in the top third; it fades with the hook
 *  frame and comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.55) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Tumbuh ", "7 uban?"], ["", "Mitos"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("Tumbuh 7 uban?", 150)));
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

/** One strand of hair from its root (x, y) up to its tip, `len` px long, leaning `lean` px over its length and bending by `bend`; `w` its width. */
export const helaiPath = (x: number, y: number, len: number, lean: number, bend: number) =>
  `M ${x} ${y} C ${x + bend} ${y - len * 0.35} ${x + lean - bend * 0.6} ${y - len * 0.7} ${x + lean} ${y - len}`;
export const Helai: React.FC<{ x: number; y: number; len: number; lean?: number; bend?: number; w?: number; c?: string; shade?: string; o?: number; dash?: boolean }> = ({ x, y, len, lean = 0, bend = 0, w = 12, c = G1, shade, o = 1, dash }) => {
  if (len <= 0) return null;
  const d = helaiPath(x, y, len, lean, bend);
  return (
    <g opacity={o} strokeLinecap="round" fill="none">
      <path d={d} stroke={c} strokeWidth={w} strokeDasharray={dash ? `${w * 1.6} ${w * 1.4}` : undefined} />
      {shade && !dash && <path d={helaiPath(x + w * 0.22, y, len, lean, bend)} stroke={shade} strokeWidth={w * 0.4} />}
    </g>
  );
};

/** The hook backdrop (B95): the hero's own material, hair: fine wavy strands in light greys on a pale ground at low contrast, a few drifting down, so
 *  the head, the tweezers and the black boxes read at 200 px. */
export const HairBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={G4} />
    {Array.from({ length: 90 }, (_, i) => (
      <Helai key={i} x={hash(i) * 1180 - 50} y={hash(i + 300) * 2000 + 40} len={120 + hash(i + 7) * 160} lean={(hash(i + 60) - 0.5) * 120} bend={(hash(i + 90) - 0.5) * 90} w={4 + hash(i + 11) * 3} c={i % 3 ? G3 : WHITE} o={0.55} />
    ))}
    {Array.from({ length: 6 }, (_, i) => {
      const q = (amb * 3 + hash(i + 17)) % 1;
      return <g key={`f${i}`} transform={`translate(${hash(i + 41) * 1080} ${-60 + q * 2040}) rotate(${q * 220 + i * 40})`}><Helai x={0} y={40} len={90} bend={30} w={5} c={i % 2 ? WHITE : G3} o={0.75} /></g>;
    })}
  </g>
);

/** The whip: a fast comb of long grey and white strands across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.85} strokeLinecap="round">
      {Array.from({ length: 30 }, (_, i) => {
        const x = ((hash(i + 3) * 1800 - u * 1500) % 1800 + 1800) % 1800 - 360, y = hash(i + 60) * 1920, len = 220 + hash(i + 90) * 380;
        return <path key={i} d={`M ${x} ${y} Q ${x + len / 2} ${y - 26 + (i % 3) * 18} ${x + len} ${y}`} stroke={i % 3 ? WHITE : G2} strokeWidth={5 + (i % 4) * 3} fill="none" />;
      })}
    </g>
  );
};

/** The lens reticle around the circle that opens into the follicle: a white rim, a dark band, four ticks like a microscope's. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 22} fill="none" stroke={WHITE} strokeWidth={26} />
    <circle cx={x} cy={y} r={r + 4} fill="none" stroke={G2} strokeWidth={8} />
    {[0, 1, 2, 3].map((i) => { const a = (i * Math.PI) / 2, c1 = Math.cos(a), s1 = Math.sin(a); return <line key={i} x1={x + c1 * (r - 34)} y1={y + s1 * (r - 34)} x2={x + c1 * (r - 2)} y2={y + s1 * (r - 2)} stroke={YELLOW} strokeWidth={9} strokeLinecap="round" />; })}
  </g>
);
