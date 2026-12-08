/* The things of "Bu Yanti menjemur kasur", drawn new for this video (B42, B89): the kapok mattress in its blue-and-white ticking (on the bed, folded for
   carrying, hung over the pole), the new pink sheet, the rattan beater (penebah), the wooden dipan with its pillow and the striped blanket, the window, the
   wall calendar, the ceiling fan, the bamboo jemuran, the house front with its windows and a potted plant, the picket fence, a papaya tree, a sparrow; and in the lens the
   mites, the skin flakes, the kapok fibres, the droplets and the eggs. Flat, two tones per part, tokens only; no object has a face (B44). Each
   component's parts are named in its comment. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, RED, SKIN_A, SKIN_B, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { TAU, hash } from "./bits.tsx";

const SKY = THEMES.sky, PEACH = THEMES.peach;

/** The ticking: vertical blue stripes, one wide and one narrow, on white, clipped to `d`. `dim` greys it (the underside, the damp). */
const Ticking: React.FC<{ id: string; d: string; x0: number; y0: number; w: number; h: number; dim?: number; step?: number }> = ({ id, d, x0, y0, w, h, dim = 0, step = 44 }) => (
  <g>
    <path d={d} fill={WHITE} />
    <clipPath id={id}><path d={d} /></clipPath>
    <g clipPath={`url(#${id})`}>
      {Array.from({ length: Math.ceil(w / step) + 1 }, (_, i) => (
        <g key={i}>
          <rect x={x0 + i * step} y={y0} width={step * 0.36} height={h} fill={ISO.water[1]} />
          <rect x={x0 + i * step + step * 0.55} y={y0} width={step * 0.1} height={h} fill={ISO.water[0]} />
        </g>
      ))}
      {dim > 0 && <path d={d} fill={G2} opacity={0.3 * dim} />}
    </g>
  </g>
);

/** The mattress lying flat, seen from its long side: the side band of ticking, the top a lighter strip with a row of tufts. `sheet` covers it with the new
 *  pink sheet (small white flowers) tucked over the side; `x` is its left end, `y` its top. */
export const Kasur: React.FC<{ id: string; x: number; y: number; w: number; th?: number; sheet?: number }> = ({ id, x, y, w, th = 44, sheet = 0 }) => (
  <g>
    <Ticking id={id} d={`M ${x + 14} ${y} L ${x + w - 14} ${y} Q ${x + w} ${y} ${x + w} ${y + 16} L ${x + w} ${y + th - 10} Q ${x + w} ${y + th} ${x + w - 10} ${y + th} L ${x + 10} ${y + th} Q ${x} ${y + th} ${x} ${y + th - 10} L ${x} ${y + 16} Q ${x} ${y} ${x + 14} ${y} Z`} x0={x} y0={y} w={w} h={th} />
    <rect x={x + 6} y={y} width={w - 12} height={9} rx={4} fill={G4} />
    {Array.from({ length: Math.floor(w / 70) }, (_, i) => <circle key={i} cx={x + 40 + i * 70} cy={y + 5} r={4} fill={ISO.water[2]} />)}
    {sheet > 0 && (
      <g opacity={sheet}>
        <path d={`M ${x - 4} ${y - 4} L ${x + w + 4} ${y - 4} L ${x + w + 4} ${y + th * 0.7} Q ${x + w / 2} ${y + th * 0.82} ${x - 4} ${y + th * 0.7} Z`} fill={PEACH.ring} />
        <path d={`M ${x - 4} ${y - 4} L ${x + w + 4} ${y - 4} L ${x + w + 4} ${y + 6} L ${x - 4} ${y + 6} Z`} fill={PEACH.spotInner} />
        {Array.from({ length: Math.floor(w / 46) }, (_, i) => (
          <g key={i} transform={`translate(${x + 24 + i * 46} ${y + 14 + (i % 2) * 10})`}>
            {[0, 72, 144, 216, 288].map((r) => <ellipse key={r} transform={`rotate(${r})`} cx={0} cy={-5} rx={3.2} ry={5} fill={WHITE} />)}
            <circle r={2.4} fill={YELLOW} />
          </g>
        ))}
      </g>
    )}
  </g>
);

/** The mattress folded in three and hugged in front (in the carrier's own frame, facing +x, feet at 0): three stacked rounded layers of ticking with the
 *  fold edges toward the carrier. `u` is the carrier's unit. */
