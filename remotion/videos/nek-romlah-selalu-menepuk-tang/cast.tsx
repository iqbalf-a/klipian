/* The people of "Nek Romlah menepuk tangan", drawn new for this video (B43, B89, B70): flat, two tones per part (a base and a shade), no outlines, tokens
   only, light from the top left. Every person is built on a skeleton (B129): named joints (neck, shoulders, elbows, wrists, hips, knees, ankles), bone
   lengths in head heights from `BODY` (src/limbs.ts), and every arm and leg solved by `limb`, so an elbow points out or back, a knee forward, no upper arm
   crosses the chest and no limb folds into a V or stretches past its bones. Three ways of drawing:
   - `Depan`: straight on, standing or sitting cross-legged on the floor (B127 c: the seat on the floor, the knees out, the shins crossed and joined);
   - `Samping`: side-on, standing or walking, the lower foot always on the floor (B127 c);
   - `Duduk`: side-on in a chair, the hips on the seat, the thighs over it, the shins down to the floor (B127 c).
   The people act toward each other (the latest Intip analysis): heads and eyes turn to the one they talk to, a hand taps or points. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { CARTOON as BODY, back, fwd, limb, out, upperArmShown, type P } from "../../src/limbs.ts";
import { KawungFill, TAU } from "./bits.tsx";

export type Rupa = {
  kind: keyof typeof BODY;
  H: number;                                   // head height in px at s = 1
  hair: "konde" | "jabrik" | "batok";
  hairC: [string, string];
  top: "kebaya" | "jersey" | "singlet";
  topC: [string, string];
  bottom: "kain" | "celana";
  bottomC: [string, string];
  foot: [string, string];
  old?: boolean;                               // wrinkles by the eyes and the mouth, a slower breath
  dusty?: number;                              // dust specks on the clothes and hair after the field (0..1)
};
/** Nek Romlah: grey hair parted in the middle and wound into a konde with a wooden pin, a brown kawung-batik kebaya with a brass brooch, a dark batik kain to
 *  the ankles, flat slippers; wrinkles by the eyes and the mouth. */
export const ROMLAH: Rupa = { kind: "adult", H: 128, hair: "konde", hairC: [G3, G2], top: "kebaya", topC: [COFFEE_LIGHT, COFFEE], bottom: "kain", bottomC: [COFFEE, G1], foot: [G2, G1], old: true };
/** Bima, kelas tiga: short spiky black hair, a green football jersey with a white collar and a white side stripe, navy shorts, blue flip-flops. */
export const BIMA: Rupa = { kind: "child", H: 130, hair: "jabrik", hairC: [BLACK, G1], top: "jersey", topC: [ISO.grass[0], ISO.grass[1]], bottom: "celana", bottomC: [ISO.water[2], G1], foot: [ISO.water[0], ISO.water[1]] };
/** Bima's little brother, about four: a brown bowl cut, a white singlet, soft red shorts, barefoot. */
export const ADIK: Rupa = { kind: "small", H: 120, hair: "batok", hairC: [COFFEE, G1], top: "singlet", topC: [WHITE, G4], bottom: "celana", bottomC: [ISO.organ[0], ISO.organ[1]], foot: [SKIN_A, SKIN_B] };

export type Hand = P;
export type Mulut = "senyum" | "datar" | "o" | "bicara" | "cemberut" | "tawa" | "ngorok";
export type Wajah = { mulut?: Mulut; buka?: number; alis?: number; mata?: "buka" | "pejam" | "kaget" | "senang" | "sipit"; lirik?: number; tilt?: number; merah?: number };

const blinkAt = (amb: number, seed: number, rate: number) => (amb * 60 * rate + seed * 0.37) % 1 < 0.03;

/** One bone of an arm or a leg: a tapered capsule from a (width wa) to b (width wb), round at both joints, so a limb narrows from the shoulder to the
 *  wrist and from the hip to the ankle (no tube of one width). */
const Ruas: React.FC<{ a: P; b: P; wa: number; wb: number; fill: string }> = ({ a, b, wa, wb, fill }) => {
  const dx = b.x - a.x, dy = b.y - a.y, L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
  return (
    <g fill={fill}>
      <path d={`M ${a.x + (nx * wa) / 2} ${a.y + (ny * wa) / 2} L ${b.x + (nx * wb) / 2} ${b.y + (ny * wb) / 2} L ${b.x - (nx * wb) / 2} ${b.y - (ny * wb) / 2} L ${a.x - (nx * wa) / 2} ${a.y - (ny * wa) / 2} Z`} />
      <circle cx={a.x} cy={a.y} r={wa / 2} /><circle cx={b.x} cy={b.y} r={wb / 2} />
    </g>
  );
};

/** A cartoon "hose" limb (ian 2026-12-08, the Kok Bisa? look): one smooth curve of one width from a through the joint j to b (it passes the joint at its
 *  middle, so the bend keeps B129's side), round ends; `t0`..`t1` draws only that part (a sleeve, the shorts). */
const Selang: React.FC<{ a: P; j: P; b: P; w: number; fill: string; t0?: number; t1?: number }> = ({ a, j, b, w, fill, t0 = 0, t1 = 1 }) => {
  const c = { x: 2 * j.x - (a.x + b.x) / 2, y: 2 * j.y - (a.y + b.y) / 2 };
  const at = (t: number) => ({ x: (1 - t) ** 2 * a.x + 2 * (1 - t) * t * c.x + t * t * b.x, y: (1 - t) ** 2 * a.y + 2 * (1 - t) * t * c.y + t * t * b.y });
  const p0 = at(t0), p1 = at(t1), k = { x: (1 - t0) * (1 - t1) * a.x + ((1 - t0) * t1 + t0 * (1 - t1)) * c.x + t0 * t1 * b.x, y: (1 - t0) * (1 - t1) * a.y + ((1 - t0) * t1 + t0 * (1 - t1)) * c.y + t0 * t1 * b.y };
  return <path d={`M ${p0.x} ${p0.y} Q ${k.x} ${k.y} ${p1.x} ${p1.y}`} fill="none" stroke={fill} strokeWidth={w} strokeLinecap="round" />;
};
/** The control point of a hose limb, for a hand or a foot that follows the curve's last direction. */
const ujung = (a: P, j: P, b: P): P => ({ x: 2 * j.x - (a.x + b.x) / 2, y: 2 * j.y - (a.y + b.y) / 2 });

