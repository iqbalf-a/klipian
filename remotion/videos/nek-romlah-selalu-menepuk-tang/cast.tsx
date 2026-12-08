/* The people of "Nek Romlah menepuk tangan", drawn new for this video (B43, B70) in the build of B131 (ian 2026-12-09: "untuk karakter 2d gunakan seperti di
   topik es bikin lemak"; the reference is `Folk` in videos/minum-air-es-habis-makan-bikin/index.tsx): a big round head on a small rounded body, no neck,
   short one-stick arms with round hands, short legs with shoes, dot eyes with a glint, blush. Sizes in u (a person's unit; the head is 2u wide, 1.76u tall).
   The hair, the clothes and the face fit the role (B131 e): the grandmother a grey konde, a kawung kebaya and a batik kain, lines by the eyes; the schoolboy
   spiky hair, a football jersey and shorts; the little brother a bowl cut and a singlet. Flat, two tones per part, no outlines, tokens only, light from the
   top left. Three ways of drawing:
   - `Depan`: straight on, standing or sitting cross-legged on the floor (B127 c: the seat on the floor, the shins crossed in front);
   - `Samping`: side-on, standing or walking, the lower foot always on the floor (B127 c);
   - `Duduk`: side-on in a chair, the hips on the seat, the thighs over it, the shins down (B127 c).
   An arm is one straight stick (B131 c): 0.62u at rest; reaching for something it runs from the shoulder to it, 0.5u to 1.1u long, and only points past that.
   The people act toward each other: heads and eyes turn to the one they talk to, a hand taps or points. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { KawungFill, TAU } from "./bits.tsx";

type P = { x: number; y: number };
export type Rupa = {
  H: number;                                   // head height in px at s = 1 (1.76u)
  wf: number;                                  // the body's width factor (B131 a)
  hair: "konde" | "jabrik" | "batok";
  hairC: [string, string];
  top: "kebaya" | "jersey" | "singlet";
  topC: [string, string];
  bottom: "kain" | "celana";
  bottomC: [string, string];
  foot: [string, string];
  old?: boolean;                               // lines by the eyes and the mouth, a slower breath
  dusty?: number;                              // dust specks on the clothes and hair after the field (0..1)
};
/** Nek Romlah: grey hair parted in the middle and wound into a konde with a wooden pin, a brown kawung-batik kebaya with a brass brooch, a dark batik kain to
 *  the ankles, flat slippers; lines by the eyes and the mouth. */
export const ROMLAH: Rupa = { H: 211, wf: 1.1, hair: "konde", hairC: [G3, G2], top: "kebaya", topC: [COFFEE_LIGHT, COFFEE], bottom: "kain", bottomC: [COFFEE, G1], foot: [G2, G1], old: true };
/** Bima, kelas tiga: short spiky black hair, a green football jersey with a white collar and a white side stripe, navy shorts, blue flip-flops. */
export const BIMA: Rupa = { H: 176, wf: 1, hair: "jabrik", hairC: [BLACK, G1], top: "jersey", topC: [ISO.grass[0], ISO.grass[1]], bottom: "celana", bottomC: [ISO.water[2], G1], foot: [ISO.water[0], ISO.water[1]] };
/** Bima's little brother, about four: a brown bowl cut, a white singlet, soft red shorts, barefoot. */
export const ADIK: Rupa = { H: 141, wf: 0.9, hair: "batok", hairC: [COFFEE, G1], top: "singlet", topC: [WHITE, G4], bottom: "celana", bottomC: [ISO.organ[0], ISO.organ[1]], foot: [SKIN_A, SKIN_B] };

export type Hand = P;
export type Mulut = "senyum" | "datar" | "o" | "bicara" | "cemberut" | "tawa" | "ngorok";
export type Wajah = { mulut?: Mulut; buka?: number; alis?: number; mata?: "buka" | "pejam" | "kaget" | "senang" | "sipit"; lirik?: number; tilt?: number; merah?: number };

