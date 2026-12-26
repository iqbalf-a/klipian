// The zip and the pencil of this video: one geometry for the closed row, the curve inside the slider and the open V.
import React from "react";
import { BLACK, FONT_BOLD, ISO, WHITE, YELLOW } from "../../src/design/index.ts";
import { BLUSH, G1, G2, G3, G4, THEMES } from "../../src/tokens.ts";

export const [brassL, brass, brassD] = ISO.brass, [steelL, steel, steelD] = ISO.metal, [feltL, felt, feltD] = ISO.brain, [leafL, leaf, leafD] = ISO.leaf, [woodL, wood, woodD] = ISO.sand, denim = ISO.water[2], denimL = ISO.water[1];
export const TAU = Math.PI * 2, deg = 180 / Math.PI;
export type Pt = [number, number];
export const reps = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{f(i)}</React.Fragment>);
export const box = (x: number, y: number, width: number, height: number, rx: number, fill: string, opacity = 1) => <rect {...{ x, y, width, height, rx, fill, opacity }} />;
export const dot = (x: number, y: number, r: number, fill: string, opacity = 1) => <circle cx={x} cy={y} {...{ r, fill, opacity }} />;
export const line = (d: string, stroke: string, strokeWidth: number, opacity = 1, dash?: string, off = 0) => <path d={d} fill="none" {...{ stroke, strokeWidth, opacity }} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} strokeDashoffset={off} />;
export const words = (x: number, y: number, fontSize: number, s: string, fill: string = WHITE) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} {...{ fontSize, fill }}>{s}</text>;
export const cam = (x: number, y: number, z: number, cx = 540, cy = 960) => `translate(${cx} ${cy}) scale(${z}) translate(${-x} ${-y})`;
export const mod = (a: number, n: number) => ((a % n) + n) % n;
export const pill = (x: number, y: number, s: string, o: number, key = false, w = s.length * 27 + 60) => o > 0 && <g opacity={o} transform={`translate(${x} ${y + 14 * (1 - o)})`}>{box(-w / 2, -40, w, 80, 40, key ? YELLOW : BLACK)}{words(0, 17, 48, s, key ? BLACK : WHITE)}</g>;

// ------------------------------------------------------------------ the path of one row: s = length above the point where the rows meet
const STEP = 4, A = .663;
const table = (far: number) => {
  const out: [number, number, number][] = []; let x = 0, y = 0;
  for (let s = 0; s <= 4000; s += STEP) {
    const k = (a: number, b: number) => { const u = Math.max(0, Math.min(1, (s - a) / (b - a))); return u * u * (3 - 2 * u); };
    const th = A * k(0, 130) - (A - far) * k(215, 520);
    out.push([x, y, th]); x += Math.sin(th) * STEP; y -= Math.cos(th) * STEP;
  }
  return out;
};
const NEAR = table(.2), WIDE = table(.85);
/** Side (-1 left, 1 right), length s, outward offset u -> the point and the angle, with the slider's meeting point at (0, 0). */
export function at(side: number, s: number, u = 0, wide = false): { x: number; y: number; th: number } {
  if (s <= 0) return { x: side * u, y: -s, th: 0 };
  const T = wide ? WIDE : NEAR, f = Math.min(T.length - 2, s / STEP), i = Math.floor(f), k = f - i, [x0, y0, a] = T[i], [x1, y1, b] = T[i + 1], th = a + (b - a) * k;
  return { x: side * (x0 + (x1 - x0) * k + u * Math.cos(th)), y: y0 + (y1 - y0) * k + u * Math.sin(th), th };
}
const run = (side: number, u: number, lo: number, hi: number, wide: boolean, ys: number) => { const p: string[] = []; for (let s = lo; s <= hi; s += s < -20 || s > 560 ? 60 : 20) { const q = at(side, s, u, wide); p.push(`${q.x.toFixed(1)} ${(q.y + ys).toFixed(1)}`); } return p; };

