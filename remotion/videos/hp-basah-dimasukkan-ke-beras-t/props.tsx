/* The things of "HP basah dimasukkan ke beras", drawn new for this video (B42, B89): the phone (the hero, front view, no brand and no logo), the ceramic
   bowl of rice it is buried in, a drying bowl with its grains and a wet sponge, a glass gauge of the water left, the wall clock, the kitchen twist timer,
   the printed support sheet, the wall socket and charger. Objects have no faces (B44). Flat, two tones per part, light from the top left, no outlines,
   tokens only. */
import React from "react";
import { BLACK, G1, G2, G3, G4, ISO, PLUG_FACE, RED, WHITE, YELLOW } from "../../src/design/index.ts";
import { Butir, hash } from "./bits.tsx";

/** The phone seen from the front, centre at (0, 0), w wide (2.05 w tall): the dark body with its edge shade, the side buttons, the screen with a
 *  wallpaper of two soft hills (lit 0..1, black when off), the notch, the speaker slot, wet drops on the glass (`wet` 0..1), the port at the bottom. */
export const HP: React.FC<{ w: number; lit?: number; wet?: number; seed?: number }> = ({ w, lit = 1, wet = 0, seed = 0 }) => {
  const h = w * 2.05, r = w * 0.16, b = w * 0.05;
  const sx = -w / 2 + b, sy = -h / 2 + b, sw = w - 2 * b, sh = h - 2 * b;
  return (
    <g>
      <rect x={w / 2 - 2} y={-h * 0.28} width={w * 0.04} height={h * 0.12} rx={w * 0.02} fill={G2} />
      <rect x={w / 2 - 2} y={-h * 0.12} width={w * 0.04} height={h * 0.08} rx={w * 0.02} fill={G2} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={r} fill={PLUG_FACE} />
      <rect x={-w / 2} y={-h / 2} width={w * 0.6} height={h} rx={r} fill={G1} />
      <rect x={sx} y={sy} width={sw} height={sh} rx={r * 0.75} fill={BLACK} />
      <g opacity={lit}>
        <rect x={sx} y={sy} width={sw} height={sh} rx={r * 0.75} fill={ISO.water[0]} />
        <path d={`M ${sx} ${sy + sh * 0.7} Q ${sx + sw * 0.3} ${sy + sh * 0.55} ${sx + sw * 0.6} ${sy + sh * 0.68} T ${sx + sw} ${sy + sh * 0.6} L ${sx + sw} ${sy + sh - r * 0.75} Q ${sx + sw} ${sy + sh} ${sx + sw - r * 0.75} ${sy + sh} L ${sx + r * 0.75} ${sy + sh} Q ${sx} ${sy + sh} ${sx} ${sy + sh - r * 0.75} Z`} fill={ISO.water[2]} />
        <rect x={-sw * 0.3} y={sy + sh * 0.16} width={sw * 0.6} height={sh * 0.07} rx={sh * 0.02} fill={WHITE} opacity={0.85} />
        <rect x={-sw * 0.2} y={sy + sh * 0.26} width={sw * 0.4} height={sh * 0.025} rx={sh * 0.012} fill={WHITE} opacity={0.6} />
      </g>
      <rect x={sx + sw * 0.08} y={sy + sh * 0.04} width={sw * 0.12} height={sh * 0.5} rx={sw * 0.06} fill={WHITE} opacity={0.12} transform={`skewX(-12)`} />
      <rect x={-w * 0.12} y={sy + sh * 0.015} width={w * 0.24} height={w * 0.07} rx={w * 0.035} fill={BLACK} />
      {wet > 0 && Array.from({ length: 7 }, (_, i) => (
        <g key={i} opacity={wet} transform={`translate(${(hash(i + seed) - 0.5) * sw * 0.8} ${(hash(i + seed + 30) - 0.5) * sh * 0.85})`}>
          <ellipse rx={w * (0.035 + hash(i + 9) * 0.03)} ry={w * (0.045 + hash(i + 9) * 0.035)} fill={ISO.water[0]} opacity={0.85} />
          <circle cx={-w * 0.012} cy={-w * 0.018} r={w * 0.012} fill={WHITE} />
        </g>
      ))}
    </g>
  );
};

