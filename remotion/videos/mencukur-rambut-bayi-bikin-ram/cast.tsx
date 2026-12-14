/* The people of "Bayi digundul biar rambutnya tebal?", drawn new for this video (B43, B70) in the chibi build of B131: a big round head on a small
   rounded body, no neck, one-stick arms with round hands, short legs, dot eyes with a glint, blush. Each look fits the role (B131 e):
   - the baby, about eight months: a round head with fine fuzz (or shaved bald, or grown thick), a yellow romper with a duck-free plain pocket;
   - his father: thick wavy hair (the "bawaan"), a teal polo shirt, khaki trousers;
   - the five men of the 1970 study, in shorts, one leg shaved: a short afro and an orange tee; a straight fringe and a lilac tee; a top knot and a
     grey tank top; bald on top with side hair, a grey moustache (the one older man, B124) and a brown tee; slicked-back hair, square glasses and a
     navy polo;
   - the researcher: messy hair, a mustard cardigan over a white shirt, a magnifier held in both hands.
   No hijab, no party hat, no bowl cut, no side parting of the permen video; no curly boy of the baca video. Flat, two tones per part, no outlines,
   tokens only, light from the top left. Seen straight on. A held thing hides the arms; only the hands come in front, on its edges (B135, B152 e). */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, ISO, SKIN_A, SKIN_B, WHITE, YELLOW } from "../../src/design/index.ts";