const blinkAt = (amb: number, seed: number, rate: number) => (amb * 60 * rate + seed * 0.37) % 1 < 0.03;
/** The person's unit u (B131): the head is 1.76u tall. */
const unit = (o: Rupa) => o.H / 1.76;
/** A rounded rectangle as a path (for the kawung fill, which clips to a path). */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;
const sleeveOf = (o: Rupa) => (o.top === "kebaya" ? "long" : o.top === "jersey" ? "short" : "none");

/** One arm (B131 c): a straight stick from the shoulder `sh` toward `t`, as long as the reach (0.5u to 1.1u), the sleeve over it (a kebaya to the wrist, a
 *  jersey to the elbow, a singlet none) and a round hand. `far` is the arm behind the body, a shade darker; `over` an arm in front of the face, in the
 *  darker skin tone with a light knuckle so the hand reads on the face. */
const Tangan: React.FC<{ sh: P; t: P; u: number; sleeve: "long" | "short" | "none"; cloth: string; far?: boolean; over?: boolean }> = ({ sh, t, u, sleeve, cloth, far, over }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len }, m = { x: sh.x + (dx / d) * 0.42 * u, y: sh.y + (dy / d) * 0.42 * u };
  const skin = far || over ? SKIN_B : SKIN_A;
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={sleeve === "long" ? cloth : skin} strokeWidth={0.28 * u} />
      {sleeve === "short" && <line x1={sh.x} y1={sh.y} x2={m.x} y2={m.y} stroke={cloth} strokeWidth={0.34 * u} />}
      <circle cx={h.x} cy={h.y} r={0.17 * u} fill={skin} />
      {over ? <circle cx={h.x - 0.05 * u} cy={h.y - 0.05 * u} r={0.08 * u} fill={SKIN_A} opacity={0.8} /> : !far && <circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.35} />}
    </g>
  );
};

/** A shoe or a bare foot standing at (x, 0) seen from the front, or side-on pointing +x (`side`). */
const Kaki: React.FC<{ x: number; y: number; u: number; c: string; side?: boolean }> = ({ x, y, u, c, side }) =>
  side ? <rect x={x - 0.14 * u} y={y - 0.22 * u} width={0.5 * u} height={0.22 * u} rx={0.11 * u} fill={c} />
    : <rect x={x - 0.24 * u} y={y - 0.24 * u} width={0.48 * u} height={0.24 * u} rx={0.11 * u} fill={c} />;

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

/** The body seen straight on (B131 a): a rounded block from the shoulder line `top` to the hip, 2·bw wide, with the top's own details (kebaya: kawung batik,
 *  a V of the neckline, a brass brooch, the hem below the hips; jersey: a white collar and a side stripe; singlet: two straps over the skin). */
