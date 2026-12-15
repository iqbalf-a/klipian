/* The people and the foods of "Makanan jatuh, belum lima menit?", drawn new for this video (B43, B70) in the chibi build of B131.
   - the boy in the kitchen, about eight: a tall quiff (jambul) over short sides, a white tee with green stripes, red shorts, bare feet on the tiles;
   - the lab hand: a long arm in a green scrub sleeve from the top edge, a light blue glove, steel tongs (B166 e: the whole hand, its sleeve to the
     frame edge).
   The foods of the study, drawn flat in two tones per part: a watermelon wedge, a slice of bread, a slice of buttered bread, a gummy candy (a small
   jelly bear shape with no face, B44). No party boys, no baby, no men in shorts, no father of the recent videos. Tokens only. */
import React from "react";
import { BLACK, BLUSH, G1, G2, G3, ISO, SKIN_A, SKIN_B, WHITE, YELLOW } from "../../src/design/index.ts";
import { TAU, lerp } from "./bits.tsx";

type P = { x: number; y: number };
export type Wajah = { mulut?: "senyum" | "o" | "ngeri" | "datar"; mata?: "buka" | "bulat" | "pejam"; lirik?: number; liriky?: number };

/** The watermelon wedge, its tip up, centred at (0, 0), `w` wide: the green rind arc at the bottom with its stripes, the pale band, the red flesh
 *  with black seeds, a wet gloss; `basah` 0..1 adds juice beads on the flesh. */
export const Semangka: React.FC<{ w: number; basah?: number }> = ({ w, basah = 0 }) => {
  const h = w * 0.78, top = -h / 2, bot = h / 2;
  const flesh = `M 0 ${top} L ${w * 0.47} ${bot - w * 0.12} Q 0 ${bot + w * 0.02} ${-w * 0.47} ${bot - w * 0.12} Z`;
  return (
    <g>
      <path d={`M ${-w / 2} ${bot - w * 0.13} Q 0 ${bot + w * 0.12} ${w / 2} ${bot - w * 0.13} L ${w * 0.47} ${bot - w * 0.05} Q 0 ${bot + w * 0.2} ${-w * 0.47} ${bot - w * 0.05} Z`} fill={ISO.leaf[2]} />
      {[-0.32, -0.12, 0.08, 0.28].map((q) => <path key={q} d={`M ${q * w} ${bot + w * 0.005} q ${w * 0.03} ${w * 0.03} ${w * 0.06} ${w * 0.02}`} fill="none" stroke={ISO.grass[2]} strokeWidth={w * 0.02} strokeLinecap="round" />)}
      <path d={`M ${-w * 0.49} ${bot - w * 0.12} Q 0 ${bot + w * 0.08} ${w * 0.49} ${bot - w * 0.12} L ${w * 0.47} ${bot - w * 0.155} Q 0 ${bot + w * 0.04} ${-w * 0.47} ${bot - w * 0.155} Z`} fill={ISO.leaf[0]} />
      <path d={flesh} fill={ISO.organ[1]} />
      <path d={`M ${w * 0.05} ${top + w * 0.1} L ${w * 0.43} ${bot - w * 0.16} Q ${w * 0.2} ${bot - w * 0.08} ${w * 0.1} ${bot - w * 0.08} Z`} fill={ISO.organ[2]} opacity={0.35} />
      {[[-0.12, 0.05], [0.1, 0.02], [-0.02, -0.12], [0.2, 0.2], [-0.24, 0.22], [0.02, 0.24], [0.1, -0.02]].map(([qx, qy], i) => { const x = qx * w, y = qy * h; return <path key={i} d={`M ${x} ${y - w * 0.025} Q ${x + w * 0.018} ${y + w * 0.01} ${x} ${y + w * 0.025} Q ${x - w * 0.018} ${y + w * 0.01} ${x} ${y - w * 0.025} Z`} fill={G1} />; })}
      <path d={`M ${-w * 0.08} ${top + w * 0.2} L ${-w * 0.2} ${top + w * 0.38}`} stroke={WHITE} strokeWidth={w * 0.025} strokeLinecap="round" opacity={0.55} />
      {basah > 0 && [[-0.15, 0.14], [0.16, 0.1], [0.0, 0.3], [-0.3, 0.3], [0.3, 0.32]].map(([qx, qy], i) => <ellipse key={i} cx={qx * w} cy={qy * h} rx={w * 0.03} ry={w * 0.022} fill={WHITE} opacity={0.55 * basah} />)}
    </g>
  );
};

