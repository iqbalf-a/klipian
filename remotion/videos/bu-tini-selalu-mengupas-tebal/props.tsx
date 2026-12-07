/* The things of "Bu Tini mengupas tebal", drawn new for this video (B42, B89): flat, two or three tones per part, no outlines, tokens only, light from the top
   left. Green means chlorophyll only and red the toxin or heat only, so nothing else here is green or red. Objects have no faces (B44). */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, PLASTER, STEAM, WHITE } from "../../src/design/index.ts";
import { TAU, hash, lerp } from "./bits.tsx";

const mix = (u: number) => Math.max(0, Math.min(1, u));

/** A potato: a lumpy oval (rx, ry) at (x, y), turned `rot` degrees, its skin in sand tones; `green` (0..1) paints the sunlit side green, `sprout` (0..1) grows
 *  pale shoots from two eyes, `peel` (0..1) shows how much of its right side is peeled (pale flesh with a green rim where the skin was green). */
export const Kentang: React.FC<{ x: number; y: number; rx: number; ry: number; rot?: number; green?: number; sprout?: number; peel?: number; seed?: number; thinPeel?: boolean }> = ({ x, y, rx, ry, rot = 0, green = 0, sprout = 0, peel = 0, seed = 0, thinPeel }) => {
  const n = 18, pts = Array.from({ length: n }, (_, i) => { const q = (i / n) * TAU, w = 1 + 0.05 * Math.sin(q * 3 + seed) + 0.03 * Math.cos(q * 5 + seed * 2); return [Math.cos(q) * rx * w, Math.sin(q) * ry * w]; });
  const mid = (a: number[], b: number[]) => `${(a[0] + b[0]) / 2} ${(a[1] + b[1]) / 2}`;
  const d = `M ${mid(pts[n - 1], pts[0])} ${pts.map((p, i) => `Q ${p[0]} ${p[1]} ${mid(p, pts[(i + 1) % n])}`).join(" ")} Z`;   // a smooth lump through the midpoints
  const id = `kentang-${seed}-${Math.round(x)}-${Math.round(y)}`;
  const eyes = [[-0.45, -0.3], [0.1, 0.35], [0.5, -0.15], [-0.2, 0.05]];
  const px = rx * (1 - 2 * peel);                                   // the peel edge runs from the right side leftwards
  return (
    <g transform={`translate(${x} ${y}) rotate(${rot})`}>
      <clipPath id={id}><path d={d} /></clipPath>
      <ellipse cx={rx * 0.08} cy={ry * 0.9} rx={rx * 0.9} ry={ry * 0.16} fill={BLACK} opacity={0.12} />
      <g clipPath={`url(#${id})`}>
        <rect x={-rx * 1.2} y={-ry * 1.2} width={rx * 2.4} height={ry * 2.4} fill={ISO.sand[1]} />
        <ellipse cx={rx * 0.3} cy={ry * 0.45} rx={rx * 1.0} ry={ry * 0.7} fill={ISO.sand[2]} opacity={0.6} />
        <ellipse cx={-rx * 0.3} cy={-ry * 0.4} rx={rx * 0.5} ry={ry * 0.3} fill={ISO.sand[0]} opacity={0.7} />
        {green > 0 && <ellipse cx={-rx * 0.15} cy={-ry * 0.35} rx={rx * 0.85} ry={ry * 0.62} fill={ISO.leaf[1]} opacity={0.85 * green} />}
        {green > 0 && <ellipse cx={-rx * 0.3} cy={-ry * 0.5} rx={rx * 0.4} ry={ry * 0.25} fill={ISO.leaf[0]} opacity={0.7 * green} />}
        {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={(hash(i + seed * 7) - 0.5) * rx * 1.7} cy={(hash(i + 50 + seed * 7) - 0.5) * ry * 1.6} rx={rx * 0.03} ry={ry * 0.02} fill={ISO.sand[2]} opacity={0.6} />)}
        {eyes.map(([ex, ey], i) => <path key={i} d={`M ${ex * rx - 9} ${ey * ry} Q ${ex * rx} ${ey * ry - 8} ${ex * rx + 9} ${ey * ry} Q ${ex * rx} ${ey * ry - 3} ${ex * rx - 9} ${ey * ry} Z`} fill={ISO.sand[2]} />)}
        {peel > 0 && (
          <g>
            {!thinPeel && green > 0 && <rect x={px - 10} y={-ry * 1.2} width={rx * 2.4} height={ry * 2.4} fill={ISO.leaf[2]} opacity={0.9 * green} />}
            <rect x={px + (thinPeel ? 0 : 8)} y={-ry * 1.2} width={rx * 2.4} height={ry * 2.4} fill={thinPeel && green > 0 ? ISO.leaf[0] : PLASTER} />
            {thinPeel && green > 0 && <rect x={px + rx * 0.5} y={-ry * 1.2} width={rx * 2.4} height={ry * 2.4} fill={PLASTER} />}
            <ellipse cx={px + rx * 0.5} cy={-ry * 0.3} rx={rx * 0.3} ry={ry * 0.2} fill={WHITE} opacity={0.5} />
          </g>
        )}
      </g>
      {sprout > 0 && [[-0.45, -0.3, -1], [0.5, -0.15, 1]].map(([ex, ey, sd], i) => {
        const L = 70 * sprout * (i ? 0.8 : 1), bx = ex * rx, by = ey * ry * 1.6 - ry * 0.4;
        return (
          <g key={i}>
            <path d={`M ${bx} ${by} Q ${bx + sd * L * 0.2} ${by - L * 0.6} ${bx + sd * L * 0.5} ${by - L}`} fill="none" stroke={ISO.brain[0]} strokeWidth={10} strokeLinecap="round" />
            <circle cx={bx + sd * L * 0.5} cy={by - L} r={8 * Math.min(1, sprout * 1.5)} fill={WHITE} />
          </g>
        );
      })}
    </g>
  );
};

