import React from "react";
import { BLACK, CaptionLayer, FONT_BOLD, ISO, StoryVideo, TopText, WHITE, YELLOW, type SceneProps, type StoryT } from "../../src/design/index.ts";
import { COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, LAB, THEMES } from "../../src/tokens.ts";
import json from "./story.json";
import { ease as e, lin, makePlan, topsOf } from "./plan.ts";

export const story = json as unknown as StoryT;
const plan = makePlan(story), T = plan.T, TOPS = topsOf(T);
const [inkL, inkM, ink] = ISO.water, [brassL, brass, brassD] = ISO.brass, [steelL, steel, steelD] = ISO.metal, [matL, mat, matD] = ISO.grass, dark = ISO.dark[1];
const paper = THEMES.peach.wall, rule = THEMES.peach.floorEdge;
const TAU = Math.PI * 2, rad = Math.PI / 180;
type Pt = [number, number];
const reps = (n: number, f: (i: number) => React.ReactNode) => Array.from({ length: n }, (_, i) => <React.Fragment key={i}>{f(i)}</React.Fragment>);
const box = (x: number, y: number, width: number, height: number, rx: number, fill: string, opacity = 1) => <rect {...{ x, y, width, height, rx, fill, opacity }} />;
const dot = (x: number, y: number, r: number, fill: string, opacity = 1) => <circle cx={x} cy={y} {...{ r, fill, opacity }} />;
const line = (d: string, stroke: string, strokeWidth: number, opacity = 1, dash?: string) => <path d={d} fill="none" {...{ stroke, strokeWidth, opacity }} strokeLinecap="round" strokeLinejoin="round" strokeDasharray={dash} />;
const words = (x: number, y: number, fontSize: number, s: string, fill: string = WHITE) => <text x={x} y={y} textAnchor="middle" fontFamily={FONT_BOLD} fontWeight={800} {...{ fontSize, fill }}>{s}</text>;
const cam = (x: number, y: number, z: number, cx = 540, cy = 960) => `translate(${cx} ${cy}) scale(${z}) translate(${-x} ${-y})`;
const mod = (a: number, n: number) => ((a % n) + n) % n;
const pill = (x: number, y: number, s: string, o: number, key = false, w = s.length * 27 + 60) => o > 0 && <g opacity={o} transform={`translate(${x} ${y + 14 * (1 - o)})`}>{box(-w / 2, -40, w, 80, 40, key ? YELLOW : BLACK)}{words(0, 17, 48, s, key ? BLACK : WHITE)}</g>;

// ------------------------------------------------------------------ the pen: tip at (0,0), standing up; a clear barrel shows the ink level
function Pen({ x, y, rot = 0, s = 1, level = .56, ghost = false }: { x: number; y: number; rot?: number; s?: number; level?: number; ghost?: boolean }) {
  const top = -140 - 800 * level;
  return <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    {!ghost && <g transform={`rotate(${-rot}) translate(20 26) rotate(${rot})`}>{box(-46, -1090, 92, 930, 26, BLACK, .13)}</g>}
    {box(-46, -1040, 92, 850, 16, ghost ? G4 : THEMES.sky.ring, ghost ? .35 : 1)}
    {box(-46, -1040, 24, 850, 12, WHITE, .55)}{box(28, -1040, 18, 850, 9, ghost ? G3 : ISO.water[1], .45)}
    {box(-19, -980, 38, 850, 14, WHITE, .95)}{box(9, -980, 10, 850, 5, G3, .7)}
    {level > 0 && <>{box(-19, top, 38, -120 - top, 12, ink)}{box(-14, top + 8, 9, -150 - top, 4, inkL, .75)}{box(-19, top - 24, 38, 30, 8, brassL)}{box(-19, top - 24, 38, 9, 5, WHITE, .7)}</>}
    {level <= 0 && !ghost && reps(6, (i) => box(-15 + (i * 11) % 24, -920 + i * 128, 5, 40 + (i * 17) % 40, 3, ink, .55))}
    {box(-40, -1040, 9, 830, 5, WHITE, .9)}
    <path d="M-46 -200 L-46 -170 Q-44 -90 -24 -62 L24 -62 Q44 -90 46 -170 L46 -200Z" fill={ghost ? G3 : dark} opacity={ghost ? .5 : 1} />
    {!ghost && <path d="M-34 -192 L-34 -168 Q-32 -100 -16 -68 L-8 -68 Q-22 -110 -22 -192Z" fill={G2} />}
    {reps(3, (i) => box(-44 + i * 2, -186 + i * 22, 88 - i * 4, 6, 3, BLACK, ghost ? .15 : .5))}
    <path d="M-22 -64 L-10 -9 Q0 -3 10 -9 L22 -64Z" fill={ghost ? G3 : brass} /><path d="M-15 -62 L-7 -12 L-1 -10 L-4 -62Z" fill={ghost ? G4 : brassL} />
    {dot(0, -5, 7, ghost ? G4 : steelL)}
    {box(-46, -1108, 92, 82, 20, ghost ? G3 : ink)}{box(-38, -1100, 16, 66, 8, ghost ? G4 : inkL)}{box(-50, -1040, 100, 16, 6, ghost ? G3 : inkM)}
  </g>;
}

// ------------------------------------------------------------------ scribbles: one looping stroke, sampled so the tip and the line agree
const loop = (x: number, y: number, w: number, h: number, n: number) => (u: number): Pt => [x + w * u + 24 * Math.sin(TAU * n * u), y + h * (.5 - .5 * Math.cos(TAU * n * u))];
function strokeOf(f: (u: number) => Pt, a: number, b: number) {
  if (b <= a) return "";
  const n = Math.max(2, Math.ceil((b - a) * 130));
  return Array.from({ length: n + 1 }, (_, i) => { const [x, y] = f(a + (b - a) * i / n); return `${i ? "L" : "M"}${x.toFixed(1)} ${y.toFixed(1)}`; }).join(" ");
}
const groove = (d: string) => d && <>{line(d, G3, 9, .75)}<g transform="translate(3 4)">{line(d, WHITE, 4, .9)}</g></>;
/** A stroke up to u; dry before `from`, broken ink for a moment, then a full line. */
const scrib = (f: (u: number) => Pt, u: number, from = 2) => <>
  {groove(strokeOf(f, 0, Math.min(u, from + .06)))}
  {u > from && line(strokeOf(f, from, Math.min(u, from + .16)), ink, 11, 1, "9 24")}
  {u > from + .16 && line(strokeOf(f, from + .16, u), ink, 12)}
