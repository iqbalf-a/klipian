/* Pintu kulkas dibiarkan terbuka? Dapurmu malah makin panas: look iso, voice first (B88). The camera stays in ONE kitchen corner (a floor, two walls, a small
   fridge) and moves between the things the voice names: the open door and its warm air, the fridge's side cut open (compressor and back coil), the wall energy
   meter, the wide room, the thermometer. The hook backdrop is frost (B95): the fridge on a cold blue ground with ice crystals and frost patches; the set comes in as the camera pulls back, and goes out
   again in the loop-back so the last frame is the first. Everything is a pure function of the frame (plan.ts). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FPS, FRAME, G2, G3, G4, HOT1, HOT2, ISO, Motes, Pill, RED, STEAM, TopText, WHITE, YELLOW, isoAt, layerTransform, planeXZ, planeYZ, ptsAttr,
  toneOf, useFonts, visible, IsoBlock, smoothPath, type P2, type P3, type StoryT,
} from "../../src/design/index.ts";
import { FRIDGE, O, U, makePlan } from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], U, O);
const { x1: FX, y1: FY, h: FH } = FRIDGE;

/** The door: a thin panel hinged on the left edge of the front face, seen from its outer face while it is nearly shut and from its inner face (with the shelf rails) when it is open. */
const Door: React.FC<{ deg: number }> = ({ deg }) => {
  const th = (deg * Math.PI) / 180, w = FX, z0 = 0.03, z1 = FH - 0.03;
  const hx = 0, hy = FY, tx = w * Math.cos(th), ty = FY + w * Math.sin(th);
  const out: P3 = [-Math.sin(th), Math.cos(th), 0], outer = visible(out), n: P3 = outer ? out : [-out[0], -out[1], 0];
  const quad = [P(hx, hy, z0), P(tx, ty, z0), P(tx, ty, z1), P(hx, hy, z1)];
  const at = (k: number, z: number) => P(hx + (tx - hx) * k, hy + (ty - hy) * k, z);
  const rail = (z: number) => `M ${at(0.06, z).join(" ")} L ${at(0.94, z).join(" ")}`;
  return (
    <g>
      <polygon points={ptsAttr(quad)} fill={ISO.plastic[toneOf(n)]} stroke={G3} strokeWidth={2} strokeLinejoin="round" />
      {!outer && [0.42, 0.74, 1.04].map((z) => <path key={z} d={rail(z)} stroke={G3} strokeWidth={9} strokeLinecap="round" />)}
      {!outer && <polygon points={ptsAttr([at(0.06, 0.1), at(0.94, 0.1), at(0.94, 0.3), at(0.06, 0.3)])} fill={ISO.plastic[1]} opacity={0.5} />}
      {outer && <polygon points={ptsAttr([at(0.86, 0.5), at(0.92, 0.5), at(0.92, 1.0), at(0.86, 1.0)])} fill={ISO.metal[toneOf(n)]} />}
    </g>
  );
};

/** What is inside, on the plane of the front face: a bright cabin, three shelves, a few things from a Javanese kitchen (flat shapes, no faces). */
const Cabin: React.FC<{ t: number; gauge: number }> = ({ t, gauge }) => (
  <g transform={planeXZ(FY, U, O)}>
    <rect x={0.05} y={0.06} width={0.6} height={1.2} rx={0.03} fill={WHITE} />
    <rect x={0.05} y={0.06} width={0.07} height={1.2} fill={G4} />
    {[0.42, 0.74, 1.04].map((z) => <rect key={z} x={0.08} y={z - 0.014} width={0.54} height={0.028} fill={G3} />)}
    {/* bottom shelf: a jug and two jars; middle: an egg tray, a milk carton; top: a butter block, a bowl, a bottle */}
    <rect x={0.14} y={0.1} width={0.14} height={0.3} rx={0.03} fill={G4} stroke={G3} strokeWidth={0.008} />
    <rect x={0.34} y={0.1} width={0.1} height={0.2} rx={0.03} fill={HOT1} />
    <rect x={0.48} y={0.1} width={0.1} height={0.17} rx={0.03} fill={YELLOW} />
    {[0, 1, 2, 3, 4, 5].map((i) => <ellipse key={i} cx={0.17 + (i % 3) * 0.08} cy={0.5 + Math.floor(i / 3) * 0.07} rx={0.032} ry={0.036} fill={WHITE} stroke={G3} strokeWidth={0.008} />)}
    <rect x={0.46} y={0.76} width={0.12} height={0.26} rx={0.015} fill={STEAM} stroke={G3} strokeWidth={0.008} />
    <rect x={0.15} y={1.07} width={0.16} height={0.1} rx={0.02} fill={YELLOW} />
    <path d={`M 0.36 1.08 h 0.16 a 0.08 0.08 0 0 1 -0.16 0 z`} fill={HOT1} />
    <rect x={0.55} y={1.07} width={0.06} height={0.18} rx={0.02} fill={G2} />
    {/* the cabin gauge, a mercury bar on the inner wall: it wanders up and down while the door is open */}
    <rect x={0.585} y={0.5} width={0.032} height={0.2} rx={0.016} fill={G4} stroke={G3} strokeWidth={0.006} />
    <rect x={0.589} y={0.69 - 0.18 * gauge} width={0.024} height={0.18 * gauge + 0.004} rx={0.012} fill={gauge > 0.55 ? RED : STEAM} />
  </g>
);

