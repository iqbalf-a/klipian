/* The people and the small things of "Masuk ruangan lupa tujuan": a cast drawn for THIS video only (B43): rounded-square heads on bean bodies with stubby capsule limbs, flat two tones, no outlines,
   light from the top left. Mbak Wulan (a side-swept bob, a mustard cardigan), a volunteer in a beanie, a volunteer with an afro puff and a headband, a researcher in a lab coat with a
   clipboard. Objects have no faces (B44). Colours from the tokens only. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, FONT_BOLD, G1, G2, G3, G4, HOT1, HOT2, PLASTER, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";

export const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const TAU = Math.PI * 2, rad = (d: number) => (d * Math.PI) / 180;

export type Look = { skin: string; skinShade: string; hair: "bob" | "puff" | "beanie" | "coat"; hairC: string; top: string; topShade: string; pants: string; wf: number; extra?: "cardigan" | "lab" | "stripes"; band?: boolean; glasses?: boolean };
export const LOOKS: Record<string, Look> = {
  wulan: { skin: SKIN_A, skinShade: SKIN_B, hair: "bob", hairC: COFFEE, top: STEAM, topShade: G3, pants: G2, wf: 1.0, extra: "cardigan" },
  beni: { skin: SKIN_B, skinShade: COFFEE_LIGHT, hair: "beanie", hairC: HOT2, top: PLASTER, topShade: SKIN_B, pants: G1, wf: 1.15, extra: "stripes" },
  nita: { skin: SKIN_B, skinShade: COFFEE_LIGHT, hair: "puff", hairC: G1, top: BLUSH, topShade: RED, pants: COFFEE, wf: 0.92, band: true },
  dosen: { skin: SKIN_A, skinShade: SKIN_B, hair: "coat", hairC: G3, top: WHITE, topShade: G4, pants: G2, wf: 1.05, extra: "lab", glasses: true },
};
export type Expr = "calm" | "happy" | "blank" | "puzzled" | "sure";
/** Arm poses: [left, right] angles in degrees (0 = to the right, 90 = down). */
export const ARMS = { idle: [105, 75], point: [105, -25], think: [105, -150], carry: [60, 120], cheer: [-125, -55], shrug: [145, 35], phone: [105, -100] } as Record<string, [number, number]>;
export type ArmKey = [number, keyof typeof ARMS, Expr];
export function poseAt(keys: ArmKey[], t: number) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const cur = keys[i], prev = keys[Math.max(0, i - 1)], m = Math.min(1, Math.max(0, (t - cur[0]) / 0.35)), s = m * m * (3 - 2 * m);
  const la = ARMS[prev[1]][0] + (ARMS[cur[1]][0] - ARMS[prev[1]][0]) * s, ra = ARMS[prev[1]][1] + (ARMS[cur[1]][1] - ARMS[prev[1]][1]) * s;
  return { la, ra, expr: cur[2] };
}

