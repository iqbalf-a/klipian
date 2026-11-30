/* The cast of "Kenapa pusing saat berdiri tiba-tiba?", drawn for THIS video only (B43): flat, two tones, no outlines, light from the top left, big dark eyes with a highlight, blush.
   Kak Laras: a young barber, slim and tall, a short bob with a side fringe, a black barber apron with two pockets and a comb, rolled sleeves.
   Galih: a high-school student, a spiky black quiff, a white school shirt with a badge on the pocket, grey trousers, a slim build.
   Opa Hendra: an old man (the only one with glasses), white hair round a bald crown, a brown shirt with small dots, a round belly, a walking stick.
   The little sister: pigtails with yellow ties, a blue pinafore dress over a white T-shirt, small and round.
   A standing person stands on (0,0); a seated person sits on the seat point (0,0) with the shins hanging down to `shin`. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT1, METAL, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";

export type Expr = "calm" | "happy" | "grin" | "surprised" | "dizzy" | "puzzled";
export type Look = {
  skin: string; shade: string; hair: "bob" | "quiff" | "crown" | "pigtails"; hairColor: string;
  top: string; topShade: string; bottom: string; kind: "apron" | "school" | "dots" | "dress"; wf: number; glasses?: boolean;
};
export const LOOKS: Record<"laras" | "galih" | "opa" | "adik", Look> = {
  laras: { skin: SKIN_A, shade: SKIN_B, hair: "bob", hairColor: COFFEE, top: HOT1, topShade: SKIN_B, bottom: G1, kind: "apron", wf: 0.92 },
  galih: { skin: SKIN_B, shade: COFFEE_LIGHT, hair: "quiff", hairColor: BLACK, top: WHITE, topShade: G3, bottom: G2, kind: "school", wf: 0.9 },
  opa: { skin: SKIN_B, shade: COFFEE_LIGHT, hair: "crown", hairColor: G4, top: COFFEE_LIGHT, topShade: COFFEE, bottom: G1, kind: "dots", wf: 1.25, glasses: true },
  adik: { skin: SKIN_A, shade: SKIN_B, hair: "pigtails", hairColor: G1, top: STEAM, topShade: G3, bottom: STEAM, kind: "dress", wf: 1.0 },
};

const rad = (d: number) => (d * Math.PI) / 180;

/** The head with its face and hair; (0, hy) is the centre. */
const Head: React.FC<{ u: number; hy: number; L: Look; expr: Expr; open: number; tilt?: number }> = ({ u, hy, L, expr, open, tilt = 0 }) => {
  const eyeOpen = expr === "dizzy" ? 0.35 : open;
  const eye = (x: number) => expr === "surprised"
    ? <g><ellipse cx={x} cy={hy} rx={0.13 * u} ry={0.17 * u} fill={WHITE} /><circle cx={x} cy={hy} r={0.08 * u} fill={BLACK} /></g>
    : <g><ellipse cx={x} cy={hy} rx={0.1 * u} ry={0.14 * u * eyeOpen + 0.012 * u} fill={BLACK} /><circle cx={x - 0.03 * u} cy={hy - 0.05 * u} r={0.035 * u} fill={WHITE} opacity={eyeOpen > 0.5 ? 1 : 0} /></g>;
  const m = hy + 0.36 * u;
  const mouth = expr === "happy" || expr === "grin"
    ? <path d={`M ${-0.18 * u} ${m - 0.04 * u} Q 0 ${m + (expr === "grin" ? 0.22 : 0.16) * u} ${0.18 * u} ${m - 0.04 * u} Z`} fill={BLACK} />
    : expr === "surprised" ? <ellipse cx={0} cy={m + 0.02 * u} rx={0.08 * u} ry={0.11 * u} fill={BLACK} />
    : expr === "dizzy" ? <path d={`M ${-0.16 * u} ${m} q ${0.08 * u} ${-0.06 * u} ${0.16 * u} 0 t ${0.16 * u} 0`} stroke={BLACK} strokeWidth={0.045 * u} fill="none" strokeLinecap="round" />
    : expr === "puzzled" ? <path d={`M ${-0.1 * u} ${m + 0.02 * u} L ${0.12 * u} ${m - 0.02 * u}`} stroke={BLACK} strokeWidth={0.05 * u} strokeLinecap="round" />
    : <path d={`M ${-0.11 * u} ${m} Q 0 ${m + 0.06 * u} ${0.11 * u} ${m}`} stroke={BLACK} strokeWidth={0.05 * u} fill="none" strokeLinecap="round" />;
  const browY = hy - 0.27 * u, bt = expr === "puzzled" ? 0.06 : expr === "surprised" ? -0.05 : expr === "dizzy" ? 0.04 : 0;
  return (
    <g transform={`rotate(${tilt} 0 ${hy + 0.8 * u})`}>
      {L.hair === "pigtails" && [-1, 1].map((s) => <g key={s}><ellipse cx={s * 1.0 * u} cy={hy - 0.1 * u} rx={0.28 * u} ry={0.4 * u} fill={L.hairColor} /><circle cx={s * 0.86 * u} cy={hy - 0.4 * u} r={0.09 * u} fill={YELLOW} /></g>)}
      {L.hair === "bob" && <path d={`M ${-1.02 * u} ${hy + 0.45 * u} Q ${-1.15 * u} ${hy - 0.95 * u} 0 ${hy - 0.98 * u} Q ${1.15 * u} ${hy - 0.95 * u} ${1.02 * u} ${hy + 0.45 * u} Z`} fill={L.hairColor} />}
      {/* ears */}
      {[-1, 1].map((s) => <ellipse key={s} cx={s * 0.92 * u} cy={hy + 0.08 * u} rx={0.15 * u} ry={0.2 * u} fill={L.shade} />)}
      <ellipse cx={0} cy={hy} rx={0.92 * u} ry={0.84 * u} fill={L.skin} />
      <ellipse cx={0.3 * u} cy={hy + 0.12 * u} rx={0.6 * u} ry={0.68 * u} fill={L.shade} opacity={0.22} />
      {L.hair === "bob" && <path d={`M ${-0.95 * u} ${hy - 0.1 * u} Q ${-0.8 * u} ${hy - 0.9 * u} ${0.1 * u} ${hy - 0.86 * u} Q ${0.9 * u} ${hy - 0.8 * u} ${0.95 * u} ${hy - 0.2 * u} Q ${0.3 * u} ${hy - 0.55 * u} ${-0.4 * u} ${hy - 0.3 * u} Z`} fill={L.hairColor} />}
      {L.hair === "quiff" && <path d={`M ${-0.9 * u} ${hy - 0.2 * u} L ${-0.75 * u} ${hy - 0.95 * u} L ${-0.45 * u} ${hy - 0.78 * u} L ${-0.2 * u} ${hy - 1.12 * u} L ${0.1 * u} ${hy - 0.82 * u} L ${0.4 * u} ${hy - 1.06 * u} L ${0.6 * u} ${hy - 0.78 * u} L ${0.92 * u} ${hy - 0.85 * u} L ${0.9 * u} ${hy - 0.25 * u} Q ${0.2 * u} ${hy - 0.6 * u} ${-0.9 * u} ${hy - 0.2 * u} Z`} fill={L.hairColor} />}
      {L.hair === "crown" && [-1, 1].map((s) => <path key={s} d={`M ${s * 0.92 * u} ${hy + 0.05 * u} Q ${s * 0.98 * u} ${hy - 0.6 * u} ${s * 0.5 * u} ${hy - 0.74 * u} Q ${s * 0.72 * u} ${hy - 0.3 * u} ${s * 0.8 * u} ${hy + 0.1 * u} Z`} fill={L.hairColor} />)}
      {L.hair === "pigtails" && <path d={`M ${-0.92 * u} ${hy - 0.05 * u} Q ${-0.9 * u} ${hy - 0.9 * u} 0 ${hy - 0.88 * u} Q ${0.9 * u} ${hy - 0.9 * u} ${0.92 * u} ${hy - 0.05 * u} Q ${0.5 * u} ${hy - 0.45 * u} 0 ${hy - 0.5 * u} Q ${-0.5 * u} ${hy - 0.45 * u} ${-0.92 * u} ${hy - 0.05 * u} Z`} fill={L.hairColor} />}
      <ellipse cx={-0.55 * u} cy={hy + 0.24 * u} rx={0.14 * u} ry={0.08 * u} fill={BLUSH} opacity={0.55} />
      <ellipse cx={0.55 * u} cy={hy + 0.24 * u} rx={0.14 * u} ry={0.08 * u} fill={BLUSH} opacity={0.55} />
      {eye(-0.32 * u)}{eye(0.32 * u)}
      <path d={`M ${-0.48 * u} ${browY - bt * u} L ${-0.18 * u} ${browY + bt * u}`} stroke={L.hair === "crown" ? G3 : BLACK} strokeWidth={0.06 * u} strokeLinecap="round" />
      <path d={`M ${0.18 * u} ${browY - (expr === "puzzled" ? -0.08 : bt) * u} L ${0.48 * u} ${browY + (expr === "puzzled" ? -0.08 : bt) * u}`} stroke={L.hair === "crown" ? G3 : BLACK} strokeWidth={0.06 * u} strokeLinecap="round" />
      {L.glasses && <g fill="none" stroke={G1} strokeWidth={0.05 * u}><rect x={-0.56 * u} y={hy - 0.16 * u} width={0.44 * u} height={0.32 * u} rx={0.08 * u} /><rect x={0.12 * u} y={hy - 0.16 * u} width={0.44 * u} height={0.32 * u} rx={0.08 * u} /><line x1={-0.12 * u} y1={hy - 0.04 * u} x2={0.12 * u} y2={hy - 0.04 * u} /></g>}
      {mouth}
    </g>
  );
};

