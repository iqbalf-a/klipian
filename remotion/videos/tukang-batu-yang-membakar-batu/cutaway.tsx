/* The one explain card (from "Rahasianya" to "Dinding kolam segaran"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds
   `u` into the card. A raw brick over a fire with a thermometer beside it, and a magnifier on the brick's inside: clay grains with water between and inside
   them. On "Rahasianya, api" the flames come up; on "Di atas 550 derajat" the thermometer climbs to 550 and the brick turns orange; on "air ... terusir habis"
   the blue drops leave the grains and rise out of the brick as steam; on "Di sekitar 800 derajat" the thermometer climbs to 800, the brick turns red; on
   "butirannya melebur di permukaan dan menyatu" the grains' rims glow and swell into each other (necks between them); on "seperti dilas" sparks fly at the
   joins; on "Tanah jadi batu" the grains are one red mass and the stamp lands. (The true fact: above about 550 degrees the clay minerals lose their bound
   water (dehydroxylation); at about 800 degrees, the heat of a traditional clamp, the grains fuse where they touch (sintering), and the fired brick no longer
   softens in water: sources in the story's claims.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1b1d22";
const lerpC = (a: string, b: string, u: number) => { const p = (c: string, i: number) => parseInt(c.slice(1 + 2 * i, 3 + 2 * i), 16); return `rgb(${[0, 1, 2].map((i) => Math.round(p(a, i) + (p(b, i) - p(a, i)) * clamp(u))).join(",")})`; };
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; fs?: number }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc", fs = 64 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * fs * 0.36 - 40} y={-fs * 0.8} width={text.length * fs * 0.72 + 80} height={fs * 1.6} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={fs * 0.37} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>
);
/** a flame tongue at (x, y), height h, flickering by `f` */
const Tongue: React.FC<{ x: number; y: number; h: number; w: number; f: number; c: string }> = ({ x, y, h, w, f, c }) => (
  <path d={`M ${x - w} ${y} Q ${x - w * 0.9} ${y - h * 0.5} ${x + w * 0.15 * f} ${y - h} Q ${x + w * 0.9} ${y - h * 0.5} ${x + w} ${y} Z`} fill={c} stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);

// the brick, the thermometer, the magnifier
const BX = 600, BY = 640, BW = 600, BH = 280;
const TX = 150, T_TOP = 380, T_BOT = 1180;
const LX = 600, LY = 1380, LR = 340;
/** the grains in the magnifier: a loose hex pack; the water drops sit in the gaps */
const GRAINS = Array.from({ length: 19 }, (_, i) => { const row = Math.floor(i / 5) - 2, col = (i % 5) - 2 + (row % 2 ? 0.5 : 0); return { x: LX + col * 128 + 10 * (rnd(i) - 0.5), y: LY + row * 112 + 10 * (rnd(i + 3) - 0.5), r: 46 + 8 * rnd(i + 5) }; })
  .filter((g) => Math.hypot(g.x - LX, g.y - LY) < LR - 40);
