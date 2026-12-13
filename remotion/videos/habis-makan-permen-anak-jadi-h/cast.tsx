/* The people of "Habis makan permen anak jadi hiperaktif?", drawn new for this video (B43, B70) in the chibi build of B131: a big round head on a small
   rounded body, no neck, one-stick arms with round hands, short legs with dark shoes, dot eyes with a glint, blush. Each look fits the role (B131 e):
   - the party boys: one in a striped cone party hat over short hair and a red tee, one with a bowl cut and a green tee, one with spiky hair and a blue
     tee (two of them are also the children in the test room);
   - the boy of the mothers' experiment, about six: a buzz cut, a mustard tee under denim dungarees, sitting cross-legged on the play mat;
   - his mother (the one woman, B124, the story needs her): a dusty-pink hijab, a navy dress, lashes only (face row A), on a chair with a clipboard;
   - the researcher: a young man with a side parting, round black glasses, a white lab coat over a sky-blue shirt, a clipboard.
   Not the curly boy in pyjamas of the baca video, nor the father of the uban video. Flat, two tones per part, no outlines, tokens only, light from the
   top left. Seen straight on only. A held thing hides the arms; only the hands come in front, on its edges (B135, B152 e). */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, WHITE } from "../../src/design/index.ts";
import { TAU, hash, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Rambut = "cepak" | "mangkok" | "jabrik" | "pesta" | "hijab" | "belah";
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "nyengir" | "tawa"; mata?: "buka" | "sipit" | "pejam" | "cerah" | "curiga"; alis?: number; lirik?: number; liriky?: number; tilt?: number };

/** A blink on the loop phase, its own phase per person; never on a face's action word (B152 d: checked on the stills). */
export const blinkAt = (amb: number, seed: number) => (amb * 33.96 * 0.27 + seed) % 1 < 0.035;

/** A head straight on, its centre at (0, 0), H px tall: the face with its shade, dot eyes (open, squinting, shut, wide and bright, or narrowed in
 *  suspicion), brows, a small nose, the mouth, blush, and the hair of the role. `bulu`: lashes (the woman, face row A); `kacamata`: round glasses. */
