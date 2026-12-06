/* The one explain card (from "Rahasianya" to "Proyek"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A round magnified view into fresh concrete: grey cement grains among sand. On "bereaksi dengan air" blue drops seep in and every grain grows white crystal
   needles that knit the grains together; on "airnya menguap" the drops rise out as vapour and the needles stop growing; on "menyusut dan retak" red arrows squeeze
   the view and a crack runs through it; on "Beton kering ... separuh" the view gives way to two strength bars: the dried slab stops at half, the wet-cured one
   fills to the top on "dibasahi". (The true fact: cement hardens by hydration, a reaction with water; water lost early stops it, the concrete shrinks and cracks,
   and air-dried concrete reaches about 50 % of the strength of moist-cured: Penn State CE 584 on curing; NRMCA CIP 11.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1a1c24";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 24 - 40} y={-52} width={text.length * 48 + 80} height={104} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={25} fontFamily={FONT} fontWeight={900} fontSize={66} fill={fg}>{text}</text></g>
);

const CX = 540, CY = 1010, R = 390;
/** a grain: an irregular polygon round (x, y) */
const grainPath = (r: number, seed: number) => Array.from({ length: 9 }, (_, i) => { const a = (i / 9) * Math.PI * 2, k = r * (0.75 + 0.4 * rnd(seed * 13 + i)); return `${(k * Math.cos(a)).toFixed(1)},${(k * Math.sin(a)).toFixed(1)}`; }).join(" ");
const CEMENT = Array.from({ length: 22 }, (_, i) => { const a = 6.28 * rnd(i + 3), r = 40 + 300 * Math.sqrt(rnd(i + 11)); return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), r: 22 + 14 * rnd(i + 5), seed: i, ph: 6.28 * rnd(i + 7) }; });
const SAND = Array.from({ length: 9 }, (_, i) => { const a = 6.28 * rnd(i + 40), r = 80 + 260 * Math.sqrt(rnd(i + 50)); return { x: CX + r * Math.cos(a), y: CY + r * Math.sin(a), r: 48 + 20 * rnd(i + 60), seed: 100 + i }; });
const DROPS = Array.from({ length: 16 }, (_, i) => ({ x: CX - 300 + 600 * rnd(i + 70), y: CY - 280 + 560 * rnd(i + 80), d: 0.5 * rnd(i + 90) }));
const CRACK = "M 250 760 L 360 860 L 330 940 L 470 1010 L 440 1100 L 590 1150 L 570 1240 L 700 1300 L 760 1390";

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - cutawayAt[0]);
  const enter = ease(u / 0.35), wet = ease(at(T.bereaksi - 0.1) / 0.6), grow = ease(at(T.bereaksi) / 1.6) * (1 - 0.0), dry = ease(at(T.menguap - 0.2) / 0.8);
  const needles = Math.min(grow, 0.35 + 0.65 * (1 - dry) * grow + 0.0) * (at(T.menguap) > 0 ? 1 : 1);
  const squeeze = ease(at(T.menyusut) / 0.6), crack = ease(at(T.retakC - 0.15) / 0.5), bars = ease(at(T.betonK - 0.15) / 0.4);
  const half = ease(at(T.betonK + 0.1) / 1.0) * 0.5, full = 0.5 * ease(at(T.betonK + 0.1) / 1.0) + 0.5 * ease(at(T.dibasahi - 0.1) / 0.6);
  const lens = 1 - bars, sq = 1 - 0.06 * squeeze;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#26313b" />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={i * 90} y={1690 + 20 * (i % 2)} width={84} height={40} rx={6} fill="#cf5f3e" opacity={0.35} />)}
      {/* the magnified view into the slab */}
      {lens > 0.01 && <g opacity={enter * lens} transform={`translate(${CX} ${CY}) scale(${(0.94 + 0.06 * enter) * sq}) translate(${-CX} ${-CY})`}>
        <circle cx={CX} cy={CY} r={R + 30} fill="#5d646e" stroke={INK} strokeWidth={14} />
        <circle cx={CX} cy={CY} r={R} fill={`rgb(${Math.round(150 - 50 * wet * (1 - dry))},${Math.round(156 - 46 * wet * (1 - dry))},${Math.round(164 - 30 * wet * (1 - dry))})`} stroke={INK} strokeWidth={10} />
        <clipPath id="slab"><circle cx={CX} cy={CY} r={R - 5} /></clipPath>
        <g clipPath="url(#slab)">
          {SAND.map((s) => <polygon key={s.seed} points={grainPath(s.r, s.seed)} transform={`translate(${s.x} ${s.y})`} fill="#e8cf96" stroke={INK} strokeWidth={6} />)}
          {/* the crystal needles: from every cement grain toward its neighbours */}
          {needles > 0.01 && CEMENT.map((g, i) => Array.from({ length: 6 }, (_, k) => {
            const a = g.ph + (k / 6) * Math.PI * 2, L = (30 + 40 * rnd(i * 7 + k)) * needles;
            return <line key={`${i}-${k}`} x1={g.x} y1={g.y} x2={g.x + (g.r + L) * Math.cos(a)} y2={g.y + (g.r + L) * Math.sin(a)} stroke={dry > 0.5 ? "#c9d3de" : "#ffffff"} strokeWidth={6} strokeLinecap="round" />;
          }))}
          {CEMENT.map((g) => <polygon key={g.seed} points={grainPath(g.r, g.seed)} transform={`translate(${g.x + 4 * Math.sin(u * 2 + g.ph)} ${g.y})`} fill="#7f8792" stroke={INK} strokeWidth={6} />)}
          {/* the water: drops seep in, then rise out as vapour */}
          {DROPS.map((d, i) => {
            const k = ease((at(T.bereaksi - 0.2) - d.d) / 0.5), up = ease((at(T.menguap - 0.3) - d.d) / 0.9), y = d.y - 60 * (1 - k) - 520 * up, o = k * (1 - up);
            return o <= 0.01 ? null : <path key={i} d={`M ${d.x} ${y - 22} Q ${d.x + 16} ${y + 2} ${d.x} ${y + 14} Q ${d.x - 16} ${y + 2} ${d.x} ${y - 22} Z`} fill="#3aa0f0" stroke={INK} strokeWidth={4} opacity={o} />;
          })}
          {dry > 0.02 && DROPS.slice(0, 8).map((d, i) => { const y = d.y - 200 * dry - 40 * i % 3; return <path key={`v${i}`} d={`M ${d.x - 20} ${y} q 10 -16 20 0 q 10 16 20 0`} fill="none" stroke="#e8f4ff" strokeWidth={7} strokeLinecap="round" opacity={0.8 * dry * (1 - squeeze * 0.5)} />; })}
          {crack > 0 && <path d={CRACK} fill="none" stroke={INK} strokeWidth={16} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={1 - crack} />}
        </g>
        {/* the squeeze: red arrows from the rim inward */}
        {squeeze > 0.02 && Array.from({ length: 8 }, (_, i) => {
          const a = (i / 8) * Math.PI * 2 + 0.2, r0 = R + 110, r1 = R + 110 - 80 * squeeze, x0 = CX + r0 * Math.cos(a), y0 = CY + r0 * Math.sin(a), x1 = CX + r1 * Math.cos(a), y1 = CY + r1 * Math.sin(a);
          return <g key={i} opacity={squeeze}><line x1={x0} y1={y0} x2={x1} y2={y1} stroke="#e8453c" strokeWidth={16} strokeLinecap="round" /><circle cx={x1} cy={y1} r={14} fill="#e8453c" /></g>;
        })}
      </g>}
      {/* the two strength bars */}
      {bars > 0.01 && <g opacity={bars} transform={`translate(0 ${60 * (1 - bars)})`}>
        {[{ x: 300, k: half, c: "#f2a23a", label: "KERING" }, { x: 780, k: full, c: "#3aa0f0", label: "DIBASAHI" }].map((b) => (
          <g key={b.label}>
            <rect x={b.x - 130} y={700} width={260} height={760} rx={30} fill="#3a4550" stroke={INK} strokeWidth={12} />
            <rect x={b.x - 112} y={718 + 724 * (1 - b.k)} width={224} height={724 * b.k} rx={20} fill={b.c} />
            <text x={b.x} y={1550} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={66} fill="#fff6dc">{b.label}</text>
            <text x={b.x} y={700 + 724 * (1 - b.k) - 20} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={84} fill="#ffffff" stroke={INK} strokeWidth={4} paintOrder="stroke">{Math.round(b.k * 100)}%</text>
          </g>
        ))}
        <line x1={150} y1={1080} x2={930} y2={1080} stroke="#ffffff" strokeWidth={6} strokeDasharray="22 16" opacity={ease(at(T.separuh) / 0.3)} />
      </g>}
      <Tag x={540} y={470} text="RAHASIANYA" k={ease(u / 0.3) * (1 - ease(at(T.semen - 0.3) / 0.2))} />
      <Tag x={540} y={470} text="BUKAN KARENA KERING" k={ease(at(T.semen) / 0.3) * (1 - ease(at(T.bereaksi - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={470} text="BEREAKSI DENGAN AIR" k={ease(at(T.bereaksi) / 0.3) * (1 - ease(at(T.kalau - 0.2) / 0.2))} bg="#2f7fd8" />
      <Tag x={540} y={470} text="AIRNYA MENGUAP" k={ease(at(T.kalau) / 0.3) * (1 - ease(at(T.menyusut - 0.3) / 0.2))} bg="#f2a23a" />
      <Tag x={540} y={470} text="MENYUSUT, RETAK" k={ease(at(T.menyusut) / 0.3) * (1 - ease(at(T.betonK - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={470} text="CUMA SEPARUH KUAT" k={ease(at(T.separuh - 0.1) / 0.3)} bg="#2f9b6a" />
    </svg>
  );
};
