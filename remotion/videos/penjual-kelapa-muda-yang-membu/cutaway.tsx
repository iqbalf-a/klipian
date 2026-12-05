/* The one explain card (from "Air" to "Kelapa Gilang ludes"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A coconut cut in half under a wet sack, the sack's weave holding blue water drops. On "menguap" the drops rise off the top as vapour puffs; on "mencuri panas" small red heat
   dots leave the coconut, travel up through the sack and ride away on the puffs, and the coconut's colour turns from warm to cool. On "Peneliti MIT" a lab tag; on "delapan
   derajat" a thermometer beside it sinks and the pill "8°C+" lands (MIT D-Lab: simple evaporative coolers dropped the temperature by more than 8 degrees Celsius in the field). */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const mixHex = (a: string, b: string, u: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(",")})`; };
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = "#2b2d3c", fg = "#fff3d6" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 22 - 30} y={-52} width={text.length * 44 + 60} height={104} rx={30} fill={bg} /><text textAnchor="middle" y={26} fontFamily={FONT} fontWeight={900} fontSize={70} fill={fg}>{text}</text></g>
);

const CX = 500, CY = 1080;   // the coconut's centre
const DROPS = Array.from({ length: 22 }, (_, i) => ({ a: Math.PI * (0.08 + 0.84 * rnd(i + 1)), r: 318 + 18 * rnd(i + 40), ph: rnd(i + 80) * 6.28 }));
const HEAT = Array.from({ length: 16 }, (_, i) => ({ x: (rnd(i + 120) - 0.5) * 300, y: (rnd(i + 160) - 0.5) * 220, d: rnd(i + 200) }));

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - (T.air - 0.1));
  const enter = ease(u / 0.35), up = ease(at(T.menguap) / 1.0), steal = ease(at(T.mencuri) / 2.2), cool = ease(at(T.panas) / 3.0);
  const lab = ease(at(T.peneliti) / 0.35), therm = ease(at(T.delapan - 0.6) / 1.2), pill = ease(at(T.delapan) / 0.25);
  const nut = mixHex("#f4a04a", "#7fc8f0", cool);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#dff4e4" />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={0} y={i * 200 + 60} width={1080} height={14} fill="#cdebd5" />)}
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        {/* the bench and the coconut cut in half: husk, shell, white flesh, water inside */}
        <rect x={120} y={1330} width={760} height={46} rx={14} fill="#e9a85a" stroke="#2a2238" strokeWidth={10} />
        <ellipse cx={CX} cy={CY} rx={250} ry={262} fill="#5cb83a" stroke="#2a2238" strokeWidth={12} />
        <ellipse cx={CX} cy={CY + 8} rx={186} ry={196} fill="#8a5a2b" />
        <ellipse cx={CX} cy={CY + 8} rx={168} ry={178} fill="#fdfbf3" />
        <ellipse cx={CX} cy={CY + 14} rx={140} ry={148} fill={nut} />
        {/* the heat inside: red dots that leave upward on "mencuri panas" */}
        {HEAT.map((h, i) => {
          const k = clamp(steal * 1.6 - h.d * 0.6), x = CX + h.x * (1 - 0.3 * k) + 10 * Math.sin(u * 3 + i), y = CY + h.y - 560 * k * k;
          return k < 1 ? <circle key={i} cx={x} cy={y} r={15 - 6 * k} fill="#ff4a3a" stroke="#2a2238" strokeWidth={3} opacity={1 - k} /> : null;
        })}
        {/* the wet sack: a thick arc of woven jute over the coconut, water drops held in the weave */}
        <path d={`M ${CX - 330} ${CY + 250} A 330 345 0 0 1 ${CX + 330} ${CY + 250}`} fill="none" stroke="#7a5532" strokeWidth={70} strokeLinecap="round" />
        {Array.from({ length: 18 }, (_, i) => { const a = Math.PI * (0.02 + 0.96 * (i / 17)); return <line key={i} x1={CX - 300 * Math.cos(a)} y1={CY + 250 - 315 * Math.sin(a)} x2={CX - 360 * Math.cos(a)} y2={CY + 250 - 376 * Math.sin(a)} stroke="#a07a52" strokeWidth={8} />; })}
        {DROPS.map((d, i) => {
          const bx = CX - d.r * Math.cos(d.a), by = CY + 250 - d.r * 1.04 * Math.sin(d.a), k = clamp(up * 1.4 - rnd(i + 300) * 0.4);
          return <g key={i}>
            {k < 1 && <circle cx={bx} cy={by} r={13 * (1 - k)} fill="#4fb3f0" stroke="#2a2238" strokeWidth={3} />}
            {k > 0 && <circle cx={bx + 30 * Math.sin(u * 2 + d.ph)} cy={by - 90 - 380 * ((u * 0.35 + rnd(i + 9)) % 1) * k} r={26 * k} fill="#ffffff" opacity={0.75 * k} />}
          </g>;
        })}
        <Tag x={540} y={500} text="AIR MENGUAP" k={ease(at(T.menguap) / 0.3) * (1 - ease(at(T.mencuri - 0.2) / 0.2))} bg="#2f7fd8" />
        <Tag x={540} y={500} text="PANAS IKUT PERGI" k={ease(at(T.mencuri) / 0.3) * (1 - ease(at(T.peneliti - 0.2) / 0.2))} bg="#e8453c" />
        <Tag x={540} y={500} text="UJI MIT D-LAB" k={lab} />
        {/* the thermometer: the red column sinks */}
        <g opacity={therm}>
          <rect x={880} y={760} width={70} height={480} rx={35} fill="#fdfbf3" stroke="#2a2238" strokeWidth={10} />
          <circle cx={915} cy={1270} r={62} fill="#ff4a3a" stroke="#2a2238" strokeWidth={10} />
          <rect x={897} y={800 + 300 * therm} width={36} height={440 - 300 * therm} rx={18} fill="#ff4a3a" />
        </g>
      </g>
      {pill > 0 && <g transform={`translate(540 1560) scale(${0.6 + 0.4 * pill})`} opacity={pill}><rect x={-230} y={-80} width={460} height={160} rx={44} fill="#ffd447" stroke="#000" strokeWidth={10} /><text textAnchor="middle" y={44} fontFamily={FONT} fontWeight={900} fontSize={120} fill="#000">8°C+</text></g>}
    </svg>
  );
};