export const Kepala: React.FC<{ H: number; f?: Wajah; rambut: Rambut; blink?: boolean; amb?: number; bulu?: boolean; kacamata?: boolean; topiWarna?: string }> = ({ H, f = {}, rambut, blink, amb = 0, bulu, kacamata, topiWarna = ISO.organ[1] }) => {
  const R = H / 2, rx = R * 1.06, er = R * 0.13, lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.08, alis = f.alis ?? 0;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka";
  const hijab = rambut === "hijab";
  return (
    <g transform={`rotate(${f.tilt ?? 0})`}>
      {hijab && <g>
        <path d={`M ${-rx * 1.24} ${R * 0.1} Q ${-rx * 1.3} ${-R * 1.28} 0 ${-R * 1.24} Q ${rx * 1.3} ${-R * 1.28} ${rx * 1.24} ${R * 0.1} Q ${rx * 1.5} ${R * 1.1} ${rx * 1.1} ${R * 1.5} L ${-rx * 1.1} ${R * 1.5} Q ${-rx * 1.5} ${R * 1.1} ${-rx * 1.24} ${R * 0.1} Z`} fill={ISO.brain[1]} />
        <path d={`M ${rx * 0.3} ${-R * 1.2} Q ${rx * 1.3} ${-R * 1.1} ${rx * 1.24} ${R * 0.1} Q ${rx * 1.5} ${R * 1.1} ${rx * 1.1} ${R * 1.5} L ${rx * 0.5} ${R * 1.5} Z`} fill={ISO.brain[2]} opacity={0.45} />
      </g>}
      {!hijab && [-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.96} cy={R * 0.14} rx={R * 0.16} ry={R * 0.21} fill={SKIN_B} />)}
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.06} cy={-R * 0.03} rx={rx * 0.9} ry={R * 0.93} fill={SKIN_A} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.37} ${R * 0.12})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.82} ry={er} fill={BLACK} /><circle cx={lx - er * 0.28} cy={ly - er * 0.36} r={er * 0.3} fill={WHITE} /></>}
          {mata === "cerah" && <><ellipse cx={lx} cy={ly} rx={er * 1.02} ry={er * 1.22} fill={BLACK} /><circle cx={lx - er * 0.32} cy={ly - er * 0.42} r={er * 0.4} fill={WHITE} /><circle cx={lx + er * 0.35} cy={ly + er * 0.4} r={er * 0.16} fill={WHITE} /></>}
          {mata === "sipit" && <path d={`M ${-er} ${er * 0.2} Q 0 ${-er * 0.7} ${er} ${er * 0.2}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          {mata === "curiga" && <><ellipse cx={lx} cy={ly + er * 0.1} rx={er * 0.8} ry={er * 0.62} fill={BLACK} /><path d={`M ${-er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.9} L ${er * 1.3} ${-er * 0.05} L ${-er * 1.3} ${-er * 0.05} Z`} fill={SKIN_A} /><line x1={-er * 1.05} y1={-er * 0.05} x2={er * 1.05} y2={-er * 0.05} stroke={G1} strokeWidth={er * 0.3} strokeLinecap="round" /></>}
          {mata === "pejam" && <path d={`M ${-er} ${er * 0.1} Q 0 ${er * 0.75} ${er} ${er * 0.1}`} fill="none" stroke={BLACK} strokeWidth={er * 0.42} strokeLinecap="round" />}
          {bulu && mata !== "pejam" && [0, 1].map((q) => <line key={q} x1={sd * er * (0.55 + q * 0.35)} y1={-er * (0.75 - q * 0.15)} x2={sd * er * (0.85 + q * 0.45)} y2={-er * (1.15 - q * 0.2)} stroke={BLACK} strokeWidth={er * 0.22} strokeLinecap="round" />)}
          <path d={`M ${-R * 0.16} ${-R * 0.25 - alis * R * 0.07} Q 0 ${-R * 0.32 - alis * R * 0.09} ${R * 0.16} ${-R * 0.25 - alis * R * 0.05}`} fill="none" stroke={hijab ? G2 : G1} strokeWidth={R * (hijab ? 0.05 : 0.07)} strokeLinecap="round" transform={`rotate(${sd * alis * -9} 0 ${-R * 0.25})`} />
          <ellipse cx={sd * R * 0.1} cy={R * 0.36} rx={R * 0.12} ry={R * 0.065} fill={BLUSH} opacity={0.5} />
        </g>
      ))}
      {kacamata && <g fill="none" stroke={G1} strokeWidth={R * 0.05}>{[-1, 1].map((sd) => <circle key={sd} cx={sd * R * 0.37} cy={R * 0.12} r={R * 0.22} />)}<line x1={-R * 0.15} y1={R * 0.1} x2={R * 0.15} y2={R * 0.1} /></g>}
      <ellipse cx={0} cy={R * 0.3} rx={R * 0.06} ry={R * 0.045} fill={SKIN_B} />
      <g transform={`translate(0 ${R * 0.55})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.15} 0 Q 0 ${R * 0.13} ${R * 0.15} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.1} y={-R * 0.025} width={R * 0.2} height={R * 0.05} rx={R * 0.025} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.08} ry={R * 0.1} fill={G1} />}
        {f.mulut === "nyengir" && <g><path d={`M ${-R * 0.2} ${-R * 0.03} Q 0 ${R * 0.24} ${R * 0.2} ${-R * 0.03} Z`} fill={G1} /><rect x={-R * 0.15} y={-R * 0.02} width={R * 0.3} height={R * 0.06} rx={R * 0.02} fill={WHITE} /></g>}
        {f.mulut === "tawa" && <g><path d={`M ${-R * 0.22} ${-R * 0.05} Q 0 ${R * 0.34} ${R * 0.22} ${-R * 0.05} Z`} fill={G1} /><ellipse cx={0} cy={R * 0.14} rx={R * 0.1} ry={R * 0.05} fill={ISO.organ[1]} /></g>}
      </g>
      {/* the hair of the role, over the face */}
      {rambut === "cepak" && <path d={`M ${-rx * 0.97} ${-R * 0.05} Q ${-rx * 1.02} ${-R * 1.04} 0 ${-R * 1.04} Q ${rx * 1.02} ${-R * 1.04} ${rx * 0.97} ${-R * 0.05} Q ${rx * 0.8} ${-R * 0.52} 0 ${-R * 0.6} Q ${-rx * 0.8} ${-R * 0.52} ${-rx * 0.97} ${-R * 0.05} Z`} fill={G2} />}
      {rambut === "cepak" && Array.from({ length: 22 }, (_, i) => <circle key={i} cx={(hash(i) - 0.5) * rx * 1.5} cy={-R * (0.66 + hash(i + 5) * 0.3)} r={R * 0.018} fill={G1} />)}
      {rambut === "mangkok" && <g><path d={`M ${-rx * 1.04} ${R * 0.05} Q ${-rx * 1.12} ${-R * 1.12} 0 ${-R * 1.1} Q ${rx * 1.12} ${-R * 1.12} ${rx * 1.04} ${R * 0.05} L ${rx * 0.9} ${R * 0.05} L ${rx * 0.86} ${-R * 0.38} L ${-rx * 0.86} ${-R * 0.38} L ${-rx * 0.9} ${R * 0.05} Z`} fill={G1} />{Array.from({ length: 9 }, (_, i) => <line key={i} x1={-rx * 0.8 + i * rx * 0.2} y1={-R * 0.4} x2={-rx * 0.8 + i * rx * 0.2 + R * 0.02} y2={-R * 0.62} stroke={G2} strokeWidth={R * 0.03} />)}</g>}
      {rambut === "jabrik" && <g><path d={`M ${-rx * 0.98} ${-R * 0.05} Q ${-rx * 1.04} ${-R * 0.98} 0 ${-R * 1.0} Q ${rx * 1.04} ${-R * 0.98} ${rx * 0.98} ${-R * 0.05} Q ${rx * 0.8} ${-R * 0.5} 0 ${-R * 0.55} Q ${-rx * 0.8} ${-R * 0.5} ${-rx * 0.98} ${-R * 0.05} Z`} fill={G1} />{Array.from({ length: 7 }, (_, i) => { const a = -Math.PI * (0.12 + 0.76 * i / 6), bx = Math.cos(a) * rx * 0.92, by = Math.sin(a) * R * 0.95; return <path key={i} d={`M ${bx - R * 0.17} ${by + R * 0.1} L ${bx + Math.cos(a) * R * 0.34} ${by + Math.sin(a) * R * 0.34 + Math.sin(amb * TAU * 7 + i) * R * 0.02} L ${bx + R * 0.17} ${by + R * 0.1} Z`} fill={G1} />; })}</g>}
      {rambut === "pesta" && <g>
        <path d={`M ${-rx * 0.97} ${-R * 0.1} Q ${-rx * 1.02} ${-R * 1.0} 0 ${-R * 1.0} Q ${rx * 1.02} ${-R * 1.0} ${rx * 0.97} ${-R * 0.1} Q ${rx * 0.8} ${-R * 0.5} 0 ${-R * 0.56} Q ${-rx * 0.8} ${-R * 0.5} ${-rx * 0.97} ${-R * 0.1} Z`} fill={G1} />
        <g transform={`translate(${R * 0.15} ${-R * 0.88}) rotate(${12 + Math.sin(amb * TAU * 9) * 4})`}>
          <path d={`M ${-R * 0.42} 0 L 0 ${-R * 1.05} L ${R * 0.42} 0 Z`} fill={topiWarna} />
          {[0.3, 0.6].map((q) => <path key={q} d={`M ${-R * 0.42 * (1 - q)} ${-R * 1.05 * q} L ${R * 0.42 * (1 - q)} ${-R * 1.05 * q} L ${R * 0.42 * (1 - q - 0.12)} ${-R * 1.05 * (q + 0.12)} L ${-R * 0.42 * (1 - q - 0.12)} ${-R * 1.05 * (q + 0.12)} Z`} fill={WHITE} opacity={0.85} />)}
          <circle cx={0} cy={-R * 1.08} r={R * 0.13} fill={WHITE} />
          <path d={`M ${-R * 0.42} 0 Q ${-R * 0.5} ${R * 0.5} ${-R * 0.75} ${R * 0.95}`} fill="none" stroke={G3} strokeWidth={R * 0.02} />
        </g>
      </g>}
      {rambut === "belah" && <path d={`M ${-rx * 0.98} ${R * 0.02} Q ${-rx * 1.08} ${-R * 1.06} ${-rx * 0.1} ${-R * 1.08} Q ${rx * 1.1} ${-R * 1.04} ${rx * 0.98} ${R * 0.0} Q ${rx * 0.86} ${-R * 0.5} ${rx * 0.2} ${-R * 0.56} Q ${-rx * 0.3} ${-R * 0.62} ${-rx * 0.35} ${-R * 0.78} Q ${-rx * 0.6} ${-R * 0.48} ${-rx * 0.98} ${R * 0.02} Z`} fill={G1} />}
      {hijab && <path d={`M ${-rx * 1.0} ${-R * 0.05} Q ${-rx * 1.05} ${-R * 1.06} 0 ${-R * 1.08} Q ${rx * 1.05} ${-R * 1.06} ${rx * 1.0} ${-R * 0.05} Q ${rx * 0.86} ${-R * 0.62} 0 ${-R * 0.66} Q ${-rx * 0.86} ${-R * 0.62} ${-rx * 1.0} ${-R * 0.05} Z`} fill={ISO.brain[1]} />}
    </g>
  );
};

