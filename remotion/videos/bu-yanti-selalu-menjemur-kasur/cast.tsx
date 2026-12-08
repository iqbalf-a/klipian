/* The people of "Bu Yanti menjemur kasur", drawn new for this video (B43, B70) in the build of B131 (the es video's cast): a big round head on a small
   rounded body, no neck, short one-stick arms with round hands, short legs with feet, dot eyes with a glint, blush. Sizes in u (a person's unit; the head is
   2u wide, 1.76u tall). The hair, the clothes and the face fit the role (B131 e): the mother doing the Sunday chores a ponytail under a red polka bandana,
   a mustard tee with the sleeves rolled to the elbow, a teal parang wrap skirt, rubber sandals, short lashes; the SMP boy just out of bed messy bedhead
   hair, an orange tee with a round print, grey plaid shorts, barefoot. Flat, two tones per part, no outlines, tokens only, light from the top left.
   Three ways of drawing:
   - `Depan`: straight on, standing;
   - `Samping`: side-on, standing or walking, the lower foot always on the floor (B127 c); `hold` is a thing hugged in front, between the body and the near
     arm (the folded mattress);
   - `Duduk`: side-on sitting, the hips on the seat; with `lean` near -80 the sitter lies back on a pillow, and sits up as it goes to 0 (Raka in bed).
   An arm is one straight stick (B131 c): 0.62u at rest; reaching for something it runs from the shoulder to it, 0.5u to 1.1u long. */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, HOT1, HOT2, ISO, RED, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU } from "./bits.tsx";

type P = { x: number; y: number };
export type Rupa = {
  H: number;                                   // head height in px at s = 1 (1.76u)
  wf: number;                                  // the body's width factor (B131 a)
  hair: "kuncir" | "acak";
  hairC: [string, string];
  top: "kaosGulung" | "kaosSablon";           // a tee with the sleeves rolled to the elbow / a short-sleeved tee with a round print
  topC: [string, string];
  bottom: "rok" | "celana";                    // a parang wrap skirt to mid-calf / plaid shorts
  bottomC: [string, string];
  foot: [string, string];
  lashes?: boolean;
};
/** Bu Yanti: black hair in a ponytail under a red bandana with white dots, a mustard tee with the sleeves rolled up, a teal parang wrap skirt, pink sandals. */
export const YANTI: Rupa = { H: 200, wf: 1.05, hair: "kuncir", hairC: [G1, BLACK], top: "kaosGulung", topC: [ISO.brass[1], ISO.brass[2]], bottom: "rok", bottomC: [ISO.water[2], ISO.water[0]], foot: [ISO.organ[0], ISO.organ[1]], lashes: true };
/** Raka, kelas delapan: messy dark-brown bedhead, an orange tee with a round white print, grey plaid shorts, barefoot. */
export const RAKA: Rupa = { H: 172, wf: 0.95, hair: "acak", hairC: [ISO.sand[2], G1], top: "kaosSablon", topC: [HOT2, RED], bottom: "celana", bottomC: [G3, G2], foot: [SKIN_A, SKIN_B] };

export type Hand = P;
export type Mulut = "senyum" | "datar" | "o" | "bicara" | "cemberut" | "tawa" | "bersin";
export type Wajah = { mulut?: Mulut; buka?: number; alis?: number; mata?: "buka" | "pejam" | "kaget" | "senang" | "sipit"; lirik?: number; tilt?: number; kerut?: number };

const blinkAt = (amb: number, seed: number) => (amb * 60 * 0.26 + seed * 0.37) % 1 < 0.03;
/** The person's unit u (B131): the head is 1.76u tall. */
const unit = (o: Rupa) => o.H / 1.76;
/** A rounded rectangle as a path (the motif fills clip to a path). */
const rr = (x: number, y: number, w: number, h: number, r: number) =>
  `M ${x + r} ${y} L ${x + w - r} ${y} Q ${x + w} ${y} ${x + w} ${y + r} L ${x + w} ${y + h - r} Q ${x + w} ${y + h} ${x + w - r} ${y + h} L ${x + r} ${y + h} Q ${x} ${y + h} ${x} ${y + h - r} L ${x} ${y + r} Q ${x} ${y} ${x + r} ${y} Z`;