</>;
const crumbs = (x: number, y: number, t: number, on: number, c: string = G3) => on > 0 && reps(7, (i) => { const p = mod(t * 1.7 + i / 7, 1); return dot(x + (i % 2 ? 1 : -1) * (14 + p * (40 + i * 9)), y + 16 - 60 * p + 90 * p * p, 5 - 3 * p, c, on * (1 - p)); });

function clip(x: number, y: number, r: number) {
  return <g transform={`translate(${x} ${y}) rotate(${r})`}>{line("M-26 60 V-46 Q-26 -74 0 -74 Q26 -74 26 -46 V74 Q26 96 6 96 Q-13 96 -13 74 V-30", steelD, 11)}{line("M-26 60 V-46 Q-26 -74 0 -74 Q26 -74 26 -46 V74 Q26 96 6 96 Q-13 96 -13 74 V-30", steelL, 5)}</g>;
}
const CLIPS: Record<number, Pt> = { 0: [925, 1370], 2: [850, 1240], 4: [820, 1270], 5: [880, 1240], 6: [850, 1290] };
function sheet(t: number, seed = 0) {
  return <>{box(-900, -900, 3000, 4200, 0, paper)}
    {reps(120, (i) => box(-880 + (i * 379 + seed * 90) % 2900, -880 + (i * 631) % 4100, 34 + i % 5 * 9, 3, 2, i % 2 ? rule : WHITE, .5))}
    {reps(22, (i) => box(-900, 440 + i * 116, 3000, 4, 0, rule, .8))}
    {[0, 1, 5].includes(seed) && reps(24, (i) => <>{dot(32, -300 + i * 116, 19, rule)}{dot(35, -297 + i * 116, 15, matD)}</>)}
    {CLIPS[seed] && clip(...CLIPS[seed], 24 + 4 * Math.sin(t * 2.4))}</>;
}

function hookScene(t: number) {
  const f = loop(150, 1372, 190, 96, 4), k = t * 1.15, u = .5 - .5 * Math.cos(k * TAU * .62 + 1.1), [x, y] = f(u), z = 1 + .02 * e(t, .2, 2.8);
  return <g transform={cam(540, 960, z)}>{sheet(t)}{groove(strokeOf(f, 0, 1))}{groove(strokeOf(loop(170, 1392, 150, 70, 3), 0, .25 + .75 * e(t, .1, 2.4)))}
    {crumbs(x, y, t, 1, rule)}<Pen x={x} y={y} rot={41 + 1.4 * Math.sin(k * 7)} s={1.0} /></g>;
}
const ROWS: [number, number][] = [[T.satu, T.kosong1 + .25], [T.dua + .1, T.kosong2 + .1], [T.kosong2 + .3, T.kosong2 + .62], [T.kosong2 + .7, T.eh + .12], [T.lima + .04, T.lima + 1.75]];
function ujiScene(t: number) {
  const fs = ROWS.map((_, i) => loop(230, 620 + i * 232, 400, 116, 5)), us = ROWS.map(([a, b]) => lin(t, a, b));
  let r = 0; ROWS.forEach(([a], i) => { if (t >= a - .16) r = i; });
  const from: Pt = r ? fs[r - 1](1) : [330, 520], to = fs[r](us[r]), hop = e(t, ROWS[r][0] - .16, ROWS[r][0]);
  const x = from[0] + (to[0] - from[0]) * hop, y = from[1] + (to[1] - from[1]) * hop - 46 * Math.sin(Math.PI * hop);
  const cy = 780 + ROWS.slice(1).reduce((s, [a]) => s + 215 * e(t, a - .3, a + .25), 0), last = us[4];
  return <g transform={cam(455, cy, 1.18, 540, 1010)}>{sheet(t, 1)}
    {fs.map((f, i) => <g key={i} opacity={i < 3 ? 1 - e(t, T.lima - .5, T.lima - .2) : 1}>{t > ROWS[i][0] && scrib(f, us[i], i === 4 ? .34 : 2)}
      {t > ROWS[i][0] - .1 && (() => { const p = e(t, ROWS[i][0] - .1, ROWS[i][0] + .14), win = i === 4 && last > .5; return <g transform={`translate(136 ${678 + i * 232}) scale(${.6 + .4 * p + (win ? .12 * Math.sin(Math.PI * lin(t, T.keluar, T.keluar + .4)) : 0)})`} opacity={p}>{dot(0, 0, 50, win ? YELLOW : BLACK)}{words(0, 22, 64, String(i + 1), win ? BLACK : WHITE)}</g>; })()}</g>)}
    {crumbs(x, y, t, us[r] > 0 && us[r] < 1 ? 1 : 0, rule)}<Pen x={x} y={y} rot={57 + 2 * Math.sin(t * 17) * (us[r] > 0 && us[r] < 1 ? 1 : 0)} s={.95} /></g>;
}
function tulisScene(t: number) {
  const f = loop(190, 960, 520, 130, 5), u = .12 + .8 * lin(t, T.tulis, T.roll + .3), [x, y] = f(u), z = e(t, T.roll - .3, T.roll + .12);
  return <g transform={cam(540 + (x - 540) * z, 960 + (y - 960) * z, 1.1 + 3.4 * z)}>{sheet(t, 2)}
    {line(strokeOf(loop(190, 612, 520, 130, 5), 0, 1), ink, 12)}{line(strokeOf(f, 0, u), ink, 12)}
    <Pen x={x} y={y} rot={52 + 2 * Math.sin(t * 9)} s={.95} /></g>;
}
function gesekScene(t: number) {
  const f = loop(290, 1020, 300, 130, 4), u = .5 - .5 * Math.cos((t - T.gesek) * 5.2), [x, y] = f(u), z = e(t, T.gesekan - .4, T.gesekan + .05), hit = Math.exp(-9 * Math.max(0, t - T.gesek));
  return <g transform={cam(500 + (x - 500) * z, 1010 + (y - 1010) * z + 16 * hit, 1.3 + 3.2 * z)}>{sheet(t, 3)}
    {groove(strokeOf(f, 0, lin(t, T.gesek, T.gesek + .7)))}{t > T.gesek + .6 && groove(strokeOf(loop(270, 1040, 320, 96, 5), 0, lin(t, T.gesek + .6, T.coret + .3)))}
    {crumbs(x, y, t * 1.4, 1, rule)}{crumbs(x + 8, y, t * 1.4 + .5, 1, G3)}<Pen x={x} y={y} rot={54 + 4 * Math.sin(t * 21)} s={.95} /></g>;
}
function alirScene(t: number) {
  const f = loop(210, 900, 520, 170, 6), u = lin(t, T.mengalir - .25, T.bandel + .1), [x, y] = f(u);
  return <g transform={cam(500, 990, 1.14 + .06 * u)}>{sheet(t, 4)}{groove(strokeOf(loop(230, 660, 330, 116, 5), 0, 1))}{line(strokeOf(f, 0, u), ink, 13)}
    {reps(3, (i) => dot(x - 20 - i * 26, y + 30 + 10 * Math.sin(t * 9 + i), 5 - i, ink, .8))}<Pen x={x} y={y} rot={54 + 2 * Math.sin(t * 11)} s={.95} /></g>;
}