/** One stick arm (B131 c): straight from the shoulder toward `t`, its length kept between 0.5u and 1.1u, the sleeve colour; `hand` adds the round hand. */
export const Lengan: React.FC<{ sh: P; t: P; u: number; c: [string, string]; hand?: boolean }> = ({ sh, t, u, c, hand = true }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={c[0]} strokeWidth={0.3 * u} />
      <line x1={sh.x + 0.06 * u} y1={sh.y + 0.04 * u} x2={h.x + 0.06 * u} y2={h.y + 0.04 * u} stroke={c[1]} strokeWidth={0.1 * u} opacity={0.6} />
      {hand && <Tangan at={h} u={u} />}
    </g>
  );
};
/** A round hand on its own (drawn after a held thing, B152 e). */
export const Tangan: React.FC<{ at: P; u: number }> = ({ at: h, u }) => <g><circle cx={h.x} cy={h.y} r={0.17 * u} fill={SKIN_A} /><circle cx={h.x + 0.05 * u} cy={h.y + 0.05 * u} r={0.1 * u} fill={SKIN_B} opacity={0.45} /></g>;

export type Baju = { tee: [string, string]; celana: string; rambut: Rambut; topi?: string; kacamata?: boolean };
/** The party boys and the test-room boys. */
export const BOCAH: Baju[] = [
  { tee: [ISO.organ[1], ISO.organ[2]], celana: ISO.water[2], rambut: "pesta", topi: ISO.water[1] },
  { tee: [ISO.leaf[1], ISO.leaf[2]], celana: G2, rambut: "mangkok" },
  { tee: [ISO.water[1], ISO.water[2]], celana: ISO.soil[2], rambut: "jabrik" },
];

