/* The textured iso look (ian 2026-12-15, the escalator video: "warnanya pastel pucat ... lebih bertekstur", two isometric references learnt from,
   not copied): the iso tokens repainted vivid (more saturation and contrast, the room's greys warm cream, the walls orange, the base dark navy), every
   face filled with a light-to-dark gradient of its own colour, and a soft blur for contact shadows. All of it is made from the tokens in code
   (B105: no texture is downloaded); a video takes `ISO_VIVID` instead of `ISO`, puts <ShadeDefs colors={...} /> in its svg and fills with shade(). */
import React from "react";
import { G1, ISO } from "./tokens.ts";
import type { Tones } from "./iso.ts";

const rgbOf = (c: string) => (c.match(/\d+/g) ?? ["0", "0", "0"]).slice(0, 3).map((x) => Number(x) / 255);
const fromRgb = (r: number, g: number, b: number) => `rgb(${[r, g, b].map((v) => Math.round(Math.max(0, Math.min(1, v)) * 255)).join(",")})`;
export function hslOf(c: string): [number, number, number] {
  const [r, g, b] = rgbOf(c), mx = Math.max(r, g, b), mn = Math.min(r, g, b), l = (mx + mn) / 2, d = mx - mn;
  if (d < 1e-6) return [0, 0, l];
  const s = d / (1 - Math.abs(2 * l - 1)), h = mx === r ? ((g - b) / d) % 6 : mx === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}
export function fromHsl(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs(((h / 60) % 2) - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return fromRgb(r + m, g + m, b + m);
}
/** a token made lighter (k of the way to white), darker (its lightness times k), or mixed with another token */
export const lighten = (c: string, k = 0.38) => { const [h, s, l] = hslOf(c); return fromHsl(h, s, l + (1 - l) * k); };
export const darken = (c: string, k = 0.45) => { const [h, s, l] = hslOf(c); return fromHsl(h, s, l * k); };
export const mixTone = (a: string, b: string, k = 0.5) => { const p = rgbOf(a), q = rgbOf(b); return fromRgb(p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k, p[2] + (q[2] - p[2]) * k); };
const triple = (c: string, up = 0.25, down = 0.78): Tones => [lighten(c, up), c, darken(c, down)];

// the vivid repaint: saturation x2.1, contrast x1.2 round the middle grey, a little darker; the room's greys (floor, wall, stone, white, plastic)
// become a warm cream (hue 30, saturation 0.3)
const SAT = 2.1, CON = 1.2, DL = -0.06, ROOM: readonly [number, number] = [30, 0.3];
const ROOM_KEYS = new Set(["floor", "wall", "stone", "cloudWhite", "plastic", "cloudGrey"]);
export const vivid = (c: string, room = false): string => {
  const [h, s, l] = hslOf(c), tint = room && s < 0.2;
  return fromHsl(tint ? ROOM[0] : h, tint ? ROOM[1] : Math.min(1, s * SAT), Math.max(0, Math.min(1, 0.5 + (l - 0.5) * CON + DL)));
};
const base = Object.fromEntries(Object.entries(ISO).map(([k, v]) => [k, v.map((c) => vivid(c, ROOM_KEYS.has(k))) as unknown as Tones])) as Record<keyof typeof ISO, Tones>;
/** the iso tones of the textured look: the vivid repaint, orange walls and a dark navy base (stone) under cream floors */
export const ISO_VIVID: Record<keyof typeof ISO, Tones> = {
  ...base,
  wall: triple(mixTone(ISO.sun[1], ISO.organ[1], 0.45)),
  stone: triple(mixTone(G1, ISO.water[2], 0.5), 0.3, 0.75),
};
/** the dark navy of shop glass and accents */
export const NAVY = mixTone(G1, ISO.water[2], 0.45);
/** two skin tones (light, dark), each a Tones triple, mixed from the warm tokens */
export const SKIN_TONES: Tones[] = [
  [mixTone(ISO.brass[0], ISO.brain[0]), mixTone(ISO.brass[1], ISO.brain[1]), mixTone(ISO.brass[2], ISO.brain[2])],
  [mixTone(ISO.brass[1], ISO.brain[2]), mixTone(ISO.brass[2], ISO.brain[2]), mixTone(ISO.brass[2], ISO.dark[2])],
];

/** The face gradients of a set of colours and the soft blur. Put it once in the video's svg; shade(c) is the fill of colour c (c itself if it has none). */
export function makeShade(colors: readonly string[]) {
  const ids = new Map([...new Set(colors)].map((c, i) => [c, i]));
  const shade = (c: string) => { const i = ids.get(c); return i === undefined ? c : `url(#sh${i})`; };
  const ShadeDefs: React.FC = () => (
    <defs>
      {[...ids].map(([c, i]) => <linearGradient key={i} id={`sh${i}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={lighten(c, 0.3)} /><stop offset="0.5" stopColor={c} /><stop offset="1" stopColor={darken(c, 0.8)} /></linearGradient>)}
      <filter id="lembut" x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="5" /></filter>
    </defs>
  );
  return { shade, ShadeDefs };
}