export type Look = { l: string; m: string; d: string };
export const BRASS: Look = { l: brassL, m: brass, d: brassD }, PLASTIC: Look = { l: WHITE, m: G4, d: G3 };
export const PITCH = 44;
/** One tooth, seen from the front: the head at x -15, the legs that clamp the tape at x 74. The nib goes into the recess of the next tooth. */
function Tooth({ c, smear, i, plastic }: { c: Look; smear: number; i: number; plastic?: boolean }) {
  if (plastic) return <>{box(-15, -10, 92, 20, 9, c.d)}{box(-15, -10, 88, 15, 7, c.m)}{box(-9, -7, 58, 5, 2, c.l)}{dot(58, 0, 6, c.d)}</>;
  return <>
    <path d="M-12 -10 Q-10 -18 -2 -18 Q7 -18 9 -10Z" fill={c.d} />
    {box(-15, -10.5, 86, 21, 5, c.d)}{box(-15, -10.5, 84, 17, 5, c.m)}{box(-11, -9, 56, 4, 2, c.l)}
    <path d="M-12 10.5 Q-10 4 -2 4 Q7 4 9 10.5Z" fill={BLACK} opacity={.55} />
    {box(44, -12, 32, 24, 6, c.d)}{box(44, -12, 30, 19, 6, c.m)}{box(48, -9, 20, 4, 2, c.l)}{box(43, -9, 3, 18, 1, c.d)}
    {smear > 0 && <g opacity={smear}>{box(-15, -10.5, 86, 19, 5, G1, .72)}{box(44, -12, 30, 20, 6, G1, .6)}{line(`M${-8 + i % 3 * 5} -5 l30 3 M${12 + i % 4 * 4} 4 l34 -5 M50 -4 l16 5`, G3, 3, .8)}</g>}
  </>;
}
type ZipP = {
  /** The slider's place along the row, and the part of the row to draw (lo above it is negative y). */
  ys: number; lo: number; hi: number; cloth: "denim" | "tape" | "canvas"; look?: Look; plastic?: boolean; wide?: boolean;
  smear?: (y: number, side: number) => number; bent?: (i: number, side: number) => { r: number; x: number; o: number } | null;
};
/** The two tapes with their teeth, and the cloth they are sewn to. World y: the closed row never moves, the open rows follow the slider. */
export function Rows({ ys, lo, hi, cloth, look = BRASS, plastic, wide = false, smear = () => 0, bent = () => null }: ZipP) {
  const top = ys - lo, bot = ys - hi, tape = cloth === "canvas" ? G4 : G1, weave = cloth === "canvas" ? WHITE : G2;
  const side = (d: number) => {
    const poly = (u: number) => { const p = run(d, u, bot, top, wide, ys); return `M${p.join(" L")} L${d * 2600} ${p.at(-1)!.split(" ")[1]} L${d * 2600} ${p[0].split(" ")[1]}Z`; };
    const strip = (a: number, b: number) => `M${run(d, a, bot, top, wide, ys).join(" L")} L${run(d, b, bot, top, wide, ys).reverse().join(" L")}Z`, path = (u: number) => `M${run(d, u, bot, top, wide, ys).join(" L")}`;
    const first = Math.ceil(lo / PITCH), n = Math.floor((hi - lo) / PITCH);
    return <g key={d}>
      <path d={strip(52, cloth === "tape" ? 168 : 230)} fill={tape} />
      {[78, 98, 118, 138, 156].map((u) => <React.Fragment key={u}>{line(path(u), weave, 3, .4, "10 9", u)}</React.Fragment>)}
      {cloth === "tape" && line(path(166), weave, 6, .7)}
      {cloth !== "tape" && <><path d={poly(186)} fill={cloth === "denim" ? denim : woodL} />{cloth === "denim" && <path d={poly(186)} fill={BLACK} opacity={.34} />}<path d={poly(186)} fill={`url(#${cloth}-weave)`} />
        {line(path(188), cloth === "denim" ? denimL : WHITE, 7, .7)}{line(path(222), BLACK, 9, .16)}{line(path(218), cloth === "denim" ? woodL : wood, 7, 1, "26 13")}{line(path(262), cloth === "denim" ? woodL : wood, 7, 1, "26 13", 14)}</>}
      {line(path(58), tape === G4 ? G3 : G2, 15)}{line(path(56), tape === G4 ? WHITE : G3, 5, .55, "7 8")}
      {reps(Math.max(0, n), (j) => {
        const i = first + j, y = i * PITCH + (d > 0 ? PITCH / 2 : 0), s = ys - y, p = at(d, s, 0, wide), b = bent(i, d);
        return (!b || b.o > 0) && <g transform={`translate(${p.x} ${ys + p.y}) rotate(${d * p.th * deg}) scale(${d} 1) ${b ? `translate(${b.x} 0) rotate(${b.r} 60 0)` : ""}`} opacity={b?.o ?? 1}><Tooth c={look} smear={smear(y, d)} i={Math.abs(i)} plastic={plastic} /></g>;
      })}
    </g>;
  };
  return <>{[-1, 1].map(side)}</>;
}

