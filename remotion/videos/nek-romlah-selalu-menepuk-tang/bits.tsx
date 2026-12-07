/* The shared pieces of "Nek Romlah menepuk tangan": timing helpers, a tag, the slap mark, the hook text, the batik backdrop of the hook, the dust whip, the
   wet-cloth wipe and the lens ring. Flat, two tones per part, no outlines, tokens only; everything drawn new for this video (B89). One text at a time
   besides the caption (the latest Intip analysis): a tag or a slap word only shows when no top text is up. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, FONT_BOLD, FONT_MONO, G1, ISO, SAFE, STEAM, THEMES, WHITE, YELLOW, YELLOW_D, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WHIPS, WIPES } from "./plan.ts";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const mono = { fontFamily: `"${FONT_MONO}", monospace`, fontWeight: 500 } as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export const lerp = (a: number, b: number, u: number) => a + (b - a) * u;
export const hash = (i: number) => { const x = Math.sin(i * 91.7 + 47.3) * 24634.6345; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video clock, the ambient loop phase (0..1 over the video, B29) and the camera's x. */
export type PlaceProps = { now: number; amb: number; camX: number };
const PEACH = THEMES.peach;

/** A label with a leader line to a point of the picture (world units), big enough for a phone (B45). */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number; light?: boolean }> = ({ x, y, text, tx, ty, a, out, now, fs = 50, light }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 56, h = fs * 1.5, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x + 10 : x + w - 10;
  const ink = light ? WHITE : BLACK;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={ink} strokeWidth={6} strokeLinecap="round" />
      <circle cx={tx} cy={ty} r={11 * p} fill={ink} />
      <g transform={`translate(${x} ${y + (1 - p) * 16})`}>
        <rect width={w} height={h} rx={14} fill={light ? WHITE : BLACK} />
        <text x={28} y={h * 0.67} fontSize={fs} fill={light ? BLACK : WHITE} style={bold(700)}>{text}</text>
      </g>
    </g>
  );
};