const BadanDepan: React.FC<{ o: Rupa; u: number; bw: number; top: number; hip: number; id: string }> = ({ o, u, bw, top, hip, id }) => {
  const bottom = hip + (o.top === "kebaya" ? 0.3 : 0.1) * u, d = rr(-bw, top, 2 * bw, bottom - top, 0.34 * u);
  return (
    <g>
      {o.top === "kebaya" ? <KawungFill id={id} d={d} base={o.topC[0]} mark={o.topC[1]} x0={-bw - 20} y0={top - 20} w={2 * bw + 40} h={bottom - top + 40} size={0.5 * u} />
        : <path d={d} fill={o.top === "singlet" ? SKIN_A : o.topC[0]} />}
      {o.top === "singlet" && <path d={`M ${-bw * 0.62} ${top + 0.02 * u} L ${-bw * 0.4} ${top} Q 0 ${top + 0.55 * u} ${bw * 0.4} ${top} L ${bw * 0.62} ${top + 0.02 * u} L ${bw * 0.86} ${top + 0.3 * u} L ${bw} ${bottom - 0.3 * u} Q ${bw} ${bottom} ${bw - 0.3 * u} ${bottom} L ${-bw + 0.3 * u} ${bottom} Q ${-bw} ${bottom} ${-bw} ${bottom - 0.3 * u} L ${-bw * 0.86} ${top + 0.3 * u} Z`} fill={o.topC[0]} />}
      <rect x={0.1 * bw} y={top} width={0.9 * bw} height={bottom - top} rx={0.3 * u} fill={o.top === "singlet" ? G4 : o.topC[1]} opacity={0.3} />
      {o.top === "jersey" && <><path d={`M ${-0.3 * u} ${top} L 0 ${top + 0.32 * u} L ${0.3 * u} ${top} L ${0.18 * u} ${top} L 0 ${top + 0.17 * u} L ${-0.18 * u} ${top} Z`} fill={WHITE} />
        <rect x={-bw + 0.08 * u} y={top + 0.35 * u} width={0.1 * u} height={hip - top - 0.4 * u} rx={0.05 * u} fill={WHITE} opacity={0.9} /></>}
      {o.top === "kebaya" && <><path d={`M ${-0.24 * u} ${top} L 0 ${top + 0.5 * u} L ${0.24 * u} ${top}`} fill="none" stroke={o.topC[1]} strokeWidth={0.07 * u} />
        <circle cx={0} cy={top + 0.56 * u} r={0.09 * u} fill={ISO.brass[1]} /><circle cx={-0.025 * u} cy={top + 0.535 * u} r={0.035 * u} fill={ISO.brass[0]} /></>}
      {(o.dusty ?? 0) > 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-bw * 0.7 + (i * bw * 1.4) / 8} cy={top + 0.25 * u + ((i * 37) % 5) * 0.14 * u} r={0.045 * u} fill={ISO.sand[1]} opacity={o.dusty} />)}
    </g>
  );
};

/** A person straight on, standing (feet at (x, y)) or `bersila` (the seat on the floor at (x, y)). `kiri`/`kanan` are the hand targets of the arm on the
 *  viewer's left and right (world px); without them the arms hang at the sides. `turn` moves the head toward someone (px), `lean` tips the body. */
