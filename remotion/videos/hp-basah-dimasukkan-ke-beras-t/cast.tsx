/* The one person of "HP basah dimasukkan ke beras", drawn new for this video (B43, B70) in the build of B131 (the es video's cast): a big round head on a
   small rounded body, no neck, short one-stick arms with round hands, short legs with dark shoes, dot eyes with a glint, blush. Sizes in u (the head is 2u
   wide, 1.76u tall). The look fits the role (B131 e): a young man at home on a lazy afternoon whose phone just got wet: short black hair with a side part
   and a sweep over the brow, round black glasses, a coral hoodie with its hood down, white drawstrings and a pouch pocket, charcoal joggers with cuffs, dark
   slip-on shoes. Flat, two tones per part, no outlines, tokens only, light from the top left. Seen straight on only (`Depan`). An arm is one straight stick
   (B131 c): 0.62u at rest; reaching for something it runs from the shoulder to it, 0.5u to 1.1u long. */
import React from "react";
import { BLACK, BLUSH, G1, G2, ISO, PLUG_FACE, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "meringis"; alis?: number; mata?: "buka" | "pejam" | "kaget"; lirik?: number; tilt?: number };

/** Head height in px at s = 1 (1.76u). */
export const H = 300;
const u = H / 1.76;
const HOOD: [string, string] = [ISO.organ[0], ISO.organ[1]];
const blinkAt = (amb: number) => (amb * 36 * 0.31 + 0.2) % 1 < 0.035;

/** One arm (B131 c): a straight stick from the shoulder toward `t`, as long as the reach (0.5u to 1.1u), all sleeve but a cuff band and a round hand.
 *  `over` is a hand drawn in front of what it holds, in the darker skin with a light knuckle so it reads on the phone. */
const Tangan: React.FC<{ sh: P; t: P; side: -1 | 1; over?: boolean }> = ({ sh, t, side, over }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  const cf = { x: sh.x + (dx / d) * (len - 0.14 * u), y: sh.y + (dy / d) * (len - 0.14 * u) };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={cf.x} y2={cf.y} stroke={side < 0 ? HOOD[0] : HOOD[1]} strokeWidth={0.32 * u} />
      <circle cx={cf.x} cy={cf.y} r={0.16 * u} fill={HOOD[1]} />
      <circle cx={h.x} cy={h.y} r={0.17 * u} fill={over ? SKIN_B : SKIN_A} />
      <circle cx={h.x + (over ? -0.05 : 0.05) * u} cy={h.y + (over ? -0.05 : 0.05) * u} r={(over ? 0.07 : 0.1) * u} fill={over ? SKIN_A : SKIN_B} opacity={over ? 0.85 : 0.35} />
    </g>
  );
};

/** The head seen straight on, its centre at (0, 0): ears, face with its shade, dot eyes with a glint behind round glasses, brows, nose, mouth, blush, the
 *  side-parted hair swept over the brow. */
