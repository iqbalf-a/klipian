/* The pieces this video draws for itself (B89: nothing taken from another video): a padlock, a toggle switch, a whole hand, and the two people (Tigor and Asep).
   Flat, two tones per part (a base and a shade made with the same hue at lower opacity), no outlines, tokens only, light from the top left. Units: u is the height of a head. */
import React from "react";
import { BLACK, BLUSH, FONT_BOLD, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT2, METAL, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW } from "../../src/design/index.ts";

/** A closed padlock, 200 units wide, its middle at the origin (body y 0..140, shackle above). */
export const Padlock: React.FC<{ wob?: number }> = ({ wob = 0 }) => (
  <g transform={`translate(0 -40) rotate(${wob})`}>
    <path d="M -56 -4 L -56 -70 A 56 56 0 0 1 56 -70 L 56 -4" fill="none" stroke={G2} strokeWidth={26} strokeLinecap="round" />
    <path d="M -56 -4 L -56 -70 A 56 56 0 0 1 0 -126" fill="none" stroke={G3} strokeWidth={10} strokeLinecap="round" opacity={0.55} />
    <rect x={-100} y={-6} width={200} height={150} rx={26} fill={BLACK} />
    <rect x={-100} y={-6} width={200} height={50} rx={26} fill={WHITE} opacity={0.1} />
    <rect x={-100} y={100} width={200} height={38} rx={20} fill={G2} opacity={0.35} />
    <circle cx={0} cy={56} r={22} fill={YELLOW} />
    <rect x={-8} y={64} width={16} height={46} rx={7} fill={YELLOW} />
  </g>
);

/** A toggle switch: a plate and a lever that is up (on = 1) or down (0). 200 units wide, middle at the origin. */
export const Toggle: React.FC<{ on: number; glow?: number }> = ({ on, glow = 0 }) => (
  <g>
    <rect x={-70} y={-110} width={140} height={220} rx={24} fill={WHITE} />
    <rect x={-70} y={40} width={140} height={70} rx={24} fill={G3} opacity={0.5} />
    <rect x={-34} y={-70} width={68} height={140} rx={34} fill={G1} />
    <circle cx={0} cy={-36 + (1 - on) * 72} r={30} fill={RED} opacity={0.35 + 0.65 * on} />
    <g transform={`translate(0 ${-36 + (1 - on) * 72})`}>
      <circle r={30 + glow * 8} fill={on > 0.5 ? RED : G2} />
      <circle cx={-8} cy={-8} r={9} fill={WHITE} opacity={0.5} />
    </g>
    <text x={0} y={-124} textAnchor="middle" fontSize={34} fill={G4} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800 }}>{on > 0.5 ? "ON" : "OFF"}</text>
  </g>
);

/** A whole right hand, back view, resting with the fingers pointing up (the wrist at the bottom, y 0): a palm, a thumb, four fingers with joints and nails, a wrist.
 *  `curl` bends the index finger (0 = straight) so a try to move shows; `tremble` makes the hand tremble. Units: the palm is 120 wide. */
export const Hand: React.FC<{ index?: number; tremble?: number }> = ({ index = 0, tremble = 0 }) => {
  const finger = (x: number, len: number, rot: number, key: number, extra = 0) => (
    <g key={key} transform={`translate(${x} -118) rotate(${rot + extra})`}>
      <rect x={-15} y={-len} width={30} height={len + 14} rx={15} fill={SKIN_A} />
      <rect x={3} y={-len} width={12} height={len + 14} rx={6} fill={SKIN_B} opacity={0.45} />
      <rect x={-9} y={-len + 6} width={18} height={20} rx={8} fill={WHITE} opacity={0.55} />
      <rect x={-15} y={-len * 0.38} width={30} height={3} fill={SKIN_B} opacity={0.7} />
      <rect x={-15} y={-len * 0.7} width={30} height={3} fill={SKIN_B} opacity={0.7} />
    </g>
  );
  return (
    <g transform={`translate(${Math.sin(tremble * 40) * tremble * 3} 0)`}>
      <rect x={-34} y={-6} width={68} height={70} rx={12} fill={SKIN_B} />
      <rect x={-60} y={-130} width={120} height={134} rx={34} fill={SKIN_A} />
      <rect x={20} y={-130} width={40} height={134} rx={20} fill={SKIN_B} opacity={0.35} />
      <g transform="translate(-52 -34) rotate(-52)">
        <rect x={-15} y={-92} width={30} height={102} rx={15} fill={SKIN_A} />
        <rect x={-9} y={-86} width={18} height={20} rx={8} fill={WHITE} opacity={0.55} />
        <rect x={-15} y={-48} width={30} height={3} fill={SKIN_B} opacity={0.7} />
      </g>
      {finger(-42, 96, -2, 0, -index)}
      {finger(-14, 112, 0, 1)}
      {finger(14, 104, 2, 2)}
      {finger(42, 82, 6, 3)}
    </g>
  );
};

