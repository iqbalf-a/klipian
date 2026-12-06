/* Pintu kulkas dibiarkan terbuka? Dapurmu malah makin panas: look iso, voice first (B88). B106: four places on one strip, the camera whips between them:
   the kitchen (the fridge with its door open: a real cavity with shelves and food, a thick door with bins), the fridge cut in half (thermostat, compressor,
   the refrigerant loop), the electricity meter on the terrace, and the fridge seen from behind (the hot coil, the compressor niche, the room thermometer).
   The hook backdrop is frost (B95): the fridge on a cold blue ground; the kitchen comes in as the camera pulls back and goes out again in the loop-back so
   the last frame is the first. Everything is a pure function of the frame (plan.ts). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, HOT1, HOT2, ISO, IsoBlock, IsoCavity, IsoTurned, Motes, Pill, Polys, RED, STEAM,
  TopText, WHITE, YELLOW, cylinder, isoAt, isoOrder, layerTransform, planeXZ, planeYZ, ptsAttr, smoothPath, turnedAt, useFonts, type P2, type P3, type StoryT, type Tones,
} from "../../src/design/index.ts";
import { FRIDGE, O, PLACE, SPAN, U, makePlan } from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], U, O);
const { w: FW, d: FD, t: FT, h: FH, split: FS } = FRIDGE;
const TAU = Math.PI * 2;

/** A standing can, jar or pot (a vertical cylinder). */
const Can: React.FC<{ x: number; y: number; z0: number; z1: number; r: number; tones: Tones; r1?: number }> = ({ x, y, z0, z1, r, tones, r1 }) => (
  <Polys polys={cylinder([x, y, z0], [x, y, z1], r, r1 ?? r, [1, 0, 0], [0, 1, 0], U, O)} tones={tones} />
);
/** A box with the kit's corner names (a, b) in the scene's own frame. */
const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={U} o={O} tones={tones} /></g>;

// ------------------------------------------------------------------------------------------------------------------------------------- the fridge (kitchen)
/** What is inside the cabin, bottom up and back to front: the crisper with vegetables, three glass shelves with food, the cabin gauge on the left inner wall. */
const Inside: React.FC<{ gauge: number }> = ({ gauge }) => {
  const x0 = 0.035, x1 = FW - 0.035, y0 = 0.04, y1 = FD;
  const shelf = (z: number) => <Box a={[x0, y0, z]} b={[x1, y1 - 0.02, z + 0.014]} tones={ISO.water} op={0.45} />;
  return (
    <g>
      {/* the gauge on the left inner wall: a mercury bar that wanders while the door is open */}
      <g transform={planeYZ(x0, U, O)}>
        <rect x={0.42} y={0.5} width={0.035} height={0.22} rx={0.017} fill={G4} stroke={G3} strokeWidth={0.006} />
        <rect x={0.4245} y={0.505} width={0.026} height={0.2 * gauge + 0.005} rx={0.013} fill={gauge > 0.55 ? RED : ISO.water[1]} />
      </g>
      {/* the crisper: its floor, then the vegetables standing on it */}
      <Box a={[0.05, 0.08, 0.1]} b={[x1 - 0.015, y1 - 0.03, 0.112]} tones={ISO.water} op={0.5} />
      <Can x={0.2} y={0.3} z0={0.112} z1={0.24} r={0.075} tones={ISO.leaf} />
      <Can x={0.42} y={0.36} z0={0.112} z1={0.2} r={0.06} tones={ISO.grass} />
      {/* the crisper drawer, open on top under the glass shelf: its clear front and right side come after the vegetables (B106 h) */}
      <Box a={[x1 - 0.035, 0.08, 0.1]} b={[x1 - 0.015, y1 - 0.03, 0.27]} tones={ISO.water} op={0.35} />
      <Box a={[0.05, y1 - 0.05, 0.1]} b={[x1 - 0.015, y1 - 0.03, 0.27]} tones={ISO.water} op={0.35} />
      {shelf(0.3)}
      <Box a={[0.08, 0.1, 0.314]} b={[0.2, 0.22, 0.56]} tones={ISO.plastic} />
      <Can x={0.32} y={0.22} z0={0.314} z1={0.44} r={0.05} tones={ISO.sun} />
      <Can x={0.44} y={0.42} z0={0.314} z1={0.37} r={0.09} r1={0.1} tones={ISO.brass} />
      {shelf(0.6)}
      <Can x={0.46} y={0.18} z0={0.614} z1={0.88} r={0.042} tones={ISO.water} />
      <Box a={[0.07, 0.3, 0.614]} b={[0.32, 0.55, 0.64]} tones={ISO.plastic} />
      {[0, 1, 2].map((i) => [0, 1].map((j) => { const c = P(0.11 + i * 0.08, 0.36 + j * 0.1, 0.665); return <ellipse key={`${i}${j}`} cx={c[0]} cy={c[1]} rx={20} ry={16} fill={WHITE} stroke={G3} strokeWidth={2} />; }))}
      {shelf(0.82)}
      <Box a={[0.1, 0.12, 0.834]} b={[0.34, 0.34, 0.95]} tones={ISO.soil} />
      <Can x={0.46} y={0.42} z0={0.834} z1={0.92} r={0.07} tones={ISO.metal} />
    </g>
  );
};

/** The main door: a slab FT thick on its hinge at the front left corner (B106). Open (inner face seen): a raised liner, the gasket and three bins with bottles;
    shut (outer face seen): the handle. */
