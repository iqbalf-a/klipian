/* The one explain card (from "dalam tabung" to "Mas Tegar"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A round magnified view into the iron drum: rice grains tumble with a blue drop of water inside each; on "uap panas" every drop turns into a white curl of steam and
   the grains swell; on "menekan" red arrows push in from the drum wall and a gauge needle climbs to 12 ("dua belas kali tekanan udara"); on "tutup dibuka mendadak"
   the lid on the right swings open; on "mengembang" every grain bursts into a fluffy puffed-rice kernel that flies toward the opening; on "berondong" the tag.
   (The true fact: the water in each grain becomes steam at about twelve times the air's pressure; released at once, it expands and puffs the starch: Wikipedia
   Puffed rice; Popular Science on rice-puffing guns, about 180 psi, twelve atmospheres.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1f1d2b";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = INK, fg = "#fff3d6" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 25 - 40} y={-52} width={text.length * 50 + 80} height={104} rx={30} fill={bg} /><text textAnchor="middle" y={26} fontFamily={FONT} fontWeight={900} fontSize={70} fill={fg}>{text}</text></g>
);

const CX = 540, CY = 1010, R = 400;
const GRAINS = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2 + 0.5 * rnd(i + 3), r = 70 + 230 * Math.sqrt(rnd(i + 11));
  return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), rot: 360 * rnd(i + 21), ph: 6.28 * rnd(i + 31), d: 0.5 * rnd(i + 41), fx: 300 + 200 * rnd(i + 51), fy: (rnd(i + 61) - 0.5) * 500 };
});

/** one puffed kernel: a cream cloud of five lobes with a golden spot */
const Puff: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    {[[0, 0, 34], [-26, -10, 24], [24, -14, 26], [-12, 20, 22], [18, 18, 22]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill="#fff6dc" stroke={INK} strokeWidth={6} />)}
    {[[0, 0, 30], [-24, -10, 20], [22, -13, 22], [-11, 18, 18], [16, 16, 18]].map(([x, y, r], i) => <circle key={`f${i}`} cx={x} cy={y} r={r} fill="#fff6dc" />)}
    <ellipse cx={4} cy={6} rx={9} ry={6} fill="#e8b860" />
  </g>
);

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - cutawayAt[0]);
  const enter = ease(u / 0.35), drops = ease(at(T.air - 0.1) / 0.4), steam = ease(at(T.uap) / 0.6), push = ease(at(T.menekan) / 0.5);
  const gauge = ease(at(T.menekan) / 1.6) * 0.45 + ease(at(T.dua - 0.1) / 0.9) * 0.55, open = ease(at(T.tutup) / 0.35), pop = (g: number) => ease((at(T.mengembang - 0.15) - g) / 0.35);
  const fly = (g: number) => clamp((at(T.mengembang) - g) / 1.8);
  const swell = 1 + 0.18 * steam * (1 - open), shake = 6 * push * (1 - open);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#2b2d38" />
      {Array.from({ length: 14 }, (_, i) => <circle key={i} cx={80 + 70 * i} cy={1720 + 30 * Math.sin(i * 1.3)} r={12} fill="#ff8a3d" opacity={0.35 + 0.25 * Math.sin(u * 6 + i)} />)}
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        {/* the drum wall, its lid on the right, the gauge on the top left */}
        <circle cx={CX} cy={CY} r={R + 34} fill="#3b3c46" stroke={INK} strokeWidth={14} />
        <circle cx={CX} cy={CY} r={R} fill={steam > 0.5 ? "#ffe9c4" : "#fdf1d8"} stroke={INK} strokeWidth={10} />
        <circle cx={CX} cy={CY} r={R} fill="#ffffff" opacity={0.45 * steam * (1 - open)} />
        <g transform={`translate(${CX + R + 20} ${CY - 150}) rotate(${-80 * open})`}>
          <rect x={-18} y={0} width={44} height={300} rx={14} fill="#4a4b55" stroke={INK} strokeWidth={10} />
        </g>
        <g transform={`translate(${CX - 300} ${CY - 330})`}>
          <circle r={110} fill="#f7f3e6" stroke={INK} strokeWidth={12} />
          {Array.from({ length: 7 }, (_, i) => { const a = (-210 + 40 * i) * Math.PI / 180; return <line key={i} x1={78 * Math.cos(a)} y1={78 * Math.sin(a)} x2={94 * Math.cos(a)} y2={94 * Math.sin(a)} stroke={INK} strokeWidth={8} strokeLinecap="round" />; })}
          <text y={70} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#e8453c">{Math.round(1 + 11 * gauge * (1 - open))}×</text>
          <line x1={0} y1={0} x2={80 * Math.cos((-210 + 240 * gauge * (1 - open)) * Math.PI / 180)} y2={80 * Math.sin((-210 + 240 * gauge * (1 - open)) * Math.PI / 180)} stroke="#e8453c" strokeWidth={10} strokeLinecap="round" />
          <circle r={14} fill={INK} />
        </g>
        <clipPath id="drum"><circle cx={CX} cy={CY} r={R - 5} /></clipPath>
        <g clipPath="url(#drum)">
          {/* the push arrows from the wall */}
          {push * (1 - open) > 0.02 && Array.from({ length: 8 }, (_, i) => {
            const a = (i / 8) * Math.PI * 2, r0 = R - 20, r1 = R - 20 - 90 * push, x0 = CX + r0 * Math.cos(a), y0 = CY + r0 * Math.sin(a), x1 = CX + r1 * Math.cos(a), y1 = CY + r1 * Math.sin(a);
            return <g key={i} stroke="#e8453c" strokeWidth={14} strokeLinecap="round" opacity={1 - open}><line x1={x0} y1={y0} x2={x1} y2={y1} /><circle cx={x1} cy={y1} r={12} fill="#e8453c" /></g>;
          })}
          {/* the grains: a drop of water inside, turned to steam, then burst into puffed rice that flies out of the opened lid */}
          {GRAINS.map((g, i) => {
            const p = pop(g.d), f = fly(g.d), x = g.x + shake * Math.sin(u * 30 + g.ph) + f * g.fx * 1.4, y = g.y + shake * Math.cos(u * 27 + g.ph) + f * g.fy + 8 * Math.sin(u * 3 + g.ph) * (1 - p);
            return <g key={i} transform={`translate(${x} ${y})`}>
              {p < 1 && <g transform={`rotate(${g.rot + 20 * Math.sin(u * 2 + g.ph)}) scale(${swell * (1 - p)})`}>
                <ellipse rx={46} ry={22} fill="#fbf8ee" stroke={INK} strokeWidth={7} />
                <ellipse cx={-14} cy={-6} rx={14} ry={5} fill="#ffffff" />
                {drops * (1 - steam) > 0.02 && <path d="M 6 -12 Q 18 4 6 12 Q -6 4 6 -12 Z" fill="#3a9ef0" stroke={INK} strokeWidth={3} opacity={drops * (1 - steam)} />}
                {steam > 0.02 && <path d="M -8 8 q 6 -10 12 -2 q 6 8 12 -4" fill="none" stroke="#9aa6b8" strokeWidth={5} strokeLinecap="round" opacity={steam} />}
              </g>}
              {p > 0 && <Puff s={0.4 + 1.0 * p} />}
            </g>;
          })}
        </g>
        <Tag x={540} y={470} text="DALAM TABUNG" k={ease(at(T.dalam) / 0.3) * (1 - ease(at(T.air - 0.3) / 0.2))} />
        <Tag x={540} y={470} text="AIR DI TIAP BUTIR" k={ease(at(T.air) / 0.3) * (1 - ease(at(T.uap - 0.3) / 0.2))} bg="#2f7fd8" />
        <Tag x={540} y={470} text="JADI UAP PANAS" k={ease(at(T.uap) / 0.3) * (1 - ease(at(T.dua - 0.3) / 0.2))} bg="#8a5cd8" />
        <Tag x={540} y={470} text="12× TEKANAN UDARA" k={ease(at(T.dua - 0.1) / 0.3) * (1 - ease(at(T.tutup - 0.3) / 0.2))} bg="#e8453c" />
        <Tag x={540} y={470} text="TUTUP DIBUKA!" k={ease(at(T.tutup) / 0.3) * (1 - ease(at(T.mengembang - 0.3) / 0.2))} bg="#c9a82a" />
        <Tag x={540} y={470} text="UAP MENGEMBANG" k={ease(at(T.mengembang) / 0.3) * (1 - ease(at(T.berondong - 0.4) / 0.2))} bg="#2f9b6a" />
        <Tag x={540} y={470} text="JADI BERONDONG!" k={ease(at(T.berondong - 0.3) / 0.3)} bg="#2f9b6a" />
      </g>
    </svg>
  );
};