/** Cold air spills out of the open door and rolls over the floor (loops on `tt`). */
const Mist: React.FC<{ tt: number; k: number }> = ({ tt, k }) => {
  if (k <= 0.02) return null;
  const base = P(FX / 2, FY + 0.02, 0.06);
  return (
    <g opacity={k}>
      {Array.from({ length: 7 }, (_, i) => {
        const ph = (((tt * 0.5 + i / 7) % 1) + 1) % 1, r = 34 + 52 * ph;
        return <ellipse key={i} cx={base[0] - 40 + ph * 280 * (0.3 + 0.1 * (i % 3)) - (i % 2) * 60} cy={base[1] + 20 + ph * 150} rx={r * 1.35} ry={r * 0.6} fill={STEAM} opacity={0.75 * Math.sin(Math.PI * ph)} />;
      })}
    </g>
  );
};

/** Warm room air sliding into the opening: orange chevrons along the top of the door opening. */
const WarmIn: React.FC<{ tt: number; k: number }> = ({ tt, k }) => {
  if (k <= 0.02) return null;
  return (
    <g opacity={k}>
      {[0, 1, 2, 3].map((i) => {
        const ph = (((tt * 0.6 + i / 4) % 1) + 1) % 1, p = P(0.1 + 0.15 * i, FY + 0.5 - 0.5 * ph, 1.1 - 0.1 * i), s = 1 - 0.3 * ph;
        return <g key={i} transform={`translate(${p[0]} ${p[1]}) scale(${s})`} opacity={Math.sin(Math.PI * ph)}><path d="M -34 -20 L 6 0 L -34 20 M -4 -20 L 36 0 L -4 20" fill="none" stroke={HOT2} strokeWidth={11} strokeLinecap="round" strokeLinejoin="round" /></g>;
      })}
    </g>
  );
};

/** The fridge's right side cut open (plane x = FX, coordinates (y, z)): the cabin at the front, the machine at the back: a compressor drum, the coil on the back panel, the
    plug cord at the bottom. `comp` 0/1 is the compressor, `heatOut` the heat that goes from the cabin to the coil, `heatAdd` the heat of the electricity itself. */
const Side: React.FC<{ tt: number; comp: number; heatOut: number; heatAdd: number }> = ({ tt, comp, heatOut, heatAdd }) => {
  const coil = smoothPath(Array.from({ length: 9 }, (_, i) => [0.075 + (i % 2 ? 0.045 : 0), 0.58 + i * 0.075] as P2), 0.6);
  return (
    <g transform={planeYZ(FX, U, O)}>
      <rect x={0.04} y={0.1} width={0.52} height={1.15} rx={0.03} fill={G4} stroke={G3} strokeWidth={0.012} />
      <rect x={0.22} y={0.16} width={0.31} height={1.05} rx={0.025} fill={STEAM} />
      <rect x={0.185} y={0.13} width={0.03} height={1.09} fill={G3} />
      <path d={coil} stroke={comp || heatOut > 0.3 ? HOT2 : G2} strokeWidth={0.028} fill="none" strokeLinecap="round" />
      <rect x={0.075} y={0.15} width={0.095} height={0.3} rx={0.04} fill={G2} />
      <rect x={0.085} y={0.17} width={0.025} height={0.26} rx={0.012} fill={G3} opacity={0.6} />
      <circle cx={0.47} cy={1.16} r={0.028} fill={comp ? YELLOW : G2} stroke={BLACK} strokeWidth={0.006} />
      {/* current from the cord into the compressor: dashes that run while it is on */}
      <path d="M 0.35 0.1 L 0.35 0.16 L 0.13 0.16" fill="none" stroke={YELLOW} strokeWidth={0.022} strokeLinecap="round" strokeDasharray="0.04 0.05" strokeDashoffset={-tt * 0.6} opacity={comp ? 1 : 0.18} />
      {/* heat taken out of the cabin: orange arrows from the food to the coil; then the heat of the current itself */}
      {heatOut > 0.02 && [0.55, 0.85, 1.1].map((z, i) => <g key={z} opacity={heatOut}><path d={`M 0.46 ${z} L ${0.46 - 0.3 * clamp01(heatOut * 1.3 - i * 0.1)} ${z}`} stroke={HOT2} strokeWidth={0.028} strokeLinecap="round" /><path d={`M ${0.46 - 0.3 * clamp01(heatOut * 1.3 - i * 0.1) + 0.03} ${z - 0.03} L ${0.46 - 0.3 * clamp01(heatOut * 1.3 - i * 0.1)} ${z} L ${0.46 - 0.3 * clamp01(heatOut * 1.3 - i * 0.1) + 0.03} ${z + 0.03}`} fill="none" stroke={HOT2} strokeWidth={0.028} strokeLinecap="round" /></g>)}
      {heatAdd > 0.02 && <circle cx={0.12} cy={0.3} r={0.1 * heatAdd + 0.03 * Math.sin(tt * 8)} fill={RED} opacity={0.4 * heatAdd} />}
    </g>
  );
};

