/* The shared pieces of "Bu Rina melarang anak-anaknya menahan bersin": timing helpers, a pill, a tag, a speech bubble, a burst, the hook text, the hook backdrop and the wipe.
   Flat, two tones per part, no outlines, tokens only. Everything is drawn new for this video (B89). */
import React from "react";
import { BLACK, FONT_BOLD, FONT_MONO, G1, G2, G3, RED, SAFE, WHITE, YELLOW, YELLOW_D, clamp01, springAt, textWidthEstimate } from "../../src/design/index.ts";
import { S, WIPES } from "./plan.ts";
import { mix, type Hand } from "./cast.tsx";

export const bold = (w = 800) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
export const mono = { fontFamily: `"${FONT_MONO}", monospace`, fontWeight: 500 } as const;
export const ramp = (t: number, a: number, d = 0.3) => clamp01((t - a) / d);
export const win = (t: number, a: number, b: number, f = 0.3) => ramp(t, a, f) * (1 - ramp(t, b, f));
export const pop = (t: number, a: number) => Math.max(0, springAt(t, a));
export const smooth = (x: number) => { const c = clamp01(x); return c * c * (3 - 2 * c); };
export type PlaceProps = { now: number; amb: number; camX: number };

/** A hand that moves through targets: each [t, hand] is reached at t, travelling from the previous one (a smooth curve, B55). */
export const handAt = (t: number, keys: [number, Hand][]): Hand => {
  if (t <= keys[0][0]) return keys[0][1];
  for (let i = 1; i < keys.length; i++) {
    if (t <= keys[i][0]) { const [a, p] = keys[i - 1], [b, q] = keys[i]; return mix(p, q, smooth((t - a) / Math.max(0.01, b - a))); }
  }
  return keys[keys.length - 1][1];
};

/** A number or a fact on a black pill (B45 b), popping in at a and out at out; world units. */
export const Pill: React.FC<{ x: number; y: number; text: string; a: number; out: number; now: number; fs?: number; red?: boolean; key1?: string }> = ({ x, y, text, a, out, now, fs = 54, red, key1 }) => {
  const o = win(now, a - 0.05, out, 0.2);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + fs * 1.1, h = fs * 1.5, p = pop(now, a - 0.05);
  const parts = key1 ? text.split(key1) : [text];
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.6 + 0.4 * p})`}>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={h / 2} fill={red ? RED : BLACK} opacity={0.92} />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontSize={fs} fill={WHITE} style={bold()}>{key1 ? <>{parts[0]}<tspan fill={YELLOW}>{key1}</tspan>{parts[1]}</> : text}</text>
    </g>
  );
};

/** A small label with a leader line to a point of the picture. */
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

/** A speech bubble with a tail toward (tx, ty); `rough` gives it a jagged hoarse edge. */
export const Bubble: React.FC<{ x: number; y: number; text: string; tx: number; ty: number; a: number; out: number; now: number; fs?: number; rough?: boolean }> = ({ x, y, text, tx, ty, a, out, now, fs = 48, rough }) => {
  const o = win(now, a - 0.05, out, 0.18);
  if (o <= 0) return null;
  const w = textWidthEstimate(text, fs) + 70, h = fs * 1.9, p = pop(now, a - 0.05);
  const edge = rough
    ? Array.from({ length: 28 }, (_, i) => { const q = (i / 28) * Math.PI * 2, rr = i % 2 ? 1 : 1.09; return `${i ? "L" : "M"} ${(Math.cos(q) * w * 0.56 * rr).toFixed(1)} ${(Math.sin(q) * h * 0.62 * rr).toFixed(1)}`; }).join(" ") + " Z"
    : `M ${-w / 2} ${-h / 2 + 30} Q ${-w / 2} ${-h / 2} ${-w / 2 + 30} ${-h / 2} L ${w / 2 - 30} ${-h / 2} Q ${w / 2} ${-h / 2} ${w / 2} ${-h / 2 + 30} L ${w / 2} ${h / 2 - 30} Q ${w / 2} ${h / 2} ${w / 2 - 30} ${h / 2} L ${-w / 2 + 30} ${h / 2} Q ${-w / 2} ${h / 2} ${-w / 2} ${h / 2 - 30} Z`;
  const dx = tx - x, dy = ty - y, base = Math.max(-w / 3, Math.min(w / 3, dx * 0.3));
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${0.5 + 0.5 * p})`}>
      <path d={`M ${base - 26} ${dy > 0 ? h / 2 - 6 : -h / 2 + 6} L ${dx} ${dy} L ${base + 26} ${dy > 0 ? h / 2 - 6 : -h / 2 + 6} Z`} fill={WHITE} />
      <path d={edge} fill={WHITE} />
      <path d={edge} fill={G3} opacity={0.25} transform={`translate(8 8)`} />
      <path d={edge} fill={WHITE} />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontSize={fs} fill={BLACK} style={bold()}>{text}</text>
    </g>
  );
};

