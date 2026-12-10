/* The one explain card (from "Rahasianya" to "Kambingnya"), without people (B77 c), drawn new for this topic (B89). A pure function of the seconds `u` into the card.
   Two vines side by side with the same three leaves each and the same sun: the left vine carries seven fruits, the right one fruit. On "Rahasianya di daun"
   the leaves glow; on "Daun membuat makanan" golden sugar drops form in the leaves; on "untuk buah" they run down the vine. On "Tujuh buah berebut" the left
   stream splits seven ways and the seven fruits jostle, each getting a drop now and then, so "semuanya kecil"; on "Satu buah menerima semuanya" the right
   stream all goes into its one fruit, which swells, and on "jadi raksasa" it bursts out big. (The true fact: the leaves make the plant's sugars by
   photosynthesis and the fruits draw on them; fewer fruits share the same supply, so each grows heavier: Undip, J. Agro Complex 2019.) */
import React from "react";
import { rnd } from "../../src/ricks3/core.ts";
import { T, cutawayAt } from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const ease = (u: number) => { const k = clamp(u); return k * k * (3 - 2 * k); };
const FONT = "Outfit, Arial Black, sans-serif";
const INK = "#1b1d22";
const Tag: React.FC<{ x: number; y: number; text: string; k: number; bg?: string; fg?: string; fs?: number }> = ({ x, y, text, k, bg = INK, fg = "#fff6dc", fs = 64 }) => k <= 0 ? null : (
  <g transform={`translate(${x} ${y}) scale(${k})`}><rect x={-text.length * fs * 0.36 - 40} y={-fs * 0.8} width={text.length * fs * 0.72 + 80} height={fs * 1.6} rx={26} fill={bg} stroke={INK} strokeWidth={6} /><text textAnchor="middle" y={fs * 0.37} fontFamily={FONT} fontWeight={900} fontSize={fs} fill={fg}>{text}</text></g>
);

