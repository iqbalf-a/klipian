/* The one explain card (from "Rahasianya" to "Pesanan"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A slice through the chili bed: a chili plant on top, its roots in brown soil. On "Rahasianya asam" red H+ dots fill the soil; on "akar cabai susah menyerap
   pupuk" the food balls by the roots get padlocks; on "Abu kayu itu basa" grey ash falls in and sinks into the soil, on "kalsium dan kalium" Ca and K badges show
   on it; on "Asamnya turun" a pH gauge's needle swings from ASAM to PAS and the H+ dots pop; on "akarnya makan lagi" the locks open, the food runs up the roots
   and the leaves turn deep green. (The true fact: wood ash is alkaline, mostly calcium carbonate with potassium, and raises the pH of acid soil, where
   nutrients are less available to roots; chili grows best near pH 6 to 7: UW-Madison and UNH extension; Unila; Kementan.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const pop = (u: number) => { const k = clamp(u); return k < 0.6 ? 1 + 0.35 * (k / 0.6) : 1.35 * (1 - (k - 0.6) / 0.4); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1b1d22";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 23 - 40} y={-52} width={text.length * 46 + 80} height={104} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={24} fontFamily={FONT} fontWeight={900} fontSize={64} fill={fg}>{text}</text></g>
);

// the slice: soil from y 780 to 1500, the plant's stem foot at (400, 780)
const TOP = 780, BOT = 1500, SX = 400;
const ROOTS = [
  `M ${SX} ${TOP} C ${SX + 6} 900 ${SX - 10} 1040 ${SX + 4} 1220`,
  `M ${SX + 2} 860 C 340 900 290 950 230 1010`, `M ${SX} 900 C 470 940 520 1000 560 1080`, `M ${SX - 4} 990 C 340 1040 300 1110 260 1180`,
  `M ${SX + 2} 1050 C 450 1100 480 1170 500 1260`, `M ${SX + 3} 1150 C 380 1200 360 1260 350 1320`,
];
/** the food balls: each by a root tip, its colour and where it climbs to */
const FOOD: { x: number; y: number; c: string }[] = [[245, 1050, "#5fc46a"], [570, 1120, "#ffb347"], [270, 1220, "#5fc46a"], [520, 1300, "#ffb347"], [330, 1360, "#5fc46a"], [440, 960, "#ffb347"], [300, 930, "#ffb347"]].map(([x, y, c]) => ({ x: x as number, y: y as number, c: c as string }));
const ACID = Array.from({ length: 22 }, (_, i) => ({ x: 150 + 800 * rnd(i + 3), y: TOP + 60 + (BOT - TOP - 100) * rnd(i + 17), d: rnd(i + 29) })).filter((p) => p.x > 640 || Math.abs(p.x - SX) > 210 || p.y > 1400);
const ASH = Array.from({ length: 46 }, (_, i) => ({ x: 140 + 800 * rnd(i + 41), y: TOP + 40 + (BOT - TOP - 120) * rnd(i + 53), d: rnd(i + 67), r: 7 + 6 * rnd(i + 71) }));
const BADGES = [3, 9, 14, 21, 27, 33, 38, 44].map((i, k) => ({ ...ASH[i], text: k % 2 ? "K" : "Ca" }));

const Lock: React.FC<{ x: number; y: number; k: number; open: number }> = ({ x, y, k, open }) => k <= 0 ? null : (
  <g transform={`translate(${x + 26} ${y - 22}) scale(${k})`}>
    <path d={`M -11 0 L -11 -12 A 11 11 0 0 1 11 -12 L 11 ${-4 - 14 * open}`} fill="none" stroke={INK} strokeWidth={6} transform={`rotate(${-30 * open} -11 0)`} />
    <rect x={-17} y={-2} width={34} height={26} rx={6} fill="#ffd447" stroke={INK} strokeWidth={5} />
  </g>
);