import { TAU, hash, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Rambut = "gundul" | "halus" | "lebat" | "ombak" | "afro" | "poni" | "konde" | "botak" | "klimis" | "acak";
export type Wajah = { mulut?: "senyum" | "datar" | "o" | "tawa" | "manyun"; mata?: "buka" | "pejam" | "bulat" | "sipit"; alis?: number; lirik?: number; liriky?: number; tilt?: number };

/** A blink on the loop phase, its own phase per person; never on a face's action word (B152 d: checked on the stills). */
export const blinkAt = (amb: number, seed: number) => (amb * 31.96 * 0.29 + seed) % 1 < 0.032;

/** A head straight on, its centre at (0, 0), H px tall. `tumbuh` 0..1 grows the baby's hair from bald to thick; `kumis` a moustache; `kacamata`
 *  square glasses. */
export const Kepala: React.FC<{ H: number; f?: Wajah; rambut: Rambut; blink?: boolean; amb?: number; kumis?: boolean; kacamata?: boolean; tumbuh?: number; bayi?: boolean }> = ({ H, f = {}, rambut, blink, amb = 0, kumis, kacamata, tumbuh = 1, bayi }) => {
  const R = H / 2, rx = R * (bayi ? 1.1 : 1.0), er = R * (bayi ? 0.15 : 0.12), lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.09, alis = f.alis ?? 0;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka";
  const eyeY = bayi ? R * 0.2 : R * 0.1;
  return (
    <g transform={`rotate(${f.tilt ?? 0})`}>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * rx * 0.97} cy={eyeY + R * 0.04} rx={R * 0.15} ry={R * 0.2} fill={SKIN_B} />)}
      <ellipse rx={rx} ry={R} fill={SKIN_B} />
      <ellipse cx={-R * 0.05} cy={-R * 0.04} rx={rx * 0.92} ry={R * 0.93} fill={SKIN_A} />
      {rambut === "gundul" && <ellipse cx={-rx * 0.35} cy={-R * 0.6} rx={rx * 0.28} ry={R * 0.13} fill={WHITE} opacity={0.35} transform={`rotate(-20 ${-rx * 0.35} ${-R * 0.6})`} />}
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * R * 0.38} ${eyeY})`}>
          {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.8} ry={er} fill={BLACK} /><circle cx={lx - er * 0.3} cy={ly - er * 0.38} r={er * 0.32} fill={WHITE} /></>}
          {mata === "bulat" && <><circle cx={lx} cy={ly} r={er * 1.15} fill={BLACK} /><circle cx={lx - er * 0.38} cy={ly - er * 0.42} r={er * 0.42} fill={WHITE} /><circle cx={lx + er * 0.36} cy={ly + er * 0.36} r={er * 0.18} fill={WHITE} /></>}
          {mata === "sipit" && <path d={`M ${-er} ${er * 0.15} Q 0 ${-er * 0.6} ${er} ${er * 0.15}`} fill="none" stroke={BLACK} strokeWidth={er * 0.4} strokeLinecap="round" />}
          {mata === "pejam" && <path d={`M ${-er} 0 Q 0 ${er * 0.7} ${er} 0`} fill="none" stroke={BLACK} strokeWidth={er * 0.4} strokeLinecap="round" />}
          {!bayi && <path d={`M ${-R * 0.15} ${-R * 0.24 - alis * R * 0.07} L ${R * 0.15} ${-R * 0.26 - alis * R * 0.05}`} stroke={G1} strokeWidth={R * 0.075} strokeLinecap="round" transform={`rotate(${sd * alis * -10} 0 ${-R * 0.25})`} />}
          <ellipse cx={sd * R * 0.12} cy={R * 0.3} rx={R * (bayi ? 0.15 : 0.11)} ry={R * 0.07} fill={BLUSH} opacity={bayi ? 0.6 : 0.45} />
        </g>
      ))}
      {kacamata && <g fill="none" stroke={G1} strokeWidth={R * 0.055}>{[-1, 1].map((sd) => <rect key={sd} x={sd * R * 0.38 - R * 0.2} y={eyeY - R * 0.16} width={R * 0.4} height={R * 0.3} rx={R * 0.05} />)}<line x1={-R * 0.18} y1={eyeY - R * 0.04} x2={R * 0.18} y2={eyeY - R * 0.04} /></g>}
      <ellipse cx={0} cy={eyeY + R * 0.18} rx={R * 0.06} ry={R * 0.045} fill={SKIN_B} />
      <g transform={`translate(0 ${eyeY + R * 0.42})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.14} 0 Q 0 ${R * 0.12} ${R * 0.14} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.055} strokeLinecap="round" />}
        {f.mulut === "datar" && <rect x={-R * 0.09} y={-R * 0.02} width={R * 0.18} height={R * 0.045} rx={R * 0.02} fill={BLACK} />}
        {f.mulut === "o" && <ellipse rx={R * 0.07} ry={R * 0.09} fill={G1} />}
        {f.mulut === "manyun" && <ellipse rx={R * 0.06} ry={R * 0.05} fill={ISO.organ[1]} />}
        {f.mulut === "tawa" && <g><path d={`M ${-R * 0.2} ${-R * 0.04} Q 0 ${R * 0.3} ${R * 0.2} ${-R * 0.04} Z`} fill={G1} /><ellipse cx={0} cy={R * 0.12} rx={R * 0.09} ry={R * 0.045} fill={ISO.organ[1]} /></g>}
      </g>
      {kumis && <path d={`M ${-R * 0.26} ${eyeY + R * 0.36} Q ${-R * 0.12} ${eyeY + R * 0.22} 0 ${eyeY + R * 0.32} Q ${R * 0.12} ${eyeY + R * 0.22} ${R * 0.26} ${eyeY + R * 0.36} Q 0 ${eyeY + R * 0.42} ${-R * 0.26} ${eyeY + R * 0.36} Z`} fill={G3} />}
      {/* the hair of the role, over the face */}
      {rambut === "halus" && Array.from({ length: 34 }, (_, i) => { const a = -Math.PI * (0.08 + 0.84 * hash(i + 3)), rr = 0.78 + hash(i + 9) * 0.18; return <line key={i} x1={Math.cos(a) * rx * rr} y1={Math.sin(a) * R * rr} x2={Math.cos(a) * rx * (rr + 0.08 * tumbuh)} y2={Math.sin(a) * R * (rr + 0.08 * tumbuh)} stroke={G2} strokeWidth={R * 0.025} strokeLinecap="round" opacity={0.7} />; })}
      {rambut === "lebat" && <g>
        <path d={`M ${-rx * 0.96} ${-R * 0.05} Q ${-rx * 1.05} ${-R * (0.9 + 0.2 * tumbuh)} 0 ${-R * (1.0 + 0.14 * tumbuh)} Q ${rx * 1.05} ${-R * (0.9 + 0.2 * tumbuh)} ${rx * 0.96} ${-R * 0.05} Q ${rx * 0.7} ${-R * 0.5} 0 ${-R * 0.52} Q ${-rx * 0.7} ${-R * 0.5} ${-rx * 0.96} ${-R * 0.05} Z`} fill={G1} opacity={Math.min(1, tumbuh * 1.4)} />
        {Array.from({ length: 9 }, (_, i) => { const a = -Math.PI * (0.1 + 0.8 * i / 8), bx = Math.cos(a) * rx * 0.95, by = Math.sin(a) * R * (0.98 + 0.12 * tumbuh); return <circle key={i} cx={bx} cy={by} r={R * 0.16 * tumbuh} fill={G1} />; })}
        <path d={`M ${-rx * 0.2} ${-R * (1.04 + 0.14 * tumbuh)} q ${R * 0.14} ${-R * 0.3 * tumbuh} ${R * 0.3} ${-R * 0.1 * tumbuh}`} fill="none" stroke={G1} strokeWidth={R * 0.07} strokeLinecap="round" opacity={tumbuh} />
      </g>}
      {rambut === "ombak" && <g>
        <path d={`M ${-rx * 1.02} ${R * 0.05} Q ${-rx * 1.12} ${-R * 1.2} 0 ${-R * 1.18} Q ${rx * 1.12} ${-R * 1.2} ${rx * 1.02} ${R * 0.05} Q ${rx * 0.9} ${-R * 0.42} ${rx * 0.4} ${-R * 0.5} Q ${rx * 0.1} ${-R * 0.34} ${-rx * 0.2} ${-R * 0.52} Q ${-rx * 0.6} ${-R * 0.36} ${-rx * 0.86} ${-R * 0.44} Q ${-rx * 0.98} ${-R * 0.2} ${-rx * 1.02} ${R * 0.05} Z`} fill={G1} />
        {[-0.5, 0, 0.5].map((q, i) => <path key={i} d={`M ${q * rx - R * 0.2} ${-R * 0.9} q ${R * 0.12} ${-R * 0.14} ${R * 0.24} 0 t ${R * 0.24} 0`} fill="none" stroke={G2} strokeWidth={R * 0.05} strokeLinecap="round" />)}
      </g>}
      {rambut === "afro" && <g>{Array.from({ length: 13 }, (_, i) => { const a = -Math.PI * (0.02 + 0.96 * i / 12); return <circle key={i} cx={Math.cos(a) * rx * 0.92} cy={Math.sin(a) * R * 0.92 - R * 0.06} r={R * 0.26} fill={G1} />; })}<ellipse cx={0} cy={-R * 0.62} rx={rx * 0.8} ry={R * 0.38} fill={G1} /></g>}
      {rambut === "poni" && <path d={`M ${-rx * 1.0} ${R * 0.0} Q ${-rx * 1.06} ${-R * 1.1} 0 ${-R * 1.08} Q ${rx * 1.06} ${-R * 1.1} ${rx * 1.0} ${R * 0.0} L ${rx * 0.86} ${-R * 0.3} L ${rx * 0.5} ${-R * 0.36} L ${rx * 0.4} ${-R * 0.26} L ${0} ${-R * 0.36} L ${-rx * 0.2} ${-R * 0.26} L ${-rx * 0.5} ${-R * 0.36} L ${-rx * 0.86} ${-R * 0.3} Z`} fill={ISO.soil[2]} />}
      {rambut === "konde" && <g><path d={`M ${-rx * 0.98} ${-R * 0.1} Q ${-rx * 1.02} ${-R * 1.02} 0 ${-R * 1.02} Q ${rx * 1.02} ${-R * 1.02} ${rx * 0.98} ${-R * 0.1} Q ${rx * 0.8} ${-R * 0.6} 0 ${-R * 0.64} Q ${-rx * 0.8} ${-R * 0.6} ${-rx * 0.98} ${-R * 0.1} Z`} fill={G1} /><circle cx={R * 0.05} cy={-R * 1.18} r={R * 0.26} fill={G1} /><rect x={-R * 0.16} y={-R * 1.02} width={R * 0.42} height={R * 0.08} rx={R * 0.04} fill={ISO.organ[2]} /></g>}
      {rambut === "botak" && [-1, 1].map((sd) => <path key={sd} d={`M ${sd * rx * 1.0} ${R * 0.08} Q ${sd * rx * 1.08} ${-R * 0.5} ${sd * rx * 0.7} ${-R * 0.72} L ${sd * rx * 0.62} ${-R * 0.5} Q ${sd * rx * 0.86} ${-R * 0.3} ${sd * rx * 0.86} ${R * 0.08} Z`} fill={G3} />)}
      {rambut === "klimis" && <g><path d={`M ${-rx * 0.98} ${-R * 0.02} Q ${-rx * 1.04} ${-R * 1.06} 0 ${-R * 1.08} Q ${rx * 1.04} ${-R * 1.06} ${rx * 0.98} ${-R * 0.02} Q ${rx * 0.86} ${-R * 0.66} 0 ${-R * 0.7} Q ${-rx * 0.86} ${-R * 0.66} ${-rx * 0.98} ${-R * 0.02} Z`} fill={G1} />{[-0.4, 0, 0.4].map((q) => <path key={q} d={`M ${q * rx} ${-R * 0.72} Q ${q * rx + R * 0.1} ${-R * 0.92} ${q * rx + R * 0.05} ${-R * 1.04}`} fill="none" stroke={G2} strokeWidth={R * 0.04} />)}</g>}
      {rambut === "acak" && <g><path d={`M ${-rx * 1.0} ${-R * 0.02} Q ${-rx * 1.06} ${-R * 1.04} 0 ${-R * 1.06} Q ${rx * 1.06} ${-R * 1.04} ${rx * 1.0} ${-R * 0.02} Q ${rx * 0.8} ${-R * 0.56} 0 ${-R * 0.58} Q ${-rx * 0.8} ${-R * 0.56} ${-rx * 1.0} ${-R * 0.02} Z`} fill={ISO.soil[2]} />{Array.from({ length: 6 }, (_, i) => { const a = -Math.PI * (0.18 + 0.64 * i / 5), bx = Math.cos(a) * rx, by = Math.sin(a) * R; return <path key={i} d={`M ${bx - R * 0.12} ${by + R * 0.06} Q ${bx + Math.cos(a + 0.6) * R * 0.3} ${by + Math.sin(a + 0.6) * R * 0.3 + Math.sin(amb * TAU * 6 + i) * R * 0.02} ${bx + R * 0.12} ${by + R * 0.06} Z`} fill={ISO.soil[2]} />; })}</g>}
    </g>
  );
};

