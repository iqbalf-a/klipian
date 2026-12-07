/* The one explain card (from "Rahasianya" to "Pesanan"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   A pane into the wall of a bamboo pole, framed in green bamboo: rows of cells, each packed with white starch grains ("pati"); on "makanan kumbang bubuk" a
   powder-post beetle walks in and eats grains as it goes; on "Dua sampai tiga bulan di kolam" pond water rises through the pane, on "terurai dan hanyut" the
   grains shrink and drift out with the flow; on "Kumbangnya kelaparan" the water has gone, the cells are empty and the beetle finds nothing: a question mark
   over it, its feelers down. The beetle has no face (B44). (The true fact: fresh bamboo stores starch, the food of Dinoderus minutus; two to three months in
   water the starch breaks down and washes out, so soaked bamboo is rarely attacked: Subyanto & Sulthoni 1979, AGRIS; UGM Jurnal Ilmu Kehutanan; BioResources.) */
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

// the pane into the bamboo wall: 5 columns by 6 rows of cells
const WX = 140, WY = 600, WW = 800, WH = 840, COLS = 5, ROWS = 6, CWID = WW / COLS, CHGT = WH / ROWS;
const CELLS = Array.from({ length: COLS * ROWS }, (_, i) => ({ c: i % COLS, r: Math.floor(i / COLS) }));
const GRAINS = CELLS.flatMap((cell, i) => Array.from({ length: 6 }, (_, k) => ({
  x: WX + cell.c * CWID + 26 + (CWID - 52) * rnd(i * 11 + k), y: WY + cell.r * CHGT + 26 + (CHGT - 52) * rnd(i * 17 + k + 3), rx: 13 + 6 * rnd(i * 5 + k), ry: 9 + 5 * rnd(i * 7 + k), a: 180 * rnd(i + k * 9), d: rnd(i * 3 + k * 13),
})));
/** where the beetle is (its centre), from "makanan" on: it walks in along the third row, eating */
const beetleX = (s: number) => -160 + 760 * ease(s / 2.6);
const BY = WY + 2.5 * CHGT;