/** A person with the feet at (0,0), u px a unit (about 3.9 u tall). `phase` swings the legs while walking (walk = 1). */
export const Mate: React.FC<{ look: Look; u: number; expr: Expr; la: number; ra: number; phase: number; walk: number; open: number; hold?: React.ReactNode; flip?: boolean }> = ({ look: L, u, expr, la, ra, phase, walk, open, hold, flip }) => {
  const hipY = -0.95 * u, topY = -2.2 * u, hy = -3.0 * u, bw = 0.6 * u * L.wf, bob = walk * Math.abs(Math.sin(phase)) * 0.05 * u;
  const leg = (sg: number) => {
    const sw = Math.sin(phase + (sg > 0 ? 0 : Math.PI)) * 0.34 * u * walk, lift = Math.max(0, Math.cos(phase + (sg > 0 ? 0 : Math.PI))) * 0.12 * u * walk;
    const fx = sg * 0.24 * u + sw, fy = -lift;
    return <g key={sg}><line x1={sg * 0.24 * u} y1={hipY} x2={fx} y2={fy - 0.1 * u} stroke={L.pants} strokeWidth={0.3 * u} strokeLinecap="round" /><ellipse cx={fx + 0.08 * u} cy={fy - 0.04 * u} rx={0.26 * u} ry={0.12 * u} fill={BLACK} /></g>;
  };
  const arm = (sg: number, ang: number) => {
    const a: [number, number] = [sg * (bw - 0.05 * u), topY + 0.3 * u], len = 1.0 * u, e: [number, number] = [a[0] + len * Math.cos(rad(ang)), a[1] + len * Math.sin(rad(ang))];
    return <g key={sg}><line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={L.extra === "lab" || L.extra === "cardigan" ? L.top : L.skin} strokeWidth={0.27 * u} strokeLinecap="round" /><circle cx={e[0]} cy={e[1]} r={0.19 * u} fill={L.skin} /></g>;
  };
  const eye = (x: number) => <ellipse cx={x} cy={hy - 0.05 * u} rx={0.09 * u} ry={Math.max(0.012 * u, 0.13 * u * open)} fill={BLACK} />;
  const mouth = expr === "happy" ? <path d={`M ${-0.2 * u} ${hy + 0.3 * u} Q 0 ${hy + 0.55 * u} ${0.2 * u} ${hy + 0.3 * u}`} stroke={BLACK} strokeWidth={0.06 * u} fill="none" strokeLinecap="round" />
    : expr === "blank" ? <ellipse cx={0} cy={hy + 0.42 * u} rx={0.07 * u} ry={0.09 * u} fill={BLACK} />
    : expr === "puzzled" ? <path d={`M ${-0.18 * u} ${hy + 0.42 * u} q ${0.09 * u} ${-0.12 * u} ${0.18 * u} 0 t ${0.18 * u} 0`} stroke={BLACK} strokeWidth={0.06 * u} fill="none" strokeLinecap="round" />
    : <path d={`M ${-0.13 * u} ${hy + 0.38 * u} Q 0 ${hy + 0.44 * u} ${0.13 * u} ${hy + 0.38 * u}`} stroke={BLACK} strokeWidth={0.06 * u} fill="none" strokeLinecap="round" />;
  const brow = expr === "puzzled" ? [-0.1, 0.1] : expr === "blank" ? [0.12, 0.12] : [0, 0];
  const hw = 1.0 * u, hh = 0.92 * u;
  return (
    <g transform={flip ? "scale(-1 1)" : undefined}>
      <ellipse cx={0} cy={6} rx={1.1 * u} ry={0.13 * u} fill={BLACK} opacity={0.14} />
      <g transform={`translate(0 ${-bob})`}>
        {leg(-1)}{leg(1)}
        {arm(-1, la)}
        <rect x={-bw} y={topY} width={2 * bw} height={hipY + 0.2 * u - topY} rx={0.5 * u} fill={L.top} />
        <rect x={0.15 * bw} y={topY} width={0.85 * bw} height={hipY + 0.2 * u - topY} rx={0.4 * u} fill={L.topShade} opacity={0.3} />
        {L.extra === "cardigan" && <g><rect x={-bw} y={topY} width={0.5 * bw} height={hipY + 0.2 * u - topY} rx={0.25 * u} fill={YELLOW_D} /><rect x={0.5 * bw} y={topY} width={0.5 * bw} height={hipY + 0.2 * u - topY} rx={0.25 * u} fill={YELLOW_D} />{[0, 1, 2].map((i) => <circle key={i} cx={-0.22 * bw} cy={topY + 0.35 * u + i * 0.28 * u} r={0.045 * u} fill={WHITE} />)}</g>}
        {L.extra === "stripes" && [0, 1, 2].map((i) => <rect key={i} x={-bw + 0.05 * u} y={topY + 0.3 * u + i * 0.32 * u} width={2 * bw - 0.1 * u} height={0.1 * u} fill={HOT2} opacity={0.8} />)}
        {L.extra === "lab" && <g><rect x={-0.12 * u} y={topY} width={0.24 * u} height={hipY + 0.2 * u - topY} fill={G4} /><rect x={bw * 0.35} y={topY + 0.6 * u} width={0.42 * u} height={0.34 * u} rx={0.06 * u} fill={G4} /></g>}
        {arm(1, ra)}
        {L.hair === "puff" && <circle cx={0} cy={hy - 0.82 * u} r={0.95 * u} fill={L.hairC} />}
        {L.hair === "bob" && <path d={`M ${-1.1 * u} ${hy + 0.62 * u} Q ${-1.2 * u} ${hy - 1.0 * u} 0 ${hy - 1.0 * u} Q ${1.2 * u} ${hy - 1.0 * u} ${1.1 * u} ${hy + 0.62 * u} L ${0.8 * u} ${hy + 0.62 * u} L ${0.8 * u} ${hy - 0.1 * u} L ${-0.8 * u} ${hy - 0.1 * u} L ${-0.8 * u} ${hy + 0.62 * u} Z`} fill={L.hairC} />}
        <rect x={-hw} y={hy - hh} width={2 * hw} height={2 * hh} rx={0.75 * u} fill={L.skin} />
        <rect x={0.15 * hw} y={hy - hh} width={0.85 * hw} height={2 * hh} rx={0.6 * u} fill={L.skinShade} opacity={0.22} />
        {L.hair === "bob" && <path d={`M ${-1.0 * u} ${hy - 0.1 * u} Q ${-0.95 * u} ${hy - 0.98 * u} 0 ${hy - 0.96 * u} Q ${0.95 * u} ${hy - 0.98 * u} ${1.0 * u} ${hy - 0.1 * u} Q ${0.3 * u} ${hy - 0.62 * u} ${-0.5 * u} ${hy - 0.3 * u} Q ${-0.85 * u} ${hy - 0.1 * u} ${-1.0 * u} ${hy - 0.1 * u} Z`} fill={L.hairC} />}
        {L.hair === "puff" && <path d={`M ${-1.0 * u} ${hy - 0.25 * u} Q 0 ${hy - 1.2 * u} ${1.0 * u} ${hy - 0.25 * u} Q 0 ${hy - 0.62 * u} ${-1.0 * u} ${hy - 0.25 * u} Z`} fill={L.hairC} />}
        {L.band && <rect x={-hw} y={hy - 0.62 * u} width={2 * hw} height={0.17 * u} fill={YELLOW} />}
        {L.hair === "beanie" && <g><path d={`M ${-1.06 * u} ${hy - 0.3 * u} Q ${-1.0 * u} ${hy - 1.35 * u} 0 ${hy - 1.35 * u} Q ${1.0 * u} ${hy - 1.35 * u} ${1.06 * u} ${hy - 0.3 * u} Z`} fill={L.hairC} /><rect x={-1.1 * u} y={hy - 0.5 * u} width={2.2 * u} height={0.24 * u} rx={0.1 * u} fill={HOT1} /><circle cx={0} cy={hy - 1.4 * u} r={0.2 * u} fill={HOT1} /></g>}
        {L.hair === "coat" && <path d={`M ${-0.98 * u} ${hy - 0.4 * u} Q 0 ${hy - 1.25 * u} ${0.98 * u} ${hy - 0.4 * u} Q 0 ${hy - 0.8 * u} ${-0.98 * u} ${hy - 0.4 * u} Z`} fill={L.hairC} />}
        <ellipse cx={-0.62 * u} cy={hy + 0.25 * u} rx={0.14 * u} ry={0.09 * u} fill={BLUSH} opacity={0.5} /><ellipse cx={0.62 * u} cy={hy + 0.25 * u} rx={0.14 * u} ry={0.09 * u} fill={BLUSH} opacity={0.5} />
        {eye(-0.36 * u)}{eye(0.36 * u)}
        <line x1={-0.52 * u} y1={hy - 0.3 * u + brow[0] * u} x2={-0.22 * u} y2={hy - 0.3 * u + brow[1] * u} stroke={BLACK} strokeWidth={0.06 * u} strokeLinecap="round" />
        <line x1={0.22 * u} y1={hy - 0.3 * u + brow[1] * u} x2={0.52 * u} y2={hy - 0.3 * u + brow[0] * u} stroke={BLACK} strokeWidth={0.06 * u} strokeLinecap="round" />
        {L.glasses && <g fill="none" stroke={G1} strokeWidth={0.06 * u}><rect x={-0.62 * u} y={hy - 0.24 * u} width={0.5 * u} height={0.38 * u} rx={0.1 * u} /><rect x={0.12 * u} y={hy - 0.24 * u} width={0.5 * u} height={0.38 * u} rx={0.1 * u} /><line x1={-0.12 * u} y1={hy - 0.08 * u} x2={0.12 * u} y2={hy - 0.08 * u} /></g>}
        {mouth}
        {hold && <g transform={`translate(${ra < 0 ? 0 : 0} 0)`}>{hold}</g>}
      </g>
    </g>
  );
};
/** The hand of the right arm (for a held thing): the end of the arm in the person's own coordinates. */
export const handOf = (u: number, wf: number, ang: number, lenK = 1): [number, number] => [(0.6 * wf - 0.05) * u + lenK * u * Math.cos(rad(ang)), -2.2 * u + 0.3 * u + lenK * u * Math.sin(rad(ang))];