/** A cloth part with its motif, clipped to the part: `parang` diagonal bands of small S-hooks, `kotak` a plaid of light and dark bars. */
const Motif: React.FC<{ id: string; d: string; kind: "parang" | "kotak"; base: string; mark: string; box: [number, number, number, number]; size: number }> = ({ id, d, kind, base, mark, box, size }) => {
  const [x0, y0, w, h] = box;
  return (
    <g>
      <path d={d} fill={base} />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>
        {kind === "parang" ? Array.from({ length: Math.ceil((w + h) / size) + 2 }, (_, i) => {
          const sx = x0 - h + i * size;
          return (
            <g key={i}>
              <line x1={sx} y1={y0 + h} x2={sx + h} y2={y0} stroke={mark} strokeWidth={size * 0.16} opacity={0.85} />
              {Array.from({ length: Math.ceil(h / (size * 0.7)) + 1 }, (_, j) => {
                const py = y0 + h - j * size * 0.7, px = sx + (y0 + h - py);
                return <path key={j} d={`M ${px + size * 0.12} ${py - size * 0.05} q ${size * 0.2} ${-size * 0.12} ${size * 0.1} ${-size * 0.3}`} fill="none" stroke={mark} strokeWidth={size * 0.09} strokeLinecap="round" opacity={0.7} />;
              })}
            </g>
          );
        }) : (
          <g>
            {Array.from({ length: Math.ceil(w / size) + 1 }, (_, i) => <rect key={`v${i}`} x={x0 + i * size} y={y0} width={size * 0.32} height={h} fill={mark} opacity={0.35} />)}
            {Array.from({ length: Math.ceil(h / size) + 1 }, (_, j) => <rect key={`h${j}`} x={x0} y={y0 + j * size} width={w} height={size * 0.32} fill={mark} opacity={0.35} />)}
            {Array.from({ length: Math.ceil(w / size) + 1 }, (_, i) => <rect key={`t${i}`} x={x0 + i * size + size * 0.62} y={y0} width={size * 0.06} height={h} fill={WHITE} opacity={0.4} />)}
          </g>
        )}
      </g>
    </g>
  );
};

/** One arm (B131 c): a straight stick from the shoulder `sh` toward `t`, as long as the reach (0.5u to 1.1u), the sleeve over its top part (rolled to the
 *  elbow with a cuff band, or a short sleeve) and a round hand. `far` is the arm behind the body, a shade darker; `over` an arm in front of the face, in the
 *  darker skin tone with a light knuckle so the hand reads on the face. */
const Tangan: React.FC<{ sh: P; t: P; u: number; o: Rupa; cloth: string; far?: boolean; over?: boolean }> = ({ sh, t, u, o, cloth, far, over }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  const sl = o.top === "kaosGulung" ? 0.4 : 0.3, m = { x: sh.x + (dx / d) * sl * u, y: sh.y + (dy / d) * sl * u };
  const skin = far || over ? SKIN_B : SKIN_A;
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={skin} strokeWidth={0.28 * u} />
      <line x1={sh.x} y1={sh.y} x2={m.x} y2={m.y} stroke={cloth} strokeWidth={0.36 * u} />
      {o.top === "kaosGulung" && <circle cx={m.x} cy={m.y} r={0.2 * u} fill={o.topC[1]} />}
      <circle cx={h.x} cy={h.y} r={0.17 * u} fill={skin} />
      {over ? <circle cx={h.x - 0.05 * u} cy={h.y - 0.05 * u} r={0.08 * u} fill={SKIN_A} opacity={0.8} /> : !far && <circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.35} />}
    </g>
  );
};

/** A sandal or a bare foot at (x, 0) seen from the front, or side-on pointing +x (`side`). A sandal has its strap. */
const Kaki: React.FC<{ x: number; y: number; u: number; c: string; strap?: string; side?: boolean }> = ({ x, y, u, c, strap, side }) =>
  side ? <g><rect x={x - 0.14 * u} y={y - 0.2 * u} width={0.5 * u} height={0.2 * u} rx={0.1 * u} fill={c} />{strap && <rect x={x + 0.08 * u} y={y - 0.22 * u} width={0.12 * u} height={0.08 * u} rx={0.04 * u} fill={strap} />}</g>
    : <g><rect x={x - 0.24 * u} y={y - 0.22 * u} width={0.48 * u} height={0.22 * u} rx={0.1 * u} fill={c} />{strap && <path d={`M ${x - 0.16 * u} ${y - 0.2 * u} L ${x} ${y - 0.08 * u} L ${x + 0.16 * u} ${y - 0.2 * u}`} fill="none" stroke={strap} strokeWidth={0.07 * u} strokeLinecap="round" />}</g>;