// ------------------------------------------------------------------ the slider
export const BODY = "M-108 152 L-108 -14 Q-112 -44 -148 -78 Q-176 -112 -158 -146 Q-146 -176 -104 -180 Q0 -190 104 -180 Q146 -176 158 -146 Q176 -112 148 -78 Q112 -44 108 -14 L108 152 Q106 166 90 166 H-90 Q-106 166 -108 152Z";
const WALL_L = "M-108 152 L-108 -14 Q-112 -44 -148 -78 Q-176 -112 -158 -146 Q-150 -166 -134 -174 Q-140 -140 -132 -112 Q-122 -86 -98 -58 Q-84 -40 -84 -10 V166 H-90 Q-106 166 -108 152Z";
export const WEDGE = "M-52 -184 Q0 -190 52 -184 Q46 -138 26 -100 Q8 -70 0 -58 Q-8 -70 -26 -100 Q-46 -138 -52 -184Z";
const flip = (d: React.ReactNode) => <>{d}<g transform="scale(-1 1)">{d}</g></>;
export function Tab({ rot, stretch = 1 }: { rot: number; stretch?: number }) {
  return <g transform={`translate(0 34) rotate(${rot}) scale(1 ${stretch})`}>
    <path fillRule="evenodd" d="M-46 -26 Q-46 -44 -28 -44 H28 Q46 -44 46 -26 V60 L58 92 V330 Q58 362 26 362 H-26 Q-58 362 -58 330 V92 L-46 60Z M-26 -24 V44 Q-26 56 -14 56 H14 Q26 56 26 44 V-24Z M0 300 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0Z" fill={steelD} />
    <path fillRule="evenodd" d="M-46 -28 Q-46 -44 -30 -44 H26 Q38 -44 38 -30 V60 L50 92 V326 Q50 354 24 354 H-28 Q-58 354 -58 330 V92 L-46 60Z M-26 -24 V44 Q-26 56 -14 56 H14 Q26 56 26 44 V-24Z M0 300 m-20 0 a20 20 0 1 0 40 0 a20 20 0 1 0 -40 0Z" fill={steel} />
    {box(-50, 96, 10, 236, 5, WHITE, .85)}{box(-40, -36, 9, 92, 4, WHITE, .8)}
    {reps(5, (i) => <>{box(-32, 112 + i * 18, 72, 8, 4, steelD)}{box(-32, 118 + i * 18, 72, 3, 1, WHITE, .8)}</>)}
    {words(5, 262, 62, "5", steelD)}{words(3, 260, 62, "5", steelL)}
  </g>;
}
export function Slider({ rot = 0, stretch = 1, x = 0 }: { rot?: number; stretch?: number; x?: number }) {
  return <g transform={`translate(${x} 0)`}>
    <g transform="translate(7 9)"><path d={BODY} fill={BLACK} opacity={.35} /></g>
    <path d={BODY} fill={steelD} /><g transform="translate(-4 -5) scale(.965 .97)"><path d={BODY} fill={steel} /></g>
    <g transform="translate(-6 -6) scale(.82 .84)"><path d={BODY} fill={steelL} /></g><g transform="translate(-1 -1) scale(.79 .81)"><path d={BODY} fill={steel} /></g>
    {line("M-142 -146 Q-130 -166 -100 -170", WHITE, 9, .95)}{line("M-96 0 V130", WHITE, 7, .85)}{line("M96 10 V146", G2, 5, .5)}
    {line("M-70 118 l40 -8 M-60 134 l22 -4 M52 -118 l26 12 M64 -92 l14 7", steelD, 4, .8)}
    {box(-33, -126, 72, 212, 20, BLACK, .28)}{box(-36, -132, 72, 210, 22, steelD)}{box(-36, -132, 62, 204, 22, steel)}{box(-28, -122, 12, 184, 6, WHITE, .95)}
    <Tab rot={rot} stretch={stretch} />
    {box(-30, 6, 60, 36, 12, steelD)}{box(-30, 6, 52, 30, 12, steelL)}
  </g>;
}
/** The slider with its front plate off: the back plate under the teeth, then the two cut walls and the wedge over them. */
export const Back = () => <><path d={BODY} fill={G2} /><g transform="translate(5 7) scale(.93)"><path d={BODY} fill={ISO.dark[1]} /></g>{reps(9, (i) => line(`M${-70 + i % 3 * 50} ${-130 + i * 32} l34 -5`, G2, 4, .9))}</>;
export const Walls = ({ id }: { id: string }) => <>
  <clipPath id={id}><path d={WALL_L} /><path d={WALL_L} transform="scale(-1 1)" /><path d={WEDGE} /></clipPath>
  {flip(<path d={WALL_L} fill={steel} />)}<path d={WEDGE} fill={steel} />
  <g clipPath={`url(#${id})`}>{reps(34, (i) => line(`M${-260 + i * 17} 190 l150 -400`, steelD, 3.5, .8))}</g>
  {line("M-134 -172 Q-140 -140 -132 -112 Q-122 -86 -98 -58 Q-84 -40 -84 -10 V164", WHITE, 5)}{line("M134 -172 Q140 -140 132 -112 Q122 -86 98 -58 Q84 -40 84 -10 V164", G1, 5, .7)}
  {line("M-52 -184 Q-46 -138 -26 -100 Q-8 -70 0 -58", WHITE, 5)}{line("M52 -184 Q46 -138 26 -100 Q8 -70 0 -58", G1, 5, .7)}
