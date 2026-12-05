/* The people of "Pak RT melarang warga bawa HP ke WC masjid", drawn new for this video (B43, B70): flat, two tones per part, no outlines, tokens only, light from the top
   left. One body, front view, feet at the origin; u is a body unit (a standing person is 7.4 u tall). In this iso video the people are flat cards standing in the
   3D set (a billboard on the floor point P(x, y, 0)), sorted with the furniture by isoOrder like any other thing.
   Arms are two-segment limbs solved by inverse kinematics from a hand target (a reach is a curve, B55). New here: a person can sit on a kloset (the thighs come at
   the viewer, the shins hang) or cross-legged on the carpet, and wear a sarung, a baju koko or a kaos. */
import React from "react";
import { BLACK, BLUSH, COFFEE, G1, G2, G3, G4, ISO, RED, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";

export const TAU = Math.PI * 2;

export type Outfit = {
  hair: "kopiah" | "spike" | "wave" | "bald" | "part";
  hairColor: string; shirt: string; shirt2: string; pants: string; garment: "koko" | "kaos" | "kemeja";
  build: number; sarung?: string; mustache?: boolean; beard?: boolean; glasses?: boolean; brows?: number; wrinkles?: boolean; eyebags?: boolean;
  eyes?: "oval" | "round" | "narrow"; nose?: "dot" | "round" | "long"; freckles?: boolean; blush?: boolean; print?: boolean;
};
/** Pak Sarmin, the RT head (the one older man of the cast): a white knit kopiah over grey hair, a sage baju koko, a brown check sarung, a moustache, forehead lines. */
export const SARMIN: Outfit = { hair: "kopiah", hairColor: G3, shirt: ISO.leaf[0], shirt2: ISO.leaf[1], pants: G2, garment: "koko", build: 1.12, sarung: COFFEE, mustache: true, wrinkles: true, eyes: "narrow", nose: "round", brows: 1.3 };
/** Fikri, remaja masjid (17): spiky black hair, a mustard kaos with a chest print, dark trousers, tired eye bags from scrolling. */
export const FIKRI: Outfit = { hair: "spike", hairColor: BLACK, shirt: ISO.brass[0], shirt2: ISO.brass[1], pants: G1, garment: "kaos", build: 0.96, print: true, eyebags: true, eyes: "round", nose: "dot", brows: 1.1 };
/** The waiting jamaah: each a different head and a different cloth. */
export const JAMAAH_A: Outfit = { hair: "wave", hairColor: COFFEE, shirt: WHITE, shirt2: G4, pants: G2, garment: "koko", build: 1.0, glasses: true, eyes: "oval", nose: "round", sarung: ISO.water[1] };
export const JAMAAH_B: Outfit = { hair: "bald", hairColor: G2, shirt: ISO.water[0], shirt2: ISO.water[1], pants: G1, garment: "kemeja", build: 1.1, beard: true, eyes: "narrow", nose: "long", blush: false };
export const JAMAAH_C: Outfit = { hair: "part", hairColor: BLACK, shirt: ISO.stone[0], shirt2: ISO.stone[1], pants: ISO.soil[2], garment: "kaos", build: 0.92, freckles: true, eyes: "oval", nose: "dot" };

export type Mouth = "smile" | "grin" | "open" | "flat" | "worry" | "wince";
export type Face = { eye?: number; squeeze?: number; brow?: number; mouth?: Mouth; strain?: number; look?: number; blink?: number; talk?: number; glow?: number };
export type Hand = { x: number; y: number };
export type Pose = { a?: Hand; b?: Hand; lean?: number; nod?: number; turn?: number; step?: number; bob?: number; seat?: "chair" | "floor"; bowl?: string };

export const REST_A: Hand = { x: -1.25, y: -3.05 }, REST_B: Hand = { x: 1.25, y: -3.05 };
export const PHONE_A: Hand = { x: -0.35, y: -4.4 }, PHONE_B: Hand = { x: 0.3, y: -4.45 }, HIP_B: Hand = { x: 1.2, y: -3.4 }, POINT_A: Hand = { x: -2.1, y: -6.2 };
export const NOTE_A: Hand = { x: -0.5, y: -4.7 }, PEN_B: Hand = { x: 0.35, y: -4.85 }, OFFER_B: Hand = { x: -1.9, y: -4.6 }, FOLD_A: Hand = { x: 0.45, y: -4.3 }, FOLD_B: Hand = { x: -0.45, y: -4.2 };
export const KNEE_A: Hand = { x: -1.1, y: -1.2 }, KNEE_B: Hand = { x: 1.1, y: -1.2 };
export const mix = (p: Hand, q: Hand, k: number): Hand => ({ x: p.x + (q.x - p.x) * k, y: p.y + (q.y - p.y) * k });

/** Two-segment IK: the elbow for a shoulder S, a hand target T and the two lengths; `side` says which way is out (-1 left, 1 right): the elbow goes out and down. */
const solve = (sx: number, sy: number, tx: number, ty: number, l1: number, l2: number, side: number) => {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.02;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  d = Math.max(d, 0.05);
  const th = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const e1 = { x: sx + l1 * Math.cos(th + a), y: sy + l1 * Math.sin(th + a) }, e2 = { x: sx + l1 * Math.cos(th - a), y: sy + l1 * Math.sin(th - a) };
  const e = side * e1.x + e1.y * 0.2 > side * e2.x + e2.y * 0.2 ? e1 : e2;
  return { e, h: { x: sx + dx, y: sy + dy } };
};

/** A phone in a hand: a dark slab whose screen glows (k: 0..1) */
export const Phone: React.FC<{ x: number; y: number; u: number; k?: number; rot?: number }> = ({ x, y, u, k = 1, rot = 0 }) => (
  <g transform={`translate(${x * u} ${y * u}) rotate(${rot})`}>
    <rect x={-0.24 * u} y={-0.42 * u} width={0.48 * u} height={0.84 * u} rx={0.08 * u} fill={G1} />
    <rect x={-0.19 * u} y={-0.35 * u} width={0.38 * u} height={0.68 * u} rx={0.04 * u} fill={ISO.water[0]} opacity={0.35 + 0.65 * k} />
    <rect x={-0.14 * u} y={-0.26 * u} width={0.28 * u} height={0.2 * u} rx={0.03 * u} fill={WHITE} opacity={0.6 * k} />
  </g>
);

/** A person, front view, feet at the origin. H is the standing height in px. */
export const Person: React.FC<{ o: Outfit; H: number; f?: Face; p?: Pose; amb: number; seed?: number; held?: React.ReactNode }> = ({ o, H, f = {}, p = {}, amb, seed = 0, held }) => {
  const u = H / 7.4, w = o.build;
  const { lean = 0, nod = 0, turn = 0, step = 0, bob = 0, seat } = p;
  const breathe = Math.sin(amb * TAU * 30 + seed) * 0.03;
  const drop = seat === "chair" ? 1.15 : seat === "floor" ? 2.55 : 0;          // how far the hips come down
  const sw = 0.95 * w, shY = -5.35 + breathe, hipY = -3.0;
  const legSw = Math.sin(step * TAU) * 14;
  const skin = SKIN_A, skin2 = SKIN_B;
  const hy = -6.55 + nod * 0.25 + breathe, hx = lean * 0.15 + turn * 0.05;
  const low = o.sarung ?? o.pants;
  // the legs: standing (a sarung hides them down to the ankles), on a kloset (thighs at the viewer, shins down) or cross-legged on the carpet
  const legs = () => {
    if (seat === "floor") return (
      <g>
        <rect x={-1.35 * w * u} y={-0.75 * u} width={2.7 * w * u} height={0.75 * u} rx={0.37 * u} fill={low} />
        <rect x={-1.1 * w * u} y={-0.5 * u} width={2.2 * w * u} height={0.18 * u} rx={0.09 * u} fill={BLACK} opacity={0.12} />
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 1.25 * w * u} cy={-0.2 * u} rx={0.28 * u} ry={0.18 * u} fill={skin} />)}
      </g>
    );
    if (seat === "chair") return (
      <g>
        {/* the kloset he sits on, seen from the front: the bowl under him, the seat ring at his hips (its colour can turn under pressure) */}
        <path d={`M ${-1.05 * u} ${-1.95 * u} L ${1.05 * u} ${-1.95 * u} Q ${0.95 * u} ${-0.9 * u} ${0.6 * u} ${-0.5 * u} L ${0.62 * u} 0 L ${-0.62 * u} 0 L ${-0.6 * u} ${-0.5 * u} Q ${-0.95 * u} ${-0.9 * u} ${-1.05 * u} ${-1.95 * u} Z`} fill={WHITE} />
        <path d={`M ${0.35 * u} ${-1.95 * u} L ${1.05 * u} ${-1.95 * u} Q ${0.95 * u} ${-0.9 * u} ${0.6 * u} ${-0.5 * u} L ${0.62 * u} 0 L ${0.3 * u} 0 Z`} fill={ISO.plastic[2]} />
        <ellipse cx={0} cy={-2.0 * u} rx={1.3 * u} ry={0.34 * u} fill={p.bowl ?? ISO.water[0]} />
        <ellipse cx={0} cy={-1.93 * u} rx={1.3 * u} ry={0.2 * u} fill={BLACK} opacity={0.12} />
        {[-1, 1].map((s) => (
          <g key={s}>
            <rect x={(s * 0.46 * w - 0.27) * u} y={-1.95 * u} width={0.54 * u} height={1.9 * u} rx={0.24 * u} fill={o.sarung ? skin : o.pants} />
            <ellipse cx={s * 0.44 * w * u} cy={-2.05 * u} rx={0.5 * u} ry={0.42 * u} fill={low} />
            <ellipse cx={s * 0.44 * w * u} cy={-2.2 * u} rx={0.4 * u} ry={0.18 * u} fill={WHITE} opacity={0.12} />
            <ellipse cx={s * 0.52 * w * u} cy={-0.02 * u} rx={0.34 * u} ry={0.18 * u} fill={BLACK} />
          </g>
        ))}
      </g>
    );
    return (
      <g>
        {[-1, 1].map((s) => (
          <g key={s} transform={`translate(${s * 0.36 * w * u} ${hipY * u}) rotate(${s * legSw})`}>
            <rect x={-0.27 * u} y={0} width={0.54 * u} height={2.85 * u} rx={0.22 * u} fill={o.sarung ? skin : o.pants} />
            <rect x={0.05 * u} y={0} width={0.22 * u} height={2.85 * u} rx={0.11 * u} fill={BLACK} opacity={0.14} />
            <ellipse cx={s * 0.1 * u} cy={2.85 * u} rx={0.36 * u} ry={0.2 * u} fill={o.sarung ? COFFEE : BLACK} />
          </g>
        ))}
        {o.sarung && <g>
          <path d={`M ${-0.95 * w * u} ${(hipY - 0.2) * u} L ${0.95 * w * u} ${(hipY - 0.2) * u} L ${0.85 * w * u} ${-0.35 * u} L ${-0.85 * w * u} ${-0.35 * u} Z`} fill={o.sarung} />
          {[-0.5, 0, 0.5].map((x) => <rect key={x} x={(x * w - 0.04) * u} y={(hipY - 0.2) * u} width={0.08 * u} height={(2.8 - 0.15) * u} fill={WHITE} opacity={0.22} />)}
          {[0.6, 1.5, 2.3].map((y) => <rect key={y} x={-0.92 * w * u} y={(hipY + y) * u} width={1.84 * w * u} height={0.08 * u} fill={BLACK} opacity={0.14} />)}
        </g>}
      </g>
    );
  };
  const arm = (side: number, hand: Hand) => {
    const sx = side * (sw - 0.12) + lean * 0.08, sy = shY + 0.2;
    const { e, h } = solve(sx, sy, hand.x + hx * 0.5, hand.y, 1.2, 1.15, side);
    const sleeve = o.garment === "kaos" ? 0.42 : 0.92;
    const mx = sx + (e.x - sx) * Math.min(1, sleeve * 2), my = sy + (e.y - sy) * Math.min(1, sleeve * 2);
    const sl2 = sleeve > 0.5 ? { x: e.x + (h.x - e.x) * (sleeve - 0.5) * 1.6, y: e.y + (h.y - e.y) * (sleeve - 0.5) * 1.6 } : null;
    const Q = (x: number) => x * u;
    return (
      <g>
        <path d={`M ${Q(sx)} ${Q(sy)} L ${Q(e.x)} ${Q(e.y)} L ${Q(h.x)} ${Q(h.y)}`} fill="none" stroke={skin} strokeWidth={0.42 * u} strokeLinecap="round" strokeLinejoin="round" />
        <path d={sl2 ? `M ${Q(sx)} ${Q(sy)} L ${Q(e.x)} ${Q(e.y)} L ${Q(sl2.x)} ${Q(sl2.y)}` : `M ${Q(sx)} ${Q(sy)} L ${Q(mx)} ${Q(my)}`} fill="none" stroke={o.shirt} strokeWidth={0.56 * u} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${Q(sx)} ${Q(sy)} L ${Q(sl2 ? e.x : mx)} ${Q(sl2 ? e.y : my)}`} fill="none" stroke={o.shirt2} strokeWidth={0.2 * u} strokeLinecap="round" transform={`translate(${0.1 * u} ${0.06 * u})`} />
        <circle cx={Q(h.x)} cy={Q(h.y)} r={0.27 * u} fill={skin} />
        <circle cx={Q(h.x) + 0.08 * u} cy={Q(h.y) + 0.08 * u} r={0.14 * u} fill={skin2} opacity={0.45} />
      </g>
    );
  };
  const hem = o.garment === "koko" ? hipY + 0.95 : hipY + 0.25;
  const hw = 0.86 * sw;
  const torso = `M ${-sw * u} ${(shY + 0.45) * u} Q ${-sw * u} ${shY * u} ${(-sw + 0.4) * u} ${shY * u} L ${(sw - 0.4) * u} ${shY * u} Q ${sw * u} ${shY * u} ${sw * u} ${(shY + 0.45) * u} L ${hw * u} ${hem * u} L ${-hw * u} ${hem * u} Z`;
  const r = 0.95 * u, X = hx * u, Y = hy * u;
  const { eye = 1, squeeze = 0, brow = 0, mouth = "smile", strain = 0, look = 0, blink = 0, talk = 0, glow = 0 } = f;
  const blinkNow = Math.max(blink, (amb * 600 + seed * 7) % 37 < 0.5 ? 1 : 0);
  const ey = Math.max(0.06, eye * (1 - blinkNow));
  const mouthEl = (() => {
    const mw = 0.3 * r, my0 = 0.5 * r, op = talk > 0 ? Math.abs(Math.sin(talk * 26)) : 0;
    if (op > 0.05 && mouth !== "wince") return <path d={`M ${-mw} ${my0} Q 0 ${my0 + (0.12 + 0.24 * op) * r} ${mw} ${my0} Q 0 ${my0 + 0.03 * r} ${-mw} ${my0} Z`} fill={G1} />;
    switch (mouth) {
      case "grin": return <path d={`M ${-mw * 1.2} ${my0 - 4} Q 0 ${my0 + 0.42 * r} ${mw * 1.2} ${my0 - 4} Z`} fill={G1} />;
      case "open": return <ellipse cx={0} cy={my0 + 0.06 * r} rx={0.16 * r} ry={0.13 * r} fill={G1} />;
      case "flat": return <path d={`M ${-mw * 0.8} ${my0} L ${mw * 0.8} ${my0}`} stroke={G1} strokeWidth={0.07 * r} strokeLinecap="round" />;
      case "worry": return <path d={`M ${-mw * 0.8} ${my0 + 6} Q 0 ${my0 - 0.12 * r} ${mw * 0.8} ${my0 + 6}`} fill="none" stroke={G1} strokeWidth={0.07 * r} strokeLinecap="round" />;
      case "wince": return <g><rect x={-mw} y={my0 - 0.08 * r} width={2 * mw} height={0.16 * r} rx={0.06 * r} fill={WHITE} /><path d={`M ${-mw} ${my0} L ${mw} ${my0}`} stroke={G2} strokeWidth={0.03 * r} /></g>;
      default: return <path d={`M ${-mw} ${my0 - 2} Q 0 ${my0 + 0.22 * r} ${mw} ${my0 - 2}`} fill="none" stroke={G1} strokeWidth={0.07 * r} strokeLinecap="round" />;
    }
  })();
  const bw = 0.2 * r * (o.brows ?? 1), browY = -0.3 * r;
  const s = (d: string, fill = o.hairColor) => <path d={d} fill={fill} transform={`scale(${r})`} />;
  const hairBack = () => o.hair === "wave" ? <ellipse cx={0} cy={-0.12 * r} rx={1.1 * r} ry={1.0 * r} fill={o.hairColor} /> : o.hair === "bald" ? null : <ellipse cx={0} cy={-0.1 * r} rx={1.03 * r} ry={0.95 * r} fill={o.hairColor} />;
  const hairFront = () => {
    switch (o.hair) {
      case "kopiah": return <>{s("M -0.96 -0.42 C -0.96 -1.0 -0.5 -1.2 0 -1.2 C 0.5 -1.2 0.96 -1.0 0.96 -0.42 Q 0 -0.56 -0.96 -0.42 Z", WHITE)}
        {[-0.6, -0.3, 0, 0.3, 0.6].map((x) => <circle key={x} cx={x * r} cy={-0.85 * r} r={0.06 * r} fill={G4} />)}{s("M -0.96 -0.5 Q 0 -0.64 0.96 -0.5 L 0.96 -0.42 Q 0 -0.56 -0.96 -0.42 Z", G4)}</>;
      case "spike": return s("M -1.0 -0.18 L -1.05 -0.72 L -0.72 -0.86 L -0.7 -1.24 L -0.36 -1.02 L -0.18 -1.4 L 0.08 -1.06 L 0.36 -1.36 L 0.48 -1.0 L 0.86 -1.12 L 0.8 -0.76 L 1.06 -0.62 L 1.0 -0.18 C 0.7 -0.52 0.2 -0.6 0 -0.5 C -0.4 -0.6 -0.8 -0.48 -1.0 -0.18 Z");
      case "wave": return s("M -1.04 0.0 C -1.1 -0.7 -0.6 -1.16 0 -1.14 C 0.62 -1.12 1.1 -0.7 1.04 0.0 C 0.9 -0.3 0.75 -0.5 0.5 -0.42 C 0.35 -0.62 0.1 -0.6 -0.05 -0.44 C -0.25 -0.62 -0.55 -0.6 -0.7 -0.4 C -0.85 -0.5 -0.98 -0.3 -1.04 0.0 Z");
      case "bald": return <>{[-1, 1].map((k) => <ellipse key={k} cx={k * 0.86 * r} cy={-0.12 * r} rx={0.2 * r} ry={0.36 * r} fill={o.hairColor} />)}<ellipse cx={-0.3 * r} cy={-0.78 * r} rx={0.28 * r} ry={0.12 * r} fill={WHITE} opacity={0.3} /></>;
      case "part": return s("M -1.0 -0.12 C -1.0 -0.86 -0.5 -1.1 -0.2 -1.1 L -0.24 -0.62 C -0.5 -0.58 -0.8 -0.4 -1.0 -0.12 Z M -0.1 -1.1 C 0.5 -1.12 1.02 -0.76 1.0 -0.12 C 0.8 -0.5 0.3 -0.66 -0.14 -0.62 Z");
    }
  };
  const handA = p.a ?? REST_A, handB = p.b ?? REST_B;
  return (
    <g transform={`translate(0 ${bob * u})`}>
      <ellipse cx={0} cy={0.12 * u} rx={(seat === "floor" ? 1.7 : 1.3) * w * u} ry={0.22 * u} fill={BLACK} opacity={0.12} />
      {legs()}
      <g transform={`translate(0 ${drop * u}) rotate(${lean * 4} 0 ${hipY * u})`}>
        <rect x={-0.24 * u + X * 0.3} y={(shY - 0.55) * u} width={0.48 * u} height={0.75 * u} rx={0.2 * u} fill={skin2} />
        <path d={torso} fill={o.shirt} />
        <path d={`M ${0.15 * sw * u} ${shY * u} L ${(sw - 0.4) * u} ${shY * u} Q ${sw * u} ${shY * u} ${sw * u} ${(shY + 0.45) * u} L ${hw * u} ${hem * u} L ${0.2 * hw * u} ${hem * u} Z`} fill={o.shirt2} opacity={0.6} />
        {o.garment === "koko" && <><rect x={-0.34 * u} y={(shY - 0.05) * u} width={0.68 * u} height={0.2 * u} rx={0.06 * u} fill={o.shirt2} />
          <rect x={-0.05 * u} y={shY * u} width={0.1 * u} height={1.5 * u} fill={o.shirt2} />{[0.4, 0.8, 1.2].map((y) => <circle key={y} cx={0} cy={(shY + y) * u} r={0.07 * u} fill={WHITE} opacity={0.8} />)}
          {[-1, 1].map((k) => <path key={k} d={`M ${k * 0.55 * u} ${(shY + 0.9) * u} q ${k * 0.2 * u} ${0.3 * u} 0 ${0.6 * u}`} fill="none" stroke={o.shirt2} strokeWidth={0.07 * u} />)}</>}
        {o.garment === "kaos" && <><path d={`M ${-0.36 * u} ${shY * u} Q 0 ${(shY + 0.42) * u} ${0.36 * u} ${shY * u}`} fill={skin2} />
          {o.print && <g transform={`translate(0 ${(shY + 1.15) * u})`}><circle r={0.42 * u} fill={o.shirt2} /><path d={`M ${-0.2 * u} ${0.1 * u} L 0 ${-0.22 * u} L ${0.2 * u} ${0.1 * u} Z`} fill={WHITE} opacity={0.8} /></g>}</>}
        {o.garment === "kemeja" && <><path d={`M ${-0.42 * u} ${shY * u} L 0 ${(shY + 0.5) * u} L ${-0.12 * u} ${(shY + 0.05) * u} Z`} fill={o.shirt2} /><path d={`M ${0.42 * u} ${shY * u} L 0 ${(shY + 0.5) * u} L ${0.12 * u} ${(shY + 0.05) * u} Z`} fill={G3} />
          <rect x={0.25 * u} y={(shY + 0.8) * u} width={0.45 * u} height={0.5 * u} rx={0.06 * u} fill={o.shirt2} /></>}
        <g transform={`translate(${X} ${Y}) rotate(${turn * 14 + lean * 3})`}>
          {hairBack()}
          {[-1, 1].map((k) => <g key={k}><circle cx={k * 0.98 * r} cy={0.12 * r} r={0.2 * r} fill={skin} /><circle cx={k * 0.98 * r} cy={0.12 * r} r={0.1 * r} fill={skin2} /></g>)}
          <ellipse cx={0} cy={0} rx={r} ry={1.04 * r} fill={skin} />
          <path d={`M ${0.1 * r} ${-1.0 * r} A ${r} ${1.04 * r} 0 0 1 ${0.1 * r} ${1.04 * r} A ${0.86 * r} ${1.04 * r} 0 0 0 ${0.1 * r} ${-1.0 * r} Z`} fill={skin2} opacity={0.32} />
          {glow > 0 && <ellipse cx={0} cy={0.3 * r} rx={0.85 * r} ry={0.7 * r} fill={ISO.water[0]} opacity={0.14 * glow} />}
          {strain > 0 && <ellipse cx={0} cy={0.05 * r} rx={r * 0.98} ry={1.0 * r} fill={RED} opacity={0.28 * strain} />}
          {o.beard && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(Math.cos(Math.PI * (0.15 + i * 0.047)) * 0.78) * r} cy={(Math.sin(Math.PI * (0.15 + i * 0.047)) * 0.86 + 0.06) * r} r={0.045 * r} fill={G2} opacity={0.7} />)}
          {o.wrinkles && [-0.62, -0.5].map((y) => <path key={y} d={`M ${-0.32 * r} ${y * r} q ${0.32 * r} ${-0.06 * r} ${0.64 * r} 0`} fill="none" stroke={skin2} strokeWidth={0.04 * r} strokeLinecap="round" />)}
          {[-1, 1].map((k) => {
            const ex = k * 0.36 * r + look * 0.08 * r, eyy = 0.02 * r;
            return squeeze > 0.5
              ? <path key={k} d={`M ${ex - k * 0.14 * r} ${eyy - 0.1 * r} L ${ex + k * 0.06 * r} ${eyy} L ${ex - k * 0.14 * r} ${eyy + 0.1 * r}`} fill="none" stroke={BLACK} strokeWidth={0.07 * r} strokeLinecap="round" strokeLinejoin="round" />
              : <g key={k}><ellipse cx={ex} cy={eyy} rx={(o.eyes === "round" ? 0.13 : 0.11) * r} ry={(o.eyes === "round" ? 0.14 : o.eyes === "narrow" ? 0.1 : 0.15) * r * ey} fill={BLACK} />
                  {ey > 0.4 && <circle cx={ex - 0.04 * r} cy={eyy - 0.05 * r} r={(o.eyes === "round" ? 0.05 : 0.035) * r} fill={WHITE} />}
                  {o.eyebags && <path d={`M ${ex - 0.11 * r} ${eyy + 0.17 * r} q ${0.11 * r} ${0.07 * r} ${0.22 * r} 0`} fill="none" stroke={skin2} strokeWidth={0.04 * r} strokeLinecap="round" />}</g>;
          })}
          {[-1, 1].map((k) => <rect key={k} x={k * 0.36 * r - bw / 2} y={browY - 0.05 * r} width={bw} height={0.08 * r} rx={0.04 * r} fill={o.hair === "kopiah" ? G3 : G1} transform={`rotate(${k * (brow * 16)} ${k * 0.36 * r} ${browY})`} />)}
          {o.glasses && [-1, 1].map((k) => <circle key={k} cx={k * 0.36 * r} cy={0.02 * r} r={0.21 * r} fill={WHITE} opacity={0.2} />)}
          {o.glasses && <rect x={-0.15 * r} y={-0.02 * r} width={0.3 * r} height={0.04 * r} fill={G1} />}
          {o.nose === "long" ? <rect x={-0.06 * r} y={0.08 * r} width={0.12 * r} height={0.26 * r} rx={0.06 * r} fill={skin2} /> : <ellipse cx={0} cy={0.28 * r} rx={(o.nose === "round" ? 0.13 : 0.09) * r} ry={(o.nose === "round" ? 0.1 : 0.07) * r} fill={skin2} />}
          {[-1, 1].map((k) => <ellipse key={k} cx={k * 0.6 * r} cy={0.36 * r} rx={0.14 * r} ry={0.08 * r} fill={BLUSH} opacity={o.blush === false ? 0 : 0.35} />)}
          {o.freckles && [-1, 1].map((k) => [0, 1, 2].map((i) => <circle key={`${k}${i}`} cx={k * (0.46 + i * 0.09) * r} cy={(0.22 + (i % 2) * 0.06) * r} r={0.025 * r} fill={skin2} />))}
          {o.mustache && <path d={`M ${-0.32 * r} ${0.43 * r} Q 0 ${0.28 * r} ${0.32 * r} ${0.43 * r} Q 0 ${0.4 * r} ${-0.32 * r} ${0.43 * r} Z`} fill={G3} />}
          {mouthEl}
          {hairFront()}
        </g>
        {arm(-1, handA)}{arm(1, handB)}
        {held}
      </g>
    </g>
  );
};

/** A person as a billboard in the iso set: the card stands on the floor point `at` (screen px of P(x, y, 0)). */
export const Stand: React.FC<{ at: readonly [number, number]; children: React.ReactNode }> = ({ at, children }) => <g transform={`translate(${at[0]} ${at[1]})`}>{children}</g>;
