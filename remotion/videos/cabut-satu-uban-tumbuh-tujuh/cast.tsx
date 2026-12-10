/* The one person of "Cabut satu uban, tumbuh tujuh", drawn new for this video (B43, B70) in the chibi build of B131: a big round head on a small rounded
   body, no neck, stick arms with round hands, dot eyes with a glint, blush. The look fits the role (B131 e): a father in his forties at home in the
   evening, finding grey hairs: short black hair combed back with a side part and grey strands in it, a thick black moustache, heavy brows, two lines on
   the brow, a white sleeveless vest with deep armholes and a round belly, bare arms, a green checked sarong rolled at the waist, dark sandals. Not the
   young man of the hp video (hoodie, glasses), nor the women or the old woman of the earlier 2d videos. Flat, two tones per part, no outlines, tokens
   only, light from the top left. Seen straight on only. Also his tweezers and the hand mirror he holds.
   The head is drawn alone too: big in the hook, small in the four photos on the wall (`umur`: 0 young, no moustache and no lines, to 1 old). */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, G4, ISO, METAL, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU, hash } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "meringis"; alis?: number; mata?: "buka" | "pejam" | "kaget"; lirik?: number; liriky?: number; tilt?: number };
/** The grey hair at the left temple (viewer's left): `pull` 0..1 stretches it out toward the tweezers, `gone` once it is out, `grow` 0..1 as it grows back. */
export type Uban = { pull: number; gone: boolean; grow?: number };

const SARUNG: [string, string, string] = [ISO.grass[1], ISO.grass[2], ISO.grass[0]];
const blinkAt = (amb: number) => (amb * 42 * 0.27 + 0.4) % 1 < 0.035;

/** Where the grey hair at the left temple grows (from the head's centre, for a head of height H) and where its tip points. */
export const ubanRoot = (H: number) => ({ x: -H * 0.5 * 1.1 * 0.84, y: -H * 0.5 * 0.42 });
export const ubanTip = (H: number, pull: number) => { const r = ubanRoot(H); return { x: r.x - H * (0.1 + 0.22 * pull), y: r.y - H * (0.12 + 0.1 * pull) }; };

/** The head straight on, its centre at (0, 0), H px tall: ears, the face with its shade, dot eyes with a glint, heavy brows, the nose, the moustache,
 *  the mouth, blush, lines on the brow, and the combed-back hair with `grey` of its strands white (0..1). */