/** The phone's charging port seen end-on, centre at (0, 0), w wide: the metal mouth and its row of pins. `rust` 0..1 browns the pins, `hot` 0..1
 *  flashes them red (the damage). */
export const Port: React.FC<{ w: number; rust?: number; hot?: number }> = ({ w, rust = 0, hot = 0 }) => (
  <g>
    <rect x={-w / 2} y={-w * 0.17} width={w} height={w * 0.34} rx={w * 0.17} fill={ISO.metal[2]} />
    <rect x={-w * 0.44} y={-w * 0.12} width={w * 0.88} height={w * 0.24} rx={w * 0.12} fill={BLACK} />
    <rect x={-w * 0.3} y={-w * 0.035} width={w * 0.6} height={w * 0.07} rx={w * 0.02} fill={G2} />
    {Array.from({ length: 8 }, (_, i) => {
      const x = -w * 0.26 + i * w * 0.074;
      return (
        <g key={i}>
          <rect x={x - w * 0.016} y={-w * 0.03} width={w * 0.032} height={w * 0.06} fill={ISO.brass[0]} />
          <rect x={x - w * 0.016} y={-w * 0.03} width={w * 0.032} height={w * 0.06} fill={ISO.sand[2]} opacity={rust * (0.5 + 0.5 * hash(i))} />
          <rect x={x - w * 0.016} y={-w * 0.03} width={w * 0.032} height={w * 0.06} fill={RED} opacity={hot} />
        </g>
      );
    })}
  </g>
);

const mound = (w: number, up: number) => `M ${-w * 0.47} 4 Q ${-w * 0.3} ${-w * up * 0.8} 0 ${-w * up} Q ${w * 0.3} ${-w * up * 0.8} ${w * 0.47} 4 Z`;
/** The grains on a mound: deterministic, inside the mound's outline (`up` its height as a share of w), seen at the bowl's scale. */
const Grains: React.FC<{ w: number; up: number; seed: number; n: number }> = ({ w, up, seed, n }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const u = hash(i + seed) * 2 - 1, top = -w * up * (1 - u * u * 0.85) + 6, y = top + hash(i + seed + 400) * (Math.abs(top) + 2);
      return <Butir key={i} x={u * w * 0.45} y={Math.min(y, 0)} r={hash(i + seed + 800) * 180} s={w / 520} c={i % 4 ? WHITE : ISO.sand[0]} />;
    })}
  </g>
);

/** The ceramic rice bowl (mangkuk) at (0, 0) = the middle of its rim, w wide: the white body shaded on the right, a blue band under the rim with a row of
 *  small blue flowers, the foot ring; the rice heaped above the rim. `children` go between the back of the rice and its front, so a thing stuck in the
 *  rice is buried up to the front mound. `jolt` makes the top grains hop (a landing). */
export const Mangkuk: React.FC<{ w: number; jolt?: number; children?: React.ReactNode }> = ({ w, jolt = 0, children }) => {
  const h = w * 0.36, ry = w * 0.08;
  return (
    <g>
      <ellipse cx={0} cy={h + 8} rx={w * 0.4} ry={w * 0.04} fill={BLACK} opacity={0.13} />
      <ellipse cx={0} cy={0} rx={w / 2} ry={ry} fill={G4} />
      <path d={mound(w, 0.2)} fill={ISO.cloudWhite[1]} transform={`translate(0 ${-ry * 0.5})`} />
      <g transform={`translate(0 ${-ry * 0.5 - jolt * 6})`}><Grains w={w} up={0.2} seed={11} n={70} /></g>
      {children}
      <path d={mound(w, 0.11)} fill={ISO.cloudWhite[1]} transform={`translate(0 ${ry * 0.6})`} />
      <g transform={`translate(0 ${ry * 0.6 - jolt * 4})`}><Grains w={w} up={0.11} seed={300} n={60} /></g>
      <path d={`M ${-w / 2} 0 A ${w / 2} ${ry} 0 0 0 ${w / 2} 0 Q ${w / 2} ${h * 0.85} ${w * 0.22} ${h} L ${-w * 0.22} ${h} Q ${-w / 2} ${h * 0.85} ${-w / 2} 0 Z`} fill={WHITE} />
      <path d={`M ${w * 0.12} ${ry * 0.98} A ${w / 2} ${ry} 0 0 0 ${w / 2} 0 Q ${w / 2} ${h * 0.85} ${w * 0.22} ${h} L ${w * 0.08} ${h} Q ${w * 0.3} ${h * 0.6} ${w * 0.12} ${ry * 0.98} Z`} fill={G4} />
      <path d={`M ${-w * 0.49} ${h * 0.16} A ${w / 2} ${ry} 0 0 0 ${w * 0.49} ${h * 0.16} L ${w * 0.485} ${h * 0.27} A ${w / 2} ${ry} 0 0 1 ${-w * 0.485} ${h * 0.27} Z`} fill={ISO.water[1]} />
      {Array.from({ length: 7 }, (_, i) => {
        const u = (i - 3) / 3.6, x = u * w * 0.42, y = h * 0.42 + Math.sqrt(1 - u * u) * ry * 0.9;
        return <g key={i} transform={`translate(${x} ${y}) scale(${(1 - Math.abs(u) * 0.4) * w / 820})`}>{[0, 1, 2, 3, 4].map((p) => <circle key={p} cx={Math.cos(p * 1.257) * 13} cy={Math.sin(p * 1.257) * 13} r={9} fill={ISO.water[1]} />)}<circle r={7} fill={ISO.water[2]} /></g>;
      })}
      <rect x={-w * 0.22} y={h - 6} width={w * 0.44} height={14} rx={6} fill={G3} />
    </g>
  );
};