/** A slice of bread straight on, centred at (0, 0), `w` wide: the brown crust round a pale crumb with holes; `mentega` lays a yellow pat on it. */
export const Roti: React.FC<{ w: number; mentega?: boolean }> = ({ w, mentega }) => {
  const h = w * 0.95, crust = `M ${-w * 0.42} ${h * 0.5} L ${-w * 0.46} ${-h * 0.12} Q ${-w * 0.56} ${-h * 0.5} ${-w * 0.2} ${-h * 0.5} Q 0 ${-h * 0.56} ${w * 0.2} ${-h * 0.5} Q ${w * 0.56} ${-h * 0.5} ${w * 0.46} ${-h * 0.12} L ${w * 0.42} ${h * 0.5} Z`;
  return (
    <g>
      <path d={crust} fill={ISO.soil[2]} />
      <path d={crust} fill={ISO.sand[0]} transform={`scale(0.86)`} />
      {[[-0.15, -0.1], [0.12, 0.05], [-0.05, 0.25], [0.2, -0.25], [-0.25, 0.15]].map(([qx, qy], i) => <ellipse key={i} cx={qx * w} cy={qy * h} rx={w * 0.03} ry={w * 0.018} fill={ISO.sand[1]} />)}
      {mentega && <g><rect x={-w * 0.18} y={-h * 0.12} width={w * 0.36} height={w * 0.24} rx={w * 0.04} fill={YELLOW} /><rect x={-w * 0.18} y={-h * 0.12} width={w * 0.36} height={w * 0.06} rx={w * 0.03} fill={ISO.sun[0]} /></g>}
    </g>
  );
};

/** A gummy candy: a small jelly bear outline (round head, two ears, a round belly, stubby arms and feet), translucent green, no face. */
export const Jeli: React.FC<{ w: number }> = ({ w }) => (
  <g>
    {[-1, 1].map((sd) => <circle key={`e${sd}`} cx={sd * w * 0.2} cy={-w * 0.48} r={w * 0.1} fill={ISO.leaf[1]} />)}
    <circle cx={0} cy={-w * 0.32} r={w * 0.22} fill={ISO.leaf[1]} />
    {[-1, 1].map((sd) => <ellipse key={`a${sd}`} cx={sd * w * 0.27} cy={-w * 0.02} rx={w * 0.1} ry={w * 0.07} fill={ISO.leaf[1]} />)}
    <ellipse cx={0} cy={w * 0.08} rx={w * 0.28} ry={w * 0.3} fill={ISO.leaf[1]} />
    {[-1, 1].map((sd) => <ellipse key={`f${sd}`} cx={sd * w * 0.16} cy={w * 0.38} rx={w * 0.12} ry={w * 0.08} fill={ISO.leaf[1]} />)}
    <ellipse cx={-w * 0.1} cy={-w * 0.02} rx={w * 0.08} ry={w * 0.16} fill={WHITE} opacity={0.35} />
    <ellipse cx={w * 0.08} cy={w * 0.14} rx={w * 0.14} ry={w * 0.16} fill={ISO.leaf[2]} opacity={0.3} />
  </g>
);

/** The lab arm from the top edge: a green scrub sleeve down to (x, y), a light blue glove round the steel tongs; `buka` 0..1 opens the tongs'
 *  tips (to let go). The held food is drawn by the caller between the tips, before this (the tips and the glove in front, B152 e). */
export const Capit: React.FC<{ x: number; y: number; buka: number }> = ({ x, y, buka }) => (
  <g>
    <rect x={x - 46} y={y - 1600} width={92} height={1540} rx={40} fill={ISO.leaf[2]} />
    <rect x={x + 6} y={y - 1600} width={30} height={1540} rx={14} fill={ISO.grass[2]} opacity={0.5} />
    <rect x={x - 50} y={y - 90} width={100} height={40} rx={14} fill={ISO.grass[2]} />
    {[-1, 1].map((sd) => <path key={sd} d={`M ${x + sd * 10} ${y - 20} L ${x + sd * (16 + 26 * buka)} ${y + 150} L ${x + sd * (6 + 26 * buka)} ${y + 152} L ${x + sd * 2} ${y - 20} Z`} fill={ISO.metal[1]} />)}
    <ellipse cx={x} cy={y - 24} rx={56} ry={44} fill={ISO.water[0]} />
    {[-1.5, -0.5, 0.5, 1.5].map((q) => <rect key={q} x={x + q * 22 - 9} y={y - 8} width={18} height={46} rx={9} fill={ISO.water[0]} />)}
    <rect x={x - 44} y={y - 4} width={88} height={10} rx={5} fill={ISO.water[1]} opacity={0.4} />
  </g>
);