/** The eyes of one side, centre at (0, 0), r the eye's half height; `out` the side of the outer corner (for the lashes). */
const Mata: React.FC<{ f: Wajah; r: number; blink: boolean; lx: number; lashes?: boolean; out: number }> = ({ f, r, blink, lx, lashes, out }) => {
  const m = blink ? "pejam" : f.mata ?? "buka";
  return (
    <g>
      {m === "buka" && <><ellipse cx={lx} rx={r * 0.78} ry={r} fill={BLACK} /><circle cx={lx - r * 0.28} cy={-r * 0.35} r={r * 0.28} fill={WHITE} /></>}
      {m === "kaget" && <><ellipse cx={lx} rx={r * 0.95} ry={r * 1.2} fill={BLACK} /><circle cx={lx - r * 0.3} cy={-r * 0.4} r={r * 0.32} fill={WHITE} /></>}
      {m === "senang" && <path d={`M ${-r} ${r * 0.3} Q 0 ${-r * 1.1} ${r} ${r * 0.3}`} fill="none" stroke={BLACK} strokeWidth={r * 0.5} strokeLinecap="round" />}
      {m === "pejam" && <path d={`M ${-r} 0 Q 0 ${r * 0.7} ${r} 0`} fill="none" stroke={BLACK} strokeWidth={r * 0.45} strokeLinecap="round" />}
      {m === "sipit" && <path d={`M ${-r} 0 L ${r} 0`} fill="none" stroke={BLACK} strokeWidth={r * 0.55} strokeLinecap="round" />}
      {lashes && <g stroke={BLACK} strokeWidth={r * 0.22} strokeLinecap="round">{[0, 1].map((i) => <line key={i} x1={out * r * (0.55 + i * 0.25)} y1={-r * (0.75 - i * 0.25)} x2={out * r * (0.95 + i * 0.3)} y2={-r * (1.15 - i * 0.2)} />)}</g>}
    </g>
  );
};

/** A mouth centred at (0, 0), w its width. `bersin` is the sneeze: wide open, the teeth showing. */
const Mulutnya: React.FC<{ f: Wajah; w: number }> = ({ f, w }) => {
  const m = f.mulut ?? "senyum", buka = f.buka ?? 0;
  if (m === "senyum") return <path d={`M ${-w / 2} 0 Q 0 ${w * 0.42} ${w / 2} 0`} fill="none" stroke={BLACK} strokeWidth={w * 0.17} strokeLinecap="round" />;
  if (m === "datar") return <rect x={-w * 0.36} y={-w * 0.08} width={w * 0.72} height={w * 0.16} rx={w * 0.08} fill={BLACK} />;
  if (m === "cemberut") return <g><path d={`M ${-w / 2} ${w * 0.18} Q 0 ${-w * 0.25} ${w / 2} ${w * 0.18}`} fill="none" stroke={BLACK} strokeWidth={w * 0.17} strokeLinecap="round" /><ellipse cy={w * 0.22} rx={w * 0.26} ry={w * 0.12} fill={BLUSH} opacity={0.8} /></g>;
  if (m === "tawa" || m === "bersin") return <g><path d={`M ${-w / 2} ${-w * 0.08} Q 0 ${w * 0.8} ${w / 2} ${-w * 0.08} Z`} fill={G1} /><path d={`M ${-w * 0.42} ${-w * 0.06} L ${w * 0.42} ${-w * 0.06} L ${w * 0.34} ${w * 0.08} L ${-w * 0.34} ${w * 0.08} Z`} fill={WHITE} /></g>;
  return <ellipse rx={w * (m === "o" ? 0.2 : 0.28)} ry={w * 0.1 + w * 0.26 * Math.max(0.25, buka)} fill={G1} />;
};

/** The red bandana over the hair: a band across the crown with white dots (front view). */
const Bandana: React.FC<{ R: number; rx: number }> = ({ R, rx }) => (
  <g>
    <path d={`M ${-rx * 1.0} ${-R * 0.42} Q 0 ${-R * 1.0} ${rx * 1.0} ${-R * 0.42} L ${rx * 0.92} ${-R * 0.62} Q 0 ${-R * 1.18} ${-rx * 0.92} ${-R * 0.62} Z`} fill={RED} />
    {[-0.6, -0.2, 0.2, 0.6].map((q, i) => <circle key={i} cx={q * rx} cy={-R * (0.86 - Math.abs(q) * 0.38)} r={R * 0.045} fill={WHITE} />)}
  </g>
);