/** A peel ribbon starting at (x, y), curling down and away for `len` px; `thick` peels carry the green layer and flesh under the skin, a thin one is skin only. */
export const Pita: React.FC<{ x: number; y: number; len: number; thick: boolean; green?: number; dir?: 1 | -1; w?: number }> = ({ x, y, len, thick, green = 1, dir = 1, w = 34 }) => {
  if (len <= 2) return null;
  const n = 14, pts = Array.from({ length: n + 1 }, (_, i) => { const u = i / n, q = u * 2.2; return { x: x + dir * (len * 0.45 * Math.sin(q) + u * len * 0.25), y: y + len * 0.55 * (1 - Math.cos(q)) * 0.9 + u * len * 0.3 }; });
  const band = (off: number, wd: number, col: string, key: string) => {
    const L = pts.map((p, i) => { const a = pts[Math.min(n, i + 1)], b = pts[Math.max(0, i - 1)], dx = a.x - b.x, dy = a.y - b.y, m = Math.hypot(dx, dy) || 1; return { x: p.x - (dy / m) * off, y: p.y + (dx / m) * off }; });
    const R = pts.map((p, i) => { const a = pts[Math.min(n, i + 1)], b = pts[Math.max(0, i - 1)], dx = a.x - b.x, dy = a.y - b.y, m = Math.hypot(dx, dy) || 1; return { x: p.x - (dy / m) * (off + wd), y: p.y + (dx / m) * (off + wd) }; });
    return <path key={key} d={`M ${L.map((p) => `${p.x} ${p.y}`).join(" L ")} L ${R.reverse().map((p) => `${p.x} ${p.y}`).join(" L ")} Z`} fill={col} />;
  };
  const sw = thick ? w * 0.3 : w * 0.45;
  return (
    <g>
      {band(0, sw, ISO.sand[2], "kulit")}
      {thick && green > 0 && band(sw, w * 0.3, ISO.leaf[1], "hijau")}
      {thick && band(sw + (green > 0 ? w * 0.3 : 0), w * 0.4, PLASTER, "daging")}
    </g>
  );
};