/** One stick arm (B131 c): straight from the shoulder toward `t`, its length kept between 0.5u and 1.1u, the sleeve colour; `hand` adds the hand. */
export const Lengan: React.FC<{ sh: P; t: P; u: number; c: [string, string]; hand?: boolean; kulit?: boolean }> = ({ sh, t, u, c, hand = true, kulit }) => {
  const dx = t.x - sh.x, dy = t.y - sh.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.1 * u, Math.max(0.5 * u, d));
  const h = { x: sh.x + (dx / d) * len, y: sh.y + (dy / d) * len }, m = { x: sh.x + (dx / d) * len * 0.42, y: sh.y + (dy / d) * len * 0.42 };
  return (
    <g strokeLinecap="round">
      <line x1={sh.x} y1={sh.y} x2={h.x} y2={h.y} stroke={kulit ? SKIN_A : c[0]} strokeWidth={0.28 * u} />
      {kulit && <line x1={sh.x} y1={sh.y} x2={m.x} y2={m.y} stroke={c[0]} strokeWidth={0.32 * u} />}
      <line x1={sh.x + 0.05 * u} y1={sh.y + 0.04 * u} x2={(kulit ? m : h).x + 0.05 * u} y2={(kulit ? m : h).y + 0.04 * u} stroke={c[1]} strokeWidth={0.09 * u} opacity={0.6} />
      {hand && <Tangan at={h} u={u} />}
    </g>
  );
};
/** A hand: a round palm with four short fingers toward `dir` (degrees), so it reads as a hand and not a ball (B166). */
export const Tangan: React.FC<{ at: P; u: number; dir?: number }> = ({ at: h, u, dir = 90 }) => (
  <g transform={`translate(${h.x} ${h.y}) rotate(${dir - 90})`}>
    {[-1.5, -0.5, 0.5, 1.5].map((q) => <rect key={q} x={q * 0.075 * u - 0.035 * u} y={0.04 * u} width={0.07 * u} height={0.16 * u} rx={0.035 * u} fill={SKIN_A} />)}
    <circle r={0.16 * u} fill={SKIN_A} /><circle cx={0.04 * u} cy={0.05 * u} r={0.09 * u} fill={SKIN_B} opacity={0.4} />
  </g>
);

