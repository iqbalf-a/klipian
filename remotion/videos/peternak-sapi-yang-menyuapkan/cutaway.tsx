/* The explain card, in two parts (B77 c: no people), drawn new for this topic (B89), a pure function of the video's seconds `t`.
   Part 1 (from "Rahasianya" to "menusuk dindingnya"): a cow drawn side-on with its gut inside: mouth, gullet, the rumen and the reticulum (the honeycomb
   stomach, "sarang lebah") just behind the heart, a magnifier on the reticulum below. On "nggak milih-milih" a mouthful of grass with a nail in it goes in
   whole; on "ditelan tanpa dikunyah" it runs down the gullet; on "Paku dan kawat jatuh" the nail drops into the honeycomb; on "menusuk dindingnya" it
   pokes through the wall toward the heart, a red flash.
   Part 2 (from "di lambung itu" to "nggak menusuk"): the same cow; a magnet lies in the honeycomb; on "menarik semua besi" the nails and the wire fly onto
   it and cling flat along it; on "nggak menusuk" the stamp AMAN lands.
   (The true fact: cattle do not sort their feed and swallow it with little chewing; metal falls into the reticulum, where its contractions can push it through
   the wall (traumatic reticuloperitonitis, "hardware disease"); a cow magnet given by mouth stays in the reticulum and holds the iron: sources in the
   story's claims.) */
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

// the cow and its gut (side-on, head at the left)
const GUT: [number, number][] = [[196, 560], [250, 540], [320, 560], [400, 600], [470, 650], [520, 700]];
const along = (u: number): [number, number] => { const k = clamp(u) * (GUT.length - 1), i = Math.min(GUT.length - 2, Math.floor(k)), f = k - i; return [GUT[i][0] + (GUT[i + 1][0] - GUT[i][0]) * f, GUT[i][1] + (GUT[i + 1][1] - GUT[i][1]) * f]; };
const RET: [number, number] = [520, 720], RUMEN: [number, number] = [700, 720], HEART: [number, number] = [452, 790];
const ZX = 540, ZY = 1420, ZR = 330;
/** the honeycomb in the magnifier: hexagons over the disc */
const HEX = (() => { const out: [number, number][] = []; for (let r = -6; r <= 6; r++) for (let c = -6; c <= 6; c++) { const x = c * 66 + (r % 2 ? 33 : 0), y = r * 57; if (Math.hypot(x, y) < ZR - 30) out.push([ZX + x, ZY + y]); } return out; })();
const hexPath = (x: number, y: number, r = 34) => Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 6 + (i * Math.PI) / 3; return `${i ? "L" : "M"} ${x + r * Math.cos(a)} ${y + r * Math.sin(a)}`; }).join(" ") + " Z";
/** the iron in part 2: where each piece lies at first in the honeycomb, and where it clings on the magnet */
const IRON = Array.from({ length: 7 }, (_, i) => ({ x: ZX + 220 * Math.cos(rnd(i + 3) * 6.3) * (0.55 + 0.4 * rnd(i + 5)), y: ZY + 200 * Math.sin(rnd(i + 3) * 6.3) * (0.55 + 0.4 * rnd(i + 5)), rot: rnd(i + 9) * 180, wire: i % 3 === 2, cx: ZX - 150 + i * 50, cy: ZY - 52 + (i % 2) * 104 }));

