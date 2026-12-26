/* The explain card, drawn for this topic, a pure function of the video's seconds `t`: one poinsettia under the night it is measuring.
   Part 1 ("kastuba mengukur panjang malam"): a tape measure runs out from the evening to the morning and the dark band grows along it, the moon at its head.
   Part 2 ("kalau gelapnya panjang tanpa terputus, daun atasnya berubah merah"): the band is whole, and the upper leaves turn, one after another.
   Part 3 ("cahaya sedikit saja bisa ..."): a torch cuts the band in two and the leaves are green again. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { IRIS, T } from "./cast.ts";

const c01 = (v: number) => Math.min(1, Math.max(0, v)), ease = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif", INK = "#1a1622", L = 120, R = 960, Y = 510, H = 130, CX = 540, CY = 1010;
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; fs?: number }> = ({ x, y, text, k, bg = "#fff6dc", fg = INK, fs = 66 }) => k <= 0 ? null : <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * fs * 0.41 - 34} y={-fs * 0.8} width={text.length * fs * 0.82 + 68} height={fs * 1.6} rx={26} fill={bg} stroke={INK} strokeWidth={7} /><text textAnchor="middle" y={fs * 0.36} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>;
const mix = (a: number[], b: number[], u: number) => `rgb(${a.map((v, i) => Math.round(v + (b[i] - v) * u)).join(",")})`;
/** a pointed, slightly toothed leaf of length l pointing up from 0 0, with its midrib and side veins */
const leafPath = (l: number, w: number) => `M0 0 C${w * 0.5} ${-l * 0.1} ${w} ${-l * 0.32} ${w * 0.82} ${-l * 0.5} L${w * 0.98} ${-l * 0.56} C${w * 0.72} ${-l * 0.72} ${w * 0.3} ${-l * 0.86} 0 ${-l} C${-w * 0.3} ${-l * 0.86} ${-w * 0.72} ${-l * 0.72} ${-w * 0.98} ${-l * 0.56} L${-w * 0.82} ${-l * 0.5} C${-w} ${-l * 0.32} ${-w * 0.5} ${-l * 0.1} 0 0Z`;
const Leaf: React.FC<{ a: number; l: number; w: number; fill: string; vein: string }> = ({ a, l, w, fill, vein }) => <g transform={`rotate(${a})`}><path d={leafPath(l, w)} fill={fill} stroke={INK} strokeWidth={7} strokeLinejoin="round" /><path d={`M0 -14 V${-l * 0.9} ${[0.22, 0.38, 0.54, 0.7].map((v) => `M0 ${-l * v} L${w * 0.62 * (1 - v * 0.6)} ${-l * (v + 0.13)} M0 ${-l * v} L${-w * 0.62 * (1 - v * 0.6)} ${-l * (v + 0.13)}`).join(" ")}`} stroke={vein} strokeWidth={5} strokeLinecap="round" fill="none" /></g>;
const TOPG = [124, 190, 72], RED = [238, 28, 48];

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const enter = ease((t - IRIS[0]) / 0.5), run = ease((t - T.ukur) / (T.kalau - T.ukur - 0.15)), cut = c01((t - T.bisa + 0.65) / 0.16), beam = ease((t - T.cahaya + 0.15) / 0.35), split = ease((t - T.bisa + 0.6) / 0.4), whole = t > T.kalau - 0.1 ? ease((t - T.putus) / 0.3) * (1 - cut) : 0;
  const BREAK = T.bisa - 0.6, red = (i: number) => ease((t - T.daun - 0.1 * i) / 0.45) * (1 - ease((t - BREAK - 0.1 - 0.03 * i) / 0.4)), head = L + (R - L) * run, gap = 74 * split, M = (L + R) / 2, sway = 1.4 * Math.sin(t * 1.7);
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
    <defs><linearGradient id="malam" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2a2f78" /><stop offset="0.6" stopColor="#5a4fa8" /><stop offset="1" stopColor="#e58f6a" /></linearGradient></defs>
    <rect width={1080} height={1920} fill="url(#malam)" />
    {Array.from({ length: 46 }, (_, i) => <circle key={i} cx={1080 * rnd(i + 3)} cy={900 * rnd(i + 71)} r={2.5 + 4 * rnd(i + 9)} fill="#fff6d8" opacity={0.45 + 0.45 * Math.sin(t * 2 + i)} />)}
    {/* the farm's hills and the bench */}
    <path d="M0 1240 Q220 1090 470 1210 T1080 1130V1920H0Z" fill="#3f4a86" /><path d="M0 1370 Q340 1270 640 1350 T1080 1310V1920H0Z" fill="#33406e" /><g transform="translate(-108 -127) scale(1.2)"><rect x={-20} y={1500} width={1120} height={70} fill="#b9783f" stroke={INK} strokeWidth={8} /><rect x={-20} y={1570} width={1120} height={350} fill="#8a5530" /><path d="M0 1660H1080M0 1760H1080" stroke="#6f4224" strokeWidth={7} />
    {/* the tape measure under the band, a tick for every hour of the fourteen */}
    <g opacity={enter}><rect x={L - 14} y={Y + H / 2 + 12} width={(R - L + 28) * run + 0.01} height={52} rx={8} fill="#ffd447" stroke={INK} strokeWidth={6} />
      {Array.from({ length: 15 }, (_, i) => { const x = L + ((R - L) * i) / 14; return x <= head + 1 && <line key={i} x1={x} x2={x} y1={Y + H / 2 + 15} y2={Y + H / 2 + (i % 7 ? 38 : 54)} stroke={INK} strokeWidth={i % 7 ? 5 : 8} />; })}
      {/* the band of the night: whole, or in two halves */}
      <rect x={L - 14} y={Y - H / 2} width={R - L + 28} height={H} rx={34} fill="#ffcf7a" stroke={INK} strokeWidth={8} />
      {cut <= 0 ? <rect x={L - 6} y={Y - H / 2 + 8} width={Math.max(0.01, head - L + 12)} height={H - 16} rx={27} fill="#120e24" /> : <><g transform={`rotate(${-2.4 * split} ${L} ${Y})`}><path d={`M${L - 6} ${Y - H / 2 + 35} q0 -27 27 -27 H${M - gap} l-22 28 l26 24 l-28 26 l20 36 H${L + 21} q-27 0 -27 -27Z`} fill="#120e24" /></g><g transform={`rotate(${2.4 * split} ${R} ${Y})`}><path d={`M${R + 6} ${Y - H / 2 + 35} q0 -27 -27 -27 H${M + gap} l-20 26 l24 26 l-26 26 l22 36 H${R - 21} q27 0 27 -27Z`} fill="#120e24" /></g></>}
      {Array.from({ length: 12 }, (_, i) => { const x = L + 40 + i * 70; return x < head - 40 && Math.abs(x - M) > gap + 40 * split && <circle key={i} cx={x} cy={Y + 34 * (rnd(i) - 0.5) * 1.6} r={4 + 3 * rnd(i + 5)} fill="#fff0c0" />; })}
      {/* the moon runs at the head of the night; evening sun left, morning sun right */}
      <g transform={`translate(${Math.min(R - 40, head)} ${Y}) scale(${enter})`}><circle r={52} fill="#fff3c4" stroke={INK} strokeWidth={7} /><circle cx={-14} cy={-12} r={10} fill="#e8d28c" /><circle cx={16} cy={14} r={13} fill="#e8d28c" /><circle cx={18} cy={-20} r={6} fill="#e8d28c" /></g></g>
    {/* the poinsettia */}
    <g transform={`translate(${CX} 1500) scale(${0.9 + 0.1 * enter})`}><path d="M-128 -170 L128 -170 L98 -4 L-98 -4Z" fill="#d0703c" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><rect x={-148} y={-214} width={296} height={62} rx={14} fill="#e28a52" stroke={INK} strokeWidth={9} /><path d="M-84 -130 L-70 -30" stroke="#f0a676" strokeWidth={14} strokeLinecap="round" /></g>
    <g transform={`rotate(${sway} ${CX} 1300)`}><path d={`M${CX} 1300 Q${CX - 12} 1160 ${CX} ${CY}`} stroke={INK} strokeWidth={34} fill="none" /><path d={`M${CX} 1300 Q${CX - 12} 1160 ${CX} ${CY}`} stroke="#4f9a3c" strokeWidth={20} fill="none" />
      <g transform={`translate(${CX} ${CY + 60}) scale(1 0.86)`}>{[118, 150, 210, 242, 88, 272, 62, 298].map((a, i) => <Leaf key={i} a={a} l={300 - 14 * (i % 3)} w={92} fill={["#3c8f3a", "#48a044", "#347f34"][i % 3]} vein="#8fce74" />)}</g>
      <g transform={`translate(${CX} ${CY})`}>{Array.from({ length: 7 }, (_, i) => <Leaf key={i} a={i * 51.4 + 8} l={262} w={80} fill={mix(TOPG, RED, red(i))} vein={mix([190, 230, 130], [255, 128, 128], red(i))} />)}{Array.from({ length: 6 }, (_, i) => <Leaf key={i} a={i * 60 + 32} l={172} w={58} fill={mix([146, 206, 88], [250, 54, 66], red(i + 3))} vein={mix([200, 236, 150], [255, 150, 145], red(i + 3))} />)}
        {Array.from({ length: 7 }, (_, i) => <circle key={i} cx={i ? 25 * Math.cos(i * 1.047) : 0} cy={i ? 25 * Math.sin(i * 1.047) : 0} r={16} fill="#ffd23a" stroke={INK} strokeWidth={5} />)}</g></g>
    </g>
    {/* the torch and its beam across the band */}
    {beam > 0 && <><path d={`M${M + 250} 222 L${M - 120} ${Y + H / 2 + 40} L${M + 96} ${Y + H / 2 + 80}Z`} fill="#fff3b0" opacity={0.72 * beam} /><g transform={`translate(${M + 300 + 260 * (1 - beam)} ${172 - 90 * (1 - beam)}) rotate(36)`}><path d="M-88 -58 L-34 -36 H140 q14 0 14 14 V22 q0 14 -14 14 H-34 L-88 58Z" fill="#e2382e" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><rect x={-104} y={-62} width={24} height={124} rx={10} fill="#fff6d0" stroke={INK} strokeWidth={8} /><rect x={30} y={-50} width={46} height={18} rx={8} fill="#26252c" /></g></>}
    <Tag x={540} y={290} text={t < T.kalau - 0.1 ? "MENGUKUR MALAM" : "14 JAM GELAP"} k={t < T.kalau - 0.1 ? ease((t - T.ukur + 0.1) / 0.25) : ease((t - T.panjang - 1.5) / 0.25) * (1 - beam)} fs={72} />
    <Tag x={540} y={700} text={cut > 0 ? "TERPUTUS!" : "TANPA PUTUS"} k={cut > 0 ? ease((t - BREAK) / 0.2) : whole} fs={58} bg={cut > 0 ? "#e8483a" : "#2f9a5a"} fg="#fff6dc" />
  </svg>;
};