/** A hand at the wrist h, pointing the way the forearm (elbow e to h) points (B56): the palm, the thumb out of its inner side, four fingers of different
 *  lengths (the middle longest) split by fine creases; `kepal` folds the fingers into a fist with three knuckle creases and the thumb across the front.
 *  `inner` 1 puts the thumb on the +y side of the forearm's direction. */
const Telapak: React.FC<{ e: P; h: P; len: number; skin: [string, string]; inner: 1 | -1; kepal: boolean }> = ({ e, h, len, skin, inner, kepal }) => {
  const ang = (Math.atan2(h.y - e.y, h.x - e.x) * 180) / Math.PI, pw = len * 0.52, pl = len * 0.5, fw = pw / 4;
  return (
    <g transform={`translate(${h.x} ${h.y}) rotate(${ang})`}>
      <rect x={-len * 0.04} y={-pw / 2} width={pl} height={pw} rx={pw * 0.38} fill={skin[0]} />
      <rect x={-len * 0.04} y={inner > 0 ? pw * 0.08 : -pw / 2} width={pl} height={pw * 0.42} rx={pw * 0.2} fill={skin[1]} opacity={0.45} />
      {kepal ? (
        <g>
          <rect x={pl * 0.72} y={-pw * 0.52} width={len * 0.3} height={pw * 1.04} rx={pw * 0.3} fill={skin[0]} />
          {[1, 2, 3].map((i) => <rect key={i} x={pl * 0.78} y={-pw * 0.52 + i * fw * 1.04 - 1} width={len * 0.22} height={2.2} rx={1.1} fill={skin[1]} />)}
          <rect x={pl * 0.25} y={inner * pw * 0.2 - fw * 0.5} width={len * 0.5} height={fw * 1.05} rx={fw * 0.5} fill={skin[0]} />
          <rect x={pl * 0.25} y={inner * pw * 0.2 - fw * 0.5 + (inner > 0 ? fw * 0.6 : 0)} width={len * 0.5} height={fw * 0.4} rx={fw * 0.2} fill={skin[1]} opacity={0.5} />
        </g>
      ) : (
        <g>
          {[0, 1, 2, 3].map((i) => {
            const y = -pw / 2 + (i + 0.5) * fw * 1.0 * (inner > 0 ? 1 : 1), k = inner > 0 ? 3 - i : i;          // k 0 = the index finger, next to the thumb
            const fl = len * [0.42, 0.47, 0.44, 0.34][k];
            return <rect key={i} x={pl * 0.8} y={y - fw * 0.46} width={fl} height={fw * 0.92} rx={fw * 0.46} fill={skin[0]} />;
          })}
          {[1, 2, 3].map((i) => <rect key={`c${i}`} x={pl * 0.82} y={-pw / 2 + i * fw - 1} width={len * 0.3} height={2} rx={1} fill={skin[1]} opacity={0.8} />)}
          <rect x={pl * 0.6} y={-pw * 0.42} width={2.2} height={pw * 0.84} rx={1.1} fill={skin[1]} opacity={0.6} />
        </g>
      )}
      <g transform={`rotate(${inner * 38} ${pl * 0.1} ${inner * pw * 0.42})`}>
        <rect x={pl * 0.1} y={inner * pw * 0.42 - fw * 0.55} width={len * (kepal ? 0.3 : 0.4)} height={fw * 1.1} rx={fw * 0.55} fill={skin[0]} />
      </g>
    </g>
  );
};

/** One arm: the upper arm (a sleeve over it when the top has one), the forearm and the hand; tapered bones, the elbow a round joint; `sleeve` is "short",
 *  "long" or "none". A hand raised to the face makes a fist. */
const Lengan: React.FC<{ sh: P; t: P; l1: number; l2: number; hand: number; toward: P; w: number; sleeve: "short" | "long" | "none"; cloth: string; skin: [string, string]; inner: 1 | -1; far?: boolean; kepal?: boolean }> = ({ sh, t, l1, l2, hand, toward, w, sleeve, cloth, skin, inner, far, kepal }) => {
  const { joint: e, end: h } = limb(sh, t, l1, l2, toward);
  const sk: [string, string] = far ? [skin[1], skin[1]] : skin;
  return (
    <g>
      <Selang a={sh} j={e} b={h} w={w} fill={sleeve === "long" ? cloth : sk[0]} />
      {sleeve === "short" && <Selang a={sh} j={e} b={h} t1={0.3} w={w * 1.45} fill={cloth} />}
      {sleeve === "long" && <Selang a={sh} j={e} b={h} t0={0.92} w={w * 0.9} fill={sk[0]} />}
      <Telapak e={ujung(sh, e, h)} h={h} len={hand} skin={sk} inner={inner} kepal={kepal ?? false} />
    </g>
  );
};

/** The eyes of one side (front or side view), centre at (0, 0), r the eye's half height. `merah` turns them sore: a white with red veins, swollen pink lids,
 *  a tear. */
const Mata: React.FC<{ f: Wajah; r: number; blink: boolean; lx: number }> = ({ f, r, blink, lx }) => {
  const m = blink ? "pejam" : f.mata ?? "buka", sore = f.merah ?? 0;
  return (
    <g>
      {sore > 0 && <ellipse cx={0} cy={0} rx={r * 1.25} ry={r * 1.05} fill={ISO.brain[1]} opacity={sore} />}
      {m === "buka" && sore > 0.05 && <><ellipse rx={r * 0.95} ry={r * 0.72} fill={WHITE} opacity={sore} /><ellipse rx={r * 0.95} ry={r * 0.72} fill={ISO.organ[0]} opacity={sore * 0.55} /></>}
      {m === "buka" && <><ellipse cx={lx} rx={r * (0.78 - 0.2 * sore)} ry={r * (1 - 0.35 * sore)} fill={BLACK} /><circle cx={lx - r * 0.28} cy={-r * 0.35} r={r * 0.28} fill={WHITE} /></>}
      {m === "kaget" && <><ellipse cx={lx} rx={r * 0.95} ry={r * 1.2} fill={BLACK} /><circle cx={lx - r * 0.3} cy={-r * 0.4} r={r * 0.32} fill={WHITE} /></>}
      {m === "senang" && <path d={`M ${-r} ${r * 0.3} Q 0 ${-r * 1.1} ${r} ${r * 0.3}`} fill="none" stroke={BLACK} strokeWidth={r * 0.5} strokeLinecap="round" />}
      {m === "pejam" && <path d={`M ${-r} 0 Q 0 ${r * 0.7} ${r} 0`} fill="none" stroke={BLACK} strokeWidth={r * 0.45} strokeLinecap="round" />}
      {m === "sipit" && <path d={`M ${-r} 0 L ${r} 0`} fill="none" stroke={BLACK} strokeWidth={r * 0.55} strokeLinecap="round" />}
      {sore > 0.05 && <path d={`M ${-r * 1.2} ${-r * 0.55} Q 0 ${-r * 1.5} ${r * 1.2} ${-r * 0.55}`} fill="none" stroke={ISO.organ[1]} strokeWidth={r * 0.3} strokeLinecap="round" opacity={sore} />}
      {sore > 0.5 && <path d={`M ${r * 0.7} ${r * 0.9} q ${r * 0.25} ${r * 0.6} 0 ${r * 0.95} q ${-r * 0.25} ${-r * 0.35} 0 ${-r * 0.95} Z`} fill={ISO.water[0]} opacity={(sore - 0.5) * 2} />}
    </g>
  );
};