/** A hand (palm and four fingers toward `dir` degrees), so it reads as a hand at any size (B166 e). */
export const Tangan: React.FC<{ at: P; u: number; dir?: number }> = ({ at: h, u, dir = 90 }) => (
  <g transform={`translate(${h.x} ${h.y}) rotate(${dir - 90})`}>
    {[-1.5, -0.5, 0.5, 1.5].map((q) => <rect key={q} x={q * 0.075 * u - 0.035 * u} y={0.04 * u} width={0.07 * u} height={0.17 * u} rx={0.035 * u} fill={SKIN_A} />)}
    <rect x={-0.22 * u} y={-0.06 * u} width={0.12 * u} height={0.07 * u} rx={0.035 * u} fill={SKIN_A} transform="rotate(-30)" />
    <circle r={0.16 * u} fill={SKIN_A} /><circle cx={0.04 * u} cy={0.05 * u} r={0.09 * u} fill={SKIN_B} opacity={0.4} />
  </g>
);

/** The boy standing, feet at (x, y), head H px tall. `bungkuk` 0..1 bends him forward from the hips toward the floor, his right arm (on the viewer's
 *  left) reaching to `raih`; his left hand on his knee. */
export const Anak: React.FC<{ x: number; y: number; H: number; f?: Wajah; amb: number; bungkuk?: number; raih: P; blink?: boolean }> = ({ x, y, H, f = {}, amb, bungkuk = 0, raih, blink }) => {
  const u = H / 1.7, legL = 0.7 * u, hip = { x, y: y - legL }, bw = 0.58 * u;
  const lean = -bungkuk * 38, rad = (lean * Math.PI) / 180;
  const at = (dx: number, dy: number): P => ({ x: hip.x + dx * Math.cos(rad) - dy * Math.sin(rad), y: hip.y + dx * Math.sin(rad) + dy * Math.cos(rad) });
  const shR = at(-0.52 * u, -0.78 * u), shL = at(0.52 * u, -0.78 * u), head = at(0, -1.0 * u - 0.5 * H);
  const knee = { x: x + 0.3 * u, y: y - 0.4 * u };
  const dx = raih.x - shR.x, dy = raih.y - shR.y, d = Math.hypot(dx, dy) || 1, len = Math.min(1.15 * u, d), hand = { x: shR.x + (dx / d) * len, y: shR.y + (dy / d) * len };
  const R = H / 2, er = R * 0.13, eyeY = R * 0.14, mata = blink && f.mata !== "pejam" ? "pejam" : f.mata ?? "buka", lx = (f.lirik ?? 0) * R * 0.1, ly = (f.liriky ?? 0) * R * 0.09;
  const breath = Math.sin(amb * TAU * 9) * 0.012 * u;
  return (
    <g>
      <ellipse cx={x} cy={y + 4} rx={0.8 * u} ry={0.1 * u} fill={BLACK} opacity={0.15} />
      {[-1, 1].map((sd) => <g key={sd}><rect x={x + sd * 0.24 * u - 0.15 * u} y={hip.y} width={0.3 * u} height={legL - 0.06 * u} rx={0.12 * u} fill={SKIN_A} /><ellipse cx={x + sd * 0.26 * u} cy={y - 0.04 * u} rx={0.2 * u} ry={0.09 * u} fill={SKIN_A} /><ellipse cx={x + sd * 0.3 * u} cy={y - 0.03 * u} rx={0.08 * u} ry={0.05 * u} fill={SKIN_B} opacity={0.5} /></g>)}
      <rect x={x - bw * 1.02} y={hip.y - 0.12 * u} width={bw * 2.04} height={0.38 * u} rx={0.12 * u} fill={ISO.organ[1]} />
      <g transform={`rotate(${lean} ${hip.x} ${hip.y})`}>
        <rect x={x - bw} y={hip.y - 0.98 * u + breath} width={bw * 2} height={0.98 * u} rx={0.3 * u} fill={WHITE} />
        {[0.2, 0.45, 0.7].map((q) => <rect key={q} x={x - bw} y={hip.y - 0.98 * u + q * u + breath} width={bw * 2} height={0.1 * u} fill={ISO.leaf[1]} />)}
        <rect x={x + bw * 0.25} y={hip.y - 0.98 * u + breath} width={bw * 0.75} height={0.98 * u} rx={0.28 * u} fill={G3} opacity={0.3} />
      </g>
      <line x1={shL.x} y1={shL.y} x2={knee.x} y2={knee.y} stroke={SKIN_A} strokeWidth={0.27 * u} strokeLinecap="round" />
      <Tangan at={knee} u={u} dir={100} />
      <g transform={`translate(${head.x} ${head.y}) rotate(${lean * 0.5})`}>
        {[-1, 1].map((sd) => <ellipse key={sd} cx={sd * R * 0.98} cy={eyeY + R * 0.04} rx={R * 0.15} ry={R * 0.2} fill={SKIN_B} />)}
        <ellipse rx={R * 1.02} ry={R} fill={SKIN_B} />
        <ellipse cx={-R * 0.05} cy={-R * 0.04} rx={R * 0.94} ry={R * 0.93} fill={SKIN_A} />
        {[-1, 1].map((sd) => (
          <g key={sd} transform={`translate(${sd * R * 0.37} ${eyeY})`}>
            {mata === "buka" && <><ellipse cx={lx} cy={ly} rx={er * 0.8} ry={er} fill={BLACK} /><circle cx={lx - er * 0.3} cy={ly - er * 0.38} r={er * 0.32} fill={WHITE} /></>}
            {mata === "bulat" && <><circle cx={lx} cy={ly} r={er * 1.15} fill={BLACK} /><circle cx={lx - er * 0.38} cy={ly - er * 0.42} r={er * 0.42} fill={WHITE} /></>}
            {mata === "pejam" && <path d={`M ${-er} 0 Q 0 ${er * 0.7} ${er} 0`} fill="none" stroke={BLACK} strokeWidth={er * 0.4} strokeLinecap="round" />}
            <path d={`M ${-R * 0.14} ${-R * 0.24} L ${R * 0.14} ${-R * 0.27}`} stroke={G1} strokeWidth={R * 0.07} strokeLinecap="round" transform={`rotate(${sd * (f.mulut === "ngeri" ? 12 : 0)} 0 ${-R * 0.25})`} />
            <ellipse cx={sd * R * 0.12} cy={R * 0.3} rx={R * 0.12} ry={R * 0.07} fill={BLUSH} opacity={0.45} />
          </g>
        ))}
        <ellipse cx={0} cy={eyeY + R * 0.18} rx={R * 0.06} ry={R * 0.045} fill={SKIN_B} />
        <g transform={`translate(0 ${eyeY + R * 0.42})`}>
          {(f.mulut ?? "senyum") === "senyum" && <path d={`M ${-R * 0.14} 0 Q 0 ${R * 0.12} ${R * 0.14} 0`} fill="none" stroke={BLACK} strokeWidth={R * 0.055} strokeLinecap="round" />}
          {f.mulut === "o" && <ellipse rx={R * 0.07} ry={R * 0.09} fill={G1} />}
          {f.mulut === "datar" && <rect x={-R * 0.09} y={-R * 0.02} width={R * 0.18} height={R * 0.045} rx={R * 0.02} fill={BLACK} />}
          {f.mulut === "ngeri" && <g><rect x={-R * 0.17} y={-R * 0.06} width={R * 0.34} height={R * 0.14} rx={R * 0.05} fill={G1} /><rect x={-R * 0.15} y={-R * 0.05} width={R * 0.3} height={R * 0.05} fill={WHITE} /></g>}
        </g>
        {/* the quiff: short dark sides and a tall swept tuft over the forehead */}
        <path d={`M ${-R * 1.0} ${R * 0.0} Q ${-R * 1.06} ${-R * 0.9} ${-R * 0.2} ${-R * 1.02} Q ${R * 0.8} ${-R * 1.06} ${R * 1.0} ${R * 0.0} Q ${R * 0.84} ${-R * 0.6} 0 ${-R * 0.64} Q ${-R * 0.84} ${-R * 0.6} ${-R * 1.0} ${R * 0.0} Z`} fill={G2} />
        <path d={`M ${-R * 0.5} ${-R * 0.72} Q ${-R * 0.4} ${-R * 1.5} ${R * 0.5} ${-R * 1.38} Q ${R * 0.2} ${-R * 1.2} ${R * 0.45} ${-R * 0.85} Q 0 ${-R * 0.92} ${-R * 0.5} ${-R * 0.72} Z`} fill={G1} />
      </g>
      <line x1={shR.x} y1={shR.y} x2={hand.x} y2={hand.y} stroke={SKIN_A} strokeWidth={0.27 * u} strokeLinecap="round" />
      <line x1={shR.x} y1={shR.y} x2={lerp(shR.x, hand.x, 0.3)} y2={lerp(shR.y, hand.y, 0.3)} stroke={WHITE} strokeWidth={0.33 * u} strokeLinecap="round" />
      <Tangan at={hand} u={u} dir={(Math.atan2(dy, dx) * 180) / Math.PI} />
    </g>
  );
};