const DROPS = Array.from({ length: 16 }, (_, i) => { const g = GRAINS[i % GRAINS.length], a = rnd(i + 11) * Math.PI * 2; return { x: g.x + Math.cos(a) * (g.r + 14), y: g.y + Math.sin(a) * (g.r + 14) }; });

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const t = cutawayAt[0] + u, at = (x: number) => t - x;
  const enter = ease(u / 0.35), fire = ease(at(T.rahasia) / 0.6);
  const temp = 25 + 525 * ease(at(T.n550) / 0.9) + 250 * ease(at(T.n800) / 0.9);
  const out = ease(at(T.terusir - 0.2) / 1.4), fuse = ease(at(T.butiran) / 1.6), weld = at(T.dilas) > 0 && at(T.tanah2) < 0, stone = ease(at(T.tanah2) / 0.5);
  const brickC = temp < 550 ? lerpC("#cfa77c", "#d98a4a", (temp - 25) / 525) : lerpC("#d98a4a", "#c4492c", (temp - 550) / 250);
  const fill = (temp - 25) / 875;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#fbeedd" />
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        {/* the fire under the brick */}
        {fire > 0 && <g opacity={fire}>
          {Array.from({ length: 7 }, (_, i) => <Tongue key={i} x={BX - 270 + i * 90} y={BY + BH / 2 + 190} h={(130 + 60 * Math.sin(t * 7 + i * 1.3)) * fire * (0.7 + 0.5 * (temp / 800))} w={52} f={Math.sin(t * 11 + i)} c={i % 2 ? "#ff7a1a" : "#ffb020"} />)}
          {Array.from({ length: 5 }, (_, i) => <Tongue key={i} x={BX - 220 + i * 110} y={BY + BH / 2 + 190} h={(70 + 30 * Math.sin(t * 9 + i)) * fire} w={30} f={Math.sin(t * 13 + i)} c="#ffe45a" />)}
        </g>}
        {/* the brick, its colour from the heat */}
        <rect x={BX - BW / 2} y={BY - BH / 2} width={BW} height={BH} rx={24} fill={brickC} stroke={INK} strokeWidth={8} />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={BX - 240 + 60 * i} cy={BY - 60 + 90 * (i % 3) - 40 * ((i % 2))} r={8} fill={INK} opacity={0.12} />)}
        {/* the steam leaving the brick on "terusir" */}
        {out > 0 && Array.from({ length: 12 }, (_, i) => { const ph = ((at(T.terusir - 0.2) * 0.6 + i / 12) % 1), y = BY - BH / 2 - 20 - ph * 260, a = (1 - ph) * (1 - ease(at(T.n800 + 1.0) / 0.6));
          return <circle key={i} cx={BX - 240 + 44 * i + 20 * Math.sin(ph * 6 + i)} cy={y} r={14 + 22 * ph} fill="#ffffff" stroke="#9bb7d8" strokeWidth={4} opacity={a * out} />; })}
        {/* the thermometer */}
        <rect x={TX - 30} y={T_TOP} width={60} height={T_BOT - T_TOP} rx={30} fill="#ffffff" stroke={INK} strokeWidth={7} />
        <rect x={TX - 16} y={T_BOT - (T_BOT - T_TOP - 30) * clamp(fill)} width={32} height={(T_BOT - T_TOP - 30) * clamp(fill)} rx={16} fill="#e8453c" />
        <circle cx={TX} cy={T_BOT + 40} r={58} fill="#e8453c" stroke={INK} strokeWidth={7} />
        {[[550, "550°C"], [800, "800°C"]].map(([v, s]) => { const y = T_BOT - (T_BOT - T_TOP - 30) * (((v as number) - 25) / 875); const on = temp >= (v as number) - 2;
          return <g key={s as string}><line x1={TX + 30} y1={y} x2={TX + 70} y2={y} stroke={INK} strokeWidth={6} /><text x={TX + 80} y={y + 16} fontFamily={FONT} fontWeight={900} fontSize={46} fill={on ? "#e8453c" : "#9a8f80"}>{s as string}</text></g>; })}
        <text x={TX} y={T_BOT + 56} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={40} fill="#ffffff">{Math.round(temp)}</text>
        {/* the magnifier on the brick's inside */}
        <line x1={BX + 120} y1={BY + BH / 2} x2={LX + 180} y2={LY - LR + 30} stroke={INK} strokeWidth={6} strokeDasharray="16 12" />
        <circle cx={BX + 120} cy={BY + 40} r={50} fill="none" stroke={INK} strokeWidth={6} />
        <clipPath id="bata-lens"><circle cx={LX} cy={LY} r={LR} /></clipPath>
        <circle cx={LX} cy={LY} r={LR} fill={lerpC("#f3dcc0", "#e9a07a", fuse)} />
        <g clipPath="url(#bata-lens)">
          {stone > 0 && <rect x={LX - LR} y={LY - LR} width={LR * 2} height={LR * 2} fill="#c4492c" opacity={stone} />}
          {GRAINS.map((g, i) => <circle key={i} cx={g.x} cy={g.y} r={g.r * (1 + 0.32 * fuse)} fill={lerpC("#cfa77c", "#c4492c", Math.max(fuse * 0.6, (temp - 25) / 1100))} stroke={fuse > 0 ? lerpC("#1b1d22", "#ff9a3a", fuse) : INK} strokeWidth={6 - 4 * stone} opacity={1 - 0.5 * stone} />)}
          {fuse > 0 && GRAINS.flatMap((a, i) => GRAINS.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 140).map((b, j) => <line key={`${i}-${j}`} x1={a.x} y1={a.y} x2={b.x} y2={b.y} stroke="#ff9a3a" strokeWidth={30 * fuse} strokeLinecap="round" opacity={0.75 * (1 - stone)} />))}
          {/* the water drops in the gaps and inside the grains, leaving on "terusir" */}
          {DROPS.map((d, i) => { const k = ease((out * 1.3) - (i / DROPS.length) * 0.3); return k >= 1 ? null :
            <path key={i} d={`M ${d.x} ${d.y - 18 - k * 260} q 14 18 0 30 q -14 -12 0 -30 Z`} fill="#4aa3ff" stroke={INK} strokeWidth={3} opacity={1 - k} />; })}
          {weld && GRAINS.flatMap((a, i) => GRAINS.slice(i + 1).filter((b) => Math.hypot(a.x - b.x, a.y - b.y) < 140).slice(0, 1).map((b, j) => {
            const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2, ph = (at(T.dilas) * 3 + i * 0.13) % 1;
            return <g key={`s${i}-${j}`}>{Array.from({ length: 5 }, (_, k) => { const ang = (k / 5) * Math.PI * 2 + i, r = 10 + 50 * ph; return <line key={k} x1={mx + Math.cos(ang) * r} y1={my + Math.sin(ang) * r} x2={mx + Math.cos(ang) * (r + 18)} y2={my + Math.sin(ang) * (r + 18)} stroke="#fff27a" strokeWidth={6} strokeLinecap="round" opacity={1 - ph} />; })}</g>;
          }))}
        </g>
        <circle cx={LX} cy={LY} r={LR} fill="none" stroke={INK} strokeWidth={10} />
        {stone > 0 && <g transform={`translate(${LX} ${LY}) rotate(-10) scale(${0.6 + 0.4 * stone})`} opacity={stone}><rect x={-190} y={-62} width={380} height={124} rx={18} fill="none" stroke="#ffffff" strokeWidth={12} /><text textAnchor="middle" y={34} fontFamily={FONT} fontWeight={900} fontSize={96} fill="#ffffff">BATU</text></g>}
        <Tag x={LX - 210} y={LY + LR + 20} text="AIR" k={ease(at(T.air) / 0.3) * (1 - ease(at(T.n800 - 0.3) / 0.2))} bg="#4aa3ff" fs={48} />
        <Tag x={LX + 190} y={LY + LR + 20} text="BUTIR TANAH" k={ease(u / 0.6)} bg="#ffffff" fg={INK} fs={44} />
      </g>
      <Tag x={540} y={150} text="RAHASIANYA: API" k={ease(u / 0.3) * (1 - ease(at(T.n550 - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={150} text="550°C: AIR KELUAR" k={ease(at(T.n550) / 0.3) * (1 - ease(at(T.n800 - 0.3) / 0.2))} bg="#2f6fd8" />
      <Tag x={540} y={150} text="800°C: BUTIR MENYATU" k={ease(at(T.n800) / 0.3) * (1 - ease(at(T.tanah2 - 0.3) / 0.2))} bg="#e0a020" />
      <Tag x={540} y={150} text="TANAH JADI BATU" k={ease(at(T.tanah2) / 0.3)} bg="#c4492c" />
    </svg>
  );
};