/** A small drying bowl at (0, 0) = its rim middle, w wide: a plain glazed bowl (its own colour), heaped with `isi` (the grain kind), and a wet sponge half
 *  in it (`wet` 0..1: blue at full, its yellow at 0; `drop` 0..1 brings it down from above). */
export type Isi = "beras" | "instan" | "kuskus" | "oat" | "oatInstan" | "silika" | "kuskusInstan";
export const MangkukUji: React.FC<{ w: number; isi: Isi; wet: number; c: readonly [string, string]; seed: number; drop?: number }> = ({ w, isi, wet, c, seed, drop = 1 }) => {
  const h = w * 0.42, ry = w * 0.1;
  const grain = (i: number) => {
    const x = (hash(i + seed) - 0.5) * w * 0.86, y = -hash(i + seed + 70) * w * 0.12 * (1 - Math.abs(x) / (w * 0.5));
    if (isi === "beras" || isi === "instan") return <Butir key={i} x={x} y={y} r={hash(i + seed + 9) * 180} s={w / 140} c={isi === "beras" ? WHITE : ISO.cloudWhite[2]} />;
    if (isi === "silika") return <g key={i}><circle cx={x} cy={y} r={w * 0.045} fill={ISO.water[0]} opacity={0.85} /><circle cx={x - w * 0.012} cy={y - w * 0.014} r={w * 0.014} fill={WHITE} /></g>;
    if (isi === "oat" || isi === "oatInstan") return <ellipse key={i} cx={x} cy={y} rx={w * (isi === "oat" ? 0.06 : 0.04)} ry={w * 0.035} fill={isi === "oat" ? ISO.sand[1] : ISO.sand[0]} transform={`rotate(${hash(i) * 90} ${x} ${y})`} />;
    return <circle key={i} cx={x} cy={y} r={w * 0.022} fill={isi === "kuskus" ? ISO.sun[0] : ISO.sand[0]} />;
  };
  return (
    <g>
      <ellipse cx={0} cy={h + 4} rx={w * 0.42} ry={w * 0.05} fill={BLACK} opacity={0.14} />
      <ellipse cx={0} cy={0} rx={w / 2} ry={ry} fill={c[1]} />
      <path d={`M ${-w * 0.47} 2 Q 0 ${-w * 0.2} ${w * 0.47} 2 Z`} fill={isi === "beras" ? ISO.cloudWhite[1] : isi === "silika" ? ISO.water[1] : ISO.sand[0]} />
      <g transform={`translate(${w * 0.06} ${-w * 0.1 - (1 - drop) * 260}) rotate(${-8 + (1 - drop) * 30})`} opacity={drop > 0 ? 1 : 0}>
        <rect x={-w * 0.2} y={-w * 0.17} width={w * 0.4} height={w * 0.3} rx={w * 0.05} fill={ISO.sun[0]} />
        <rect x={-w * 0.2} y={-w * 0.17} width={w * 0.4} height={w * 0.3} rx={w * 0.05} fill={ISO.water[1]} opacity={0.75 * wet} />
        {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={(hash(i + 3) - 0.5) * w * 0.3} cy={(hash(i + 8) - 0.5) * w * 0.2} r={w * 0.018} fill={ISO.sun[2]} opacity={0.7} />)}
      </g>
      {Array.from({ length: 26 }, (_, i) => grain(i))}
      <path d={`M ${-w / 2} 0 A ${w / 2} ${ry} 0 0 0 ${w / 2} 0 Q ${w * 0.48} ${h * 0.9} ${w * 0.2} ${h} L ${-w * 0.2} ${h} Q ${-w * 0.48} ${h * 0.9} ${-w / 2} 0 Z`} fill={c[0]} />
      <path d={`M ${w * 0.15} ${ry} A ${w / 2} ${ry} 0 0 0 ${w / 2} 0 Q ${w * 0.48} ${h * 0.9} ${w * 0.2} ${h} L ${w * 0.1} ${h} Q ${w * 0.3} ${h * 0.5} ${w * 0.15} ${ry} Z`} fill={c[1]} />
    </g>
  );
};