/** The wall energy meter: a plastic box with a round dial; the needle turns faster while the fridge works hard (`k` 0..1). */
const Meter: React.FC<{ t: number; k: number }> = ({ t, k }) => {
  const a = 20 * t + 150 * k * Math.max(0, t - 21.7);
  const cx = 1.75, cz = 0.9;
  return (
    <g>
      <IsoBlock a={[1.45, 0, 0.62]} b={[2.05, 0.1, 1.2]} u={U} o={O} tones={ISO.plastic} />
      <g transform={planeXZ(0.1, U, O)}>
        <circle cx={cx} cy={cz} r={0.2} fill={WHITE} stroke={ISO.dark[1]} strokeWidth={0.02} />
        {Array.from({ length: 9 }, (_, i) => { const g = ((-120 + i * 30) * Math.PI) / 180; return <line key={i} x1={cx + 0.15 * Math.sin(g)} y1={cz + 0.15 * Math.cos(g)} x2={cx + 0.18 * Math.sin(g)} y2={cz + 0.18 * Math.cos(g)} stroke={ISO.dark[1]} strokeWidth={0.012} />; })}
        <g transform={`rotate(${a % 360} ${cx} ${cz})`}><line x1={cx} y1={cz} x2={cx} y2={cz + 0.15} stroke={RED} strokeWidth={0.022} strokeLinecap="round" /></g>
        <circle cx={cx} cy={cz} r={0.02} fill={BLACK} />
        <rect x={cx - 0.14} y={cz - 0.2} width={0.28} height={0.06} rx={0.01} fill={ISO.dark[0]} />
      </g>
    </g>
  );
};

/** The wall thermometer of the kitchen: a tube whose red column rises as the room warms (`k` 0..1). */
const Thermo: React.FC<{ k: number }> = ({ k }) => (
  <g>
    <IsoBlock a={[2.5, 0, 0.5]} b={[2.74, 0.06, 1.55]} u={U} o={O} tones={ISO.plastic} />
    <g transform={planeXZ(0.06, U, O)}>
      <rect x={2.59} y={0.75} width={0.06} height={0.72} rx={0.03} fill={G4} stroke={G3} strokeWidth={0.008} />
      <rect x={2.605} y={0.64 + 0.1} width={0.03} height={0.72 * k + 0.02} rx={0.015} fill={RED} />
      <circle cx={2.62} cy={0.66} r={0.065} fill={RED} />
      {Array.from({ length: 7 }, (_, i) => <line key={i} x1={2.67} y1={0.8 + i * 0.1} x2={2.705} y2={0.8 + i * 0.1} stroke={G2} strokeWidth={0.008} />)}
    </g>
  </g>
);