// ------------------------------------------------------------------ the cutting mat with its ruler
function matBoard(t: number) {
  return <>{box(-900, -900, 3000, 4200, 0, mat)}
    {reps(30, (i) => <>{box(-900, -860 + i * 120, 3000, i % 5 ? 2 : 5, 0, matL, i % 5 ? .35 : .55)}{box(-860 + i * 120, -900, i % 5 ? 2 : 5, 4200, 0, matL, i % 5 ? .35 : .55)}</>)}
    <g transform={`translate(${-500 + mod(t * 260, 2600)} 0) skewX(-18)`}>{box(0, -900, 210, 4200, 0, WHITE, .07)}{box(250, -900, 60, 4200, 0, WHITE, .06)}</g></>;
}
function ruler(y: number) {
  return <g>{box(56, y + 8, 968, 148, 10, matD)}{box(56, y, 968, 148, 10, brassL)}{box(56, y, 968, 12, 6, WHITE, .5)}
    {reps(39, (i) => box(78 + i * 24, y + 10, 4, i % 5 ? 32 : 58, 2, G1))}{reps(8, (i) => words(80 + i * 120, y + 118, 40, String(i * 2), G1))}</g>;
}
function eraser(x: number, y: number, r: number) { return <g transform={`translate(${x} ${y}) rotate(${r})`}>{box(-86, -42, 172, 100, 16, matD)}{box(-90, -52, 180, 100, 16, WHITE)}{box(-90, -52, 112, 100, 16, inkM)}{box(-90, -52, 112, 18, 9, inkL)}{box(-6, -52, 28, 100, 0, inkM)}</g>; }
function dugaScene(t: number) {
  const out = e(t, T.padahal, T.padahal + .5), gin = e(t, T.habisDuga - .1, T.habisDuga + .3), z = e(t, T.padahal + .25, T.setengah + .1), half = e(t, T.setengah, T.setengah + .3), roll = 5 * Math.sin(t * 2.2);
  return <g transform={cam(540, 960 - 30 * z, 1 + .3 * z)}>{matBoard(t)}{ruler(1080)}{eraser(840, 1292, -14 + 3 * Math.sin(t * 1.9))}{clip(220, 1318, 68 + 4 * Math.sin(t * 2.6))}
    <g opacity={gin * (1 - out)} transform={`translate(0 ${-260 * out - 30 * (1 - gin)})`}><Pen x={70} y={650} rot={90} s={.85} level={0} ghost />{pill(540, 500, "kosong?", gin)}</g>
    <Pen x={70} y={920 + roll} rot={90} s={.85} />
    {half > 0 && <g opacity={half}>{line(`M250 842 V812 H566 V842`, YELLOW, 9)}{line(`M588 842 V812 H903 V842`, WHITE, 9, .8, "2 20")}{pill(408, 748, "½ isi", half, true, 200)}</g>}
  </g>;
}
function tanyaScene(t: number) {
  const z = e(t, T.kok + .1, T.lihat + .1), eq = e(t, T.tanya + .7, T.tanya + 1), lv = 1330 - 588 * .66, zz = 1 + .02 * Math.sin(t * 2) * (1 - z) + 6 * z * z;
  return <g transform={cam(540 + 210 * z, 960 + 330 * z, zz, 540, 960)}>{matBoard(t)}
    {[330, 750].map((x, i) => <g key={x}><g transform={`rotate(${i ? 2 : -3} ${x} 1330)`}>{box(x - 160, 1206, 330, 250, 10, matD)}{box(x - 165, 1196, 330, 250, 10, paper)}{box(x - 165, 1240, 330, 4, 0, rule)}{box(x - 165, 1400, 330, 4, 0, rule)}</g>
      {i ? line(strokeOf(loop(x - 118, 1290, 118, 74, 4), 0, 1), ink, 10) : groove(strokeOf(loop(x - 118, 1290, 118, 74, 4), 0, 1))}
      <Pen x={x} y={1330 + 3 * Math.sin(t * 5 + i * 2)} s={.66} /></g>)}
    {eq > 0 && <g opacity={eq * Math.max(0, 1 - 4 * z)}>{line(`M210 ${lv} H${210 + 660 * eq}`, YELLOW, 8, 1, "20 18")}{dot(540, lv, 50, YELLOW)}{box(-24 + 540, lv - 17, 48, 11, 4, BLACK)}{box(-24 + 540, lv + 7, 48, 11, 4, BLACK)}</g>}
    {pill(330, 520, "sebelum", Math.max(0, 1 - 4 * z) * e(t, T.tanya + .2, T.tanya + .45))}{pill(750, 520, "sesudah", Math.max(0, 1 - 4 * z) * e(t, T.tanya + .4, T.tanya + .65))}
  </g>;
}
function lamaScene(t: number) {
  const p = lin(t, T.lama, T.sekitar), z = e(t, T.sekitar - .55, T.sekitar + .1), day = mod(p * 3, 1);
  return <g transform={cam(540 - 468 * z, 960 - 40 * z, 1.02 + 4 * z)}>{matBoard(0)}{ruler(1130)}{eraser(880, 690, 12)}
    <Pen x={72} y={920} rot={90} s={.85} />
    {reps(60, (i) => i < 60 * p && dot(110 + (i * 173) % 880, 872 + (i * 47) % 84, 3 + i % 4, G4, .85))}
    {reps(14, (i) => { const q = mod(p * 2.4 + i / 14, 1); return dot(80 + (i * 211) % 940 + 20 * Math.sin(q * 6 + i), 420 + q * 480, 5, G4, .7 * Math.sin(Math.PI * q)); })}
    {box(-900, -900, 3000, 4200, 0, LAB.slate, .62 * Math.pow(Math.sin(Math.PI * day), 2) * (1 - z))}
    <g transform={`translate(${-700 + 2100 * mod(p * 3 + .5, 1)} 0) skewX(-22)`}>{box(0, -900, 330, 4200, 0, brassL, .3 * (1 - z))}{box(370, -900, 90, 4200, 0, brassL, .25 * (1 - z))}</g>
  </g>;
}