export const KasurLipat: React.FC<{ id: string; u: number }> = ({ id, u }) => {
  const w = 1.5 * u, h = 0.5 * u, x = 0.35 * u, y0 = -2.3 * u;
  return (
    <g>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Ticking id={`${id}-${i}`} d={`M ${x + 10} ${y0 + i * h} L ${x + w - 0.25 * u} ${y0 + i * h} Q ${x + w} ${y0 + i * h} ${x + w} ${y0 + i * h + h / 2} Q ${x + w} ${y0 + (i + 1) * h} ${x + w - 0.25 * u} ${y0 + (i + 1) * h} L ${x + 10} ${y0 + (i + 1) * h} Q ${x} ${y0 + (i + 1) * h} ${x} ${y0 + i * h + h / 2} Q ${x} ${y0 + i * h} ${x + 10} ${y0 + i * h} Z`} x0={x} y0={y0 + i * h} w={w} h={h} dim={i === 1 ? 0.4 : 0} step={0.42 * u} />
          <path d={`M ${x + 0.1 * u} ${y0 + (i + 1) * h - 3} L ${x + w - 0.3 * u} ${y0 + (i + 1) * h - 3}`} stroke={ISO.water[2]} strokeWidth={4} opacity={0.5} />
        </g>
      ))}
    </g>
  );
};

/** The mattress hung over the pole, seen from the front: the roll over the pole on top, the front panel of ticking with its tuft grid hanging down, the
 *  piping along the bottom. `dent` pushes a soft hollow in where the beater lands (x of the hit, depth 0..1); `flip` 0..1 turns it over (the panel squeezes
 *  up to the pole and comes back showing the paler underside); `sway` swings the bottom edge. */
export const KasurGantung: React.FC<{ id: string; x0: number; x1: number; top: number; bottom: number; dent?: number; dentX?: number; flip?: number; sway?: number }> = ({ id, x0, x1, top, bottom, dent = 0, dentX = 0, flip = 0, sway = 0 }) => {
  const sq = Math.abs(Math.cos(flip * Math.PI)), under = flip > 0.5;
  const b = top + 20 + (bottom - top - 20) * Math.max(0.06, sq), dx = sway;
  const mid = (x0 + x1) / 2, dn = dent * 26;
  const d = `M ${x0} ${top + 10} L ${x1} ${top + 10} L ${x1 + dx} ${b - 14} Q ${x1 + dx} ${b} ${x1 + dx - 16} ${b} L ${x0 + dx + 16} ${b} Q ${x0 + dx} ${b} ${x0 + dx} ${b - 14} Z`;
  return (
    <g>
      <Ticking id={id} d={d} x0={x0 - 40} y0={top} w={x1 - x0 + 80} h={bottom - top + 20} dim={under ? 0.5 : 0} />
      {/* the shade on the right half and the tuft grid */}
      <path d={`M ${mid} ${top + 10} L ${x1} ${top + 10} L ${x1 + dx} ${b - 14} Q ${x1 + dx} ${b} ${x1 + dx - 16} ${b} L ${mid + dx} ${b} Z`} fill={ISO.water[2]} opacity={0.14} />
      {sq > 0.4 && Array.from({ length: 5 }, (_, i) => [0, 1].map((j) => <circle key={`${i}-${j}`} cx={x0 + 50 + i * ((x1 - x0 - 100) / 4) + dx * (j + 1) * 0.4} cy={top + 10 + (b - top - 10) * (0.35 + j * 0.35)} r={6} fill={ISO.water[2]} opacity={0.8} />))}
      {under && sq > 0.4 && <ellipse cx={mid + 60} cy={top + (b - top) * 0.6} rx={70} ry={34} fill={ISO.sand[2]} opacity={0.25} />}
      <rect x={x0 + dx - 4} y={b - 10} width={x1 - x0 + 8} height={12} rx={6} fill={ISO.water[2]} opacity={0.7} />
      {/* the roll over the pole */}
      <rect x={x0 - 6} y={top - 18} width={x1 - x0 + 12} height={38} rx={19} fill={under ? G4 : WHITE} />
      <rect x={x0 - 6} y={top + 2} width={x1 - x0 + 12} height={18} rx={9} fill={ISO.water[0]} opacity={0.5} />
      {dent > 0 && <ellipse cx={dentX} cy={(top + b) / 2 + 10} rx={44 + dn} ry={28 + dn * 0.6} fill={ISO.water[2]} opacity={0.25 * dent} />}
    </g>
  );
};

