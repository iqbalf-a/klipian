/* The people and things of "Habis makan langsung berenang?", drawn new for this video (B43, B70) in the chibi build of B131.
   - the boy, about nine: a round head of tight curls, blue swim goggles pushed up on his forehead, orange swim trunks with a white side stripe;
   - the swimmer at the lane end, a young man: a buzz cut, a darker skin tone, navy trunks, a white swim cap in his hand is left out (no props he
     does not use); he sits on the edge holding his calf.
   Eyes are white ovals with round black pupils, thick short brows, a small curved nose: a face row of its own. Hands are mittens (palm and
   thumb). A drumstick, a swim ring, an hourglass. Tokens only. */
import React from "react";
import { BLACK, BLUSH, G1, G2, ISO, SKIN_A, SKIN_B, SKIN_TONES, WHITE } from "../../src/design/index.ts";
import { TAU, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "kunyah" | "meringis" | "o" | "ragu" | "lega"; mata?: "buka" | "pejam" | "sipit"; lirik?: number; liriky?: number; alis?: number };
const KULIT_PRIA = SKIN_TONES[1];

/** A head of height H centred at (0, 0): `rambut` keriting (the boy) or cepak (the swimmer); `kacamata` puts the goggles on the forehead;
 *  `basah` darkens the hair (wet). */
