/* The two explain cards, both without people (B77 c). Pure functions of the seconds `u` into each card.
   Card 1 (42.05 to 46.15 s), "the frame": a side view of a spring umbrella. Eight metal ribs hang from the notch on the shaft, the stretchers run from the runner to the middle of each rib, and a coil spring
   pushes the runner up: it is closed, then the spring lets go and the ribs swing out (real linkage: the runner height follows the rib angle). Tags: not a curse, old umbrella, metal frame, spring.
   Card 2 (46.15 to 49.65 s), "the narrow room": a plan view of a small room with a person (head), a vase and a shelf; the opening umbrella (a growing circle with its ribs) hits the head, then the vase cracks. */
import React from "react";
import { T } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif", INK = "#2a2238";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string }> = ({ x, y, text, k, bg = "#000", fg = "#fff" }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * 15 - 24} y={-34} width={text.length * 30 + 48} height={68} rx={20} fill={bg} /><text textAnchor="middle" y={20} fontFamily={FONT} fontWeight={900} fontSize={46} fill={fg}>{text}</text></g>
);

// ---------- card 1: the umbrella frame ------------------------------------------------------------------------------------------------------------------------
export const C1_AT = T.bukan - 0.05, C2_AT = T.dibuka - 0.05;
const AX = 540, AY = 560, RIB = 380, MID = 190, STR = 215, STOP = AY + 640;
export const CutawayFrame: React.FC<{ u: number }> = ({ u }) => {
  const enter = ease(u / 0.4), tk = T.kutukan - C1_AT, tl = T.lama - C1_AT, tf = T.logam - C1_AT, tsp = T.berpegas - C1_AT;
  const spring = ease((u - (tsp - 0.15)) / 0.55), th = (7 + 55 * spring) * Math.PI / 180;           // rib angle from the shaft: shut 7 degrees, open 62
  const ex = RIB * Math.sin(th), ey = RIB * Math.cos(th), mx = MID * Math.sin(th), my = MID * Math.cos(th);
  const runner = AY + my + Math.sqrt(STR * STR - mx * mx);                                              // the runner slides down the shaft until the stretcher closes the angle
  const coil = (y0: number, y1: number) => { const pts = [`${AX},${y0}`]; for (let i = 1; i < 12; i++) pts.push(`${AX + (i % 2 ? 26 : -26)},${y0 + (y1 - y0) * i / 12}`); pts.push(`${AX},${y1}`); return pts.join(" "); };
  const canopy = (s: number) => `M ${AX} ${AY} Q ${AX + s * ex * 0.55} ${AY + ey * 0.1} ${AX + s * ex} ${AY + ey} Q ${AX + s * ex * 0.5} ${AY + ey * 0.55} ${AX} ${AY}`;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#ffe9c2" />
      <g transform={`translate(540 800) scale(${0.94 + 0.06 * enter}) translate(-540 -800)`} opacity={enter}>
        <rect x={80} y={300} width={920} height={1140} rx={40} fill="#fff8e6" stroke={INK} strokeWidth={14} />
        <path d={canopy(1)} fill="#e0392b" fillOpacity={0.78 * (u > tl - 0.1 ? 1 : 0.55)} stroke={INK} strokeWidth={8} strokeLinejoin="round" /><path d={canopy(-1)} fill="#e0392b" fillOpacity={0.78 * (u > tl - 0.1 ? 1 : 0.55)} stroke={INK} strokeWidth={8} strokeLinejoin="round" />
        <line x1={AX} y1={AY - 40} x2={AX} y2={STOP + 60} stroke={INK} strokeWidth={14} strokeLinecap="round" />
        {[1, -1].map((s) => <g key={s}><line x1={AX} y1={AY} x2={AX + s * ex} y2={AY + ey} stroke="#2f7fd8" strokeWidth={12} strokeLinecap="round" opacity={u > tf - 0.2 ? 1 : 0.9} /><line x1={AX + s * mx} y1={AY + my} x2={AX} y2={runner} stroke="#2fa86b" strokeWidth={9} strokeLinecap="round" /><circle cx={AX + s * ex} cy={AY + ey} r={11} fill="#ffd447" stroke={INK} strokeWidth={5} /></g>)}
        <polyline points={coil(runner + 12, STOP)} fill="none" stroke="#e0392b" strokeWidth={9} strokeLinejoin="round" strokeLinecap="round" opacity={u > tsp - 0.9 ? 1 : 0.2 + 0.8 * clamp((u - tf) / 1.2)} />
        <rect x={AX - 30} y={runner - 14} width={60} height={28} rx={8} fill="#ffd447" stroke={INK} strokeWidth={6} /><rect x={AX - 38} y={STOP} width={76} height={22} rx={8} fill="#8a8a9a" stroke={INK} strokeWidth={6} />
        {u > tk && u < tl + 0.2 && <g opacity={ease((u - tk) / 0.2)}><text x={AX} y={AY - 90} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={120} fill="#e0392b">X</text></g>}
        <Tag x={380} y={470} text="BUKAN KUTUKAN" k={ease((u - tk) / 0.25)} bg="#e0392b" />
        <Tag x={780} y={1180} text="PAYUNG LAMA" k={ease((u - tl) / 0.25)} />
        <Tag x={820} y={760} text="RANGKA LOGAM" k={ease((u - tf) / 0.25)} bg="#2f7fd8" />
        <Tag x={300} y={1280} text="PEGAS" k={ease((u - tsp + 0.1) / 0.25)} bg="#e0392b" />
      </g>
    </svg>
  );
};