/** A child standing, feet at (x, y), head H px tall: `lari` the running phase (radians; the legs swing, the arms pump, the body bobs) or none to
 *  stand; `lompat` lifts him; arms out at the given angles when standing. */
export const Anak: React.FC<{ x: number; y: number; H: number; b: Baju; f?: Wajah; amb: number; seed: number; lari?: number; lompat?: number; lengan?: [number, number]; flip?: boolean }> = ({ x, y, H, b, f = {}, amb, seed, lari, lompat = 0, lengan = [110, 70], flip }) => {
  const u = H / 1.76, legL = 0.62 * u, hip = -legL, top = hip - 0.95 * u, bw = 0.6 * u;
  const run = lari !== undefined, sw = run ? Math.sin(lari) : 0, bob = run ? Math.abs(Math.cos(lari)) * 0.1 * u : 0;
  const yy = -lompat * 0.7 * u - bob;
  const shL = { x: -0.55 * u, y: top + 0.28 * u }, shR = { x: 0.55 * u, y: top + 0.28 * u };
  const ang = run ? [90 + 55 * sw, 90 - 55 * sw] : lengan;
  const arm = (sh: P, deg: number): P => ({ x: sh.x + 0.85 * u * Math.cos((deg * Math.PI) / 180), y: sh.y + 0.85 * u * Math.sin((deg * Math.PI) / 180) });
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -1 : 1} 1)`}>
      <ellipse cx={0} cy={4} rx={0.85 * u * (1 - 0.3 * lompat)} ry={0.12 * u} fill={BLACK} opacity={0.16} />
      <g transform={`translate(0 ${yy}) rotate(${run ? 6 : 0} 0 ${hip})`}>
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * 0.25 * u} ${hip}) rotate(${run ? sd * 38 * sw : 0})`}>
            <rect x={-0.16 * u} y={0} width={0.32 * u} height={legL - 0.1 * u} rx={0.12 * u} fill={SKIN_A} />
            <rect x={-0.18 * u} y={0} width={0.36 * u} height={0.32 * u} rx={0.1 * u} fill={b.celana} />
            <rect x={-0.2 * u} y={legL - 0.17 * u} width={0.44 * u} height={0.21 * u} rx={0.09 * u} fill={G1} />
          </g>
        ))}
        <rect x={-bw} y={top} width={bw * 2} height={u} rx={0.32 * u} fill={b.tee[0]} />
        <rect x={bw * 0.2} y={top} width={bw * 0.8} height={u} rx={0.3 * u} fill={b.tee[1]} opacity={0.5} />
        <rect x={-bw * 0.95} y={hip - 0.2 * u} width={bw * 1.9} height={0.26 * u} rx={0.1 * u} fill={b.celana} />
        <g transform={`translate(0 ${top - 0.78 * u})`}><Kepala H={H} f={f} rambut={b.rambut} topiWarna={b.topi} blink={blinkAt(amb, seed)} amb={amb + seed} /></g>
        {[shL, shR].map((sh, i) => <Lengan key={i} sh={sh} t={arm(sh, ang[i])} u={u} c={[b.tee[0], b.tee[1]]} />)}
      </g>
    </g>
  );
};