const Door: React.FC<{ deg: number }> = ({ deg }) => {
  // B106 i: the hinge pin is on the door's OUTER corner (the body's front left edge pushed out by the door's thickness), so the hinge side stays flush with the
  // body at every angle; the parts below are written from the inner face (local y = 0) and shifted back by FT onto that pivot
  const th = (deg * Math.PI) / 180, c: P3 = [0, FD + FT, 0], z0 = 0.075, z1 = FS - 0.015;
  const inner = Math.sin(th) - Math.cos(th) > 0;
  const T = (a: P3, b: P3, tones: Tones, op?: number) => <IsoTurned c={c} th={th} a={[a[0], a[1] - FT, a[2]]} b={[b[0], b[1] - FT, b[2]]} u={U} o={O} tones={tones} opacity={op} />;
  const gasket = [[0.015, z0 + 0.015], [FW - 0.015, z0 + 0.015], [FW - 0.015, z1 - 0.015], [0.015, z1 - 0.015]].map(([x, z]) => isoAt(turnedAt(c, th, [x, -FT, z]), U, O));
  return (
    <g>
      {T([0, 0, z0], [FW, FT, z1], ISO.plastic)}
      {inner && <polygon points={ptsAttr(gasket)} fill="none" stroke={G3} strokeWidth={7} strokeLinejoin="round" />}
      {inner && T([0.05, -0.02, z0 + 0.05], [FW - 0.05, 0, z1 - 0.05], ISO.plastic)}
      {/* B106 h: a bin is an OPEN tray (floor, two side walls, a low clear front lip), never one solid box: its floor first, then the far side wall, the
          bottles standing ON the floor (far to near: local x grows toward the viewer while the door is open), the near side wall, the clear lip last */}
      {inner && [0.16, 0.46, 0.74].map((z, i) => (
        <g key={z}>
          {T([0.06, -0.1, z], [FW - 0.06, -0.02, z + 0.012], ISO.plastic)}
          {T([0.06, -0.1, z], [0.072, -0.02, z + 0.07], ISO.plastic)}
          {T([0.08, -0.085, z + 0.012], [0.16, -0.03, z + 0.25], [ISO.water, ISO.leaf, ISO.sun][i])}
          {T([0.2, -0.085, z + 0.012], [0.27, -0.03, z + 0.19], [ISO.sun, ISO.water, ISO.brass][i])}
          {T([0.31, -0.08, z + 0.012], [0.38, -0.03, z + 0.21], ISO.plastic)}
          {T([FW - 0.072, -0.1, z], [FW - 0.06, -0.02, z + 0.07], ISO.plastic)}
          {T([0.06, -0.1, z], [FW - 0.06, -0.088, z + 0.05], ISO.water, 0.35)}
        </g>
      ))}
      {!inner && T([FW - 0.085, FT, 0.55], [FW - 0.06, FT + 0.03, 0.95], ISO.metal)}
    </g>
  );
};

/** The fridge in the kitchen: plinth, body, the cabin as a real cavity (B106), the shut freezer door, the main door. */
const Fridge: React.FC<{ deg: number; gauge: number }> = ({ deg, gauge }) => (
  // B106 g also inside one object: its parts go through isoOrder (the main door, BELOW the freezer door, comes first, or its top face lies over the freezer door)
  <Ordered things={[
    { id: "alas", a: [0.03, 0.03, 0], b: [FW - 0.03, FD + FT - 0.03, 0.075], node: <Box a={[0.03, 0.03, 0]} b={[FW - 0.03, FD + FT - 0.03, 0.075]} tones={ISO.dark} /> },
    { id: "badan", a: [0, 0, 0.075], b: [FW, FD, FH], node: <>
      <Box a={[0, 0, 0.075]} b={[FW, FD, FH]} tones={ISO.plastic} />
      <IsoCavity id="kabin" a={[0.035, 0.04, 0.1]} b={[FW - 0.035, FD, FS - 0.04]} u={U} o={O} tones={ISO.plastic}><Inside gauge={gauge} /></IsoCavity>
    </> },
    { id: "pintu-freezer", a: [0, FD, FS], b: [FW, FD + FT, FH - 0.01], node: <Box a={[0, FD, FS]} b={[FW, FD + FT, FH - 0.01]} tones={ISO.plastic} /> },
    { id: "gagang-freezer", a: [FW - 0.085, FD + FT, FS + 0.05], b: [FW - 0.06, FD + FT + 0.03, FS + 0.22], node: <Box a={[FW - 0.085, FD + FT, FS + 0.05]} b={[FW - 0.06, FD + FT + 0.03, FS + 0.22]} tones={ISO.metal} /> },
    { id: "pintu", a: [-FT, FD, 0.075], b: [FW, FD + FT + FW, FS - 0.015], node: <Door deg={deg} /> },
  ]} />
);

/** Cold air spills out of the open door and rolls over the floor (loops on `tt`). */
const Mist: React.FC<{ tt: number; k: number }> = ({ tt, k }) => {
  if (k <= 0.02) return null;
  const base = P(FW / 2, FD + FT, 0.08);
  return (
    <g opacity={k}>
      {Array.from({ length: 7 }, (_, i) => {
        const ph = (((tt * 0.5 + i / 7) % 1) + 1) % 1, r = 34 + 52 * ph;
        return <ellipse key={i} cx={base[0] - 60 - ph * 220 * (0.3 + 0.1 * (i % 3)) + (i % 2) * 60} cy={base[1] + 20 + ph * 150} rx={r * 1.35} ry={r * 0.6} fill={STEAM} opacity={0.75 * Math.sin(Math.PI * ph)} />;
      })}
    </g>
  );
};