/** The rattan beater (penebah) held at its grip, the origin at the hand, pointing along +x (rotate it): a wrapped handle, then the head of rattan coiled in
 *  three loops like a clover, the light rattan with its darker binding. */
export const Penebah: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`} strokeLinecap="round" fill="none">
    <line x1={-10} y1={0} x2={90} y2={0} stroke={COFFEE} strokeWidth={14} />
    {[10, 26, 42, 58].map((x) => <line key={x} x1={x} y1={-7} x2={x + 6} y2={7} stroke={ISO.sand[2]} strokeWidth={4} />)}
    <line x1={90} y1={0} x2={120} y2={0} stroke={ISO.sand[1]} strokeWidth={10} />
    {[-50, 0, 50].map((a) => <ellipse key={a} transform={`rotate(${a} 120 0) translate(160 0)`} cx={0} cy={0} rx={44} ry={26} stroke={ISO.sand[1]} strokeWidth={9} />)}
    {[-50, 0, 50].map((a) => <ellipse key={`i${a}`} transform={`rotate(${a} 120 0) translate(160 0)`} cx={0} cy={0} rx={30} ry={14} stroke={ISO.sand[2]} strokeWidth={5} />)}
    <circle cx={122} cy={0} r={9} fill={COFFEE} stroke="none" />
  </g>
);

/** The wooden dipan seen from the long side, the origin on the floor under its left end: four square legs, the side rail, the slats under the mattress,
 *  a low headboard at the left with two turned posts. */
export const Dipan: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    <rect x={-20} y={-h - 120} width={34} height={h + 120} rx={8} fill={COFFEE} />
    <rect x={-26} y={-h - 132} width={46} height={22} rx={11} fill={COFFEE_LIGHT} />
    <rect x={-6} y={-h - 100} width={18} height={70} rx={5} fill={COFFEE_LIGHT} opacity={0.6} />
    {[24, w - 40].map((x) => <rect key={x} x={x} y={-h + 20} width={26} height={h - 20} fill={COFFEE} />)}
    <rect x={0} y={-h} width={w} height={34} rx={6} fill={COFFEE_LIGHT} />
    <rect x={0} y={-h + 22} width={w} height={12} fill={COFFEE} opacity={0.5} />
    {Array.from({ length: 6 }, (_, i) => <rect key={i} x={40 + i * ((w - 80) / 5) - 4} y={-h + 4} width={8} height={14} rx={3} fill={COFFEE} opacity={0.5} />)}
  </g>
);

/** The pillow (bantal) at the head of the bed: a soft rounded block in a pale case with a seam. */
export const Bantal: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -64 0 Q -70 -36 -40 -40 L 44 -40 Q 70 -36 64 0 Z" fill={WHITE} />
    <path d="M 0 -40 L 44 -40 Q 70 -36 64 0 L 0 0 Z" fill={G4} />
    <path d="M -52 -20 L 52 -20" stroke={SKY.ring} strokeWidth={4} strokeLinecap="round" />
  </g>
);

/** The blanket over the sleeper's legs: a thick striped cloth (yellow and white bands), its fold toward the head, draped over the mattress edge. */
export const Selimut: React.FC<{ id: string; x0: number; x1: number; y: number; h: number }> = ({ id, x0, x1, y, h }) => {
  const d = `M ${x0} ${y - h} Q ${x0 - 18} ${y - h / 2} ${x0} ${y + 30} L ${x1 + 10} ${y + 30} Q ${x1 + 20} ${y - h / 2} ${x1} ${y - h + 6} Q ${(x0 + x1) / 2} ${y - h - 22} ${x0} ${y - h} Z`;
  return (
    <g>
      <path d={d} fill={YELLOW} />
      <clipPath id={id}><path d={d} /></clipPath>
      <g clipPath={`url(#${id})`}>{Array.from({ length: Math.ceil((x1 - x0) / 60) + 1 }, (_, i) => <rect key={i} x={x0 + i * 60} y={y - h - 40} width={22} height={h + 80} fill={WHITE} opacity={0.8} />)}</g>
      <path d={`M ${x0} ${y - h} Q ${x0 + 30} ${y - h - 8} ${x0 + 46} ${y - h + 10} L ${x0 + 46} ${y + 30} L ${x0} ${y + 30} Z`} fill={RED} opacity={0.25} />
    </g>
  );
};