/** The kitchen: floor with tile lines, the left wall and the back wall (all bleed past the frame in the wide shots), the meter and the thermometer. */
const Room: React.FC<{ t: number; meter: number; room: number }> = ({ t, meter, room }) => {
  const lines: React.ReactNode[] = [];
  for (let i = -6; i <= 6; i++) { lines.push(<line key={`a${i}`} x1={P(i, -0.3, 0)[0]} y1={P(i, -0.3, 0)[1]} x2={P(i, 6, 0)[0]} y2={P(i, 6, 0)[1]} stroke={ISO.floor[2]} strokeWidth={3} opacity={0.5} />); lines.push(<line key={`b${i}`} x1={P(-1.9, i + 3, 0)[0]} y1={P(-1.9, i + 3, 0)[1]} x2={P(6, i + 3, 0)[0]} y2={P(6, i + 3, 0)[1]} stroke={ISO.floor[2]} strokeWidth={3} opacity={0.5} />); }
  return (
    <g>
      <IsoBlock a={[-1.9, -0.3, -0.3]} b={[8, 8, 0]} u={U} o={O} tones={ISO.floor} />
      {lines}
      <IsoBlock a={[-1.9, -0.3, 0]} b={[-1.6, 8, 3.4]} u={U} o={O} tones={ISO.wall} />
      <IsoBlock a={[-1.9, -0.3, 0]} b={[8, 0, 3.4]} u={U} o={O} tones={ISO.wall} />
      <IsoBlock a={[-1.6, 0, 0]} b={[8, 0.06, 0.18]} u={U} o={O} tones={ISO.dark} />
      <Meter t={t} k={meter} />
      <Thermo k={room} />
      <IsoBlock a={[0.02, 0.82, 0]} b={[0.68, 1.34, 0.03]} u={U} o={O} tones={ISO.dark} />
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
  const pills: { text: string; x: number; y: number; from: number; to: number }[] = [
    { text: "2–5× lebih sering", x: 540, y: 1330, from: m.pillCycles - 0.1, to: m.listrik - 0.2 },
    { text: "7–30% lebih boros", x: 540, y: 1330, from: m.pillWatt - 0.1, to: m.ac - 0.2 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={STEAM} />
        {sw < 1 && <g opacity={1 - sw}><FrostBackdrop /></g>}
        <g transform={layerTransform(cam, 1)}>
          <g opacity={sw}><Room t={t} meter={st.meter} room={st.room} /></g>
          {/* the fridge: body, the open cabin on the front face, the cut on its right side, the door */}
          <IsoBlock a={[0, 0, 0]} b={[FX, FY, FH]} u={U} o={O} tones={ISO.plastic} />
          <Cabin t={t} gauge={st.cabin} />
          <Side tt={tt} comp={st.comp} heatOut={st.heatOut} heatAdd={st.heatAdd} />
          <Door deg={st.door} />
          <Mist tt={tt} k={st.cold * 0.9} />
          <WarmIn tt={tt} k={st.warmIn} />
          {st.heatOut > 0.05 && <HeatWisps tt={tt} k={Math.max(st.heatOut, st.heatAdd)} />}
        </g>
        {cam.zoom < 1.5 && <g transform={layerTransform(cam, 1.3)} opacity={sw * 0.6}><Motes t={tt} color={WHITE} opacity={0.5} n={12} /></g>}
        {pills.filter((p) => t >= p.from && t < p.to).map((p) => <Pill key={p.text} text={p.text} x={p.x} y={p.y} fs={58} t={t} start={p.from} />)}
        {t >= m.pillMyth - 0.1 && t < m.tutup - 0.3 && <g transform={`translate(540 1330) scale(${0.85 + 0.15 * Math.min(1, (t - m.pillMyth) * 4)})`}>
          <rect x={-170} y={-52} width={340} height={104} rx={52} fill={BLACK} /><text x={0} y={20} fontSize={58} textAnchor="middle" fill={WHITE} style={{ fontFamily: '"Outfit", sans-serif', fontWeight: 700 }}>MITOS</text>
        </g>}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.id === "hook" ? hookText : top.headline} t={top.id === "hook" ? 1 : t - top.a} />}
        {t >= m.outro && <g opacity={lw}><TopText key="loop" headline={hookText} t={1} /></g>}
        {beat.kind !== "outro" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};

/** Red heat rising from the back of the fridge into the room: the heat that left the cabin plus the heat of the electricity. */
const HeatWisps: React.FC<{ tt: number; k: number }> = ({ tt, k }) => {
  const b = P(FX, -0.02, FH + 0.02);
  return (
    <g opacity={Math.min(1, k * 1.4)}>
      {[-1, 0, 1].map((i) => {
        const ph = (((tt * 0.9 + i * 0.33) % 1) + 1) % 1, y0 = b[1] - ph * 190, op = Math.sin(Math.PI * ph);
        const d = Array.from({ length: 13 }, (_, j) => `${j ? "L" : "M"} ${b[0] + 40 + i * 52 + Math.sin(j * 0.9 + tt * 6 + i) * 11} ${y0 - j * 10}`).join(" ");
        return <path key={i} d={d} fill="none" stroke={i === 0 ? RED : HOT2} strokeWidth={9} strokeLinecap="round" opacity={op} />;
      })}
    </g>
  );
};
