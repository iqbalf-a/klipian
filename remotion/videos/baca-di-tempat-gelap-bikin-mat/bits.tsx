/* The shared pieces of "Baca di tempat gelap bikin mata minus?": timing helpers, a tag, a word chip, the verdict stamp (B9), the hook text, the
   printed-letter backdrop of the hook (B95), the whip, the iris ring round the lens. Flat, two tones per part, no outlines, tokens only; drawn new for
   this video (B89). One text at a time besides the caption: a tag or a chip only shows when no top text is up. */
import React from "react";
import { BLACK, FONT_BOLD, G2, ISO, SAFE, WHITE, YELLOW, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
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

/** A label with a leader line to a point of the picture (world units), big enough for a phone (B45). `dark`: white box for a dark place. */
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

/** A key phrase on screen: a black chip, the first word yellow and the rest white; it slides in sideways at `a`. */
export const Chip: React.FC<{ x: number; y: number; key1: string; rest?: string; a: number; out: number; now: number; fs?: number }> = ({ x, y, key1, rest, a, out, now, fs = 70 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const label = rest ? `${key1} ${rest}` : key1;
  const w = textWidthEstimate(label, fs) + 70, h = fs * 1.36, p = pop(now, a - 0.05);
  return (
    <g opacity={o} transform={`translate(${x + (1 - p) * 120} ${y}) translate(${-w / 2} ${-h / 2})`}>
      <rect width={w} height={h} rx={18} fill={BLACK} />
      <text x={35} y={h * 0.72} fontSize={fs} fill={YELLOW} style={bold(800)}>{key1}{rest && <tspan fill={WHITE}>{` ${rest}`}</tspan>}</text>
    </g>
  );
};

/** The verdict stamp of a myth check (B9): MITOS, white on black, dropped in at `a` with a bounce and a tilt to the right. */
export const Stamp: React.FC<{ x: number; y: number; a: number; out: number; now: number }> = ({ x, y, a, out, now }) => {
  const o = win(now, a - 0.02, out, 0.15);
  if (o <= 0) return null;
  const p = pop(now, a - 0.02), fs = 100, w = textWidthEstimate("MITOS", fs) + 90, h = fs * 1.4;
  return (
    <g opacity={o} transform={`translate(${x} ${y - (1 - p) * 160}) rotate(${6 + (1 - p) * 10}) translate(${-w / 2} ${-h / 2})`}>
      <rect x={-12} y={-12} width={w + 24} height={h + 24} rx={30} fill={YELLOW} />
      <rect width={w} height={h} rx={20} fill={BLACK} />
      <text x={45} y={h * 0.72} fontSize={fs} fill={WHITE} letterSpacing={6} style={bold(800)}>MITOS</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Baca gelap," white, then "mata" white and "minus?" yellow, a black box per line in the top third; it fades with the hook
 *  frame and comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.55) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Baca gelap,", ""], ["mata ", "minus?"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("Baca gelap,", 150)));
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

const GLYPHS = "abcdefghijklmnoprstuwyABDEKMRS";
/** The hook backdrop (B95): the hero's own material, a printed page: rows of faint letters on the dark blue of a room at night, a few drifting slowly,
 *  low contrast, so the face, the book and the black boxes read at 200 px. */
export const HurufBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.water[2]} />
    <rect width={1080} height={1920} fill={BLACK} opacity={0.35} />
    {Array.from({ length: 30 }, (_, row) => (
      <text key={row} x={-40 + (row % 3) * 22} y={60 + row * 66} fontSize={44} fill={WHITE} opacity={0.1 + 0.08 * hash(row)} letterSpacing={10} style={bold(700)}>
        {Array.from({ length: 26 }, (_, i) => GLYPHS[Math.floor(hash(row * 31 + i) * GLYPHS.length)] + (hash(row * 7 + i) < 0.2 ? " " : "")).join("")}
      </text>
    ))}
    {Array.from({ length: 8 }, (_, i) => {
      const q = (amb * 2 + hash(i + 17)) % 1;
      return <text key={`f${i}`} x={hash(i + 41) * 1000} y={1980 - q * 2100} fontSize={70 + hash(i) * 50} fill={i % 3 ? WHITE : YELLOW} opacity={0.22} transform={`rotate(${(hash(i + 5) - 0.5) * 40} ${hash(i + 41) * 1000} ${1980 - q * 2100})`} style={bold(800)}>{GLYPHS[i * 3]}</text>;
    })}
  </g>
);

/** The whip: a fast sweep of letters and page lines across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.85}>
      {Array.from({ length: 22 }, (_, i) => {
        const x = ((hash(i + 3) * 1800 - u * 1600) % 1800 + 1800) % 1800 - 360, y = hash(i + 60) * 1920, len = 260 + hash(i + 90) * 420;
        return <rect key={i} x={x} y={y} width={len} height={10 + (i % 4) * 6} rx={8} fill={i % 3 ? WHITE : G2} />;
      })}
      {Array.from({ length: 8 }, (_, i) => <text key={`g${i}`} x={((hash(i + 9) * 1500 - u * 2200) % 1500 + 1500) % 1500 - 200} y={hash(i + 77) * 1800 + 80} fontSize={90} fill={WHITE} opacity={0.7} style={bold(800)}>{GLYPHS[i * 2 + 3]}</text>)}
    </g>
  );
};

/** The ring round the lens as it opens into the eye: an iris, a blue band with fine radial streaks and a dark rim. */
export const IrisRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 34} fill="none" stroke={ISO.water[1]} strokeWidth={52} />
    {Array.from({ length: 48 }, (_, i) => { const a = (i / 48) * TAU, c1 = Math.cos(a), s1 = Math.sin(a); return <line key={i} x1={x + c1 * (r + 12)} y1={y + s1 * (r + 12)} x2={x + c1 * (r + 54)} y2={y + s1 * (r + 54)} stroke={i % 2 ? ISO.water[0] : ISO.water[2]} strokeWidth={5} />; })}
    <circle cx={x} cy={y} r={r + 62} fill="none" stroke={ISO.water[2]} strokeWidth={14} />
    <circle cx={x} cy={y} r={r + 4} fill="none" stroke={BLACK} strokeWidth={10} />
  </g>
);