/** The body's clothes from the shoulders (top) to the hip. */
const Torso: React.FC<{ u: number; top: number; hip: number; L: Look }> = ({ u, top, hip, L }) => {
  const bw = 0.6 * u * L.wf;
  return (
    <g>
      <rect x={-bw} y={top} width={2 * bw} height={hip - top} rx={0.3 * u} fill={L.top} />
      <rect x={0.15 * bw} y={top} width={0.85 * bw} height={hip - top} rx={0.28 * u} fill={L.topShade} opacity={0.35} />
      {L.kind === "apron" && <g>
        <path d={`M ${-0.62 * bw} ${top + 0.12 * u} L ${0.62 * bw} ${top + 0.12 * u} L ${0.8 * bw} ${hip + 0.25 * u} L ${-0.8 * bw} ${hip + 0.25 * u} Z`} fill={G1} />
        <rect x={0.05 * bw} y={top + 0.1 * u} width={0.75 * bw} height={hip - top + 0.15 * u} fill={BLACK} opacity={0.35} />
        {[-1, 1].map((s) => <rect key={s} x={s * 0.45 * bw - 0.2 * u} y={hip - 0.35 * u} width={0.4 * u} height={0.3 * u} rx={0.06 * u} fill={G2} />)}
        <rect x={-0.45 * bw - 0.05 * u} y={hip - 0.52 * u} width={0.06 * u} height={0.22 * u} fill={METAL} />
        <rect x={-0.45 * bw + 0.03 * u} y={hip - 0.5 * u} width={0.06 * u} height={0.2 * u} fill={METAL} />
      </g>}
      {L.kind === "school" && <g>
        <path d={`M ${-0.3 * u} ${top} L 0 ${top + 0.3 * u} L ${0.3 * u} ${top} Z`} fill={G4} />
        <rect x={-0.03 * u} y={top + 0.3 * u} width={0.06 * u} height={hip - top - 0.3 * u} fill={G4} />
        <rect x={-0.55 * bw} y={top + 0.32 * u} width={0.34 * u} height={0.28 * u} rx={0.04 * u} fill={G4} />
        <circle cx={-0.55 * bw + 0.17 * u} cy={top + 0.44 * u} r={0.08 * u} fill={YELLOW_D} />
      </g>}
      {L.kind === "dots" && <g>
        <ellipse cx={0} cy={hip - 0.3 * u} rx={bw * 0.95} ry={0.42 * u} fill={L.top} />
        <ellipse cx={0.2 * bw} cy={hip - 0.24 * u} rx={bw * 0.7} ry={0.34 * u} fill={L.topShade} opacity={0.3} />
        {[[-0.5, 0.3], [0.1, 0.25], [0.6, 0.4], [-0.2, 0.6], [0.4, 0.75], [-0.6, 0.85], [0.05, 0.95]].map(([x, y], i) => <circle key={i} cx={x * bw} cy={top + y * u} r={0.05 * u} fill={COFFEE} />)}
        <path d={`M ${-0.22 * u} ${top} L 0 ${top + 0.22 * u} L ${0.22 * u} ${top} Z`} fill={L.topShade} />
      </g>}
      {L.kind === "dress" && <g>
        <path d={`M ${-0.55 * bw} ${top + 0.25 * u} L ${0.55 * bw} ${top + 0.25 * u} L ${1.15 * bw} ${hip + 0.35 * u} L ${-1.15 * bw} ${hip + 0.35 * u} Z`} fill={STEAM} />
        <path d={`M ${0.1 * bw} ${top + 0.25 * u} L ${0.55 * bw} ${top + 0.25 * u} L ${1.15 * bw} ${hip + 0.35 * u} L ${0.2 * bw} ${hip + 0.35 * u} Z`} fill={G3} opacity={0.35} />
        {[-1, 1].map((s) => <rect key={s} x={s * 0.4 * bw - 0.05 * u} y={top} width={0.1 * u} height={0.3 * u} fill={STEAM} />)}
      </g>}
    </g>
  );
};