/** A burst: a jagged star with a word in it, for the pletak and the sneezes. */
export const Burst: React.FC<{ x: number; y: number; text: string; a: number; now: number; r?: number; dur?: number; fill?: string; ink?: string; fs?: number; rot?: number }> = ({ x, y, text, a, now, r = 170, dur = 0.9, fill = YELLOW, ink = BLACK, fs = 64, rot = -8 }) => {
  const d = now - a;
  if (d < 0 || d > dur) return null;
  const p = pop(now, a), o = 1 - clamp01((d - dur + 0.2) / 0.2);
  const star = Array.from({ length: 22 }, (_, i) => { const q = (i / 22) * Math.PI * 2, rr = i % 2 ? r * 0.72 : r; return `${i ? "L" : "M"} ${(Math.cos(q) * rr * 1.25).toFixed(1)} ${(Math.sin(q) * rr * 0.8).toFixed(1)}`; }).join(" ") + " Z";
  return (
    <g opacity={o} transform={`translate(${x} ${y}) rotate(${rot}) scale(${0.3 + 0.7 * p})`}>
      <path d={star} fill={BLACK} opacity={0.85} transform="translate(10 10)" />
      <path d={star} fill={fill} />
      <text x={0} y={fs * 0.36} textAnchor="middle" fontSize={fs} fill={ink} style={bold(900)}>{text}</text>
    </g>
  );
};

/** The hook claim (B41, B44): "Dilarang" white, "tahan bersin!" yellow, black boxes, top third; it fades out with the hook frame and back in over the last 0.5 s. */
export const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now < 20 ? 1 - clamp01((now - 3.1) / 0.7) : clamp01((now - (S.end - 0.5)) / 0.4);
  if (o <= 0) return null;
  const lines: [string, string][] = [["Dilarang", ""], ["", "tahan bersin!"]];
  const fs = Math.min(132, Math.floor(132 * (SAFE.right - SAFE.left - 70) / (textWidthEstimate("tahan bersin!", 132))));
  return (
    <g opacity={o}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 70;
        return (
          <g key={i}>
            <rect x={SAFE.left} y={230 + i * (fs + 40)} width={w} height={fs + 24} rx={26} fill={BLACK} />
            <text x={SAFE.left + 35} y={230 + i * (fs + 40) + fs * 0.92} fontSize={fs} fill={WHITE} style={bold(800)}>{a}<tspan fill={YELLOW}>{k2}</tspan></text>
          </g>
        );
      })}
    </g>
  );
};

/** The hook backdrop (B95): the hero's own material, Yoga's white school shirt seen in shade, as a texture: a grey cotton ground, a plain weave of light and dark
 *  threads, a few seams and buttonholes, and dust specks (what makes him sneeze). Low contrast, so the bust and the black boxes read at 200 px. */
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const SPECKS = Array.from({ length: 70 }, (_, i) => ({ x: hash(i) * 1080, y: hash(i + 400) * 1920, r: 3 + hash(i + 800) * 6 }));
export const ShirtBackdrop: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect width={1080} height={1920} fill={G3} />
    {Array.from({ length: 64 }, (_, i) => <rect key={`h${i}`} x={0} y={i * 30} width={1080} height={9} fill={i % 2 ? WHITE : G2} opacity={i % 2 ? 0.22 : 0.16} />)}
    {Array.from({ length: 36 }, (_, i) => <rect key={`v${i}`} x={i * 30 + 12} y={0} width={8} height={1920} fill={i % 3 ? WHITE : G2} opacity={0.12} />)}
    {[180, 900].map((x, i) => <g key={i}>{Array.from({ length: 32 }, (_, j) => <rect key={j} x={x} y={j * 60 + 10} width={6} height={34} rx={3} fill={G2} opacity={0.3} />)}</g>)}
    {[[180, 520], [180, 980], [180, 1440]].map(([x, y], i) => <g key={i}><circle cx={x + 50} cy={y} r={26} fill={WHITE} opacity={0.6} /><circle cx={x + 42} cy={y - 8} r={5} fill={G2} opacity={0.4} /><circle cx={x + 58} cy={y + 8} r={5} fill={G2} opacity={0.4} /></g>)}
    {SPECKS.map((s, i) => <circle key={i} cx={(s.x + amb * 2160 * (1 + (i % 3))) % 1080} cy={s.y + 12 * Math.sin(amb * Math.PI * 2 * 20 + i)} r={s.r} fill={i % 4 ? WHITE : YELLOW_D} opacity={i % 4 ? 0.4 : 0.3} />)}
  </g>
);

/** The wipe: a dark paper panel with a yellow edge sweeps right to left; it covers the whole frame at the cut. */
export const Wipe: React.FC<{ now: number }> = ({ now }) => {
  const w = WIPES.find((x) => Math.abs(now - x) < 0.32);
  if (w === undefined) return null;
  const d = (now - w) / 0.3, cx = 540 - d * 1450;
  return (
    <g transform={`translate(${cx} 0)`}>
      <path d="M -820 0 L 900 0 L 760 1920 L -960 1920 Z" fill={G1} />
      <path d="M -820 0 L -790 0 L -930 1920 L -960 1920 Z" fill={YELLOW} />
      <path d="M 870 0 L 900 0 L 760 1920 L 730 1920 Z" fill={YELLOW} />
    </g>
  );
};

/** Dust: grains that drift with a gust (strength 0..1), wrapping across a place. */
export const Dust: React.FC<{ amb: number; gust: number; n?: number; y0?: number; y1?: number; fill: string; fill2: string }> = ({ amb, gust, n = 40, y0 = 700, y1 = 1500, fill, fill2 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const sp = 1 + (i % 5) * 0.4, x = 1100 - (((hash(i) * 1100 + amb * 143 * 40 * sp * (0.15 + 1.2 * gust)) % 1200)), y = y0 + hash(i + 50) * (y1 - y0) + 18 * Math.sin(amb * Math.PI * 2 * 30 + i);
      return <ellipse key={i} cx={x} cy={y} rx={(4 + (i % 4) * 3) * (1 + gust)} ry={3 + (i % 3) * 2} fill={i % 2 ? fill : fill2} opacity={0.25 + 0.5 * gust} />;
    })}
  </g>
);