/** A head seen straight on, its centre at (0, 0), H its height: face, ears, eyes, brows, mouth, blush, the hair (a ponytail under a bandana, a bedhead). */
export const KepalaDepan: React.FC<{ o: Rupa; f: Wajah; blink: boolean; amb?: number }> = ({ o, f, blink, amb = 0 }) => {
  const R = o.H / 2, rx = R * 1.1, alis = f.alis ?? 0, lx = (f.lirik ?? 0) * R * 0.12, er = R * 0.15;
  const sway = 6 * Math.sin(amb * TAU * 17);
  return (
    <g>
      {o.hair === "kuncir" && <g transform={`rotate(${sway} ${rx * 0.7} ${-R * 0.6})`}><ellipse cx={rx * 0.98} cy={-R * 0.25} rx={R * 0.22} ry={R * 0.5} fill={o.hairC[1]} /><ellipse cx={rx * 0.92} cy={-R * 0.34} rx={R * 0.1} ry={R * 0.3} fill={o.hairC[0]} /></g>}
      <ellipse cx={-rx * 0.98} cy={R * 0.08} rx={R * 0.18} ry={R * 0.24} fill={SKIN_B} /><ellipse cx={rx * 0.98} cy={R * 0.08} rx={R * 0.18} ry={R * 0.24} fill={SKIN_B} />
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.05} rx={rx * 0.9} ry={R * 0.92} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.42} ${R * 0.02})`}>
          <Mata f={f} r={er} blink={blink} lx={lx} lashes={o.lashes} out={sd} />
          <rect x={-R * 0.2} y={-R * 0.42 - alis * R * 0.08} width={R * 0.4} height={R * 0.1} rx={R * 0.05} fill={o.hairC[0]} transform={`rotate(${sd * alis * -10} 0 ${-R * 0.37 - alis * R * 0.08})`} />
          <ellipse cx={sd * R * 0.12} cy={R * 0.36} rx={R * 0.15} ry={R * 0.08} fill={BLUSH} opacity={0.5} />
        </g>
      ))}
      {/* the nose: a small bump, scrunched up before a sneeze */}
      <path d={`M ${-R * 0.06} ${R * 0.24 - (f.kerut ?? 0) * R * 0.06} Q 0 ${R * 0.36} ${R * 0.08} ${R * 0.26 - (f.kerut ?? 0) * R * 0.06}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.07} strokeLinecap="round" />
      {(f.kerut ?? 0) > 0.3 && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * R * 0.1} ${R * 0.12} l ${sd * R * 0.08} ${-R * 0.05}`} stroke={SKIN_B} strokeWidth={R * 0.04} strokeLinecap="round" />)}
      <g transform={`translate(0 ${R * 0.6})`}><Mulutnya f={f} w={R * 0.5} /></g>
      {o.hair === "kuncir" && <><path d={`M ${-rx * 1.03} ${R * 0.1} Q ${-rx * 1.08} ${-R * 1.08} 0 ${-R * 1.06} Q ${rx * 1.08} ${-R * 1.08} ${rx * 1.03} ${R * 0.1} Q ${rx * 0.95} ${-R * 0.5} ${rx * 0.3} ${-R * 0.62} Q ${-rx * 0.2} ${-R * 0.7} ${-rx * 0.5} ${-R * 0.4} Q ${-rx * 0.85} ${-R * 0.3} ${-rx * 1.03} ${R * 0.1} Z`} fill={o.hairC[0]} />
        <path d={`M ${-rx * 0.55} ${-R * 0.42} Q ${-rx * 0.1} ${-R * 0.75} ${rx * 0.45} ${-R * 0.6}`} fill="none" stroke={o.hairC[1]} strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.7} />
        <Bandana R={R} rx={rx} /></>}
      {o.hair === "acak" && <path d={`M ${-rx * 1.04} ${-R * 0.05} L ${-rx * 1.2} ${-R * 0.5} L ${-rx * 0.92} ${-R * 0.6} L ${-rx * 1.0} ${-R * 1.0} L ${-rx * 0.58} ${-R * 0.9} L ${-rx * 0.5} ${-R * 1.25} L ${-rx * 0.18} ${-R * 1.02} L ${rx * 0.05} ${-R * 1.32} L ${rx * 0.26} ${-R * 1.0} L ${rx * 0.72} ${-R * 1.18} L ${rx * 0.7} ${-R * 0.86} L ${rx * 1.18} ${-R * 0.78} L ${rx * 0.98} ${-R * 0.5} L ${rx * 1.06} ${-R * 0.05} Q ${rx * 0.92} ${-R * 0.5} ${rx * 0.5} ${-R * 0.52} L ${rx * 0.38} ${-R * 0.34} L ${rx * 0.12} ${-R * 0.56} L ${-rx * 0.2} ${-R * 0.4} L ${-rx * 0.42} ${-R * 0.6} Q ${-rx * 0.9} ${-R * 0.5} ${-rx * 1.04} ${-R * 0.05} Z`} fill={o.hairC[0]} />}
      {o.hair === "acak" && <path d={`M ${-rx * 0.5} ${-R * 0.95} Q ${-rx * 0.2} ${-R * 0.8} ${rx * 0.1} ${-R * 1.1}`} fill="none" stroke={o.hairC[1]} strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.5} />}
    </g>
  );
};

/** A head seen side-on facing +x, its centre at (0, 0): the face, the ear, one eye, the brow, the nose bump, the mouth, the hair. */
export const KepalaSamping: React.FC<{ o: Rupa; f: Wajah; blink: boolean; amb?: number }> = ({ o, f, blink, amb = 0 }) => {
  const R = o.H / 2, alis = f.alis ?? 0;
  const sway = 8 * Math.sin(amb * TAU * 17);
  return (
    <g>
      {o.hair === "kuncir" && <g transform={`rotate(${sway} ${-R * 0.75} ${-R * 0.55})`}><path d={`M ${-R * 0.75} ${-R * 0.7} Q ${-R * 1.55} ${-R * 0.5} ${-R * 1.3} ${R * 0.45} Q ${-R * 1.1} ${-R * 0.1} ${-R * 0.7} ${-R * 0.35} Z`} fill={o.hairC[0]} />
        <path d={`M ${-R * 0.9} ${-R * 0.55} Q ${-R * 1.3} ${-R * 0.3} ${-R * 1.25} ${R * 0.2}`} fill="none" stroke={o.hairC[1]} strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.6} /></g>}
      <ellipse rx={R * 1.06} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.06} rx={R} ry={R * 0.92} fill={SKIN_A} />
      <path d={`M ${R * 0.88} ${-R * 0.12 - (f.kerut ?? 0) * R * 0.05} Q ${R * 1.2} ${R * 0.04} ${R * 0.92} ${R * 0.24} Z`} fill={SKIN_B} />
      <ellipse cx={-R * 0.18} cy={R * 0.08} rx={R * 0.2} ry={R * 0.26} fill={SKIN_B} />
      <g transform={`translate(${R * 0.5} ${-R * 0.12})`}><Mata f={f} r={R * 0.16} blink={blink} lx={(f.lirik ?? 0) * R * 0.05} lashes={o.lashes} out={-1} /></g>
      <rect x={R * 0.28} y={-R * 0.62 - alis * R * 0.1} width={R * 0.46} height={R * 0.12} rx={R * 0.06} fill={o.hairC[0]} transform={`rotate(${-alis * 10} ${R * 0.5} ${-R * 0.56})`} />
      <ellipse cx={R * 0.56} cy={R * 0.3} rx={R * 0.14} ry={R * 0.08} fill={BLUSH} opacity={0.55} />
      <g transform={`translate(${R * 0.66} ${R * 0.5})`}><Mulutnya f={f} w={R * 0.36} /></g>
      {o.hair === "kuncir" && <><path d={`M ${-R * 0.98} ${R * 0.2} Q ${-R * 1.04} ${-R * 1.02} ${R * 0.1} ${-R * 1.04} Q ${R * 0.8} ${-R * 1.0} ${R * 0.94} ${-R * 0.42} Q ${R * 0.5} ${-R * 0.72} ${-R * 0.2} ${-R * 0.55} Q ${-R * 0.5} ${-R * 0.2} ${-R * 0.55} ${R * 0.25} Z`} fill={o.hairC[0]} />
        <path d={`M ${-R * 0.9} ${-R * 0.35} Q ${-R * 0.2} ${-R * 1.2} ${R * 0.75} ${-R * 0.62} L ${R * 0.66} ${-R * 0.46} Q ${-R * 0.15} ${-R * 0.95} ${-R * 0.8} ${-R * 0.2} Z`} fill={RED} />
        {[-0.55, -0.1, 0.35].map((q, i) => <circle key={i} cx={q * R} cy={-R * (0.58 + (i === 1 ? 0.28 : 0.12))} r={R * 0.045} fill={WHITE} />)}
        <path d={`M ${-R * 0.9} ${-R * 0.3} l ${-R * 0.28} ${R * 0.1} l ${R * 0.04} ${R * 0.16} Z`} fill={RED} /></>}
      {o.hair === "acak" && <path d={`M ${-R * 1.02} ${R * 0.25} L ${-R * 1.2} ${-R * 0.2} L ${-R * 0.96} ${-R * 0.42} L ${-R * 1.1} ${-R * 0.9} L ${-R * 0.62} ${-R * 0.88} L ${-R * 0.5} ${-R * 1.3} L ${-R * 0.12} ${-R * 1.02} L ${R * 0.22} ${-R * 1.28} L ${R * 0.38} ${-R * 0.96} L ${R * 0.95} ${-R * 1.02} L ${R * 0.82} ${-R * 0.6} Q ${R * 0.3} ${-R * 0.72} ${-R * 0.1} ${-R * 0.5} Q ${-R * 0.46} ${-R * 0.1} ${-R * 0.5} ${R * 0.3} Z`} fill={o.hairC[0]} />}
    </g>
  );
};

/** The print on Raka's tee: a white ring round a yellow disc with two short bars (no letters, no logo). */
const Sablon: React.FC<{ x: number; y: number; r: number }> = ({ x, y, r }) => (
  <g transform={`translate(${x} ${y})`}>
    <circle r={r} fill={WHITE} />
    <circle r={r * 0.62} fill={HOT1} />
    <rect x={-r * 0.9} y={r * 1.2} width={r * 1.8} height={r * 0.22} rx={r * 0.11} fill={WHITE} />
    <rect x={-r * 0.6} y={r * 1.55} width={r * 1.2} height={r * 0.22} rx={r * 0.11} fill={WHITE} />
  </g>
);

/** The body seen straight on (B131 a): a rounded block from the shoulder line `top` to the hip, 2·bw wide, the shade on the right, the top's details. */
const BadanDepan: React.FC<{ o: Rupa; u: number; bw: number; top: number; hip: number }> = ({ o, u, bw, top, hip }) => {
  const bottom = hip + 0.12 * u, d = rr(-bw, top, 2 * bw, bottom - top, 0.34 * u);
  return (
    <g>
      <path d={d} fill={o.topC[0]} />
      <rect x={0.1 * bw} y={top} width={0.9 * bw} height={bottom - top} rx={0.3 * u} fill={o.topC[1]} opacity={0.3} />
      <path d={`M ${-0.26 * u} ${top} Q 0 ${top + 0.26 * u} ${0.26 * u} ${top}`} fill={SKIN_B} />
      {o.top === "kaosSablon" && <Sablon x={-0.08 * u} y={top + 0.45 * u} r={0.2 * u} />}
    </g>
  );
};

/** A person straight on, standing, feet at (x, y). `kiri`/`kanan` are the hand targets of the arm on the viewer's left and right (world px); without them
 *  the arms hang at the sides. `turn` moves the head toward someone (px), `lean` tips the body. */
export const Depan: React.FC<{ o: Rupa; x: number; y: number; s?: number; f?: Wajah; kiri?: Hand; kanan?: Hand; amb: number; seed?: number; lean?: number; turn?: number; id: string }> = ({ o, x, y, s = 1, f = {}, kiri, kanan, amb, seed = 0, lean = 0, turn = 0, id }) => {
  const u = unit(o), bw = 0.62 * u * o.wf, sw = 0.52 * u * o.wf;
  const breath = Math.sin(amb * TAU * 15 + seed) * 0.02 * u;
  const hip = -0.62 * u, top = hip - 0.95 * u + breath, hy = top - 0.8 * u;
  const local = (p: Hand) => ({ x: (p.x - x) / s, y: (p.y - y) / s });
  const shL = { x: -sw, y: top + 0.28 * u }, shR = { x: sw, y: top + 0.28 * u };
  const hang = (sh: P, ang: number): P => ({ x: sh.x + 0.62 * u * Math.cos((ang * Math.PI) / 180), y: sh.y + 0.62 * u * Math.sin((ang * Math.PI) / 180) });
  const tL = kiri ? local(kiri) : hang(shL, 112), tR = kanan ? local(kanan) : hang(shR, 68);
  const blink = blinkAt(amb, seed);
  const atFace = (t: P) => t.y < top + 0.28 * u;
  const arm = (sh: P, t: P, side: -1 | 1, over = false) => <Tangan key={side} sh={sh} t={t} u={u} o={o} cloth={side < 0 ? o.topC[0] : o.topC[1]} over={over} />;
  const arms: [P, P, -1 | 1][] = [[shL, tL, -1], [shR, tR, 1]];
  const skirt = `M ${-bw * 0.95} ${hip - 0.1 * u} L ${bw * 0.95} ${hip - 0.1 * u} L ${bw * 1.0} ${-0.42 * u} L ${-bw * 1.0} ${-0.42 * u} Z`;
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={1.0 * u} ry={0.16 * u} fill={BLACK} opacity={0.14} />
      <g transform={`rotate(${lean} 0 ${hip})`}>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <rect x={sd * 0.3 * u - 0.17 * u} y={hip} width={0.34 * u} height={-hip - 0.18 * u} rx={0.12 * u} fill={sd < 0 ? SKIN_A : SKIN_B} />
            <Kaki x={sd * 0.3 * u} y={0} u={u} c={sd < 0 ? o.foot[0] : o.foot[1]} strap={o.bottom === "rok" ? o.foot[1] : undefined} />
          </g>
        ))}
        {o.bottom === "rok" ? <Motif id={`${id}-rok`} d={skirt} kind="parang" base={o.bottomC[0]} mark={o.bottomC[1]} box={[-bw - 10, hip - 0.2 * u, 2 * bw + 20, -hip]} size={0.4 * u} />
          : <Motif id={`${id}-cln`} d={`M ${-bw * 0.95} ${hip - 0.2 * u} L ${bw * 0.95} ${hip - 0.2 * u} L ${bw * 0.95} ${hip + 0.22 * u} L ${0.04 * u} ${hip + 0.22 * u} L 0 ${hip + 0.08 * u} L ${-0.04 * u} ${hip + 0.22 * u} L ${-bw * 0.95} ${hip + 0.22 * u} Z`} kind="kotak" base={o.bottomC[0]} mark={o.bottomC[1]} box={[-bw, hip - 0.25 * u, 2 * bw, 0.5 * u]} size={0.22 * u} />}
        <BadanDepan o={o} u={u} bw={bw} top={top} hip={hip} />
        {arms.filter(([, t]) => !atFace(t)).map(([sh, t, sd]) => arm(sh, t, sd))}
        <g transform={`translate(${turn} ${hy}) rotate(${(f.tilt ?? 0) - lean * 0.4})`}><KepalaDepan o={o} f={f} blink={blink} amb={amb} /></g>
        {arms.filter(([, t]) => atFace(t)).map(([sh, t, sd]) => arm(sh, t, sd, true))}
      </g>
    </g>
  );
};

/** The body seen side-on facing +x (B131 a): the same rounded block, narrower, the shade on the back. */
const BadanSamping: React.FC<{ o: Rupa; u: number; top: number; hip: number }> = ({ o, u, top, hip }) => {
  const bw = 0.46 * u * o.wf, bottom = hip + 0.12 * u, d = rr(-bw, top, 2 * bw, bottom - top, 0.3 * u);
  return (
    <g>
      <path d={d} fill={o.topC[0]} />
      <path d={rr(-bw, top, 0.8 * bw, bottom - top, 0.28 * u)} fill={o.topC[1]} opacity={0.35} />
      {o.top === "kaosSablon" && <Sablon x={bw * 0.45} y={top + 0.45 * u} r={0.15 * u} />}
    </g>
  );
};

/** A person standing or walking side-on, facing d (1 right, -1 left), feet at (x, y). `walk` is the distance walked (px) for the gait, `moving` 0..1 how much
 *  they walk; `dekat`/`jauh` are the near and far hand targets (world px), otherwise the arms hang and swing; `lean` tips the body forward (degrees);
 *  `hold` is drawn in the person's own frame (facing +x, feet at 0) between the body and the near arm. */
export const Samping: React.FC<{ o: Rupa; x: number; y: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; walk?: number; moving?: number; lean?: number; hold?: React.ReactNode; id: string }> = ({ o, x, y, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, walk = 0, moving = 0, lean = 0, hold, id }) => {
  const u = unit(o), ph = (walk / (1.6 * u)) * TAU;
  const breath = Math.sin(amb * TAU * 15 + seed) * 0.02 * u;
  const bob = moving * 0.04 * u * Math.abs(Math.sin(ph));
  const hip = -0.62 * u - bob, top = hip - 0.95 * u + breath, hy = top - 0.8 * u;
  const sh = { x: 0.05 * u, y: top + 0.28 * u };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - y) / s });
  const swing = 0.45 * Math.sin(ph) * moving;
  const hang = (sg: number): P => ({ x: sh.x + 0.62 * u * Math.sin(0.25 + sg * swing), y: sh.y + 0.62 * u * Math.cos(0.25 + sg * swing) });
  const tN = dekat ? local(dekat) : hang(1), tF = jauh ? local(jauh) : hang(-1);
  const leg = (a: number, far: boolean) => {
    const lift = Math.max(0, Math.sin(a)) * 0.12 * u * moving, fx = Math.sin(a) * 0.3 * u * moving, fy = -lift;
    return (
      <g key={far ? "f" : "n"} transform={`translate(${far ? -0.08 * u : 0.04 * u} 0)`}>
        <line x1={0} y1={hip + 0.1 * u} x2={fx} y2={fy - 0.2 * u} stroke={far ? SKIN_B : SKIN_A} strokeWidth={0.32 * u} strokeLinecap="round" />
        <Kaki x={fx} y={fy} u={u} c={o.foot[far ? 1 : 0]} strap={o.bottom === "rok" ? o.foot[1] : undefined} side />
      </g>
    );
  };
  const blink = blinkAt(amb, seed);
  const bwS = 0.46 * u * o.wf;
  return (
    <g transform={`translate(${x} ${y}) scale(${d * s} ${s})`}>
      <ellipse cx={0.05 * u} cy={2} rx={0.85 * u} ry={0.15 * u} fill={BLACK} opacity={0.14} />
      <g transform={`rotate(${lean} 0 ${hip})`}><Tangan sh={{ x: sh.x - 0.08 * u, y: sh.y + 0.03 * u }} t={tF} u={u} o={o} cloth={o.topC[1]} far /></g>
      {leg(ph + Math.PI, true)}
      {leg(ph, false)}
      {o.bottom === "rok" && <Motif id={`${id}-rok`} d={`M ${-bwS} ${hip - 0.1 * u} L ${bwS} ${hip - 0.1 * u} L ${bwS + 0.1 * u * Math.abs(swing)} ${-0.42 * u} L ${-bwS - 0.06 * u} ${-0.42 * u} Z`} kind="parang" base={o.bottomC[0]} mark={o.bottomC[1]} box={[-u, hip - 0.2 * u, 2 * u, -hip]} size={0.4 * u} />}
      <g transform={`rotate(${lean} 0 ${hip})`}>
        {o.bottom === "celana" && <Motif id={`${id}-cln`} d={rr(-bwS, hip - 0.2 * u, 2 * bwS, 0.44 * u, 0.16 * u)} kind="kotak" base={o.bottomC[0]} mark={o.bottomC[1]} box={[-bwS, hip - 0.25 * u, 2 * bwS, 0.5 * u]} size={0.22 * u} />}
        <BadanSamping o={o} u={u} top={top} hip={hip} />
        <g transform={`translate(${0.05 * u} ${hy}) rotate(${f.tilt ?? 0})`}><KepalaSamping o={o} f={f} blink={blink} amb={amb} /></g>
        {hold}
        <Tangan sh={sh} t={tN} u={u} o={o} cloth={o.topC[0]} over={tN.y < top + 0.28 * u} />
      </g>
    </g>
  );
};

/** A person sitting side-on facing d: (x, seatY) is the seat; the legs run forward over it (in bed, under the blanket). `lean` tips the body about the hips
 *  (forward positive, back negative: near -80 the sitter lies back on the pillow), `dekat`/`jauh` the hand targets (world px), `nod` tips the head. */
export const Duduk: React.FC<{ o: Rupa; x: number; seatY: number; d: 1 | -1; s?: number; f?: Wajah; dekat?: Hand; jauh?: Hand; amb: number; seed?: number; lean?: number; nod?: number; id: string }> = ({ o, x, seatY, d, s = 1, f = {}, dekat, jauh, amb, seed = 0, lean = 0, nod = 0, id }) => {
  const u = unit(o), hip = { x: 0, y: -0.15 * u };
  const breath = Math.sin(amb * TAU * 15 + seed) * 0.02 * u;
  const top = hip.y - 0.95 * u + breath, hy = top - 0.8 * u;
  const sh = { x: 0.05 * u, y: top + 0.28 * u };
  const local = (p: Hand) => ({ x: (p.x - x) / (d * s), y: (p.y - seatY) / s });
  const lap = (k: number): P => ({ x: 0.35 * u + k * 0.1 * u, y: hip.y - 0.1 * u });
  const rot = (p: P): P => { const a = (-lean * Math.PI) / 180, c = Math.cos(a), sn = Math.sin(a); return { x: hip.x + (p.x - hip.x) * c - (p.y - hip.y) * sn, y: hip.y + (p.x - hip.x) * sn + (p.y - hip.y) * c }; };
  const tN = dekat ? rot(local(dekat)) : lap(1), tF = jauh ? rot(local(jauh)) : lap(0);
  const blink = blinkAt(amb, seed);
  return (
    <g transform={`translate(${x} ${seatY}) scale(${d * s} ${s})`}>
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}><Tangan sh={{ x: sh.x - 0.08 * u, y: sh.y + 0.03 * u }} t={tF} u={u} o={o} cloth={o.topC[1]} far /></g>
      {/* the legs straight forward along the seat: the shorts over the thighs, the shins, the feet up */}
      <g strokeLinecap="round">
        <line x1={0.5 * u} y1={hip.y} x2={1.25 * u} y2={hip.y + 0.02 * u} stroke={SKIN_A} strokeWidth={0.3 * u} />
        <Motif id={`${id}-cln`} d={rr(-0.3 * u, hip.y - 0.22 * u, 0.95 * u, 0.42 * u, 0.18 * u)} kind="kotak" base={o.bottomC[0]} mark={o.bottomC[1]} box={[-0.4 * u, hip.y - 0.3 * u, 1.2 * u, 0.6 * u]} size={0.22 * u} />
        <rect x={1.28 * u} y={hip.y - 0.3 * u} width={0.2 * u} height={0.4 * u} rx={0.1 * u} fill={o.foot[0]} />
      </g>
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}>
        <BadanSamping o={o} u={u} top={top} hip={hip.y} />
        <g transform={`translate(${0.05 * u} ${hy}) rotate(${(f.tilt ?? 0) + nod})`}><KepalaSamping o={o} f={f} blink={blink} amb={amb} /></g>
        <Tangan sh={sh} t={tN} u={u} o={o} cloth={o.topC[0]} over={tN.y < top + 0.28 * u} />
      </g>
    </g>
  );
};

/** A person's key points (px, relative to the feet, or to the seat for `duduk`, y up negative), from the same build the drawings use, for hand targets that
 *  land where they should. Side-view x is for facing +x (multiply by d). `headLying(lean)` is the head centre of a sitter tipped by `lean` degrees. */
export const titik = (o: Rupa) => {
  const u = unit(o), H = o.H, top = -1.57 * u, sh = top + 0.28 * u, hy = top - 0.8 * u, R = H / 2;
  return {
    H, u, arm: 1.1 * u, hand: 0.34 * u,
    sampingEye: { x: 0.05 * u + 0.5 * R, y: hy - 0.12 * R } as P,
    sampingNose: { x: 0.05 * u + 0.95 * R, y: hy } as P,
    sampingMouth: { x: 0.05 * u + 0.66 * R, y: hy + 0.5 * R } as P,
    sampingShoulder: { x: 0.05 * u, y: sh } as P,
    sampingHip: { x: 0, y: -0.62 * u } as P,
    dudukShoulder: { x: 0.05 * u, y: -0.15 * u - 0.95 * u + 0.28 * u } as P,
    dudukHead: (lean: number): P => {
      const a = (lean * Math.PI) / 180, dx = 0.05 * u, dy = -0.95 * u - 0.8 * u;
      return { x: dx * Math.cos(a) - dy * Math.sin(a), y: -0.15 * u + dx * Math.sin(a) + dy * Math.cos(a) };
    },
  };
};