/** A kitchen knife: the steel blade (two tones, a bright edge) and a wooden handle with two rivets; (x, y) is where the handle meets the blade. */
export const Pisau: React.FC<{ x: number; y: number; ang: number; s?: number }> = ({ x, y, ang, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${ang}) scale(${s})`}>
    <path d="M 0 -14 L 150 -10 Q 176 -6 184 4 L 0 14 Z" fill={G4} />
    <path d="M 0 4 L 184 4 L 0 14 Z" fill={G3} />
    <rect x={-104} y={-16} width={108} height={32} rx={14} fill={COFFEE_LIGHT} />
    <rect x={-104} y={2} width={108} height={14} rx={7} fill={COFFEE} />
    {[-76, -30].map((rx) => <circle key={rx} cx={rx} cy={-2} r={5} fill={G4} />)}
  </g>
);

/** Peeling in someone's hands at scale s: the potato held at (x, y), the knife going down its right side over phase p (0..1), the ribbon growing.
 *  Returns the drawing and where the two hands go (the left holds the potato, the right the knife's handle). */
export const kupas = (x: number, y: number, s: number, p: number, thick: boolean, green: number, peeled = 0.25, thinPeel = false) => {
  const ky = y + (-40 + 70 * p) * s, kx = x + 46 * s;
  const node = (
    <g>
      <Kentang x={x} y={y} rx={58 * s} ry={42 * s} rot={-10} green={green} peel={peeled} seed={3} thinPeel={thinPeel} />
      <Pita x={kx + 4 * s} y={ky} len={(30 + 90 * p) * s} thick={thick} green={green} w={(thick ? 22 : 12) * s} />
      <Pisau x={kx + 34 * s} y={ky + 8 * s} ang={200} s={0.42 * s} />
    </g>
  );
  return { node, potHand: { x: x - 52 * s, y: y + 22 * s }, knifeHand: { x: kx + 58 * s, y: ky + 12 * s } };
};

/** A round plastic basin seen from the side, with what is in it (children drawn behind the front rim). */
export const Baskom: React.FC<{ x: number; y: number; w: number; tone?: readonly [string, string, string]; children?: React.ReactNode; tilt?: number }> = ({ x, y, w, tone = ISO.water, children, tilt = 0 }) => {
  const h = w * 0.36;
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt} 0 ${-h / 2})`}>
      <ellipse cx={0} cy={4} rx={w * 0.46} ry={w * 0.06} fill={BLACK} opacity={0.12} />
      <ellipse cx={0} cy={-h} rx={w / 2} ry={w * 0.1} fill={tone[2]} />
      {children}
      <path d={`M ${-w / 2} ${-h} L ${-w * 0.36} 0 L ${w * 0.36} 0 L ${w / 2} ${-h} Q 0 ${-h + w * 0.12} ${-w / 2} ${-h} Z`} fill={tone[0]} />
      <path d={`M ${w * 0.12} ${-h + w * 0.08} L ${w / 2} ${-h} L ${w * 0.36} 0 L ${w * 0.1} 0 Z`} fill={tone[1]} />
      <rect x={-w / 2 - 6} y={-h - 8} width={w + 12} height={14} rx={7} fill={tone[1]} />
    </g>
  );
};

/** A pile of peel ribbons inside a basin (n small curls), drawn round (0, 0) for the basin's children slot. */
export const Tumpukan: React.FC<{ w: number; n: number; y0: number }> = ({ w, n, y0 }) => (
  <g>
    {Array.from({ length: n }, (_, i) => {
      const cx = (hash(i + 20) - 0.5) * w * 0.7, cy = y0 - hash(i + 40) * 24;
      return <path key={i} d={`M ${cx - 26} ${cy} Q ${cx} ${cy - 30} ${cx + 26} ${cy} Q ${cx} ${cy - 12} ${cx - 26} ${cy} Z`} fill={i % 3 === 0 ? ISO.leaf[1] : i % 3 === 1 ? ISO.sand[2] : PLASTER} />;
    })}
  </g>
);