const Kepala: React.FC<{ f: Wajah; blink: boolean }> = ({ f, blink }) => {
  const R = H / 2, rx = R * 1.1, er = R * 0.14, lx = (f.lirik ?? 0) * R * 0.1, alis = f.alis ?? 0;
  const mata = blink ? "pejam" : f.mata ?? "buka";
  return (
    <g>
      <ellipse cx={-rx * 0.98} cy={R * 0.1} rx={R * 0.17} ry={R * 0.23} fill={SKIN_B} /><ellipse cx={rx * 0.98} cy={R * 0.1} rx={R * 0.17} ry={R * 0.23} fill={SKIN_B} />
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.05} rx={rx * 0.9} ry={R * 0.92} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.42} ${R * 0.06})`}>
          {mata === "buka" && <><ellipse cx={lx} rx={er * 0.78} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={-er * 0.35} r={er * 0.28} fill={WHITE} /></>}
          {mata === "kaget" && <><ellipse cx={lx} rx={er * 0.95} ry={er * 1.2} fill={BLACK} /><circle cx={lx - er * 0.3} cy={-er * 0.4} r={er * 0.32} fill={WHITE} /></>}
          {mata === "pejam" && <path d={`M ${-er} 0 Q 0 ${er * 0.7} ${er} 0`} fill="none" stroke={BLACK} strokeWidth={er * 0.45} strokeLinecap="round" />}
          <circle r={R * 0.26} fill="none" stroke={G1} strokeWidth={R * 0.055} />
          <path d={`M ${-R * 0.15} ${-R * 0.13} A ${R * 0.2} ${R * 0.2} 0 0 1 ${R * 0.05} ${-R * 0.19}`} fill="none" stroke={WHITE} strokeWidth={R * 0.035} strokeLinecap="round" opacity={0.7} />
          <rect x={-R * 0.17} y={-R * 0.45 - alis * R * 0.08} width={R * 0.34} height={R * 0.09} rx={R * 0.045} fill={G1} transform={`rotate(${sd * alis * -10} 0 ${-R * 0.4})`} />
          <ellipse cx={sd * R * 0.12} cy={R * 0.38} rx={R * 0.14} ry={R * 0.07} fill={BLUSH} opacity={0.5} />
        </g>
      ))}
      <line x1={-R * 0.16} y1={R * 0.04} x2={R * 0.16} y2={R * 0.04} stroke={G1} strokeWidth={R * 0.05} />
      <path d={`M ${-R * 0.05} ${R * 0.27} Q 0 ${R * 0.36} ${R * 0.07} ${R * 0.28}`} fill="none" stroke={SKIN_B} strokeWidth={R * 0.06} strokeLinecap="round" />
      <g transform={`translate(0 ${R * 0.6})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.2} 0 Q 0 ${R * 0.18} ${R * 0.2} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.07} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.14} y={-R * 0.03} width={R * 0.28} height={R * 0.06} rx={R * 0.03} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={G1} />}
        {f.mulut === "meringis" && <g><rect x={-R * 0.2} y={-R * 0.06} width={R * 0.4} height={R * 0.13} rx={R * 0.06} fill={G1} /><rect x={-R * 0.17} y={-R * 0.045} width={R * 0.34} height={R * 0.05} rx={R * 0.02} fill={WHITE} /></g>}
      </g>
      <path d={`M ${-rx * 1.02} ${R * 0.02} Q ${-rx * 1.1} ${-R * 1.1} ${-rx * 0.05} ${-R * 1.07} Q ${rx * 1.1} ${-R * 1.08} ${rx * 1.03} ${R * 0.0} Q ${rx * 0.96} ${-R * 0.42} ${rx * 0.72} ${-R * 0.5} Q ${rx * 0.2} ${-R * 0.42} ${-rx * 0.25} ${-R * 0.62} L ${-rx * 0.35} ${-R * 0.5} Q ${-rx * 0.8} ${-R * 0.45} ${-rx * 1.02} ${R * 0.02} Z`} fill={G1} />
      <path d={`M ${-rx * 0.3} ${-R * 0.98} Q ${rx * 0.1} ${-R * 0.85} ${rx * 0.6} ${-R * 0.82}`} fill="none" stroke={BLACK} strokeWidth={R * 0.05} strokeLinecap="round" opacity={0.6} />
      <path d={`M ${-rx * 0.38} ${-R * 1.0} L ${-rx * 0.3} ${-R * 0.58}`} stroke={SKIN_B} strokeWidth={R * 0.035} strokeLinecap="round" opacity={0.6} />
    </g>
  );
};

/** The young man straight on, feet at (x, y). `kiri`/`kanan` are the hand targets on the viewer's left and right (world px); without them the arms hang.
 *  `kananHolds` is drawn at the right hand, under it (a thing held: the hand is in front, B135); `kiriOver` draws the left hand in front too. */