export const Kepala: React.FC<{ H: number; f?: Wajah; rambut: "keriting" | "cepak"; kacamata?: boolean; pria?: boolean; blink?: boolean }> = ({ H, f = {}, rambut, kacamata, pria, blink }) => {
  const R = H / 2, skin = pria ? KULIT_PRIA[0] : SKIN_A, shade = pria ? KULIT_PRIA[1] : SKIN_B;
  const mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka", lx = (f.lirik ?? 0) * R * 0.06, ly = (f.liriky ?? 0) * R * 0.05, al = f.alis ?? 0;
  const ey = R * 0.1, ex = R * 0.36, er = R * 0.17;
  return (
    <g>
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * R * 0.97} cy={ey + R * 0.08} rx={R * 0.14} ry={R * 0.19} fill={shade} />)}
      <ellipse rx={R} ry={R * 0.98} fill={shade} />
      <ellipse cx={-R * 0.04} cy={-R * 0.03} rx={R * 0.93} ry={R * 0.92} fill={skin} />
      {[-1, 1].map((sd) => (
        <g key={sd} transform={`translate(${sd * ex} ${ey})`}>
          {mata === "buka" && <><ellipse rx={er * 0.85} ry={er} fill={WHITE} /><circle cx={lx} cy={ly} r={er * 0.55} fill={BLACK} /><circle cx={lx - er * 0.2} cy={ly - er * 0.22} r={er * 0.18} fill={WHITE} /></>}
          {mata === "sipit" && <><ellipse rx={er * 0.85} ry={er * 0.45} fill={WHITE} /><circle cx={lx} cy={0} r={er * 0.4} fill={BLACK} /></>}
          {mata === "pejam" && <path d={`M ${-er * 0.8} 0 Q 0 ${er * 0.6} ${er * 0.8} 0`} fill="none" stroke={BLACK} strokeWidth={er * 0.3} strokeLinecap="round" />}
          <rect x={-er * 0.9} y={-er * 1.75 - al * er * 0.5} width={er * 1.8} height={er * 0.42} rx={er * 0.2} fill={G1} transform={`rotate(${sd * (f.mulut === "meringis" ? 16 : f.mulut === "ragu" ? (sd < 0 ? -14 : 6) : 0)})`} />
        </g>
      ))}
      <path d={`M ${-R * 0.04} ${ey + R * 0.2} q ${R * 0.09} ${R * 0.05} 0 ${R * 0.1}`} fill="none" stroke={shade} strokeWidth={R * 0.05} strokeLinecap="round" />
      {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * R * 0.56} cy={ey + R * 0.3} rx={R * 0.13} ry={R * 0.07} fill={BLUSH} opacity={0.5} />)}
      <g transform={`translate(0 ${ey + R * 0.48})`}>
        {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.2} 0 Q 0 ${R * 0.2} ${R * 0.2} 0 Z`} fill={G1} />}
        {f.mulut === "lega" && <path d={`M ${-R * 0.16} 0 Q 0 ${R * 0.12} ${R * 0.16} 0`} fill="none" stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "kunyah" && <g><ellipse cx={R * 0.32} cy={-R * 0.08} rx={R * 0.2} ry={R * 0.16} fill={skin} /><rect x={-R * 0.08} y={-R * 0.02} width={R * 0.2} height={R * 0.06} rx={R * 0.03} fill={G1} /></g>}
        {f.mulut === "o" && <ellipse rx={R * 0.09} ry={R * 0.12} fill={G1} />}
        {f.mulut === "ragu" && <path d={`M ${-R * 0.14} ${R * 0.03} L ${R * 0.16} ${-R * 0.03}`} stroke={G1} strokeWidth={R * 0.06} strokeLinecap="round" />}
        {f.mulut === "meringis" && <g><rect x={-R * 0.22} y={-R * 0.08} width={R * 0.44} height={R * 0.16} rx={R * 0.06} fill={G1} />{[-0.12, 0, 0.12].map((q) => <rect key={q} x={q * R - R * 0.045} y={-R * 0.07} width={R * 0.09} height={R * 0.14} fill={WHITE} />)}</g>}
      </g>
      {rambut === "keriting" && <g>{Array.from({ length: 13 }, (_, i) => { const a = Math.PI * (1.05 + i * 0.07); return <circle key={i} cx={Math.cos(a) * R * 0.9} cy={Math.sin(a) * R * 0.88 - R * 0.06} r={R * 0.24} fill={G1} />; })}
        {[-0.45, -0.15, 0.15, 0.45].map((q) => <circle key={q} cx={q * R} cy={-R * 0.98} r={R * 0.22} fill={G1} />)}<circle cx={-R * 0.2} cy={-R * 1.02} r={R * 0.08} fill={G2} /></g>}
      {rambut === "cepak" && <path d={`M ${-R * 0.95} ${-R * 0.12} Q ${-R * 0.95} ${-R * 1.0} 0 ${-R * 1.0} Q ${R * 0.95} ${-R * 1.0} ${R * 0.95} ${-R * 0.12} Q ${R * 0.7} ${-R * 0.55} 0 ${-R * 0.58} Q ${-R * 0.7} ${-R * 0.55} ${-R * 0.95} ${-R * 0.12} Z`} fill={G2} />}
      {kacamata && <g transform={`translate(0 ${-R * 0.55})`}>
        <path d={`M ${-R * 0.98} 0 Q 0 ${-R * 0.12} ${R * 0.98} 0`} fill="none" stroke={ISO.water[2]} strokeWidth={R * 0.07} />
        {[-1, 1].map((sd) => <g key={sd}><ellipse cx={sd * R * 0.3} cy={-R * 0.04} rx={R * 0.23} ry={R * 0.16} fill={ISO.water[1]} /><ellipse cx={sd * R * 0.3} cy={-R * 0.04} rx={R * 0.15} ry={R * 0.1} fill={ISO.water[0]} /><ellipse cx={sd * R * 0.3 - R * 0.06} cy={-R * 0.08} rx={R * 0.05} ry={R * 0.03} fill={WHITE} /></g>)}
        <rect x={-R * 0.06} y={-R * 0.08} width={R * 0.12} height={R * 0.06} fill={ISO.water[2]} />
      </g>}
    </g>
  );
};

/** A mitten hand (palm and thumb) at `at`, pointing toward `dir` degrees, size u; `kulit` its skin. */
export const Tangan: React.FC<{ at: P; u: number; dir?: number; pria?: boolean }> = ({ at, u, dir = 90, pria }) => (
  <g transform={`translate(${at.x} ${at.y}) rotate(${dir - 90})`}>
    <ellipse cx={-0.1 * u} cy={0.02 * u} rx={0.05 * u} ry={0.1 * u} fill={pria ? KULIT_PRIA[0] : SKIN_A} transform="rotate(-35)" />
    <ellipse cx={0} cy={0.06 * u} rx={0.12 * u} ry={0.15 * u} fill={pria ? KULIT_PRIA[0] : SKIN_A} />
    <ellipse cx={0.03 * u} cy={0.09 * u} rx={0.06 * u} ry={0.08 * u} fill={pria ? KULIT_PRIA[1] : SKIN_B} opacity={0.35} />
  </g>
);

/** A fried drumstick at (0, 0), its bone toward the bottom left, `w` long; `gigit` takes a bite out of the meat (0..1). */
export const PahaAyam: React.FC<{ w: number; gigit?: number }> = ({ w, gigit = 0 }) => (
  <g>
    <rect x={-w * 0.5} y={-w * 0.05} width={w * 0.42} height={w * 0.1} rx={w * 0.05} fill={ISO.plastic[0]} transform="rotate(-35)" />
    {[-1, 1].map((sd) => <circle key={sd} cx={-w * 0.42} cy={w * 0.28 + sd * w * 0.05} r={w * 0.07} fill={ISO.plastic[0]} />)}
    <ellipse cx={w * 0.1} cy={-w * 0.06} rx={w * 0.36} ry={w * 0.26} fill={ISO.brass[1]} transform="rotate(-35)" />
    {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={w * (-0.05 + (i % 3) * 0.14)} cy={w * (-0.2 + Math.floor(i / 3) * 0.13)} r={w * 0.035} fill={ISO.brass[2]} opacity={0.7} />)}
    <ellipse cx={w * 0.02} cy={-w * 0.17} rx={w * 0.14} ry={w * 0.06} fill={ISO.brass[0]} transform="rotate(-35)" />
    {gigit > 0 && <circle cx={w * 0.36} cy={-w * 0.3} r={w * 0.17 * gigit} fill={ISO.water[1]} />}
  </g>
);

/** The boy standing front-on (the body map): feet at (x, y), head H; arms raised in a flex; orange trunks. `tembus` 0..1 makes the skin of his
 *  body see-through (the inside is drawn by the caller on top). */
export const AnakBerdiri: React.FC<{ x: number; y: number; H: number; f?: Wajah; tembus?: number; amb: number; blink?: boolean; flex?: number }> = ({ x, y, H, f, tembus = 0, amb, blink, flex = 0 }) => {
  const u = H / 1.6, hip = y - 0.95 * u, sh = hip - 1.15 * u, br = Math.sin(amb * TAU * 9) * 0.01 * u;
  const arm = (sd: number) => { const s = { x: x + sd * 0.52 * u, y: sh + 0.1 * u }, e = { x: x + sd * 1.15 * u, y: sh + 0.15 * u - flex * 0.05 * u }, hnd = { x: x + sd * (1.15 - 0.05 * flex) * u, y: sh - (0.45 + 0.1 * flex) * u }; return { s, e, hnd }; };
  return (
    <g>
      <ellipse cx={x} cy={y + 6} rx={0.9 * u} ry={0.1 * u} fill={BLACK} opacity={0.12} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.26 * u - 0.17 * u} y={hip} width={0.34 * u} height={0.92 * u} rx={0.15 * u} fill={SKIN_A} /><ellipse cx={x + sd * 0.3 * u} cy={y - 0.04 * u} rx={0.22 * u} ry={0.09 * u} fill={SKIN_A} /></g>)}
      {[-1, 1].map((sd) => { const { s, e, hnd } = arm(sd); return <g key={sd}><path d={`M ${s.x} ${s.y} L ${e.x} ${e.y} L ${hnd.x} ${hnd.y}`} fill="none" stroke={SKIN_A} strokeWidth={0.3 * u} strokeLinecap="round" strokeLinejoin="round" /><Tangan at={hnd} u={u} dir={-90} /></g>; })}
      <g opacity={1 - 0.75 * tembus}>
        <rect x={x - 0.6 * u} y={sh + br} width={1.2 * u} height={1.2 * u} rx={0.35 * u} fill={SKIN_A} />
        <rect x={x + 0.15 * u} y={sh + br} width={0.45 * u} height={1.2 * u} rx={0.3 * u} fill={SKIN_B} opacity={0.35} />
      </g>
      <rect x={x - 0.62 * u} y={hip - 0.08 * u} width={1.24 * u} height={0.42 * u} rx={0.14 * u} fill={ISO.brass[1]} />
      {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 0.55 * u - 0.035 * u} y={hip - 0.06 * u} width={0.07 * u} height={0.38 * u} fill={WHITE} />)}
      <g transform={`translate(${x} ${sh - 0.12 * u - H / 2 + br})`}><Kepala H={H} f={f} rambut="keriting" kacamata blink={blink} /></g>
    </g>
  );
};

/** The swimmer sitting on the pool edge at (x, edge): his right leg in the water, his left knee pulled up on the deck with both hands on its calf;
 *  `sakit` 0..1 bends him over it and tightens his face. */
export const PriaKram: React.FC<{ x: number; y: number; H: number; f?: Wajah; sakit: number; amb: number; blink?: boolean }> = ({ x, y, H, f, sakit, amb, blink }) => {
  const u = H / 1.5, lean = 10 + 12 * sakit, br = Math.sin(amb * TAU * 23) * 0.02 * u * (0.5 + sakit);
  const knee = { x: x + 0.85 * u, y: y - 0.75 * u }, foot = { x: x + 1.25 * u, y: y - 0.05 * u }, calf = { x: lerp(knee.x, foot.x, 0.5), y: lerp(knee.y, foot.y, 0.5) };
  const sk = KULIT_PRIA;
  return (
    <g>
      <path d={`M ${x - 0.1 * u} ${y} L ${x + 0.05 * u} ${y + 0.9 * u} L ${x + 0.1 * u} ${y + 1.5 * u}`} fill="none" stroke={sk[0]} strokeWidth={0.34 * u} strokeLinecap="round" />
      <path d={`M ${x + 0.2 * u} ${y - 0.1 * u} L ${knee.x} ${knee.y} L ${foot.x} ${foot.y}`} fill="none" stroke={sk[0]} strokeWidth={0.36 * u} strokeLinecap="round" strokeLinejoin="round" />
      <ellipse cx={foot.x + 0.12 * u} cy={foot.y} rx={0.22 * u} ry={0.09 * u} fill={sk[0]} />
      <ellipse cx={calf.x + 0.04 * u} cy={calf.y} rx={0.15 * u * (1 + 0.15 * sakit)} ry={0.26 * u} fill={sk[1]} opacity={0.45 + 0.4 * sakit} transform={`rotate(-45 ${calf.x} ${calf.y})`} />
      <g transform={`rotate(${lean} ${x} ${y})`}>
        <rect x={x - 0.5 * u} y={y - 0.3 * u} width={1.0 * u} height={0.38 * u} rx={0.14 * u} fill={ISO.water[2]} />
        <rect x={x - 0.48 * u} y={y - 1.4 * u + br} width={0.96 * u} height={1.15 * u} rx={0.32 * u} fill={sk[0]} />
        <rect x={x + 0.1 * u} y={y - 1.4 * u + br} width={0.38 * u} height={1.15 * u} rx={0.28 * u} fill={sk[1]} opacity={0.4} />
        <g transform={`translate(${x} ${y - 1.45 * u - H * 0.45 + br}) rotate(${-lean * 0.6})`}><Kepala H={H * 0.9} f={f} rambut="cepak" pria blink={blink} /></g>
      </g>
      {[-1, 1].map((sd) => { const sx = x + Math.cos(((lean - 90) * Math.PI) / 180) * 1.25 * u + sd * 0.35 * u, sy = y - 1.2 * u; const hnd = { x: calf.x + sd * 0.1 * u, y: calf.y - 0.05 * u + sd * 0.12 * u }; return <g key={sd}><line x1={sx} y1={sy} x2={hnd.x} y2={hnd.y} stroke={sk[0]} strokeWidth={0.26 * u} strokeLinecap="round" /><Tangan at={hnd} u={u} dir={20} pria /></g>; })}
    </g>
  );
};

/** A swim ring (red and white sections) centred at (0, 0), outer radius r; the caller draws the person in it between `back` and the front half. */
export const Ban: React.FC<{ r: number; half: "back" | "front" }> = ({ r, half }) => (
  <g>
    {Array.from({ length: 8 }, (_, i) => {
      const a0 = (i / 8) * TAU, a1 = ((i + 1) / 8) * TAU, front = Math.sin((a0 + a1) / 2) > 0;
      if ((half === "front") !== front) return null;
      const p = (a: number, rr: number, ry: number) => `${Math.cos(a) * rr} ${Math.sin(a) * ry}`;
      return <path key={i} d={`M ${p(a0, r, r * 0.42)} A ${r} ${r * 0.42} 0 0 1 ${p(a1, r, r * 0.42)} L ${p(a1, r * 0.55, r * 0.2)} A ${r * 0.55} ${r * 0.2} 0 0 0 ${p(a0, r * 0.55, r * 0.2)} Z`} fill={i % 2 ? WHITE : ISO.organ[1]} />;
    })}
  </g>
);

/** An hourglass centred at (0, 0), h tall; `u` 0..1 how much sand has run down; `rot` its tilt. */
export const JamPasir: React.FC<{ h: number; u: number }> = ({ h, u }) => {
  const w = h * 0.55, top = (1 - u), bot = u;
  return (
    <g>
      <rect x={-w / 2 - 10} y={-h / 2 - 14} width={w + 20} height={18} rx={6} fill={ISO.soil[2]} />
      <rect x={-w / 2 - 10} y={h / 2 - 4} width={w + 20} height={18} rx={6} fill={ISO.soil[2]} />
      <path d={`M ${-w / 2} ${-h / 2} L ${w / 2} ${-h / 2} L ${w * 0.06} 0 L ${w / 2} ${h / 2} L ${-w / 2} ${h / 2} L ${-w * 0.06} 0 Z`} fill={ISO.water[0]} opacity={0.45} />
      {top > 0.02 && <path d={`M ${-w * 0.42 * top} ${-h * 0.4 * top} L ${w * 0.42 * top} ${-h * 0.4 * top} L 0 ${-h * 0.02} Z`} fill={ISO.sand[1]} />}
      {bot > 0.02 && <path d={`M ${-w * 0.45} ${h / 2} L ${w * 0.45} ${h / 2} L ${w * 0.45 * (1 - bot * 0.7)} ${h / 2 - h * 0.4 * bot} L ${-w * 0.45 * (1 - bot * 0.7)} ${h / 2 - h * 0.4 * bot} Z`} fill={ISO.sand[1]} />}
      {u > 0 && u < 1 && <line x1={0} y1={0} x2={0} y2={h / 2 - h * 0.4 * bot} stroke={ISO.sand[1]} strokeWidth={4} />}
    </g>
  );
};
