/* The shared pieces of "Bang Ucok tukang gorengan": timing helpers, a pill, a tag, a speech bubble, a snip star, the hook text, the oil backdrop of the hook, the whip
   streaks, the awning wipe and the lens ring. Flat, two tones per part, no outlines, tokens only. Everything is drawn new for this video (B89). */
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
export const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
export const TAU = Math.PI * 2;
/** What every place gets: the video clock, the ambient loop phase (0..1 over the video, B29) and the camera's x. */
export type PlaceProps = { now: number; amb: number; camX: number };

/** A number or a short fact on a black pill (B45), popping in at a and out at out; world units. `key1` is drawn yellow. */
export const Pill: React.FC<{ x: number; y: number; text: string; a: number; out: number; now: number; fs?: number; key1?: string }> = ({ x, y, text, a, out, now, fs = 56, key1 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + fs * 1.1, h = fs * 1.5, p = pop(now, a - 0.05);
  const i = key1 ? text.indexOf(key1) : -1;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={BLACK} opacity={0.92} />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontSize={fs} fill={WHITE} style={bold()}>
        {i >= 0 ? <>{text.slice(0, i)}<tspan fill={YELLOW}>{key1}</tspan>{text.slice(i + (key1?.length ?? 0))}</> : text}
      </text>
    </g>
  );
};

/** A small mono label with a leader line to a point of the picture. */
export const Tag: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, text, tx, ty, a, out, now, fs = 40 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 48, h = fs * 1.55, p = pop(now, a - 0.05);
  const ax = Math.abs(tx - x) < Math.abs(tx - (x + w)) ? x : x + w;
  return (
    <g opacity={o}>
      <line x1={ax} y1={y + h / 2} x2={tx} y2={ty} stroke={BLACK} strokeWidth={5} strokeLinecap="round" opacity={0.85} />
      <circle cx={tx} cy={ty} r={9 * p} fill={BLACK} />
      <g transform={`translate(${x} ${y + (1 - p) * 14})`}>
        <rect width={w} height={h} rx={h / 2} fill={BLACK} opacity={0.9} />
        <text x={24} y={h * 0.68} fontSize={fs} fill={WHITE} style={mono}>{text}</text>
      </g>
    </g>
  );
};

/** A speech bubble with a tail toward (tx, ty), a rounded cloud of white. */
export const Bubble: React.FC<{ x: number; y: number; lines: string[]; tx: number; ty: number; a: number; out: number; now: number; fs?: number }> = ({ x, y, lines, tx, ty, a, out, now, fs = 46 }) => {
  const o = win(now, a - 0.05, out, 0.18);
  if (o <= 0) return null;
  const w = Math.max(...lines.map((l) => textWidthEstimate(l, fs))) + 76, h = lines.length * fs * 1.2 + 52, p = pop(now, a - 0.05);
  const dx = tx - x, dy = ty - y, base = Math.max(-w / 3, Math.min(w / 3, dx * 0.4));
  const r = 40;
  const box = `M ${-w / 2 + r} ${-h / 2} L ${w / 2 - r} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + r} L ${w / 2} ${h / 2 - r} Q ${w / 2} ${h / 2} ${w / 2 - r} ${h / 2} L ${-w / 2 + r} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - r} L ${-w / 2} ${-h / 2 + r} Q ${-w / 2} ${-h / 2} ${-w / 2 + r} ${-h / 2} Z`;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * p})`}>
      <path d={box} fill={G3} opacity={0.35} transform="translate(9 9)" />
      <path d={`M ${base - 30} ${dy > 0 ? h / 2 - 8 : -h / 2 + 8} L ${dx} ${dy} L ${base + 30} ${dy > 0 ? h / 2 - 8 : -h / 2 + 8} Z`} fill={WHITE} />
      <path d={box} fill={WHITE} />
      {lines.map((l, i) => <text key={i} x={0} y={-h / 2 + 26 + fs * (0.92 + i * 1.2)} textAnchor="middle" fontSize={fs} fill={BLACK} style={bold()}>{l}</text>)}
    </g>
  );
};

/** A small four-point snip star where a chain is cut (0.45 s), in yellow with a dark core. */
export const Snip: React.FC<{ x: number; y: number; a: number; now: number; r?: number }> = ({ x, y, a, now, r = 34 }) => {
  const d = now - a;
  if (d < 0 || d > 0.45) return null;
  const p = pop(now, a), o = 1 - clamp01((d - 0.25) / 0.2);
  const star = `M 0 ${-r} L ${r * 0.22} ${-r * 0.22} L ${r} 0 L ${r * 0.22} ${r * 0.22} L 0 ${r} L ${-r * 0.22} ${r * 0.22} L ${-r} 0 L ${-r * 0.22} ${-r * 0.22} Z`;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${d * 120}) scale(${0.3 + 0.9 * p})`}>
      <path d={star} fill={YELLOW} />
      <circle r={r * 0.2} fill={YELLOW_D} />
    </g>
  );
};