/** A mouth centred at (0, 0), w its width. */
const Mulutnya: React.FC<{ f: Wajah; w: number }> = ({ f, w }) => {
  const m = f.mulut ?? "senyum", buka = f.buka ?? 0;
  if (m === "senyum") return <path d={`M ${-w / 2} 0 Q 0 ${w * 0.42} ${w / 2} 0`} fill="none" stroke={BLACK} strokeWidth={w * 0.17} strokeLinecap="round" />;
  if (m === "datar") return <rect x={-w * 0.36} y={-w * 0.08} width={w * 0.72} height={w * 0.16} rx={w * 0.08} fill={BLACK} />;
  if (m === "cemberut") return <g><path d={`M ${-w / 2} ${w * 0.18} Q 0 ${-w * 0.25} ${w / 2} ${w * 0.18}`} fill="none" stroke={BLACK} strokeWidth={w * 0.17} strokeLinecap="round" /><ellipse cy={w * 0.22} rx={w * 0.26} ry={w * 0.12} fill={BLUSH} opacity={0.8} /></g>;
  if (m === "ngorok") return <ellipse rx={w * 0.16} ry={w * 0.12 + w * 0.08 * buka} fill={G1} />;
  if (m === "tawa") return <g><path d={`M ${-w / 2} ${-w * 0.08} Q 0 ${w * 0.75} ${w / 2} ${-w * 0.08} Z`} fill={G1} /><path d={`M ${-w * 0.42} ${-w * 0.06} L ${w * 0.42} ${-w * 0.06} L ${w * 0.34} ${w * 0.08} L ${-w * 0.34} ${w * 0.08} Z`} fill={WHITE} /></g>;
  return <ellipse rx={w * (m === "o" ? 0.2 : 0.28)} ry={w * 0.1 + w * 0.26 * Math.max(0.25, buka)} fill={G1} />;
};