const Beetle: React.FC<{ x: number; y: number; s: number; walk: number; sad: number }> = ({ x, y, s, walk, sad }) => {
  const step = Math.sin(walk * 14) * 10;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      {[-1, 0, 1].map((i) => <g key={i}><line x1={i * 34} y1={14} x2={i * 34 - 18 + (i % 2 ? step : -step)} y2={58} stroke={INK} strokeWidth={9} strokeLinecap="round" /><line x1={i * 34} y1={-14} x2={i * 34 - 18 + (i % 2 ? -step : step)} y2={-58} stroke={INK} strokeWidth={9} strokeLinecap="round" /></g>)}
      <ellipse cx={-10} cy={0} rx={82} ry={44} fill="#6b3a1f" stroke={INK} strokeWidth={8} />
      <line x1={-90} y1={0} x2={40} y2={0} stroke={INK} strokeWidth={5} />
      <ellipse cx={-40} cy={-16} rx={26} ry={9} fill="#a8683c" opacity={0.8} />
      <ellipse cx={82} cy={0} rx={30} ry={30} fill="#4f2a15" stroke={INK} strokeWidth={8} />
      <path d={`M 100 -14 Q 140 ${-50 + 40 * sad} 170 ${-40 + 60 * sad}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
      <path d={`M 100 14 Q 140 ${50 - 10 * sad} 170 ${40 + 20 * sad}`} fill="none" stroke={INK} strokeWidth={7} strokeLinecap="round" />
    </g>
  );
};

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const at = (w: number) => u - (w - cutawayAt[0]);
  const enter = ease(u / 0.35);
  const bug = at(T.makanan - 0.1), bx = WX + beetleX(bug), eaten = (x: number) => bug > 0 && x < bx + 40;
  const flood = ease(at(T.duaC - 0.1) / 0.9) * (1 - ease(at(T.kumbangnya - 0.4) / 0.6)), wash = ease(at(T.patinya - 0.05) / 1.3);
  const back = at(T.kumbangnya - 0.25), bx2 = WX + 260 + 180 * ease(back / 1.0), sad = ease(at(T.lapar - 0.1) / 0.5);
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#23362a" />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-20 + i * 130} y={1660} width={110} height={36} rx={18} fill="#5fb33a" opacity={0.3} />)}
      <g opacity={enter} transform={`translate(540 1020) scale(${0.94 + 0.06 * enter}) translate(-540 -1020)`}>
        {/* the bamboo frame round the pane: a green culm wall with a node band */}
        <rect x={WX - 50} y={WY - 50} width={WW + 100} height={WH + 100} rx={60} fill="#5fb33a" stroke={INK} strokeWidth={14} />
        <rect x={WX - 50} y={WY + WH / 2 - 16} width={WW + 100} height={32} fill="#3c7d28" stroke={INK} strokeWidth={6} />
        <rect x={WX} y={WY} width={WW} height={WH} rx={24} fill="#f3e6b2" stroke={INK} strokeWidth={10} />
        <clipPath id="win"><rect x={WX + 5} y={WY + 5} width={WW - 10} height={WH - 10} rx={20} /></clipPath>
        <g clipPath="url(#win)">
          {CELLS.map((cell, i) => <rect key={i} x={WX + cell.c * CWID + 8} y={WY + cell.r * CHGT + 8} width={CWID - 16} height={CHGT - 16} rx={22} fill="#fbf3d2" stroke="#c8b36a" strokeWidth={6} />)}
          {/* the starch grains: eaten where the beetle has been, then shrunk and washed out to the right */}
          {GRAINS.map((g, i) => {
            if (eaten(g.x) && Math.abs(g.y - BY) < CHGT * 0.75) return null;
            const w = clamp(wash * 1.6 - g.d * 0.6), k = 1 - 0.7 * w, dx = 520 * w * w;
            return w >= 0.99 ? null : <ellipse key={i} cx={g.x + dx} cy={g.y + 12 * Math.sin(u * 3 + i) * w} rx={g.rx * k} ry={g.ry * k} transform={`rotate(${g.a} ${g.x + dx} ${g.y})`} fill="#ffffff" stroke="#9c8a4a" strokeWidth={4} opacity={1 - w} />;
          })}
          {/* the pond water through the cells, with the flow */}
          {flood > 0.01 && <g>
            <rect x={WX} y={WY + WH * (1 - flood)} width={WW} height={WH * flood} fill="#4fa8d6" opacity={0.45} />
            {Array.from({ length: 7 }, (_, i) => { const y = WY + 80 + i * 115, x = WX - 160 + ((u * 260 + i * 140) % (WW + 320)); return <path key={i} d={`M ${x} ${y} l 110 0 m -34 -26 l 34 26 l -34 26`} fill="none" stroke="#ffffff" strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" opacity={0.75 * flood * (y > WY + WH * (1 - flood) ? 1 : 0)} />; })}
            {Array.from({ length: 12 }, (_, i) => { const y = WY + WH - ((u * 180 + i * 90) % WH), x = WX + 60 + 680 * rnd(i + 3); return y < WY + WH * (1 - flood) ? null : <circle key={`b${i}`} cx={x} cy={y} r={8 + 6 * rnd(i)} fill="none" stroke="#ffffff" strokeWidth={4} opacity={0.7 * flood} />; })}
          </g>}
          {/* the beetle: eats its way in, leaves when the water comes, comes back to empty cells */}
          {bug > 0 && flood < 0.5 && back < 0 && <Beetle x={bx} y={BY} s={0.9} walk={bug} sad={0} />}
          {back > 0 && <Beetle x={bx2} y={BY} s={0.9} walk={back < 1 ? back : 0} sad={sad} />}
        </g>
        {back > 0.5 && <text x={bx2 + 60} y={BY - 120} textAnchor="middle" fontFamily={FONT} fontWeight={900} fontSize={140 * ease((back - 0.5) / 0.3)} fill="#ffd447" stroke={INK} strokeWidth={8} paintOrder="stroke">?</text>}
      </g>
      <Tag x={540} y={430} text="RAHASIANYA: PATI" k={ease(u / 0.3) * (1 - ease(at(T.makanan - 0.3) / 0.2))} />
      <Tag x={540} y={430} text="MAKANAN KUMBANG" k={ease(at(T.makanan) / 0.3) * (1 - ease(at(T.duaC - 0.3) / 0.2))} bg="#6b3a1f" />
      <Tag x={540} y={430} text="2-3 BULAN DI KOLAM" k={ease(at(T.duaC) / 0.3) * (1 - ease(at(T.patinya - 0.3) / 0.2))} bg="#2f7fd8" />
      <Tag x={540} y={430} text="PATI TERURAI, HANYUT" k={ease(at(T.patinya) / 0.3) * (1 - ease(at(T.kumbangnya - 0.3) / 0.2))} bg="#2f9b6a" />
      <Tag x={540} y={430} text="KUMBANG KELAPARAN" k={ease(at(T.kumbangnya) / 0.3)} bg="#e8453c" />
    </svg>
  );
};
