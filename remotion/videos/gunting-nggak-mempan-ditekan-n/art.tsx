import React from "react";
import { BLACK, FONT_BOLD, FONT_MONO, ISO, ISO_VIVID, NAVY, SKIN_TONES, WHITE, YELLOW, YELLOW_D, mixTone } from "../../src/design/index.ts";

export const W = WHITE, K = BLACK, Y = YELLOW, YD = YELLOW_D;
const [water0, water1, water2] = ISO.water;
/** blade steel, light to dark */
export const S0 = mixTone(mixTone(ISO.metal[0], water0, 0.12), W, 0.3), S1 = mixTone(ISO.metal[1], water1, 0.16), S2 = mixTone(ISO.metal[2], water2, 0.3),
  S3 = mixTone(S2, NAVY, 0.48), S4 = mixTone(S2, NAVY, 0.8);
/** the blue plastic of the handle and its soft lining */
export const B0 = mixTone(ISO_VIVID.water[0], water0, 0.35), B1 = mixTone(ISO_VIVID.water[1], water2, 0.38), B2 = mixTone(ISO_VIVID.water[2], water2, 0.2), B3 = mixTone(B2, NAVY, 0.55), L0 = mixTone(W, water0, 0.3), L1 = mixTone(water0, water1, 0.35);
/** the cutting mat, the tool board and the dark behind the tips */
export const M0 = mixTone(ISO.leaf[2], NAVY, 0.66), M1 = mixTone(M0, K, 0.3), M2 = mixTone(M0, ISO.leaf[0], 0.3), M3 = mixTone(M0, ISO.leaf[0], 0.55);
export const P0 = mixTone(mixTone(ISO.organ[2], NAVY, 0.66), K, 0.1), P1 = mixTone(P0, K, 0.42), P2 = mixTone(P0, W, 0.13);
export const D0 = mixTone(NAVY, K, 0.42), D1 = mixTone(NAVY, K, 0.16), D2 = mixTone(NAVY, water1, 0.2);
/** brushed steel behind the hook: the blade's own steel, much darker */
export const H0 = mixTone(S2, NAVY, 0.72), H1 = mixTone(H0, W, 0.1), H2 = mixTone(H0, K, 0.22);
/** paper, stone, skin, cloth */
export const C0 = mixTone(W, ISO.sand[0], 0.26), C1 = mixTone(C0, ISO.sand[1], 0.3), C2 = mixTone(C0, ISO.sand[2], 0.6), CR = mixTone(C0, water1, 0.55), CM = mixTone(C0, water2, 0.8);
export const Q0 = ISO_VIVID.sand[0], Q1 = ISO.sand[1], Q2 = ISO.sand[2], QA = mixTone(ISO.stone[1], water2, 0.35), QB = mixTone(ISO.stone[2], NAVY, 0.4);
export const [N0, N1, N2] = SKIN_TONES[0];
export const N3 = mixTone(N2, ISO.organ[2], 0.45), NL = mixTone(N0, W, 0.5);
export const G0 = mixTone(ISO.grass[1], water2, 0.35), GA = mixTone(G0, W, 0.28), GB = mixTone(G0, NAVY, 0.45);
/** the amber handle of the screwdriver */
export const A0 = ISO.brass[0], A1 = ISO_VIVID.brass[1], A2 = ISO.brass[2];

export const tr = (x: number, y: number, z = 1, r = 0) => `translate(${x} ${y}) rotate(${r}) scale(${z})`;
/** the same pseudo-random number for the same index, so a texture stays on its object */
export const rnd = (i: number) => { const v = Math.sin(i * 12.9898 + 4.1) * 43758.5453; return v - Math.floor(v); };
export const many = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{f(i)}</React.Fragment>);
export const box = (x: number, y: number, width: number, height: number, rx: number, fill: string, opacity = 1) => <rect {...{ x, y, width, height, rx, fill, opacity }} />;
export const dot = (cx: number, cy: number, r: number, fill: string, opacity = 1) => <circle {...{ cx, cy, r, fill, opacity }} />;
export const fill = (d: string, c: string, opacity = 1) => <path d={d} fill={c} opacity={opacity} />;
export const line = (d: string, stroke: string, strokeWidth: number, opacity = 1) => <path {...{ d, stroke, strokeWidth, opacity }} fill="none" strokeLinecap="round" strokeLinejoin="round" />;
export const bold = (x: number, y: number, fontSize: number, label: string, c = W, anchor: "start" | "middle" = "middle") =>
  <text {...{ x, y, fontSize }} fill={c} fontFamily={FONT_BOLD} fontWeight={800} textAnchor={anchor}>{label}</text>;
/** the maker's mark every object carries */
export const mark = (x: number, y: number, fontSize: number, c: string, r = 0) =>
  <text transform={`translate(${x} ${y}) rotate(${r})`} fontSize={fontSize} fill={c} fontFamily={FONT_BOLD} fontWeight={800} letterSpacing={fontSize * 0.14} textAnchor="middle">INTIP</text>;
export const mono = (x: number, y: number, fontSize: number, label: string, c: string) =>
  <text {...{ x, y, fontSize }} fill={c} fontFamily={FONT_MONO} textAnchor="middle">{label}</text>;
/** A solid thing in two tones with one lit edge, light from the top left. */
export const solid = (id: string, d: string, base: string, shade: string, lit: string, dx = -7, dy = -9, edge = 5) => <g>
  <clipPath id={id}><path d={d} clipRule="evenodd" /></clipPath>
  <path d={d} fill={shade} fillRule="evenodd" />
  <g clipPath={`url(#${id})`}>
    <path d={d} fill={base} fillRule="evenodd" transform={`translate(${dx} ${dy})`} />
    <path d={d} fill="none" stroke={lit} strokeWidth={edge} transform={`translate(${-dx * 0.55} ${-dy * 0.55})`} opacity={0.85} />
  </g>
</g>;
/** A flat arrow along +x, its tail at 0 and its head at `len`. */
export const arrow = (len: number, wide = 34, c = Y) => fill(`M0 ${-wide / 2} H${len - wide * 1.25} V${-wide * 1.15} L${len} 0 L${len - wide * 1.25} ${wide * 1.15} V${wide / 2} H0 Q${-wide * 0.3} 0 0 ${-wide / 2}Z`, c);
/** a far thing, out of the light */
export const mixDark = (c: string) => mixTone(c, D0, 0.72);
