/* The explain card, in two parts (B77 c: no people), drawn new for this topic (B89), a pure function of the video's seconds `t`.
   Part 1 (from "Rahasianya" to "banyak sekali"): a big duck egg cut in half; on "kulit telur dibuat dari kalsium" white calcium dots stream in and build its
   shell ring; on "bebek yang rajin bertelur" a duck lays eggs one after another along a row while a calcium tank beside it drains; on "butuh kalsium banyak
   sekali" the tank runs low and the last eggs come out with thin, cracked shells.
   Part 2 (from "Kepingan" to "sedang dibuat"): the duck side-on at night (a dark sky, the moon); in its belly the gizzard, a magnifier on it; on
   "nyangkut di ampela" shell chips sit in it; on "larut pelan-pelan malam hari" they shrink and give off calcium dots; on "pas kulit telurnya sedang dibuat"
   the dots run back to an egg in the oviduct and its shell ring thickens; the stamp KULIT TEBAL lands.
   (The true fact: an egg's shell is made of calcium and a laying bird needs a lot of it; shell or limestone pieces the size of small pebbles stay in the
   gizzard and supply calcium at night, when the shell is made: sources in the story's claims.) */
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
/** an egg outline (pointed end up) of half-height h at (x, y): its path */
const eggPath = (x: number, y: number, h: number) => { const w = h * 0.74; return `M ${x} ${y - h} C ${x + w} ${y - h} ${x + w * 1.05} ${y + h * 0.95} ${x} ${y + h} C ${x - w * 1.05} ${y + h * 0.95} ${x - w} ${y - h} ${x} ${y - h} Z`; };
/** a laid egg with its shell thickness (0..1) and a crack when thin */
const SmallEgg: React.FC<{ x: number; y: number; k: number; shell: number }> = ({ x, y, k, shell }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k}) translate(${-x} ${-y})`}>
    <path d={eggPath(x, y, 62)} fill="#cfe4dc" stroke={INK} strokeWidth={4 + 14 * shell} />
    {shell < 0.4 && <path d={`M ${x - 26} ${y - 30} L ${x - 6} ${y - 8} L ${x - 18} ${y + 10} L ${x + 4} ${y + 34}`} fill="none" stroke="#3a2a1c" strokeWidth={6} strokeLinecap="round" />}
  </g>
);
/** a duck side-on (head at the left) of size s at (x, y) */
const Duck: React.FC<{ x: number; y: number; s: number; fill?: string }> = ({ x, y, s, fill = "#a8885e" }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} stroke={INK} strokeWidth={8} strokeLinejoin="round">
    <path d="M -40 -150 Q -60 -230 -10 -250 Q 40 -260 40 -200 L 30 -120 Q 140 -110 190 -20 Q 230 50 180 90 Q 90 140 -20 110 Q -90 90 -80 10 Q -70 -60 -30 -100 Z" fill={fill} />
    <path d="M -40 -220 L -110 -205 L -105 -190 L -40 -196 Z" fill="#2a2c30" />
    <circle cx={-12} cy={-218} r={9} fill={INK} stroke="none" />
    <path d="M 30 -30 Q 110 -60 160 20 Q 100 40 30 20 Z" fill="#74593c" />
    <path d="M 40 110 L 40 170 M 90 110 L 95 170" fill="none" strokeWidth={10} />
    <path d="M 20 172 L 70 172 M 75 172 L 125 172" fill="none" strokeWidth={10} />
  </g>
);
const DOTS = Array.from({ length: 26 }, (_, i) => ({ a: rnd(i + 2) * 6.3, r: 0.6 + 0.4 * rnd(i + 7), ph: rnd(i + 11) }));
const CHIPS = Array.from({ length: 7 }, (_, i) => ({ x: 540 - 150 + 50 * i + 20 * (rnd(i) - 0.5), y: 1420 + 120 * (rnd(i + 3) - 0.5), rot: rnd(i + 5) * 180, dark: i % 3 === 1 }));
const chipPath = (x: number, y: number, r: number, rot: number) => Array.from({ length: 5 }, (_, i) => { const a = (rot * Math.PI) / 180 + (i / 5) * Math.PI * 2 + 0.4 * (i % 2); const rr = r * (0.7 + 0.3 * ((i * 7) % 3) / 2); return `${i ? "L" : "M"} ${x + rr * Math.cos(a)} ${y + rr * Math.sin(a)}`; }).join(" ") + " Z";

export const Cutaway: React.FC<{ t: number }> = ({ t }) => {
  const part2 = t >= CUT2[0], t0 = part2 ? CUT2[0] : CUT1[0], enter = ease((t - t0) / 0.35), at = (x: number) => t - x;
  if (!part2) {
    // part 1: the half egg's shell built from calcium, then the row of laid eggs and the draining tank
    const build = ease(at(T.kalsium0 - 0.6) / 1.0), lay = clamp(at(T.kalsium0 + 0.6) / 3.2), tank = 1 - 0.85 * ease(at(T.kalsium0 + 0.8) / 3.0);
    const EX = 540, EY = 720, EH = 230, N = 5;
    return (
      <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
        <rect width={1080} height={1920} fill="#eef4f6" />
        <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
          <Tag x={540} y={250} text="KULIT TELUR = KALSIUM" k={ease((t - t0 - 0.1) / 0.3)} fs={54} />
          {/* the half egg: yolk and white inside, the shell ring growing thick */}
          <path d={eggPath(EX, EY, EH)} fill="#fdf6e4" stroke="#f4f1ea" strokeWidth={4 + 40 * build} />
          <path d={eggPath(EX, EY, EH)} fill="none" stroke={INK} strokeWidth={6} />
          <circle cx={EX} cy={EY + 40} r={95} fill="#f6b83a" stroke={INK} strokeWidth={6} />
          {DOTS.map((d, i) => { const u = clamp((at(T.kalsium0 - 0.8) - d.ph * 0.8) / 0.7); if (u <= 0 || u >= 1) return null;
            const x = EX + Math.cos(d.a) * (420 - 250 * u) * d.r, y = EY + Math.sin(d.a) * (420 - 250 * u) * d.r * 1.1;
            return <circle key={i} cx={x} cy={y} r={14} fill="#ffffff" stroke={INK} strokeWidth={4} />; })}
          <Tag x={EX + 300} y={EY - 200} text="Ca" k={build} fs={52} bg="#ffffff" fg={INK} />
          {/* the duck laying a row of eggs, the calcium tank beside it */}
          <Duck x={190} y={1330} s={0.95} />
          <rect x={880} y={1060} width={110} height={420} rx={20} fill="#ffffff" stroke={INK} strokeWidth={8} />
          <rect x={892} y={1072 + 396 * (1 - tank)} width={86} height={396 * tank} rx={12} fill={tank < 0.35 ? "#e23b2e" : "#f4f1ea"} stroke="none" />
          <Tag x={935} y={1530} text="Ca" k={ease(at(T.kalsium0 + 0.6) / 0.3)} fs={44} bg="#ffffff" fg={INK} />
          {Array.from({ length: N }, (_, i) => { const k = ease((lay * N - i) / 0.7); return <SmallEgg key={i} x={390 + i * 100} y={1440 - (i % 2) * 20} k={k} shell={1 - (0.85 * i) / (N - 1)} />; })}
          <Tag x={600} y={1640} text="BUTUH BANYAK" k={ease(at(T.butuh) / 0.3)} fs={54} bg="#ffd447" fg={INK} />
        </g>
      </svg>
    );
  }
  // part 2: the gizzard at night
  const chipsIn = ease(at(T.nyangkut - 0.3) / 0.5), melt = ease(at(T.larut) / 2.2), moon = ease(at(T.malam - 0.1) / 0.4), toEgg = clamp(at(T.pas) / 1.2), shell = ease(at(T.pas + 0.3) / 1.0), stamp = ease(at(T.dibuat1 + 0.1) / 0.25);
  const GX = 540, GY = 1420, GR = 300, GIZ: [number, number] = [470, 820], OVI: [number, number] = [640, 900];
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#1e2a4a" />
      {Array.from({ length: 30 }, (_, i) => <circle key={i} cx={1080 * rnd(i + 40)} cy={900 * rnd(i + 70)} r={3 + 3 * rnd(i + 90)} fill="#fff6dc" opacity={0.5 + 0.5 * Math.sin(t * 2 + i)} />)}
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        <Tag x={540} y={250} text="MALAM DI AMPELA" k={ease((t - t0 - 0.1) / 0.3)} fs={56} />
        {/* the moon */}
        <g transform={`translate(880 420) scale(${moon})`}><circle r={80} fill="#fff2b8" stroke={INK} strokeWidth={6} /><circle cx={34} cy={-20} r={70} fill="#1e2a4a" /></g>
        <Duck x={430} y={930} s={1.5} fill="#8a6a48" />
        {/* the gizzard in the belly and the oviduct with the egg behind it */}
        <circle cx={GIZ[0]} cy={GIZ[1]} r={60} fill="#c9674a" stroke={INK} strokeWidth={6} />
        <path d={eggPath(OVI[0], OVI[1], 54)} fill="#fdf6e4" stroke="#ffffff" strokeWidth={4 + 16 * shell} />
        <path d={eggPath(OVI[0], OVI[1], 54)} fill="none" stroke={INK} strokeWidth={5} />
        {/* the dots running from the gizzard to the egg */}
        {toEgg > 0 && toEgg < 1 && DOTS.slice(0, 8).map((d, i) => { const u = clamp(toEgg * 1.4 - i * 0.05); return <circle key={i} cx={GIZ[0] + (OVI[0] - GIZ[0]) * u + 12 * Math.sin(i)} cy={GIZ[1] + (OVI[1] - GIZ[1]) * u + 10 * Math.cos(i * 2)} r={9} fill="#ffffff" stroke={INK} strokeWidth={3} />; })}
        <Tag x={GIZ[0] - 40} y={GIZ[1] - 120} text="AMPELA" k={chipsIn} fs={40} bg="#c9674a" />
        {/* the magnifier on the gizzard: the shell chips melting into calcium */}
        <line x1={GIZ[0] - 40} y1={GIZ[1] + 50} x2={GX - GR + 40} y2={GY - GR + 130} stroke="#fff6dc" strokeWidth={6} opacity={chipsIn} />
        <line x1={GIZ[0] + 40} y1={GIZ[1] + 50} x2={GX + GR - 40} y2={GY - GR + 130} stroke="#fff6dc" strokeWidth={6} opacity={chipsIn} />
        <g opacity={chipsIn}>
          <circle cx={GX} cy={GY} r={GR} fill="#d88a6a" stroke={INK} strokeWidth={10} />
          {[-1, 0, 1].map((k) => <path key={k} d={`M ${GX - 240} ${GY + k * 110} Q ${GX} ${GY + k * 110 + 40 * Math.sin(t * 3 + k)} ${GX + 240} ${GY + k * 110}`} fill="none" stroke="#b8603a" strokeWidth={8} opacity={0.6} />)}
          {CHIPS.map((c, i) => { const s = 1 - 0.7 * melt, jig = 6 * Math.sin(t * 4 + i); return <path key={i} d={chipPath(c.x + jig, c.y, 46 * s, c.rot + 20 * Math.sin(t * 2 + i))} fill={c.dark ? "#2f3d34" : "#f2efe8"} stroke={INK} strokeWidth={5} />; })}
          {melt > 0 && DOTS.map((d, i) => { const c = CHIPS[i % CHIPS.length], u = ((at(T.larut) * 0.6 + d.ph) % 1); return <circle key={i} cx={c.x + Math.cos(d.a) * 140 * u} cy={c.y + Math.sin(d.a) * 140 * u} r={10} fill="#ffffff" stroke={INK} strokeWidth={3} opacity={melt * (1 - u)} />; })}
        </g>
        <Tag x={GX} y={GY + GR + 90} text="LARUT PELAN-PELAN" k={ease(at(T.larut) / 0.3)} fs={44} bg="#ffd447" fg={INK} />
        {stamp > 0 && <g transform={`translate(${OVI[0] + 210} ${OVI[1] - 210}) rotate(-12) scale(${0.6 + 0.4 * stamp + 0.15 * Math.sin(stamp * Math.PI)})`} opacity={stamp}>
          <rect x={-200} y={-62} width={400} height={124} rx={18} fill="#2fa05a" stroke={INK} strokeWidth={8} /><text textAnchor="middle" y={30} fontFamily={FONT} fontWeight={900} fontSize={76} fill="#ffffff">KULIT TEBAL</text>
        </g>}
      </g>
    </svg>
  );
};