/** A head seen straight on, its centre at (0, 0), H its height: face, ears, eyes, brows, mouth, blush, the hair (konde, spiky, bowl cut), wrinkles when old. */
export const KepalaDepan: React.FC<{ o: Rupa; f: Wajah; blink: boolean }> = ({ o, f, blink }) => {
  const R = o.H / 2, rx = R * 1.1, alis = f.alis ?? 0, lx = (f.lirik ?? 0) * R * 0.12, er = R * 0.15;
  return (
    <g>
      {o.hair === "konde" && <ellipse cx={0} cy={-R * 0.95} rx={R * 0.5} ry={R * 0.32} fill={o.hairC[1]} />}
      <ellipse cx={-rx * 0.98} cy={R * 0.08} rx={R * 0.18} ry={R * 0.24} fill={SKIN_B} /><ellipse cx={rx * 0.98} cy={R * 0.08} rx={R * 0.18} ry={R * 0.24} fill={SKIN_B} />
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.05} rx={rx * 0.9} ry={R * 0.92} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.42} ${R * 0.02})`}>
          <Mata f={f} r={er} blink={blink} lx={lx} />
          <rect x={-R * 0.2} y={-R * 0.42 - alis * R * 0.08} width={R * 0.4} height={R * 0.1} rx={R * 0.05} fill={o.hair === "konde" ? G2 : o.hairC[0]} transform={`rotate(${sd * alis * -10} 0 ${-R * 0.37 - alis * R * 0.08})`} />
          <ellipse cx={sd * R * 0.12} cy={R * 0.36} rx={R * 0.15} ry={R * 0.08} fill={BLUSH} opacity={0.5} />
          {o.old && [0, 1].map((i) => <path key={i} d={`M ${sd * R * 0.26} ${-R * 0.02 + i * R * 0.1} l ${sd * R * 0.12} ${-R * 0.04 + i * R * 0.06}`} stroke={SKIN_B} strokeWidth={R * 0.04} strokeLinecap="round" />)}
        </g>
      ))}
      <path d={`M ${-R * 0.06} ${R * 0.24} Q 0 ${R * 0.36} ${R * 0.08} ${R * 0.26}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.07} strokeLinecap="round" />
      {o.old && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * R * 0.3} ${R * 0.4} q ${sd * R * 0.04} ${R * 0.14} ${-sd * R * 0.02} ${R * 0.24}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.04} strokeLinecap="round" />)}
      <g transform={`translate(0 ${R * 0.6})`}><Mulutnya f={f} w={R * 0.5} /></g>
      {o.hair === "konde" && <><path d={`M ${-rx * 1.02} ${R * 0.05} Q ${-rx * 1.08} ${-R * 1.08} 0 ${-R * 1.06} Q ${rx * 1.08} ${-R * 1.08} ${rx * 1.02} ${R * 0.05} Q ${rx * 0.9} ${-R * 0.62} ${R * 0.05} ${-R * 0.7} L ${-R * 0.05} ${-R * 0.7} Q ${-rx * 0.9} ${-R * 0.62} ${-rx * 1.02} ${R * 0.05} Z`} fill={o.hairC[0]} />
        <path d={`M 0 ${-R * 1.04} L 0 ${-R * 0.7}`} stroke={o.hairC[1]} strokeWidth={R * 0.05} />
        {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * R * 0.15} ${-R * 0.95} Q ${sd * rx * 0.75} ${-R * 0.85} ${sd * rx * 0.95} ${-R * 0.2}`} fill="none" stroke={o.hairC[1]} strokeWidth={R * 0.04} strokeLinecap="round" opacity={0.7} />)}</>}
      {o.hair === "jabrik" && <path d={`M ${-rx * 1.04} ${-R * 0.1} L ${-rx * 1.08} ${-R * 0.7} L ${-rx * 0.8} ${-R * 0.88} L ${-rx * 0.72} ${-R * 1.28} L ${-rx * 0.34} ${-R * 1.02} L ${-rx * 0.1} ${-R * 1.4} L ${rx * 0.18} ${-R * 1.04} L ${rx * 0.52} ${-R * 1.3} L ${rx * 0.66} ${-R * 0.92} L ${rx * 1.0} ${-R * 1.0} L ${rx * 1.06} ${-R * 0.1} Q ${rx * 0.9} ${-R * 0.58} ${rx * 0.4} ${-R * 0.6} L ${rx * 0.2} ${-R * 0.72} L ${-rx * 0.05} ${-R * 0.58} L ${-rx * 0.35} ${-R * 0.7} Q ${-rx * 0.9} ${-R * 0.6} ${-rx * 1.04} ${-R * 0.1} Z`} fill={o.hairC[0]} />}
      {o.hair === "batok" && <><path d={`M ${-rx * 1.06} ${-R * 0.05} Q ${-rx * 1.1} ${-R * 1.1} 0 ${-R * 1.1} Q ${rx * 1.1} ${-R * 1.1} ${rx * 1.06} ${-R * 0.05} L ${rx * 0.98} ${-R * 0.42} L ${-rx * 0.98} ${-R * 0.42} Z`} fill={o.hairC[0]} />
        <path d={`M ${-rx * 0.98} ${-R * 0.42} L ${rx * 0.98} ${-R * 0.42}`} stroke={o.hairC[1]} strokeWidth={R * 0.06} /></>}
      {(o.dusty ?? 0) > 0 && [0, 1, 2, 3, 4].map((i) => <circle key={i} cx={(i - 2) * R * 0.3} cy={-R * (0.85 + (i % 2) * 0.15)} r={R * 0.05} fill={ISO.sand[0]} opacity={o.dusty} />)}
    </g>
  );
};

/** A head seen side-on facing +x, its centre at (0, 0): the face, the ear, one eye, the brow, the nose bump, the mouth, the hair. */
export const KepalaSamping: React.FC<{ o: Rupa; f: Wajah; blink: boolean }> = ({ o, f, blink }) => {
  const R = o.H / 2, alis = f.alis ?? 0;
  return (
    <g>
      {o.hair === "konde" && <><circle cx={-R * 0.95} cy={-R * 0.2} r={R * 0.42} fill={o.hairC[0]} /><circle cx={-R * 0.95} cy={-R * 0.2} r={R * 0.2} fill={o.hairC[1]} opacity={0.6} />
        <line x1={-R * 1.4} y1={-R * 0.55} x2={-R * 0.55} y2={R * 0.15} stroke={COFFEE_LIGHT} strokeWidth={R * 0.08} strokeLinecap="round" /></>}
      <ellipse rx={R * 1.06} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.06} rx={R} ry={R * 0.92} fill={SKIN_A} />
      <path d={`M ${R * 0.88} ${-R * 0.12} Q ${R * 1.2} ${R * 0.04} ${R * 0.92} ${R * 0.24} Z`} fill={SKIN_B} />
      <ellipse cx={-R * 0.18} cy={R * 0.08} rx={R * 0.2} ry={R * 0.26} fill={SKIN_B} />
      <g transform={`translate(${R * 0.5} ${-R * 0.12})`}><Mata f={f} r={R * 0.16} blink={blink} lx={(f.lirik ?? 0) * R * 0.05} /></g>
      <rect x={R * 0.28} y={-R * 0.62 - alis * R * 0.1} width={R * 0.46} height={R * 0.12} rx={R * 0.06} fill={o.hair === "konde" ? G2 : o.hairC[0]} transform={`rotate(${-alis * 10} ${R * 0.5} ${-R * 0.56})`} />
      <ellipse cx={R * 0.56} cy={R * 0.3} rx={R * 0.14} ry={R * 0.08} fill={BLUSH} opacity={0.55} />
      {o.old && <><path d={`M ${R * 0.7} ${R * 0.36} q ${R * 0.06} ${R * 0.14} -${R * 0.04} ${R * 0.24}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.04} strokeLinecap="round" />
        <path d={`M ${R * 0.3} ${-R * 0.1} l -${R * 0.1} ${-R * 0.06} M ${R * 0.3} ${-R * 0.02} l -${R * 0.11} ${R * 0.02}`} stroke={SKIN_B} strokeWidth={R * 0.04} strokeLinecap="round" /></>}
      <g transform={`translate(${R * 0.66} ${R * 0.5})`}><Mulutnya f={f} w={R * 0.36} /></g>
      {o.hair === "konde" && <path d={`M ${-R * 0.98} ${R * 0.2} Q ${-R * 1.04} ${-R * 1.02} ${R * 0.1} ${-R * 1.04} Q ${R * 0.8} ${-R * 1.0} ${R * 0.92} ${-R * 0.5} Q ${R * 0.4} ${-R * 0.78} ${-R * 0.2} ${-R * 0.55} Q ${-R * 0.5} ${-R * 0.2} ${-R * 0.55} ${R * 0.25} Z`} fill={o.hairC[0]} />}
      {o.hair === "jabrik" && <path d={`M ${-R * 1.02} ${R * 0.25} L ${-R * 1.12} ${-R * 0.3} L ${-R * 0.92} ${-R * 0.62} L ${-R * 0.98} ${-R * 1.12} L ${-R * 0.5} ${-R * 0.94} L ${-R * 0.3} ${-R * 1.38} L ${R * 0.02} ${-R * 1.04} L ${R * 0.36} ${-R * 1.3} L ${R * 0.5} ${-R * 0.92} L ${R * 0.98} ${-R * 0.96} L ${R * 0.86} ${-R * 0.56} Q ${R * 0.3} ${-R * 0.7} ${-R * 0.1} ${-R * 0.5} Q ${-R * 0.46} ${-R * 0.1} ${-R * 0.5} ${R * 0.3} Z`} fill={o.hairC[0]} />}
      {o.hair === "batok" && <path d={`M ${-R * 1.04} ${R * 0.3} Q ${-R * 1.12} ${-R * 1.08} ${R * 0.08} ${-R * 1.08} Q ${R * 0.98} ${-R * 1.02} ${R * 1.0} ${-R * 0.4} L ${-R * 0.4} ${-R * 0.4} Q ${-R * 0.55} ${0} ${-R * 0.55} ${R * 0.3} Z`} fill={o.hairC[0]} />}
      {(o.dusty ?? 0) > 0 && [0, 1, 2, 3].map((i) => <circle key={i} cx={(i - 1.5) * R * 0.4} cy={-R * (0.85 + (i % 2) * 0.2)} r={R * 0.06} fill={ISO.sand[0]} opacity={o.dusty} />)}
    </g>
  );
};

