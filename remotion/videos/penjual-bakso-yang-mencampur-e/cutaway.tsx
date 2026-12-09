/* The one explain card (from "Rahasianya" to "Kantin"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   Top: a meat grinder seen from the side, its screw turning, meat going in; a thermometer beside it. On "Mesin giling panas" the screw spins and the red climbs;
   on "Es menjaga adonan" ice cubes drop into the hopper and the red falls back. Bottom, under a magnifier: the batter. On "protein keluar" pink protein strands
   grow; on "mengikat air dan lemak" they join into a net that holds blue water drops and yellow fat drops; on "kenyalnya" the net bounces; on "Kepanasan" the
   red jumps up, and on "ikatannya pecah" the net's links snap and the fat runs out. (The true fact: grinding warms the meat; kept cold, the salt-soluble
   protein comes out and binds water and fat into a stable, springy batter; too warm, the emulsion breaks: MJFAS 2023 on buffalo meatballs; NDSU extension.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1b1d22";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 23 - 40} y={-52} width={text.length * 46 + 80} height={104} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={24} fontFamily={FONT} fontWeight={900} fontSize={64} fill={fg}>{text}</text></g>
);

// the net under the magnifier: nodes on a loose grid round (540, 1360)
const NX = 6, NY = 5, CX = 540, CY = 1360;
const NODES = Array.from({ length: NX * NY }, (_, i) => ({ x: CX - 300 + (600 / (NX - 1)) * (i % NX) + 26 * (rnd(i + 3) - 0.5), y: CY - 220 + (440 / (NY - 1)) * Math.floor(i / NX) + 26 * (rnd(i + 7) - 0.5) }));
const LINKS: [number, number, number][] = [];
for (let i = 0; i < NODES.length; i++) { if (i % NX < NX - 1) LINKS.push([i, i + 1, rnd(i + 11)]); if (i + NX < NODES.length) LINKS.push([i, i + NX, rnd(i + 19)]); }
/** a drop in each cell: water (blue) or fat (yellow) */
const DROPS = Array.from({ length: (NX - 1) * (NY - 1) }, (_, k) => { const i = (k % (NX - 1)) + Math.floor(k / (NX - 1)) * NX, a = NODES[i], b = NODES[i + NX + 1]; return { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, fat: rnd(k + 31) > 0.55, d: rnd(k + 37) }; });
const wavy = (x0: number, y0: number, x1: number, y1: number, amp: number, k: number) => {
  const mx = (x0 + x1) / 2 + amp * (y1 - y0) / 120, my = (y0 + y1) / 2 - amp * (x1 - x0) / 120;
  return `M ${x0} ${y0} Q ${mx} ${my} ${x0 + (x1 - x0) * k} ${y0 + (y1 - y0) * k}`;
};