/** The bedroom window: a wooden frame with four panes and a sill, a short curtain swaying; outside a morning sky with a branch, or grey rain (`rain` 0..1). */
export const Jendela: React.FC<{ id: string; x: number; y: number; w: number; h: number; rain: number; now: number; amb: number }> = ({ id, x, y, w, h, rain, now, amb }) => (
  <g>
    <clipPath id={id}><rect x={x} y={y} width={w} height={h} /></clipPath>
    <g clipPath={`url(#${id})`}>
      <rect x={x} y={y} width={w} height={h} fill={SKY.spotInner} />
      <rect x={x} y={y} width={w} height={h} fill={ISO.cloudGrey[1]} opacity={rain * 0.85} />
      <path d={`M ${x - 20} ${y + h * 0.3} Q ${x + w * 0.4} ${y + h * 0.2} ${x + w * 0.7} ${y + h * 0.36}`} stroke={COFFEE} strokeWidth={8} fill="none" />
      {[0, 1, 2, 3].map((i) => <ellipse key={i} cx={x + 30 + i * 50} cy={y + h * 0.28 + 10 * Math.sin(amb * TAU * 9 + i)} rx={28} ry={14} fill={rain > 0.5 ? ISO.leaf[2] : ISO.leaf[1]} transform={`rotate(${-20 + i * 12} ${x + 30 + i * 50} ${y + h * 0.28})`} />)}
      {rain > 0 && Array.from({ length: 26 }, (_, i) => {
        const q = (now * 2.2 + hash(i + 3)) % 1;
        return <line key={i} x1={x + hash(i + 17) * (w + 60) - 30} y1={y - 40 + q * (h + 80)} x2={x + hash(i + 17) * (w + 60) - 42} y2={y - 4 + q * (h + 80)} stroke={WHITE} strokeWidth={4} strokeLinecap="round" opacity={rain * 0.8} />;
      })}
      {rain > 0 && Array.from({ length: 7 }, (_, i) => <circle key={`d${i}`} cx={x + 20 + hash(i + 50) * (w - 40)} cy={y + 20 + ((hash(i + 60) * h + now * 30 * (0.5 + hash(i))) % (h - 30))} r={5} fill={WHITE} opacity={rain * 0.55} />)}
    </g>
    <rect x={x - 14} y={y - 14} width={w + 28} height={14} fill={COFFEE_LIGHT} />
    <rect x={x - 14} y={y + h} width={w + 28} height={20} rx={4} fill={COFFEE_LIGHT} />
    <rect x={x - 14} y={y + h + 14} width={w + 28} height={6} fill={COFFEE} opacity={0.5} />
    <rect x={x - 14} y={y} width={14} height={h} fill={COFFEE_LIGHT} /><rect x={x + w} y={y} width={14} height={h} fill={COFFEE} />
    <rect x={x + w / 2 - 6} y={y} width={12} height={h} fill={COFFEE_LIGHT} /><rect x={x} y={y + h / 2 - 6} width={w} height={12} fill={COFFEE_LIGHT} />
    {/* the curtain: a short gathered valance swaying */}
    <path d={`M ${x - 20} ${y - 18} L ${x + w + 20} ${y - 18} L ${x + w + 20} ${y + 40} ${Array.from({ length: 6 }, (_, i) => `Q ${x + w + 20 - (i + 0.5) * ((w + 40) / 6)} ${y + 70 + 6 * Math.sin(amb * TAU * 11 + i)} ${x + w + 20 - (i + 1) * ((w + 40) / 6)} ${y + 40}`).join(" ")} Z`} fill={ISO.organ[0]} />
    <rect x={x - 20} y={y - 18} width={w + 40} height={14} fill={ISO.organ[1]} />
  </g>
);

/** The wall calendar: a nail and string, a top strip, a picture of hills and a sun, the month grid of 5 rows by 7 with the Sunday column in red; red crosses
 *  drawn over the first four Sundays one by one (`crossed` 0..4, fractions draw a cross in). The page flutters a little. */