/** The torso seen straight on, from the shoulder line shY to the hip line hipY; the top's own shape (kebaya: fitted, a hem below the hips and a brooch;
 *  jersey: a collar and a side stripe; singlet: two straps over bare shoulders). */
const BadanDepan: React.FC<{ o: Rupa; shX: number; shY: number; hipY: number; id: string }> = ({ o, shX, shY, hipY, id }) => {
  const H = o.H, hem = o.top === "kebaya" ? 0.3 * H : 0.08 * H, hx = o.top === "kebaya" ? shX * 0.95 : shX * 0.86;
  const d = `M ${-shX - 0.1 * H} ${shY + 0.3 * H} Q ${-shX - 0.1 * H} ${shY} ${-shX + 0.28 * H} ${shY} L ${shX - 0.28 * H} ${shY} Q ${shX + 0.1 * H} ${shY} ${shX + 0.1 * H} ${shY + 0.3 * H} L ${hx} ${hipY + hem} L ${-hx} ${hipY + hem} Z`;
  return (
    <g>
      {o.top === "kebaya" ? <KawungFill id={id} d={d} base={o.topC[0]} mark={o.topC[1]} x0={-shX - 40} y0={shY - 20} w={shX * 2 + 80} h={hipY + hem - shY + 40} size={H * 0.42} /> : <path d={d} fill={o.top === "singlet" ? SKIN_A : o.topC[0]} />}
      {o.top === "singlet" && <path d={`M ${-shX * 0.62} ${shY + 0.02 * H} L ${-shX * 0.42} ${shY} Q 0 ${shY + 0.55 * H} ${shX * 0.42} ${shY} L ${shX * 0.62} ${shY + 0.02 * H} L ${hx} ${hipY + hem} L ${-hx} ${hipY + hem} Z`} fill={o.topC[0]} />}
      <path d={`M ${shX * 0.45} ${shY} Q ${shX + 0.1 * H} ${shY} ${shX + 0.1 * H} ${shY + 0.3 * H} L ${hx} ${hipY + hem} L ${hx * 0.55} ${hipY + hem} Z`} fill={o.top === "singlet" ? G4 : o.topC[1]} opacity={o.top === "kebaya" ? 0.45 : 1} />
      {o.top === "jersey" && <><path d={`M ${-0.32 * H} ${shY} L 0 ${shY + 0.4 * H} L ${0.32 * H} ${shY} L ${0.2 * H} ${shY - 0.04 * H} L 0 ${shY + 0.22 * H} L ${-0.2 * H} ${shY - 0.04 * H} Z`} fill={WHITE} />
        <rect x={-shX * 0.86} y={shY + 0.55 * H} width={0.14 * H} height={hipY - shY - 0.45 * H} fill={WHITE} opacity={0.9} /></>}
      {o.top === "kebaya" && <><path d={`M ${-0.26 * H} ${shY} L 0 ${shY + 0.75 * H} L ${0.26 * H} ${shY}`} fill="none" stroke={o.topC[1]} strokeWidth={0.07 * H} />
        <circle cx={0} cy={shY + 0.82 * H} r={0.1 * H} fill={ISO.brass[1]} /><circle cx={-0.03 * H} cy={shY + 0.79 * H} r={0.04 * H} fill={ISO.brass[0]} />
        {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-hx + (i * 2 * hx) / 8} cy={hipY + hem} r={0.06 * H} fill={o.topC[1]} />)}</>}
      {(o.dusty ?? 0) > 0 && Array.from({ length: 10 }, (_, i) => <circle key={i} cx={-shX * 0.7 + (i * shX * 1.4) / 9} cy={shY + 0.4 * H + ((i * 37) % 5) * 0.25 * H} r={0.05 * H} fill={ISO.sand[1]} opacity={o.dusty} />)}
    </g>
  );
};

/** A person straight on, standing (feet at (x, y)) or `bersila` (the seat on the floor at (x, y)). `kiri`/`kanan` are the hand targets of the arm on the
 *  viewer's left and right (world px); without them the arms hang at the sides. `turn` moves the head toward someone (px), `lean` tips the body. */