// ------------------------------------------------------------------ inside the tip: a brass nib cut open, the ball in its seat, ink above, paper below
const CX = 540, CY = 1010, R = 190, GAP = 24, LIP = 88, GROUND = CY + R;
const on = (r: number, d: number): Pt => [CX + r * Math.cos(d * rad), CY + r * Math.sin(d * rad)];
const arc = (r: number, a: number, b: number) => { const [x0, y0] = on(r, a), [x1, y1] = on(r, b); return `M${x0} ${y0} A${r} ${r} 0 ${Math.abs(b - a) > 180 ? 1 : 0} ${b > a ? 1 : 0} ${x1} ${y1}`; };
// B170: no plain band for the title. The pen's own grip fills the top, cut open like the nib, and the title sits on it.
const GRIP = `M${CX - 760} -300 L${CX - 600} 120 Q${CX - 504} 300 ${CX - 474} 372 Q${CX - 468} 410 ${CX - 430} 410 H${CX + 430} Q${CX + 468} 410 ${CX + 474} 372 Q${CX + 504} 300 ${CX + 600} 120 L${CX + 760} -300Z`;
const gripSide = (s: number, fill: string) => <path d={`M${CX + s * 760} -300 L${CX + s * 600} 120 Q${CX + s * 504} 300 ${CX + s * 474} 372 Q${CX + s * 468} 410 ${CX + s * 430} 410 L${CX + s * 442} 366 Q${CX + s * 476} 290 ${CX + s * 570} 112 L${CX + s * 730} -300Z`} fill={fill} />;
const NIB = `M${CX - 400} 380 L${CX - 392} 600 L${CX - 292} ${CY + LIP} Q${CX - 280} ${CY + LIP + 14} ${CX - 262} ${CY + LIP + 14} H${CX + 262} Q${CX + 280} ${CY + LIP + 14} ${CX + 292} ${CY + LIP} L${CX + 392} 600 L${CX + 400} 380Z`;
function ground(P: number, cardboard = false) {
  if (!cardboard) return <>{box(-200, GROUND, 1500, 1000, 0, paper)}{box(-200, GROUND, 1500, 9, 0, WHITE)}
    {reps(70, (i) => { const x = mod(i * 191 - P, 1700) - 260, y = GROUND + 34 + (i * 83) % 640; return line(`M${x} ${y} q30 ${i % 2 ? 14 : -12} 64 ${i % 3 * 5}`, i % 2 ? rule : WHITE, 6, .8); })}
    {reps(26, (i) => { const x = mod(i * 67 - P, 1742) - 260; return line(`M${x} ${GROUND + 5} l${i % 2 ? 12 : -10} -${9 + i % 4 * 3}`, rule, 5); })}</>;
  return <>{box(-200, GROUND + 60, 1500, 1000, 0, matD)}{box(-200, GROUND + 20, 1500, 200, 0, COFFEE)}
    {line(Array.from({ length: 180 }, (_, i) => `${i ? "L" : "M"}${-200 + i * 8.5} ${GROUND + 112 + 62 * Math.sin((i * 8.5 + P) / 36)}`).join(" "), brassL, 22)}
    {reps(24, (i) => dot(mod(i * 74 - P, 1776) - 260, GROUND + 14, 15 + i % 3 * 4, COFFEE_LIGHT))}{box(-200, GROUND + 6, 1500, 38, 0, COFFEE_LIGHT)}{box(-200, GROUND + 184, 1500, 38, 0, COFFEE_LIGHT)}</>;
}
const CHUNKS = [30, 14, -4, -22, -42, -64, 150, 166, 184, 202, 222, 244];
/** P = how far the paper has run under the ball (px), ang = the ball's turn (degrees). */
type Inside = { P: number; ang: number; ink?: number; film?: number; trail?: number; dry?: number; broken?: (i: number) => number; flow?: number; paperIn?: number; shell?: number; arrow?: number; t: number };
function inside(o: Inside) {
  const { P, ang, t, film = 0, trail = 0, dry = 0, broken = () => 0, flow = 0, paperIn = 1, shell = 1, arrow = 0 } = o, loose = CHUNKS.reduce((s, _, i) => s + Math.min(1, broken(i)), 0) / CHUNKS.length;
  return <>
    {box(-300, -300, 1700, 2600, 0, LAB.slate)}
    {reps(26, (i) => <>{box(-300, -240 + i * 90, 1700, 3, 0, LAB.gridMajor)}{box(-300 + i * 90, -300, 3, 2600, 0, LAB.gridMajor)}</>)}
    {reps(12, (i) => dot(mod(i * 157 + t * (12 + i), 1300) - 100, 460 + (i * 97) % 640 + 16 * Math.sin(t + i), 5 + i % 3, LAB.glowInner))}
    <g transform={`translate(0 ${(1 - paperIn) * 1000})`}>{ground(P)}
      {trail > 0 && (() => { const x0 = Math.max(-200, CX - trail); return <>{box(x0, GROUND - 7, CX - x0 + 20, 20, 9, ink)}{reps(16, (i) => { const x = CX - mod(i * 61 + P, 976); return x > x0 + 20 && line(`M${x} ${GROUND + 8} q6 ${16 + i % 4 * 9} -4 ${26 + i % 4 * 12}`, ink, 10); })}</>; })()}
    </g>
    <path d={NIB} fill={brass} /><path d={`M${CX - 400} 380 L${CX - 392} 600 L${CX - 292} ${CY + LIP} L${CX - 262} ${CY + LIP + 14} L${CX - 350} 600 L${CX - 356} 380Z`} fill={brassL} /><path d={`M${CX + 400} 380 L${CX + 392} 600 L${CX + 292} ${CY + LIP} L${CX + 256} ${CY + LIP + 14} L${CX + 340} 600 L${CX + 346} 380Z`} fill={brassD} />
    <clipPath id="nib-cut"><path d={NIB} /></clipPath>
    <g clipPath="url(#nib-cut)">{reps(26, (i) => line(`M${60 + i * 44} 380 l-260 760`, brassD, 4, .35))}
      <path d={`M${CX - 112} 380 V${CY - 172} H${CX + 112} V380Z`} fill={ink} />{dot(CX, CY, R + GAP + 8, brassD)}{dot(CX, CY, R + GAP, ink)}
            
    </g>
    <path d={GRIP} fill={dark} />{gripSide(-1, G2)}{gripSide(1, BLACK)}
    {box(CX - 134, -300, 268, 712, 0, BLACK, .45)}{box(CX - 112, -300, 224, 760, 0, ink)}{box(CX - 100, -300, 18, 1120, 9, inkM)}{box(CX + 84, -300, 16, 1120, 8, matD, .25)}
    {reps(5, (i) => { const y = 440 + mod(i * 97 + flow * 170, 400); return <ellipse key={i} cx={CX - 60 + (i * 53) % 130} cy={y} rx={12} ry={17} fill={inkL} opacity={.75 * lin(y, 440, 500) * (1 - lin(y, 790, 835))} />; })}
    {dot(CX, CY, R, steel)}
    <clipPath id="ball-cut"><circle cx={CX} cy={CY} r={R} /></clipPath>
    <g clipPath="url(#ball-cut)">{dot(CX - 26, CY - 30, R - 18, steelL)}
      <g transform={`rotate(${ang} ${CX} ${CY})`}>{reps(17, (i) => { const [x, y] = on(34 + (i * 67) % 140, i * 137.5); return <>{dot(x, y, 10 + i % 4 * 4, steelD, .8)}{dot(x + 3, y + 4, 6 + i % 4 * 3, steel)}</>; })}
        {line(`M${CX} ${CY} m-150 0 h70 M${CX} ${CY} m80 0 h70`, steelD, 12)}</g>
      {line(arc(R - 26, 200, 262), WHITE, 17, .9)}</g>
    {film > 0 && line(arc(R + 5, -70, -70 + 160 * Math.min(1, film)), ink, 18)}{film > 1 && line(arc(R + 1, 90, 90 + 130 * Math.min(1, film - 1)), ink, 7)}
    {flow > 0 && reps(6, (i) => { const [x, y] = on(R + 12, -88 + mod(i * 28 + flow * 62, film > .5 ? 168 : 104)); return dot(x, y, 8, inkL); })}
    {dry > 0 && <>{line(arc(R + 13, -80, 24), G1, 27 * dry, .85 * dry * (1 - loose))}{line(arc(R + 13, 260, 156), G1, 27 * dry, .85 * dry * (1 - loose))}
      {CHUNKS.map((a, i) => {
        const b = broken(i), g = e(dry, i / 16, i / 16 + .35), side = i < 6 ? 1 : -1, lip = i < 6 ? 28 : 152, k = Math.min(1, b), q = Math.max(0, Math.min(1, (b - .5) * 2));
        const [x0, y0] = on(R + 14, a + (lip - a) * e(k, 0, .5)), out = Math.max(0, b - 1), x = x0 + side * (60 * q + 150 * out), y = y0 + (GROUND - 20 - y0) * q * q, s = (22 + i * 7 % 13) * g;
        return s > 1 && <g key={i} transform={`translate(${x} ${y}) rotate(${i * 47 + 260 * k + 120 * out})`} opacity={1 - e(out, 1.5, 2.4)}><path d={`M${-s} ${-s * .4} L${-s * .2} ${-s} L${s * .9} ${-s * .6} L${s} ${s * .5} L${s * .1} ${s} L${-s * .8} ${s * .6}Z`} fill={G1} /><path d={`M${-s * .8} ${-s * .3} L${-s * .2} ${-s * .8} L${s * .5} ${-s * .5} L0 0Z`} fill={ink} /></g>;
      })}</>}
    {arrow > 0 && <g opacity={arrow}>{line(arc(R - 72, 170, 340), BLACK, 26)}{line(arc(R - 72, 170, 340), YELLOW, 15)}{(() => { const [x, y] = on(R - 72, 346); return <g transform={`translate(${x} ${y}) rotate(80)`}><path d="M-6 -40 L44 0 L-6 40Z" fill={YELLOW} stroke={BLACK} strokeWidth={6} strokeLinejoin="round" /></g>; })()}</g>}
    {shell < 1 && <><clipPath id="shell-off"><path clipRule="evenodd" d={`M-300 -300 H1400 V2300 H-300Z M${CX - 760 * shell} ${CY} a${760 * shell} ${760 * shell} 0 1 0 ${1520 * shell} 0 a${760 * shell} ${760 * shell} 0 1 0 ${-1520 * shell} 0Z`} /></clipPath>
      <g clipPath="url(#shell-off)"><path d={NIB} fill={brass} /><path d={`M${CX - 400} 380 L${CX - 392} 600 L${CX - 292} ${CY + LIP} L${CX - 170} ${CY + LIP + 14} L${CX - 236} 600 L${CX - 240} 380Z`} fill={brassL} /><path d={`M${CX + 400} 380 L${CX + 392} 600 L${CX + 292} ${CY + LIP} L${CX + 140} ${CY + LIP + 14} L${CX + 200} 600 L${CX + 204} 380Z`} fill={brassD} />
        <path d={GRIP} fill={dark} />{gripSide(-1, G2)}{gripSide(1, BLACK)}{reps(5, (i) => box(CX - 420 - i * 16, 318 - i * 74, 840 + i * 32, 20, 10, BLACK, .6))}{box(CX - 396, 556, 792, 13, 6, brassD)}{box(CX - 340, 860, 680, 10, 5, brassD, .6)}</g>
      {shell > 0 && <circle cx={CX} cy={CY} r={760 * shell} fill="none" stroke={WHITE} strokeWidth={9} opacity={1 - shell} />}</>}
  </>;
}
const lead = (x: number, y: number, x2: number, y2: number, s: string, o: number) => o > 0 && <g opacity={o}>{line(`M${x} ${y} L${x2} ${y2}`, WHITE, 6)}{dot(x2, y2, 11, WHITE)}{pill(x, y, s, 1)}</g>;
function bolaScene(t: number) {
  const zoom = e(t, T.lihat, T.lihat + .5), tag = e(t, T.logam - .1, T.logam + .2) * (1 - e(t, T.putar, T.putar + .25)), sp = Math.max(0, t - T.putar + .15);
  return <g transform={cam(540, 390, .86 + .14 * zoom + .05 * e(t, T.bola, T.tulis), 540, 390)}>
    {inside({ t, P: 0, ang: 330 * sp * Math.min(1, sp), paperIn: 0, shell: e(t, T.bola - .1, T.bola + .55), arrow: e(t, T.putar, T.putar + .25), flow: t * .25 })}
    {lead(760, 1345, 600, 1130, "bola logam", tag)}{lead(300, 1345, 480, 1180, "ujungnya", e(t, T.ujung, T.ujung + .25) * (1 - e(t, T.bola - .2, T.bola)))}</g>;
}
function kerjaScene(t: number) {
  const s = Math.max(0, t - T.roll - .1), P = 330 * (s - .3 * (1 - Math.exp(-s / .3))), t0 = T.bawa + .1, P0 = 330 * (t0 - T.roll - .1 - .3);
  return <g transform={cam(540, 390, 1 + .05 * lin(t, T.roll, T.lama), 540, 390)}>
    {inside({ t, P, ang: P / R / rad, film: 1.05 * e(t, T.dalam + .1, T.bawa) + e(t, T.bawa + .3, T.kertas + .3), trail: t > t0 ? P - P0 : 0, flow: Math.max(0, t - T.dalam) * 1.6 + .001, arrow: e(t, T.gelinding - .15, T.gelinding + .1) * (1 - e(t, T.dalam - .1, T.dalam + .2)) })}</g>;
}
function keringScene(t: number) {
  const dry = .12 * lin(t, T.sekitar, T.kering) + .88 * e(t, T.kering, T.keluarnya), stuck = 3 * Math.sin(t * 30) * Math.exp(-5 * Math.abs(t - T.sumbat - .15));
  return <g transform={cam(540, 390, 1.02 + .1 * e(t, T.kering, T.keluarnya), 540, 390)}>
    {inside({ t, P: 40, ang: 24 + stuck, dry, flow: .001 })}{lead(330, 1345, 372, 1118, "tinta kering", e(t, T.kering + .1, T.kering + .4))}</g>;
}
/** Scribbling: the paper runs back and forth. The ball slips at first, then follows it. */
const rub = (t: number) => 130 * Math.sin(TAU * 1.55 * (t - T.gesekan)) * (1 - e(t, T.lepasEnd - .1, T.alir + .2));
function pecahScene(t: number) {
  const go = Math.max(0, t - T.buka), P = 200 + rub(t) + 380 * go * Math.min(1, go * 2), grip = .06 + .94 * e(t, T.memutar, T.kerak + .1), jolt = 5 * Math.sin(t * 47) * (1 - e(t, T.lepas, T.alir));
  const t0 = T.belakang, trail = t > t0 ? P - (200 + 380 * (t0 - T.buka) * Math.min(1, (t0 - T.buka) * 2)) : 0;
  const near = 1 + .42 * e(t, T.kerak - .5, T.kerak + .15) * (1 - e(t, T.lepas - .45, T.lepas));
  return <g transform={cam(540, 1100, near, 540, 1100)}><g transform={cam(540, 390, 1.1 - .08 * e(t, T.lepas, T.buka), 540 + jolt, 390)}>
    {inside({ t, P, ang: 24 + (P - 200) / R / rad * grip, dry: 1, broken: (i) => Math.max(0, t - T.kerak - .12 - (i * 5 % 12) * .135) * 1.9, film: 1.05 * e(t, T.buka + .1, T.belakang) + e(t, T.belakang + .2, T.mengalir), trail, flow: t > T.buka ? (t - T.buka) * 1.7 : .001, arrow: e(t, T.memutar, T.memutar + .2) * (1 - e(t, T.kerak - .1, T.kerak + .2)) })}</g></g>;
}