/** the plant on top: a stem, two branches, six leaves whose green deepens at the end, three hanging chilies */
const Plant: React.FC<{ green: number; sway: number }> = ({ green, sway }) => {
  const leaf = `rgb(${Math.round(190 - 140 * green)}, ${Math.round(200 - 30 * green)}, ${Math.round(80 - 20 * green)})`;
  const L = (x: number, y: number, a: number) => <path d="M 0 0 Q 46 -30 100 0 Q 46 30 0 0 Z" transform={`translate(${x} ${y}) rotate(${a + sway})`} fill={leaf} stroke={INK} strokeWidth={6} />;
  return (
    <g>
      <path d={`M ${SX} ${TOP} C ${SX - 6} 700 ${SX + 8} 640 ${SX} 560 M ${SX} 680 C 360 650 330 620 300 600 M ${SX} 640 C 440 610 470 590 500 560`} fill="none" stroke="#4f8a2e" strokeWidth={14} strokeLinecap="round" />
      {L(300, 600, 200)}{L(300, 600, 250)}{L(500, 560, -20)}{L(500, 560, -70)}{L(SX, 565, -100)}{L(SX, 660, 160)}
      {[[330, 640], [470, 610], [420, 700]].map(([x, y], i) => <path key={i} d={`M ${x} ${y} q 6 40 -4 74 q -6 -36 -8 -70 z`} fill="#e3261b" stroke={INK} strokeWidth={5} />)}
    </g>
  );
};

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - cutawayAt[0]);
  const enter = ease(u / 0.35);
  const acid = ease(at(T.asam - 0.2) / 0.6), locked = ease(at(T.akar) / 0.5), fall = at(T.abuC - 0.1), badge = ease(at(T.kalsium) / 0.4);
  const gauge = ease(at(T.tanah) / 0.5), needle = ease(at(T.asamnya + 0.05) / 0.9), opened = ease(at(T.akarnya) / 0.4), feed = at(T.akarnya + 0.2);
  const ph = 4.4 + 2.2 * needle, ang = Math.PI * (1 - (ph - 3) / 6);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#bfe6ff" />
      <g opacity={enter} transform={`translate(540 1100) scale(${0.94 + 0.06 * enter}) translate(-540 -1100)`}>
        {/* the soil slice, its grass edge and its layers */}
        <rect x={0} y={TOP} width={1080} height={1920 - TOP} fill="#8a5432" />
        <rect x={0} y={TOP + 260} width={1080} height={1920 - TOP - 260} fill="#7a4828" />
        <rect x={0} y={TOP + 560} width={1080} height={1920 - TOP - 560} fill="#6b3e22" />
        {Array.from({ length: 40 }, (_, i) => <ellipse key={i} cx={1080 * rnd(i + 5)} cy={TOP + 40 + 900 * rnd(i + 9)} rx={10 + 8 * rnd(i)} ry={6 + 4 * rnd(i + 1)} fill="#5a341c" opacity={0.5} />)}
        <path d={`M 0 ${TOP} ${Array.from({ length: 28 }, (_, i) => `L ${i * 40 + 20} ${TOP - 18 - 10 * rnd(i)} L ${i * 40 + 40} ${TOP}`).join(" ")} Z`} fill="#5fb33a" stroke={INK} strokeWidth={5} />
        <line x1={0} y1={TOP} x2={1080} y2={TOP} stroke={INK} strokeWidth={8} />
        {/* the roots */}
        {ROOTS.map((d, i) => <path key={i} d={d} fill="none" stroke="#f3e3b0" strokeWidth={i ? 12 : 18} strokeLinecap="round" />)}
        {ROOTS.map((d, i) => <path key={`o${i}`} d={d} fill="none" stroke={INK} strokeWidth={i ? 3 : 4} strokeLinecap="round" opacity={0.5} />)}
        <Plant green={opened} sway={3 * Math.sin(u * 2)} />
        {/* the acid: red H+ dots; they pop as the ash brings the acid down */}
        {ACID.map((p, i) => { const ta = at(T.asamnya + 0.1 + 0.6 * p.d), s = ta < 0 ? acid : acid * pop(ta / 0.35); return s <= 0.01 ? null : (
          <g key={i} transform={`translate(${p.x} ${p.y + 4 * Math.sin(u * 3 + i)}) scale(${s})`}><circle r={30} fill="#e8453c" stroke={INK} strokeWidth={5} /><text textAnchor="middle" y={11} fontFamily={FONT} fontWeight={900} fontSize={30} fill="#fff">H+</text></g>
        ); })}
        {/* the food balls by the roots: locked in the acid, then pulled up the roots into the stem */}
        {FOOD.map((f, i) => {
          const k = clamp((feed - 0.12 * i) / 0.9), x = f.x + (SX - f.x) * ease(k), y = f.y + (TOP - 40 - f.y) * ease(k) ** 1.4;
          return k >= 1 ? null : <g key={i}><circle cx={x} cy={y} r={22 * (1 - 0.5 * k)} fill={f.c} stroke={INK} strokeWidth={5} opacity={1 - 0.6 * k} /><Lock x={f.x} y={f.y} k={locked * (1 - opened)} open={opened} /></g>;
        })}
        {/* the ash: falls in from the top, sinks into the soil; Ca and K badges on it */}
        {fall > 0 && ASH.map((a, i) => { const k = clamp((fall - 0.35 * a.d) / 0.9), y = 520 + (a.y - 520) * ease(k); return k <= 0 ? null : <circle key={i} cx={a.x + 10 * Math.sin(i + u)} cy={y} r={a.r} fill="#cfccc6" stroke="#6e6a64" strokeWidth={3} />; })}
        {badge > 0 && BADGES.map((b, i) => <g key={i} transform={`translate(${b.x} ${b.y}) scale(${badge * ease((at(T.kalsium) - 0.08 * i) / 0.3)})`}><circle r={36} fill="#f4f2ee" stroke={INK} strokeWidth={5} /><text textAnchor="middle" y={13} fontFamily={FONT} fontWeight={900} fontSize={b.text === "K" ? 40 : 34} fill={INK}>{b.text}</text></g>)}
        {/* the pH gauge: a half dial from ASAM (red) through PAS (green) to BASA (blue) */}
        {gauge > 0 && <g transform={`translate(820 1010) scale(${gauge})`}>
          <rect x={-190} y={-200} width={380} height={270} rx={30} fill="#fffdf4" stroke={INK} strokeWidth={7} />
          {[["#e8453c", 3, 5.5], ["#5fc46a", 5.5, 7.5], ["#2f7fd8", 7.5, 9]].map(([c, a, b], i) => {
            const A = Math.PI * (1 - ((a as number) - 3) / 6), B = Math.PI * (1 - ((b as number) - 3) / 6);
            return <path key={i} d={`M ${140 * Math.cos(A)} ${-140 * Math.sin(A) + 20} A 140 140 0 0 1 ${140 * Math.cos(B)} ${-140 * Math.sin(B) + 20}`} fill="none" stroke={c as string} strokeWidth={34} />;
          })}
          <text x={-128} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#e8453c">ASAM</text>
          <text x={0} y={-150} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2f9b4a">PAS</text>
          <text x={128} y={58} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={30} fill="#2f7fd8">BASA</text>
          <line x1={0} y1={20} x2={112 * Math.cos(ang)} y2={20 - 112 * Math.sin(ang)} stroke={INK} strokeWidth={12} strokeLinecap="round" />
          <circle cx={0} cy={20} r={16} fill={INK} />
        </g>}
      </g>
      <Tag x={540} y={400} text="RAHASIANYA: ASAM" k={ease(u / 0.3) * (1 - ease(at(T.akar - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={400} text="AKAR SUSAH MENYERAP" k={ease(at(T.akar) / 0.3) * (1 - ease(at(T.abuC - 0.3) / 0.2))} />
      <Tag x={540} y={400} text="ABU KAYU = BASA" k={ease(at(T.abuC) / 0.3) * (1 - ease(at(T.kalsium - 0.3) / 0.2))} bg="#6e6a64" />
      <Tag x={540} y={400} text="KALSIUM + KALIUM" k={ease(at(T.kalsium) / 0.3) * (1 - ease(at(T.akarnya - 0.3) / 0.2))} bg="#2f7fd8" />
      <Tag x={540} y={400} text="AKAR MAKAN LAGI" k={ease(at(T.akarnya) / 0.3)} bg="#2f9b4a" />
    </svg>
  );
};
