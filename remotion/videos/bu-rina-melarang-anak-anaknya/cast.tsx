/* The people of "Bu Rina melarang anak-anaknya menahan bersin", drawn new for this video (B43, B89): flat, two tones per part (a base and a shade of the same hue), no outlines,
   tokens only, light from the top left. One body, front view, feet at the origin; u is a body unit (the person is about 7.4 u tall).
   New in this video: the arms are two-segment limbs solved by inverse kinematics from a hand target, so a hand really reaches the nose (the pinch) and the crook of the
   elbow really covers the mouth (the elbow sneeze); a pose blends hand targets over time, so every reach is a curve, not a jump (B55). */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";

export const TAU = Math.PI * 2;

/** Who wears what. Every field is a token; the hair kinds are drawn below. */
export type Outfit = {
  hair: "quiff" | "bangs" | "bun" | "peci" | "crop" | "buzz" | "curly" | "side";
  hairColor: string; shirt: string; shirt2: string; pants: string; garment: "shirt" | "daster" | "skirt" | "gown" | "safari";
  build: number; collar?: boolean; tie?: string; badge?: boolean; pattern?: "dots" | "none"; mustache?: boolean; beard?: boolean; glasses?: boolean; brows?: number;
  pigtails?: string; skin?: string; skin2?: string;
  eyes?: "oval" | "round" | "narrow"; nose?: "dot" | "round" | "long"; freckles?: boolean; lashes?: boolean; mole?: boolean; blush?: boolean;
};
/** Yoga, the elder son, kelas 11: a quiff, the white SMA shirt with a collar and an OSIS badge, grey trousers. */
export const YOGA: Outfit = { hair: "quiff", hairColor: BLACK, shirt: WHITE, shirt2: G4, pants: G2, garment: "shirt", build: 1, collar: true, badge: true, brows: 1.2, eyes: "oval", nose: "dot" };
/** Tasya, kelas 5: straight bangs and two pigtails with yellow ties, the white SD shirt, a red tie and a red skirt. */
export const TASYA: Outfit = { hair: "bangs", hairColor: COFFEE, shirt: WHITE, shirt2: G4, pants: RED, garment: "skirt", build: 0.8, collar: true, tie: RED, pigtails: YELLOW, eyes: "round", nose: "round", freckles: true, lashes: true };
/** Bu Rina: a bun with a side part, a sky-blue daster with white dots. */
export const RINA: Outfit = { hair: "bun", hairColor: G1, shirt: STEAM, shirt2: ISO.water[0], pants: ISO.water[1], garment: "daster", build: 1.08, pattern: "dots", eyes: "narrow", nose: "long", lashes: true, mole: true };
/** The headmaster: a black peci, a khaki safari uniform, a moustache, glasses (the one older man of the cast). */
export const KEPSEK: Outfit = { hair: "peci", hairColor: BLACK, shirt: COFFEE_LIGHT, shirt2: COFFEE, pants: COFFEE, garment: "safari", build: 1.18, mustache: true, glasses: true, badge: true, eyes: "narrow", nose: "round", blush: false };
/** The man of the case report (34): a short crop with stubble, a pale green hospital gown. */
export const PRIA: Outfit = { hair: "crop", hairColor: G1, shirt: ISO.leaf[0], shirt2: ISO.leaf[1], pants: ISO.leaf[1], garment: "gown", build: 1.05, beard: true, eyes: "oval", nose: "long", blush: false };
/** Classmates and friends (small, in the panels and the rows): each a different head. */
export const TEMAN_A: Outfit = { hair: "buzz", hairColor: G1, shirt: WHITE, shirt2: G4, pants: G2, garment: "shirt", build: 0.95, collar: true, eyes: "round", nose: "dot", freckles: true, blush: false };
export const TEMAN_B: Outfit = { hair: "curly", hairColor: COFFEE, shirt: WHITE, shirt2: G4, pants: G2, garment: "shirt", build: 1.05, collar: true, eyes: "narrow", nose: "round" };
export const TEMAN_C: Outfit = { hair: "side", hairColor: BLACK, shirt: WHITE, shirt2: G4, pants: G2, garment: "shirt", build: 0.9, collar: true, glasses: true, eyes: "oval", nose: "long" };