/** A child sitting on a chair behind the counter: only the body above the counter top (y) shows; his arms come down to the counter and the hands are
 *  drawn by the caller after the cups (`hands` gives where). */
export const AnakDiMeja: React.FC<{ x: number; y: number; H: number; b: Baju; f?: Wajah; amb: number; seed: number; hands: [P, P] }> = ({ x, y, H, b, f = {}, amb, seed, hands }) => {
  const u = H / 1.76, top = y - 0.75 * u, bw = 0.6 * u;
  const shL = { x: x - 0.55 * u, y: top + 0.28 * u }, shR = { x: x + 0.55 * u, y: top + 0.28 * u };
  return (
    <g>
      <rect x={x - bw} y={top} width={bw * 2} height={u} rx={0.32 * u} fill={b.tee[0]} />
      <rect x={x + bw * 0.2} y={top} width={bw * 0.8} height={u} rx={0.3 * u} fill={b.tee[1]} opacity={0.5} />
      <g transform={`translate(${x} ${top - 0.78 * u})`}><Kepala H={H} f={f} rambut={b.rambut} topiWarna={b.topi} blink={blinkAt(amb, seed)} amb={amb + seed} /></g>
      <Lengan sh={shL} t={hands[0]} u={u} c={[b.tee[0], b.tee[1]]} hand={false} />
      <Lengan sh={shR} t={hands[1]} u={u} c={[b.tee[0], b.tee[1]]} hand={false} />
    </g>
  );
};

/** The boy of the mothers' experiment sitting cross-legged on the play mat, feet at (x, y): buzz cut, mustard tee, denim dungarees with two buttons;
 *  the crossed legs are one shape joined to the hips (B127). His hands are drawn by the caller after the blocks he holds. */