export const Depan: React.FC<{ o: Rupa; x: number; y: number; s?: number; f?: Wajah; kiri?: Hand; kanan?: Hand; amb: number; seed?: number; bersila?: boolean; lean?: number; turn?: number; id: string }> = ({ o, x, y, s = 1, f = {}, kiri, kanan, amb, seed = 0, bersila, lean = 0, turn = 0, id }) => {
  const B = BODY[o.kind], H = o.H, foot = 0.14 * H;
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.025 * H;
  const hipY = bersila ? -0.32 * H : -(B.thigh + B.shin) * H * 0.98 - foot;
  const shY = hipY - B.torso * H + breath, shX = B.shoulders * H * 0.5 * 0.9, hipX = B.hips * H * 0.5 * 0.5;
  const headY = shY - 0.42 * H;                                  // no neck: the head sits on the shoulders (cartoon)
  const local = (p: Hand) => ({ x: (p.x - x) / s, y: (p.y - y) / s });
  const L = { x: -shX, y: shY + 0.14 * H }, R = { x: shX, y: shY + 0.14 * H };
  const reachLen = (B.upperArm + B.foreArm) * H;
  const tL = kiri ? local(kiri) : { x: -shX - 0.22 * H, y: L.y + reachLen * 0.95 }, tR = kanan ? local(kanan) : { x: shX + 0.22 * H, y: R.y + reachLen * 0.95 };
  const sleeve = o.top === "kebaya" ? "long" : o.top === "jersey" ? "short" : "none";
  // a hand raised to the face: the upper arm points at the camera and draws shorter (B129 b)
  const arm = (sh: P, t: P, side: -1 | 1) => <Lengan sh={sh} t={t} l1={B.upperArm * H * upperArmShown(sh.y, t.y, H)} l2={B.foreArm * H} hand={B.hand * H} toward={out(sh, side)} w={0.14 * H} sleeve={sleeve} cloth={side < 0 ? o.topC[0] : o.topC[1]} skin={[SKIN_A, SKIN_B]} inner={side < 0 ? 1 : -1} kepal={upperArmShown(sh.y, t.y, H) < 0.8} />;
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  // legs: standing straight down from the hip joints; bersila: thighs out to the knees, shins crossed in front, the feet tucked at the other knee
  const legs = bersila ? (
    <g>
      {[-1, 1].map((sd) => {
        const hip = { x: sd * hipX, y: hipY }, knee = { x: sd * B.thigh * H * 0.95, y: -0.2 * H }, ft = { x: -sd * B.shin * H * 0.35, y: -0.12 * H };
        return (
          <g key={sd}>
            <Selang a={hip} j={knee} b={ft} w={0.17 * H} fill={sd < 0 ? SKIN_A : SKIN_B} />
            <Selang a={hip} j={knee} b={ft} t1={0.5} w={0.28 * H} fill={o.bottomC[0]} />
            {sd > 0 && <g opacity={0.18}><Selang a={hip} j={knee} b={ft} t1={0.5} w={0.28 * H} fill={G1} /></g>}
            <ellipse cx={ft.x} cy={ft.y + 0.04 * H} rx={0.24 * H} ry={0.13 * H} fill={sd < 0 ? o.foot[0] : o.foot[1]} />
          </g>
        );
      })}
    </g>
  ) : (
    <g>
      {[-1, 1].map((sd) => {
        const hx = sd * hipX, fx = sd * (hipX + 0.06 * H);
        return (
          <g key={sd}>
            {o.bottom === "celana" && <Ruas a={{ x: hx, y: hipY }} b={{ x: fx, y: -foot }} wa={0.17 * H} wb={0.17 * H} fill={sd < 0 ? SKIN_A : SKIN_B} />}
            <path d={`M ${fx - 0.22 * H} ${0} Q ${fx - 0.24 * H} ${-foot} ${fx} ${-foot - 0.02 * H} Q ${fx + 0.24 * H} ${-foot} ${fx + 0.22 * H} 0 Z`} fill={sd < 0 ? o.foot[0] : o.foot[1]} />
          </g>
        );
      })}
      {o.bottom === "kain" && <KawungFill id={`${id}-kain`} d={`M ${-hipX - 0.42 * H} ${hipY - 0.3 * H} L ${hipX + 0.42 * H} ${hipY - 0.3 * H} L ${hipX + 0.3 * H} ${-foot} L ${-hipX - 0.3 * H} ${-foot} Z`} base={o.bottomC[0]} mark={COFFEE_LIGHT} x0={-H} y0={hipY - 0.4 * H} w={2 * H} h={-hipY + 0.4 * H} size={H * 0.38} />}
    </g>
  );
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={(bersila ? 1.6 : 0.9) * H} ry={0.14 * H} fill={BLACK} opacity={0.12} />
      <g transform={`rotate(${lean} 0 ${hipY})`}>
        {legs}
        {/* the shorts: one piece from the waist (as wide as the shirt's hem) to two leg openings above the knees, a notch at the crotch; on the floor a seat
            between the thighs. The shirt's hem lies over the waist. */}
        {o.bottom === "celana" && !bersila && <g>
          <path d={`M ${-shX * 0.86} ${hipY - 0.16 * H} L ${shX * 0.86} ${hipY - 0.16 * H} L ${shX * 0.92} ${hipY + 0.36 * H} L ${0.05 * H} ${hipY + 0.36 * H} L 0 ${hipY + 0.14 * H} L ${-0.05 * H} ${hipY + 0.36 * H} L ${-shX * 0.92} ${hipY + 0.36 * H} Z`} fill={o.bottomC[0]} />
          <path d={`M ${shX * 0.3} ${hipY - 0.16 * H} L ${shX * 0.86} ${hipY - 0.16 * H} L ${shX * 0.92} ${hipY + 0.36 * H} L ${0.05 * H} ${hipY + 0.36 * H} L ${0.03 * H} ${hipY + 0.2 * H} Z`} fill={G1} opacity={0.18} />
        </g>}
        {o.bottom === "celana" && bersila && <ellipse cx={0} cy={hipY + 0.02 * H} rx={shX * 0.9} ry={0.2 * H} fill={o.bottomC[0]} />}
        <BadanDepan o={o} shX={shX} shY={shY} hipY={hipY} id={`${id}-badan`} />

        <rect x={-0.17 * H} y={shY - 0.3 * H} width={0.34 * H} height={0.36 * H} rx={0.1 * H} fill={SKIN_B} />
        {arm(L, tL, -1)}
        {arm(R, tR, 1)}
        <g transform={`translate(${turn} ${headY}) rotate(${(f.tilt ?? 0) - lean * 0.4})`}><KepalaDepan o={o} f={f} blink={blink} /></g>
      </g>
    </g>
  );
};

/** The torso seen side-on facing +x, from the hip (0, hipY) to the shoulder line shY: a rounded body, deeper at the chest, the top's own details. */
const BadanSamping: React.FC<{ o: Rupa; shY: number; hipY: number; id: string }> = ({ o, shY, hipY, id }) => {
  const H = o.H, fr = (o.kind === "adult" ? 0.4 : 0.34) * H, bk = (o.kind === "adult" ? 0.38 : 0.32) * H, hem = o.top === "kebaya" ? 0.3 * H : 0.08 * H;
  const d = `M ${-bk} ${hipY + hem} L ${-bk * 1.05} ${shY + 0.4 * H} Q ${-bk} ${shY} ${-0.05 * H} ${shY} Q ${fr} ${shY} ${fr * 1.05} ${shY + 0.45 * H} L ${fr * 0.95} ${hipY + hem} Z`;
  return (
    <g>
      {o.top === "kebaya" ? <KawungFill id={id} d={d} base={o.topC[0]} mark={o.topC[1]} x0={-bk - 20} y0={shY - 20} w={bk + fr + 40} h={hipY + hem - shY + 40} size={H * 0.42} /> : <path d={d} fill={o.top === "singlet" ? o.topC[0] : o.topC[0]} />}
      <path d={`M ${-bk} ${hipY + hem} L ${-bk * 1.05} ${shY + 0.4 * H} Q ${-bk} ${shY} ${-0.25 * H} ${shY + 0.02 * H} L ${-0.3 * H} ${hipY + hem} Z`} fill={o.topC[1]} opacity={o.top === "kebaya" ? 0.45 : 1} />
      {o.top === "jersey" && <><path d={`M ${-0.12 * H} ${shY - 0.02 * H} Q ${0.2 * H} ${shY + 0.1 * H} ${0.36 * H} ${shY + 0.02 * H} L ${0.3 * H} ${shY + 0.14 * H} Q ${0.1 * H} ${shY + 0.2 * H} ${-0.1 * H} ${shY + 0.1 * H} Z`} fill={WHITE} />
        <rect x={-0.06 * H} y={shY + 0.5 * H} width={0.12 * H} height={hipY - shY - 0.4 * H} fill={WHITE} opacity={0.9} /></>}
      {o.top === "kebaya" && <circle cx={fr * 0.85} cy={shY + 0.75 * H} r={0.09 * H} fill={ISO.brass[1]} />}
      {(o.dusty ?? 0) > 0 && Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-bk * 0.7 + i * (fr + bk) * 0.12} cy={shY + 0.4 * H + ((i * 29) % 5) * 0.25 * H} r={0.05 * H} fill={ISO.sand[1]} opacity={o.dusty} />)}
    </g>
  );
};