export const Kalender: React.FC<{ x: number; y: number; crossed: number; amb: number }> = ({ x, y, crossed, amb }) => {
  const w = 220, h = 270, cw = (w - 30) / 7, ch = 24;
  return (
    <g transform={`translate(${x} ${y}) rotate(${1.2 * Math.sin(amb * TAU * 7)} 0 ${-h / 2 - 34})`}>
      <path d={`M ${-30} ${-h / 2} L 0 ${-h / 2 - 34} L 30 ${-h / 2}`} stroke={G2} strokeWidth={3} fill="none" />
      <circle cx={0} cy={-h / 2 - 34} r={6} fill={G1} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={WHITE} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={G4} opacity={0.5} transform={`translate(6 6)`} />
      <rect x={-w / 2} y={-h / 2} width={w} height={h} rx={6} fill={WHITE} />
      <rect x={-w / 2} y={-h / 2} width={w} height={16} fill={RED} />
      <rect x={-w / 2 + 12} y={-h / 2 + 26} width={w - 24} height={90} rx={4} fill={SKY.wall} />
      <circle cx={50} cy={-h / 2 + 52} r={16} fill={ISO.sun[1]} />
      <path d={`M ${-w / 2 + 12} ${-h / 2 + 116} L ${-40} ${-h / 2 + 60} L ${0} ${-h / 2 + 96} L ${40} ${-h / 2 + 70} L ${w / 2 - 12} ${-h / 2 + 116} Z`} fill={ISO.grass[1]} />
      {Array.from({ length: 5 }, (_, r) => Array.from({ length: 7 }, (_, c) => (
        <rect key={`${r}-${c}`} x={-w / 2 + 15 + c * cw + 3} y={-h / 2 + 128 + r * ch} width={cw - 6} height={ch - 8} rx={3} fill={c === 0 ? RED : G3} opacity={c === 0 ? 0.85 : 0.6} />
      )))}
      {[0, 1, 2, 3].map((r) => {
        const p = Math.max(0, Math.min(1, crossed - r));
        if (p <= 0) return null;
        const cx = -w / 2 + 15 + cw / 2, cy = -h / 2 + 128 + r * ch + (ch - 8) / 2, s = 14;
        return (
          <g key={r} stroke={BLACK} strokeWidth={5} strokeLinecap="round">
            <line x1={cx - s} y1={cy - s} x2={cx - s + 2 * s * Math.min(1, p * 2)} y2={cy - s + 2 * s * Math.min(1, p * 2)} />
            {p > 0.5 && <line x1={cx + s} y1={cy - s} x2={cx + s - 2 * s * (p - 0.5) * 2} y2={cy - s + 2 * s * (p - 0.5) * 2} />}
          </g>
        );
      })}
    </g>
  );
};

/** The ceiling fan seen from the side: the rod from the ceiling, the motor housing, and the blades as a spinning bar (their edge-on width pulses). */
export const KipasAngin: React.FC<{ x: number; y: number; now: number }> = ({ x, y, now }) => {
  const a = now * 14;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-6} y={-90} width={12} height={90} fill={G2} />
      <ellipse cx={0} cy={4} rx={40} ry={22} fill={G3} />
      <ellipse cx={-8} cy={-2} rx={28} ry={12} fill={G4} />
      {[0, 1, 2].map((i) => {
        const q = a + (i * TAU) / 3, len = 190 * Math.cos(q), th = 10 + 8 * Math.abs(Math.sin(q));
        return <rect key={i} x={Math.min(0, len)} y={2 - th / 2} width={Math.abs(len)} height={th} rx={th / 2} fill={Math.sin(q) > 0 ? WHITE : G3} />;
      })}
      <circle cx={0} cy={14} r={9} fill={G2} />
    </g>
  );
};