/** a lobed leaf at (x, y), turned by `rot`, glowing by `glow` */
const Leaf: React.FC<{ x: number; y: number; s: number; rot: number; glow: number }> = ({ x, y, s, rot, glow }) => {
  const pts = Array.from({ length: 49 }, (_, i) => { const a = (i / 48) * Math.PI * 2, r = 70 * s * (0.55 + 0.45 * Math.abs(Math.cos(1.5 * a))); return `${(r * Math.cos(a)).toFixed(1)},${(r * Math.sin(a) * 0.85).toFixed(1)}`; });
  return <g transform={`translate(${x} ${y}) rotate(${rot})`}>
    {glow > 0 && <ellipse rx={95 * s} ry={80 * s} fill="#fff27a" opacity={0.45 * glow} />}
    <polygon points={pts.join(" ")} fill="#3f9a2e" stroke={INK} strokeWidth={6} strokeLinejoin="round" />
    <path d={`M 0 0 L ${50 * s} 0 M 0 0 L ${-30 * s} ${-36 * s} M 0 0 L ${-30 * s} ${36 * s}`} stroke="#2a6b1e" strokeWidth={5} strokeLinecap="round" />
  </g>;
};
/** a watermelon seen from the side at (x, y), radius r: a green oval, dark wavy stripes, a highlight */
const Melon: React.FC<{ x: number; y: number; r: number; id: string; wob?: number }> = ({ x, y, r, id, wob = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${wob})`}>
    <clipPath id={id}><ellipse rx={r * 1.25} ry={r} /></clipPath>
    <ellipse rx={r * 1.25} ry={r} fill="#7fb84a" />
    <g clipPath={`url(#${id})`}>{Array.from({ length: 7 }, (_, k) => { const yy = -r + (2 * r * (k + 0.5)) / 7; return <path key={k} d={`M ${-r * 1.3} ${yy} q ${r * 0.32} ${-r * 0.12} ${r * 0.65} 0 t ${r * 0.65} 0 t ${r * 0.65} 0 t ${r * 0.65} 0`} stroke="#235a20" strokeWidth={Math.max(3, r * 0.13)} fill="none" />; })}</g>
    <ellipse rx={r * 1.25} ry={r} fill="none" stroke={INK} strokeWidth={6} />
    <ellipse cx={-r * 0.45} cy={-r * 0.45} rx={r * 0.3} ry={r * 0.14} fill="#ffffff" opacity={0.35} />
  </g>
);

// the two vines: the leaves at the top, the stem down; the left one's seven fruits along a zig-zag, the right one's single fruit
const L_X = 280, R_X = 800, LEAF_Y = 470, STEM_END = 700;
const SEVEN = Array.from({ length: 7 }, (_, i) => ({ x: L_X + (i % 2 ? 95 : -95) * (i === 6 ? 0 : 1), y: 760 + 68 * i }));
const LEAVES = [[-110, -20, -20], [0, -60, 10], [110, -15, 30]];
/** a sugar drop's path: from a leaf to the stem's foot, then out to its fruit; k 0..1 along it */
const drop = (x0: number, lx: number, ly: number, tx: number, ty: number, k: number): [number, number] => {
  if (k < 0.45) { const u = k / 0.45; return [x0 + lx * (1 - u), LEAF_Y + ly * (1 - u) + (STEM_END - LEAF_Y - ly) * u * u]; }
  const u = (k - 0.45) / 0.55; return [x0 + (tx - x0) * u, STEM_END + (ty - STEM_END) * u];
};
const N = 42;   // the drops in flight on each vine

export const Cutaway: React.FC<{ u: number }> = ({ u }) => {
  const t = cutawayAt[0] + u, at = (x: number) => t - x;
  const enter = ease(u / 0.35);
  const glow = ease(at(T.rahasia) / 0.6), make = ease(at(T.daun2) / 0.6), flow = ease(at(T.untuk) / 0.5);
  const split = ease(at(T.tujuh2) / 0.5), small = ease(at(T.kecil2 - 0.2) / 0.5), one = ease(at(T.satu2) / 0.5), giant = ease(at(T.raksasa - 0.1) / 0.45);
  const jostle = at(T.berebut) > 0 && at(T.kecil2 + 0.6) < 0 ? Math.sin(t * 22) * 6 : 0;
  const pop = t >= T.raksasa ? Math.exp(-(t - T.raksasa) * 3) * Math.sin((t - T.raksasa) * 16) : 0;
  const rL = 30 + 12 * flow * split, rR = 34 + 30 * flow + 90 * one + 46 * giant + 10 * pop;
  return (
    <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ position: "absolute", inset: 0 }}>
      <rect width={1080} height={1920} fill="#eaf6dc" />
      <g opacity={enter} transform={`translate(540 960) scale(${0.94 + 0.06 * enter}) translate(-540 -960)`}>
        {/* the sun over both vines, the same light for each */}
        <g transform="translate(540 300)">
          {Array.from({ length: 12 }, (_, i) => <line key={i} x1={0} y1={0} x2={150 * Math.cos((i * Math.PI) / 6 + u * 0.4)} y2={150 * Math.sin((i * Math.PI) / 6 + u * 0.4)} stroke="#ffc93a" strokeWidth={10} strokeLinecap="round" opacity={0.4 + 0.4 * make} />)}
          <circle r={70} fill="#ffd447" stroke={INK} strokeWidth={6} />
        </g>
        <line x1={540} y1={420} x2={540} y2={1240} stroke={INK} strokeWidth={4} strokeDasharray="18 16" opacity={0.35} />
        {[L_X, R_X].map((x, side) => <g key={side}>
          {/* the stem and the runners to the fruits */}
          <path d={`M ${x} ${LEAF_Y} L ${x} ${STEM_END}`} stroke="#4f8a2a" strokeWidth={16} strokeLinecap="round" />
          {side === 0 ? SEVEN.map((f, i) => <path key={i} d={`M ${x} ${STEM_END} Q ${x} ${f.y - 30} ${f.x} ${f.y}`} stroke="#4f8a2a" strokeWidth={8} fill="none" strokeLinecap="round" />)
            : <path d={`M ${x} ${STEM_END} L ${x} 950`} stroke="#4f8a2a" strokeWidth={10} strokeLinecap="round" />}
          {LEAVES.map(([dx, dy, rot], i) => <Leaf key={i} x={x + dx} y={LEAF_Y + dy} s={1.05} rot={rot + 4 * Math.sin(u * 2 + i)} glow={glow} />)}
          {/* the sugar drops: made in the leaves, down the stem, then to the fruits */}
          {make > 0 && Array.from({ length: N }, (_, k) => {
            const ph = (u * 0.55 + k / N) % 1, leaf = LEAVES[k % 3], tgt = side === 0 ? SEVEN[k % 7] : { x: R_X, y: 950 };
            const kk = flow > 0 ? ph : Math.min(ph, 0.02);
            const [px, py] = drop(x, leaf[0], leaf[1], side === 0 && split > 0 ? tgt.x : x, side === 0 && split > 0 ? tgt.y : 950, kk);
            const a = flow > 0 ? 1 - ease((ph - 0.9) / 0.1) : make;
            return <circle key={k} cx={px + 4 * Math.sin(k)} cy={py} r={11} fill="#ffcf2e" stroke="#b8860b" strokeWidth={3} opacity={a} />;
          })}
        </g>)}
        {/* the seven fruits, jostling and small */}
        {SEVEN.map((f, i) => <Melon key={i} id={`semangka-s${i}`} x={f.x} y={f.y} r={rL * (0.92 + 0.12 * rnd(i))} wob={jostle * (i % 2 ? 1 : -1)} />)}
        {/* the one fruit, swelling to a giant */}
        <Melon id="semangka-one" x={R_X} y={950 + rR * 0.3} r={rR} />
        {giant > 0 && Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * Math.PI * 2; return <line key={i} x1={R_X + Math.cos(a) * (rR * 1.35)} y1={1000 + Math.sin(a) * (rR * 1.15)} x2={R_X + Math.cos(a) * (rR * 1.35 + 60 * giant)} y2={1000 + Math.sin(a) * (rR * 1.15 + 60 * giant)} stroke={INK} strokeWidth={8} strokeLinecap="round" opacity={1 - ease(at(T.raksasa + 0.5) / 0.4)} />; })}
        {/* the labels of the two vines, the legend of the drops */}
        <Tag x={L_X} y={1540} text="7 BUAH" k={ease(at(T.tujuh2) / 0.3)} bg="#e8453c" fs={60} />
        <Tag x={R_X} y={1540} text="1 BUAH" k={ease(at(T.satu2) / 0.3)} bg="#2f9b4a" fs={60} />
        {make > 0 && <g transform={`translate(330 1720) scale(${make})`}><circle r={20} fill="#ffcf2e" stroke="#b8860b" strokeWidth={4} /><text x={36} y={14} fontFamily={FONT} fontWeight={900} fontSize={44} fill={INK}>MAKANAN DARI DAUN</text></g>}
        {small > 0 && <Tag x={L_X} y={650} text="KECIL" k={small * (1 - ease(at(T.satu2) / 0.3))} bg="#ffffff" fg={INK} fs={48} />}
      </g>
      <Tag x={540} y={150} text="RAHASIANYA: DAUN" k={ease(u / 0.3) * (1 - ease(at(T.daun2 - 0.3) / 0.2))} bg="#2f9b4a" />
      <Tag x={540} y={150} text="DAUN = DAPUR" k={ease(at(T.daun2) / 0.3) * (1 - ease(at(T.tujuh2 - 0.3) / 0.2))} bg="#e0a020" />
      <Tag x={540} y={150} text="7 BUAH BEREBUT" k={ease(at(T.tujuh2) / 0.3) * (1 - ease(at(T.satu2 - 0.3) / 0.2))} bg="#e8453c" />
      <Tag x={540} y={150} text="1 BUAH DAPAT SEMUA" k={ease(at(T.satu2) / 0.3)} bg="#2f6fd8" />
    </svg>
  );
};