/** A glass gauge tube at (0, 0) = its bottom middle, h tall: the cap, the glass, the water left (`level` 0..1) with its surface line, a ring when `mark`. */
export const Tabung: React.FC<{ h: number; level: number; mark?: number }> = ({ h, level, mark = 0 }) => {
  const w = h * 0.2, lv = Math.max(0, Math.min(1, level)) * (h - 10);
  return (
    <g>
      {mark > 0 && <rect x={-w / 2 - 12} y={-h - 24} width={w + 24} height={h + 36} rx={w / 2 + 12} fill="none" stroke={YELLOW} strokeWidth={8} opacity={mark} />}
      <rect x={-w / 2} y={-h} width={w} height={h} rx={w / 2} fill={WHITE} opacity={0.75} />
      <rect x={-w / 2 + 4} y={-lv - 4} width={w - 8} height={lv} rx={(w - 8) / 2} fill={ISO.water[1]} />
      <rect x={-w / 2 + 4} y={-lv - 4} width={w - 8} height={6} rx={3} fill={ISO.water[0]} />
      <rect x={-w / 2 + 6} y={-h + 10} width={w * 0.18} height={h - 26} rx={3} fill={WHITE} opacity={0.8} />
      <rect x={-w / 2 - 3} y={-h - 8} width={w + 6} height={14} rx={5} fill={G2} />
      {[0.25, 0.5, 0.75].map((q) => <rect key={q} x={w / 2 - 10} y={-h * q - 2} width={10} height={3} fill={G2} />)}
    </g>
  );
};

/** The shop's wall clock at (0, 0), radius r: a brass rim, a white face with twelve marks, the hour and minute hands at the given turns (0..1 = 12 o'clock
 *  round), a red seconds hand. */
export const JamDinding: React.FC<{ r: number; hour: number; min: number; sec: number }> = ({ r, hour, min, sec }) => {
  const hand = (turn: number, len: number, wd: number, c: string) => <line x1={0} y1={0} x2={Math.sin(turn * Math.PI * 2) * len} y2={-Math.cos(turn * Math.PI * 2) * len} stroke={c} strokeWidth={wd} strokeLinecap="round" />;
  return (
    <g>
      <circle r={r + 8} cx={6} cy={8} fill={BLACK} opacity={0.12} />
      <circle r={r} fill={ISO.brass[1]} />
      <circle r={r * 0.9} fill={WHITE} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-3} y={-r * 0.84} width={6} height={i % 3 ? r * 0.08 : r * 0.14} fill={G1} transform={`rotate(${i * 30})`} />)}
      {hand(hour, r * 0.48, r * 0.1, G1)}
      {hand(min, r * 0.72, r * 0.07, G1)}
      {hand(sec, r * 0.78, r * 0.03, RED)}
      <circle r={r * 0.07} fill={G1} />
    </g>
  );
};

/** The kitchen twist timer at (0, 0) = its base middle, r the dial radius: a red body on a white foot, the dial with 12 marks and the yellow wedge of the
 *  time left (`left` 0..1 of an hour), the knob on top. */