/** Warm kitchen air sliding into the cabin: orange chevrons through the opening. */
const WarmIn: React.FC<{ tt: number; k: number }> = ({ tt, k }) => {
  if (k <= 0.02) return null;
  return (
    <g opacity={k}>
      {[0, 1, 2, 3].map((i) => {
        const ph = (((tt * 0.6 + i / 4) % 1) + 1) % 1, p = P(0.12 + 0.13 * i, FD + 0.5 - 0.55 * ph, 0.95 - 0.12 * i), s = 1 - 0.3 * ph;
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`} opacity={Math.sin(Math.PI * ph)}><path d="M -34 -20 L 6 0 L -34 20 M -4 -20 L 36 0 L -4 20" fill="none" stroke={HOT2} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>;
      })}
    </g>
  );
};

/** The room shell of a place: a floor with tile lines and two walls that bleed past the frame. */
const Shell: React.FC<{ floor: Tones; wall: Tones; tile?: number }> = ({ floor, wall, tile = 0.5 }) => {
  const lines: React.ReactNode[] = [];
  for (let i = -4; i <= 12; i++) {
    const v = i * tile;
    lines.push(<line key={`a${i}`} x1={P(v, -0.3, 0)[0]} y1={P(v, -0.3, 0)[1]} x2={P(v, 5, 0)[0]} y2={P(v, 5, 0)[1]} stroke={floor[2]} strokeWidth={3} opacity={0.5} />);
    lines.push(<line key={`b${i}`} x1={P(-1.9, v, 0)[0]} y1={P(-1.9, v, 0)[1]} x2={P(5, v, 0)[0]} y2={P(5, v, 0)[1]} stroke={floor[2]} strokeWidth={3} opacity={0.5} />);
  }
  return (
    <g>
      <Box a={[-1.9, -0.3, -0.3]} b={[5, 5, 0]} tones={floor} />
      {lines}
      <Box a={[-1.9, -0.3, 0]} b={[-1.6, 5, 3.4]} tones={wall} />
      <Box a={[-1.9, -0.3, 0]} b={[5, 0, 3.4]} tones={wall} />
      <Box a={[-1.6, 0, 0]} b={[5, 0.05, 0.14]} tones={ISO.dark} />
    </g>
  );
};

/** A window on the left wall (plane x = -1.6): sky, a cross bar and a curtain that sways. */
const Window: React.FC<{ tt: number }> = ({ tt }) => {
  const sway = 0.03 * Math.sin(tt * TAU * 2);
  return (
    <g transform={planeYZ(-1.6, U, O)}>
      <rect x={0.7} y={1.15} width={1.0} height={0.9} fill={ISO.water[0]} stroke={ISO.wall[2]} strokeWidth={0.05} />
      <line x1={1.2} y1={1.15} x2={1.2} y2={2.05} stroke={ISO.wall[2]} strokeWidth={0.04} />
      <line x1={0.7} y1={1.6} x2={1.7} y2={1.6} stroke={ISO.wall[2]} strokeWidth={0.04} />
      <path d={`M 0.62 2.1 L 0.98 2.1 Q ${0.9 + sway} 1.6 ${0.95 + sway * 2} 1.08 L 0.62 1.08 Z`} fill={ISO.sand[0]} />
    </g>
  );
};

/** The objects of a place in their paint order (B106 g): each with the world box that holds all of it, sorted by isoOrder, never by hand. */
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode };
const Ordered: React.FC<{ things: Thing[] }> = ({ things }) => <>{isoOrder(things, { allowOverlap: true }).map((x) => <React.Fragment key={x.id}>{x.node}</React.Fragment>)}</>;

/** The kitchen: the shell and a window, then (in isoOrder) a counter with a stove and a steaming kettle, an upper cabinet, the room thermometer, a floor
    mat and the fridge (its box holds the swung door), then the air that moves. The room fades in with `sw`; the fridge is there from frame 0. */
const Dapur: React.FC<{ tt: number; st: ReturnType<ReturnType<typeof makePlan>["state"]>; sw: number }> = ({ tt, st, sw }) => {
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const things: Thing[] = [
    { id: "lemari-atas", a: [0.85, 0, 1.45], b: [2.3, 0.34, 2.05], node: room(<>
      <Box a={[0.85, 0, 1.45]} b={[2.3, 0.34, 2.05]} tones={ISO.plastic} />
      <g transform={planeXZ(0.34, U, O)}>{[0.9, 1.6].map((x) => <rect key={x} x={x + 0.03} y={1.5} width={0.64} height={0.5} rx={0.02} fill="none" stroke={G3} strokeWidth={0.012} />)}</g>
    </>) },
    { id: "lemari-bawah", a: [0.85, 0, 0], b: [2.3, 0.6, 0.86], node: room(<>
      <Box a={[0.85, 0, 0]} b={[2.3, 0.6, 0.86]} tones={ISO.plastic} />
      <g transform={planeXZ(0.6, U, O)}>{[0.9, 1.4, 1.85].map((x) => <g key={x}><rect x={x} y={0.1} width={0.42} height={0.7} rx={0.02} fill="none" stroke={G3} strokeWidth={0.012} /><rect x={x + 0.34} y={0.62} width={0.03} height={0.12} rx={0.015} fill={ISO.metal[2]} /></g>)}</g>
    </>) },
    { id: "meja", a: [0.83, -0.02, 0.86], b: [2.32, 0.64, 0.9], node: room(<Box a={[0.83, -0.02, 0.86]} b={[2.32, 0.64, 0.9]} tones={ISO.stone} />) },
    { id: "kompor", a: [1.5, 0.12, 0.9], b: [2.12, 0.5, 0.93], node: room(<Box a={[1.5, 0.12, 0.9]} b={[2.12, 0.5, 0.93]} tones={ISO.dark} />) },
    { id: "ketel", a: [1.69, 0.19, 0.93], b: [1.91, 0.41, 1.1], node: room(<>
      <Can x={1.8} y={0.3} z0={0.93} z1={1.1} r={0.11} r1={0.08} tones={ISO.metal} />
      {[0, 1, 2].map((i) => {
        const ph = (((tt * 1.2 + i / 3) % 1) + 1) % 1, b = P(1.8, 0.3, 1.12 + ph * 0.3);
        return <circle key={i} cx={b[0] + Math.sin(ph * 6 + i) * 14} cy={b[1]} r={14 + 22 * ph} fill={STEAM} opacity={0.7 * Math.sin(Math.PI * ph)} />;
      })}
    </>) },
    { id: "termometer", a: [2.5, 0, 0.5], b: [2.74, 0.06, 1.55], node: room(<Thermo x={2.5} k={st.room} />) },
    { id: "keset", a: [-0.7, 0.9, 0], b: [-0.1, 1.5, 0.02], node: room(<Box a={[-0.7, 0.9, 0]} b={[-0.1, 1.5, 0.02]} tones={ISO.brass} />) },
    { id: "kulkas", a: [-FT, 0, 0], b: [FW, FD + FW + FT, FH], node: <Fridge deg={st.door} gauge={st.cabin} /> },
  ];
  return (
    <g>
      {room(<><Shell floor={ISO.floor} wall={ISO.wall} /><Window tt={tt} /></>)}
      <Ordered things={things} />
      <Mist tt={tt} k={st.cold * 0.9} />
      <WarmIn tt={tt} k={st.warmIn} />
    </g>
  );
};

/** A wall thermometer on the back wall at `x`: a tube whose red column rises as the room warms (`k` 0..1). */
const Thermo: React.FC<{ x: number; k: number }> = ({ x, k }) => (
  <g>
    <Box a={[x, 0, 0.5]} b={[x + 0.24, 0.06, 1.55]} tones={ISO.plastic} />
    <g transform={planeXZ(0.06, U, O)}>
      <rect x={x + 0.09} y={0.75} width={0.06} height={0.72} rx={0.03} fill={G4} stroke={G3} strokeWidth={0.008} />
      <rect x={x + 0.105} y={0.74} width={0.03} height={0.72 * k + 0.02} rx={0.015} fill={RED} />
      <circle cx={x + 0.12} cy={0.66} r={0.065} fill={RED} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={x + 0.17} y1={0.8 + i * 0.1} x2={x + 0.205} y2={0.8 + i * 0.1} stroke={G2} strokeWidth={0.008} />)}
    </g>
  </g>
);

// ------------------------------------------------------------------------------------------------------------------------------------- the fridge cut in half
/** The fridge cut along x = FW/2 (the cut face looks to the lower right, coordinates (y, z)): the shell and the doors hatched, the cold cabin and freezer, the
    thermostat, the compressor in its niche, the hot coil on the back and the cold coil in the freezer, the refrigerant running round while the compressor is on. */
const Penampang: React.FC<{ tt: number; t: number; st: ReturnType<ReturnType<typeof makePlan>["state"]>; termo: number }> = ({ tt, st, termo }) => {
  const xc = FW / 2, on = st.comp > 0, run = on ? -tt * 2.4 : 0;
  const hatch = (y0: number, y1: number, z0: number, z1: number) => {
    const out: React.ReactNode[] = [];
    for (let s = y0 + z0 - (z1 - z0); s < y1 + z1; s += 0.035) out.push(<line key={s} x1={s - z0} y1={z0} x2={s - z1} y2={z1} stroke={G3} strokeWidth={0.006} />);
    return <g><clipPath id={`h${y0}${z0}`}><rect x={y0} y={z0} width={y1 - y0} height={z1 - z0} /></clipPath><rect x={y0} y={z0} width={y1 - y0} height={z1 - z0} fill={ISO.plastic[2]} /><g clipPath={`url(#h${y0}${z0})`}>{out}</g></g>;
  };
  const hot = on || st.heatOut > 0.3 ? HOT2 : G2;
  const jolt = on ? Math.sin(tt * 400) * 0.004 : 0;
  const glow = clamp01(termo);
  return (
    <g>
      <Shell floor={ISO.labPlastic} wall={ISO.labPlastic} tile={0.25} />
      <Ordered things={[
        { id: "kulkas-belah", a: [0, 0, 0], b: [xc, FD + FT, FH], node: <>
      <Box a={[0.03, 0.03, 0]} b={[xc, FD + FT - 0.03, 0.075]} tones={ISO.dark} />
      <Box a={[0, 0, 0.075]} b={[xc, FD + FT, FH]} tones={ISO.plastic} />
      <g transform={planeYZ(xc, U, O)}>
        {hatch(0, FD + FT, 0.075, FH)}
        {/* the freezer and the cabin, with the step over the compressor niche at the bottom back */}
        <rect x={0.05} y={FS + 0.05} width={FD - 0.06} height={FH - FS - 0.1} fill={ISO.water[0]} />
        <path d={`M 0.05 ${FS - 0.05} L ${FD - 0.01} ${FS - 0.05} L ${FD - 0.01} 0.13 L 0.24 0.13 L 0.24 0.36 L 0.05 0.36 Z`} fill={STEAM} />
        <rect x={FD - 0.01} y={0.08} width={0.012} height={FH - 0.1} fill={G3} />
        {/* frost and cold air: a few flakes drifting down in the freezer and the cabin */}
        {Array.from({ length: 10 }, (_, i) => { const ph = (((tt * 0.7 + i / 10) % 1) + 1) % 1; return <circle key={i} cx={0.1 + ((i * 0.137) % 0.45)} cy={(i < 4 ? FH - 0.08 : FS - 0.1) - ph * (i < 4 ? 0.3 : 0.8)} r={0.012} fill={WHITE} opacity={Math.sin(Math.PI * ph)} />; })}
        {/* the niche: the compressor drum, shaking while it runs */}
        <rect x={0} y={0.075} width={0.24} height={0.28} fill={G4} />
        <g transform={`translate(${jolt} 0)`}>
          <rect x={0.05} y={0.09} width={0.15} height={0.18} rx={0.06} fill={G1} />
          <rect x={0.07} y={0.12} width={0.03} height={0.12} rx={0.015} fill={G2} />
          <circle cx={0.15} cy={0.31} r={0.02} fill={on ? YELLOW : G2} />
        </g>
        {/* the refrigerant: out of the compressor up the hot coil on the back, through the thin pipe into the cold coil of the freezer, back down to the compressor */}
        <path d={`M 0.1 0.27 L 0.1 0.33 L -0.03 0.33 L -0.03 ${FH - 0.12}`} stroke={hot} strokeWidth={0.02} fill="none" />
        <path d={smoothPath(Array.from({ length: 12 }, (_, i) => [-0.06 + (i % 2 ? 0.035 : 0), 0.4 + i * 0.09] as P2), 0.6)} stroke={hot} strokeWidth={0.02} fill="none" strokeLinecap="round" />
        <path d={`M -0.03 ${FH - 0.12} L 0.08 ${FH - 0.12}`} stroke={G2} strokeWidth={0.01} fill="none" />
        <path d={smoothPath(Array.from({ length: 6 }, (_, i) => [0.1 + i * 0.08, FH - 0.12 - (i % 2 ? 0.07 : 0)] as P2), 0.6)} stroke={on ? ISO.water[2] : G3} strokeWidth={0.02} fill="none" strokeLinecap="round" />
        <path d={`M 0.5 ${FH - 0.12} L 0.5 ${FS + 0.07} L 0.2 ${FS + 0.07} L 0.2 0.3`} stroke={on ? ISO.water[1] : G3} strokeWidth={0.016} fill="none" />
        <path d={`M 0.1 0.27 L 0.1 0.33 L -0.03 0.33 L -0.03 ${FH - 0.12} L 0.5 ${FH - 0.12} L 0.5 ${FS + 0.07} L 0.2 ${FS + 0.07} L 0.2 0.3`} stroke={WHITE} strokeWidth={0.008} fill="none" strokeDasharray="0.03 0.05" strokeDashoffset={run} opacity={on ? 0.9 : 0} />
        {/* the thermostat on the cabin ceiling: a box with a dial, ringed when the voice names it */}
        <rect x={0.32} y={FS - 0.14} width={0.14} height={0.08} rx={0.015} fill={WHITE} stroke={G3} strokeWidth={0.006} />
        <circle cx={0.39} cy={FS - 0.1} r={0.025} fill={G4} stroke={G2} strokeWidth={0.005} />
        <line x1={0.39} y1={FS - 0.1} x2={0.39 + 0.02 * Math.cos(tt * 3)} y2={FS - 0.1 + 0.02 * Math.sin(tt * 3)} stroke={RED} strokeWidth={0.006} />
        {glow > 0 && <circle cx={0.39} cy={FS - 0.1} r={0.07 + 0.03 * Math.sin(tt * 30)} fill="none" stroke={YELLOW} strokeWidth={0.014} opacity={glow} />}
        {/* the cabin gauge */}
        <rect x={0.48} y={0.45} width={0.035} height={0.22} rx={0.017} fill={G4} stroke={G3} strokeWidth={0.006} />
        <rect x={0.4845} y={0.455} width={0.026} height={0.2 * st.cabin + 0.005} rx={0.013} fill={st.cabin > 0.55 ? RED : ISO.water[1]} />
      </g>
        </> },
        // a workbench, a toolbox and a lamp: the place is a workshop table, not the kitchen
        { id: "meja-kerja", a: [1.2, 0.2, 0], b: [2.4, 0.9, 0.75], node: <Box a={[1.2, 0.2, 0]} b={[2.4, 0.9, 0.75]} tones={ISO.wall} /> },
        { id: "kotak-alat", a: [1.4, 0.35, 0.75], b: [1.9, 0.65, 0.95], node: <Box a={[1.4, 0.35, 0.75]} b={[1.9, 0.65, 0.95]} tones={ISO.brass} /> },
        { id: "lampu-meja", a: [2.05, 0.4, 0.75], b: [2.25, 0.6, 1.42], node: <><Can x={2.15} y={0.5} z0={0.75} z1={1.3} r={0.02} tones={ISO.dark} /><Can x={2.15} y={0.5} z0={1.3} z1={1.42} r={0.1} r1={0.05} tones={ISO.sun} /></> },
      ]} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the meter on the terrace
/** The terrace: plaster walls, the house door, the electricity meter (a disc that spins and a counter that rolls, faster as the fridge works hard), a wall
    lamp with a moth, a potted plant that sways. */
const Meteran: React.FC<{ tt: number; t: number; k: number }> = ({ tt, t, k }) => {
  const kwh = 1287.4 + t * 0.02 + Math.max(0, t - 22) * 0.12 * k;
  const disc = (t * 40 + Math.max(0, t - 22) * 400 * k) % 360;
  const moth = P(1.75 + 0.15 * Math.cos(tt * TAU * 3), 0.25 + 0.1 * Math.sin(tt * TAU * 3), 2.15 + 0.08 * Math.sin(tt * TAU * 5));
  const leaf = (i: number) => { const a = -0.9 + i * 0.45 + 0.08 * Math.sin(tt * TAU * 2 + i), b = P(2.0, 0.45, 0.3); return <ellipse key={i} cx={b[0] + Math.sin(a) * 60} cy={b[1] - 70 - Math.cos(a) * 40} rx={22} ry={60} transform={`rotate(${(a * 180) / Math.PI} ${b[0] + Math.sin(a) * 60} ${b[1] - 70 - Math.cos(a) * 40})`} fill={ISO.leaf[i % 3]} />; };
  return (
    <g>
      <Shell floor={ISO.stone} wall={ISO.sand} tile={0.4} />
      <g transform={planeXZ(0, U, O)}>
        <rect x={2.6} y={0} width={0.95} height={2.1} fill={ISO.brass[1]} />
        <rect x={2.7} y={0.1} width={0.75} height={0.9} fill="none" stroke={ISO.brass[2]} strokeWidth={0.02} />
        <rect x={2.7} y={1.1} width={0.75} height={0.85} fill="none" stroke={ISO.brass[2]} strokeWidth={0.02} />
        <circle cx={2.72} cy={1.0} r={0.03} fill={ISO.metal[2]} />
      </g>
      <Ordered things={[
        // the conduits into the meter
        { id: "pipa-bawah", a: [0.62, 0.01, 0], b: [0.68, 0.07, 1.0], node: <Box a={[0.62, 0.01, 0]} b={[0.68, 0.07, 1.0]} tones={ISO.metal} /> },
        { id: "pipa-atas", a: [0.62, 0.01, 1.78], b: [0.68, 0.07, 3.4], node: <Box a={[0.62, 0.01, 1.78]} b={[0.68, 0.07, 3.4]} tones={ISO.metal} /> },
        // the meter box: the counter window, the disc window, a red lamp that blinks with the load
        { id: "meteran", a: [0.3, 0, 1.0], b: [1.0, 0.2, 1.78], node: <>
      <Box a={[0.3, 0, 1.0]} b={[1.0, 0.2, 1.78]} tones={ISO.plastic} />
      <g transform={planeXZ(0.2, U, O)}>
        <rect x={0.38} y={1.52} width={0.54} height={0.16} rx={0.02} fill={G1} />
        <g transform={`translate(0.65 1.56) scale(1 -1)`}><text x={0} y={0} fontSize={0.1} textAnchor="middle" fill={YELLOW} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>{kwh.toFixed(1).padStart(6, "0")}</text></g>
        <rect x={0.42} y={1.1} width={0.46} height={0.3} rx={0.03} fill={G4} stroke={G3} strokeWidth={0.01} />
        <ellipse cx={0.65} cy={1.25} rx={0.19} ry={0.06} fill={ISO.metal[1]} />
        <rect x={0.65 + 0.17 * Math.cos((disc * Math.PI) / 180) - 0.015} y={1.22} width={0.03} height={0.06} fill={RED} opacity={Math.sin((disc * Math.PI) / 180) > 0 ? 1 : 0.25} />
        <circle cx={0.48} cy={1.04} r={0.025} fill={RED} opacity={0.3 + 0.7 * (Math.sin(tt * TAU * (2 + 10 * k)) > 0 ? 1 : 0)} />
        <rect x={0.58} y={1.02} width={0.3} height={0.04} rx={0.01} fill={G3} />
      </g>
        </> },
        // the wall lamp (its glow and the moth fly in front of it)
        { id: "lampu", a: [1.6, 0, 2.0], b: [1.9, 0.12, 2.2], node: <Box a={[1.6, 0, 2.0]} b={[1.9, 0.12, 2.2]} tones={ISO.plastic} /> },
        // the potted plant: the pot, then the leaves standing out of it
        { id: "pot", a: [1.8, 0.25, 0], b: [2.2, 0.65, 0.9], node: <><Can x={2.0} y={0.45} z0={0} z1={0.3} r={0.16} r1={0.2} tones={ISO.soil} />{[0, 1, 2, 3, 4].map(leaf)}</> },
      ]} />
      <circle cx={P(1.75, 0.15, 2.1)[0]} cy={P(1.75, 0.15, 2.1)[1]} r={110 + 6 * Math.sin(tt * TAU * 4)} fill={YELLOW} opacity={0.18} />
      <circle cx={moth[0]} cy={moth[1]} r={7} fill={G2} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the fridge from behind
/** The fridge from behind (its back faces the viewer, +y): the black coil on the back panel, hot while it dumps the cabin's heat, the compressor in its niche
    (red when the current itself heats it), the cord; behind it the kitchen wall with a clock and the room thermometer. */
const Belakang: React.FC<{ tt: number; t: number; st: ReturnType<ReturnType<typeof makePlan>["state"]> }> = ({ tt, t, st }) => {
  const y0 = 0.9, y1 = y0 + FD + FT, hot = clamp01(st.heatOut * 1.2), k = Math.max(st.heatOut, st.heatAdd);
  return (
    <g>
      <Shell floor={ISO.floor} wall={ISO.wall} />
      <Ordered things={[
        { id: "termometer", a: [2.3, 0, 0.5], b: [2.54, 0.06, 1.55], node: <Thermo x={2.3} k={st.room} /> },
        // the fridge stands 0.9 m along x, pulled out from the wall: the same drawing moved by its screen offset (its box, the cord and the heat included)
        { id: "kulkas-belakang", a: [0.9, y0, 0], b: [0.9 + FW + 0.5, y1 + 0.35, FH + 0.5], node:
      <g transform={`translate(${P(0.9, 0, 0)[0] - O[0]} ${P(0.9, 0, 0)[1] - O[1]})`}>
      <Box a={[0.03, y0 + 0.03, 0]} b={[FW - 0.03, y1 - 0.03, 0.075]} tones={ISO.dark} />
      <Box a={[0, y0, 0.075]} b={[FW, y1, FH]} tones={ISO.plastic} />
      {/* the coil on the back panel: horizontal tubes joined by bends, thin wire fins across them */}
      <g transform={planeXZ(y1 + 0.02, U, O)}>
        <path d={Array.from({ length: 12 }, (_, i) => { const z = 0.42 + i * 0.085, l = 0.07, r = FW - 0.07; return i % 2 ? `L ${r} ${z} L ${l} ${z}` : `${i ? "L" : "M"} ${l} ${z} L ${r} ${z}`; }).join(" ")} stroke={hot > 0.1 ? HOT2 : G1} strokeWidth={0.022} fill="none" strokeLinejoin="round" opacity={0.95} />
        {Array.from({ length: 18 }, (_, i) => <line key={i} x1={0.09 + i * 0.026} y1={0.4} x2={0.09 + i * 0.026} y2={1.4} stroke={G2} strokeWidth={0.004} />)}
        {hot > 0.05 && <rect x={0.05} y={0.38} width={FW - 0.1} height={1.05} fill={HOT1} opacity={0.25 * hot} />}
      </g>
      {/* the compressor niche, a real recess at the bottom of the back */}
      <IsoCavity id="ceruk" a={[0.04, y1 - 0.3, 0.075]} b={[FW - 0.04, y1, 0.34]} u={U} o={O} tones={ISO.dark}>
        <Can x={0.22} y={y1 - 0.16} z0={0.08} z1={0.28} r={0.1} r1={0.085} tones={ISO.dark} />
        {st.heatAdd > 0.05 && <circle cx={P(0.22, y1 - 0.16, 0.2)[0]} cy={P(0.22, y1 - 0.16, 0.2)[1]} r={70 + 8 * Math.sin(tt * 20)} fill={RED} opacity={0.35 * st.heatAdd} />}
        <Box a={[0.38, y1 - 0.22, 0.08]} b={[0.56, y1 - 0.02, 0.12]} tones={ISO.metal} />
      </IsoCavity>
      <path d={smoothPath([P(0.5, y1, 0.2), P(0.62, y1 + 0.2, 0.02), P(0.9, y1 + 0.3, 0.01), P(1.1, y1 + 0.1, 0.01)], 0.5)} stroke={G1} strokeWidth={9} fill="none" strokeLinecap="round" />
      {/* the heat leaving the back and rising into the room */}
      {k > 0.05 && <g opacity={Math.min(1, k * 1.4)}>
        {[-1, 0, 1, 2].map((i) => {
          const b = P(FW / 2 + i * 0.12, y1 + 0.05, FH), ph = (((tt * 0.9 + i * 0.25) % 1) + 1) % 1, yy = b[1] - ph * 260;
          const d = Array.from({ length: 14 }, (_, j) => `${j ? "L" : "M"} ${b[0] + Math.sin(j * 0.9 + tt * 6 + i) * 12} ${yy - j * 11}`).join(" ");
          return <path key={i} d={d} fill="none" stroke={i % 2 ? RED : HOT2} strokeWidth={10} strokeLinecap="round" opacity={Math.sin(Math.PI * ph)} />;
        })}
      </g>}
      </g> },
      ]} />
    </g>
  );
};

// the hook backdrop (B95): the cold inside of the fridge as a flat texture: frost patches, ice crumbs and six-ray crystals on the cold blue ground,
// low contrast so the white fridge and the black text boxes still read at 200 px
const hash = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const FROST = Array.from({ length: 22 }, (_, i) => ({ x: hash(i) * W, y: hash(i + 300) * H, r: 60 + hash(i + 600) * 110 }));
const CRUMBS = Array.from({ length: 180 }, (_, i) => ({ x: hash(i + 900) * W, y: hash(i + 1300) * H, r: 3 + hash(i + 1700) * 9 }));
const CRYSTALS = Array.from({ length: 26 }, (_, i) => ({ x: hash(i + 2100) * W, y: hash(i + 2500) * H, r: 14 + hash(i + 2900) * 22, a: hash(i + 3300) * 60 }));
const FrostBackdrop: React.FC = () => (
  <g>
    {FROST.map((f, i) => <circle key={`f${i}`} cx={f.x} cy={f.y} r={f.r} fill={WHITE} opacity={0.18} />)}
    {CRUMBS.map((c, i) => <circle key={`c${i}`} cx={c.x} cy={c.y} r={c.r} fill={i % 3 ? WHITE : ISO.water[0]} opacity={i % 3 ? 0.45 : 0.35} />)}
    {CRYSTALS.map((c, i) => (
      <g key={`k${i}`} transform={`translate(${c.x} ${c.y}) rotate(${c.a})`} stroke={WHITE} strokeWidth={4} strokeLinecap="round" opacity={0.55}>
        {[0, 60, 120].map((d) => <line key={d} x1={-c.r} y1={0} x2={c.r} y2={0} transform={`rotate(${d})`} />)}
      </g>
    ))}
  </g>
);

/** One place of the strip, clipped to its own span so its walls never spill into the next place. */
const Place: React.FC<{ at: number; id: string; children: React.ReactNode }> = ({ at, id, children }) => (
  <g transform={`translate(${at} 0)`}>
    <defs><clipPath id={`pl-${id}`}><rect x={540 - SPAN / 2} y={-4000} width={SPAN} height={10000} /></clipPath></defs>
    <g clipPath={`url(#pl-${id})`}>{children}</g>
  </g>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ story: s }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const Pl = React.useMemo(() => makePlan(s), [s]);
  const { m } = Pl, st = Pl.state(t), cam = Pl.cam(t), sw = Pl.setW(t);
  const tt = (t * 60) / Pl.total;                                           // ambient motion keeps whole cycles from the first frame to the last (B29)
  const top = Pl.tops.find((x) => t >= x.a && t < x.b);
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const bt = t - Pl.beat(beat.id).a;
  const lw = Pl.loopWeight(t);
  const hookText = s.beats[0].text;
  const near = (x: number) => Math.abs(cam.x - (x + 540)) < SPAN * 1.2 / Math.min(1, cam.zoom);
  const speed = Math.abs(Pl.cam(t + 1 / FPS).x - cam.x) * cam.zoom;      // px per frame on screen: the whip's streaks
  const termo = clamp01((t - m.termo) / 0.3) * (1 - clamp01((t - m.comp) / 0.4));
  const pills: { text: string; x: number; y: number; from: number; to: number }[] = [
    { text: "2–5× lebih sering", x: 540, y: 1430, from: m.pillCycles - 0.1, to: m.listrik - 0.2 },
    { text: "7–30% lebih boros", x: 540, y: 1430, from: m.pillWatt - 0.1, to: m.ac - 0.2 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={STEAM} />
        {sw < 1 && <g opacity={1 - sw}><FrostBackdrop /></g>}
        <g transform={layerTransform(cam, 1)}>
          {near(PLACE.dapur) && <Place at={PLACE.dapur} id="dapur"><Dapur tt={tt} st={st} sw={sw} /></Place>}
          {near(PLACE.penampang) && <Place at={PLACE.penampang} id="penampang"><Penampang tt={tt} t={t} st={st} termo={termo} /></Place>}
          {near(PLACE.meteran) && <Place at={PLACE.meteran} id="meteran"><Meteran tt={tt} t={t} k={st.meter} /></Place>}
          {near(PLACE.belakang) && <Place at={PLACE.belakang} id="belakang"><Belakang tt={tt} t={t} st={st} /></Place>}
        </g>
        {speed > 30 && <g opacity={clamp01((speed - 30) / 60) * 0.6}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={200 + i * 190 + (i % 3) * 40} width={W} height={6 + (i % 2) * 6} fill={WHITE} />)}</g>}
        {cam.zoom < 1.5 && <g transform={layerTransform(cam, 1.3)} opacity={sw * 0.6}><Motes t={tt} color={WHITE} opacity={0.5} n={12} /></g>}
        {pills.filter((p) => t >= p.from && t < p.to).map((p) => <Pill key={p.text} text={p.text} x={p.x} y={p.y} fs={58} t={t} start={p.from} />)}
        {t >= m.pillMyth - 0.1 && t < m.tutup - 0.3 && <g transform={`translate(800 640) rotate(-8) scale(${0.85 + 0.15 * Math.min(1, (t - m.pillMyth) * 4)})`}>
          <rect x={-170} y={-52} width={340} height={104} rx={52} fill={BLACK} /><text x={0} y={20} fontSize={58} textAnchor="middle" fill={WHITE} style={{ fontFamily: '"Outfit", sans-serif', fontWeight: 700 }}>MITOS</text>
        </g>}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.id === "hook" ? hookText : top.headline} t={top.id === "hook" ? 1 : t - top.a} />}
        {t >= m.outro && <g opacity={lw}><TopText key="loop" headline={hookText} t={1} /></g>}
        {beat.kind !== "outro" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};