export const BocahSila: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; hands: [P, P] }> = ({ x, y, H, f = {}, amb, hands }) => {
  const u = H / 1.76, hip = -0.35 * u, top = hip - 0.95 * u, bw = 0.6 * u;
  const breath = Math.sin(amb * TAU * 10) * 0.02 * u;
  const shL = { x: x - 0.55 * u, y: y + top + 0.28 * u + breath }, shR = { x: x + 0.55 * u, y: y + top + 0.28 * u + breath };
  const tee: [string, string] = [ISO.brass[0], ISO.brass[1]];
  return (
    <g>
      <g transform={`translate(${x} ${y})`}>
        <ellipse cx={0} cy={6} rx={1.2 * u} ry={0.15 * u} fill={BLACK} opacity={0.16} />
        <path d={`M ${-1.02 * u} ${-0.05 * u} Q ${-1.12 * u} ${hip - 0.05 * u} ${-0.5 * u} ${hip} L ${0.5 * u} ${hip} Q ${1.12 * u} ${hip - 0.05 * u} ${1.02 * u} ${-0.05 * u} Q 0 ${0.08 * u} ${-1.02 * u} ${-0.05 * u} Z`} fill={ISO.water[1]} />
        <path d={`M ${0.1 * u} ${hip + 0.05 * u} Q ${0.7 * u} ${hip + 0.1 * u} ${1.02 * u} ${-0.05 * u} Q ${0.5 * u} ${0.02 * u} ${0.1 * u} ${-0.02 * u} Z`} fill={ISO.water[2]} opacity={0.55} />
        {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * 0.36 * u} cy={-0.06 * u} rx={0.26 * u} ry={0.12 * u} fill={G1} /><ellipse cx={sd * 0.33 * u} cy={-0.1 * u} rx={0.18 * u} ry={0.05 * u} fill={WHITE} opacity={0.7} /></g>)}
        <rect x={-bw} y={top + breath} width={bw * 2} height={0.95 * u} rx={0.32 * u} fill={tee[0]} />
        <rect x={bw * 0.2} y={top + breath} width={bw * 0.8} height={0.95 * u} rx={0.3 * u} fill={tee[1]} opacity={0.5} />
        <rect x={-bw * 0.72} y={top + 0.38 * u + breath} width={bw * 1.44} height={0.62 * u} rx={0.14 * u} fill={ISO.water[1]} />
        {[-1, 1].map((sd) => <g key={sd}><line x1={sd * bw * 0.6} y1={top + 0.42 * u + breath} x2={sd * bw * 0.75} y2={top + breath} stroke={ISO.water[1]} strokeWidth={0.12 * u} /><circle cx={sd * bw * 0.5} cy={top + 0.46 * u + breath} r={0.05 * u} fill={ISO.brass[2]} /></g>)}
        <g transform={`translate(0 ${top - 0.78 * u + breath})`}><Kepala H={H} f={f} rambut="cepak" blink={blinkAt(amb, 0.61)} amb={amb} /></g>
      </g>
      <Lengan sh={shL} t={hands[0]} u={u} c={tee} hand={false} />
      <Lengan sh={shR} t={hands[1]} u={u} c={tee} hand={false} />
    </g>
  );
};

/** A clipboard straight on, centred at (0, 0), `w` wide: a brown board, the clip, a sheet with rows and boxes; `tick` 0..1 draws a red tick in the
 *  first box (the mother marks "hiperaktif"). */
export const PapanJalan: React.FC<{ w: number; tick?: number }> = ({ w, tick = 0 }) => {
  const h = w * 1.35;
  return (
    <g>
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={w * 0.06} fill={ISO.soil[2]} />
      <rect x={-w * 0.42} y={-h * 0.4} width={w * 0.84} height={h * 0.86} rx={w * 0.02} fill={WHITE} />
      <rect x={-w * 0.2} y={-h / 2 - w * 0.05} width={w * 0.4} height={w * 0.16} rx={w * 0.04} fill={G3} />
      {[0, 1, 2, 3].map((r) => <g key={r}><rect x={-w * 0.34} y={-h * 0.28 + r * h * 0.18} width={w * 0.14} height={w * 0.14} rx={w * 0.02} fill="none" stroke={G2} strokeWidth={w * 0.025} /><rect x={-w * 0.12} y={-h * 0.25 + r * h * 0.18} width={w * 0.42} height={w * 0.06} rx={w * 0.03} fill={G3} /></g>)}
      {tick > 0 && <path d={`M ${-w * 0.36} ${-h * 0.22} l ${w * 0.07} ${w * 0.08} l ${w * 0.14 * Math.min(1, tick * 1.4)} ${-w * 0.2 * Math.min(1, tick * 1.4)}`} fill="none" stroke={ISO.organ[2]} strokeWidth={w * 0.06} strokeLinecap="round" strokeLinejoin="round" />}
    </g>
  );
};