const Arm: React.FC<{ u: number; sx: number; sy: number; ang: number; L: Look; hand?: React.ReactNode }> = ({ u, sx, sy, ang, L, hand }) => {
  const ex = sx + 0.64 * u * Math.cos(rad(ang)), ey = sy + 0.64 * u * Math.sin(rad(ang));
  const sleeve = L.kind === "apron" ? L.skin : L.top;
  return (
    <g>
      <line x1={sx} y1={sy} x2={ex} y2={ey} stroke={sleeve} strokeWidth={0.28 * u} strokeLinecap="round" />
      <line x1={sx} y1={sy} x2={sx + 0.25 * u * Math.cos(rad(ang))} y2={sy + 0.25 * u * Math.sin(rad(ang))} stroke={L.kind === "apron" ? HOT1 : L.top} strokeWidth={0.32 * u} strokeLinecap="round" />
      <circle cx={ex} cy={ey} r={0.16 * u} fill={L.skin} />
      {hand && <g transform={`translate(${ex} ${ey})`}>{hand}</g>}
    </g>
  );
};

/** A standing person. `la`, `ra`: the arm angles in degrees (90 = straight down); `wob` rocks the whole body about the feet; `squat` bends the knees (0..1). */
export const Stand: React.FC<{ u: number; L: Look; expr: Expr; la: number; ra: number; open: number; wob?: number; squat?: number; tilt?: number; lh?: React.ReactNode; rh?: React.ReactNode; heart?: number }> =
  ({ u, L, expr, la, ra, open, wob = 0, squat = 0, tilt = 0, lh, rh, heart = 0 }) => {
    const legH = 0.62 * u * (1 - 0.3 * squat), hip = -legH, top = hip - 0.95 * u, hy = top - 0.76 * u, sw = 0.55 * u * L.wf;
    const short = L.kind === "dress";
    return (
      <g transform={`rotate(${wob} 0 0)`}>
        <ellipse cx={0} cy={6} rx={1.3 * u} ry={0.14 * u} fill={BLACK} opacity={0.14} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <path d={`M ${s * 0.28 * u} ${hip} Q ${s * (0.28 + 0.25 * squat) * u} ${hip + legH * 0.5} ${s * 0.3 * u} ${-0.16 * u}`} stroke={short ? L.skin : L.bottom} strokeWidth={0.32 * u} fill="none" strokeLinecap="round" />
            <rect x={s * 0.3 * u - 0.24 * u} y={-0.22 * u} width={0.5 * u} height={0.22 * u} rx={0.1 * u} fill={short ? YELLOW_D : BLACK} />
          </g>
        ))}
        <Arm u={u} sx={-sw} sy={top + 0.25 * u} ang={la} L={L} hand={lh} />
        <Torso u={u} top={top} hip={hip + 0.08 * u} L={L} />
        {heart > 0 && <g transform={`translate(${-0.2 * u} ${top + 0.42 * u}) scale(${heart})`}><path d="M 0 6 C -14 -8 -26 6 0 22 C 26 6 14 -8 0 6 Z" fill={BLUSH} /></g>}
        <Arm u={u} sx={sw} sy={top + 0.25 * u} ang={ra} L={L} hand={rh} />
        <Head u={u} hy={hy} L={L} expr={expr} open={open} tilt={tilt} />
      </g>
    );
  };