/** A safety razor straight on, its head centred at (0, 0), `w` wide: a grey head with the blade edge, a ridged handle down from it. */
export const Pisau: React.FC<{ w: number; a?: number }> = ({ w, a = 0 }) => (
  <g transform={`rotate(${a})`}>
    <rect x={-w * 0.08} y={0} width={w * 0.16} height={w * 0.95} rx={w * 0.06} fill={ISO.water[2]} />
    {[0.3, 0.45, 0.6, 0.75].map((q) => <rect key={q} x={-w * 0.09} y={w * q} width={w * 0.18} height={w * 0.04} rx={w * 0.02} fill={ISO.water[1]} />)}
    <rect x={-w / 2} y={-w * 0.16} width={w} height={w * 0.2} rx={w * 0.05} fill={ISO.metal[1]} />
    <rect x={-w / 2} y={-w * 0.16} width={w} height={w * 0.06} rx={w * 0.03} fill={ISO.metal[0]} />
    <rect x={-w * 0.48} y={-w * 0.21} width={w * 0.96} height={w * 0.05} fill={ISO.metal[2]} />
  </g>
);

/** The baby sitting, his seat at (x, y), head H px tall: a round body in a yellow romper, stubby arms reaching toward `hands`, legs out in front.
 *  `rambut` and `tumbuh` set the hair. Drawn on the father's lap or alone. */