/** A person standing or walking side-on, facing d (1 right, -1 left), feet at (x, y). `walk` is the distance walked (px) for the gait, `moving` 0..1 how much
 *  they walk; `dekat`/`jauh` are the near and far hand targets (world px), otherwise the arms hang and swing; `lean` tips the body forward (degrees). */
export const Samping: React.FC<{ o: Rupa; x: number; y: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; walk?: number; moving?: number; lean?: number; id: string }> = ({ o, x, y, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, walk = 0, moving = 0, lean = 0, id }) => {
  const B = BODY[o.kind], H = o.H, foot = 0.14 * H, th = B.thigh * H, sh = B.shin * H, stride = 0.5 * th;
  const ph = (walk / (2 * stride * 1.6)) * TAU;
  const legLen = (th + sh) * (0.98 - 0.03 * moving);                // standing: the leg nearly straight
  const fA = { x: stride * Math.sin(ph) * moving, y: -foot - Math.max(0, Math.cos(ph)) * 0.22 * H * moving };
  const fB = { x: -stride * Math.sin(ph) * moving, y: -foot - Math.max(0, -Math.cos(ph)) * 0.22 * H * moving };
  const dip = moving * 0.05 * H * Math.abs(Math.sin(ph));
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.02 * H;
  const hip = { x: 0, y: -foot - legLen + dip };
  const shY = hip.y - B.torso * H + breath;
  const shoulder = { x: 0.02 * H, y: shY + 0.16 * H };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - y) / s });
  const armLen = (B.upperArm + B.foreArm) * H;
  const swing = 0.35 * Math.sin(ph) * moving;
  const hang = (sg: number): P => ({ x: shoulder.x + 0.15 * H + armLen * 0.9 * Math.sin(sg * swing), y: shoulder.y + armLen * 0.92 * Math.cos(swing) });
  const tN = dekat ? local(dekat) : hang(1), tF = jauh ? local(jauh) : hang(-1);
  const sleeve = o.top === "kebaya" ? "long" : o.top === "jersey" ? "short" : "none";
  const arm = (t: P, far: boolean) => <Lengan sh={far ? { x: shoulder.x - 0.06 * H, y: shoulder.y + 0.04 * H } : shoulder} t={t} l1={B.upperArm * H} l2={B.foreArm * H} hand={B.hand * H} toward={back(shoulder, 1)} w={0.13 * H} sleeve={sleeve} cloth={far ? o.topC[1] : o.topC[0]} skin={[SKIN_A, SKIN_B]} inner={-1} far={far} />;
  const leg = (ft: P, far: boolean) => {
    const { joint: knee, end } = limb(hip, ft, th, sh, fwd(hip, 1));
    const col = o.bottom === "celana" ? o.bottomC[0] : far ? o.bottomC[1] : o.bottomC[0], skin = far ? SKIN_B : SKIN_A;
    return (
      <g>
        {o.bottom === "celana" && <Selang a={hip} j={knee} b={end} w={0.17 * H} fill={skin} />}
        {o.bottom === "celana" && <Selang a={hip} j={knee} b={end} t1={0.32} w={0.3 * H} fill={col} />}
        {o.bottom === "celana" && far && <g opacity={0.22}><Selang a={hip} j={knee} b={end} t1={0.32} w={0.3 * H} fill={G1} /></g>}
        {o.bottom === "kain" && <Selang a={hip} j={knee} b={{ x: end.x, y: end.y - 0.05 * H }} w={0.32 * H} fill={col} />}
        <path d={`M ${end.x - 0.16 * H} ${end.y + foot} Q ${end.x - 0.18 * H} ${end.y} ${end.x} ${end.y - 0.02 * H} L ${end.x + 0.34 * H} ${end.y + 0.04 * H} Q ${end.x + 0.44 * H} ${end.y + foot * 0.5} ${end.x + 0.4 * H} ${end.y + foot} Z`} fill={far ? o.foot[1] : o.foot[0]} />
      </g>
    );
  };
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  return (
    <g transform={`translate(${x} ${y}) scale(${d * s} ${s})`}>
      <ellipse cx={0.05 * H} cy={2} rx={0.85 * H} ry={0.13 * H} fill={BLACK} opacity={0.12} />
      <g transform={`rotate(${lean} 0 ${hip.y})`}>{arm(tF, true)}</g>
      {leg(fB, true)}
      {leg(fA, false)}
      <g transform={`rotate(${lean} 0 ${hip.y})`}>
        <BadanSamping o={o} shY={shY} hipY={hip.y} id={`${id}-badan`} />
        {o.bottom === "celana" && <path d={`M ${-0.32 * H} ${hip.y - 0.14 * H} L ${0.33 * H} ${hip.y - 0.14 * H} Q ${0.36 * H} ${hip.y + 0.12 * H} ${0.2 * H} ${hip.y + 0.18 * H} L ${-0.2 * H} ${hip.y + 0.18 * H} Q ${-0.35 * H} ${hip.y + 0.12 * H} ${-0.32 * H} ${hip.y - 0.14 * H} Z`} fill={o.bottomC[0]} />}
        <rect x={-0.12 * H} y={shY - 0.28 * H} width={0.3 * H} height={0.34 * H} rx={0.1 * H} fill={SKIN_B} />
        <g transform={`translate(${0.06 * H} ${shY - 0.42 * H}) rotate(${f.tilt ?? 0})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        {arm(tN, false)}
      </g>
    </g>
  );
};

/** A person sitting side-on facing d: (x, seatY) is the hip on the seat, floorY the floor under the feet. The thighs go forward over the seat, the shins down
 *  to the feet flat on the floor (B127 c); `lean` tips the body (forward positive, back negative), `dekat`/`jauh` the hand targets (world px). */
export const Duduk: React.FC<{ o: Rupa; x: number; seatY: number; floorY: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; lean?: number; nod?: number; id: string }> = ({ o, x, seatY, floorY, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, lean = 0, nod = 0, id }) => {
  const B = BODY[o.kind], H = o.H, foot = 0.14 * H, th = B.thigh * H, sh = B.shin * H;
  const hip = { x: 0, y: -0.12 * H };
  const ft = { x: th * 0.78, y: (floorY - seatY) / s - foot };
  const { joint: knee, end } = limb(hip, ft, th, sh, fwd(hip, 1));
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.025 * H;
  const shY = hip.y - B.torso * H + breath;
  const shoulder = { x: 0.02 * H, y: shY + 0.16 * H };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - seatY) / s });
  // the hands rest on the lap unless they reach for something
  const lap = (k: number): P => ({ x: 0.4 * th + k * 0.15 * H, y: hip.y - 0.25 * H });
  const tN = dekat ? local(dekat) : lap(1), tF = jauh ? local(jauh) : lap(0);
  const sleeve = o.top === "kebaya" ? "long" : o.top === "jersey" ? "short" : "none";
  const rot = (p: P): P => { const a = (-lean * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a); return { x: hip.x + (p.x - hip.x) * c - (p.y - hip.y) * sn, y: hip.y + (p.x - hip.x) * sn + (p.y - hip.y) * c }; };
  const unrot = (p: P): P => { const a = (lean * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a); return { x: hip.x + (p.x - hip.x) * c - (p.y - hip.y) * sn, y: hip.y + (p.x - hip.x) * sn + (p.y - hip.y) * c }; };
  const arm = (t: P, far: boolean) => <Lengan sh={far ? { x: shoulder.x - 0.06 * H, y: shoulder.y + 0.04 * H } : shoulder} t={rot(t)} l1={B.upperArm * H} l2={B.foreArm * H} hand={B.hand * H} toward={back(shoulder, 1)} w={0.13 * H} sleeve={sleeve} cloth={far ? o.topC[1] : o.topC[0]} skin={[SKIN_A, SKIN_B]} inner={-1} far={far} />;
  void unrot;
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  const legPath = `M ${hip.x - 0.3 * H} ${hip.y - 0.2 * H} L ${knee.x + 0.12 * H} ${knee.y - 0.26 * H} Q ${knee.x + 0.32 * H} ${knee.y - 0.2 * H} ${knee.x + 0.24 * H} ${knee.y + 0.1 * H} L ${end.x + 0.22 * H} ${end.y - 0.04 * H} L ${end.x - 0.24 * H} ${end.y - 0.04 * H} L ${knee.x - 0.2 * H} ${knee.y + 0.2 * H} L ${hip.x - 0.3 * H} ${hip.y + 0.24 * H} Z`;
  return (
    <g transform={`translate(${x} ${seatY}) scale(${d * s} ${s})`}>
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}>{arm(tF, true)}</g>
      {o.bottom === "kain" ? <KawungFill id={`${id}-kain`} d={legPath} base={o.bottomC[0]} mark={COFFEE_LIGHT} x0={-H} y0={-H} w={th + 2 * H} h={(floorY - seatY) / s + 2 * H} size={H * 0.38} />
        : <><Selang a={hip} j={knee} b={end} w={0.17 * H} fill={SKIN_A} /><Selang a={hip} j={knee} b={end} t1={0.45} w={0.3 * H} fill={o.bottomC[0]} /></>}
      <path d={`M ${end.x - 0.16 * H} ${end.y + foot} Q ${end.x - 0.18 * H} ${end.y} ${end.x} ${end.y - 0.02 * H} L ${end.x + 0.34 * H} ${end.y + 0.04 * H} Q ${end.x + 0.44 * H} ${end.y + foot * 0.5} ${end.x + 0.4 * H} ${end.y + foot} Z`} fill={o.foot[0]} />
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}>
        <BadanSamping o={o} shY={shY} hipY={hip.y} id={`${id}-badan`} />
        <rect x={-0.12 * H} y={shY - 0.28 * H} width={0.3 * H} height={0.34 * H} rx={0.1 * H} fill={SKIN_B} />
        <g transform={`translate(${0.06 * H} ${shY - 0.42 * H}) rotate(${(f.tilt ?? 0) + nod})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        {arm(tN, false)}
      </g>
    </g>
  );
};