const Nail: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}><rect x={-48} y={-6} width={92} height={12} rx={3} fill="#9aa0a8" stroke={INK} strokeWidth={4} /><path d="M 44 -6 L 62 0 L 44 6 Z" fill="#9aa0a8" stroke={INK} strokeWidth={4} /><rect x={-58} y={-17} width={12} height={34} rx={3} fill="#7a8088" stroke={INK} strokeWidth={4} /></g>
);
const Wire: React.FC<{ x: number; y: number; rot?: number; s?: number }> = ({ x, y, rot = 0, s = 1 }) => (
  <path transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`} d="M -55 0 Q -35 -24 -15 0 T 25 0 T 55 -6" fill="none" stroke="#7a8088" strokeWidth={9} strokeLinecap="round" />
);
const Grass: React.FC<{ x: number; y: number; s?: number }> = ({ x, y, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={4}>{[-30, -12, 6, 22].map((a, i) => <path key={i} d={`M 0 20 Q ${a} -10 ${a * 1.6} -42`} fill="none" stroke="#4f9a32" strokeWidth={10} strokeLinecap="round" />)}</g>
);

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const part2 = t >= CUT2[0], t0 = part2 ? CUT2[0] : CUT1[0], enter = ease((t - t0) / 0.35), at = (x: number) => t - x;
  const swallow = part2 ? 1 : ease(at(T.ditelan) / 1.3), drop = part2 ? 1 : ease(at(T.jatuh) / 0.9), stab = part2 ? 0 : ease(at(T.menusuk0) / 0.45), retOn = part2 ? 1 : ease(at(T.sarang - 0.1) / 0.4);
  const flash = stab > 0 && !part2 ? 0.5 + 0.5 * Math.sin(t * 16) : 0, pull = part2 ? ease(at(T.menarik) / 0.9) : 0, magnet = part2 ? ease(at(CUT2[0] + 0.25) / 0.4) : 0, stamp = part2 ? ease(at(T.menusukE) / 0.25) : 0;
  const squeeze = Math.sin(t * 5), mouthGrass = !part2 && t < T.ditelan + 0.1 ? ease(at(T.milih - 0.2) / 0.3) : 0;
  const [bx, by] = along(swallow);
  // the nail in the magnifier: drops from the top into a cell, then pokes out of the wall at the left bottom (toward the heart)
  const nx = ZX - 40 - 170 * stab, ny = ZY - ZR + 30 + (ZR - 30) * drop + 150 * stab, nrot = 60 + 20 * stab;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#eef6e4" />
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        <Tag x={540} y={250} text={part2 ? "MAGNET DI LAMBUNG" : "SAPI NGGAK MILIH-MILIH"} k={ease((t - t0 - 0.1) / 0.3)} fs={part2 ? 56 : 54} />
        {/* the cow, side-on */}
        <g stroke={INK} strokeWidth={8} strokeLinejoin="round">
          {[[380, 870], [450, 870], [780, 870], [850, 870]].map(([x, y], i) => <path key={i} d={`M ${x - 22} ${y - 20} L ${x - 18} ${y + 150} L ${x + 18} ${y + 150} L ${x + 22} ${y - 20} Z`} fill="#ece8de" />)}
          {[[380, 1020], [450, 1020], [780, 1020], [850, 1020]].map(([x, y], i) => <rect key={i} x={x - 22} y={y} width={44} height={22} rx={6} fill="#3a3430" />)}
          <path d="M 930 620 Q 990 700 970 820" fill="none" strokeWidth={10} />
          <ellipse cx={640} cy={720} rx={320} ry={190} fill="#ece8de" />
          <path d="M 420 560 Q 460 500 520 520 Q 540 560 520 600 Z" fill="#ece8de" />
          <path d="M 340 590 Q 300 520 250 500 L 230 600 Q 300 640 350 700 Z" fill="#ece8de" />
          <path d="M 270 480 Q 150 470 120 540 Q 110 600 170 620 Q 230 640 280 600 Z" fill="#ece8de" />
          <ellipse cx={134} cy={590} rx={34} ry={30} fill="#3a3438" />
          <path d="M 250 480 L 230 440 L 262 470 Z M 268 486 L 300 452 L 286 492 Z" fill="#5a544c" />
          <path d="M 270 500 Q 320 470 330 500 Q 310 520 280 516 Z" fill="#d8d0c0" />
          <circle cx={208} cy={528} r={11} fill={INK} stroke="none" />
        </g>
        {/* the grass with a nail at the mouth, then the bolus running down the gullet */}
        {mouthGrass > 0 && <g opacity={mouthGrass}><Grass x={110} y={600} s={1.2} /><Nail x={100} y={606} rot={-20} s={0.55} /></g>}
        {/* the gut: gullet, rumen, reticulum; the heart just in front */}
        <path d={`M ${GUT.map((p) => p.join(" ")).join(" L ")}`} fill="none" stroke="#f4c9b8" strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
        <ellipse cx={RUMEN[0]} cy={RUMEN[1]} rx={150} ry={110} fill="#f4c9b8" stroke={INK} strokeWidth={6} />
        <circle cx={RET[0]} cy={RET[1]} r={62 + 3 * squeeze} fill={retOn > 0 ? "#c9674a" : "#f0b8a0"} stroke={INK} strokeWidth={6} />
        {retOn > 0 && [[-24, -18], [10, -26], [30, 6], [-6, 14], [-30, 20], [20, 32]].map(([x, y], i) => <path key={i} d={hexPath(RET[0] + x, RET[1] + y, 14)} fill="none" stroke="#8a3a28" strokeWidth={4} opacity={retOn} />)}
        <path d={`M ${HEART[0]} ${HEART[1] + 34} C ${HEART[0] - 50} ${HEART[1]} ${HEART[0] - 36} ${HEART[1] - 40} ${HEART[0]} ${HEART[1] - 14} C ${HEART[0] + 36} ${HEART[1] - 40} ${HEART[0] + 50} ${HEART[1]} ${HEART[0]} ${HEART[1] + 34} Z`} fill="#e23b2e" stroke={INK} strokeWidth={6} transform={`translate(${HEART[0]} ${HEART[1]}) scale(${1 + 0.06 * Math.sin(t * 8)}) translate(${-HEART[0]} ${-HEART[1]})`} />
        {!part2 && swallow > 0 && swallow < 1 && <g><Grass x={bx} y={by} s={0.6} /><Nail x={bx} y={by + 4} rot={30} s={0.35} /></g>}
        <Tag x={RET[0] - 30} y={RET[1] - 150} text="SARANG LEBAH" k={retOn} fs={40} bg="#c9674a" />
        <Tag x={HEART[0] - 120} y={HEART[1] + 110} text="JANTUNG" k={part2 ? 1 : ease(at(T.menusuk0) / 0.3)} fs={38} bg="#ffffff" fg={INK} />
        {/* the magnifier on the reticulum */}
        <line x1={RET[0] - 50} y1={RET[1] + 50} x2={ZX - ZR + 40} y2={ZY - ZR + 140} stroke={INK} strokeWidth={6} opacity={retOn} />
        <line x1={RET[0] + 50} y1={RET[1] + 50} x2={ZX + ZR - 40} y2={ZY - ZR + 140} stroke={INK} strokeWidth={6} opacity={retOn} />
        <g opacity={retOn}>
          <circle cx={ZX} cy={ZY} r={ZR} fill="#d88a6a" stroke={INK} strokeWidth={10} />
          {HEX.map(([x, y], i) => <path key={i} d={hexPath(x, y + 4 * Math.sin(t * 5 + x * 0.01))} fill="#e8a888" stroke="#9a4a32" strokeWidth={6} />)}
          {/* part 1: the nail drops in and stabs through the wall (a red flash at the wall) */}
          {!part2 && drop > 0 && <Nail x={nx} y={ny} rot={nrot} s={1.1} />}
          {flash > 0 && <circle cx={ZX - 230} cy={ZY + 220} r={70 + 20 * flash} fill="none" stroke="#e23b2e" strokeWidth={14} opacity={flash} />}
          {/* part 2: the magnet, and the iron flying onto it */}
          {part2 && <g transform={`translate(${ZX} ${ZY}) scale(${0.6 + 0.4 * magnet})`} opacity={magnet}><rect x={-200} y={-36} width={400} height={72} rx={36} fill="#c8ccd2" stroke={INK} strokeWidth={8} /><rect x={-200} y={-36} width={70} height={72} rx={30} fill="#e23b2e" stroke={INK} strokeWidth={8} /><rect x={130} y={-36} width={70} height={72} rx={30} fill="#2f6fd8" stroke={INK} strokeWidth={8} /></g>}
          {part2 && IRON.map((p, i) => { const k = ease((pull - i * 0.06) / 0.6), x = p.x + (p.cx - p.x) * k, y = p.y + (p.cy - p.y) * k, rot = p.rot * (1 - k);
            return p.wire ? <Wire key={i} x={x} y={y} rot={rot} s={0.9} /> : <Nail key={i} x={x} y={y} rot={rot} s={0.8} />; })}
        </g>
        {stamp > 0 && <g transform={`translate(${ZX + 170} ${ZY - 300}) rotate(-12) scale(${0.6 + 0.4 * stamp + 0.15 * Math.sin(stamp * Math.PI)})`} opacity={stamp}>
          <rect x={-160} y={-62} width={320} height={124} rx={18} fill="#2fa05a" stroke={INK} strokeWidth={8} /><text textAnchor="middle" y={30} fontFamily={FONT} fontWeight={900} fontSize={92} fill="#ffffff">AMAN</text>
        </g>}
      </g>
    </svg>
  );
};