export const Pemuda: React.FC<{ x: number; y: number; f?: Wajah; kiri?: P; kanan?: P; kananHolds?: (hand: P) => React.ReactNode; amb: number; lean?: number }> = ({ x, y, f = {}, kiri, kanan, kananHolds, amb, lean = 0 }) => {
  const bw = 0.62 * u * 1.08, sw = 0.52 * u * 1.08;
  const breath = Math.sin(amb * TAU * 13) * 0.02 * u;
  const hip = -0.62 * u, top = hip - 0.95 * u + breath, hy = top - 0.8 * u;
  const local = (p: P) => ({ x: p.x - x, y: p.y - y });
  const shL = { x: -sw, y: top + 0.28 * u }, shR = { x: sw, y: top + 0.28 * u };
  const hang = (sh: P, ang: number): P => ({ x: sh.x + 0.62 * u * Math.cos((ang * Math.PI) / 180), y: sh.y + 0.62 * u * Math.sin((ang * Math.PI) / 180) });
  const tL = kiri ? local(kiri) : hang(shL, 112), tR = kanan ? local(kanan) : hang(shR, 68);
  const reach = (sh: P, t: P) => { const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d)); return { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len }; };
  const handR = reach(shR, tR);
  const bottom = hip + 0.12 * u;
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={2} rx={1.0 * u} ry={0.15 * u} fill={BLACK} opacity={0.14} />
      <g transform={`rotate(${lean} 0 ${hip})`}>
        {[-1, 1].map((sd) => (
          <g key={sd}>
            <rect x={sd * 0.3 * u - 0.17 * u} y={hip} width={0.34 * u} height={-hip - 0.2 * u} rx={0.12 * u} fill={sd < 0 ? PLUG_FACE : G1} />
            <rect x={sd * 0.3 * u - 0.19 * u} y={-0.3 * u} width={0.38 * u} height={0.1 * u} rx={0.05 * u} fill={G2} />
            <rect x={sd * 0.3 * u - 0.24 * u} y={-0.22 * u} width={0.48 * u} height={0.22 * u} rx={0.1 * u} fill={sd < 0 ? G1 : BLACK} />
          </g>
        ))}
        <rect x={-bw * 0.95} y={hip - 0.2 * u} width={bw * 1.9} height={0.34 * u} rx={0.1 * u} fill={PLUG_FACE} />
        {/* the hood down behind the shoulders, the body, its shade, the pouch pocket, the drawstrings */}
        <ellipse cx={0} cy={top + 0.08 * u} rx={bw * 0.95} ry={0.3 * u} fill={HOOD[1]} />
        <rect x={-bw} y={top} width={2 * bw} height={bottom - top} rx={0.34 * u} fill={HOOD[0]} />
        <rect x={0.1 * bw} y={top} width={0.9 * bw} height={bottom - top} rx={0.3 * u} fill={HOOD[1]} opacity={0.35} />
        <rect x={-bw} y={bottom - 0.16 * u} width={2 * bw} height={0.16 * u} rx={0.08 * u} fill={HOOD[1]} />
        <path d={`M ${-bw * 0.55} ${hip - 0.12 * u} L ${-bw * 0.4} ${hip - 0.45 * u} L ${bw * 0.4} ${hip - 0.45 * u} L ${bw * 0.55} ${hip - 0.12 * u} Z`} fill={HOOD[1]} />
        {[-1, 1].map((sd) => <g key={sd}><line x1={sd * 0.16 * u} y1={top + 0.1 * u} x2={sd * 0.18 * u} y2={top + 0.5 * u} stroke={WHITE} strokeWidth={0.05 * u} strokeLinecap="round" /><rect x={sd * 0.18 * u - 0.04 * u} y={top + 0.48 * u} width={0.08 * u} height={0.12 * u} rx={0.03 * u} fill={G2} /></g>)}
        <Tangan sh={shL} t={tL} side={-1} />
        <g transform={`translate(0 ${hy}) rotate(${(f.tilt ?? 0) - lean * 0.4})`}><Kepala f={f} blink={blinkAt(amb)} /></g>
        {kananHolds?.(handR)}
        <Tangan sh={shR} t={tR} side={1} over={!!kananHolds} />
      </g>
    </g>
  );
};

/** The man's key points (px from his feet): the shoulders and the reach, so a hand target lands where it can. */
export const TITIK = { u, shoulderY: -0.62 * u - 0.95 * u + 0.28 * u, shoulderX: 0.52 * u * 1.08, reach: 1.1 * u };
