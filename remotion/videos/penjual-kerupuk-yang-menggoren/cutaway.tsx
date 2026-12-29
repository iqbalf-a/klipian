/* The explain card, drawn for this topic, a pure function of the video's seconds `t`: one cracker, cut open, in the hot sand.
   Part 1 ("pasir panas mengalir seperti cairan dan memeluk"): the grains stream round the flat cracker and close on it from every side.
   Part 2 ("Air di dalamnya jadi uap"): the drops in the dough turn into steam. Part 3 ("mendorong adonan yang melunak"): the steam pushes the soft dough outward.
   Part 4 ("lebih dari lima kali lipat"): the swollen cracker beside the line of what it was. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { CUT_END, IRIS, T } from "./cast.ts";

const c01 = (v: number) => Math.min(1, Math.max(0, v)), ease = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif", INK = "#1a1622", CX = 540, CY = 900;
const Tag: React.FC<{ text: string; from: number; to: number; t: number; bg: string; fg?: string }> = ({ text, from, to, t, bg, fg = INK }) => { const k = ease((t - from) / 0.2) * (1 - ease((t - to) / 0.12)), fs = 72; return k <= 0 ? null : <g transform={`translate(540 360) scale(${k})`}><rect x={-text.length * fs * 0.37 - 40} y={-66} width={text.length * fs * 0.74 + 80} height={118} rx={30} fill={bg} stroke={INK} strokeWidth={9} /><text x={0} y={20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>; };
const TONES = ["#d99a50", "#c07f3c", "#eab873", "#a8692f", "#f3cf94"];
const STEP = 62, COLS = 20, ROWS = 33;

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const enter = ease((t - IRIS[0]) / 0.5), hug = ease((t - T.peluk + 0.1) / 0.5), hot = ease((t - T.air) / 0.4), boil = ease((t - T.uap + 0.1) / 0.45), push = ease((t - T.dorong + 0.05) / 1.3), more = ease((t - T.mekarC) / 1.5), puff = 0.55 * push + 0.45 * more, wob = puff > 0.02 && more < 1 ? 7 * Math.sin(t * 17) * push : 0;
  const A = 330 + 60 * puff, B = 34 + 226 * puff + wob * 0.4, edge = (a: number, k = 1) => { const w = 1 + puff * (0.07 * Math.sin(a * 5 + 1) + 0.05 * Math.sin(a * 9 + t * 2)); return [CX + A * k * w * Math.cos(a), CY + B * k * w * Math.sin(a) - 26 * puff * Math.cos(2 * a)] as const; };
  const path = (k = 1) => `M${Array.from({ length: 73 }, (_, i) => edge((i / 72) * Math.PI * 2, k).map((v) => v.toFixed(1)).join(" ")).join("L")}Z`;
  // the grains: they stream to the right over and under the cracker, slower once they hold it; near it they are pushed aside
  const run = t < T.air ? (t - IRIS[0]) * 170 : (T.air - IRIS[0]) * 170 + (t - T.air) * 26;
  const grains = Array.from({ length: COLS * ROWS }, (_, i) => { const q = i % COLS, r = Math.floor(i / COLS), W = COLS * STEP, x0 = (((q * STEP + (r % 2) * 31 + run * (0.75 + 0.5 * rnd(r + 3))) % W) + W) % W - 80, y0 = r * STEP - 30 + 9 * Math.sin(x0 * 0.012 + r + t), dx = x0 - CX, dy = y0 - CY + (Math.abs(y0 - CY) < 2 ? 2 : 0), gap = 26 + 30 * (1 - hug), a = A + gap, b = B + gap, d = Math.hypot(dx / a, dy / b), f = d < 2.4 ? Math.sqrt(1 + d * d * (1 - 1 / 5.76)) / Math.max(0.02, d) : 1; return { x: CX + dx * (d < 2.4 ? 1 + (f - 1) * 0.35 : 1), y: CY + dy * f, r: 25 + 9 * rnd(i + 5), c: TONES[Math.floor(rnd(i + 50) * 5)], d, i }; });
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><radialGradient id="panas" cx="0.5" cy="0.47" r="0.75"><stop offset="0" stopColor="#8a4a20" /><stop offset="1" stopColor="#3f2018" /></radialGradient><radialGradient id="adonan" cx="0.5" cy="0.45" r="0.6"><stop offset="0" stopColor="#fffbe9" /><stop offset="1" stopColor="#ffc3cd" /></radialGradient></defs>
    <rect width={1080} height={1920} fill="url(#panas)" />
    {grains.map((g) => <g key={g.i}><circle cx={g.x} cy={g.y} r={g.r} fill={g.c} stroke={INK} strokeWidth={5} /><circle cx={g.x - g.r * 0.3} cy={g.y - g.r * 0.35} r={g.r * 0.24} fill="#fff1cf" opacity={0.75} /></g>)}
    {/* the heat that goes in from every side */}
    {hug > 0.02 && boil < 1 && Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * Math.PI * 2 + 0.26, [x, y] = edge(a), nx = Math.cos(a) / A, ny = Math.sin(a) / B, n = Math.hypot(nx, ny), w = 78 - 26 * ((t * 1.8 + i * 0.13) % 1), k = hug * (1 - boil); return <g key={i} transform={`translate(${x + (nx / n) * w} ${y + (ny / n) * w}) rotate(${(Math.atan2(-ny, -nx) * 180) / Math.PI})`} opacity={k}><path d="M-34 -13 H4 V-32 L42 0 L4 32 V13 H-34Z" fill="#ff5a1f" stroke={INK} strokeWidth={7} strokeLinejoin="round" /></g>; })}
    {/* the cracker, cut open */}
    <path d={path()} fill="url(#adonan)" stroke={INK} strokeWidth={13} strokeLinejoin="round" /><path d={path(0.93)} fill="none" stroke="#ff8fa8" strokeWidth={14} opacity={0.85} />
    {puff > 0.02 && Array.from({ length: 15 }, (_, i) => { const a = i * 2.4 + 0.5, k = 0.72 * Math.sqrt((i + 0.4) / 15), [x, y] = edge(a, k), r = (24 + 34 * rnd(i + 2)) * Math.sqrt(puff); return <ellipse key={i} cx={x} cy={y} rx={r * 1.15} ry={r * 0.9} fill="#ffe3cc" stroke="#e89a86" strokeWidth={7} />; })}
    {/* the water in the dough, then the steam */}
    {Array.from({ length: 13 }, (_, i) => { const x = CX - 252 + 42 * i, y = CY + (i % 2 ? 7 : -7) * (1 - puff) + 70 * puff * (rnd(i + 3) - 0.5), k = ease((t - T.air - 0.03 * i) / 0.25) * (1 - ease((t - T.uap - 0.03 * i) / 0.35)); return k <= 0 ? null : <path key={i} d="M0 -20 C10 -6 15 2 15 9 A15 15 0 0 1 -15 9 C-15 2 -10 -6 0 -20Z" transform={`translate(${x} ${y}) scale(${k * (1 + 0.16 * hot * Math.sin(t * 24 + i))})`} fill="#3aa0f0" stroke={INK} strokeWidth={5} />; })}
    {boil > 0.02 && Array.from({ length: 16 }, (_, i) => { const u = (t * 1.25 + rnd(i)) % 1, a = i * 2.4 + 0.3, [x, y] = edge(a, 0.12 + 0.66 * u); return <circle key={i} cx={x} cy={y} r={(12 + 20 * u) * (0.5 + 0.5 * Math.min(1, puff * 3))} fill="#ffffff" stroke="#8fc4e8" strokeWidth={5} opacity={boil * Math.sin(Math.PI * u)} />; })}
    {push > 0.03 && Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * Math.PI * 2 + 0.39, [x, y] = edge(a, 0.62 + 0.09 * Math.sin(t * 9)), r = (Math.atan2(Math.sin(a) * B, Math.cos(a) * A * 0.6) * 180) / Math.PI; return <path key={i} d="M-40 -14 H4 V-34 L46 0 L4 34 V14 H-40Z" transform={`translate(${x} ${y}) rotate(${r}) scale(${0.5 + 0.62 * puff})`} fill="#36a3f2" stroke={INK} strokeWidth={8} strokeLinejoin="round" opacity={ease((push - 0.03) / 0.2)} />; })}
    {/* what it was: the thin line of the flat cracker */}
    {more > 0.05 && <ellipse cx={CX} cy={CY} rx={330} ry={34} fill="none" stroke="#d8342c" strokeWidth={12} strokeDasharray="34 24" strokeLinecap="round" opacity={more} />}
    <Tag t={t} text="PASIR PANAS" from={T.rahasia + 1.0} to={T.alir - 0.08} bg="#ff9a3c" /><Tag t={t} text="SEPERTI CAIRAN" from={T.alir} to={T.peluk - 0.1} bg="#ffe08a" /><Tag t={t} text="DARI SEMUA SISI" from={T.peluk} to={T.air - 0.15} bg="#ff6a3d" fg="#ffffff" /><Tag t={t} text="AIR DI DALAM" from={T.air} to={T.uap - 0.1} bg="#7fd0ff" /><Tag t={t} text="JADI UAP" from={T.uap} to={T.dorong - 0.1} bg="#ffffff" /><Tag t={t} text="ADONAN LUNAK" from={T.dorong + 0.1} to={T.mekarC - 0.1} bg="#ffc3cd" /><Tag t={t} text="> 5× LIPAT" from={T.lima - 0.1} to={CUT_END + 1} bg="#ffd447" />
    <rect width={1080} height={1920} fill="#000" opacity={0.25 * (1 - enter)} />
  </svg>;
};