export type Mouth = "smile" | "grin" | "open" | "o" | "flat" | "press" | "worry";
export type Face = { eye?: number; squeeze?: number; brow?: number; mouth?: Mouth; puff?: number; strain?: number; look?: number; tear?: number; blink?: number; talk?: number };
/** A hand target in u, from the feet; `up` picks the elbow that crosses in front of the body (the elbow sneeze: the crook at the mouth), else the elbow goes out and down. */
export type Hand = { x: number; y: number; up?: boolean };
export type Pose = { a?: Hand; b?: Hand; lean?: number; nod?: number; turn?: number; step?: number; bob?: number; sit?: boolean };

/** Rest hands (a: the viewer's left arm, b: the right one). */
export const REST_A: Hand = { x: -1.25, y: -3.05 }, REST_B: Hand = { x: 1.25, y: -3.05 };
/** The pinch: the right hand at the nose. The elbow sneeze: the right elbow's crook at the mouth, the hand by the far ear. */
export const PINCH_B: Hand = { x: 0.24, y: -5.98 }, ELBOW_B: Hand = { x: -0.45, y: -6.9, up: true };
export const HIP_A: Hand = { x: -1.15, y: -3.7 }, POINT_B: Hand = { x: 1.9, y: -6.4 }, FIST_A: Hand = { x: -1.6, y: -6.6 }, CHEST_B: Hand = { x: 0.35, y: -4.9 };
export const NECK_B: Hand = { x: 0.25, y: -5.45 }, PHONE_A: Hand = { x: -0.3, y: -4.6 }, PHONE_B: Hand = { x: 0.3, y: -4.6 }, CLAP_A: Hand = { x: -0.05, y: -5.2 }, CLAP_B: Hand = { x: 0.05, y: -5.2 };
export const mix = (p: Hand, q: Hand, u: number): Hand => ({ x: p.x + (q.x - p.x) * u, y: p.y + (q.y - p.y) * u, up: u > 0.5 ? q.up : p.up });

/** Two-segment IK: the elbow for a shoulder S, a hand target T and the two lengths; `side` says which way is out (-1 left, 1 right). */
const solve = (sx: number, sy: number, tx: number, ty: number, l1: number, l2: number, side: number, up?: boolean) => {
  let dx = tx - sx, dy = ty - sy, d = Math.hypot(dx, dy);
  const dmax = l1 + l2 - 0.02;
  if (d > dmax) { dx *= dmax / d; dy *= dmax / d; d = dmax; }
  d = Math.max(d, 0.05);
  const th = Math.atan2(dy, dx), a = Math.acos(Math.max(-1, Math.min(1, (l1 * l1 + d * d - l2 * l2) / (2 * l1 * d))));
  const e1 = { x: sx + l1 * Math.cos(th + a), y: sy + l1 * Math.sin(th + a) }, e2 = { x: sx + l1 * Math.cos(th - a), y: sy + l1 * Math.sin(th - a) };
  const e = up ? (side * e1.x < side * e2.x ? e1 : e2) : (side * e1.x + e1.y * 0.2 > side * e2.x + e2.y * 0.2 ? e1 : e2);
  return { e, h: { x: sx + dx, y: sy + dy } };
};