export const Bayi: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; rambut?: Rambut; tumbuh?: number; hands?: [P, P]; seed?: number }> = ({ x, y, H, f = {}, amb, rambut = "lebat", tumbuh = 1, hands, seed = 0.4 }) => {
  const u = H / 1.4, bob = Math.sin(amb * TAU * 14 + seed * 5) * 0.03 * u;
  const top = y - 0.95 * u + bob;
  const romper: [string, string] = [YELLOW, ISO.sun[2]];
  const shL = { x: x - 0.42 * u, y: top + 0.25 * u }, shR = { x: x + 0.42 * u, y: top + 0.25 * u };
  const hs = hands ?? [{ x: x - 0.75 * u, y: top + 0.6 * u + Math.sin(amb * TAU * 11) * 0.12 * u }, { x: x + 0.78 * u, y: top + 0.35 * u + Math.cos(amb * TAU * 9) * 0.14 * u }];
  return (
    <g>
      {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.3 * u - 0.18 * u} y={y - 0.25 * u} width={0.36 * u} height={0.5 * u} rx={0.17 * u} fill={romper[0]} /><ellipse cx={x + sd * 0.32 * u} cy={y + 0.24 * u} rx={0.17 * u} ry={0.13 * u} fill={SKIN_A} /></g>)}
      <ellipse cx={x} cy={top + 0.55 * u} rx={0.6 * u} ry={0.62 * u} fill={romper[0]} />
      <ellipse cx={x + 0.18 * u} cy={top + 0.6 * u} rx={0.36 * u} ry={0.5 * u} fill={romper[1]} opacity={0.35} />
      <rect x={x - 0.2 * u} y={top + 0.55 * u} width={0.4 * u} height={0.26 * u} rx={0.08 * u} fill={WHITE} opacity={0.8} />
      {[shL, shR].map((sh, i) => <Lengan key={i} sh={sh} t={hs[i]} u={u * 0.75} c={romper} kulit />)}
      <g transform={`translate(${x} ${top - 0.42 * u})`}><Kepala H={H} f={f} rambut={rambut} tumbuh={tumbuh} bayi blink={blinkAt(amb, seed)} amb={amb} /></g>
    </g>
  );
};