/** A person's key points (px, relative to the feet, or to the seat for `duduk`, y up negative), from the same skeleton the drawings use: for hand targets
 *  that land where they should (the eye, the hanging hand, the lap). Side-view x is for facing +x (multiply by d). */
export const titik = (o: Rupa) => {
  const B = BODY[o.kind], H = o.H, foot = 0.14 * H, arm = (B.upperArm + B.foreArm) * H;
  const hipD = -(B.thigh + B.shin) * H * 0.98 - foot, shD = hipD - B.torso * H, headD = shD - 0.42 * H;
  const hipS = -foot - (B.thigh + B.shin) * H * 0.98, shS = hipS - B.torso * H, headS = shS - 0.42 * H;
  const hipB = -0.32 * H, shB = hipB - B.torso * H, headB = shB - 0.42 * H;
  return {
    H, arm, hand: B.hand * H, hipD,
    depanEye: (side: -1 | 1): P => ({ x: side * 0.21 * H, y: headD + 0.01 * H }),
    bersilaEye: (side: -1 | 1): P => ({ x: side * 0.21 * H, y: headB + 0.01 * H }),
    sampingEye: { x: 0.31 * H, y: headS - 0.06 * H } as P,
    sampingShoulder: { x: 0.02 * H, y: shS + 0.16 * H } as P,
    sampingRest: { x: 0.17 * H, y: shS + 0.16 * H + arm * 0.92 } as P,
    dudukLap: { x: 0.4 * B.thigh * H + 0.15 * H, y: -0.37 * H } as P,
    dudukShoulder: { x: 0.02 * H, y: -0.12 * H - B.torso * H + 0.16 * H } as P,
  };
};