/** The slap: short white impact strokes round the point it lands on, 0.75 s from `at` (no word: the caption already says "plak!" then). */
export const Slap: React.FC<{ x: number; y: number; at: number; now: number; s?: number }> = ({ x, y, at, now, s = 1 }) => {
  const d = now - at;
  if (d < 0 || d > 0.75) return null;
  const u = clamp01(d / 0.25), o = 1 - clamp01((d - 0.45) / 0.3);
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${s})`}>
      {Array.from({ length: 9 }, (_, i) => {
        const q = (i / 9) * TAU + 0.3, r0 = 40 + 30 * u, r1 = 70 + 70 * u;
        return <line key={i} x1={Math.cos(q) * r0} y1={Math.sin(q) * r0} x2={Math.cos(q) * r1} y2={Math.sin(q) * r1} stroke={WHITE} strokeWidth={14 - 6 * u} strokeLinecap="round" />;
      })}
    </g>
  );
};

/** The hook claim (B41, B44): "Kucek" and "langsung" white, "mata" and "ditepuk" yellow, black boxes in the top third; it fades with the hook frame and
 *  comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 2.95) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Kucek ", "mata"], ["langsung ", "ditepuk"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("langsung ditepuk", 150)));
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

/** The hook backdrop (B95): the hero's own material, the kawung batik of Nek Romlah's kebaya, drawn pale: four petals round a dot in a lattice, a fine
 *  line grid between them, peach on peach at low contrast, so the face, the hands and the black boxes read at 200 px. It drifts slowly. */
export const KawungBackdrop: React.FC<{ amb: number }> = ({ amb }) => {
  const dx = 18 * Math.sin(amb * TAU * 2), G = 150;
  return (
    <g>
      <rect width={1080} height={1920} fill={PEACH.wall} />
      <g transform={`translate(${dx - 40} -30)`}>
        {Array.from({ length: 9 }, (_, i) => Array.from({ length: 15 }, (_, j) => {
          const x = i * G, y = j * G;
          return (
            <g key={`${i}-${j}`} transform={`translate(${x} ${y})`}>
              {[0, 90, 180, 270].map((r) => (
                <g key={r} transform={`rotate(${r + 45})`}>
                  <ellipse cx={0} cy={-40} rx={26} ry={36} fill={PEACH.ring} opacity={0.75} />
                  <ellipse cx={0} cy={-40} rx={10} ry={16} fill={PEACH.floorEdge} opacity={0.4} />
                </g>
              ))}
              <circle r={9} fill={PEACH.floorEdge} opacity={0.55} />
              <circle cx={G / 2} cy={G / 2} r={6} fill={PEACH.floorEdge} opacity={0.35} />
            </g>
          );
        }))}
      </g>
    </g>
  );
};

/** The kawung motif on a cloth part (Nek Romlah's kebaya and kain): a small four-petal mark repeated over a clip, in the cloth's own darker tone. */
export const KawungFill: React.FC<{ id: string; d: string; base: string; mark: string; size?: number; x0: number; y0: number; w: number; h: number }> = ({ id, d, base, mark, size = 34, x0, y0, w, h }) => (
  <g>
    <path d={d} fill={base} />
    <clipPath id={id}><path d={d} /></clipPath>
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: Math.ceil(w / size) + 1 }, (_, i) => Array.from({ length: Math.ceil(h / size) + 1 }, (_, j) => (
        <g key={`${i}-${j}`} transform={`translate(${x0 + i * size + (j % 2) * size * 0.5} ${y0 + j * size})`}>
          {[0, 90, 180, 270].map((r) => <ellipse key={r} transform={`rotate(${r + 45})`} cx={0} cy={-size * 0.22} rx={size * 0.13} ry={size * 0.19} fill={mark} opacity={0.8} />)}
        </g>
      )))}
    </g>
  </g>
);

/** The whip: diagonal dust streaks across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.8} transform="rotate(-6 540 960)">
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={((hash(i + 5) * 1500 + u * 1000) % 1500) - 360} y={-100 + hash(i + 33) * 2120} width={280 + hash(i + 66) * 380} height={8 + (i % 3) * 6} rx={7} fill={i % 3 ? WHITE : ISO.sand[0]} />)}
    </g>
  );
};

/** The wipe: the wet cotton cloth (kain basah) slides across the frame from the right, its woven check and a wet dark edge dripping; the camera jumps
 *  from the lens to the side yard while it covers. */
export const Wipe: React.FC<{ now: number }> = ({ now }) => {
  const w = WIPES.find((x) => Math.abs(now - x) < 0.36);
  if (w === undefined) return null;
  const d = (now - w) / 0.34, left = d < 0 ? 1200 - (d + 1) * 1200 : -d * 1250;     // slides in from the right, then on and out to the left
  return (
    <g transform={`translate(${left} 0)`}>
      <rect x={-20} y={0} width={1120} height={1920} fill={WHITE} />
      {Array.from({ length: 24 }, (_, i) => <rect key={`h${i}`} x={-20} y={i * 80 + 20} width={1120} height={22} fill={STEAM} opacity={0.55} />)}
      {Array.from({ length: 14 }, (_, i) => <rect key={`v${i}`} x={i * 80 + 20} y={0} width={22} height={1920} fill={STEAM} opacity={0.45} />)}
      <rect x={-20} y={0} width={46} height={1920} fill={ISO.water[0]} opacity={0.6} />
      {Array.from({ length: 10 }, (_, i) => <ellipse key={`d${i}`} cx={-6} cy={((hash(i + 9) * 1920 + d * 400) % 1920)} rx={9} ry={14} fill={ISO.water[1]} opacity={0.7} />)}
    </g>
  );
};

/** The lens ring around the circle that opens into the lining of the eyelid. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 16} fill="none" stroke={G1} strokeWidth={32} />
    <circle cx={x} cy={y} r={r - 4} fill="none" stroke={YELLOW_D} strokeWidth={8} />
  </g>
);

/** Three floating "z" marks over a sleeper's head (a sleeping person, not a text of the story: drawn as strokes). */
export const Zzz: React.FC<{ x: number; y: number; now: number; o?: number }> = ({ x, y, now, o = 1 }) => (
  <g opacity={o}>
    {[0, 1, 2].map((i) => {
      const q = ((now * 0.55 + i / 3) % 1), s = 18 + 16 * q;
      return (
        <path key={i} transform={`translate(${x + 30 * q + i * 6} ${y - 150 * q})`} d={`M ${-s / 2} ${-s / 2} L ${s / 2} ${-s / 2} L ${-s / 2} ${s / 2} L ${s / 2} ${s / 2}`}
          fill="none" stroke={COFFEE} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" opacity={Math.sin(q * Math.PI)} />
      );
    })}
  </g>
);

/** A small cloud of dust (the field's ground): puffs that grow and fade over `dur` from `at`. */
export const DustPuff: React.FC<{ x: number; y: number; at: number; now: number; dur?: number; s?: number }> = ({ x, y, at, now, dur = 1.2, s = 1 }) => {
  const d = (now - at) / dur;
  if (d < 0 || d > 1) return null;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={1 - d}>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={(i - 2) * 26 * (1 + d)} cy={-20 * d - (i % 2) * 14} r={(18 + i * 3) * (0.6 + d)} fill={i % 2 ? ISO.sand[0] : COFFEE_LIGHT} opacity={0.75} />)}
    </g>
  );
};