export const Kepala: React.FC<{ H: number; f?: Wajah; grey: number; umur?: number; blink?: boolean; uban?: Uban }> = ({ H, f = {}, grey, umur = 0.6, blink, uban }) => {
  const R = H / 2, rx = R * 1.1, er = R * 0.12, lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.08, alis = f.alis ?? 0;
  const mata = blink ? "pejam" : f.mata ?? "buka";
  const brow = umur > 0.75 ? G2 : G1, hairBase = umur > 0.75 ? G2 : G1;
  const root = ubanRoot(H), t0 = ubanTip(H, uban?.pull ?? 0), g = uban?.grow ?? 1, tip = { x: root.x + (t0.x - root.x) * g, y: root.y + (t0.y - root.y) * g };
  return (
    <g>
      <ellipse cx={-rx * 0.97} cy={R * 0.12} rx={R * 0.16} ry={R * 0.22} fill={SKIN_B} /><ellipse cx={rx * 0.97} cy={R * 0.12} rx={R * 0.16} ry={R * 0.22} fill={SKIN_B} />
      <ellipse cx={-rx * 0.99} cy={R * 0.12} rx={R * 0.07} ry={R * 0.12} fill={SKIN_A} opacity={0.6} />
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.07} cy={-R * 0.04} rx={rx * 0.9} ry={R * 0.92} fill={SKIN_A} />
      {umur > 0.3 && [0, 1].map((i) => <path key={i} d={`M ${-R * 0.34} ${-R * (0.3 - i * 0.1)} Q 0 ${-R * (0.36 - i * 0.1)} ${R * 0.34} ${-R * (0.3 - i * 0.1)}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.035} strokeLinecap="round" opacity={0.8} />)}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.4} ${R * 0.08})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.8} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={ly - er * 0.35} r={er * 0.3} fill={WHITE} /></>}
          {mata === "kaget" && <><ellipse cx={lx} cy={ly} rx={er} ry={er * 1.25} fill={BLACK} /><circle cx={lx - er * 0.3} cy={ly - er * 0.4} r={er * 0.34} fill={WHITE} /></>}
          {mata === "pejam" && <path d={`M ${-er} 0 Q 0 ${er * 0.7} ${er} 0`} fill="none" stroke={BLACK} strokeWidth={er * 0.45} strokeLinecap="round" />}
          {umur > 0.7 && <path d={`M ${-er * 1.1} ${er * 1.7} Q 0 ${er * 2.3} ${er * 1.1} ${er * 1.7}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.03} strokeLinecap="round" />}
          <path d={`M ${-R * 0.2} ${-R * 0.2 - alis * R * 0.07} Q 0 ${-R * 0.3 - alis * R * 0.1} ${R * 0.2} ${-R * 0.21 - alis * R * 0.04}`} fill="none" stroke={brow} strokeWidth={R * 0.1} strokeLinecap="round" transform={`rotate(${sd * alis * -8} 0 ${-R * 0.2})`} />
          <ellipse cx={sd * R * 0.1} cy={R * 0.36} rx={R * 0.13} ry={R * 0.065} fill={BLUSH} opacity={0.45} />
        </g>
      ))}
      <ellipse cx={0} cy={R * 0.24} rx={R * 0.13} ry={R * 0.1} fill={SKIN_B} />
      <ellipse cx={-R * 0.04} cy={R * 0.21} rx={R * 0.05} ry={R * 0.035} fill={SKIN_A} />
      <g transform={`translate(0 ${R * 0.58})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.18} 0 Q 0 ${R * 0.16} ${R * 0.18} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.065} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.13} y={-R * 0.03} width={R * 0.26} height={R * 0.06} rx={R * 0.03} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={G1} />}
        {f.mulut === "meringis" && <g><rect x={-R * 0.2} y={-R * 0.06} width={R * 0.4} height={R * 0.13} rx={R * 0.06} fill={G1} /><rect x={-R * 0.17} y={-R * 0.045} width={R * 0.34} height={R * 0.05} rx={R * 0.02} fill={WHITE} /></g>}
      </g>
      {umur > 0.15 && <path d={`M ${-R * 0.34} ${R * 0.47} Q ${-R * 0.2} ${R * 0.3} 0 ${R * 0.38} Q ${R * 0.2} ${R * 0.3} ${R * 0.34} ${R * 0.47} Q ${R * 0.16} ${R * 0.45} 0 ${R * 0.47} Q ${-R * 0.16} ${R * 0.45} ${-R * 0.34} ${R * 0.47} Z`} fill={umur > 0.75 ? G3 : G1} />}
      {/* the hair: combed back from a side part on the viewer's right, short at the sides with sideburns */}
      <path d={`M ${-rx * 1.0} ${-R * 0.05} Q ${-rx * 1.06} ${-R * 1.08} ${-rx * 0.1} ${-R * 1.12} Q ${rx * 0.95} ${-R * 1.12} ${rx * 1.0} ${-R * 0.08} L ${rx * 0.9} ${-R * 0.02} Q ${rx * 0.88} ${-R * 0.5} ${rx * 0.5} ${-R * 0.62} Q ${rx * 0.4} ${-R * 0.5} ${rx * 0.1} ${-R * 0.56} Q ${-rx * 0.5} ${-R * 0.6} ${-rx * 0.86} ${-R * 0.4} L ${-rx * 0.9} ${-R * 0.02} Z`} fill={hairBase} />
      <path d={`M ${rx * 0.48} ${-R * 0.64} Q ${rx * 0.4} ${-R * 0.9} ${rx * 0.2} ${-R * 1.08}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.03} strokeLinecap="round" opacity={0.7} />
      {Array.from({ length: 34 }, (_, i) => {
        const a = -Math.PI * (0.08 + 0.84 * ((i + 0.5) / 34)), rr = 0.78 + 0.22 * hash(i + 3);
        const x0 = Math.cos(a) * rx * rr * 0.95, y0 = Math.sin(a) * R * rr * 0.98 - R * 0.06;
        if (y0 > -R * 0.4 && Math.abs(x0) < rx * 0.86) return null;
        const white = hash(i + 101) < grey;
        return <path key={i} d={`M ${x0} ${y0} q ${-x0 * 0.12} ${-R * 0.12} ${-x0 * 0.05 - R * 0.04} ${-R * 0.22}`} fill="none" stroke={white ? WHITE : G2} strokeWidth={R * (white ? 0.035 : 0.025)} strokeLinecap="round" opacity={white ? 1 : 0.7} />;
      })}
      {/* the one grey hair at the left temple: it stands out of the hairline and stretches toward the tweezers */}
      {uban && !uban.gone && <g>
        <path d={`M ${root.x} ${root.y} Q ${(root.x + tip.x) / 2 + R * 0.06} ${(root.y + tip.y) / 2 - R * 0.06} ${tip.x} ${tip.y}`} fill="none" stroke={G3} strokeWidth={R * 0.05} strokeLinecap="round" />
        <path d={`M ${root.x} ${root.y} Q ${(root.x + tip.x) / 2 + R * 0.06} ${(root.y + tip.y) / 2 - R * 0.06} ${tip.x} ${tip.y}`} fill="none" stroke={WHITE} strokeWidth={R * 0.032} strokeLinecap="round" />
        {uban.pull > 0.05 && <path d={`M ${root.x - R * 0.04} ${root.y + R * 0.03} L ${root.x} ${root.y - R * 0.02} L ${root.x + R * 0.04} ${root.y + R * 0.03}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.02 * uban.pull} />}
      </g>}
    </g>
  );
};

/** The tweezers from the hand (where the fingers pinch) to the tip: two slim steel blades that close on the tip when `shut` is 1. */
export const Pinset: React.FC<{ hand: P; tip: P; shut?: number; s?: number }> = ({ hand, tip, shut = 1, s = 1 }) => {
  const dx = tip.x - hand.x, dy = tip.y - hand.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
  const back = { x: hand.x - (dx / d) * 40 * s, y: hand.y - (dy / d) * 40 * s }, gap = (1 - shut) * 16 * s + 4 * s;
  return (
    <g strokeLinecap="round">
      {[-1, 1].map((sd) => <path key={sd} d={`M ${back.x} ${back.y} L ${hand.x + nx * gap * sd} ${hand.y + ny * gap * sd} L ${tip.x + nx * 2 * s * sd} ${tip.y + ny * 2 * s * sd}`} fill="none" stroke={sd < 0 ? METAL : G2} strokeWidth={11 * s} />)}
      <circle cx={back.x} cy={back.y} r={7 * s} fill={G2} />
    </g>
  );
};

/** The hand mirror held by its handle at `hand`: a pink plastic oval frame, the glass with a glare, a hint of his hair in it. */
export const CerminTangan: React.FC<{ hand: P; amb: number }> = ({ hand, amb }) => {
  const tilt = 6 * Math.sin(amb * TAU * 7);
  return (
    <g transform={`translate(${hand.x} ${hand.y}) rotate(${tilt})`}>
      <rect x={-14} y={-92} width={28} height={110} rx={12} fill={ISO.brain[2]} />
      <rect x={-14} y={-92} width={12} height={110} rx={6} fill={ISO.brain[1]} />
      <ellipse cx={0} cy={-190} rx={82} ry={104} fill={ISO.brain[2]} />
      <ellipse cx={-4} cy={-194} rx={78} ry={100} fill={ISO.brain[1]} />
      <ellipse cx={0} cy={-190} rx={66} ry={88} fill={G4} />
      <path d="M -60 -170 Q -50 -262 24 -270 Q 40 -246 30 -232 Q -20 -228 -44 -168 Z" fill={G1} opacity={0.35} />
      <path d="M 26 -250 L 46 -214" stroke={WHITE} strokeWidth={12} strokeLinecap="round" opacity={0.9} />
      <path d="M 20 -140 L 40 -108" stroke={WHITE} strokeWidth={7} strokeLinecap="round" opacity={0.7} />
    </g>
  );
};

/** One bare arm (B131 c): a straight stick from the shoulder toward `t` (0.5u to 1.45u), the skin in two tones, a round hand. */
const Lengan: React.FC<{ sh: P; t: P; u: number; side: -1 | 1 }> = ({ sh, t, u, side }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.45 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={side < 0 ? SKIN_A : SKIN_B} strokeWidth={0.27 * u} />
      <line x1={sh.x + 0.05 * u} y1={sh.y} x2={h.x + 0.05 * u} y2={h.y} stroke={SKIN_B} strokeWidth={0.08 * u} opacity={side < 0 ? 0.5 : 0} />
      <circle cx={h.x} cy={h.y} r={0.17 * u} fill={SKIN_A} />
      <circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.45} />
    </g>
  );
};

/** The man's measures for a head H px tall: u, the head's centre and the two shoulders, from his feet. */
export const ukur = (H: number) => {
  const u = H / 1.76, hip = -0.6 * u, top = hip - 1.0 * u;
  return { u, hip, top, head: { x: 0, y: top - 0.78 * u }, shL: { x: -0.6 * u, y: top + 0.3 * u }, shR: { x: 0.6 * u, y: top + 0.3 * u } };
};
/** Where a hand at target `t` really lands (the arm's reach, 0.5u to 1.45u), in the man's local px. */
export const reach = (sh: P, t: P, u: number) => { const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.45 * u, Math.max(0.5 * u, d)); return { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len }; };

/** The father straight on, feet at (x, y). `kiri`/`kanan` are the hand targets on the viewer's left and right (world px); without them the arms hang.
 *  `kiriHolds`/`kananHolds` are drawn at that hand (in the man's local px), before the hand (the fingers close over what they hold, B135); the head is drawn before the arms, so a hand at the temple is in front of it. */
export const Bapak: React.FC<{ x: number; y: number; H: number; f?: Wajah; grey: number; uban?: Uban; kiri?: P; kanan?: P; kiriHolds?: (hand: P) => React.ReactNode; kananHolds?: (hand: P) => React.ReactNode; amb: number }> = ({ x, y, H, f = {}, grey, uban, kiri, kanan, kiriHolds, kananHolds, amb }) => {
  const m = ukur(H), u = m.u, bw = 0.7 * u;
  const breath = Math.sin(amb * TAU * 14) * 0.02 * u;
  const top = m.top + breath;
  const local = (p: P) => ({ x: p.x - x, y: p.y - y });
  const hang = (sh: P, ang: number): P => ({ x: sh.x + 0.75 * u * Math.cos((ang * Math.PI) / 180), y: sh.y + 0.75 * u * Math.sin((ang * Math.PI) / 180) });
  const tL = kiri ? local(kiri) : hang(m.shL, 108), tR = kanan ? local(kanan) : hang(m.shR, 72);
  const hL = reach(m.shL, tL, u), hR = reach(m.shR, tR, u);
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={1.05 * u} ry={0.15 * u} fill={BLACK} opacity={0.14} />
      {/* sandals under the sarong's hem */}
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 0.3 * u - 0.26 * u} y={-0.1 * u} width={0.52 * u} height={0.12 * u} rx={0.05 * u} fill={G2} /><rect x={sd * 0.3 * u - 0.15 * u} y={-0.2 * u} width={0.3 * u} height={0.12 * u} rx={0.05 * u} fill={SKIN_B} /></g>)}
      {/* the checked sarong from the waist to the ankles, a fold down its front, the roll at the waist */}
      <path d={`M ${-bw * 0.95} ${m.hip - 0.1 * u} L ${-bw * 0.9} ${-0.12 * u} L ${bw * 0.9} ${-0.12 * u} L ${bw * 0.95} ${m.hip - 0.1 * u} Z`} fill={SARUNG[0]} />
      {[0.15, 0.4].map((q, i) => <rect key={i} x={-bw * 0.93} y={m.hip + q * -m.hip} width={bw * 1.86} height={0.08 * u} fill={SARUNG[1]} />)}
      {[-0.55, -0.1, 0.35].map((q, i) => <rect key={`v${i}`} x={q * bw} y={m.hip - 0.1 * u} width={0.09 * u} height={-m.hip - 0.02 * u} fill={SARUNG[1]} opacity={0.8} />)}
      {[-0.32, 0.12, 0.6].map((q, i) => <rect key={`w${i}`} x={q * bw} y={m.hip - 0.1 * u} width={0.025 * u} height={-m.hip - 0.02 * u} fill={SARUNG[2]} />)}
      <path d={`M ${bw * 0.2} ${m.hip} L ${bw * 0.32} ${-0.12 * u}`} stroke={SARUNG[1]} strokeWidth={0.05 * u} />
      <rect x={-bw * 1.0} y={m.hip - 0.22 * u} width={bw * 2.0} height={0.22 * u} rx={0.1 * u} fill={SARUNG[1]} />
      <rect x={-bw * 1.0} y={m.hip - 0.22 * u} width={bw * 2.0} height={0.08 * u} rx={0.04 * u} fill={SARUNG[2]} opacity={0.7} />
      {/* the white vest over a round belly: deep armholes, two straps, the shade on the right */}
      <path d={`M ${-bw * 0.62} ${top} L ${-bw * 0.42} ${top} Q ${-bw * 0.4} ${top + 0.34 * u} ${-bw * 0.95} ${top + 0.5 * u} Q ${-bw * 1.12} ${m.hip - 0.4 * u} ${-bw * 0.98} ${m.hip - 0.18 * u} L ${bw * 0.98} ${m.hip - 0.18 * u} Q ${bw * 1.12} ${m.hip - 0.4 * u} ${bw * 0.95} ${top + 0.5 * u} Q ${bw * 0.4} ${top + 0.34 * u} ${bw * 0.42} ${top} L ${bw * 0.62} ${top} Z`} fill={WHITE} />
      <path d={`M ${bw * 0.2} ${top + 0.2 * u} Q ${bw * 0.9} ${top + 0.5 * u} ${bw * 0.98} ${m.hip - 0.2 * u} L ${bw * 0.4} ${m.hip - 0.2 * u} Z`} fill={G4} />
      <path d={`M ${-bw * 0.3} ${top + 0.08 * u} Q 0 ${top + 0.3 * u} ${bw * 0.3} ${top + 0.08 * u}`} fill={SKIN_B} />
      <ellipse cx={0} cy={m.hip - 0.55 * u} rx={0.05 * u} ry={0.04 * u} fill={G3} />
      {/* the shoulders (bare skin by the straps) */}
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * 0.66 * u} cy={top + 0.32 * u} rx={0.2 * u} ry={0.17 * u} fill={sd < 0 ? SKIN_A : SKIN_B} />)}
      <g transform={`translate(0 ${m.head.y + breath}) rotate(${f.tilt ?? 0})`}><Kepala H={H} f={f} grey={grey} blink={blinkAt(amb)} uban={uban} /></g>
      {kiriHolds?.(hL)}
      <Lengan sh={m.shL} t={tL} u={u} side={-1} />
      {kananHolds?.(hR)}
      <Lengan sh={m.shR} t={tR} u={u} side={1} />
    </g>
  );
};