/** The hook claim (B41, B44): "Minyak" and "tiap" white, "dibuang" and "3 goreng" yellow, black boxes in the top third; it fades with the hook frame
 *  and comes back over the last 0.5 s for the loop. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.1) / 0.7) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Minyak ", "dibuang"], ["tiap ", "3 goreng"]];
  const fs = Math.min(140, Math.floor(140 * (SAFE.right - SAFE.left - 70) / textWidthEstimate("Minyak dibuang", 140)));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 70;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={250 + i * (fs + 40)} width={w} height={fs + 26} rx={26} fill={BLACK} />
            <text x={SAFE.left + 35} y={250 + i * (fs + 40) + fs * 0.93} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95): the hero's own material, clear frying oil seen from above, as a flat texture: a pale gold ground, slow sheen bands, rising bubbles
 *  (a light disc with a darker rim crescent) and a few fried crumbs. Low contrast, so the black wajan and the black boxes read at 200 px. */
const BUBBLES = Array.from({ length: 46 }, (_, i) => ({ x: hash(i) * 1080, y: hash(i + 300) * 1920, r: 8 + hash(i + 600) * 22, sp: 1 + (i % 4) }));
const CRUMBS = Array.from({ length: 34 }, (_, i) => ({ x: hash(i + 900) * 1080, y: hash(i + 1200) * 1920, r: 5 + hash(i + 1500) * 9, q: hash(i + 1800) * TAU }));
export const OilBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={ISO.brass[0]} />
    {Array.from({ length: 9 }, (_, i) => {
      const y = i * 230 + 40 * Math.sin(amb * TAU * 3 + i);
      return <path key={`s${i}`} d={`M -40 ${y} C 260 ${y - 60} 560 ${y + 70} 1120 ${y - 20} L 1120 ${y + 34} C 560 ${y + 120} 260 ${y - 10} -40 ${y + 40} Z`} fill={i % 2 ? WHITE : ISO.brass[1]} opacity={i % 2 ? 0.18 : 0.16} />;
    })}
    {CRUMBS.map((c, i) => <ellipse key={`c${i}`} cx={c.x} cy={c.y} rx={c.r * 1.3} ry={c.r} transform={`rotate(${(c.q * 180) / Math.PI} ${c.x} ${c.y})`} fill={ISO.brass[2]} opacity={0.3} />)}
    {BUBBLES.map((b, i) => {
      const y = (((b.y - amb * 1920 * b.sp) % 1920) + 1920) % 1920;
      return (
        <g key={`b${i}`}>
          <circle cx={b.x} cy={y} r={b.r} fill={ISO.brass[1]} opacity={0.35} />
          <circle cx={b.x - b.r * 0.15} cy={y - b.r * 0.15} r={b.r * 0.82} fill={WHITE} opacity={0.3} />
        </g>
      );
    })}
  </g>
);

/** The whip: speed streaks across the frame for 0.35 s while the camera slides to the next place. */
export const Whip: React.FC<{ now: number }> = ({ now }) => {
  const w = WHIPS.find((x) => now >= x && now <= x + 0.35);
  if (w === undefined) return null;
  const u = (now - w) / 0.35, o = Math.sin(u * Math.PI);
  return (
    <g opacity={o * 0.75}>
      {Array.from({ length: 22 }, (_, i) => <rect key={i} x={((hash(i) * 1400 + u * 900) % 1400) - 300} y={hash(i + 40) * 1920} width={260 + hash(i + 80) * 420} height={6 + (i % 3) * 5} rx={6} fill={i % 3 ? WHITE : G3} />)}
    </g>
  );
};

/** The wipe: a striped awning cloth (white and yellow, like a cart's canopy) drops over the frame; the camera jumps while it covers it. */
export const Wipe: React.FC<{ now: number }> = ({ now }) => {
  const w = WIPES.find((x) => Math.abs(now - x) < 0.36);
  if (w === undefined) return null;
  const d = (now - w) / 0.34, top = d < 0 ? -2100 + (d + 1) * 2100 : d * 2100;   // falls in, then slides on down and out
  return (
    <g transform={`translate(0 ${top})`}>
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={i * 120} y={0} width={120} height={1920} fill={i % 2 ? WHITE : YELLOW_D} />)}
      {Array.from({ length: 9 }, (_, i) => <path key={`e${i}`} d={`M ${i * 120} 1920 Q ${i * 120 + 60} 2000 ${i * 120 + 120} 1920 Z`} fill={i % 2 ? WHITE : YELLOW_D} />)}
      <rect x={0} y={0} width={1080} height={26} fill={G1} />
    </g>
  );
};

/** The lens ring around the circle that opens into the oil. */
export const LensRing: React.FC<{ x: number; y: number; r: number; o: number }> = ({ x, y, r, o }) => (
  <g opacity={o}>
    <circle cx={x} cy={y} r={r + 14} fill="none" stroke={G1} strokeWidth={30} />
    <circle cx={x} cy={y} r={r - 2} fill="none" stroke={YELLOW_D} strokeWidth={6} opacity={0.9} />
  </g>
);