</>;

// ------------------------------------------------------------------ the pencil: point at (0, 0), standing up
export function Pencil({ x, y, rot = 0, s = 1, cut = 0 }: { x: number; y: number; rot?: number; s?: number; cut?: number }) {
  const end = -1010;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {box(-58, end, 116, 840, 0, leaf)}{box(-58, end, 32, 840, 0, leafL)}{box(28, end, 30, 840, 0, leafD)}{box(-22, end, 7, 840, 3, WHITE, .5)}
    <path d="M-58 -172 Q-42 -140 -26 -170 Q-2 -132 28 -170 Q44 -142 58 -172 L15 -46 H-15Z" fill={woodL} /><path d="M28 -170 Q44 -142 58 -172 L15 -46 H4Z" fill={wood} />
    {line("M-38 -146 L-14 -62 M-12 -144 L-4 -58 M16 -146 L7 -70 M40 -146 L14 -62", woodD, 3, .7)}
    <path d="M-16 -50 Q0 -42 16 -50 L4 -3 Q0 2 -5 -4Z" fill={G1} /><path d="M-13 -47 L-4 -6 L-1 -8 L-5 -45Z" fill={G3} /><path d="M5 -3 L12 -28 L2 -10Z" fill={G2} />
    <g transform={`translate(10 ${end + 210}) rotate(90)`}>{words(0, 0, 46, "2B", brassL)}{line("M52 -14 H190 M-52 -14 H-120", brassL, 5)}</g>
    {box(-62, end - 104, 124, 112, 6, steel)}{box(-62, end - 104, 26, 112, 6, steelL)}{box(36, end - 104, 26, 112, 6, steelD)}{reps(4, (i) => <>{box(-64, end - 92 + i * 26, 128, 8, 4, steelD)}{box(-64, end - 86 + i * 26, 128, 4, 2, WHITE, .7)}</>)}
    <path d={`M-52 ${end - 100} V${end - 168} Q-52 ${end - 204} -16 ${end - 204} H18 Q52 ${end - 204} 52 ${end - 168} V${end - 100}Z`} fill={BLUSH} /><path d={`M-52 ${end - 100} V${end - 168} Q-52 ${end - 204} -16 ${end - 204} H-22 Q-34 ${end - 196} -34 ${end - 160} V${end - 100}Z`} fill={feltL} />{line(`M8 ${end - 190} l24 8 M-10 ${end - 180} l16 6`, G2, 5, .5)}
    {cut > 0 && <g opacity={cut}><path d="M-58 -760 L-34 -790 L-8 -768 L20 -796 L58 -770 V-172 Q44 -142 28 -170 Q-2 -132 -26 -170 Q-42 -140 -58 -172Z" fill={woodL} /><path d="M30 -786 L58 -770 V-172 Q44 -142 30 -168Z" fill={wood} />
      {reps(6, (i) => line(`M${[-50, -40, -29, 28, 38, 50][i]} -742 q${i % 2 ? 5 : -5} 150 0 290 t0 270`, woodD, 3, .6))}
      {box(-19, -790, 38, 746, 8, G1)}{box(-15, -780, 9, 730, 4, G3)}{box(8, -780, 8, 730, 4, G2)}{reps(9, (i) => box(-5 + i % 2 * 6, -750 + i * 78, 7, 24, 3, G2))}</g>}
  </g>;
}
/** Defs shared by every scene: the twill of the denim and the plain weave of the canvas. */
export const Weaves = () => <defs>
  <pattern id="denim-weave" width={22} height={22} patternUnits="userSpaceOnUse"><path d="M-4 18 L18 -4 M4 26 L26 4" stroke={denimL} strokeWidth={4} opacity={.38} /><path d="M-4 24 L24 -4" stroke={THEMES.sky.wall} strokeWidth={2} opacity={.18} strokeDasharray="7 9" /></pattern>
  <pattern id="canvas-weave" width={24} height={24} patternUnits="userSpaceOnUse"><path d="M0 6 H12 M12 18 H24" stroke={WHITE} strokeWidth={6} opacity={.6} /><path d="M6 12 V24 M18 0 V12" stroke={wood} strokeWidth={5} opacity={.45} /></pattern>
  <pattern id="felt-weave" width={64} height={52} patternUnits="userSpaceOnUse"><path d="M6 12 q9 -7 18 1 M38 34 q8 7 17 -2 M44 9 l9 5 M14 41 l10 -4" fill="none" stroke={felt} strokeWidth={4} strokeLinecap="round" opacity={.55} /><path d="M26 24 q8 5 13 -2 M2 30 l8 4 M52 48 l8 -5" fill="none" stroke={BLACK} strokeWidth={3} strokeLinecap="round" opacity={.35} /></pattern>
</defs>;