/* ---------- small things ---------- */
/** The doorway: a local frame 100 wide x 140 high centred on (0,0): a wooden frame, a recessed opening, a threshold. */
export const Door: React.FC<{ q?: number }> = ({ q = 0 }) => (
  <g>
    <rect x={-50} y={-70} width={100} height={140} rx={5} fill={COFFEE} />
    <rect x={-50} y={-70} width={100} height={9} rx={4} fill={COFFEE_LIGHT} opacity={0.7} />
    <rect x={-35} y={-58} width={70} height={128} fill={G4} />
    <rect x={-35} y={-58} width={70} height={128} fill={STEAM} opacity={0.35} />
    <rect x={-35} y={-58} width={9} height={128} fill={BLACK} opacity={0.12} />
    <rect x={-50} y={64} width={100} height={6} fill={COFFEE_LIGHT} />
    <rect x={-35} y={-58} width={70} height={7} fill={BLACK} opacity={0.14} />
    {q > 0 && <g opacity={q}><text x={0} y={22} fontSize={78} fill={G2} textAnchor="middle" style={bold(800)}>?</text></g>}
  </g>
);

/** A thought cloud: puffs, a tail of two dots towards (tx, ty), a child drawn inside. Centre (0,0), about 280 x 200. */
export const Cloud: React.FC<{ w?: number; tx: number; ty: number; children?: React.ReactNode }> = ({ w = 1, tx, ty, children }) => (
  <g transform={`scale(${w})`}>
    <circle cx={tx * 0.55} cy={ty * 0.55 + 70} r={13} fill={WHITE} /><circle cx={tx * 0.8} cy={ty * 0.8 + 70} r={8} fill={WHITE} />
    {[[-90, 0, 62], [-40, -48, 66], [30, -50, 70], [92, -6, 60], [48, 44, 62], [-34, 46, 62]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={WHITE} />)}
    {children}
  </g>
);
export const Scissors: React.FC<{ s?: number; glow?: number }> = ({ s = 1, glow = 0 }) => (
  <g transform={`scale(${s})`}>
    {glow > 0 && <circle r={64} fill={YELLOW} opacity={0.35 * glow} />}
    <line x1={-26} y1={30} x2={30} y2={-34} stroke={G2} strokeWidth={9} strokeLinecap="round" /><line x1={26} y1={30} x2={-30} y2={-34} stroke={G3} strokeWidth={9} strokeLinecap="round" />
    <circle cx={-26} cy={38} r={13} fill="none" stroke={RED} strokeWidth={8} /><circle cx={26} cy={38} r={13} fill="none" stroke={RED} strokeWidth={8} />
  </g>
);
export const Mark: React.FC<{ ok: boolean; s?: number }> = ({ ok, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <circle r={34} fill={ok ? YELLOW : G1} />
    {ok ? <path d="M -16 2 L -5 14 L 17 -12" stroke={BLACK} strokeWidth={9} fill="none" strokeLinecap="round" strokeLinejoin="round" /> : <path d="M -14 -14 L 14 14 M 14 -14 L -14 14" stroke={WHITE} strokeWidth={9} strokeLinecap="round" />}
  </g>
);
export const Box: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-26} y={-26} width={52} height={52} rx={6} fill={HOT2} /><rect x={-26} y={-26} width={52} height={16} rx={6} fill={HOT1} /><rect x={-4} y={-26} width={8} height={52} fill={WHITE} opacity={0.6} /></g>
);
export const Phone: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}><rect x={-17} y={-30} width={34} height={60} rx={6} fill={G1} /><rect x={-13} y={-25} width={26} height={48} rx={4} fill={STEAM} /><rect x={-9} y={-16} width={18} height={4} rx={2} fill={WHITE} /><rect x={-9} y={-6} width={12} height={4} rx={2} fill={WHITE} opacity={0.7} /></g>
);
export { TAU };