/** The mother on her chair, the chair's feet at (x, y), head H px tall: dusty-pink hijab, navy dress, a clipboard on her lap held by the left hand;
 *  the right hand with a pencil goes to the clipboard when she ticks (`tulis` 0..1); `condong` leans her toward the boy (left); the chair behind. */
export const Ibu: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; tulis?: number; tick?: number; condong?: number }> = ({ x, y, H, f = {}, amb, tulis = 0, tick = 0, condong = 0 }) => {
  const u = H / 1.76, seat = y - 0.62 * u, top = seat - 0.95 * u, bw = 0.62 * u;
  const lean = -condong * 9;
  const board = { x: x - 0.05 * u, y: seat - 0.25 * u, w: 0.85 * u };
  const sh = { l: { x: x - 0.55 * u, y: top + 0.3 * u }, r: { x: x + 0.55 * u, y: top + 0.3 * u } };
  const hL = { x: board.x - board.w * 0.5, y: board.y + 0.1 * u };
  const hR = { x: lerp(board.x + board.w * 0.55, board.x - board.w * 0.15, tulis), y: lerp(board.y + 0.15 * u, board.y - 0.35 * u, tulis) };
  const dress: [string, string] = [ISO.water[2], G1];
  return (
    <g>
      {/* the chair: its back behind her, the seat, four legs */}
      <rect x={x - 0.75 * u} y={top - 0.1 * u} width={1.5 * u} height={1.1 * u} rx={0.12 * u} fill={ISO.soil[1]} />
      <rect x={x - 0.6 * u} y={top + 0.05 * u} width={1.2 * u} height={0.12 * u} rx={0.05 * u} fill={ISO.soil[2]} />
      {[-0.68, 0.6].map((q) => <rect key={q} x={x + q * u} y={seat} width={0.1 * u} height={0.62 * u} fill={ISO.soil[2]} />)}
      <rect x={x - 0.82 * u} y={seat - 0.06 * u} width={1.64 * u} height={0.16 * u} rx={0.06 * u} fill={ISO.soil[1]} />
      <g transform={`rotate(${lean} ${x} ${seat})`}>
        {/* her legs in the long dress, down from the seat, flat shoes */}
        {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.28 * u - 0.2 * u} y={seat - 0.05 * u} width={0.4 * u} height={0.62 * u} rx={0.14 * u} fill={dress[0]} /><ellipse cx={x + sd * 0.3 * u} cy={y - 0.04 * u} rx={0.2 * u} ry={0.09 * u} fill={G1} /></g>)}
        <rect x={x - bw} y={top} width={bw * 2} height={1.05 * u} rx={0.34 * u} fill={dress[0]} />
        <rect x={x + bw * 0.2} y={top} width={bw * 0.8} height={1.05 * u} rx={0.3 * u} fill={dress[1]} opacity={0.35} />
        <g transform={`translate(${x} ${top - 0.74 * u})`}><Kepala H={H} f={f} rambut="hijab" bulu blink={blinkAt(amb, 0.33)} amb={amb} /></g>
        <Lengan sh={sh.l} t={hL} u={u} c={dress} hand={false} />
        <Lengan sh={sh.r} t={hR} u={u} c={dress} hand={false} />
        <g transform={`translate(${board.x} ${board.y}) rotate(-8)`}><PapanJalan w={board.w} tick={tick} /></g>
        <Tangan at={hL} u={u} />
        <g><line x1={hR.x - 0.05 * u} y1={hR.y + 0.05 * u} x2={hR.x - 0.32 * u} y2={hR.y + 0.3 * u} stroke={ISO.brass[1]} strokeWidth={0.07 * u} strokeLinecap="round" /><Tangan at={hR} u={u} /></g>
      </g>
    </g>
  );
};