/** The jemuran: two bamboo posts planted in the ground with their node rings, the pole across, tied at each post with rope; drips hang from it in the rain. */
export const Jemuran: React.FC<{ x0: number; x1: number; ground: number; pole: number; wet: number; now: number }> = ({ x0, x1, ground, pole, wet, now }) => (
  <g>
    {[x0, x1].map((x) => (
      <g key={x}>
        <rect x={x - 11} y={pole - 34} width={22} height={ground - pole + 34} rx={10} fill={ISO.sand[1]} />
        <rect x={x - 11} y={pole - 34} width={8} height={ground - pole + 34} rx={4} fill={ISO.sand[0]} opacity={0.7} />
        {[0.3, 0.6, 0.85].map((f) => <rect key={f} x={x - 13} y={pole + (ground - pole) * f} width={26} height={7} rx={3} fill={ISO.sand[2]} />)}
        <ellipse cx={x} cy={ground + 2} rx={30} ry={8} fill={ISO.soil[2]} opacity={0.5} />
      </g>
    ))}
    <rect x={x0 - 30} y={pole - 8} width={x1 - x0 + 60} height={16} rx={8} fill={ISO.sand[1]} />
    <rect x={x0 - 30} y={pole - 8} width={x1 - x0 + 60} height={6} rx={3} fill={ISO.sand[0]} opacity={0.7} />
    {[x0, x1].map((x) => <path key={`r${x}`} d={`M ${x - 14} ${pole - 10} L ${x + 14} ${pole + 10} M ${x + 14} ${pole - 10} L ${x - 14} ${pole + 10}`} stroke={COFFEE} strokeWidth={5} strokeLinecap="round" />)}
    {wet > 0 && Array.from({ length: 6 }, (_, i) => {
      const q = (now * 1.4 + hash(i + 31)) % 1, px = x0 + 40 + i * ((x1 - x0 - 80) / 5);
      return <ellipse key={i} cx={px} cy={pole + 12 + q * 60} rx={5} ry={8} fill={ISO.water[0]} opacity={wet * (1 - q)} />;
    })}
  </g>
);

/** The house front at the left of the yard: the plaster wall with its shaded corner, the tiled roof edge with its gutter, two barred windows with sills,
 *  a potted plant at the foot of the wall. People come into the yard round its side (the left edge). */
export const RumahDepan: React.FC<{ ground: number; amb: number }> = ({ ground, amb }) => (
  <g>
    <rect x={-40} y={620} width={400} height={ground - 620} fill={PEACH.wall} />
    <rect x={280} y={620} width={80} height={ground - 620} fill={PEACH.floorEdge} opacity={0.5} />
    <path d={`M -60 640 L 380 640 L 400 600 L -60 560 Z`} fill={RED} />
    <path d={`M -60 560 L 400 600 L 400 612 L -60 572 Z`} fill={ISO.organ[2]} />
    {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-40 + i * 56} y1={566 + i * 4.6} x2={-40 + i * 56} y2={640} stroke={ISO.organ[2]} strokeWidth={4} opacity={0.5} />)}
    <rect x={-60} y={636} width={460} height={14} fill={G3} />
    {[30, 190].map((x) => (
      <g key={x}>
        <rect x={x} y={780} width={120} height={170} fill={G1} opacity={0.8} />
        <rect x={x} y={780} width={120} height={60} fill={ISO.organ[0]} opacity={0.6} />
        {[0, 1, 2, 3].map((i) => <rect key={i} x={x + 10 + i * 30} y={780} width={7} height={170} fill={G3} />)}
        <rect x={x - 12} y={948} width={144} height={16} rx={4} fill={G3} />
      </g>
    ))}
    {/* the potted plant: a clay pot and a fan of long leaves swaying */}
    <g transform={`translate(260 ${ground})`}>
      {[-50, -20, 10, 40].map((a, i) => <ellipse key={i} transform={`rotate(${a + 5 * Math.sin(amb * TAU * 9 + i)} 0 -70)`} cx={0} cy={-150} rx={16} ry={80} fill={i % 2 ? ISO.leaf[1] : ISO.leaf[2]} />)}
      <path d="M -46 -80 L 46 -80 L 34 0 L -34 0 Z" fill={ISO.organ[2]} />
      <rect x={-52} y={-92} width={104} height={16} rx={6} fill={ISO.organ[1]} />
    </g>
  </g>
);

/** The picket fence behind the yard: wooden pickets with pointed tops on two rails (brown, so the white of the hung mattress stands out). */
export const Pagar: React.FC<{ x0: number; x1: number; ground: number }> = ({ x0, x1, ground }) => (
  <g>
    <rect x={x0} y={ground - 150} width={x1 - x0} height={14} fill={COFFEE} />
    <rect x={x0} y={ground - 70} width={x1 - x0} height={14} fill={COFFEE} />
    {Array.from({ length: Math.ceil((x1 - x0) / 46) }, (_, i) => <path key={i} d={`M ${x0 + i * 46} ${ground} L ${x0 + i * 46} ${ground - 190} L ${x0 + i * 46 + 15} ${ground - 214} L ${x0 + i * 46 + 30} ${ground - 190} L ${x0 + i * 46 + 30} ${ground} Z`} fill={i % 2 ? COFFEE_LIGHT : ISO.sand[2]} />)}
  </g>
);