/** A seated person: hips on the seat point (0,0), the shins hanging to `shin` below it; `cape` draws the barber cape over the body. */
export const Sit: React.FC<{ u: number; L: Look; expr: Expr; open: number; shin: number; cape?: boolean; la?: number; ra?: number; lh?: React.ReactNode; rh?: React.ReactNode; tilt?: number }> =
  ({ u, L, expr, open, shin, cape, la = 70, ra = 110, lh, rh, tilt = 0 }) => {
    const top = -0.95 * u, hy = top - 0.76 * u, sw = 0.55 * u * L.wf, short = L.kind === "dress";
    return (
      <g>
        {[-1, 1].map((s) => (
          <g key={s}>
            <rect x={s * 0.3 * u - 0.18 * u} y={-0.1 * u} width={0.36 * u} height={0.3 * u} rx={0.14 * u} fill={short ? STEAM : L.bottom} />
            <line x1={s * 0.32 * u} y1={0.15 * u} x2={s * 0.34 * u} y2={shin - 0.15 * u} stroke={short ? L.skin : L.bottom} strokeWidth={0.3 * u} strokeLinecap="round" />
            <rect x={s * 0.34 * u - 0.24 * u} y={shin - 0.2 * u} width={0.5 * u} height={0.2 * u} rx={0.09 * u} fill={short ? YELLOW_D : BLACK} />
          </g>
        ))}
        {!cape && <Arm u={u} sx={-sw} sy={top + 0.25 * u} ang={ra} L={L} hand={lh} />}
        <Torso u={u} top={top} hip={0.1 * u} L={L} />
        {!cape && <Arm u={u} sx={sw} sy={top + 0.25 * u} ang={la} L={L} hand={rh} />}
        {cape && <g>
          <path d={`M ${-0.35 * u} ${top - 0.05 * u} L ${0.35 * u} ${top - 0.05 * u} L ${1.35 * u} ${0.55 * u} L ${-1.35 * u} ${0.55 * u} Z`} fill={WHITE} />
          {[-0.9, -0.3, 0.3, 0.9].map((x) => <path key={x} d={`M ${x * 0.3 * u} ${top} L ${x * 1.25 * u} ${0.55 * u}`} stroke={STEAM} strokeWidth={0.07 * u} />)}
          <path d={`M 0 ${top - 0.05 * u} L ${0.35 * u} ${top - 0.05 * u} L ${1.35 * u} ${0.55 * u} L ${0.2 * u} ${0.55 * u} Z`} fill={G3} opacity={0.3} />
          <rect x={-0.38 * u} y={top - 0.12 * u} width={0.76 * u} height={0.12 * u} rx={0.05 * u} fill={STEAM} />
          {rh && <g transform={`translate(${0.9 * u} ${-0.05 * u})`}>{rh}</g>}
        </g>}
        <Head u={u} hy={hy} L={L} expr={expr} open={open} tilt={tilt} />
      </g>
    );
  };