// ---------- card 2: the narrow room, from above ---------------------------------------------------------------------------------------------------------------
const RX0 = 190, RY0 = 520, RW = 700, RH = 760;
export const CutawayRoom: React.FC<{ u: number }> = ({ u }) => {
  const enter = ease(u / 0.4), to = T.dibuka - C2_AT, ts = T.sempit - C2_AT, tm = T.memukul - C2_AT, tb = T.memecahkan - C2_AT, tbar = T.barang - C2_AT;
  const open = ease((u - to) / 0.55), R = 40 + 260 * open, cx = 520, cy = 880;
  const hit = ease((u - tm) / 0.12) - ease((u - tm - 0.5) / 0.4), crack = ease((u - tb) / 0.3);
  const head = { x: 330 - 20 * hit, y: 880 + 10 * hit }, vase = { x: 790 + 22 * ease((u - tb) / 0.5), y: 1100 + 60 * ease((u - tb) / 0.5) };
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#ffe9c2" />
      <g transform={`translate(540 800) scale(${0.94 + 0.06 * enter}) translate(-540 -800)`} opacity={enter}>
        <rect x={80} y={300} width={920} height={1140} rx={40} fill="#fff8e6" stroke={INK} strokeWidth={14} />
        <rect x={RX0} y={RY0} width={RW} height={RH} rx={18} fill="#ffe9b8" stroke={INK} strokeWidth={16} />
        <rect x={RX0 + 20} y={RY0 + 20} width={RW - 40} height={80} rx={10} fill="#f2a23a" stroke={INK} strokeWidth={6} />
        <circle cx={cx} cy={cy} r={R} fill="#e0392b" fillOpacity={0.82} stroke={INK} strokeWidth={9} />
        {Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4 + 0.2; return <line key={i} x1={cx} y1={cy} x2={cx + R * Math.cos(a)} y2={cy + R * Math.sin(a)} stroke={INK} strokeWidth={6} opacity={0.7} />; })}
        <circle cx={cx} cy={cy} r={14} fill="#ffd447" stroke={INK} strokeWidth={5} />
        <circle cx={head.x} cy={head.y} r={54} fill="#ffffff" stroke={INK} strokeWidth={8} /><path d={`M ${head.x - 54} ${head.y - 6} A 54 54 0 0 1 ${head.x + 54} ${head.y - 6} Z`} fill="#2f7fd8" stroke={INK} strokeWidth={6} />
        <rect x={vase.x - 38} y={vase.y - 50} width={76} height={100} rx={26} fill="#2fa86b" stroke={INK} strokeWidth={7} />
        {crack > 0 && <polyline points={`${vase.x - 8},${vase.y - 50} ${vase.x + 10},${vase.y - 14} ${vase.x - 12},${vase.y + 8} ${vase.x + 6},${vase.y + 50}`} fill="none" stroke={INK} strokeWidth={7 * crack} strokeLinejoin="round" />}
        {u > tm && u < tm + 0.6 && <text x={head.x + 60} y={head.y - 70} fontFamily={FONT} fontWeight={900} fontSize={80} fill="#e0392b" stroke="#fff" strokeWidth={4} paintOrder="stroke">BUK!</text>}
        {u > tbar - 0.1 && u < tbar + 0.5 && <text x={vase.x - 100} y={vase.y + 100} fontFamily={FONT} fontWeight={900} fontSize={70} fill="#e0392b" stroke="#fff" strokeWidth={4} paintOrder="stroke">PRANG!</text>}
        <Tag x={540} y={440} text="RUANG SEMPIT" k={ease((u - ts) / 0.25)} />
        <Tag x={340} y={1200} text="MEMUKUL ORANG" k={ease((u - tm + 0.2) / 0.25)} bg="#e0392b" />
        <Tag x={740} y={1260} text="PECAH" k={ease((u - tb) / 0.25)} bg="#2f7fd8" />
      </g>
    </svg>
  );
};