/** A papaya tree: a thin grey-brown trunk with leaf scars, a crown of big lobed leaves on long stalks swaying, a few green and orange fruits under them. */
export const Pepaya: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <path d="M -14 0 Q -20 -260 -6 -520 L 12 -520 Q 4 -260 14 0 Z" fill={G2} />
    {[80, 160, 240, 320, 400, 470].map((y) => <path key={y} d={`M -10 ${-y} q 10 -6 20 0`} stroke={G3} strokeWidth={4} fill="none" />)}
    {[-70, -35, 0, 35, 70, 105, -105].map((a, i) => {
      const sw = a + 6 * Math.sin(amb * TAU * 8 + i);
      return (
        <g key={i} transform={`translate(3 -520) rotate(${sw})`}>
          <line x1={0} y1={0} x2={0} y2={-150} stroke={ISO.leaf[1]} strokeWidth={6} />
          <g transform="translate(0 -170)">{[-1, 0, 1].map((k) => <ellipse key={k} transform={`rotate(${k * 38})`} cx={0} cy={-26} rx={26} ry={50} fill={i % 2 ? ISO.leaf[1] : ISO.leaf[2]} />)}</g>
        </g>
      );
    })}
    {[[-20, -500, 0], [18, -495, 1], [0, -470, 0]].map(([x, y, r], i) => <ellipse key={i} cx={x} cy={y} rx={14} ry={22} fill={r ? HOTISH : ISO.leaf[2]} />)}
  </g>
);
const HOTISH = ISO.sun[2];

/** A sparrow on the fence top, side-on facing +x: a round brown body, a pale belly, a darker wing and tail, a short beak and a dot eye; it hops (`hop` px) and
 *  pecks (`peck` 0..1). The bird is an animal, not an object: its dot eye stays. */
export const Burung: React.FC<{ x: number; y: number; hop: number; peck: number }> = ({ x, y, hop, peck }) => (
  <g transform={`translate(${x} ${y - hop})`}>
    <path d="M -26 -14 L -48 -24 L -44 -8 Z" fill={COFFEE} />
    <ellipse cx={0} cy={-16} rx={26} ry={18} fill={COFFEE_LIGHT} />
    <ellipse cx={4} cy={-10} rx={16} ry={10} fill={SKIN_A} />
    <path d="M -16 -22 Q 2 -30 12 -16 Q -4 -12 -16 -22 Z" fill={COFFEE} />
    <g transform={`rotate(${peck * 40} 16 -26)`}>
      <circle cx={18} cy={-30} r={12} fill={COFFEE_LIGHT} />
      <path d="M 28 -32 L 38 -29 L 28 -26 Z" fill={SKIN_B} />
      <circle cx={21} cy={-33} r={2.6} fill={BLACK} />
    </g>
    <line x1={-4} y1={0} x2={-4} y2={4} stroke={SKIN_B} strokeWidth={3} /><line x1={6} y1={0} x2={6} y2={4} stroke={SKIN_B} strokeWidth={3} />
  </g>
);

/* ---------- the lens ---------- */

/** A dust mite (tungau) seen from above, the origin at its middle, heading +x: a pale oval body with its two tones and fine ridges, four legs a side that
 *  step in turn (`step` the gait phase), two short mouthparts in front; no eyes, no face (B44: it is drawn as the animal it is, too small for a face). */
