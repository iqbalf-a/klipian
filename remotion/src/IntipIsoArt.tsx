/* Channel art for intip Iso (the 2.5D isometric look, the klipian intip account's second channel; ian 2026-12-11): avatar 800x800 and banner
   2048x1152, stills for YouTube Studio. Flat tones of the iso kit (ISO, light from the top-left), the intip yellow as the one accent. */
import React from "react";
import { AbsoluteFill } from "remotion";
import { IsoBlock } from "./components/Iso.tsx";
import type { P2, P3, Tones } from "./iso.ts";
import { BLACK, FONT_BOLD, G4, ISO, WHITE, YELLOW, YELLOW_D } from "./tokens.ts";
import { useFonts } from "./FunFact.tsx";

type Piece = { a: P3; b: P3; tones: Tones };
/** a floating diorama: a slab of soil with grass on top, a house (door, window, a stepped roof), a tree, a bush; v varies it */
const diorama = (v: number): Piece[] => {
  const roof = v % 2 ? ISO.brass : ISO.dark, hx = v % 3 === 1 ? 0.4 : 0;
  return [
    { a: [-2, -2, -0.9], b: [2, 2, -0.15], tones: ISO.soil },
    { a: [-2, -2, -0.15], b: [2, 2, 0], tones: ISO.grass },
    { a: [-1.5 + hx, -1.3, 0], b: [0.1 + hx, 0.3, 1.1], tones: ISO.wall },
    { a: [-1.65 + hx, -1.45, 1.1], b: [0.25 + hx, 0.45, 1.3], tones: roof },
    { a: [-1.35 + hx, -1.15, 1.3], b: [-0.05 + hx, 0.15, 1.5], tones: roof },
    { a: [0.1 + hx, -0.95, 0.45], b: [0.13 + hx, -0.45, 0.85], tones: ISO.water },
    { a: [-0.95 + hx, 0.3, 0], b: [-0.5 + hx, 0.33, 0.75], tones: ISO.dark },
    { a: [0.95, -1.45, 0], b: [1.2, -1.2, 0.65], tones: ISO.soil },
    { a: [0.6, -1.75, 0.65], b: [1.5, -0.85, 1.55], tones: ISO.leaf },
    { a: [-1.85, 0.8, 0], b: [-1.2, 1.5, 0.45], tones: ISO.leaf },
    { a: [0.9, 0.9, 0], b: [1.4, 1.4, 0.3], tones: ISO.stone },
  ];
};
const Diorama: React.FC<{ u: number; o: P2; v?: number }> = ({ u, o, v = 0 }) => <g>{diorama(v).map((p, i) => <IsoBlock key={i} a={p.a} b={p.b} u={u} o={o} tones={p.tones} />)}</g>;

/** the intip lens: a yellow ring with a dark rim, pale glass, a dark handle to the lower right */
const Lens: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g>
    <line x1={x + r * 0.72} y1={y + r * 0.72} x2={x + r * 1.45} y2={y + r * 1.45} stroke={BLACK} strokeWidth={r * 0.26} strokeLinecap="round" />
    <circle cx={x} cy={y} r={r} fill={WHITE} fillOpacity={0.28} stroke={BLACK} strokeWidth={r * 0.26} />
    <circle cx={x} cy={y} r={r} fill="none" stroke={YELLOW} strokeWidth={r * 0.16} />
    <path d={`M ${x - r * 0.55} ${y - r * 0.2} A ${r * 0.6} ${r * 0.6} 0 0 1 ${x - r * 0.15} ${y - r * 0.6}`} fill="none" stroke={WHITE} strokeWidth={r * 0.09} strokeLinecap="round" />
  </g>
);

export const IntipIsoAvatar: React.FC = () => (
  <AbsoluteFill style={{ background: `radial-gradient(circle at 45% 40%, ${WHITE} 0%, ${G4} 75%)` }}>
    <svg width={800} height={800} viewBox="0 0 800 800">
      <Diorama u={92} o={[400, 430]} />
      <Lens x={330} y={350} r={150} />
    </svg>
  </AbsoluteFill>
);

export const IntipIsoBanner: React.FC = () => {
  useFonts();
  return (
    <AbsoluteFill style={{ background: `radial-gradient(ellipse at 50% 50%, ${WHITE} 0%, ${G4} 80%)` }}>
      <svg width={2048} height={1152} viewBox="0 0 2048 1152">
        {/* a row of floating dioramas, the outer ones fill the TV view; the safe area (x 406..1641, y 407..745) keeps the title and two of them */}
        <Diorama u={30} o={[150, 300]} v={1} /><Diorama u={34} o={[250, 860]} v={2} />
        <Diorama u={44} o={[560, 600]} v={0} />
        <Diorama u={44} o={[1490, 600]} v={3} />
        <Diorama u={30} o={[1900, 290]} v={4} /><Diorama u={34} o={[1800, 870]} v={5} />
        <circle cx={1024} cy={160} r={60} fill={YELLOW} stroke={YELLOW_D} strokeWidth={8} />
      </svg>
      <div style={{ position: "absolute", left: 724, width: 600, top: 470, textAlign: "center", fontFamily: FONT_BOLD }}>
        <div style={{ fontWeight: 700, fontSize: 112, lineHeight: 1, color: BLACK, whiteSpace: "nowrap" }}>
          intip <span style={{ background: YELLOW, padding: "0 18px", borderRadius: 14 }}>Iso</span>
        </div>
        <div style={{ marginTop: 22, fontWeight: 400, fontSize: 34, color: BLACK }}>fakta sehari-hari dalam diorama mini</div>
      </div>
    </AbsoluteFill>
  );
};
