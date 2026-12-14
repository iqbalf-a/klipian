/* The explain card, in two parts (B77 c: no people), drawn new for this topic (B89), a pure function of the video's seconds `t`.
   Part 1 (from "Rahasianya" to "sebagai giginya"): a hen drawn side-on with its gut inside: beak, gullet, the crop (tembolok) and the gizzard (ampela),
   a magnifier on the gizzard below. On "ayam nggak punya gigi" a tooth by the beak is crossed out; on "Jagung digiling" kernels run down the gullet through
   the crop into the gizzard; on "lambung berotot" the gizzard squeezes; on "kerikil sebagai giginya" grey grit tumbles among the kernels and grinds them to meal.
   Part 2 (from "Ayam kandang tanpa kerikil" to "macet"): the same hen, no grit: the grit in the magnifier is crossed out, the whole kernels only bump about,
   they back up into the crop, the crop swells and the stamp MACET lands.
   (The true fact: birds have no teeth; the muscular gizzard grinds food with swallowed grit; free-range chickens find grit themselves, penned chickens fed whole
   grain without grit digest it poorly and can get impacted: sources in the story's claims.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { CUT1, CUT2, T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1b1d22";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; fs?: number }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc", fs = 60 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * fs * 0.36 - 36} y={-fs * 0.8} width={text.length * fs * 0.72 + 72} height={fs * 1.6} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={fs * 0.37} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>
);

// the hen and its gut (side-on, head at the left)
const GUT: [number, number][] = [[238, 452], [300, 520], [340, 590], [372, 640], [430, 700], [500, 750], [560, 780]];
const along = (u: number): [number, number] => { const k = clamp(u) * (GUT.length - 1), i = Math.min(GUT.length - 2, Math.floor(k)), f = k - i; return [GUT[i][0] + (GUT[i + 1][0] - GUT[i][0]) * f, GUT[i][1] + (GUT[i + 1][1] - GUT[i][1]) * f]; };
const CROP: [number, number] = [372, 640], GIZ: [number, number] = [560, 780];
const ZX = 540, ZY = 1420, ZR = 330;
const KERNELS = Array.from({ length: 14 }, (_, i) => ({ a: rnd(i) * Math.PI * 2, r: 60 + 170 * Math.sqrt(rnd(i + 4)), rot: rnd(i + 8) * 180 }));
const GRIT = Array.from({ length: 12 }, (_, i) => ({ a: rnd(i + 30) * Math.PI * 2, r: 50 + 180 * Math.sqrt(rnd(i + 34)), s: 0.8 + 0.5 * rnd(i + 38) }));

const Kernel: React.FC<{ x: number; y: number; s?: number; rot?: number }> = ({ x, y, s = 1, rot = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><path d="M -22 -26 Q 0 -34 22 -26 Q 28 6 0 30 Q -28 6 -22 -26 Z" fill="#f2b630" stroke={INK} strokeWidth={5} /><ellipse cx={0} cy={14} rx={8} ry={10} fill="#fff1b0" /></g>
);
const Grit: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <path transform={`translate(${x} ${y}) scale(${s})`} d="M -26 -6 L -12 -24 L 14 -22 L 28 -2 L 18 20 L -10 24 L -28 10 Z" fill="#9a958c" stroke={INK} strokeWidth={5} strokeLinejoin="round" />
);

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const part2 = t >= CUT2[0], t0 = part2 ? CUT2[0] : CUT1[0], enter = ease((t - t0) / 0.35), at = (x: number) => t - x;
  const noTooth = ease(at(T.rahasia + 1.1) / 0.3), flow = part2 ? 1 : ease(at(T.jagung2) / 1.6), gizOn = part2 ? 1 : ease(at(T.ampela - 0.1) / 0.4);
  const squeeze = part2 || t >= T.lambung ? Math.sin(t * 7) : 0, grit = part2 ? 1 - ease(at(CUT2[0] + 0.6) / 0.5) : ease(at(T.kerikil1 - 0.1) / 0.5);
  const ground = part2 ? 0 : ease(at(T.giginya) / 0.6), stuck = part2 ? ease(at(T.macet - 0.6) / 0.9) : 0, stamp = part2 ? ease(at(T.macet) / 0.25) : 0;
  const cropR = 58 + 48 * stuck, sq = 1 + 0.06 * squeeze;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#fff1dc" />
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        <Tag x={540} y={250} text={part2 ? "AYAM KANDANG TANPA KERIKIL" : "AYAM NGGAK PUNYA GIGI"} k={ease((t - t0 - 0.1) / 0.3)} fs={part2 ? 50 : 58} />
        {/* the hen, side-on */}
        <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
          <path d="M 860 560 Q 950 430 900 380 Q 880 470 820 520 Q 930 470 930 400 Q 960 520 840 640 Z" fill="#c26a32" />
          <line x1={520} y1={905} x2={505} y2={1010} /><line x1={600} y1={905} x2={615} y2={1010} />
          <path d="M 495 1010 L 470 1022 M 505 1010 L 505 1030 M 615 1010 L 640 1022 M 615 1010 L 615 1030" />
          <ellipse cx={590} cy={720} rx={300} ry={210} fill="#d8843e" />
          <path d="M 330 600 Q 300 520 300 470 L 380 470 Q 400 560 430 600 Z" fill="#d8843e" />
          <circle cx={300} cy={430} r={88} fill="#d8843e" />
          <path d="M 250 350 Q 262 300 290 340 Q 305 290 330 338 Q 352 300 360 352 Z" fill="#d8342a" />
          <path d="M 222 410 L 160 445 L 222 470 Z" fill="#f0b030" />
          <path d="M 236 480 Q 230 530 262 520 Q 268 490 252 476 Z" fill="#d8342a" />
          <circle cx={292} cy={410} r={12} fill={INK} stroke="none" />
        </g>
        {/* the tooth crossed out by the beak */}
        {noTooth > 0 && <g transform={`translate(130 560) scale(${noTooth})`}>
          <path d="M -34 -40 Q 0 -60 34 -40 Q 40 0 24 40 L 12 10 L 0 40 L -12 10 L -24 40 Q -40 0 -34 -40 Z" fill="#ffffff" stroke={INK} strokeWidth={6} />
          <path d="M -50 -50 L 50 50 M 50 -50 L -50 50" stroke="#e23b2e" strokeWidth={14} strokeLinecap="round" />
        </g>}
        {/* the gut: gullet, crop, gizzard */}
        <path d={`M ${GUT.map((p) => p.join(" ")).join(" L ")}`} fill="none" stroke="#f4c9b8" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <circle cx={CROP[0]} cy={CROP[1]} r={cropR} fill="#f4c9b8" stroke={INK} strokeWidth={6} />
        <ellipse cx={GIZ[0]} cy={GIZ[1]} rx={88 * sq} ry={66 / sq} fill={gizOn > 0 ? "#b0413a" : "#e0a090"} stroke={INK} strokeWidth={6} />
        {Array.from({ length: 5 }, (_, i) => <path key={i} d={`M ${GIZ[0] - 60 + i * 30} ${GIZ[1] - 40} Q ${GIZ[0] - 50 + i * 30} ${GIZ[1]} ${GIZ[0] - 60 + i * 30} ${GIZ[1] + 40}`} stroke="#7a2420" strokeWidth={5} fill="none" opacity={gizOn} />)}
        {/* kernels running down (part 1), kernels backed up in the crop (part 2) */}
        {!part2 && flow > 0 && flow < 1 && Array.from({ length: 5 }, (_, i) => { const [x, y] = along(flow * 1.3 - i * 0.12); return flow * 1.3 - i * 0.12 > 0 && flow * 1.3 - i * 0.12 < 1 ? <Kernel key={i} x={x} y={y} s={0.6} rot={i * 40} /> : null; })}
        {part2 && Array.from({ length: Math.round(2 + 7 * stuck) }, (_, i) => <Kernel key={i} x={CROP[0] + (cropR - 30) * Math.cos(i * 2.2) * (i % 3) / 2} y={CROP[1] + (cropR - 30) * Math.sin(i * 2.2) * (i % 3) / 2} s={0.55} rot={i * 50} />)}
        {stamp > 0 && <g transform={`translate(${CROP[0] + 10} ${CROP[1] - 150}) rotate(-12) scale(${0.6 + 0.4 * stamp + 0.15 * Math.sin(stamp * Math.PI)})`} opacity={stamp}>
          <rect x={-180} y={-62} width={360} height={124} rx={18} fill="#e23b2e" stroke={INK} strokeWidth={8} /><text textAnchor="middle" y={30} fontFamily={FONT} fontWeight={900} fontSize={92} fill="#ffffff">MACET!</text>
        </g>}
        <Tag x={CROP[0] - 60} y={CROP[1] + 120} text="TEMBOLOK" k={part2 ? ease(at(CUT2[0] + 0.3) / 0.3) : ease(at(T.jagung2 + 0.6) / 0.3)} fs={40} bg="#ffffff" fg={INK} />
        <Tag x={GIZ[0] + 210} y={GIZ[1] + 40} text="AMPELA" k={gizOn} fs={44} bg="#b0413a" />
        {/* the magnifier on the gizzard */}
        <line x1={GIZ[0] - 60} y1={GIZ[1] + 60} x2={ZX - ZR + 40} y2={ZY - ZR + 140} stroke={INK} strokeWidth={6} opacity={gizOn} />
        <line x1={GIZ[0] + 60} y1={GIZ[1] + 60} x2={ZX + ZR - 40} y2={ZY - ZR + 140} stroke={INK} strokeWidth={6} opacity={gizOn} />
        <g opacity={gizOn}>
          <circle cx={ZX} cy={ZY} r={ZR} fill="#b0413a" stroke={INK} strokeWidth={10} />
          <circle cx={ZX} cy={ZY} r={(ZR - 46) * sq} fill="#f6d8c8" stroke="#7a2420" strokeWidth={8} />
          {KERNELS.map((k, i) => { const a = k.a + (squeeze ? 0.25 * Math.sin(t * 5 + i) : 0), x = ZX + k.r * Math.cos(a), y = ZY + k.r * Math.sin(a), whole = 1 - ground;
            return <g key={i}>
              {whole > 0.02 && <Kernel x={x} y={y} s={0.9 * whole + 0.1} rot={k.rot + 40 * Math.sin(t * 4 + i)} />}
              {ground > 0 && Array.from({ length: 4 }, (_, j) => <circle key={j} cx={x + 26 * Math.cos(j * 1.6 + i)} cy={y + 26 * Math.sin(j * 1.6 + i)} r={7 * ground} fill="#f6d27a" stroke={INK} strokeWidth={3} />)}
            </g>; })}
          {grit > 0 && GRIT.map((g, i) => { const a = g.a - (squeeze ? 0.3 * Math.sin(t * 5 + i * 0.7) : 0); return <Grit key={i} x={ZX + g.r * Math.cos(a)} y={ZY + g.r * Math.sin(a)} s={g.s * grit} />; })}
          {part2 && <path d={`M ${ZX - 150} ${ZY - 150} L ${ZX + 150} ${ZY + 150} M ${ZX + 150} ${ZY - 150} L ${ZX - 150} ${ZY + 150}`} stroke="#e23b2e" strokeWidth={16} strokeLinecap="round" opacity={ease(at(CUT2[0] + 0.5) / 0.3) * (1 - stuck)} />}
        </g>
        <Tag x={540} y={1830} text={part2 ? "TANPA KERIKIL: JAGUNG UTUH" : ground > 0 ? "KERIKIL JADI GIGI" : "LAMBUNG BEROTOT"} k={part2 ? ease(at(T.tanpa) / 0.3) : ease(at(T.lambung) / 0.3)} fs={52} bg={part2 ? "#e23b2e" : "#2f6b4a"} />
      </g>
    </svg>
  );
};