export const Depan: React.FC<{ o: Rupa; x: number; y: number; s?: number; f?: Wajah; kiri?: Hand; kanan?: Hand; amb: number; seed?: number; bersila?: boolean; lean?: number; turn?: number; id: string }> = ({ o, x, y, s = 1, f = {}, kiri, kanan, amb, seed = 0, bersila, lean = 0, turn = 0, id }) => {
  const u = unit(o), bw = 0.62 * u * o.wf, sw = 0.52 * u * o.wf;
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.02 * u;
  const hip = bersila ? -0.3 * u : -0.62 * u, top = hip - 0.95 * u + breath, hy = top - 0.8 * u;
  const local = (p: Hand) => ({ x: (p.x - x) / s, y: (p.y - y) / s });
  const shL = { x: -sw, y: top + 0.28 * u }, shR = { x: sw, y: top + 0.28 * u };
  const hang = (sh: P, ang: number): P => ({ x: sh.x + 0.62 * u * Math.cos((ang * Math.PI) / 180), y: sh.y + 0.62 * u * Math.sin((ang * Math.PI) / 180) });
  const tL = kiri ? local(kiri) : hang(shL, 112), tR = kanan ? local(kanan) : hang(shR, 68);
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  const arm = (sh: P, t: P, side: -1 | 1, over = false) => <Tangan key={side} sh={sh} t={t} u={u} sleeve={sleeveOf(o)} cloth={side < 0 ? o.topC[0] : o.topC[1]} over={over} />;
  // a hand raised above the shoulders is drawn over the head (it rubs the eye, covers the mouth), the others over the body
  const atFace = (t: P) => t.y < top + 0.28 * u;
  const legs = bersila ? (
    <g>
      {/* the shins crossed in front, the feet at the ends, the shorts over the thighs */}
      {[-1, 1].map((sd) => <rect key={sd} x={-0.62 * u} y={-0.2 * u} width={1.24 * u} height={0.3 * u} rx={0.15 * u} fill={sd < 0 ? SKIN_A : SKIN_B} transform={`rotate(${sd * 8} 0 ${-0.05 * u})`} />)}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 0.7 * u} cy={-0.06 * u} rx={0.2 * u} ry={0.13 * u} fill={sd < 0 ? o.foot[0] : o.foot[1]} />)}
      <path d={rr(-bw * 1.15, hip - 0.12 * u, 2.3 * bw, 0.34 * u, 0.17 * u)} fill={o.bottomC[0]} />
      <path d={rr(0.1 * bw, hip - 0.12 * u, 1.05 * bw, 0.34 * u, 0.17 * u)} fill={G1} opacity={0.18} />
    </g>
  ) : (
    <g>
      {[-1, 1].map((sd) => (
        <g key={sd}>
          {o.bottom === "celana" && <rect x={sd * 0.3 * u - 0.17 * u} y={hip} width={0.34 * u} height={-hip - 0.2 * u} rx={0.12 * u} fill={sd < 0 ? SKIN_A : SKIN_B} />}
          <Kaki x={sd * 0.3 * u} y={0} u={u} c={sd < 0 ? o.foot[0] : o.foot[1]} />
        </g>
      ))}
      {o.bottom === "celana" && <><path d={`M ${-bw * 0.95} ${hip - 0.2 * u} L ${bw * 0.95} ${hip - 0.2 * u} L ${bw * 0.95} ${hip + 0.2 * u} L ${0.04 * u} ${hip + 0.2 * u} L 0 ${hip + 0.06 * u} L ${-0.04 * u} ${hip + 0.2 * u} L ${-bw * 0.95} ${hip + 0.2 * u} Z`} fill={o.bottomC[0]} />
        <path d={`M ${0.1 * bw} ${hip - 0.2 * u} L ${bw * 0.95} ${hip - 0.2 * u} L ${bw * 0.95} ${hip + 0.2 * u} L ${0.04 * u} ${hip + 0.2 * u} Z`} fill={G1} opacity={0.18} /></>}
      {o.bottom === "kain" && <KawungFill id={`${id}-kain`} d={`M ${-bw * 0.95} ${hip - 0.1 * u} L ${bw * 0.95} ${hip - 0.1 * u} L ${bw * 0.85} ${-0.2 * u} L ${-bw * 0.85} ${-0.2 * u} Z`} base={o.bottomC[0]} mark={COFFEE_LIGHT} x0={-bw - 10} y0={hip - 0.2 * u} w={2 * bw + 20} h={-hip + 0.2 * u} size={0.45 * u} />}
    </g>
  );
  const arms: [P, P, -1 | 1][] = [[shL, tL, -1], [shR, tR, 1]];
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={(bersila ? 1.5 : 1.0) * u} ry={0.16 * u} fill={BLACK} opacity={0.14} />
      <g transform={`rotate(${lean} 0 ${hip})`}>
        {legs}
        <BadanDepan o={o} u={u} bw={bw} top={top} hip={hip} id={`${id}-badan`} />
        {arms.filter(([, t]) => !atFace(t)).map(([sh, t, sd]) => arm(sh, t, sd))}
        <g transform={`translate(${turn} ${hy}) rotate(${(f.tilt ?? 0) - lean * 0.4})`}><KepalaDepan o={o} f={f} blink={blink} /></g>
        {arms.filter(([, t]) => atFace(t)).map(([sh, t, sd]) => arm(sh, t, sd, true))}
      </g>
    </g>
  );
};