// ------------------------------------------------------------------ cardboard, and the empty pen
function board(t: number) {
  return <>{box(-140, -900, 3000, 4200, 0, COFFEE)}<path d={`M-140 -900 ${Array.from({ length: 42 }, (_, i) => `L${-150 + (i % 2 ? 22 : 0) + i % 3 * 8} ${-900 + i * 100}`).join(" ")} L2600 3300 V-900Z`} fill={COFFEE_LIGHT} />
    {reps(34, (i) => box(-90 + i * 74, -900, 9, 4200, 4, COFFEE, .2))}{reps(60, (i) => box(-60 + (i * 283) % 1300, 380 + (i * 419) % 1500, 30 + i % 4 * 12, 4, 2, i % 2 ? brassL : COFFEE, .45))}
    <g transform="translate(850 1290)" opacity={.8}>{[-52, 52].map((x) => <path key={x} d={`M${x} -90 l44 58 h-26 v94 h-36 v-94 h-26Z`} fill={COFFEE} />)}{box(-104, 84, 208, 16, 4, COFFEE)}</g>
    {box(800, -900, 150, 1240, 0, brassL, .35)}{dot(300 + 6 * Math.sin(t * 3), 1420, 7, COFFEE)}</>;
}
function duel(t: number, x: number, rough: boolean, a: number) {
  const up = e(t, a, a + .38), s = Math.max(0, t - a), P = 420 * s, bob = rough ? 7 * Math.sin(P / 12) : 0, id = rough ? "duel-b" : "duel-a", k = .56;
  return up > 0 && <g opacity={Math.min(1, up * 2)} transform={`translate(${x + 200 * (1 - up) * .3} ${470 + 475 * (1 - up) * .3}) scale(${.7 + .3 * up})`}>{box(-6, 8, 412, 960, 34, COFFEE)}
    <clipPath id={id}><rect width={400} height={950} rx={30} /></clipPath><g clipPath={`url(#${id})`}>{box(0, 0, 400, 950, 0, LAB.slate)}{reps(8, (i) => box(0, i * 74, 400, 3, 0, LAB.gridMajor))}
      <g transform={`translate(${200 - CX * k} ${560 - CY * k}) scale(${k})`}>{ground(P, rough)}
        <g transform={`translate(0 ${bob})`}><path d={GRIP} fill={dark} />{gripSide(-1, G2)}{gripSide(1, BLACK)}<path d={NIB} fill={brass} /><path d={`M${CX - 400} 380 L${CX - 392} 600 L${CX - 292} ${CY + LIP} L${CX - 236} ${CY + LIP + 14} L${CX - 330} 600 L${CX - 336} 380Z`} fill={brassL} />{box(CX - 134, -300, 268, 712, 0, BLACK, .45)}{box(CX - 112, -300, 224, 1130, 0, ink)}{box(CX - 100, -300, 18, 1120, 9, inkM)}{line(arc(R + 11, 158, 382), ink, 24)}{dot(CX, CY, R, steel)}{dot(CX - 24, CY - 28, R - 22, steelL)}
          <g transform={`rotate(${(rough ? P / R / rad : 9 * Math.sin(s * 6) + s * 9)} ${CX} ${CY})`}>{reps(13, (i) => { const [px, py] = on(40 + (i * 67) % 130, i * 137.5); return dot(px, py, 16 + i % 3 * 5, steelD); })}</g>{line(arc(R - 28, 200, 262), WHITE, 18)}
          {rough && line(arc(R + 6, -60, 90), ink, 20)}</g>
        {rough && box(-200, GROUND - 4, CX + 200, 22, 8, ink)}</g></g>
    {pill(200, 90, rough ? "kardus" : "kertas", 1, rough)}</g>;
}
function kardusScene(t: number) {
  const f0 = loop(250, 940, 330, 116, 5), f1 = loop(190, 1000, 460, 140, 6), slide = e(t, T.coba - .1, T.coba + .35), u0 = lin(t, T.bandel + .1, T.coba - .15), u1 = lin(t, T.diKardus - .25, T.muka + .1), away = e(t, T.muka - .05, T.muka + .3);
  const [ax, ay] = f0(u0), [bx, by] = f1(u1), x = ax + (bx - ax) * slide, y = ay + (by - ay) * slide - 90 * Math.sin(Math.PI * slide);
  return <g transform={cam(540, 960, 1.04 + .03 * Math.sin(t * .9))}>{sheet(t, 5)}{groove(strokeOf(f0, 0, u0))}
    <g transform={`translate(${1420 * (1 - slide)} 0)`}>{board(t)}{u1 > 0 && away < 1 && <g opacity={1 - away}>{line(strokeOf(f1, 0, Math.min(u1, .3)), COFFEE, 9, .6)}{u1 > .24 && line(strokeOf(f1, .24, Math.min(u1, .42)), ink, 12, 1, "9 22")}{u1 > .42 && line(strokeOf(f1, .42, u1), ink, 14)}</g>}</g>
    {crumbs(x, y, t, u1 > 0 && u1 < 1 ? 1 : 0, brassL)}
    <g transform={`translate(${900 * away} ${-300 * away})`}><Pen x={x} y={y} rot={57 + 3 * Math.sin(t * 15)} s={.95} /></g>
    {duel(t, 74, false, T.muka)}{duel(t, 548, true, T.kasar - .25)}</g>;
}
const RIP = Array.from({ length: 13 }, (_, i) => { const x = 226 + 40 * i, m = 1046 - 5 * i, w = Math.sin(Math.PI * i / 12); return { up: [x, m - 52 * w + (i % 2 ? -13 : 9) * w], low: [x, m + 60 * w + (i % 2 ? 15 : -9) * w], curl: [x + 6, m + 96 * w + (i % 3 * 9 - 6) * w] }; });
const join = (p: number[][]) => p.map(([x, y], i) => `${i ? "L" : "M"}${x} ${y.toFixed(1)}`).join(" ");
const TEAR = `${join([...RIP.map((p) => p.up), ...[...RIP].reverse().map((p) => p.low)])}Z`, LIPS = `${join([...RIP.map((p) => p.low), ...[...RIP].reverse().map((p) => p.curl)])}Z`;
function habisScene(t: number) {
  const sw = e(t, T.dicoret - .35, T.dicoret), f = loop(300, 960, 300, 130, 4), u = .5 - .5 * Math.cos(Math.max(0, t - T.dicoret) * 9), [sx, sy] = f(u), tear = lin(t, T.sobek, T.sobek + .3), look = e(t, T.isi, T.isi + .3) * (1 - e(t, T.dicoret - .4, T.dicoret - .2));
  const x = 74 + (sx - 74) * sw, y = 900 + (sy - 900) * sw + 26 * tear, z = 1 + .03 * look;
  return <g transform={cam(540, 960 - 40 * look, z + .1 * sw)}>{sheet(t, 6)}
    {t > T.dicoret && groove(strokeOf(f, 0, lin(t, T.dicoret, T.dicoret + .5)))}
    {tear > 0 && <g transform={`translate(470 1015) scale(${.25 + .75 * tear}) translate(-470 -1015)`}><path d={TEAR} fill={matD} /><path d={TEAR} fill="none" stroke={rule} strokeWidth={7} strokeLinejoin="round" /><path d={LIPS} fill={WHITE} transform="translate(0 6)" /><path d={LIPS} fill={rule} opacity={.45} transform="translate(0 16)" /></g>}
    {tear > 0 && reps(9, (i) => { const p = lin(t, T.sobek, T.outro + .3), a = i * 40 * rad; return <g key={i} transform={`translate(${470 + Math.cos(a) * 420 * p} ${1015 + Math.sin(a) * 300 * p + 260 * p * p}) rotate(${i * 50 + 400 * p})`}><path d="M-22 -10 L14 -18 L24 12 L-8 18Z" fill={i % 2 ? WHITE : rule} /></g>; })}
    <Pen x={x} y={y} rot={90 - 34 * sw + 4 * Math.sin(t * 23) * sw} s={.85 + .1 * sw} level={0} />
    {look > 0 && <g opacity={look}><rect x={252} y={900 - 26} width={654} height={52} rx={22} fill="none" stroke={YELLOW} strokeWidth={9} strokeDasharray="26 18" strokeDashoffset={-t * 90} /></g>}
    {pill(545, 1060, "0 tinta", e(t, T.kosong, T.kosong + .2) * look, true, 250)}</g>;
}

