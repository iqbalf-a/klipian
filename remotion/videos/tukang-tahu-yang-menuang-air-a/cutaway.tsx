/* The one explain card (from "protein" to "Tiga ratus potong tahu"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A round magnified view into the soy milk: cream protein beads, each carrying a minus sign, jitter apart; on "saling tolak" red push arrows spring up between neighbours.
   On "Air sisa tahu kemarin" a drop of yellow sour whey falls in from the dipper at the top and spreads; on "Asam meredam tolakan" small yellow plus dots settle on the
   beads, the minus signs fade and the arrows shrink away; on "saling nempel" the beads slide together into one clump; on "jadi tahu" the clump turns into a pale tofu block
   (the true fact: an acid coagulant lowers the milk's pH, neutralising the charges that kept the soy proteins apart, so they aggregate into curd: UNS whey study, Wikipedia Tofu). */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#2a2238";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = INK, fg = "#fff3d6" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 25 - 40} y={-52} width={text.length * 50 + 80} height={104} rx={30} fill={bg} /><text textAnchor="middle" y={26} fontFamily={FONT} fontWeight={900} fontSize={70} fill={fg}>{text}</text></g>
);

const CX = 540, CY = 1010, R = 400;   // the magnified circle
/** the protein beads: a loose spread (apart) and their place in the final clump (together) */
const BEADS = Array.from({ length: 13 }, (_, i) => {
  const a = (i / 13) * Math.PI * 2 + 0.4 * rnd(i + 2), r = i === 0 ? 0 : 140 + 120 * rnd(i + 9);
  const ca = (i / 13) * Math.PI * 2 * 2.3, cr = i === 0 ? 0 : 38 + 52 * Math.sqrt(i / 13);
  return { ax: CX + r * Math.cos(a), ay: CY + r * Math.sin(a), cx: CX + cr * Math.cos(ca), cy: CY + 10 + cr * Math.sin(ca) * 0.85, ph: rnd(i + 30) * 6.28, s: 40 + 10 * rnd(i + 50) };
});
const PAIRS = [[1, 2], [3, 4], [5, 6], [7, 8], [9, 10], [11, 12], [0, 3], [0, 8]] as const;

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - (T.protein - 0.1));
  const enter = ease(u / 0.35), push = ease(at(T.tolak - 0.2) / 0.4), drop = clamp(at(T.airSisa) / 1.1), sour = ease(at(T.asamW) / 0.8);
  const calm = ease(at(T.meredam) / 1.0), join = ease(at(T.proteinnya + 0.2) / 1.6), tofu = ease(at(T.jadiTahu - 0.3) / 0.6);
  const arrows = push * (1 - calm);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#fff3dc" />
      {Array.from({ length: 12 }, (_, i) => <circle key={i} cx={90 + 90 * i} cy={1700 + 40 * Math.sin(i)} r={10} fill="#f6e2b8" />)}
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        {/* the dipper at the top edge that lets the sour drop fall in */}
        <g transform={`translate(${CX + 150} ${CY - R - 120}) rotate(${-35 * ease(at(T.airSisa - 0.4) / 0.4)})`} opacity={ease(at(T.airSisa - 0.5) / 0.3) * (1 - ease(at(T.meredam) / 0.4))}>
          <rect x={20} y={-12} width={200} height={24} rx={12} fill="#ff6f9e" stroke={INK} strokeWidth={8} />
          <path d="M -70 -40 L 30 -40 L 20 50 Q -20 70 -60 50 Z" fill="#ff6f9e" stroke={INK} strokeWidth={9} />
        </g>
        {/* the magnified milk */}
        <circle cx={CX} cy={CY} r={R} fill="#fbf1d6" stroke={INK} strokeWidth={14} />
        <circle cx={CX} cy={CY} r={R} fill="#e8d36a" opacity={0.55 * sour} />
        <clipPath id="lens"><circle cx={CX} cy={CY} r={R - 7} /></clipPath>
        <g clipPath="url(#lens)">
          {/* the falling drop and its spreading ring */}
          {drop > 0 && drop < 1 && <circle cx={CX + 60} cy={CY - R - 40 + (R + 60) * Math.min(1, drop * 1.8)} r={drop < 0.55 ? 34 : 34 + 300 * (drop - 0.55)} fill={drop < 0.55 ? "#e2cc5e" : "none"} stroke="#d1b640" strokeWidth={drop < 0.55 ? 6 : 10 * (1 - drop)} opacity={drop < 0.55 ? 1 : 1 - drop} />}
          {/* the push arrows between neighbours */}
          {arrows > 0.02 && PAIRS.map(([a, b], i) => {
            const A = BEADS[a], B = BEADS[b], mx = (A.ax + B.ax) / 2, my = (A.ay + B.ay) / 2, dx = B.ax - A.ax, dy = B.ay - A.ay, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, h = 34 * arrows;
            return <g key={i} stroke="#e8453c" strokeWidth={9} strokeLinecap="round" fill="#e8453c">
              <line x1={mx - ux * h} y1={my - uy * h} x2={mx + ux * h} y2={my + uy * h} />
              <path d={`M ${mx + ux * (h + 16)} ${my + uy * (h + 16)} l ${-ux * 18 - uy * 12} ${-uy * 18 + ux * 12} l ${uy * 24} ${-ux * 24} Z`} />
              <path d={`M ${mx - ux * (h + 16)} ${my - uy * (h + 16)} l ${ux * 18 - uy * 12} ${uy * 18 + ux * 12} l ${uy * 24} ${-ux * 24} Z`} />
            </g>;
          })}
          {/* the protein beads */}
          {BEADS.map((b, i) => {
            const jit = 9 * (1 - join), x = b.ax + (b.cx - b.ax) * join + jit * Math.sin(u * 5 + b.ph), y = b.ay + (b.cy - b.ay) * join + jit * Math.cos(u * 4.3 + b.ph);
            const minus = 1 - calm, plus = clamp(sour * 1.5 - rnd(i + 90) * 0.5) * (1 - tofu);
            return <g key={i} opacity={1 - tofu}>
              <circle cx={x} cy={y} r={b.s} fill="#fffaf0" stroke={INK} strokeWidth={8} />
              <circle cx={x - b.s * 0.35} cy={y - b.s * 0.35} r={b.s * 0.22} fill="#ffffff" />
              {minus > 0.02 && <rect x={x - 16} y={y - 5} width={32} height={10} rx={5} fill="#2f7fd8" opacity={minus} />}
              {plus > 0.02 && <g transform={`translate(${x + b.s * 0.7} ${y - b.s * 0.7}) scale(${plus})`}><circle r={17} fill="#ffd447" stroke={INK} strokeWidth={5} /><path d="M -8 0 H 8 M 0 -8 V 8" stroke={INK} strokeWidth={5} strokeLinecap="round" /></g>}
            </g>;
          })}
          {/* the tofu block the clump becomes */}
          {tofu > 0 && <g transform={`translate(${CX} ${CY + 10}) scale(${0.7 + 0.3 * tofu})`} opacity={tofu}>
            <rect x={-170} y={-130} width={340} height={260} rx={40} fill="#f7eed2" stroke={INK} strokeWidth={12} />
            <rect x={-150} y={-112} width={300} height={70} rx={26} fill="#fffaf0" />
            {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-110 + 55 * (i % 5)} cy={10 + 50 * Math.floor(i / 5)} r={7} fill="#e9dcb4" />)}
          </g>}
        </g>
        <Tag x={540} y={470} text="PROTEIN KEDELAI" k={ease(at(T.protein) / 0.3) * (1 - ease(at(T.tolak - 0.3) / 0.2))} />
        <Tag x={540} y={470} text="SALING TOLAK" k={ease(at(T.tolak - 0.2) / 0.3) * (1 - ease(at(T.airSisa - 0.2) / 0.2))} bg="#e8453c" />
        <Tag x={540} y={470} text="AIR ASAM" k={ease(at(T.airSisa) / 0.3) * (1 - ease(at(T.meredam - 0.2) / 0.2))} bg="#c9a82a" />
        <Tag x={540} y={470} text="TOLAKAN REDAM" k={ease(at(T.meredam) / 0.3) * (1 - ease(at(T.proteinnya - 0.2) / 0.2))} bg="#2f7fd8" />
        <Tag x={540} y={470} text="SALING NEMPEL" k={ease(at(T.proteinnya) / 0.3) * (1 - ease(at(T.jadiTahu - 0.4) / 0.2))} bg="#2f9b6a" />
        <Tag x={540} y={470} text="JADI TAHU!" k={ease(at(T.jadiTahu - 0.3) / 0.3)} bg="#2f9b6a" />
      </g>
    </svg>
  );
};