/** The body seen side-on facing +x (B131 a): the same rounded block, narrower, the shade on the back. */
const BadanSamping: React.FC<{ o: Rupa; u: number; top: number; hip: number; id: string }> = ({ o, u, top, hip, id }) => {
  const bw = 0.46 * u * o.wf, bottom = hip + (o.top === "kebaya" ? 0.3 : 0.1) * u, d = rr(-bw, top, 2 * bw, bottom - top, 0.3 * u);
  return (
    <g>
      {o.top === "kebaya" ? <KawungFill id={id} d={d} base={o.topC[0]} mark={o.topC[1]} x0={-bw - 20} y0={top - 20} w={2 * bw + 40} h={bottom - top + 40} size={0.5 * u} />
        : <path d={d} fill={o.top === "singlet" ? SKIN_A : o.topC[0]} />}
      {o.top === "singlet" && <path d={rr(-bw, top + 0.25 * u, 2 * bw, bottom - top - 0.25 * u, 0.28 * u)} fill={o.topC[0]} />}
      <path d={rr(-bw, top, 0.8 * bw, bottom - top, 0.28 * u)} fill={o.top === "singlet" ? G4 : o.topC[1]} opacity={0.35} />
      {o.top === "jersey" && <><path d={`M ${0.02 * u} ${top} Q ${0.25 * u} ${top + 0.14 * u} ${bw} ${top + 0.06 * u} L ${bw} ${top + 0.16 * u} Q ${0.25 * u} ${top + 0.24 * u} ${0.02 * u} ${top + 0.1 * u} Z`} fill={WHITE} />
        <rect x={-0.05 * u} y={top + 0.32 * u} width={0.1 * u} height={hip - top - 0.36 * u} rx={0.05 * u} fill={WHITE} opacity={0.9} /></>}
      {o.top === "kebaya" && <circle cx={bw * 0.7} cy={top + 0.56 * u} r={0.08 * u} fill={ISO.brass[1]} />}
      {(o.dusty ?? 0) > 0 && Array.from({ length: 7 }, (_, i) => <circle key={i} cx={-bw * 0.7 + (i * bw * 1.4) / 6} cy={top + 0.25 * u + ((i * 29) % 5) * 0.14 * u} r={0.045 * u} fill={ISO.sand[1]} opacity={o.dusty} />)}
    </g>
  );
};

/** A person standing or walking side-on, facing d (1 right, -1 left), feet at (x, y). `walk` is the distance walked (px) for the gait, `moving` 0..1 how much
 *  they walk; `dekat`/`jauh` are the near and far hand targets (world px), otherwise the arms hang and swing; `lean` tips the body forward (degrees). */