/** The researcher standing, feet at (x, y): white lab coat over a sky-blue shirt, round glasses, a side parting, a clipboard held at the chest (arms
 *  behind it, hands on its edges). `bisik` 0..1 bends him down toward the left to whisper. */
export const Peneliti: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; bisik?: number; tick?: number; tanpaPapan?: boolean }> = ({ x, y, H, f = {}, amb, bisik = 0, tick = 0, tanpaPapan }) => {
  const u = H / 1.76, legL = 0.8 * u, hip = -legL, top = hip - 1.05 * u, bw = 0.62 * u;
  const coat: [string, string] = [WHITE, G4];
  const sh = { l: { x: -0.55 * u, y: top + 0.3 * u }, r: { x: 0.55 * u, y: top + 0.3 * u } };
  const board = { x: 0, y: top + 0.62 * u, w: 0.8 * u };
  const hL = { x: board.x - board.w * 0.52, y: board.y }, hR = { x: board.x + board.w * 0.52, y: board.y + 0.05 * u };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={0.8 * u} ry={0.11 * u} fill={BLACK} opacity={0.16} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 0.26 * u - 0.15 * u} y={hip} width={0.3 * u} height={legL - 0.1 * u} rx={0.1 * u} fill={G2} /><rect x={sd * 0.26 * u - 0.2 * u} y={-0.18 * u} width={0.44 * u} height={0.2 * u} rx={0.08 * u} fill={G1} /></g>)}
      <g transform={`rotate(${-bisik * 14} 0 ${hip})`}>
        <path d={`M ${-bw} ${top + 0.3 * u} Q ${-bw} ${top} ${-bw * 0.5} ${top} L ${bw * 0.5} ${top} Q ${bw} ${top} ${bw} ${top + 0.3 * u} L ${bw * 1.08} ${hip + 0.35 * u} L ${-bw * 1.08} ${hip + 0.35 * u} Z`} fill={coat[0]} />
        <path d={`M ${bw * 0.25} ${top} L ${bw * 0.5} ${top} Q ${bw} ${top} ${bw} ${top + 0.3 * u} L ${bw * 1.08} ${hip + 0.35 * u} L ${bw * 0.3} ${hip + 0.35 * u} Z`} fill={coat[1]} opacity={0.7} />
        <path d={`M ${-bw * 0.32} ${top} L 0 ${top + 0.5 * u} L ${bw * 0.32} ${top} Z`} fill={ISO.water[0]} />
        <line x1={0} y1={top + 0.5 * u} x2={0} y2={hip + 0.35 * u} stroke={G3} strokeWidth={0.04 * u} />
        <g transform={`translate(0 ${top - 0.78 * u})`}><Kepala H={H} f={f} rambut="belah" kacamata blink={blinkAt(amb, 0.81)} amb={amb} /></g>
        <Lengan sh={sh.l} t={hL} u={u} c={coat} hand={false} />
        <Lengan sh={sh.r} t={hR} u={u} c={coat} hand={false} />
        {!tanpaPapan && <g transform={`translate(${board.x} ${board.y})`}><PapanJalan w={board.w} tick={tick} /></g>}
        <Tangan at={hL} u={u} /><Tangan at={hR} u={u} />
      </g>
    </g>
  );
};

/** A wrapped candy: an oval sweet with a stripe, its wrapper twisted at both ends; `c` its colour. */
export const Permen: React.FC<{ x: number; y: number; s: number; c: string; a?: number }> = ({ x, y, s, c, a = 0 }) => (
  <g transform={`translate(${x} ${y}) rotate(${a}) scale(${s})`}>
    {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * 22} 0 L ${sd * 40} -14 L ${sd * 36} 0 L ${sd * 40} 14 Z`} fill={c} opacity={0.85} />)}
    <ellipse rx={26} ry={17} fill={c} />
    <path d="M -10 -15 Q 4 0 -4 16" fill="none" stroke={WHITE} strokeWidth={5} opacity={0.8} />
  </g>
);