/** One of the five men, sitting on the lab bench, his seat at (x, y), head H px tall, in shorts: his right leg (on the viewer's left) is the one he
 *  shaves, its hairs `tumbuh` long (0..1); the left leg keeps its hair. `cukur` 0..1 runs his razor down the shaved shin (his hand holds it); else
 *  his hands rest on his knees. */
export type Pria = { rambut: Rambut; kaos: [string, string]; celana: string; kumis?: boolean; kacamata?: boolean; kerah?: boolean; tanpaLengan?: boolean };
export const PRIA: Pria[] = [
  { rambut: "afro", kaos: [ISO.organ[0], ISO.organ[1]], celana: ISO.water[2] },
  { rambut: "poni", kaos: [ISO.brain[1], ISO.brain[2]], celana: G2 },
  { rambut: "konde", kaos: [G3, G2], celana: ISO.leaf[2], tanpaLengan: true },
  { rambut: "botak", kaos: [ISO.soil[1], ISO.soil[2]], celana: G1, kumis: true },
  { rambut: "klimis", kaos: [ISO.water[1], ISO.water[2]], celana: ISO.soil[1], kacamata: true, kerah: true },
];
/** The hairs on a shin: n short strokes from the shin's edge, `len` px long, leaning down. */
export const BuluKaki: React.FC<{ x: number; y: number; w: number; h: number; len: number; seed: number; stroke?: number }> = ({ x, y, w, h, len, seed, stroke = 3 }) => (
  <g stroke={G1} strokeWidth={stroke} strokeLinecap="round">
    {len > 0.5 && Array.from({ length: 16 }, (_, i) => { const px = x + hash(i + seed * 7) * w, py = y + 8 + hash(i + seed * 13 + 3) * (h - 16); return <line key={i} x1={px} y1={py} x2={px + len * 0.45} y2={py + len} />; })}
  </g>
);
export const PriaDuduk: React.FC<{ x: number; y: number; H: number; p: Pria; f?: Wajah; amb: number; seed: number; tumbuh: number; cukur?: number }> = ({ x, y, H, p, f = {}, amb, seed, tumbuh, cukur }) => {
  const u = H / 1.7, top = y - 1.05 * u, bw = 0.6 * u, shinX = [x - 0.32 * u, x + 0.32 * u], shinW = 0.3 * u, knee = y + 0.12 * u, foot = y + 0.95 * u;
  const breath = Math.sin(amb * TAU * 9 + seed * 4) * 0.015 * u;
  const sh = { l: { x: x - 0.55 * u, y: top + 0.25 * u + breath }, r: { x: x + 0.55 * u, y: top + 0.25 * u + breath } };
  const cuts = cukur !== undefined;
  const razorY = lerp(knee + 0.08 * u, foot - 0.2 * u, cukur ?? 0);
  const hL = cuts ? { x: shinX[0] + shinW * 0.5 + 0.1 * u, y: razorY + 0.2 * u } : { x: shinX[0], y: knee - 0.02 * u };
  const hR = { x: shinX[1] + 0.05 * u, y: knee - 0.02 * u };
  return (
    <g>
      {/* thighs toward us (foreshortened), shins down, sandals */}
      {[0, 1].map((i) => <g key={i}>
        <rect x={shinX[i] - shinW / 2} y={knee} width={shinW} height={foot - knee} rx={shinW * 0.4} fill={SKIN_A} />
        <rect x={shinX[i] + shinW * 0.12} y={knee} width={shinW * 0.38} height={foot - knee} rx={shinW * 0.2} fill={SKIN_B} opacity={0.4} />
        <BuluKaki x={shinX[i] - shinW / 2 + 4} y={knee + 0.08 * u} w={shinW - 12} h={foot - knee - 0.2 * u} len={(i === 0 ? tumbuh : 1) * 0.22 * u} seed={seed * 10 + i} stroke={Math.max(3, 0.04 * u)} />
        <ellipse cx={shinX[i]} cy={foot + 0.04 * u} rx={0.24 * u} ry={0.09 * u} fill={i ? ISO.water[2] : ISO.water[2]} />
        <rect x={shinX[i] - 0.2 * u} y={foot - 0.03 * u} width={0.4 * u} height={0.05 * u} rx={0.02 * u} fill={ISO.water[1]} />
      </g>)}
      <rect x={x - bw * 1.05} y={y - 0.2 * u} width={bw * 2.1} height={0.38 * u} rx={0.14 * u} fill={p.celana} />
      <rect x={x - bw} y={top + breath} width={bw * 2} height={0.95 * u} rx={0.3 * u} fill={p.kaos[0]} />
      <rect x={x + bw * 0.2} y={top + breath} width={bw * 0.8} height={0.95 * u} rx={0.28 * u} fill={p.kaos[1]} opacity={0.5} />
      {p.kerah && <path d={`M ${x - 0.25 * u} ${top + breath} L ${x} ${top + 0.18 * u + breath} L ${x + 0.25 * u} ${top + breath} Z`} fill={WHITE} />}
      <g transform={`translate(${x} ${top - 0.74 * u + breath})`}><Kepala H={H} f={f} rambut={p.rambut} kumis={p.kumis} kacamata={p.kacamata} blink={blinkAt(amb, seed)} amb={amb + seed} /></g>
      <Lengan sh={sh.l} t={hL} u={u} c={p.kaos} hand={!cuts} kulit={!p.tanpaLengan} />
      <Lengan sh={sh.r} t={hR} u={u} c={p.kaos} kulit={!p.tanpaLengan} />
      {cuts && <g><g transform={`translate(${shinX[0] + shinW * 0.5 + 0.02 * u} ${razorY}) rotate(-90)`}><Pisau w={0.3 * u} /></g><Tangan at={hL} u={u} dir={180} /></g>}
    </g>
  );
};