/** Galih's phone: a dark slab with a lit screen and a time line. */
export const Phone: React.FC<{ u: number }> = ({ u }) => (
  <g transform="rotate(-14)">
    <rect x={-0.16 * u} y={-0.32 * u} width={0.32 * u} height={0.56 * u} rx={0.06 * u} fill={G1} />
    <rect x={-0.12 * u} y={-0.27 * u} width={0.24 * u} height={0.44 * u} rx={0.04 * u} fill={STEAM} />
    <rect x={-0.08 * u} y={-0.18 * u} width={0.16 * u} height={0.06 * u} rx={0.02 * u} fill={WHITE} />
  </g>
);
/** The clipper in Kak Laras's hand: a body, a metal blade comb and a cord. */
export const Clipper: React.FC<{ u: number; buzz: number }> = ({ u, buzz }) => (
  <g transform={`translate(${buzz} 0) rotate(-35)`}>
    <rect x={-0.1 * u} y={-0.42 * u} width={0.2 * u} height={0.5 * u} rx={0.08 * u} fill={G1} />
    <rect x={-0.1 * u} y={-0.42 * u} width={0.08 * u} height={0.5 * u} rx={0.04 * u} fill={G2} />
    <rect x={-0.11 * u} y={-0.5 * u} width={0.22 * u} height={0.09 * u} rx={0.02 * u} fill={METAL} />
  </g>
);
/** Opa's walking stick, held upright. */
export const Stick: React.FC<{ u: number }> = ({ u }) => (
  <g><rect x={-0.04 * u} y={-0.1 * u} width={0.08 * u} height={1.35 * u} rx={0.04 * u} fill={COFFEE} /><path d={`M ${-0.04 * u} ${-0.08 * u} q 0 ${-0.25 * u} ${0.22 * u} ${-0.25 * u} q ${0.14 * u} 0 ${0.14 * u} ${0.14 * u}`} stroke={COFFEE} strokeWidth={0.08 * u} fill="none" strokeLinecap="round" /></g>
);