export const Samping: React.FC<{ o: Rupa; x: number; y: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; walk?: number; moving?: number; lean?: number; id: string }> = ({ o, x, y, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, walk = 0, moving = 0, lean = 0, id }) => {
  const u = unit(o), ph = (walk / (1.6 * u)) * TAU, legL = 0.42 * u;
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.02 * u;
  const bob = moving * 0.04 * u * Math.abs(Math.sin(ph));
  const hip = -0.62 * u - bob, top = hip - 0.95 * u + breath, hy = top - 0.8 * u;
  const sh = { x: 0.05 * u, y: top + 0.28 * u };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - y) / s });
  const swing = 0.45 * Math.sin(ph) * moving;
  const hang = (sg: number): P => ({ x: sh.x + 0.62 * u * Math.sin(0.25 + sg * swing), y: sh.y + 0.62 * u * Math.cos(0.25 + sg * swing) });
  const tN = dekat ? local(dekat) : hang(1), tF = jauh ? local(jauh) : hang(-1);
  // a leg is one short pill from the hip swung by the gait, its shoe pointing forward; the lifted foot rises a little
  const leg = (a: number, far: boolean) => {
    const lift = Math.max(0, Math.sin(a)) * 0.12 * u * moving, fx = Math.sin(a) * 0.3 * u * moving, fy = -lift;
    const c = far ? 1 : 0;
    return (
      <g key={far ? "f" : "n"} transform={`translate(${far ? -0.08 * u : 0.04 * u} 0)`}>
        {o.bottom === "celana" && <line x1={0} y1={hip + 0.1 * u} x2={fx} y2={fy - 0.2 * u} stroke={far ? SKIN_B : SKIN_A} strokeWidth={0.32 * u} strokeLinecap="round" />}
        <Kaki x={fx} y={fy} u={u} c={o.foot[c]} side />
      </g>
    );
  };
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  const sleeve = sleeveOf(o);
  void legL;
  return (
    <g transform={`translate(${x} ${y}) scale(${d * s} ${s})`}>
      <ellipse cx={0.05 * u} cy={2} rx={0.85 * u} ry={0.15 * u} fill={BLACK} opacity={0.14} />
      <g transform={`rotate(${lean} 0 ${hip})`}><Tangan sh={{ x: sh.x - 0.08 * u, y: sh.y + 0.03 * u }} t={tF} u={u} sleeve={sleeve} cloth={o.topC[1]} far /></g>
      {leg(ph + Math.PI, true)}
      {leg(ph, false)}
      {o.bottom === "kain" && <KawungFill id={`${id}-kain`} d={`M ${-0.46 * u * o.wf} ${hip - 0.1 * u} L ${0.46 * u * o.wf} ${hip - 0.1 * u} L ${0.42 * u + 0.1 * u * Math.abs(swing)} ${-0.2 * u} L ${-0.42 * u - 0.1 * u * Math.abs(swing)} ${-0.2 * u} Z`} base={o.bottomC[0]} mark={COFFEE_LIGHT} x0={-u} y0={hip - 0.2 * u} w={2 * u} h={-hip + 0.2 * u} size={0.45 * u} />}
      <g transform={`rotate(${lean} 0 ${hip})`}>
        {o.bottom === "celana" && <><path d={rr(-0.46 * u * o.wf, hip - 0.2 * u, 0.92 * u * o.wf, 0.42 * u, 0.16 * u)} fill={o.bottomC[0]} /><path d={rr(-0.46 * u * o.wf, hip - 0.2 * u, 0.36 * u, 0.42 * u, 0.14 * u)} fill={G1} opacity={0.18} /></>}
        <BadanSamping o={o} u={u} top={top} hip={hip} id={`${id}-badan`} />
        <g transform={`translate(${0.05 * u} ${hy}) rotate(${f.tilt ?? 0})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        <Tangan sh={sh} t={tN} u={u} sleeve={sleeve} cloth={o.topC[0]} over={tN.y < top + 0.28 * u} />
      </g>
    </g>
  );
};

/** A person sitting side-on facing d: (x, seatY) is the seat, floorY the floor under the feet. The hips on the seat, the thighs forward over it, the shins
 *  down to the shoes on the floor (B127 c); `lean` tips the body (forward positive, back negative), `dekat`/`jauh` the hand targets (world px). */
export const Duduk: React.FC<{ o: Rupa; x: number; seatY: number; floorY: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; lean?: number; nod?: number; id: string }> = ({ o, x, seatY, floorY, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, lean = 0, nod = 0, id }) => {
  const u = unit(o), hip = { x: 0, y: -0.15 * u }, knee = { x: 0.5 * u, y: -0.15 * u }, floor = (floorY - seatY) / s;
  const breath = Math.sin(amb * TAU * (o.old ? 11 : 15) + seed) * 0.02 * u;
  const top = hip.y - 0.95 * u + breath, hy = top - 0.8 * u;
  const sh = { x: 0.05 * u, y: top + 0.28 * u };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - seatY) / s });
  // the hands rest on the lap unless they reach for something; targets are turned into the leaning body's frame
  const lap = (k: number): P => ({ x: 0.35 * u + k * 0.1 * u, y: hip.y - 0.1 * u });
  const rot = (p: P): P => { const a = (-lean * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a); return { x: hip.x + (p.x - hip.x) * c - (p.y - hip.y) * sn, y: hip.y + (p.x - hip.x) * sn + (p.y - hip.y) * c }; };
  const tN = dekat ? rot(local(dekat)) : lap(1), tF = jauh ? rot(local(jauh)) : lap(0);
  const blink = blinkAt(amb, seed, o.old ? 0.21 : 0.27);
  const sleeve = sleeveOf(o);
  const legs = o.bottom === "kain"
    ? <KawungFill id={`${id}-kain`} d={`M ${-0.4 * u} ${hip.y - 0.2 * u} L ${knee.x + 0.12 * u} ${hip.y - 0.2 * u} Q ${knee.x + 0.3 * u} ${hip.y - 0.2 * u} ${knee.x + 0.26 * u} ${hip.y + 0.1 * u} L ${knee.x + 0.2 * u} ${floor - 0.22 * u} L ${knee.x - 0.24 * u} ${floor - 0.22 * u} L ${knee.x - 0.2 * u} ${hip.y + 0.2 * u} L ${-0.4 * u} ${hip.y + 0.2 * u} Z`} base={o.bottomC[0]} mark={COFFEE_LIGHT} x0={-u} y0={-u} w={3 * u} h={floor + 2 * u} size={0.45 * u} />
    : <g strokeLinecap="round"><line x1={knee.x} y1={knee.y} x2={knee.x + 0.04 * u} y2={floor - 0.2 * u} stroke={SKIN_A} strokeWidth={0.32 * u} />
        <line x1={hip.x} y1={hip.y} x2={knee.x} y2={knee.y} stroke={o.bottomC[0]} strokeWidth={0.4 * u} /></g>;
  return (
    <g transform={`translate(${x} ${seatY}) scale(${d * s} ${s})`}>
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}><Tangan sh={{ x: sh.x - 0.08 * u, y: sh.y + 0.03 * u }} t={tF} u={u} sleeve={sleeve} cloth={o.topC[1]} far /></g>
      {legs}
      <Kaki x={knee.x + 0.02 * u} y={floor} u={u} c={o.foot[0]} side />
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}>
        <BadanSamping o={o} u={u} top={top} hip={hip.y} id={`${id}-badan`} />
        <g transform={`translate(${0.05 * u} ${hy}) rotate(${(f.tilt ?? 0) + nod})`}><KepalaSamping o={o} f={f} blink={blink} /></g>
        <Tangan sh={sh} t={tN} u={u} sleeve={sleeve} cloth={o.topC[0]} over={tN.y < top + 0.28 * u} />
      </g>
    </g>
  );
};

/** A person's key points (px, relative to the feet, or to the seat for `duduk`, y up negative), from the same build the drawings use, for hand targets that
 *  land where they should (the eye, the hanging hand, the lap). Side-view x is for facing +x (multiply by d). */
export const titik = (o: Rupa) => {
  const u = unit(o), H = o.H, top = -1.57 * u, sh = top + 0.28 * u, hy = top - 0.8 * u, R = H / 2;
  return {
    H, u, arm: 1.1 * u, hand: 0.34 * u, hipD: -0.62 * u,
    depanEye: (side: -1 | 1): P => ({ x: side * 0.42 * R, y: hy + 0.02 * R }),
    depanRest: (side: -1 | 1): P => ({ x: side * (0.52 * u * o.wf + 0.24 * u), y: sh + 0.57 * u }),
    bersilaEye: (side: -1 | 1): P => ({ x: side * 0.42 * R, y: hy + 0.32 * u + 0.02 * R }),
    sampingEye: { x: 0.05 * u + 0.5 * R, y: hy - 0.12 * R } as P,
    sampingShoulder: { x: 0.05 * u, y: sh } as P,
    sampingRest: { x: 0.05 * u + 0.15 * u, y: sh + 0.6 * u } as P,
    dudukLap: { x: 0.45 * u, y: -0.25 * u } as P,
    dudukShoulder: { x: 0.05 * u, y: -0.15 * u - 0.95 * u + 0.28 * u } as P,
  };
};
