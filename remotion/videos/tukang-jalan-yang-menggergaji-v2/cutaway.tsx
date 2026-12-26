/* The explain card, drawn for this topic, a pure function of the video's seconds `t`: one block of road concrete, its cut face to us.
   Part 1 ("beton menyusut saat mengeras dan mengering, lalu bisa retak"): water leaves the fresh block, it pulls itself smaller from both ends, and a crack
   breaks out crooked through the whole face and over the top. Part 2 ("alur gergaji jadi garis lemah, jadi retaknya muncul di situ"): the same block with a saw
   cut a third deep; the pull is the same, the thin place under the cut gives way first, and the crack drops straight down from it. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { CUT, T } from "./cast.ts";

const c01 = (v: number) => Math.min(1, Math.max(0, v)), ease = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif", INK = "#201c1a", L = 130, R = 950, TOP = 760, BOT = 1210, DX = 90, DY = -150;
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; fs?: number }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc", fs = 62 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * fs * 0.38 - 34} y={-fs * 0.8} width={text.length * fs * 0.76 + 68} height={fs * 1.6} rx={26} fill={bg} stroke={INK} strokeWidth={7} /><text textAnchor="middle" y={fs * 0.36} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>;
const STONES = Array.from({ length: 74 }, (_, i) => ({ x: L + 26 + (R - L - 52) * rnd(i * 2.3 + 1), y: TOP + 26 + (BOT - TOP - 52) * rnd(i * 3.7 + 4), r: 9 + 21 * rnd(i + 8) ** 1.6, a: rnd(i + 31) * 180, c: ["#8d8577", "#a89a82", "#766f66", "#b8ab94", "#93857a"][i % 5] }));
const stone = (r: number, s: number) => Array.from({ length: 7 }, (_, i) => { const a = (i / 7) * 6.283, q = r * (0.8 + 0.35 * rnd(s * 7 + i)); return `${i ? "L" : "M"}${(Math.cos(a) * q * 1.15).toFixed(1)} ${(Math.sin(a) * q * 0.85).toFixed(1)}`; }).join(" ") + "Z";
/** a crack as a path of n steps from (x0, y0) to (x1, y1), wandering `amp` px */
const jag = (x0: number, y0: number, x1: number, y1: number, amp: number, seed: number, n = 13) => Array.from({ length: n + 1 }, (_, i) => { const u = i / n, e = i && i < n ? 1 : 0; return `${i ? "L" : "M"}${(x0 + (x1 - x0) * u + e * amp * (2 * rnd(seed + i * 1.7) - 1)).toFixed(1)} ${(y0 + (y1 - y0) * u + e * amp * 0.25 * (2 * rnd(seed + i * 2.9) - 1)).toFixed(1)}`; }).join(" ");
const Draw: React.FC<{ d: string; k: number; w: number; c?: string }> = ({ d, k, w, c = INK }) => k <= 0 ? null : <path d={d} fill="none" stroke={c} strokeWidth={w} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray="1 2" strokeDashoffset={1 - k} />;
const Pull: React.FC<{ x: number; dir: number; k: number }> = ({ x, dir, k }) => k <= 0 ? null : <path transform={`translate(${x} 985) scale(${dir * k} ${k})`} d="M0 -34 L64 -34 L64 -72 L140 0 L64 72 L64 34 L0 34Z" fill="#e8483a" stroke={INK} strokeWidth={8} strokeLinejoin="round" />;

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const two = t >= T.alur - 0.1, enter = ease((t - (two ? T.alur - 0.1 : CUT[0])) / 0.3), M = 540, G = 34, deep = (BOT - TOP) / 3;
  const shrink = two ? 0.045 * ease((t - T.lemah) / 0.7) : 0.06 * ease((t - T.susut) / 1.3), dry = two ? 1 : ease((t - T.susut) / 1.9), crack = two ? ease((t - T.situ + 0.45) / 0.55) : c01((t - T.retak + 0.25) / 0.45), top = two ? c01((t - T.situ + 0.05) / 0.3) : c01((t - T.retak - 0.05) / 0.35);
  const cut = two ? ease((t - T.alur - 0.05) / 0.5) : 0, pulse = two ? c01((t - T.lemah + 0.1) / 0.25) * (0.65 + 0.35 * Math.sin(t * 13)) * (1 - crack) : 0, col = `rgb(${150 + 48 * dry},${146 + 44 * dry},${138 + 38 * dry})`;
  const block = <g>
    <path d={`M${L} ${TOP} L${L + DX} ${TOP + DY} L${R + DX} ${TOP + DY} L${R} ${TOP}Z`} fill={`rgb(${176 + 48 * dry},${171 + 44 * dry},${160 + 40 * dry})`} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <path d={`M${R} ${TOP} L${R + DX} ${TOP + DY} L${R + DX} ${BOT + DY} L${R} ${BOT}Z`} fill="#8b8478" stroke={INK} strokeWidth={8} strokeLinejoin="round" />
    <rect x={L} y={TOP} width={R - L} height={BOT - TOP} fill={col} />
    {STONES.map((q, i) => <path key={i} d={stone(q.r, i)} transform={`translate(${q.x} ${q.y}) rotate(${q.a})`} fill={q.c} stroke="#5d564d" strokeWidth={2.5} />)}
    <rect x={L} y={TOP} width={R - L} height={BOT - TOP} fill="none" stroke={INK} strokeWidth={8} />
  </g>;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={two ? "#ffe1a8" : "#bfe3f5"} /><stop offset="1" stopColor={two ? "#f5b56a" : "#8cc3e0"} /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#bg)" />
    {/* the layered soil under the road */}
    <path d={`M0 ${BOT + 4} Q270 ${BOT - 8} 540 ${BOT + 4} T1080 ${BOT}V1920H0Z`} fill="#a9744a" /><path d="M0 1420 Q300 1390 620 1425 T1080 1410V1920H0Z" fill="#8a5a38" /><path d="M0 1650 Q360 1620 700 1660 T1080 1640V1920H0Z" fill="#6e452b" />
    {Array.from({ length: 34 }, (_, i) => <ellipse key={i} cx={1080 * rnd(i + 3)} cy={1250 + 600 * rnd(i + 61)} rx={9 + 15 * rnd(i)} ry={6 + 8 * rnd(i + 2)} fill={i % 2 ? "#c9935f" : "#5d3a24"} opacity={0.7} />)}
    <g opacity={enter} transform={`translate(540 985) scale(${(1 - shrink) * (0.93 + 0.07 * enter)} ${1 - shrink * 0.35}) translate(-540 -985)`}>
      {block}
      {/* the crooked crack of the smooth block */}
      {!two && <><Draw d={jag(M - 70, TOP, M + 95, BOT, 62, 5)} k={crack} w={26} /><Draw d={jag(M - 70, TOP, M + 150, TOP + DY, 52, 17, 8)} k={top} w={15} /><Draw d={jag(M + 10, 940, M + 250, 1090, 40, 29, 8)} k={top} w={13} /></>}
      {two && <>
        {/* the saw cut: across the top face and a third into the cut face */}
        <path d={`M${M - G / 2} ${TOP} l${DX * cut} ${DY * cut} h${G} l${-DX * cut} ${-DY * cut}Z`} fill="#2f2926" stroke={INK} strokeWidth={5} opacity={cut > 0 ? 1 : 0} /><rect x={M - G / 2} y={TOP - 4} width={G} height={deep * cut + 4} fill="#2f2926" stroke={INK} strokeWidth={6} />
        <line x1={M} x2={M} y1={TOP + deep + 14} y2={BOT - 8} stroke="#ff3b2e" strokeWidth={20} strokeDasharray="34 24" opacity={pulse} />
        <Draw d={jag(M, TOP + deep, M, BOT, 11, 41)} k={crack} w={22} />
        <g opacity={cut * (1 - crack)}><path d={`M${M - 70} ${TOP} h-46 m23 0 v${deep} m-23 0 h46`} stroke={INK} strokeWidth={9} fill="none" /><Tag x={M - 205} y={TOP + deep / 2 + 4} text="1/3" k={ease((t - T.alur - 0.35) / 0.25)} fs={58} bg="#ffd447" fg={INK} /></g>
      </>}
    </g>
    {/* the water leaving the block, and the pull at both ends */}
    {!two && Array.from({ length: 22 }, (_, i) => { const u = (t * 0.55 + rnd(i)) % 1, k = c01((t - CUT[0] - 0.3) / 0.4) * Math.sin(Math.PI * u) * (1 - 0.6 * crack); return <path key={i} transform={`translate(${220 + 700 * rnd(i + 12) + 16 * Math.sin(u * 9 + i)} ${690 - 330 * u}) scale(${0.7 + 0.6 * rnd(i + 4)})`} d="M0 44 q26 -22 0 -44 q-26 -22 0 -44 m-12 14 l12 -20 l16 16" fill="none" stroke="#ffffff" strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" opacity={k} />; })}
    {(() => { const k = ease((t - (two ? T.lemah : T.susut)) / 0.3), m = 14 * Math.sin(t * 8); return <><Pull x={16 + m} dir={1} k={k * 0.8} /><Pull x={1064 - m} dir={-1} k={k * 0.8} /></>; })()}
    <Tag x={540} y={360} text={two ? "GARIS LEMAH" : "BETON MENYUSUT"} k={ease((t - (two ? T.lemah - 0.3 : T.susut - 0.1)) / 0.25)} fs={76} bg="#fff6dc" fg={INK} />
    <Tag x={540} y={1530} text={two ? "RETAK DI SITU" : "RETAK SEMBARANGAN"} k={ease((t - (two ? T.situ - 0.1 : T.retak)) / 0.2)} fs={66} bg={two ? "#2f9a5a" : "#e8483a"} />
  </svg>;
};
