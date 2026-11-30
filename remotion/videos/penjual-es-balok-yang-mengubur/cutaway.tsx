/* The explain beat (41.28 to 49.44 s): a cut-away of the bin. No people (B77 c). Heat dots fall from the top, slow down in the sawdust band and never reach the ice;
   the air pockets pop in on "udara" (43.34 s); in the lens a heat dot circles inside one tiny pocket on "berputar" (47.86 s). A pure function of the seconds `u` into the beat. */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const X0 = 120, X1 = 960, TOP = 320, BAND0 = 580, BAND1 = 960, BOT = 1180;
const POCKETS = Array.from({ length: 34 }, (_, i) => ({ x: X0 + 40 + rnd(i * 3 + 1) * (X1 - X0 - 80), y: BAND0 + 36 + rnd(i * 3 + 2) * (BAND1 - BAND0 - 72), r: 13 + rnd(i * 3 + 3) * 13 }));
const GRAINS = Array.from({ length: 190 }, (_, i) => ({ x: X0 + rnd(i + 400) * (X1 - X0), y: BAND0 + rnd(i + 800) * (BAND1 - BAND0), a: rnd(i + 1200) * 180, w: 14 + rnd(i + 1600) * 18, c: ["#a8763a", "#c79a5c", "#8e5f2a", "#d9b27a"][i % 4] }));
const DOTS = Array.from({ length: 9 }, (_, i) => ({ x: X0 + 70 + (i / 8) * (X1 - X0 - 140), d: i * 0.22, s: 0.7 + rnd(i) * 0.6 }));

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const enter = ease(u / 0.4), pop = (i: number) => ease((u - 1.4 - (i / POCKETS.length) * 0.9) / 0.3), lens = ease((u - 5.8) / 0.4), lensEnd = ease((u - 7.0) / 0.4);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <defs>
        <linearGradient id="cbg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#ffe9c2" /><stop offset="1" stopColor="#ffc97a" /></linearGradient>
        <linearGradient id="cice" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#d6f2ff" /><stop offset="1" stopColor="#8fd0f0" /></linearGradient>
        <clipPath id="cband"><rect x={X0} y={BAND0} width={X1 - X0} height={BAND1 - BAND0} /></clipPath>
        <clipPath id="clens"><circle cx={540} cy={1610} r={150} /></clipPath>
      </defs>
      <rect width={1080} height={1920} fill="url(#cbg)" />
      <g transform={`translate(540 750) scale(${0.94 + 0.06 * enter + 0.012 * u}) translate(-540 -750)`} opacity={enter}>
        <rect x={X0 - 14} y={TOP - 14} width={X1 - X0 + 28} height={BOT - TOP + 28} rx={34} fill="#3b2a1c" />
        <rect x={X0} y={TOP} width={X1 - X0} height={BOT - TOP} rx={22} fill="#bfe6ff" />
        {/* the hot afternoon on top: a sun disc with rays */}
        <circle cx={800} cy={TOP + 90} r={52} fill="#ffd447" />{Array.from({ length: 12 }, (_, i) => <rect key={i} x={800 - 5} y={TOP + 90 - 92} width={10} height={26} rx={5} fill="#ffd447" transform={`rotate(${i * 30 + u * 12} 800 ${TOP + 90})`} />)}
        {/* the sawdust band: grains and the air pockets */}
        <rect x={X0} y={BAND0} width={X1 - X0} height={BAND1 - BAND0} fill="#d9b27a" />
        <g clipPath="url(#cband)">
          {GRAINS.map((g, i) => <rect key={i} x={g.x - g.w / 2} y={g.y - 3} width={g.w} height={6} rx={3} fill={g.c} transform={`rotate(${g.a} ${g.x} ${g.y})`} />)}
          {POCKETS.map((p, i) => { const k = pop(i), wob = 1 + 0.06 * Math.sin(u * 3 + i); return k > 0 && <circle key={i} cx={p.x} cy={p.y} r={p.r * k * wob * (1 + 0.12 * Math.sin(clamp((u - 1.44) * 6, 0, 6.3) * (i % 3 === 0 ? 1 : 0)))} fill="#eef9ff" stroke="#8fd0f0" strokeWidth={4} />; })}
        </g>
        <rect x={X0} y={BAND1} width={X1 - X0} height={BOT - BAND1} fill="url(#cice)" />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={X0 + 90 + i * 200} y={BAND1 + 38 + (i % 2) * 40} width={14} height={110} rx={7} fill="#ffffff" opacity={0.7} />)}
        <text x={540} y={BAND1 + 150} textAnchor="middle" fontFamily="Outfit, Arial Black, sans-serif" fontWeight={900} fontSize={80} fill="#2f7fd8" opacity={0.9}>ES</text>
        {/* the heat dots: fall, slow down in the band, fade before the ice */}
        {u > 2.3 && DOTS.map((d, i) => {
          const s = Math.max(0, u - 2.3 - d.d), fall = clamp(s / 0.9), y = TOP + 40 + (BAND0 - TOP - 40) * fall + (s > 0.9 ? 190 * (1 - Math.exp(-(s - 0.9) * 0.9)) * d.s : 0), x = d.x + (s > 0.9 ? 46 * Math.sin((s - 0.9) * 3 + i) : 0), a = clamp(1 - (y - 820) / 130);
          return s > 0 && <g key={i} opacity={a}><circle cx={x} cy={y} r={22} fill="#ff5a3c" stroke="#a82a20" strokeWidth={4} /><path d={`M ${x - 7} ${y + 4} q 7 -14 14 0`} stroke="#fff" strokeWidth={4} fill="none" strokeLinecap="round" /></g>;
        })}
        {/* labels, one per spoken noun */}
        {[{ a: 0.2, t: "SERBUK", x: 250, y: BAND0 - 18 }, { a: 1.44, t: "UDARA", x: 800, y: BAND0 - 18 }, { a: 3.2, t: "PANAS", x: 250, y: TOP + 70 }].map((l, i) => { const k = ease((u - l.a) / 0.25); return k > 0 && <g key={i} transform={`translate(${l.x} ${l.y}) scale(${k})`}><rect x={-96} y={-34} width={192} height={68} rx={20} fill="#000" /><text textAnchor="middle" y={20} fontFamily="Outfit, Arial Black, sans-serif" fontWeight={900} fontSize={46} fill="#fff">{l.t}</text></g>; })}
      </g>
      {/* the lens: one tiny pocket, a heat dot that circles inside it and cannot get out */}
      {lens > 0 && <g opacity={lens * (1 - lensEnd)}>
        <circle cx={540} cy={1610} r={158} fill="#3b2a1c" />
        <g clipPath="url(#clens)"><circle cx={540} cy={1610} r={150} fill="#d9b27a" />
          {Array.from({ length: 30 }, (_, i) => <rect key={i} x={400 + rnd(i + 70) * 280} y={1470 + rnd(i + 99) * 280} width={30} height={9} rx={4} fill={["#a8763a", "#c79a5c", "#8e5f2a"][i % 3]} transform={`rotate(${rnd(i + 5) * 180} 540 1610)`} />)}
          <circle cx={540} cy={1610} r={86} fill="#eef9ff" stroke="#8fd0f0" strokeWidth={8} />
          <g transform={`translate(${540 + 44 * Math.cos((u - 6.1) * 4.2)} ${1610 + 44 * Math.sin((u - 6.1) * 4.2)})`}><circle r={20} fill="#ff5a3c" stroke="#a82a20" strokeWidth={4} /></g>
          <circle cx={540} cy={1610} r={44} fill="none" stroke="#ff5a3c" strokeWidth={5} strokeDasharray="12 14" opacity={0.6} transform={`rotate(${(u - 6.1) * 240} 540 1610)`} />
        </g>
      </g>}
    </svg>
  );
};