export const Tungau: React.FC<{ s?: number; step: number; eat?: number }> = ({ s = 1, step, eat = 0 }) => (
  <g transform={`scale(${s})`}>
    {[-1, 1].map((sd) => [0, 1, 2, 3].map((i) => {
      const q = step + i * 1.6 + (sd > 0 ? Math.PI : 0), bx = 26 - i * 20, a = (sd * (60 + i * 25) * Math.PI) / 180 + 0.25 * Math.sin(q);
      const kx = bx + Math.sin(a) * 30, ky = sd * Math.abs(Math.cos(a)) * 26 + sd * 10, fx = kx + Math.sin(a) * 20 + 6 * Math.cos(q), fy = ky + sd * 16;
      return <path key={`${sd}${i}`} d={`M ${bx} ${sd * 14} L ${kx} ${ky} L ${fx} ${fy}`} fill="none" stroke={ISO.sand[2]} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />;
    }))}
    <ellipse cx={0} cy={0} rx={46} ry={32} fill={ISO.sand[0]} />
    <ellipse cx={4} cy={8} rx={40} ry={20} fill={ISO.sand[1]} opacity={0.6} />
    {[-14, 0, 14].map((y) => <path key={y} d={`M -30 ${y} Q 0 ${y - 6} 30 ${y}`} stroke={ISO.sand[2]} strokeWidth={2.5} fill="none" opacity={0.5} />)}
    {[-1, 1].map((sd) => <line key={sd} x1={44} y1={sd * 6} x2={58 + 4 * Math.sin(eat * 20)} y2={sd * (8 - 4 * Math.abs(Math.sin(eat * 20)))} stroke={ISO.sand[2]} strokeWidth={6} strokeLinecap="round" />)}
    {[-1, 1].map((sd) => <line key={`h${sd}`} x1={-30} y1={sd * 22} x2={-54} y2={sd * 34} stroke={ISO.sand[2]} strokeWidth={2} />)}
  </g>
);

/** A flake of skin (serpihan kulit): a thin irregular pale piece with a lighter edge, turning as it falls. */
export const Serpih: React.FC<{ s?: number; rot: number; i: number }> = ({ s = 1, rot, i }) => {
  const pts = Array.from({ length: 7 }, (_, k) => { const a = (k / 7) * TAU, r = 18 + hash(i * 7 + k) * 14; return `${Math.cos(a) * r * 1.4},${Math.sin(a) * r * 0.7}`; }).join(" ");
  return (
    <g transform={`scale(${s}) rotate(${rot})`}>
      <polygon points={pts} fill={SKIN_A} />
      <polygon points={pts} fill={WHITE} opacity={0.4} transform="scale(0.6) translate(-4 -3)" />
    </g>
  );
};

/** A kapok fibre: a long soft curl of white with a pale shade. */
export const Serat: React.FC<{ d: string; w?: number }> = ({ d, w = 14 }) => (
  <g fill="none" strokeLinecap="round">
    <path d={d} stroke={G4} strokeWidth={w} />
    <path d={d} stroke={WHITE} strokeWidth={w * 0.5} />
  </g>
);

/** A droplet of damp on a fibre: a round blue drop with a highlight; `s` grows it, `dry` 0..1 shrinks it to nothing with a wisp rising. */
export const Tetes: React.FC<{ x: number; y: number; s: number; dry: number; now: number }> = ({ x, y, s, dry, now }) => {
  const r = 14 * s * (1 - dry);
  return (
    <g>
      {r > 0.5 && <><circle cx={x} cy={y} r={r} fill={ISO.water[0]} opacity={0.85} /><circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill={WHITE} /></>}
      {dry > 0.05 && dry < 1 && <path d={`M ${x} ${y - 10} q 10 -20 0 -40 q -10 -20 0 -40`} transform={`translate(${4 * Math.sin(now * 6)} ${-20 * dry})`} stroke={WHITE} strokeWidth={5} fill="none" strokeLinecap="round" opacity={0.7 * Math.sin(dry * Math.PI)} />}
    </g>
  );
};

/** A mite egg: a small smooth oval, cream with a shine; `dead` 0..1 greys it and shrivels it (it will not hatch). */
export const Telur: React.FC<{ x: number; y: number; r?: number; dead: number }> = ({ x, y, r = 22, dead }) => (
  <g transform={`translate(${x} ${y}) scale(${1 - 0.2 * dead} ${1 - 0.35 * dead})`}>
    <ellipse rx={r} ry={r * 0.72} fill={dead > 0.5 ? G3 : WHITE} />
    <ellipse rx={r} ry={r * 0.72} fill={ISO.sand[0]} opacity={0.5 * (1 - dead)} />
    {dead > 0.3 && <path d={`M ${-r * 0.6} ${-r * 0.1} q ${r * 0.3} ${r * 0.2} ${r * 0.6} 0 q ${r * 0.3} ${-r * 0.2} ${r * 0.6} 0`} stroke={G2} strokeWidth={3} fill="none" opacity={dead} />}
    <ellipse cx={-r * 0.35} cy={-r * 0.25} rx={r * 0.25} ry={r * 0.15} fill={WHITE} opacity={0.8 * (1 - dead)} />
  </g>
);