// ------------------------------------------------------------------ the run of scenes; a whip or a zoom joins two places
type Join = "cut" | "left" | "up" | "zoom";
const SCENES: { a: number; draw: (t: number) => React.ReactNode; join: Join }[] = [
  { a: 0, draw: hookScene, join: "cut" }, { a: T.duga, draw: dugaScene, join: "up" }, { a: T.uji, draw: ujiScene, join: "left" }, { a: T.tanya, draw: tanyaScene, join: "up" }, { a: T.lihat, draw: bolaScene, join: "zoom" },
  { a: T.tulis, draw: tulisScene, join: "left" }, { a: T.roll, draw: kerjaScene, join: "zoom" }, { a: T.lama, draw: lamaScene, join: "up" }, { a: T.sekitar, draw: keringScene, join: "zoom" }, { a: T.gesek, draw: gesekScene, join: "left" },
  { a: T.gesekan, draw: pecahScene, join: "zoom" }, { a: T.mengalir, draw: alirScene, join: "left" }, { a: T.bandel, draw: kardusScene, join: "up" }, { a: T.habis, draw: habisScene, join: "left" },
];
function world(t: number) {
  const i = SCENES.filter((c) => t >= c.a).length - 1, s = SCENES[i], k = s.join === "cut" ? 1 : e(t, s.a, s.a + (s.join === "zoom" ? .16 : .3));
  if (k >= 1) return s.draw(t);
  const prev = SCENES[i - 1].draw(t);
  if (s.join === "zoom") return <>{prev}<g opacity={k}>{s.draw(t)}</g></>;
  const off = (d: number) => s.join === "left" ? `translate(${1080 * d} 0)` : `translate(0 ${1920 * d})`;
  return <><g transform={off(-k)}><clipPath id="was"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#was)">{prev}</g></g><g transform={off(1 - k)}><clipPath id="next"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#next)">{s.draw(t)}</g></g></>;
}
const hookText = <g>{box(94, 176, 520, 152, 18, BLACK)}{words(354, 294, 126, "Dicoret,")}{box(94, 338, 782, 160, 18, BLACK)}{words(485, 460, 132, "keluar lagi?", YELLOW)}</g>;

function Scene({ beat, t }: SceneProps) {
  const i = story.beats.findIndex((b) => b.id === beat.id), now = plan.starts[i] + t, end = beat.kind === "outro";
  const top = TOPS.find((w) => w.beat === beat.id && now >= w.a && now < w.b), off = end ? e(t, 0, .5) : 0;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    {end ? <>{hookScene(0)}{hookText}{off < 1 && <g transform={`translate(${-1250 * off} ${-260 * off}) rotate(${-16 * off} 0 1920)`}><clipPath id="torn"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#torn)">{habisScene(now)}</g>{box(1066, 0, 14, 1920, 0, rule)}</g>}</> : world(now)}
    {i === 0 && hookText}
    {top && <g opacity={1 - e(now, top.b - .15, top.b)}><TopText kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - top.a} onDark={top.dark} /></g>}
    {!end && <CaptionLayer beat={beat} t={t} />}
  </svg>;
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo {...p} scene={Scene} />;