/** A person, front view, feet at the origin. H is the height in px. */
export const Person: React.FC<{ o: Outfit; H: number; f?: Face; p?: Pose; amb: number; seed?: number; prop?: React.ReactNode }> = ({ o, H, f = {}, p = {}, amb, seed = 0, prop }) => {
  const u = H / 7.4, w = o.build;
  const { lean = 0, nod = 0, turn = 0, step = 0, bob = 0, sit = false } = p;
  const breathe = Math.sin(amb * TAU * 40 + seed) * 0.03;               // a slow breath, own phase per person
  const sw = 0.95 * w, shY = -5.35 + breathe, hipY = -3.0;
  const legSw = Math.sin(step * TAU) * 14;
  const skin = o.skin ?? SKIN_A, skin2 = o.skin2 ?? SKIN_B;
  const hy = -6.55 + nod * 0.25 + breathe, hx = lean * 0.15 + turn * 0.05;
  const leg = (side: number) => (
    <g transform={`translate(${side * 0.36 * w * u} ${hipY * u}) rotate(${side * legSw})`}>
      {o.garment === "skirt" || o.garment === "daster" || o.garment === "gown"
        ? <><rect x={-0.2 * u} y={0} width={0.4 * u} height={2.85 * u} rx={0.2 * u} fill={skin} /><rect x={0.02 * u} y={0} width={0.18 * u} height={2.85 * u} rx={0.09 * u} fill={skin2} opacity={0.5} />
          {o.garment === "skirt" && <rect x={-0.21 * u} y={1.95 * u} width={0.42 * u} height={0.75 * u} rx={0.1 * u} fill={WHITE} />}</>
        : <><rect x={-0.27 * u} y={0} width={0.54 * u} height={2.85 * u} rx={0.22 * u} fill={o.pants} /><rect x={0.05 * u} y={0} width={0.22 * u} height={2.85 * u} rx={0.11 * u} fill={BLACK} opacity={0.14} /></>}
      <ellipse cx={side * 0.1 * u} cy={2.85 * u} rx={0.36 * u} ry={0.2 * u} fill={o.garment === "daster" ? COFFEE_LIGHT : BLACK} />
      <ellipse cx={side * 0.04 * u} cy={2.78 * u} rx={0.2 * u} ry={0.07 * u} fill={WHITE} opacity={0.2} />
    </g>
  );
  const arm = (side: number, hand: Hand) => {
    const sx = side * (sw - 0.12) + lean * 0.08, sy = shY + 0.2;
    const { e, h } = solve(sx, sy, hand.x + hx * 0.5, hand.y, 1.2, 1.15, side, hand.up);
    const sleeve = o.garment === "gown" ? 0.45 : o.garment === "daster" || o.garment === "safari" ? 0.5 : 0.55;
    const mx = sx + (e.x - sx) * sleeve, my = sy + (e.y - sy) * sleeve;
    const P = (x: number) => x * u;
    return (
      <g>
        <path d={`M ${P(sx)} ${P(sy)} L ${P(e.x)} ${P(e.y)} L ${P(h.x)} ${P(h.y)}`} fill="none" stroke={skin} strokeWidth={0.42 * u} strokeLinecap="round" strokeLinejoin="round" />
        <path d={`M ${P(e.x)} ${P(e.y)} L ${P(h.x)} ${P(h.y)}`} fill="none" stroke={skin2} strokeWidth={0.14 * u} strokeLinecap="round" opacity={0.45} transform={`translate(${side * 0.07 * u} ${0.05 * u})`} />
        <path d={`M ${P(sx)} ${P(sy)} L ${P(mx)} ${P(my)}`} fill="none" stroke={o.shirt} strokeWidth={0.56 * u} strokeLinecap="round" />
        <path d={`M ${P(sx)} ${P(sy)} L ${P(mx)} ${P(my)}`} fill="none" stroke={o.shirt2} strokeWidth={0.2 * u} strokeLinecap="round" transform={`translate(${0.1 * u} ${0.06 * u})`} />
        <circle cx={P(h.x)} cy={P(h.y)} r={0.27 * u} fill={skin} />
        <circle cx={P(h.x) + 0.08 * u} cy={P(h.y) + 0.08 * u} r={0.14 * u} fill={skin2} opacity={0.45} />
      </g>
    );
  };
  // the torso: a rounded trapezoid; a daster or a gown runs down to the shins
  const hem = o.garment === "daster" ? -1.0 : o.garment === "gown" ? -1.5 : o.garment === "skirt" ? -2.2 : hipY + 0.25;
  const hw = o.garment === "daster" || o.garment === "skirt" || o.garment === "gown" ? 1.05 * w : 0.8 * sw;
  const torso = `M ${-sw * u} ${(shY + 0.45) * u} Q ${-sw * u} ${shY * u} ${(-sw + 0.4) * u} ${shY * u} L ${(sw - 0.4) * u} ${shY * u} Q ${sw * u} ${shY * u} ${sw * u} ${(shY + 0.45) * u} L ${hw * u} ${hem * u} L ${-hw * u} ${hem * u} Z`;
  const r = 0.95 * u, X = hx * u, Y = hy * u;
  const { eye = 1, squeeze = 0, brow = 0, mouth = "smile", puff = 0, strain = 0, look = 0, tear = 0, blink = 0, talk = 0 } = f;
  const blinkNow = Math.max(blink, (amb * 600 + seed * 7) % 37 < 0.5 ? 1 : 0);
  const ey = Math.max(0.06, eye * (1 - blinkNow));
  const mouthD = (() => {
    const mw = 0.3 * r, my0 = 0.5 * r, op = talk > 0 ? Math.abs(Math.sin(talk * 26)) : 0;
    switch (mouth) {
      case "grin": return { d: `M ${-mw * 1.2} ${my0 - 4} Q 0 ${my0 + 0.42 * r} ${mw * 1.2} ${my0 - 4} Z`, fill: true };
      case "open": return { d: `M ${-mw} ${my0} Q 0 ${my0 + (0.3 + 0.2 * op) * r} ${mw} ${my0} Q 0 ${my0 - 0.06 * r} ${-mw} ${my0} Z`, fill: true };
      case "o": return { d: `M 0 ${my0 - 0.12 * r} a ${0.11 * r} ${0.15 * r} 0 1 0 0.1 0 Z`, fill: true };
      case "flat": return { d: `M ${-mw * 0.8} ${my0} L ${mw * 0.8} ${my0}`, fill: false };
      case "press": return { d: `M ${-mw * 0.6} ${my0 + 2} Q 0 ${my0 - 6} ${mw * 0.6} ${my0 + 2}`, fill: false };
      case "worry": return { d: `M ${-mw * 0.8} ${my0 + 6} Q 0 ${my0 - 0.12 * r} ${mw * 0.8} ${my0 + 6}`, fill: false };
      default: return op > 0.05 ? { d: `M ${-mw} ${my0} Q 0 ${my0 + (0.12 + 0.2 * op) * r} ${mw} ${my0} Q 0 ${my0 + 0.04 * r} ${-mw} ${my0} Z`, fill: true } : { d: `M ${-mw} ${my0 - 2} Q 0 ${my0 + 0.22 * r} ${mw} ${my0 - 2}`, fill: false };
    }
  })();
  const browY = -0.3 * r - (o.brows ?? 1) * 0, bw = 0.2 * r * (o.brows ?? 1);
  const hairBack = () => {
    switch (o.hair) {
      case "bun": return <><ellipse cx={0} cy={-0.12 * r} rx={1.07 * r} ry={1.0 * r} fill={o.hairColor} /><circle cx={0.5 * r} cy={-1.02 * r} r={0.42 * r} fill={o.hairColor} /><circle cx={0.4 * r} cy={-1.12 * r} r={0.16 * r} fill={WHITE} opacity={0.12} /></>;
      case "bangs": return <><ellipse cx={0} cy={-0.05 * r} rx={1.08 * r} ry={1.02 * r} fill={o.hairColor} />{[-1, 1].map((s) => <g key={s}><ellipse cx={s * 1.2 * r} cy={0.25 * r} rx={0.3 * r} ry={0.52 * r} fill={o.hairColor} transform={`rotate(${s * -12} ${s * 1.2 * r} ${0.25 * r})`} /><circle cx={s * 1.08 * r} cy={-0.18 * r} r={0.12 * r} fill={o.pigtails ?? YELLOW} /></g>)}</>;
      case "curly": return <g>{Array.from({ length: 9 }, (_, i) => { const a = Math.PI * (1.05 + i * 0.11); return <circle key={i} cx={Math.cos(a) * 0.95 * r} cy={Math.sin(a) * 0.95 * r - 0.1 * r} r={0.32 * r} fill={o.hairColor} />; })}</g>;
      case "peci": return <ellipse cx={0} cy={-0.1 * r} rx={1.0 * r} ry={0.92 * r} fill={o.hairColor} />;
      default: return <ellipse cx={0} cy={-0.12 * r} rx={1.03 * r} ry={0.96 * r} fill={o.hairColor} />;
    }
  };
  const hairFront = () => {
    const s = (d: string, fill = o.hairColor) => <path d={d} fill={fill} transform={`scale(${r})`} />;
    switch (o.hair) {
      case "quiff": return <>{s("M -1.0 -0.12 C -0.95 -0.78 -0.35 -1.16 0.25 -1.12 C 0.78 -1.08 1.06 -0.7 1.02 -0.18 C 0.82 -0.48 0.6 -0.56 0.36 -0.46 C 0.28 -0.64 0.08 -0.64 -0.06 -0.5 C -0.32 -0.62 -0.72 -0.5 -1.0 -0.12 Z")}{s("M -0.1 -1.0 C 0.12 -1.5 0.62 -1.44 0.8 -1.24 C 0.52 -1.18 0.34 -1.06 0.3 -0.94 Z")}{s("M -0.55 -0.98 C -0.3 -1.12 0.0 -1.12 0.2 -1.06", WHITE)}</>;
      case "bangs": return s("M -1.02 -0.1 C -1.02 -0.82 -0.52 -1.12 0 -1.12 C 0.52 -1.12 1.02 -0.82 1.02 -0.1 L 0.86 -0.34 L 0.86 -0.42 C 0.4 -0.5 -0.4 -0.5 -0.86 -0.42 L -0.86 -0.34 Z");
      case "bun": return <>{s("M -1.04 0.02 C -1.02 -0.8 -0.42 -1.12 0.1 -1.08 C 0.62 -1.05 1.02 -0.72 1.04 0.02 C 0.86 -0.45 0.5 -0.62 0.16 -0.62 C -0.36 -0.62 -0.82 -0.45 -1.04 0.02 Z")}<rect x={-0.62 * r} y={-0.92 * r} width={0.3 * r} height={0.1 * r} rx={0.05 * r} fill={YELLOW} transform={`rotate(-24 ${-0.5 * r} ${-0.88 * r})`} /></>;
      case "peci": return <>{s("M -0.9 -0.5 L -0.82 -1.22 Q 0 -1.32 0.82 -1.22 L 0.9 -0.5 Q 0 -0.62 -0.9 -0.5 Z")}{s("M -0.88 -0.66 Q 0 -0.78 0.88 -0.66 L 0.89 -0.58 Q 0 -0.7 -0.89 -0.58 Z", G2)}</>;
      case "crop": return s("M -0.98 -0.2 C -0.96 -0.8 -0.4 -1.06 0.06 -1.04 C 0.6 -1.02 1.0 -0.74 0.98 -0.2 C 0.7 -0.62 0.3 -0.7 0 -0.66 C -0.4 -0.66 -0.78 -0.56 -0.98 -0.2 Z");
      case "buzz": return s("M -0.96 -0.32 C -0.9 -0.86 -0.4 -1.02 0 -1.02 C 0.4 -1.02 0.9 -0.86 0.96 -0.32 C 0.6 -0.66 -0.6 -0.66 -0.96 -0.32 Z");
      case "curly": return <g>{[-0.6, -0.2, 0.2, 0.6].map((x, i) => <circle key={i} cx={x * r} cy={-0.78 * r + Math.abs(x) * 0.2 * r} r={0.3 * r} fill={o.hairColor} />)}</g>;
      case "side": return s("M -1.0 -0.1 C -1.0 -0.84 -0.4 -1.08 0.1 -1.06 C 0.66 -1.02 1.02 -0.72 1.0 -0.2 C 0.7 -0.5 0.2 -0.66 -0.3 -0.6 C -0.6 -0.5 -0.84 -0.3 -1.0 -0.1 Z");
    }
  };
  const handA = p.a ?? REST_A, handB = p.b ?? REST_B;
  const bodyRot = lean * 4;
  return (
    <g transform={`translate(0 ${(bob + (sit ? 1.2 : 0)) * u}) rotate(${bodyRot} 0 ${hipY * u})`}>
      <ellipse cx={0} cy={0.15 * u} rx={1.3 * w * u} ry={0.22 * u} fill={BLACK} opacity={0.12} />
      {!sit && leg(-1)}{!sit && leg(1)}
      {/* the neck */}
      <rect x={-0.24 * u + X * 0.3} y={(shY - 0.55) * u} width={0.48 * u} height={0.75 * u} rx={0.2 * u} fill={skin2} />
      {/* the torso */}
      <path d={torso} fill={o.shirt} />
      <path d={`M ${0.15 * sw * u} ${shY * u} L ${(sw - 0.4) * u} ${shY * u} Q ${sw * u} ${shY * u} ${sw * u} ${(shY + 0.45) * u} L ${hw * u} ${hem * u} L ${0.2 * hw * u} ${hem * u} Z`} fill={o.shirt2} opacity={0.6} />
      {o.pattern === "dots" && Array.from({ length: 14 }, (_, i) => <circle key={i} cx={(((i * 37) % 17) / 17 - 0.5) * 1.6 * sw * u} cy={(shY + 0.6 + ((i * 53) % 29) / 29 * (hem - shY - 0.8)) * u} r={0.1 * u} fill={WHITE} opacity={0.55} />)}
      {o.garment === "shirt" && <><rect x={-0.8 * sw * u} y={(hipY - 0.05) * u} width={1.6 * sw * u} height={0.28 * u} fill={BLACK} opacity={0.85} /><rect x={-0.12 * u} y={(hipY - 0.02) * u} width={0.24 * u} height={0.22 * u} fill={G3} /></>}
      {o.garment === "skirt" && <path d={`M ${-0.85 * w * u} ${(hipY - 0.35) * u} L ${0.85 * w * u} ${(hipY - 0.35) * u} L ${1.15 * w * u} ${(hem + 0.05) * u} L ${-1.15 * w * u} ${(hem + 0.05) * u} Z`} fill={o.pants} />}
      {o.garment === "gown" && [-0.4, 0.4].map((x, i) => <circle key={i} cx={x * u} cy={(shY + 1.4 + i * 0.9) * u} r={0.07 * u} fill={WHITE} opacity={0.7} />)}
      {o.garment === "safari" && <><rect x={-0.62 * sw * u} y={(shY + 0.9) * u} width={0.42 * u} height={0.36 * u} rx={0.05 * u} fill={o.shirt2} opacity={0.7} /><rect x={0.2 * sw * u} y={(shY + 0.9) * u} width={0.42 * u} height={0.36 * u} rx={0.05 * u} fill={o.shirt2} opacity={0.7} /></>}
      {o.collar && <><path d={`M ${-0.42 * u} ${shY * u} L 0 ${(shY + 0.5) * u} L ${-0.12 * u} ${(shY + 0.05) * u} Z`} fill={o.shirt2} /><path d={`M ${0.42 * u} ${shY * u} L 0 ${(shY + 0.5) * u} L ${0.12 * u} ${(shY + 0.05) * u} Z`} fill={G3} /></>}
      {o.tie && <path d={`M ${-0.1 * u} ${(shY + 0.35) * u} L ${0.1 * u} ${(shY + 0.35) * u} L ${0.16 * u} ${(shY + 1.4) * u} L 0 ${(shY + 1.6) * u} L ${-0.16 * u} ${(shY + 1.4) * u} Z`} fill={o.tie} />}
      {o.badge && <><rect x={-0.72 * sw * u} y={(shY + 0.75) * u} width={0.42 * u} height={0.5 * u} rx={0.06 * u} fill={o.garment === "safari" ? o.shirt2 : G4} /><circle cx={(-0.72 * sw + 0.21) * u} cy={(shY + 0.95) * u} r={0.12 * u} fill={o.garment === "safari" ? YELLOW : YELLOW_D} /></>}
      {/* the head */}
      <g transform={`translate(${X} ${Y}) rotate(${turn * 14 + lean * 3})`}>
        {hairBack()}
        {[-1, 1].map((s) => <g key={s}><circle cx={s * 0.98 * r} cy={0.12 * r} r={0.2 * r} fill={skin} /><circle cx={s * 0.98 * r} cy={0.12 * r} r={0.1 * r} fill={skin2} /></g>)}
        <ellipse cx={0} cy={0} rx={r} ry={1.04 * r} fill={skin} />
        <path d={`M ${0.1 * r} ${-1.0 * r} A ${r} ${1.04 * r} 0 0 1 ${0.1 * r} ${1.04 * r} A ${0.86 * r} ${1.04 * r} 0 0 0 ${0.1 * r} ${-1.0 * r} Z`} fill={skin2} opacity={0.32} />
        {puff > 0 && [-1, 1].map((s) => <circle key={s} cx={s * 0.72 * r} cy={0.42 * r} r={0.3 * r * puff} fill={skin} />)}
        {strain > 0 && <ellipse cx={0} cy={0.05 * r} rx={r * 0.98} ry={1.0 * r} fill={RED} opacity={0.32 * strain} />}
        {o.beard && Array.from({ length: 16 }, (_, i) => <circle key={i} cx={(Math.cos(Math.PI * (0.15 + i * 0.047)) * 0.78) * r} cy={(Math.sin(Math.PI * (0.15 + i * 0.047)) * 0.86 + 0.06) * r} r={0.035 * r} fill={G2} opacity={0.6} />)}
        {/* the eyes: open ovals with a highlight, or squeezed shut as > < */}
        {[-1, 1].map((s) => {
          const ex = s * 0.36 * r + look * 0.08 * r, eyy = 0.02 * r;
          return squeeze > 0.5
            ? <path key={s} d={`M ${ex - s * 0.14 * r} ${eyy - 0.1 * r} L ${ex + s * 0.06 * r} ${eyy} L ${ex - s * 0.14 * r} ${eyy + 0.1 * r}`} fill="none" stroke={BLACK} strokeWidth={0.07 * r} strokeLinecap="round" strokeLinejoin="round" />
            : <g key={s}><ellipse cx={ex} cy={eyy} rx={(o.eyes === "round" ? 0.13 : 0.11) * r} ry={(o.eyes === "round" ? 0.14 : o.eyes === "narrow" ? 0.1 : 0.15) * r * ey} fill={BLACK} />{ey > 0.4 && <circle cx={ex - 0.04 * r} cy={eyy - 0.05 * r} r={(o.eyes === "round" ? 0.05 : 0.035) * r} fill={WHITE} />}
                {o.lashes && ey > 0.4 && <path d={`M ${ex + s * 0.08 * r} ${eyy - 0.1 * r} l ${s * 0.08 * r} ${-0.06 * r}`} stroke={BLACK} strokeWidth={0.035 * r} strokeLinecap="round" />}</g>;
        })}
        {[-1, 1].map((s) => <rect key={s} x={s * 0.36 * r - bw / 2} y={browY - 0.05 * r} width={bw} height={0.08 * r} rx={0.04 * r} fill={o.hairColor === COFFEE ? COFFEE : G1}
          transform={`rotate(${s * (brow * 16)} ${s * 0.36 * r} ${browY})`} />)}
        {o.glasses && [-1, 1].map((s) => <circle key={s} cx={s * 0.36 * r} cy={0.02 * r} r={0.21 * r} fill={WHITE} opacity={0.18} />)}
        {o.glasses && <rect x={-0.15 * r} y={-0.02 * r} width={0.3 * r} height={0.04 * r} fill={G1} />}
        {o.nose === "long" ? <rect x={-0.06 * r} y={0.08 * r} width={0.12 * r} height={0.26 * r} rx={0.06 * r} fill={skin2} /> : <ellipse cx={0} cy={0.28 * r} rx={(o.nose === "round" ? 0.13 : 0.09) * r} ry={(o.nose === "round" ? 0.1 : 0.07) * r} fill={skin2} />}
        {[-1, 1].map((s) => <ellipse key={s} cx={s * 0.6 * r} cy={0.36 * r} rx={0.14 * r} ry={0.08 * r} fill={BLUSH} opacity={(o.blush === false ? 0 : 0.35) + 0.4 * puff} />)}
        {o.freckles && [-1, 1].map((s) => [0, 1, 2].map((i) => <circle key={`${s}${i}`} cx={s * (0.46 + i * 0.09) * r} cy={(0.22 + (i % 2) * 0.06) * r} r={0.025 * r} fill={skin2} />))}
        {o.mole && <circle cx={0.42 * r} cy={0.5 * r} r={0.035 * r} fill={G1} />}
        {o.mustache && <path d={`M ${-0.3 * r} ${0.42 * r} Q 0 ${0.3 * r} ${0.3 * r} ${0.42 * r} Q 0 ${0.38 * r} ${-0.3 * r} ${0.42 * r} Z`} fill={G1} />}
        {mouthD.fill ? <path d={mouthD.d} fill={G1} /> : <path d={mouthD.d} fill="none" stroke={G1} strokeWidth={0.07 * r} strokeLinecap="round" />}
        {tear > 0 && [-1, 1].map((s) => { const ty = 0.15 * r + ((tear * 1.6 + (s > 0 ? 0.5 : 0)) % 1) * 0.9 * r; return <ellipse key={s} cx={s * 0.5 * r} cy={ty} rx={0.06 * r} ry={0.09 * r} fill={STEAM} />; })}
        {hairFront()}
      </g>
      {prop}
      {arm(-1, handA)}{arm(1, handB)}
      {/* a pinch: when a hand is at the nose, the thumb and the index finger grip both sides of it */}
      {[handA, handB].map((h, i) => {
        const nx = hx, ny = hy + 0.27, d = Math.hypot(h.x - nx, h.y - ny), q = 1 - d / 0.6;
        return q > 0 ? (
          <g key={i} opacity={Math.min(1, q * 3)}>
            {[-1, 1].map((s) => <g key={s}><ellipse cx={(nx + s * 0.16) * u} cy={(ny + 0.02) * u} rx={0.1 * u} ry={0.15 * u} fill={skin} /><ellipse cx={(nx + s * 0.16) * u} cy={(ny - 0.06) * u} rx={0.06 * u} ry={0.05 * u} fill={WHITE} opacity={0.5} /></g>)}
          </g>
        ) : null;
      })}
    </g>
  );
};

/** The head point of a person (px from the feet), for a burst or a tag. */
export const headAt = (H: number, nod = 0) => ({ x: 0, y: (-6.55 + nod * 0.25) * H / 7.4 });
export const neckAt = (H: number) => ({ x: 0, y: -5.55 * H / 7.4 });
