/* The explain card, drawn for this topic, a pure function of the video's seconds `t`: the ground cut open.
   Part 1 ("asap membawa panas dan gas bernama etilen, pemicu matangnya pisang"): smoke runs through the bamboo into the leaf-lined pit with heat and little gas balls; the bananas start to turn.
   Part 2 ("Di luar, keduanya buyar"): the view slides to a hanging bunch in the open: heat and gas blow away, it stays green.
   Part 3 ("Di dalam tanah, keduanya terkurung, lalu pisangnya ikut mengeluarkan etilen sendiri"): back in the pit: they bounce off the leaves, the bananas breathe out more. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { CUT_END, IRIS, T } from "./cast.ts";

const c01 = (v: number) => Math.min(1, Math.max(0, v)), ease = (u: number) => { const k = c01(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif", INK = "#1a1622";
const mixHex = (a: string, b: string, k: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)), x = p(a), y = p(b); return `rgb(${x.map((v, i) => Math.round(v + (y[i] - v) * c01(k))).join()})`; };
const Tag: React.FC<{ text: string; from: number; to: number; t: number; bg: string; fg?: string }> = ({ text, from, to, t, bg, fg = INK }) => { const k = ease((t - from) / 0.2) * (1 - ease((t - to) / 0.12)), fs = 76; return k <= 0 ? null : <g transform={`translate(540 360) scale(${k})`}><rect x={-text.length * fs * 0.37 - 40} y={-68} width={text.length * fs * 0.74 + 80} height={122} rx={30} fill={bg} stroke={INK} strokeWidth={9} /><text x={0} y={22} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>; };
/** one banana, its stalk at the top left; ripe 0 green .. 1 yellow */
const Fruit: React.FC<{ x: number; y: number; r: number; s: number; ripe: number }> = ({ x, y, r, s, ripe }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><path d="M-128 -52 C-112 26 -34 82 66 62 C104 54 130 30 136 4 L118 -6 C92 14 40 20 -10 0 C-54 -18 -84 -44 -100 -76Z" fill={mixHex("#62b12e", "#ffd21c", ripe)} stroke={INK} strokeWidth={11} strokeLinejoin="round" /><path d="M-104 -34 C-80 24 -16 52 62 40" fill="none" stroke={mixHex("#8fd052", "#fff08a", ripe)} strokeWidth={11} strokeLinecap="round" /><path d="M-128 -52 L-100 -76 L-118 -104 L-146 -88Z" fill="#6b4a2a" stroke={INK} strokeWidth={9} strokeLinejoin="round" /><circle cx={130} cy={0} r={13} fill="#4a3220" /></g>;
/** heat: an orange wavy arrow; gas: a violet pair of balls (two carbons) with four small ones */
const Heat: React.FC<{ x: number; y: number; r: number; k: number; t: number }> = ({ x, y, r, k, t }) => <g transform={`translate(${x} ${y}) rotate(${r})`} opacity={k}><path d={`M-40 0 Q-24 ${-22 * Math.cos(t * 8)} -8 0 T24 0`} fill="none" stroke={INK} strokeWidth={26} strokeLinecap="round" /><path d="M20 -30 L58 0 L20 30Z" fill="#ff6a1f" stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={`M-40 0 Q-24 ${-22 * Math.cos(t * 8)} -8 0 T24 0`} fill="none" stroke="#ff6a1f" strokeWidth={14} strokeLinecap="round" /></g>;
const Gas: React.FC<{ x: number; y: number; r: number; k: number; s?: number }> = ({ x, y, r, k, s = 1 }) => <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s * k})`}>{[[-38, -24], [-38, 24], [38, -24], [38, 24]].map(([a, b], i) => <circle key={i} cx={a} cy={b} r={11} fill="#ffffff" stroke={INK} strokeWidth={6} />)}<circle cx={-17} cy={0} r={22} fill="#a566ff" stroke={INK} strokeWidth={7} /><circle cx={17} cy={0} r={22} fill="#a566ff" stroke={INK} strokeWidth={7} /></g>;
const Puff: React.FC<{ x: number; y: number; r: number; k: number; c?: string }> = ({ x, y, r, k, c = "#cfcbd8" }) => <g opacity={k}><circle cx={x} cy={y} r={r} fill={c} /><circle cx={x + r * 0.7} cy={y + r * 0.2} r={r * 0.7} fill={c} /><circle cx={x - r * 0.65} cy={y + r * 0.25} r={r * 0.65} fill={c} /></g>;
const PITS = [[350, 1190, -14], [700, 1200, 10], [380, 1040, 6], [710, 1040, -10], [540, 915, 0], [530, 1310, 4]] as const;
const CX = 540, CY = 1110, RX = 445, RY = 350;
/** a point bouncing for ever inside the pit */
const tri = (v: number) => { const m = ((v % 2) + 2) % 2; return m < 1 ? m * 2 - 1 : 3 - m * 2; };
const inside = (i: number, t: number, v = 1) => { const x = tri(rnd(i) * 2 + t * v * (0.34 + 0.3 * rnd(i + 5))), y = tri(rnd(i + 9) * 2 + t * v * (0.3 + 0.34 * rnd(i + 13))); return [CX + x * RX * 0.8 * Math.sqrt(1 - 0.42 * y * y), CY + y * RY * 0.74 * Math.sqrt(1 - 0.42 * x * x)] as const; };

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const enter = ease((t - IRIS[0]) / 0.5), out = ease((t - T.luar + 0.12) / 0.55) * (1 - ease((t - T.dalam + 0.12) / 0.55)), heat = ease((t - T.panas + 0.1) / 0.3), gas = ease((t - T.etilen + 0.55) / 0.35), ripe = 0.12 * ease((t - T.pemicu) / 0.9) + 0.88 * ease((t - T.ikut) / 1.2), breathe = ease((t - T.keluar + 0.1) / 0.4), shut = ease((t - T.kurung + 0.15) / 0.3);
  const wall = (k: number) => `M${CX - RX * k} ${CY - 60} C${CX - RX * k} ${CY + RY * 1.25 * k} ${CX + RX * k} ${CY + RY * 1.25 * k} ${CX + RX * k} ${CY - 60} C${CX + RX * k * 0.9} ${CY - RY * 1.02 * k} ${CX - RX * k * 0.9} ${CY - RY * 1.02 * k} ${CX - RX * k} ${CY - 60}Z`;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}><g transform={`translate(${-1080 * out} 0)`}>
    <defs><linearGradient id="langit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#2f7fd6" /><stop offset="1" stopColor="#8fc4f2" /></linearGradient><linearGradient id="tanah" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8a5c38" /><stop offset="1" stopColor="#4a2e1e" /></linearGradient></defs>
    <rect x={-20} width={2200} height={700} fill="url(#langit)" /><rect x={-20} y={640} width={2200} height={1300} fill="url(#tanah)" />
    <path d={`M-20 660 ${Array.from({ length: 45 }, (_, i) => `L${i * 50} ${640 + 14 * Math.sin(i * 1.7) - 70 * Math.exp(-(((i * 50 - 540) / 330) ** 4))}`).join(" ")} L2200 720 L-20 720Z`} fill="#a87248" stroke={INK} strokeWidth={9} />
    {Array.from({ length: 70 }, (_, i) => { const x = rnd(i) * 2160, y = 780 + rnd(i + 90) * 1100, d = Math.hypot((x - CX) / 520, (y - CY) / 430); return d < 1.08 ? null : <ellipse key={i} cx={x} cy={y} rx={14 + 26 * rnd(i + 7)} ry={10 + 16 * rnd(i + 8)} fill={i % 3 ? "#5f3d28" : "#b08a68"} opacity={0.75} />; })}
    {/* the pit: leaves for a wall, warm air inside */}
    <path d={wall(1.09)} fill="#2f7f3c" stroke={INK} strokeWidth={13} /><path d={wall(1.04)} fill="none" stroke="#74c25a" strokeWidth={13} strokeDasharray="70 16" /><path d={wall(0.98)} fill={mixHex("#4b3428", "#a8501f", heat * 0.85)} />
    {/* the bamboo from the smoke pot */}
    <path d="M-30 560 L130 700 L190 880" fill="none" stroke={INK} strokeWidth={92} strokeLinejoin="round" /><path d="M-30 560 L130 700 L190 880" fill="none" stroke="#d8c04e" strokeWidth={72} strokeLinejoin="round" /><path d="M-30 560 L130 700 L190 880" fill="none" stroke="#5f4a22" strokeWidth={38} strokeLinejoin="round" />
    {Array.from({ length: 9 }, (_, i) => { const u = (t * 0.75 + i / 9) % 1, a = u < 0.5 ? [-30 + 320 * u, 560 + 280 * u] : [130 + 120 * (u - 0.5), 700 + 360 * (u - 0.5)]; return <Puff key={i} x={a[0]} y={a[1]} r={17} k={ease((t - T.asap2 + 0.5) / 0.3)} c="#e4e0ea" />; })}
    {Array.from({ length: 13 }, (_, i) => { const [x, y] = inside(i + 40, t, 0.5); return <Puff key={i} x={x} y={y} r={34 + 26 * rnd(i)} k={0.32 * ease((t - T.asap2) / 0.7)} />; })}
    {PITS.map(([x, y, r], i) => <Fruit key={i} x={x} y={y} r={r + 1.6 * Math.sin(t * 3 + i) * breathe} s={1.25 + 0.04 * breathe * Math.sin(t * 7 + i)} ripe={ripe * 1.3 - i * 0.05} />)}
    {Array.from({ length: 7 }, (_, i) => { const [x, y] = inside(i, t, 1), [q, w] = inside(i, t + 0.05, 1); return <Heat key={i} x={x} y={y} r={(Math.atan2(w - y, q - x) * 180) / Math.PI} k={heat} t={t + i} />; })}
    {Array.from({ length: 9 }, (_, i) => { const [x, y] = inside(i + 20, t, 1.15); return <Gas key={i} x={x} y={y} r={t * 70 + i * 40} k={gas} s={0.95} />; })}
    {/* the bananas breathe out their own */}
    {breathe > 0 && PITS.map(([x, y], i) => [0, 1, 2].map((j) => { const u = (t * 0.8 + i * 0.17 + j / 3) % 1, a = i * 1.1 + j * 2.1; return <Gas key={`${i}-${j}`} x={x + Math.cos(a) * 40 + Math.cos(a) * 130 * u} y={y - 30 + Math.sin(a) * 100 * u} r={t * 60 + j * 90} k={breathe * Math.sin(Math.PI * u)} s={0.85} />; }))}
    {/* shut in: the wall lights up where they bounce */}
    <path d={wall(1.0)} fill="none" stroke="#ffd447" strokeWidth={15} opacity={shut * (0.55 + 0.45 * Math.sin(t * 9))} />
    {/* the open air */}
    <g transform="translate(1080 0)"><rect x={0} y={600} width={1100} height={980} fill="#8fc4f2" /><path d="M0 660 L0 1560 L1100 1560" fill="none" stroke={INK} strokeWidth={11} /><rect x={120} y={840} width={840} height={52} rx={18} fill="#a8703f" stroke={INK} strokeWidth={11} /><rect x={150} y={850} width={48} height={760} fill="#8d5a38" stroke={INK} strokeWidth={11} /><rect x={884} y={850} width={48} height={760} fill="#8d5a38" stroke={INK} strokeWidth={11} /><path d="M540 890 V1010" stroke="#6f8f34" strokeWidth={34} />
      <g transform={`rotate(${2.5 * Math.sin(t * 2.4)} 540 890)`}>{[[390, 1080, -18], [690, 1080, 14], [380, 1250, -8], [700, 1255, 6], [540, 1390, 0]].map(([x, y, r], i) => <Fruit key={i} x={x} y={y} r={r} s={1.3} ripe={0} />)}</g>
      {out > 0.02 && Array.from({ length: 16 }, (_, i) => { const u = c01((t - T.luar - 0.1 + 0.25 * rnd(i)) / 1.75), a = (i / 16) * Math.PI * 2 + 0.3, d = 130 + 700 * u * u, x = 540 + Math.cos(a) * d + 120 * u, y = 1180 + Math.sin(a) * d * 1.05 - 160 * u; return i % 2 ? <Gas key={i} x={x} y={y} r={t * 90 + i * 30} k={1 - 0.75 * u} s={1.05} /> : <Heat key={i} x={x} y={y} r={(a * 180) / Math.PI} k={1 - 0.8 * u} t={t + i} />; })}</g></g>
    <Tag t={t} text="ASAP" from={T.asap2 - 0.05} to={T.panas - 0.12} bg="#e4e0ea" /><Tag t={t} text="PANAS" from={T.panas - 0.05} to={T.etilen - 0.5} bg="#ff7a2e" /><Tag t={t} text="GAS ETILEN" from={T.etilen - 0.42} to={T.pemicu - 0.1} bg="#c79bff" /><Tag t={t} text="PEMICU MATANG" from={T.pemicu} to={T.luar - 0.2} bg="#ffd447" /><Tag t={t} text="DI LUAR: BUYAR" from={T.luar} to={T.dalam - 0.2} bg="#ffffff" /><Tag t={t} text="TERKURUNG" from={T.dalam + 0.3} to={T.ikut - 0.25} bg="#ffd447" /><Tag t={t} text="ETILEN SENDIRI" from={T.ikut + 0.2} to={CUT_END + 1} bg="#c79bff" />
    <rect width={1080} height={1920} fill="#000" opacity={0.25 * (1 - enter)} />
  </svg>;
};
