/* The shared pieces of "Bu Tini mengupas tebal": timing helpers, a tag, a picture bubble (pictures only: the caption already says the words), the hook text, the
   potato-skin backdrop of the hook, the whip streaks, the burlap wipe and the lens ring. Flat, two tones per part, no outlines, tokens only. Everything is drawn
   new for this video (B89). One text at a time besides the caption (the latest Intip analysis): a tag only shows after the top text has gone. */
import React from "react";
import { BLACK, FONT_BOLD, FONT_MONO, G1, G3, ISO, SAFE, WHITE, YELLOW, YELLOW_D, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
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

/** A thought cloud with three puffs trailing to (tx, ty); it holds a picture (children, drawn round 0, 0), never words. */
export const Thought: React.FC<{ x: number; y: number; w: number; h: number; tx: number; ty: number; a: number; out: number; now: number; children: React.ReactNode }> = ({ x, y, w, h, tx, ty, a, out, now, children }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const p = pop(now, a - 0.05);
  const bumps = Array.from({ length: 10 }, (_, i) => { const q = (i / 10) * TAU; return { x: Math.cos(q) * w * 0.44, y: Math.sin(q) * h * 0.4, r: Math.min(w, h) * 0.24 }; });
  return (
    <g opacity={o}>
      {[0.25, 0.5, 0.75].map((u, i) => <circle key={i} cx={lerp(tx, x, u)} cy={lerp(ty, y + h * 0.3, u)} r={(8 + i * 7) * p} fill={WHITE} />)}
      <g transform={`translate(${x} ${y}) scale(${0.4 + 0.6 * p})`}>
        {bumps.map((b, i) => <circle key={`s${i}`} cx={b.x + 8} cy={b.y + 10} r={b.r} fill={G3} opacity={0.35} />)}
        <ellipse rx={w * 0.46} ry={h * 0.42} fill={WHITE} />
        {bumps.map((b, i) => <circle key={i} cx={b.x} cy={b.y} r={b.r} fill={WHITE} />)}
        {children}
      </g>
    </g>
  );
};

/** The hook claim (B41, B44): "Kulit" and "dikupas" white, "hijau" and "tebal" yellow, black boxes in the top third; it fades with the hook frame and comes
 *  back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 2.95) / 0.6) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Kulit ", "hijau"], ["dikupas ", "tebal"]];
  const fs = Math.min(150, Math.floor(150 * (SAFE.right - SAFE.left - 80) / textWidthEstimate("dikupas tebal", 150)));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={250 + i * (fs + 44)} width={w} height={fs + 30} rx={22} fill={BLACK} />
            <text x={SAFE.left + 38} y={250 + i * (fs + 44) + fs * 0.95} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95): the hero's own material, the skin of a potato seen very close: a pale sand ground, darker blotches, tiny lenticel dots in rows and
 *  a few shallow eyes (a dimple with a crescent shade). Low contrast, so the potato, the hand and the black boxes read at 200 px. It drifts slowly. */
const BLOTCH = Array.from({ length: 26 }, (_, i) => ({ x: hash(i) * 1180 - 50, y: hash(i + 70) * 2020 - 50, rx: 60 + hash(i + 140) * 120, ry: 40 + hash(i + 210) * 80, q: hash(i + 280) * 180 }));
const DOTS = Array.from({ length: 150 }, (_, i) => ({ x: hash(i + 400) * 1080, y: hash(i + 700) * 1920, r: 3 + hash(i + 1000) * 4 }));
const EYES = Array.from({ length: 7 }, (_, i) => ({ x: 90 + hash(i + 1300) * 900, y: 140 + hash(i + 1400) * 1640, r: 26 + hash(i + 1500) * 18 }));
export const KulitBackdrop: React.FC<{ amb: number }> = ({ amb }) => {
  const dy = 24 * Math.sin(amb * TAU * 2);
  return (
    <g>
      <rect width={1080} height={1920} fill={ISO.sand[0]} />
      <g transform={`translate(0 ${dy})`}>
        {BLOTCH.map((b, i) => <ellipse key={`b${i}`} cx={b.x} cy={b.y} rx={b.rx} ry={b.ry} transform={`rotate(${b.q} ${b.x} ${b.y})`} fill={ISO.sand[1]} opacity={0.32} />)}
        {DOTS.map((d, i) => <ellipse key={`d${i}`} cx={d.x} cy={d.y} rx={d.r * 1.6} ry={d.r} fill={ISO.sand[2]} opacity={0.35} />)}
        {EYES.map((e, i) => (
          <g key={`e${i}`}>
            <ellipse cx={e.x} cy={e.y} rx={e.r} ry={e.r * 0.6} fill={ISO.sand[1]} opacity={0.6} />
            <path d={`M ${e.x - e.r} ${e.y} Q ${e.x} ${e.y - e.r * 0.9} ${e.x + e.r} ${e.y} Q ${e.x} ${e.y - e.r * 0.4} ${e.x - e.r} ${e.y} Z`} fill={ISO.sand[2]} opacity={0.55} />
          </g>
        ))}
      </g>
    </g>
  );
};

/** The whip: diagonal sand-coloured streaks across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.8} transform="rotate(-8 540 960)">
      {Array.from({ length: 20 }, (_, i) => <rect key={i} x={((hash(i + 5) * 1500 + u * 1000) % 1500) - 360} y={-100 + hash(i + 33) * 2120} width={300 + hash(i + 66) * 380} height={8 + (i % 3) * 6} rx={7} fill={i % 3 ? WHITE : ISO.sand[1]} />)}
    </g>
  );
};

/** The wipe: a burlap sack cloth (karung goni) slides across the frame from the left, its weave and a stitched hem; the camera jumps while it covers. */
export const Wipe: React.FC<{ now: number }> = ({ now }) => {
  const w = WIPES.find((x) => Math.abs(now - x) < 0.36);
  if (w === undefined) return null;
  const d = (now - w) / 0.34, left = d < 0 ? -1200 + (d + 1) * 1200 : d * 1250;   // slides in, then on and out to the right
  return (
    <g transform={`translate(${left} 0)`}>
      <rect x={-20} y={0} width={1120} height={1920} fill={ISO.sand[1]} />
      {Array.from({ length: 48 }, (_, i) => <rect key={`h${i}`} x={-20} y={i * 40} width={1120} height={14} fill={ISO.sand[2]} opacity={0.35} />)}
      {Array.from({ length: 28 }, (_, i) => <rect key={`v${i}`} x={i * 40} y={0} width={14} height={1920} fill={ISO.sand[0]} opacity={0.3} />)}
      <rect x={1060} y={0} width={40} height={1920} fill={ISO.sand[2]} />
      {Array.from({ length: 24 }, (_, i) => <rect key={`s${i}`} x={1068} y={i * 80 + 20} width={24} height={44} rx={6} fill={G1} opacity={0.7} />)}
    </g>
  );
};

/** The lens ring around the circle that opens into the potato skin. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 16} fill="none" stroke={G1} strokeWidth={32} />
    <circle cx={x} cy={y} r={r - 4} fill="none" stroke={YELLOW_D} strokeWidth={8} />
  </g>
);