/** The researcher standing, feet at (x, y): messy hair, a mustard cardigan over a white shirt, dark trousers; a big magnifier held up in both hands
 *  (arms behind its rim, hands on the rim's sides). `angkat` 0..1 lifts it to his eye. */
export const Peneliti: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; angkat?: number }> = ({ x, y, H, f = {}, amb, angkat = 0 }) => {
  const u = H / 1.76, legL = 0.8 * u, hip = -legL, top = hip - 1.0 * u, bw = 0.62 * u;
  const cardi: [string, string] = [ISO.brass[0], ISO.brass[1]];
  const lens = { x: lerp(0.15 * u, 0.55 * u, angkat), y: lerp(top + 0.55 * u, top - 0.62 * u, angkat), r: 0.42 * u };
  const sh = { l: { x: -0.55 * u, y: top + 0.28 * u }, r: { x: 0.55 * u, y: top + 0.28 * u } };
  const hL = { x: lens.x - lens.r * 0.72, y: lens.y + lens.r * 0.72 }, hR = { x: lens.x + lens.r * 0.2, y: lens.y + lens.r * 1.5 };
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse cx={0} cy={4} rx={0.8 * u} ry={0.11 * u} fill={BLACK} opacity={0.16} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={sd * 0.26 * u - 0.15 * u} y={hip} width={0.3 * u} height={legL - 0.1 * u} rx={0.1 * u} fill={G1} /><rect x={sd * 0.26 * u - 0.2 * u} y={-0.18 * u} width={0.44 * u} height={0.2 * u} rx={0.08 * u} fill={ISO.soil[2]} /></g>)}
      <rect x={-bw * 0.5} y={top} width={bw} height={1.1 * u} rx={0.2 * u} fill={WHITE} />
      {[-1, 1].map((sd) => <path key={sd} d={`M ${sd * bw * 0.25} ${top} L ${sd * bw * 0.6} ${top} Q ${sd * bw} ${top} ${sd * bw} ${top + 0.3 * u} L ${sd * bw * 1.02} ${hip + 0.15 * u} L ${sd * bw * 0.2} ${hip + 0.15 * u} Z`} fill={sd < 0 ? cardi[0] : cardi[1]} />)}
      {[0.35, 0.6, 0.85].map((q) => <circle key={q} cx={-bw * 0.28} cy={top + q * u} r={0.04 * u} fill={ISO.soil[2]} />)}
      <g transform={`translate(0 ${top - 0.78 * u})`}><Kepala H={H} f={f} rambut="acak" blink={blinkAt(amb, 0.73)} amb={amb} /></g>
      <Lengan sh={sh.l} t={hL} u={u} c={cardi} hand={false} />
      <Lengan sh={sh.r} t={hR} u={u} c={cardi} hand={false} />
      <line x1={lens.x} y1={lens.y + lens.r} x2={lens.x + 0.1 * u} y2={lens.y + lens.r * 1.75} stroke={ISO.soil[2]} strokeWidth={0.14 * u} strokeLinecap="round" />
      <circle cx={lens.x} cy={lens.y} r={lens.r} fill={ISO.water[0]} opacity={0.35} />
      <circle cx={lens.x} cy={lens.y} r={lens.r} fill="none" stroke={G1} strokeWidth={0.09 * u} />
      <path d={`M ${lens.x - lens.r * 0.55} ${lens.y - lens.r * 0.2} Q ${lens.x - lens.r * 0.45} ${lens.y - lens.r * 0.55} ${lens.x - lens.r * 0.1} ${lens.y - lens.r * 0.62}`} fill="none" stroke={WHITE} strokeWidth={0.06 * u} strokeLinecap="round" />
      <Tangan at={hL} u={u} dir={20} /><Tangan at={hR} u={u} dir={-80} />
    </g>
  );
};