/** the grinder from the side: hopper at (380, 470), barrel from 300 to 760 at y 640, the screw inside, the face plate at the right with the batter coming out */
const Grinder: React.FC<{ spin: number; hot: number; u: number; ice: number }> = ({ spin, hot, u, ice }) => (
  <g>
    <rect x={200} y={690} width={620} height={70} rx={16} fill="#3a3f4a" stroke={INK} strokeWidth={7} />
    <rect x={140} y={560} width={200} height={160} rx={30} fill="#e8eaee" stroke={INK} strokeWidth={7} />
    <path d="M 290 360 L 470 360 L 410 560 L 350 560 Z" fill="#cfd5dd" stroke={INK} strokeWidth={7} strokeLinejoin="round" />
    <rect x={330} y={575} width={450} height={110} rx={22} fill="#cfd5dd" stroke={INK} strokeWidth={7} />
    <clipPath id="bakso-barrel"><rect x={336} y={581} width={438} height={98} rx={18} /></clipPath>
    <g clipPath="url(#bakso-barrel)">
      <rect x={336} y={581} width={438} height={98} fill={`rgb(${200 + 55 * hot} ${190 - 60 * hot} ${190 - 80 * hot})`} />
      {Array.from({ length: 9 }, (_, i) => { const x = 330 + ((i * 55 + spin * 55) % 495); return <path key={i} d={`M ${x} 581 L ${x + 40} 679`} stroke="#8a929c" strokeWidth={16} strokeLinecap="round" />; })}
    </g>
    <rect x={776} y={570} width={22} height={120} rx={6} fill="#9aa3ad" stroke={INK} strokeWidth={6} />
    {Array.from({ length: 4 }, (_, i) => <path key={i} d={`M 800 ${600 + 20 * i} q 30 ${8 + 4 * Math.sin(u * 4 + i)} 60 ${20 + 6 * Math.sin(u * 3 + i)}`} stroke="#e6b2a6" strokeWidth={14} fill="none" strokeLinecap="round" />)}
    {/* the meat going in */}
    {Array.from({ length: 4 }, (_, i) => { const k = ((u * 0.9 + i / 4) % 1), y = 260 + 300 * k; return k > 0.9 ? null : <ellipse key={i} cx={360 + 40 * (i % 2)} cy={y} rx={30} ry={22} fill="#c8474a" stroke={INK} strokeWidth={5} />; })}
    {/* the ice cubes dropped in */}
    {ice > 0 && Array.from({ length: 4 }, (_, i) => { const k = clamp(ice * 1.6 - 0.15 * i), y = 200 + 330 * ease(k); return k >= 1 ? null : <rect key={i} x={330 + 34 * i} y={y} width={44} height={44} rx={8} fill="#d8f1ff" stroke="#2f7fd8" strokeWidth={5} transform={`rotate(${20 * i + 140 * k} ${352 + 34 * i} ${y + 22})`} />; })}
    {/* heat lines over a hot barrel */}
    {hot > 0.3 && Array.from({ length: 3 }, (_, i) => <path key={i} d={`M ${430 + 120 * i} 560 q 14 -24 0 -48 q -14 -24 0 -48`} stroke="#e8453c" strokeWidth={8} fill="none" strokeLinecap="round" opacity={(hot - 0.3) * 1.4 * (0.6 + 0.4 * Math.sin(u * 6 + i))} />)}
  </g>
);
const Thermo: React.FC<{ level: number }> = ({ level }) => (
  <g transform="translate(930 300)">
    <rect x={-34} y={0} width={68} height={460} rx={34} fill="#fffdf4" stroke={INK} strokeWidth={7} />
    <circle cx={0} cy={500} r={62} fill="#e8453c" stroke={INK} strokeWidth={7} />
    <rect x={-16} y={30 + 400 * (1 - level)} width={32} height={430 - 400 * (1 - level)} rx={14} fill="#e8453c" />
    {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={-34} y1={60 + 90 * k} x2={-10} y2={60 + 90 * k} stroke={INK} strokeWidth={5} />)}
  </g>
);

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const t = cutawayAt[0] + u, at = (x: number) => t - x;
  const enter = ease(u / 0.35);
  const hot1 = ease(at(T.mesin2 + 0.2) / 1.2), cold = ease(at(T.es2) / 0.8), hot2 = ease(at(T.kepanasan) / 0.6);
  const level = 0.3 + 0.45 * hot1 - 0.5 * cold + 0.62 * hot2, hot = clamp((level - 0.3) / 0.6);
  const spin = u * (1.2 + 2.2 * hot1);
  const ice = clamp(at(T.es2 - 0.1) / 0.9) * (at(T.es2 - 0.1) < 1.0 ? 1 : 0);
  const lens = ease(at(T.jadi - 0.2) / 0.5);
  const strands = ease(at(T.protein) / 0.8), linked = ease(at(T.mengikat) / 0.7), water = ease(at(T.air) / 0.5), fat = ease(at(T.lemak - 0.2) / 0.5);
  const bounce = t >= T.kenyal ? Math.exp(-(t - T.kenyal) * 2.2) * Math.sin((t - T.kenyal) * 14) : 0;
  const snap = ease(at(T.ikatannya + 0.05) / 0.35), leak = ease(at(T.ikatannya + 0.15) / 0.7);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#fdf0d8" />
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        <g transform={`translate(0 ${-70 * lens})`}>
          <Grinder spin={spin} hot={hot} u={u} ice={ice} />
          <Thermo level={clamp(level, 0.08, 0.98)} />
        </g>
        {/* the magnifier on the batter */}
        {lens > 0 && <g transform={`translate(${CX} ${CY}) scale(${lens}) translate(${-CX} ${-CY})`}>
          <line x1={760} y1={900} x2={700} y2={1020} stroke={INK} strokeWidth={14} strokeLinecap="round" />
          <circle cx={CX} cy={CY} r={372} fill="#f3c9c0" stroke={INK} strokeWidth={14} />
          <clipPath id="bakso-lens"><circle cx={CX} cy={CY} r={362} /></clipPath>
          <g clipPath="url(#bakso-lens)">
            <g transform={`translate(${CX} ${CY}) scale(${1 + 0.06 * bounce} ${1 - 0.1 * bounce}) translate(${-CX} ${-CY})`}>
              {/* the protein strands growing out of each node */}
              {strands > 0 && NODES.map((n, i) => <path key={`s${i}`} d={wavy(n.x, n.y, n.x + 50 * Math.cos(i * 2.1), n.y + 50 * Math.sin(i * 2.1), 18, strands)} stroke="#c2566a" strokeWidth={9} fill="none" strokeLinecap="round" opacity={1 - linked * 0.6} />)}
              {/* the links of the net */}
              {linked > 0 && LINKS.map(([a, b, r], i) => {
                const A = NODES[a], B = NODES[b], broken = r > 0.35 ? snap : 0, k = linked * (1 - broken);
                if (k <= 0.02) return null;
                return <path key={`l${i}`} d={wavy(A.x, A.y, B.x, B.y, 14 * Math.sin(i + u * 2), k)} stroke="#a8364c" strokeWidth={10} fill="none" strokeLinecap="round" />;
              })}
              {/* the drops held in the cells */}
              {DROPS.map((d, i) => {
                const k = d.fat ? fat : water; if (k <= 0) return null;
                const out = d.fat ? leak : 0, y = d.y + 520 * ease(out - 0.3 * d.d), r = (d.fat ? 26 : 22) * ease((k * 1.3) - 0.3 * d.d);
                return r <= 0 ? null : <circle key={`d${i}`} cx={d.x + 6 * Math.sin(u * 2 + i)} cy={y} r={r} fill={d.fat ? "#f6c33a" : "#5fb0f0"} stroke={INK} strokeWidth={4} />;
              })}
              {NODES.map((n, i) => strands > 0 && <circle key={`n${i}`} cx={n.x} cy={n.y} r={11 * strands} fill="#8a2a3e" />)}
            </g>
          </g>
          {/* the legend: water and fat */}
          {water > 0 && <g transform={`translate(170 1790) scale(${water})`}><circle r={24} fill="#5fb0f0" stroke={INK} strokeWidth={4} /><text x={40} y={14} fontFamily={FONT} fontWeight={900} fontSize={44} fill={INK}>AIR</text></g>}
          {fat > 0 && <g transform={`translate(560 1790) scale(${fat})`}><circle r={26} fill="#f6c33a" stroke={INK} strokeWidth={4} /><text x={40} y={14} fontFamily={FONT} fontWeight={900} fontSize={44} fill={INK}>LEMAK</text></g>}
        </g>}
      </g>
      <Tag x={540} y={170} text="RAHASIANYA: DINGIN" k={ease(u / 0.3) * (1 - ease(at(T.mesin2 - 0.3) / 0.2))} bg="#2f7fd8" />
      <Tag x={540} y={170} text="GILINGAN = PANAS" k={ease(at(T.mesin2) / 0.3) * (1 - ease(at(T.es2 - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={170} text="ES = TETAP DINGIN" k={ease(at(T.es2) / 0.3) * (1 - ease(at(T.jadi - 0.3) / 0.2))} bg="#2f7fd8" />
      <Tag x={540} y={170} text="PROTEIN MENGIKAT" k={ease(at(T.jadi) / 0.3) * (1 - ease(at(T.itu - 0.3) / 0.2))} bg="#a8364c" />
      <Tag x={540} y={170} text="KENYAL!" k={ease(at(T.itu) / 0.3) * (1 - ease(at(T.kepanasan - 0.3) / 0.2))} bg="#2f9b4a" />
      <Tag x={540} y={170} text="PANAS = PECAH" k={ease(at(T.kepanasan) / 0.3)} bg="#e8453c" />
    </svg>
  );
};