export type PS = { eye?: number; look?: number; mouth?: number; brow?: number; armL?: number; armR?: number; legSwing?: number; tilt?: number; blink?: number; sweat?: number };
/** Who is drawn: Tigor (slim, a tousled curly head, an orange hoodie, dark trousers) and Asep (round, a red head band, a moustache, a sky-blue batik shirt, brown trousers). */
export type Who = "tigor" | "asep";

/** A person standing with the feet at the origin (y up is negative). The height is about 7.4 u. Rotate the group by -90 to lie down. */
export const Person: React.FC<{ who: Who; u: number; p?: PS }> = ({ who, u, p = {} }) => {
  const { eye = 1, look = 0, mouth = 0, brow = 0, armL = 8, armR = -8, legSwing = 0, tilt = 0, blink = 0, sweat = 0 } = p;
  const tg = who === "tigor";
  const shirt = tg ? HOT2 : STEAM, pants = tg ? G1 : COFFEE, hairC = tg ? BLACK : G3;
  const w = tg ? 0.82 : 1.12;                                          // half width of the torso in u
  const e = Math.max(0, eye * (1 - blink));
  const arm = (side: 1 | -1, ang: number) => (
    <g transform={`translate(${side * (w - 0.02) * u} ${-5.35 * u}) rotate(${ang})`}>
      <rect x={-0.27 * u} y={0} width={0.54 * u} height={1.5 * u} rx={0.26 * u} fill={shirt} />
      <rect x={0.02 * u} y={0} width={0.25 * u} height={1.5 * u} rx={0.12 * u} fill={BLACK} opacity={0.14} />
      <rect x={-0.22 * u} y={1.2 * u} width={0.44 * u} height={1.35 * u} rx={0.22 * u} fill={SKIN_A} />
      <ellipse cx={0} cy={2.65 * u} rx={0.3 * u} ry={0.34 * u} fill={SKIN_A} />
      <ellipse cx={side * 0.27 * u} cy={2.5 * u} rx={0.1 * u} ry={0.17 * u} fill={SKIN_B} />
    </g>
  );
  const leg = (side: 1 | -1, sw: number) => (
    <g transform={`translate(${side * 0.42 * u} ${-2.8 * u}) rotate(${sw})`}>
      <rect x={-0.34 * u} y={0} width={0.68 * u} height={2.55 * u} rx={0.2 * u} fill={pants} />
      <rect x={0.04 * u} y={0} width={0.3 * u} height={2.55 * u} rx={0.14 * u} fill={BLACK} opacity={0.2} />
      <rect x={-0.42 * u} y={2.3 * u} width={0.95 * u} height={0.5 * u} rx={0.22 * u} fill={tg ? WHITE : G2} />
    </g>
  );
  return (
    <g>
      {leg(-1, legSwing)}{leg(1, -legSwing)}
      {arm(-1, armL)}
      <rect x={-w * u} y={-5.6 * u} width={2 * w * u} height={2.95 * u} rx={0.55 * u} fill={shirt} />
      <rect x={(w - 0.4) * u} y={-5.55 * u} width={0.4 * u} height={2.85 * u} rx={0.2 * u} fill={BLACK} opacity={0.14} />
      {tg ? <rect x={-0.55 * u} y={-4.1 * u} width={1.1 * u} height={0.55 * u} rx={0.2 * u} fill={BLACK} opacity={0.16} />
        : [-0.7, 0, 0.7].map((x) => <circle key={x} cx={x * u} cy={-3.6 * u} r={0.14 * u} fill={G2} opacity={0.5} />)}
      {arm(1, armR)}
      <g transform={`translate(0 ${-5.6 * u}) rotate(${tilt})`}>
        <rect x={-0.28 * u} y={-0.35 * u} width={0.56 * u} height={0.6 * u} fill={SKIN_B} />
        <g transform={`translate(0 ${-1.15 * u})`}>
          <circle r={0.98 * u} fill={SKIN_B} />
          <circle cx={-0.06 * u} cy={-0.05 * u} r={0.94 * u} fill={SKIN_A} />
          <ellipse cx={-0.98 * u} cy={0.1 * u} rx={0.2 * u} ry={0.28 * u} fill={SKIN_A} />
          <ellipse cx={0.98 * u} cy={0.1 * u} rx={0.2 * u} ry={0.28 * u} fill={SKIN_B} />
          {tg
            ? <g><path d={`M ${-0.97 * u} ${-0.05 * u} Q ${-1.04 * u} ${-1.02 * u} 0 ${-1.03 * u} Q ${1.04 * u} ${-1.02 * u} ${0.97 * u} ${-0.05 * u} Q ${0.84 * u} ${-0.5 * u} ${0.42 * u} ${-0.58 * u} Q ${-0.1 * u} ${-0.5 * u} ${-0.5 * u} ${-0.6 * u} Q ${-0.88 * u} ${-0.5 * u} ${-0.97 * u} ${-0.05 * u} Z`} fill={hairC} /><path d={`M ${-0.5 * u} ${-0.9 * u} Q 0 ${-1.0 * u} ${0.5 * u} ${-0.88 * u}`} fill="none" stroke={WHITE} strokeWidth={0.1 * u} opacity={0.15} strokeLinecap="round" /></g>
            : <g><path d={`M ${-0.96 * u} ${-0.3 * u} A ${0.98 * u} ${0.98 * u} 0 0 1 ${0.96 * u} ${-0.3 * u} Z`} fill={RED} /><circle cx={0.95 * u} cy={-0.42 * u} r={0.22 * u} fill={RED} />
              <ellipse cx={-0.98 * u} cy={0.0} rx={0.16 * u} ry={0.3 * u} fill={hairC} /></g>}
          {[-1, 1].map((s) => (
            <g key={s} transform={`translate(${s * 0.38 * u} -0.05)`}>
              <ellipse rx={0.22 * u} ry={Math.max(0.02, 0.22 * e) * u} fill={WHITE} />
              {e > 0.12 && <circle cx={look * 0.08 * u} cy={0} r={0.1 * u} fill={BLACK} />}
              {e <= 0.12 && <rect x={-0.2 * u} y={-0.02 * u} width={0.4 * u} height={0.04 * u} rx={0.02 * u} fill={BLACK} />}
              <rect x={-0.26 * u} y={(-0.36 - 0.1 * e - brow * 0.1) * u} width={0.52 * u} height={0.09 * u} rx={0.04 * u} fill={hairC === G3 ? G1 : BLACK} transform={`rotate(${s * brow * -14} 0 ${-0.3 * u})`} />
            </g>
          ))}
          <ellipse cx={0} cy={0.18 * u} rx={0.07 * u} ry={0.1 * u} fill={SKIN_B} />
          {!tg && <path d={`M ${-0.42 * u} ${0.42 * u} Q 0 ${0.28 * u} ${0.42 * u} ${0.42 * u} Q 0 ${0.52 * u} ${-0.42 * u} ${0.42 * u} Z`} fill={G1} />}
          <ellipse cx={0} cy={0.6 * u} rx={0.2 * u} ry={Math.max(0.04, 0.05 + 0.17 * mouth) * u} fill={mouth > 0.1 ? G1 : BLUSH} />
          {sweat > 0 && <path d={`M ${0.95 * u} ${-0.7 * u} q ${0.18 * u} ${0.3 * u} 0 ${0.4 * u} q ${-0.18 * u} ${-0.1 * u} 0 ${-0.4 * u} Z`} fill={STEAM} opacity={sweat} />}
        </g>
      </g>
    </g>
  );
};

/** A wooden bench: the top at y 0, the legs down to `h`. */
export const Bench: React.FC<{ x: number; w: number; h: number }> = ({ x, w, h }) => (
  <g transform={`translate(${x} 0)`}>
    <rect x={10} y={30} width={26} height={h} fill={COFFEE} />
    <rect x={w - 36} y={30} width={26} height={h} fill={COFFEE} />
    <rect x={0} y={0} width={w} height={34} rx={8} fill={COFFEE_LIGHT} />
    <rect x={0} y={20} width={w} height={14} rx={6} fill={COFFEE} opacity={0.5} />
    <rect x={20} y={-4} width={w - 40} height={6} rx={3} fill={METAL} opacity={0.25} />
  </g>
);

export const Zzz: React.FC<{ t: number; x: number; y: number }> = ({ t, x, y }) => (
  <g>
    {[0, 1, 2].map((i) => {
      const k = (t * 0.45 + i / 3) % 1;
      return <text key={i} x={x + 26 * Math.sin(k * 5 + i)} y={y - k * 170} fontSize={44 + 14 * k} fill={YELLOW} opacity={Math.sin(Math.PI * k)} style={{ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: 800 }}>Z</text>;
    })}
  </g>
);