/** The father sitting, his seat at (x, y), head H px tall: thick wavy hair, a teal polo, khaki trousers. His left hand rests on his knee; his right
 *  arm reaches to `raih` (the baby's near shoulder): that hand is drawn by the caller after the baby (`TanganAyah`, B152 e). */
export const Ayah: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; raih: P }> = ({ x, y, H, f = {}, amb, raih }) => {
  const u = H / 1.7, top = y - 1.1 * u, bw = 0.66 * u;
  const polo: [string, string] = [ISO.leaf[1], ISO.leaf[2]];
  const breath = Math.sin(amb * TAU * 8) * 0.015 * u;
  const knee = { x: x - 0.4 * u, y: y - 0.12 * u };
  return (
    <g>
      {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.34 * u - 0.2 * u} y={y - 0.1 * u} width={0.4 * u} height={0.9 * u} rx={0.14 * u} fill={ISO.sand[1]} /><ellipse cx={x + sd * 0.36 * u} cy={y + 0.82 * u} rx={0.26 * u} ry={0.1 * u} fill={G1} /></g>)}
      <rect x={x - bw * 1.05} y={y - 0.24 * u} width={bw * 2.1} height={0.36 * u} rx={0.14 * u} fill={ISO.sand[1]} />
      <rect x={x - bw} y={top + breath} width={bw * 2} height={1.0 * u} rx={0.32 * u} fill={polo[0]} />
      <rect x={x + bw * 0.2} y={top + breath} width={bw * 0.8} height={1.0 * u} rx={0.3 * u} fill={polo[1]} opacity={0.5} />
      <path d={`M ${x - 0.26 * u} ${top + breath} L ${x - 0.05 * u} ${top + 0.2 * u + breath} L ${x - 0.05 * u} ${top + breath} Z M ${x + 0.26 * u} ${top + breath} L ${x + 0.05 * u} ${top + 0.2 * u + breath} L ${x + 0.05 * u} ${top + breath} Z`} fill={polo[1]} />
      <g transform={`translate(${x} ${top - 0.76 * u + breath})`}><Kepala H={H} f={f} rambut="ombak" blink={blinkAt(amb, 0.21)} amb={amb} /></g>
      <Lengan sh={{ x: x - 0.6 * u, y: top + 0.28 * u + breath }} t={knee} u={u} c={polo} kulit />
      <Lengan sh={{ x: x + 0.6 * u, y: top + 0.28 * u + breath }} t={raih} u={u} c={polo} hand={false} kulit />
    </g>
  );
};
/** The father's right hand on the baby's shoulder, drawn after the baby (B152 e). */
export const TanganAyah: React.FC<{ H: number; at: P }> = ({ H, at }) => <Tangan at={at} u={H / 1.7} dir={150} />;