export const Timer: React.FC<{ r: number; left: number; goyang?: number }> = ({ r, left, goyang = 0 }) => {
  const a = Math.max(0.0001, Math.min(0.9999, left)) * Math.PI * 2, cy = -r * 1.05;
  const x = Math.sin(a) * r * 0.72, y = cy - Math.cos(a) * r * 0.72;
  return (
    <g transform={`rotate(${goyang})`}>
      <ellipse cx={0} cy={2} rx={r * 0.95} ry={r * 0.14} fill={BLACK} opacity={0.14} />
      <rect x={-r * 0.8} y={-r * 0.3} width={r * 1.6} height={r * 0.3} rx={r * 0.1} fill={WHITE} />
      <circle cx={0} cy={cy} r={r} fill={RED} />
      <circle cx={-r * 0.2} cy={cy - r * 0.2} r={r * 0.75} fill={WHITE} opacity={0.12} />
      <circle cx={0} cy={cy} r={r * 0.78} fill={WHITE} />
      <path d={`M 0 ${cy} L 0 ${cy - r * 0.72} A ${r * 0.72} ${r * 0.72} 0 ${a > Math.PI ? 1 : 0} 1 ${x} ${y} Z`} fill={YELLOW} />
      {Array.from({ length: 12 }, (_, i) => <rect key={i} x={-2.5} y={cy - r * 0.76} width={5} height={r * 0.12} fill={G1} transform={`rotate(${i * 30} 0 ${cy})`} />)}
      <rect x={-r * 0.12} y={cy - r * 1.22} width={r * 0.24} height={r * 0.28} rx={r * 0.06} fill={G1} />
      <rect x={-r * 0.06} y={cy - r * 0.12} width={r * 0.12} height={r * 0.12} rx={r * 0.04} fill={G1} />
    </g>
  );
};

/** The printed support sheet, top-left corner at (0, 0), w wide: a header bar, rows of grey lines (no words), and a small picture of a phone over a bowl,
 *  crossed out in red. No logo. */
export const Kertas: React.FC<{ w: number }> = ({ w }) => {
  const h = w * 1.3;
  return (
    <g>
      <rect x={10} y={12} width={w} height={h} rx={8} fill={BLACK} opacity={0.12} />
      <rect width={w} height={h} rx={8} fill={WHITE} />
      <rect x={w * 0.08} y={w * 0.08} width={w * 0.6} height={w * 0.07} rx={6} fill={G2} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={w * 0.08} y={w * (0.22 + i * 0.07)} width={w * (0.84 - (i % 2) * 0.2)} height={w * 0.03} rx={4} fill={G3} />)}
      <g transform={`translate(${w * 0.5} ${w * 0.86})`}>
        <ellipse cx={0} cy={w * 0.08} rx={w * 0.22} ry={w * 0.05} fill={ISO.water[1]} />
        <path d={`M ${-w * 0.22} ${w * 0.08} Q 0 ${w * 0.3} ${w * 0.22} ${w * 0.08} Z`} fill={G4} />
        <rect x={-w * 0.06} y={-w * 0.16} width={w * 0.12} height={w * 0.22} rx={w * 0.025} fill={G1} />
        <circle r={w * 0.27} fill="none" stroke={RED} strokeWidth={w * 0.035} />
        <line x1={-w * 0.19} y1={-w * 0.19} x2={w * 0.19} y2={w * 0.19} stroke={RED} strokeWidth={w * 0.035} />
      </g>
      {[0, 1].map((i) => <rect key={i} x={w * 0.08} y={w * (1.16 + i * 0.06)} width={w * (0.7 - i * 0.25)} height={w * 0.03} rx={4} fill={G3} />)}
    </g>
  );
};

/** The wall socket at (0, 0) with the white charger brick in it (`out` slides the brick out, px). */
export const Colokan: React.FC<{ out?: number }> = ({ out = 0 }) => (
  <g>
    <rect x={-56} y={-56} width={112} height={112} rx={16} fill={WHITE} />
    <rect x={-56} y={-56} width={112} height={112} rx={16} fill={G4} opacity={0.5} transform="translate(6 6)" />
    <circle r={38} fill={G4} />
    <g transform={`translate(${out} 0)`}>
      <rect x={-34} y={-30} width={68} height={70} rx={14} fill={WHITE} />
      <rect x={6} y={-30} width={28} height={70} rx={10} fill={G4} />
    </g>
  </g>
);