/** A tall rubbish bin with a swinging lid (open 0..1), grey plastic with two ridges. */
export const Tong: React.FC<{ x: number; y: number; open: number }> = ({ x, y, open }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={96} ry={12} fill={BLACK} opacity={0.14} />
    <path d="M -86 -300 L -74 0 L 74 0 L 86 -300 Z" fill={ISO.stone[1]} />
    <path d="M 30 -300 L 86 -300 L 74 0 L 28 0 Z" fill={ISO.stone[2]} />
    {[-210, -110].map((yy) => <rect key={yy} x={-84} y={yy} width={168} height={14} rx={7} fill={ISO.stone[0]} opacity={0.7} />)}
    <g transform={`rotate(${-open * 100} -92 -300)`}>
      <rect x={-96} y={-322} width={192} height={24} rx={10} fill={ISO.stone[0]} />
      <rect x={-24} y={-340} width={48} height={20} rx={8} fill={ISO.stone[2]} />
    </g>
  </g>
);

/** A low wooden stool (dingklik): a thick seat plank and two splayed legs; (x, y) is the middle of the seat top, h the height to the floor. */
export const Dingklik: React.FC<{ x: number; y: number; h: number; w?: number }> = ({ x, y, h, w = 150 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={h + 2} rx={w * 0.6} ry={10} fill={BLACK} opacity={0.12} />
    <path d={`M ${-w * 0.36} 10 L ${-w * 0.46} ${h} L ${-w * 0.32} ${h} L ${-w * 0.24} 10 Z`} fill={COFFEE} />
    <path d={`M ${w * 0.36} 10 L ${w * 0.46} ${h} L ${w * 0.32} ${h} L ${w * 0.24} 10 Z`} fill={COFFEE} />
    <rect x={-w / 2} y={0} width={w} height={22} rx={6} fill={COFFEE_LIGHT} />
    <rect x={-w / 2} y={14} width={w} height={8} rx={4} fill={COFFEE} />
  </g>
);

/** A burlap sack of potatoes, open at the top: (x, y) the middle of its foot; `green` greens the top potatoes, `sprout` grows their shoots, `lift` raises it. */
export const Karung: React.FC<{ x: number; y: number; green: number; sprout: number; s?: number }> = ({ x, y, green, sprout, s = 1 }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`}>
    <ellipse cx={0} cy={4} rx={120} ry={14} fill={BLACK} opacity={0.14} />
    <path d="M -110 -220 Q -130 -100 -104 0 L 104 0 Q 130 -100 110 -220 Z" fill={ISO.sand[1]} />
    <path d="M 40 -220 L 110 -220 Q 130 -100 104 0 L 50 0 Z" fill={ISO.sand[2]} />
    {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-112} y={-200 + i * 22} width={224} height={6} fill={ISO.sand[2]} opacity={0.35} />)}
    {[[-60, -236, 0.9], [8, -250, 1], [70, -232, 0.85], [-24, -214, 0.8], [44, -212, 0.8]].map(([px, py, k], i) => (
      <Kentang key={i} x={px} y={py} rx={46 * k} ry={34 * k} rot={i * 23 - 30} green={i < 3 ? green : green * 0.6} sprout={i % 2 === 0 ? sprout : sprout * 0.7} seed={i + 10} />
    ))}
    <path d="M -116 -214 Q 0 -196 116 -214 L 112 -196 Q 0 -178 -112 -196 Z" fill={ISO.sand[0]} />
  </g>
);

/** A louvre window (nako): a white frame, the sky outside (brightness `sun`), seven tilted glass slats. (x, y) is the top left. */
export const Nako: React.FC<{ x: number; y: number; w: number; h: number; sun: number }> = ({ x, y, w, h, sun }) => (
  <g transform={`translate(${x} ${y})`}>
    <rect x={-18} y={-18} width={w + 36} height={h + 36} rx={6} fill={WHITE} />
    <rect x={0} y={0} width={w} height={h} fill={G2} />
    <rect x={0} y={0} width={w} height={h} fill={ISO.sun[0]} opacity={sun} />
    <circle cx={w * 0.3} cy={h * 0.3} r={w * 0.18} fill={WHITE} opacity={0.5 * sun} />
    {Array.from({ length: 7 }, (_, i) => (
      <g key={i} transform={`translate(0 ${(i + 0.5) * (h / 7)})`}>
        <path d={`M 0 -10 L ${w} -10 L ${w} 12 L 0 12 Z`} fill={STEAM} opacity={0.45} />
        <rect x={0} y={10} width={w} height={4} fill={WHITE} opacity={0.7} />
      </g>
    ))}
    <rect x={w / 2 - 6} y={0} width={12} height={h} fill={WHITE} />
    <rect x={-18} y={h + 8} width={w + 36} height={16} rx={4} fill={G4} />
  </g>
);

/** A wooden cupboard with two doors (open 0..1 swings the right door; inside it is dark); (x, y) the top left. `inside` is drawn in its dark belly. */
export const Lemari: React.FC<{ x: number; y: number; w: number; h: number; open: number; inside?: React.ReactNode }> = ({ x, y, w, h, open, inside }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={w / 2} cy={h + 4} rx={w * 0.6} ry={12} fill={BLACK} opacity={0.12} />
    <rect x={0} y={0} width={w} height={h} rx={8} fill={COFFEE} />
    <rect x={14} y={70} width={w - 28} height={h - 90} fill={G1} />
    {inside}
    <rect x={14} y={14} width={w - 28} height={44} rx={4} fill={COFFEE_LIGHT} />
    <rect x={14} y={70} width={(w - 28) / 2 - 3} height={h - 90} rx={4} fill={COFFEE_LIGHT} />
    <rect x={30} y={90} width={(w - 28) / 2 - 35} height={h - 130} rx={4} fill={COFFEE} opacity={0.45} />
    <circle cx={w / 2 - 16} cy={h / 2 + 30} r={7} fill={G1} />
    <g transform={`translate(${w / 2 + 3} 70) scale(${Math.cos(open * Math.PI * 0.85)} 1)`}>
      <rect x={0} y={0} width={(w - 28) / 2 - 3} height={h - 90} rx={4} fill={open > 0.55 ? COFFEE : COFFEE_LIGHT} />
      <rect x={14} y={20} width={(w - 28) / 2 - 31} height={h - 130} rx={4} fill={COFFEE} opacity={0.45} />
      <circle cx={14} cy={h / 2 - 40} r={7} fill={G1} />
    </g>
    <rect x={-8} y={-14} width={w + 16} height={18} rx={4} fill={COFFEE} />
  </g>
);

/** A wooden work top on four legs, its front edge, and whatever stands on it (children); (x0..x1) the width, y the top. */
export const MejaKayu: React.FC<{ x0: number; x1: number; y: number; floorY: number; children?: React.ReactNode }> = ({ x0, x1, y, floorY, children }) => (
  <g>
    <ellipse cx={(x0 + x1) / 2} cy={floorY + 2} rx={(x1 - x0) * 0.55} ry={12} fill={BLACK} opacity={0.12} />
    {[x0 + 22, x1 - 46].map((lx) => <rect key={lx} x={lx} y={y + 30} width={24} height={floorY - y - 30} fill={COFFEE} />)}
    <rect x={x0} y={y} width={x1 - x0} height={36} rx={6} fill={COFFEE_LIGHT} />
    <rect x={x0} y={y + 24} width={x1 - x0} height={12} rx={4} fill={COFFEE} />
    {children}
  </g>
);

/** A golden potato patty (perkedel), seen from the side a little from above; `bite` cuts a round bite out of its right side. */
export const Perkedel: React.FC<{ x: number; y: number; r: number; bite?: number; pale?: boolean }> = ({ x, y, r, bite = 0, pale }) => {
  const id = `gigit-${Math.round(x)}-${Math.round(y)}`;
  return (
    <g transform={`translate(${x} ${y})`}>
      {bite > 0 && <clipPath id={id}><path d={`M ${-r * 2} ${-r * 2} L ${r * 2} ${-r * 2} L ${r * 2} ${r * 2} L ${-r * 2} ${r * 2} Z M ${r * 0.95} ${-r * 0.1} m ${-r * 0.55 * bite} 0 a ${r * 0.55 * bite} ${r * 0.55 * bite} 0 1 0 ${r * 1.1 * bite} 0 a ${r * 0.55 * bite} ${r * 0.55 * bite} 0 1 0 ${-r * 1.1 * bite} 0`} clipRule="evenodd" /></clipPath>}
      <g clipPath={bite > 0 ? `url(#${id})` : undefined}>
        <ellipse cx={0} cy={r * 0.25} rx={r} ry={r * 0.55} fill={pale ? ISO.sand[1] : ISO.brass[2]} />
        <ellipse cx={0} cy={0} rx={r} ry={r * 0.5} fill={pale ? ISO.sand[0] : ISO.brass[1]} />
        <ellipse cx={-r * 0.25} cy={-r * 0.12} rx={r * 0.5} ry={r * 0.2} fill={pale ? WHITE : ISO.brass[0]} opacity={0.8} />
        {[[-0.4, 0.1], [0.2, -0.15], [0.5, 0.12], [-0.05, 0.2]].map(([a, b], i) => <circle key={i} cx={a * r} cy={b * r} r={r * 0.06} fill={pale ? ISO.sand[2] : COFFEE} />)}
      </g>
    </g>
  );
};

/** A white plate seen from the front a little from above, with perkedels on it. */
export const Piring: React.FC<{ x: number; y: number; w: number; n: number; bite?: number }> = ({ x, y, w, n, bite = 0 }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={6} rx={w * 0.52} ry={w * 0.12} fill={BLACK} opacity={0.12} />
    <ellipse cx={0} cy={0} rx={w / 2} ry={w * 0.13} fill={G4} />
    <ellipse cx={0} cy={-3} rx={w * 0.34} ry={w * 0.08} fill={WHITE} />
    {Array.from({ length: n }, (_, i) => <Perkedel key={i} x={(i - (n - 1) / 2) * w * 0.26} y={-w * 0.06 - (i % 2) * 6} r={w * 0.15} bite={i === n - 1 ? bite : 0} />)}
  </g>
);

/** A glass of sweet tea with its steam (on the loop clock). */
export const GelasTeh: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => (
  <g transform={`translate(${x} ${y})`}>
    <path d="M -34 -110 L -28 0 L 28 0 L 34 -110 Z" fill={STEAM} opacity={0.55} />
    <path d="M -31 -86 L -28 0 L 28 0 L 31 -86 Z" fill={COFFEE_LIGHT} opacity={0.9} />
    <path d="M 10 -86 L 31 -86 L 28 0 L 12 0 Z" fill={COFFEE} opacity={0.5} />
    <rect x={-22} y={-104} width={8} height={96} rx={4} fill={WHITE} opacity={0.5} />
    {[0, 1, 2].map((i) => { const q = (amb * 60 * 0.5 + i / 3) % 1; return <path key={i} d={`M ${-10 + i * 10} ${-120 - q * 90} q 12 -16 0 -32`} fill="none" stroke={G3} strokeWidth={6} strokeLinecap="round" opacity={(1 - q) * 0.6} />; })}
  </g>
);

/** A wall tap over a bucket: a drop falls every 1.25 s of loop time. */
export const Keran: React.FC<{ x: number; y: number; amb: number; dropTo: number }> = ({ x, y, amb, dropTo }) => {
  const q = (amb * 48) % 1;
  return (
    <g transform={`translate(${x} ${y})`}>
      <rect x={-12} y={-40} width={24} height={60} rx={6} fill={G3} />
      <path d="M -12 10 L 50 10 Q 66 10 66 26 L 66 40 L 50 40 L 50 26 L -12 26 Z" fill={G4} />
      <rect x={20} y={-16} width={30} height={14} rx={6} fill={G2} />
      <ellipse cx={58} cy={52 + q * (dropTo - 52)} rx={7} ry={10} fill={ISO.water[0]} opacity={q < 0.95 ? 0.9 : 0} />
    </g>
  );
};

/** A bucket of water with peeled potatoes floating, a light ripple. */
export const Ember: React.FC<{ x: number; y: number; amb: number; n: number }> = ({ x, y, amb, n }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={86} ry={11} fill={BLACK} opacity={0.12} />
    <path d="M -80 -150 L -64 0 L 64 0 L 80 -150 Z" fill={G4} />
    <path d="M 26 -150 L 80 -150 L 64 0 L 24 0 Z" fill={G3} />
    <ellipse cx={0} cy={-150} rx={80} ry={16} fill={ISO.water[0]} />
    {Array.from({ length: n }, (_, i) => <ellipse key={i} cx={-44 + i * 30} cy={-154 + 3 * Math.sin(amb * TAU * 16 + i)} rx={20} ry={11} fill={PLASTER} />)}
    <rect x={-84} y={-160} width={168} height={12} rx={6} fill={G3} />
  </g>
);

/** A banknote (blue), a little bent, for Dodi's thought. */
export const Uang: React.FC<{ x: number; y: number; rot: number; s?: number }> = ({ x, y, rot, s = 1 }) => (
  <g transform={`translate(${x} ${y}) rotate(${rot}) scale(${s})`}>
    <rect x={-70} y={-34} width={140} height={68} rx={6} fill={ISO.water[1]} />
    <rect x={-58} y={-24} width={116} height={48} rx={4} fill={ISO.water[0]} />
    <circle cx={-22} cy={0} r={16} fill={ISO.water[2]} />
    <rect x={8} y={-10} width={40} height={8} rx={4} fill={ISO.water[2]} /><rect x={8} y={6} width={28} height={8} rx={4} fill={ISO.water[2]} />
  </g>
);

/** A woven market bag (tas anyaman) in straw tones with two handles. (x, y) is where the handles meet the hand. */
export const TasAnyaman: React.FC<{ s?: number }> = ({ s = 1 }) => (
  <g transform={`scale(${s})`}>
    <path d="M -40 0 Q -36 -30 -10 -26 M 40 0 Q 36 -30 10 -26" fill="none" stroke={ISO.brass[2]} strokeWidth={8} />
    <path d="M -62 20 L 62 20 L 52 130 L -52 130 Z" fill={ISO.brass[0]} />
    {[40, 66, 92, 116].map((yy) => <rect key={yy} x={-58} y={yy} width={114} height={7} fill={ISO.brass[1]} />)}
    <path d="M 20 20 L 62 20 L 52 130 L 22 130 Z" fill={ISO.brass[1]} opacity={0.6} />
  </g>
);

/** A string of shallots hanging from a nail, swaying on the loop clock. */
export const Bawang: React.FC<{ x: number; y: number; amb: number; n?: number }> = ({ x, y, amb, n = 6 }) => (
  <g transform={`translate(${x} ${y}) rotate(${4 * Math.sin(amb * TAU * 9)})`}>
    <circle cx={0} cy={0} r={6} fill={G2} />
    <line x1={0} y1={0} x2={0} y2={n * 40} stroke={ISO.sand[2]} strokeWidth={5} />
    {Array.from({ length: n }, (_, i) => (
      <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * 20} ${30 + i * 38})`}>
        <path d="M 0 -26 Q 22 -6 18 10 Q 0 24 -18 10 Q -22 -6 0 -26 Z" fill={ISO.brain[1]} />
        <path d="M 4 -20 Q 20 -4 16 10 Q 8 18 4 14 Z" fill={ISO.brain[2]} />
      </g>
    ))}
  </g>
);

/** Plastic bags of white crackers hanging on a line, each swaying a little apart. */
export const KerupukGantung: React.FC<{ x0: number; x1: number; y: number; amb: number }> = ({ x0, x1, y, amb }) => {
  const n = Math.max(2, Math.round((x1 - x0) / 120));
  return (
    <g>
      <line x1={x0} y1={y} x2={x1} y2={y} stroke={G2} strokeWidth={4} />
      {Array.from({ length: n }, (_, i) => {
        const bx = lerp(x0 + 50, x1 - 50, i / (n - 1));
        return (
          <g key={i} transform={`translate(${bx} ${y}) rotate(${5 * Math.sin(amb * TAU * 8 + i * 1.7)})`}>
            <path d="M -40 10 L 40 10 L 46 150 L -46 150 Z" fill={WHITE} opacity={0.55} />
            {[[-18, 50], [14, 70], [-10, 104], [20, 120], [-26, 132]].map(([cx, cy], j) => <circle key={j} cx={cx} cy={cy} r={16} fill={mix(j / 5) > 0.5 ? G4 : ISO.brass[0]} />)}
            <rect x={-44} y={0} width={88} height={16} rx={4} fill={G3} />
          </g>
        );
      })}
    </g>
  );
};
