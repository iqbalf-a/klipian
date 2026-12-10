/* The four places of "HP basah dimasukkan ke beras" (B75), each drawn in its own 1080 px wide frame (local px; the world puts them side by side):
   - MejaPlace: the kitchen table with the plastic rice keeper, the blue-banded bowl of rice with the wet phone stuck in it, the tipped glass and its
     puddle, the wall lamp with a moth; in the Apple beat a hand pulls the phone out and the bowl gets a red no-sign;
   - TokoPlace: the used-phone shop: phones hung on a pegboard, a hanging bulb, the wall clock, the bench with the seven drying bowls, their wet sponges,
     the open-air wire rack and the glass gauges of the water left;
   - LensaPlace: the inside of the phone in the lens: the shell, the board, the chips, the battery, the port, the drops of water trapped, the rice grains
     outside that cannot reach them, the rust;
   - JendelaPlace: the room by the open window: the curtain and the branch in the breeze, a butterfly, the sill, the wall socket and the charger, the
     young man with the phone, the kitchen timer.
   Ambient motion runs on the loop clock (B29). Two tones per part, no outlines, tokens only. */
import React from "react";
import { BLACK, CAVITY_SHADE, G1, G2, G3, G4, HOT1, HOT2, ISO, LAB, METAL, RED, SKIN_A, SKIN_B, THEMES, WHITE, YELLOW } from "../../src/design/index.ts";
import { AIR_LEFT, HOLD, JENDELA, LEFT, LENSA, MEJA, PH, PW, S, TAPS, TOKO, W, at } from "./plan.ts";
import { Butir, Pill, TAU, Tag, Tetes, hash, lerp, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { HP, JamDinding, Colokan, Mangkuk, MangkukUji, Port, Tabung, Timer, type Isi } from "./props.tsx";
import { Pemuda, TITIK } from "./cast.tsx";

const SKY = THEMES.sky;
const sway = (amb: number, f: number, a: number, ph = 0) => a * Math.sin(amb * TAU * f + ph);

/** The drops that keep dripping off something wet: one every `gap` s from `x, y`, between `from` and `to`. */
const Netes: React.FC<{ x: number; y: number; now: number; from: number; to: number; gap?: number; land?: number; seed?: number; s?: number }> = ({ x, y, now, from, to, gap = 0.7, land = 120, seed = 0, s = 1 }) => {
  if (now < from - 0.6 || now > to + 0.6) return null;
  const off = hash(seed) * gap, n0 = Math.floor((now - from - off) / gap);
  return <g>{[n0 - 1, n0].map((n) => { const t0 = from + off + n * gap; return t0 >= from && t0 <= to ? <Tetes key={n} x={x} y={y} at={t0} now={now} land={land} s={s} /> : null; })}</g>;
};

/* ---------------------------------------------------------------- meja ---------------------------------------------------------------- */

/** The rice keeper: a clear plastic box with a blue lid and a press button, rice up to 70 %, at (x, top of the table). */
const TempatBeras: React.FC<{ x: number; y: number }> = ({ x, y }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={110} ry={12} fill={BLACK} opacity={0.12} />
    <rect x={-100} y={-330} width={200} height={330} rx={22} fill={WHITE} opacity={0.6} />
    <rect x={-92} y={-230} width={184} height={222} rx={14} fill={ISO.cloudWhite[1]} />
    {Array.from({ length: 46 }, (_, i) => <Butir key={i} x={-84 + hash(i + 5) * 168} y={-222 + hash(i + 50) * 206} r={hash(i + 90) * 180} s={1.3} c={i % 4 ? WHITE : ISO.sand[0]} />)}
    <rect x={-84} y={-318} width={18} height={300} rx={9} fill={WHITE} opacity={0.5} />
    <rect x={-108} y={-356} width={216} height={40} rx={14} fill={ISO.water[1]} />
    <rect x={-108} y={-356} width={216} height={14} rx={7} fill={ISO.water[0]} />
    <rect x={-34} y={-80} width={68} height={50} rx={10} fill={ISO.water[2]} />
    <rect x={-22} y={-70} width={44} height={20} rx={6} fill={ISO.water[0]} />
  </g>
);

/** The glass on its side with the puddle it spilled; rings spread on the puddle (the loop clock). */
const GelasTumpah: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={-20} cy={6} rx={150} ry={22} fill={ISO.water[0]} opacity={0.7} />
    {[0, 1].map((i) => { const q = (amb * 30 + i * 0.5) % 1; return <ellipse key={i} cx={-40} cy={6} rx={30 + q * 100} ry={5 + q * 14} fill="none" stroke={WHITE} strokeWidth={3} opacity={(1 - q) * 0.8} />; })}
    <g transform="translate(40 -46) rotate(-90)">
      <path d="M -46 -60 L 46 -60 L 38 60 L -38 60 Z" fill={WHITE} opacity={0.75} />
      <path d="M -40 -50 L -30 50" stroke={WHITE} strokeWidth={8} strokeLinecap="round" />
      <rect x={-38} y={50} width={76} height={10} rx={4} fill={G3} />
    </g>
  </g>
);

/** The wall lamp: a brass bracket and a cream shade with its glow, a moth circling it. */
const LampuDinding: React.FC<{ x: number; y: number; amb: number }> = ({ x, y, amb }) => {
  const a = amb * TAU * 18, mx = x + Math.cos(a) * 90, my = y + 40 + Math.sin(a * 1.3) * 50;
  return (
    <g>
      <ellipse cx={x} cy={y + 60} rx={150} ry={120} fill={SKY.spotInner} opacity={0.6} />
      <rect x={x - 8} y={y - 70} width={16} height={60} rx={6} fill={ISO.brass[1]} />
      <path d={`M ${x - 70} ${y + 30} L ${x - 40} ${y - 20} L ${x + 40} ${y - 20} L ${x + 70} ${y + 30} Z`} fill={SKY.spot} />
      <path d={`M ${x + 10} ${y + 30} L ${x + 20} ${y - 20} L ${x + 40} ${y - 20} L ${x + 70} ${y + 30} Z`} fill={HOT1} opacity={0.5} />
      <g transform={`translate(${mx} ${my}) rotate(${Math.cos(a) * 40})`}>
        <ellipse rx={8} ry={4} fill={G2} />
        <ellipse cx={-4} cy={-6} rx={12} ry={7 * Math.abs(Math.sin(a * 6))} fill={G3} />
        <ellipse cx={4} cy={-6} rx={12} ry={7 * Math.abs(Math.sin(a * 6))} fill={G3} />
      </g>
    </g>
  );
};

/** The phone's lift out of the rice in the Apple beat: 0 buried, 1 pulled up (px up), and the hand's reach to it. */
export const angkatAt = (now: number) => at([[25.45, 0], [W.iphone + 0.1, 0.15], [26.35, 1]], now);
const LIFT = 230;

export const MejaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const lit = now < W.gagal ? 1 : now < W.gagal + 0.35 ? (Math.floor((now - W.gagal) * 20) % 2 ? 0.2 : 0.8) : 0;
  const lift = angkatAt(now), apple = now > S.apple - 0.4 && now < S.tips;
  const hand = { x: PH.x + 20, y: PH.y - 170 - lift * LIFT };
  const reach = at([[25.0, 0], [25.55, 1], [27.6, 1], [28.3, 0.6]], now);
  const armFrom = { x: 1240, y: 520 };
  const handAt = { x: lerp(armFrom.x - 120, hand.x, reach), y: lerp(armFrom.y + 40, hand.y, reach) };
  const no = win(now, W.jangan, 26.1, 0.15), noP = pop(now, W.jangan);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={3000} fill={SKY.wall} />
      {/* the tiled splashback behind the table */}
      <rect x={0} y={760} width={1080} height={500} fill={SKY.ring} />
      {Array.from({ length: 10 }, (_, i) => <rect key={`v${i}`} x={i * 120 - 3} y={760} width={6} height={500} fill={SKY.floorEdge} opacity={0.6} />)}
      {Array.from({ length: 5 }, (_, j) => <rect key={`h${j}`} x={0} y={760 + j * 120 - 3} width={1080} height={6} fill={SKY.floorEdge} opacity={0.6} />)}
      <LampuDinding x={830} y={520} amb={amb} />
      {/* the shelf with two jars */}
      <rect x={60} y={600} width={420} height={24} rx={6} fill={ISO.sand[1]} />
      <rect x={60} y={600} width={420} height={8} rx={4} fill={ISO.sand[0]} />
      {[[130, HOT2], [230, ISO.leaf[1]], [330, ISO.brass[1]]].map(([x, c]) => <g key={x as number}><rect x={(x as number) - 34} y={500} width={68} height={100} rx={14} fill={WHITE} opacity={0.7} /><rect x={(x as number) - 30} y={540} width={60} height={56} rx={10} fill={c as string} /><rect x={(x as number) - 38} y={488} width={76} height={20} rx={6} fill={G2} /></g>)}
      {/* the table */}
      <rect x={-20} y={MEJA.top} width={1120} height={60} fill={ISO.sand[1]} />
      <rect x={-20} y={MEJA.top} width={1120} height={16} fill={ISO.sand[0]} />
      <rect x={-20} y={MEJA.top + 60} width={1120} height={1200} fill={ISO.sand[2]} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={i * 300 + 40} y={MEJA.top + 100} width={220} height={140} rx={10} fill={ISO.sand[1]} opacity={0.6} />)}
      <TempatBeras x={MEJA.jar} y={MEJA.top} />
      <GelasTumpah x={MEJA.glass} y={MEJA.top - 4} amb={amb} />
      <Netes x={MEJA.glass - 140} y={MEJA.top + 10} now={now} from={0} to={S.uji} gap={0.9} land={90} seed={3} />
      {/* the bowl of rice and the phone stuck in it */}
      <g transform={`translate(${MEJA.bowl} ${MEJA.rim})`}>
        <Mangkuk w={MEJA.bw} jolt={Math.max(0, 1 - Math.abs(now - 26.0) / 0.4) * (apple ? 1 : 0)}>
          <g transform={`translate(${PH.x - MEJA.bowl} ${PH.y - MEJA.rim - lift * LIFT}) rotate(${PH.rot * (1 - lift * 0.6)})`}>
            <HP w={PH.w} lit={lit} wet={1} seed={4} />
            {lift > 0.3 && [0, 1, 2].map((i) => <Butir key={i} x={-30 + i * 28} y={PH.w * 1.02} r={20 + i * 50} s={0.9} />)}
          </g>
        </Mangkuk>
      </g>
      <Netes x={PH.x + 30} y={PH.y + 60} now={now} from={0} to={S.uji} gap={0.8} land={40} seed={8} />
      {apple && [0, 1, 2, 3, 4].map((i) => { const t0 = 25.9 + i * 0.09; const d = (now - t0) / 0.5; return d > 0 && d < 1 ? <Butir key={i} x={PH.x - 40 + i * 22} y={PH.y + 160 - LIFT + d * d * 220} r={i * 70 + d * 300} s={1.1} /> : null; })}
      {/* the red no-sign over the bowl on "jangan" */}
      {no > 0 && <g opacity={no} transform={`translate(${MEJA.bowl} ${MEJA.rim - 60}) scale(${0.5 + 0.5 * noP})`}>
        <circle r={270} fill="none" stroke={RED} strokeWidth={34} />
        <line x1={-190} y1={-190} x2={190} y2={190} stroke={RED} strokeWidth={34} strokeLinecap="round" />
      </g>}
      {/* his arm from the top right in the coral sleeve, the hand on the phone (drawn over it) */}
      {apple && reach > 0 && <g strokeLinecap="round">
        <line x1={armFrom.x} y1={armFrom.y} x2={handAt.x + 30} y2={handAt.y - 10} stroke={ISO.organ[1]} strokeWidth={60} />
        <line x1={armFrom.x} y1={armFrom.y - 8} x2={handAt.x + 30} y2={handAt.y - 18} stroke={ISO.organ[0]} strokeWidth={40} />
        <circle cx={handAt.x + 26} cy={handAt.y - 8} r={30} fill={ISO.organ[1]} />
      </g>}
      {apple && reach > 0 && <g><circle cx={handAt.x} cy={handAt.y} r={30} fill={SKIN_B} /><circle cx={handAt.x - 9} cy={handAt.y - 9} r={12} fill={SKIN_A} opacity={0.85} /></g>}
    </g>
  );
};

/* ---------------------------------------------------------------- toko ---------------------------------------------------------------- */

const GLAZE: readonly (readonly [string, string])[] = [[ISO.water[0], ISO.water[1]], [ISO.grass[0], ISO.grass[1]], [ISO.brass[0], ISO.brass[1]], [ISO.organ[0], ISO.organ[1]], [ISO.stone[0], ISO.stone[1]], [ISO.brain[0], ISO.brain[1]], [ISO.leaf[0], ISO.leaf[1]]];
const ISI: Isi[] = ["beras", "instan", "kuskus", "oat", "oatInstan", "silika", "kuskusInstan"];
/** The 24 hours pass on "dua puluh empat jam": 0 before, 1 after (the clock spins, the sponges dry to what they keep). */
export const dayAt = (now: number) => smooth((now - W.dua) / 1.0);
const wetAt = (now: number, left: number) => lerp(1, left, Math.max(dayAt(now), smooth((now - S.hasil - 0.1) / 0.9)));

/** The hanging bulb: a cord from the ceiling, a dark holder, the bulb that switches on on "menguji" with its glow, swaying a little. */
const Bohlam: React.FC<{ x: number; y: number; now: number; amb: number }> = ({ x, y, now, amb }) => {
  const on = ramp(now, W.menguji, 0.15), a = sway(amb, 9, 3);
  return (
    <g transform={`rotate(${a} ${x} -200)`}>
      <line x1={x} y1={-200} x2={x} y2={y - 40} stroke={G1} strokeWidth={6} />
      <ellipse cx={x} cy={y + 30} rx={210} ry={170} fill={SKY.spotInner} opacity={0.55 * on} />
      <rect x={x - 18} y={y - 44} width={36} height={40} rx={6} fill={G1} />
      <circle cx={x} cy={y + 22} r={40} fill={on > 0.5 ? SKY.spot : G4} />
      <circle cx={x - 12} cy={y + 10} r={12} fill={WHITE} opacity={0.7} />
    </g>
  );
};

/** The open-air wire rack at (x, bench top): two rails on four legs, a wet sponge lying on it, nothing round it. */
const RakUdara: React.FC<{ x: number; y: number; wet: number; drop: number }> = ({ x, y, wet, drop }) => (
  <g transform={`translate(${x} ${y})`}>
    <ellipse cx={0} cy={4} rx={80} ry={10} fill={BLACK} opacity={0.12} />
    {[-62, 62].map((dx) => <rect key={dx} x={dx - 4} y={-80} width={8} height={80} rx={3} fill={METAL} />)}
    {[-60, -30, 0, 30, 60].map((dx) => <rect key={dx} x={dx - 2} y={-84} width={4} height={10} fill={G2} />)}
    <rect x={-74} y={-86} width={148} height={8} rx={4} fill={METAL} />
    <rect x={-74} y={-70} width={148} height={6} rx={3} fill={G3} />
    <g transform={`translate(0 ${-112 - (1 - drop) * 260}) rotate(${(1 - drop) * 25})`} opacity={drop > 0 ? 1 : 0}>
      <rect x={-46} y={-24} width={92} height={48} rx={10} fill={ISO.sun[0]} />
      <rect x={-46} y={-24} width={92} height={48} rx={10} fill={ISO.water[1]} opacity={0.75 * wet} />
      {[0, 1, 2, 3, 4, 5].map((i) => <circle key={i} cx={(hash(i + 13) - 0.5) * 70} cy={(hash(i + 19) - 0.5) * 30} r={4} fill={ISO.sun[2]} opacity={0.7} />)}
    </g>
  </g>
);

export const TokoPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const day = dayAt(now), mark = win(now, W.beras, 14.5, 0.2), markAir = win(now, W.udara, 17.35, 0.2);
  const gauge = ramp(now, S.hasil, 0.35);
  const fast = day * 2;                                            // the hour hand runs two turns through the 24 hours
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={3000} fill={SKY.wall} />
      {/* the pegboard with its holes, and the used phones hung on it (their screens light in a wave on "HP bekas") */}
      <rect x={30} y={420} width={720} height={480} rx={14} fill={SKY.ring} />
      {Array.from({ length: 12 }, (_, i) => Array.from({ length: 8 }, (_, j) => <circle key={`${i}-${j}`} cx={60 + i * 60} cy={450 + j * 60} r={7} fill={SKY.floorEdge} />))}
      {[0, 1, 2, 3, 4].map((i) => {
        const x = 110 + i * 135, wave = win(now, W.hp + i * 0.08, W.hp + 1.2 + i * 0.08, 0.15), blink = (Math.sin(amb * TAU * 23 + i * 2) > 0.92 ? 0.6 : 0);
        return (
          <g key={i} transform={`translate(${x} ${560 + (i % 2) * 130})`}>
            <rect x={-4} y={-90} width={8} height={30} fill={G2} />
            <g transform={`rotate(${sway(amb, 7, 2, i)})`}><HP w={74} lit={Math.max(wave, blink, 0.15)} seed={i * 3} /></g>
            <rect x={22} y={40} width={34} height={22} rx={5} fill={YELLOW} transform="rotate(12 39 51)" />
          </g>
        );
      })}
      <g transform={`translate(${TOKO.clock.x} ${TOKO.clock.y})`}>
        <JamDinding r={95} hour={0.25 + amb * 0.2 + fast} min={amb * 2 + fast * 12} sec={amb * 36 + fast * 200} />
      </g>
      <Bohlam x={540} y={170} now={now} amb={amb} />
      {/* the bench: a wooden top over a glass display front */}
      <rect x={-20} y={TOKO.top} width={1120} height={44} fill={ISO.sand[1]} />
      <rect x={-20} y={TOKO.top} width={1120} height={14} fill={ISO.sand[0]} />
      <rect x={-20} y={TOKO.top + 44} width={1120} height={1200} fill={SKY.floorEdge} />
      {[0, 1, 2].map((i) => <rect key={i} x={30 + i * 350} y={TOKO.top + 80} width={320} height={230} rx={12} fill={SKY.ring} opacity={0.8} />)}
      {[0, 1, 2].map((i) => <rect key={`s${i}`} x={60 + i * 350} y={TOKO.top + 90} width={22} height={210} rx={8} fill={WHITE} opacity={0.5} />)}
      {/* the seven bowls pop in one by one on "tujuh", the sponges drop in on "spons" */}
      {TOKO.bowls.map((x, i) => {
        const p = pop(now, W.tujuh + i * 0.09);
        if (now < W.tujuh + i * 0.09 - 0.05) return null;
        const drop = smooth((now - (W.spons + i * 0.06)) / 0.35), wet = wetAt(now, LEFT[i]);
        return (
          <g key={i}>
            <g transform={`translate(${x} ${TOKO.top - 42}) scale(${0.6 + 0.4 * p})`}><MangkukUji w={100} isi={ISI[i]} wet={drop > 0 ? wet : 1} c={GLAZE[i]} seed={i * 40} drop={drop} /></g>
            <Netes x={x + 6} y={TOKO.top - 40} now={now} from={W.basah} to={11.6} gap={0.9} land={24} seed={i} s={0.7} />
            {gauge > 0 && <g transform={`translate(${x} ${TOKO.top - 120}) scale(${gauge})`}><Tabung h={150} level={wet} mark={i === 0 ? mark : 0} /></g>}
          </g>
        );
      })}
      <RakUdara x={TOKO.rack} y={TOKO.top} wet={wetAt(now, AIR_LEFT)} drop={smooth((now - (W.spons + 0.5)) / 0.35)} />
      {gauge > 0 && <g transform={`translate(${TOKO.rack} ${TOKO.top - 150}) scale(${gauge})`}><Tabung h={150} level={wetAt(now, AIR_LEFT)} mark={markAir} /></g>}
      {/* the drying sparkle on the open-air sponge on "kering" */}
      {[0, 1, 2].map((i) => { const q = win(now, W.kering + i * 0.12, W.kering + 0.8 + i * 0.12, 0.15); return q > 0 ? <g key={i} transform={`translate(${TOKO.rack - 60 + i * 60} ${TOKO.top - 340 + (i % 2) * 30}) scale(${q}) rotate(${now * 90})`}><path d="M 0 -22 L 6 -6 L 22 0 L 6 6 L 0 22 L -6 6 L -22 0 L -6 -6 Z" fill={YELLOW} /></g> : null; })}
      <Pill x={449} y={820} text="7 bahan" a={W.tujuh} out={8.3} now={now} />
      <Pill x={700} y={540} text="24 jam" a={W.dua} out={10.95} now={now} />
      <Tag x={150} y={700} text="beras" tx={TOKO.bowls[0]} ty={TOKO.top - 290} a={W.beras + 0.05} out={14.4} now={now} fs={52} />
      <Tag x={520} y={700} text="udara terbuka" tx={TOKO.rack} ty={TOKO.top - 290} a={W.udara + 0.05} out={17.25} now={now} fs={48} />
    </g>
  );
};

/* ---------------------------------------------------------------- lensa ---------------------------------------------------------------- */

const DROPS = [{ x: 420, y: 600, r: 30 }, { x: 640, y: 560, r: 24 }, { x: 560, y: 780, r: 34 }, { x: 380, y: 900, r: 22 }, { x: 700, y: 880, r: 28 }, { x: 600, y: 1290, r: 20 }];
const CHIPS = [{ x: 460, y: 680, w: 150, h: 110 }, { x: 640, y: 720, w: 90, h: 90 }, { x: 400, y: 820, w: 80, h: 60 }];

export const LensaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { x0, x1, y0, y1 } = LENSA, cx = (x0 + x1) / 2;
  const seal = win(now, W.rapat, 21.0, 0.15) * (0.6 + 0.4 * Math.sin(now * 14));
  const pull = win(now, W.menarik, 20.2, 0.2), pulse = win(now, W.air2, 22.2, 0.2);
  const rust = smooth((now - W.logam) / 0.9);
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={3000} fill={LAB.slate} />
      {Array.from({ length: 19 }, (_, i) => <rect key={`v${i}`} x={i * 60} y={-700} width={2} height={3000} fill={i % 4 ? LAB.grid : LAB.gridMajor} />)}
      {Array.from({ length: 50 }, (_, j) => <rect key={`h${j}`} x={0} y={-700 + j * 60} width={1080} height={2} fill={j % 4 ? LAB.grid : LAB.gridMajor} />)}
      <ellipse cx={cx} cy={(y0 + y1) / 2} rx={420} ry={620} fill={LAB.glow} />
      {/* the rice outside, pressing on the shell */}
      {Array.from({ length: 64 }, (_, i) => {
        const side = i % 4, q = hash(i + 3);
        const x = side === 0 || side === 2 ? (side === 0 ? x0 - 40 - hash(i + 9) * 150 : x1 + 40 + hash(i + 9) * 150) : side === 1 ? x1 + 40 + hash(i + 9) * 150 : x0 - 120 + q * (x1 - x0 + 240);
        const y = side < 2 || side === 2 ? y0 - 20 + q * (y1 - y0 + 120) : y1 + 50 + hash(i + 9) * 120;
        return <Butir key={i} x={x + sway(amb, 31, 3, i)} y={y} r={hash(i + 40) * 180} s={2.6} c={i % 5 ? WHITE : ISO.sand[0]} />;
      })}
      {/* the shell and its seal */}
      <rect x={x0 - 26} y={y0 - 26} width={x1 - x0 + 52} height={y1 - y0 + 52} rx={80} fill={ISO.metal[1]} />
      <rect x={x0 - 26} y={y0 - 26} width={(x1 - x0 + 52) * 0.5} height={y1 - y0 + 52} rx={80} fill={ISO.metal[0]} opacity={0.6} />
      {seal > 0 && <rect x={x0 - 14} y={y0 - 14} width={x1 - x0 + 28} height={y1 - y0 + 28} rx={68} fill="none" stroke={YELLOW} strokeWidth={14} opacity={seal} />}
      <rect x={x0} y={y0} width={x1 - x0} height={y1 - y0} rx={56} fill={CAVITY_SHADE} />
      {/* the board with its traces and chips, the battery, the port */}
      <rect x={x0 + 26} y={y0 + 40} width={x1 - x0 - 52} height={560} rx={24} fill={ISO.grass[1]} />
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M ${x0 + 50} ${y0 + 80 + i * 56} L ${x0 + 140 + (i % 3) * 40} ${y0 + 80 + i * 56} L ${x0 + 180 + (i % 3) * 40} ${y0 + 110 + i * 56} L ${x1 - 60} ${y0 + 110 + i * 56}`} fill="none" stroke={ISO.grass[0]} strokeWidth={6} opacity={0.7} />)}
      {CHIPS.map((c, i) => (
        <g key={i}>
          {Array.from({ length: Math.floor(c.w / 22) }, (_, k) => <g key={k}><rect x={c.x - c.w / 2 + 10 + k * 22} y={c.y - c.h / 2 - 12} width={8} height={c.h + 24} fill={METAL} /><rect x={c.x - c.w / 2 + 10 + k * 22} y={c.y - c.h / 2 - 12} width={8} height={c.h + 24} fill={ISO.sand[2]} opacity={rust * (0.4 + 0.6 * hash(k + i * 7))} /></g>)}
          <rect x={c.x - c.w / 2} y={c.y - c.h / 2} width={c.w} height={c.h} rx={8} fill={G1} />
          <rect x={c.x - c.w / 2} y={c.y - c.h / 2} width={c.w} height={c.h * 0.3} rx={8} fill={G2} />
        </g>
      ))}
      <rect x={x0 + 26} y={y0 + 630} width={x1 - x0 - 52} height={270} rx={22} fill={ISO.stone[1]} />
      <rect x={x0 + 26} y={y0 + 630} width={x1 - x0 - 52} height={60} rx={22} fill={ISO.stone[0]} />
      {[0, 1, 2].map((i) => <rect key={i} x={x0 + 70 + i * 120} y={y0 + 740} width={80} height={14} rx={7} fill={ISO.stone[2]} />)}
      <g transform={`translate(${LENSA.port} ${y1 - 40})`}><Port w={170} rust={rust} /></g>
      {/* rust blotches on the board where the water sits */}
      {DROPS.map((d, i) => <ellipse key={`r${i}`} cx={d.x + 10} cy={d.y + d.r * 0.6} rx={d.r * 1.5 * rust} ry={d.r * 0.8 * rust} fill={i % 2 ? HOT2 : ISO.sand[2]} opacity={0.85} />)}
      {/* the drops trapped inside: they wobble, pulse on "tersisa" */}
      {DROPS.map((d, i) => {
        const s = 1 + 0.06 * Math.sin(amb * TAU * 29 + i) + 0.18 * pulse * Math.sin(now * 12 + i);
        return (
          <g key={i} transform={`translate(${d.x} ${d.y}) scale(${s})`}>
            <path d={`M 0 ${-d.r * 1.3} Q ${d.r} ${-d.r * 0.2} ${d.r} ${d.r * 0.2} A ${d.r} ${d.r} 0 0 1 ${-d.r} ${d.r * 0.2} Q ${-d.r} ${-d.r * 0.2} 0 ${-d.r * 1.3} Z`} fill={ISO.water[0]} />
            <path d={`M ${d.r * 0.2} ${d.r * 0.1} A ${d.r * 0.8} ${d.r * 0.8} 0 0 1 ${-d.r * 0.8} ${d.r * 0.3}`} fill="none" stroke={ISO.water[2]} strokeWidth={d.r * 0.25} strokeLinecap="round" />
            <circle cx={-d.r * 0.35} cy={-d.r * 0.2} r={d.r * 0.22} fill={WHITE} />
          </g>
        );
      })}
      {/* the rice reaching for the water: dashed pulls from the grains outside that stop dead at the shell */}
      {pull > 0 && [{ x: x0 - 140, y: 620, tx: x0 - 30, dir: 1 }, { x: x1 + 140, y: 860, tx: x1 + 30, dir: -1 }, { x: x0 - 140, y: 1100, tx: x0 - 30, dir: 1 }].map((a, i) => {
        const u = smooth((now - W.menarik - i * 0.15) / 0.5), back = smooth((now - W.menarik - 0.55 - i * 0.15) / 0.3);
        const tip = lerp(a.x, a.tx, u) - a.dir * 30 * back;
        return (
          <g key={i} opacity={pull}>
            <line x1={a.x} y1={a.y} x2={tip} y2={a.y} stroke={WHITE} strokeWidth={10} strokeDasharray="18 14" strokeLinecap="round" />
            <path d={`M ${tip} ${a.y - 20} L ${tip + a.dir * 26} ${a.y} L ${tip} ${a.y + 20} Z`} fill={WHITE} />
            {back > 0.2 && <g transform={`translate(${a.tx - a.dir * 4} ${a.y - 56})`} opacity={back}><line x1={-16} y1={-16} x2={16} y2={16} stroke={RED} strokeWidth={9} strokeLinecap="round" /><line x1={16} y1={-16} x2={-16} y2={16} stroke={RED} strokeWidth={9} strokeLinecap="round" /></g>}
          </g>
        );
      })}
      <Tag x={330} y={1480} text="karat" tx={LENSA.port - 40} ty={y1 - 40} a={W.berkarat} out={23.3} now={now} fs={52} dark />
    </g>
  );
};

/* ---------------------------------------------------------------- jendela ---------------------------------------------------------------- */

/** Where the phone is in the room: held at chest height until "taruh", then stood on the sill, port down. Tapping drops it onto the palm. */
export const hpAt = (now: number) => {
  const put = smooth((now - W.taruh) / 0.45);
  const tap = TAPS.reduce((a, t) => Math.max(a, now >= t - 0.12 && now < t + 0.18 ? (now < t ? (now - (t - 0.12)) / 0.12 : 1 - (now - t) / 0.18) : 0), 0);
  const rest = { x: JENDELA.rest.x, y: JENDELA.sill - PW * 1.025 };
  return { x: lerp(HOLD.x, rest.x, smooth((now - W.taruh) / 0.25)), y: lerp(HOLD.y + 14 * tap, rest.y, put), put, tap };   // out to the side first, then up: it never crosses his face
};
const PHONE_H = PW * 2.05;

/** The curtain on the left of the window: a light orange cloth with darker folds, its hem waving (more in the breeze). */
const Gorden: React.FC<{ x: number; y0: number; y1: number; amb: number; wind: number }> = ({ x, y0, y1, amb, wind }) => {
  const wv = (k: number) => (6 + 22 * wind) * Math.sin(amb * TAU * 21 + k);
  const d = `M ${x - 120} ${y0} L ${x + 40} ${y0} Q ${x + 60 + wv(1)} ${(y0 + y1) / 2} ${x + 50 + wv(2) * 1.6} ${y1} Q ${x - 40 + wv(3)} ${y1 + 20} ${x - 120 + wv(4) * 0.5} ${y1} Z`;
  return (
    <g>
      <path d={d} fill={HOT1} />
      {[0, 1, 2].map((i) => <path key={i} d={`M ${x - 90 + i * 45} ${y0 + 10} Q ${x - 85 + i * 45 + wv(i) * 0.4} ${(y0 + y1) / 2} ${x - 88 + i * 45 + wv(i + 5) * 0.9} ${y1 - 6}`} fill="none" stroke={HOT2} strokeWidth={10} opacity={0.6} strokeLinecap="round" />)}
      <rect x={x - 140} y={y0 - 20} width={220} height={18} rx={9} fill={ISO.brass[1]} />
    </g>
  );
};

export const JendelaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const { winL, winR, winT, sill, floor } = JENDELA;
  const wind = ramp(now, W.berangin - 0.3, 0.5);
  const hp = hpAt(now);
  const unplug = smooth((now - W.cabut) / 0.4), fall = smooth((now - (W.cabut + 0.45)) / 0.5);
  const plug = { x: lerp(hp.x, 470, unplug), y: lerp(hp.y + PHONE_H / 2 + 12, 1320, unplug) + fall * 130 };
  const plugged = unplug <= 0;
  const cableEnd = plugged ? { x: hp.x, y: hp.y + PHONE_H / 2 + 12 } : plug;
  const s = JENDELA.socket;
  const tapping = now > 29.9 && now < W.taruh;
  const kiri = now < W.cabut - 0.25 ? undefined : now < W.cabut + 0.5 ? { x: lerp(hp.x - 40, plug.x, unplug), y: lerp(hp.y + PHONE_H / 2, plug.y, unplug) }
    : tapping ? { x: hp.x, y: HOLD.y + PHONE_H / 2 + 30 } : undefined;
  const release = smooth((now - (W.taruh + 0.5)) / 0.4);
  const kanan = { x: lerp(hp.x, JENDELA.man + TITIK.shoulderX + 40, release), y: lerp(hp.y, floor + TITIK.shoulderY + 100, release) };
  const left = now < W.tiga ? 0 : at([[W.tiga, 0], [W.tiga + 0.4, 0.5], [S.end, 0.49]], now);
  const face = now < W.ketuk ? { mulut: "meringis" as const, alis: -0.6 } : now < W.taruh ? { mulut: "o" as const, mata: "buka" as const, lirik: -0.4 } : { mulut: "senyum" as const, lirik: 0.6 };
  return (
    <g>
      <rect x={0} y={-700} width={1080} height={3000} fill={SKY.wall} />
      <rect x={0} y={floor} width={1080} height={900} fill={SKY.floor} />
      <rect x={0} y={floor - 18} width={1080} height={18} fill={SKY.floorEdge} />
      {/* the window: outside the sky, a cloud, the branch, a butterfly */}
      <rect x={winL} y={winT} width={winR - winL} height={sill - winT} fill={ISO.water[0]} opacity={0.45} />
      <clipPath id="luarJendela"><rect x={winL} y={winT} width={winR - winL} height={sill - winT} /></clipPath>
      <g clipPath="url(#luarJendela)">
        <rect x={winL} y={winT} width={winR - winL} height={sill - winT} fill={WHITE} opacity={0.35} />
        {[0, 1].map((i) => { const x = winL - 200 + ((amb * 3 + i * 0.5) % 1) * 700; return <g key={i} transform={`translate(${x} ${winT + 110 + i * 160})`}><ellipse rx={90} ry={34} fill={ISO.cloudWhite[0]} /><ellipse cx={-40} cy={-20} rx={50} ry={34} fill={ISO.cloudWhite[0]} /><ellipse cx={30} cy={-26} rx={46} ry={30} fill={ISO.cloudWhite[1]} /></g>; })}
        <g transform={`rotate(${sway(amb, 17, 3 + 5 * wind)} ${winR + 40} ${winT + 240})`}>
          <path d={`M ${winR + 60} ${winT + 240} Q ${winR - 120} ${winT + 260} ${winL + 90} ${winT + 360}`} fill="none" stroke={ISO.soil[2]} strokeWidth={22} strokeLinecap="round" />
          {Array.from({ length: 9 }, (_, i) => { const u = i / 8, x = lerp(winR + 40, winL + 100, u), y = winT + 245 + u * 110 + (i % 2 ? -30 : 30); return <ellipse key={i} cx={x} cy={y} rx={46} ry={22} fill={i % 3 ? ISO.leaf[1] : ISO.leaf[0]} transform={`rotate(${(i % 2 ? -30 : 30) + sway(amb, 23, 8 + 10 * wind, i)} ${x} ${y})`} />; })}
        </g>
        {(() => { const a = amb * TAU * 11, bx = winL + 200 + Math.sin(a) * 120, by = winT + 520 + Math.sin(a * 2.3) * 60, f = Math.abs(Math.sin(a * 14)); return <g transform={`translate(${bx} ${by})`}><ellipse cx={-12} cy={-6} rx={18 * f + 3} ry={16} fill={HOT2} /><ellipse cx={12} cy={-6} rx={18 * f + 3} ry={16} fill={HOT2} /><ellipse cx={-9} cy={10} rx={10 * f + 2} ry={9} fill={ISO.sun[1]} /><ellipse cx={9} cy={10} rx={10 * f + 2} ry={9} fill={ISO.sun[1]} /><rect x={-3} y={-16} width={6} height={32} rx={3} fill={G1} /></g>; })()}
      </g>
      {/* the frame: the right pane shut, the left pane swung open against the wall */}
      <rect x={winL - 16} y={winT - 16} width={winR - winL + 32} height={16} fill={WHITE} />
      <rect x={winR} y={winT - 16} width={16} height={sill - winT + 16} fill={G4} />
      <rect x={winL - 16} y={winT} width={16} height={sill - winT} fill={WHITE} />
      <rect x={(winL + winR) / 2 - 8} y={winT} width={16} height={sill - winT} fill={WHITE} />
      <rect x={(winL + winR) / 2} y={winT} width={(winR - winL) / 2} height={sill - winT} fill={WHITE} opacity={0.25} />
      <path d={`M ${winL - 16} ${winT} L ${winL - 110} ${winT + 50} L ${winL - 110} ${sill - 60} L ${winL - 16} ${sill}`} fill={G4} />
      <path d={`M ${winL - 30} ${winT + 24} L ${winL - 96} ${winT + 66} L ${winL - 96} ${sill - 76} L ${winL - 30} ${sill - 24} Z`} fill={ISO.water[0]} opacity={0.35} />
      <Gorden x={winL - 60} y0={winT - 30} y1={sill - 40} amb={amb} wind={wind} />
      {/* the breeze coming in over the sill */}
      {wind > 0 && Array.from({ length: 6 }, (_, i) => { const q = (amb * 26 + hash(i + 2)) % 1, y = winT + 300 + i * 90; return <path key={i} d={`M ${winR - q * 700} ${y} q -60 -18 -120 0 t -120 0`} fill="none" stroke={WHITE} strokeWidth={8} strokeLinecap="round" opacity={wind * Math.sin(q * Math.PI) * 0.85} />; })}
      {/* the sill */}
      <rect x={winL - 40} y={sill} width={winR - winL + 80} height={30} rx={6} fill={WHITE} />
      <rect x={winL - 40} y={sill + 22} width={winR - winL + 80} height={14} rx={6} fill={G3} />
      <g transform={`translate(${JENDELA.timer.x} ${sill})`}><Timer r={48} left={left} goyang={win(now, W.tiga, W.tiga + 0.4, 0.1) * 4 * Math.sin(now * 50)} /></g>
      {/* the wall socket, the charger and the cable to the phone (pulled out on "cabut", it drops to the floor) */}
      <g transform={`translate(${s.x} ${s.y})`}><Colokan /></g>
      <path d={`M ${s.x} ${s.y + 40} Q ${s.x + 40} ${floor + 20} ${(s.x + cableEnd.x) / 2} ${floor - 30} T ${cableEnd.x} ${cableEnd.y}`} fill="none" stroke={WHITE} strokeWidth={12} strokeLinecap="round" />
      <path d={`M ${s.x} ${s.y + 40} Q ${s.x + 40} ${floor + 20} ${(s.x + cableEnd.x) / 2} ${floor - 30} T ${cableEnd.x} ${cableEnd.y}`} fill="none" stroke={G4} strokeWidth={4} strokeLinecap="round" />
      {!plugged && <rect x={plug.x - 14} y={plug.y - 6} width={28} height={40} rx={6} fill={WHITE} transform={`rotate(${fall * 70} ${plug.x} ${plug.y})`} />}
      {/* the phone on the sill once it is put down */}
      {hp.put >= 1 && <g transform={`translate(${hp.x} ${hp.y})`}><HP w={PW} lit={0} wet={0.6} seed={21} /></g>}
      <Pemuda x={JENDELA.man} y={floor} amb={amb} f={face} kiri={kiri} kanan={kanan}
        kananHolds={hp.put < 1 ? () => <g transform={`translate(${hp.x - JENDELA.man} ${hp.y - floor})`}><HP w={PW} lit={0} wet={0.8} seed={21} />{plugged && <rect x={-14} y={PHONE_H / 2 - 2} width={28} height={30} rx={6} fill={WHITE} />}</g> : undefined} />
      {/* water knocked out of the port on each tap; it drips from the phone on the sill too */}
      {TAPS.map((t, i) => <Tetes key={i} x={hp.x + (i % 2 ? 38 : -38)} y={HOLD.y + PHONE_H / 2 + 26} at={t} now={now} land={140} dur={0.4} s={1.2} />)}
      <Netes x={hp.x} y={JENDELA.sill - 4} now={now} from={W.taruh + 0.6} to={S.end} gap={1.1} land={30} seed={5} s={0.8} />
      <Pill x={880} y={950} text="30 menit" a={W.tiga} out={S.outro + 0.2} now={now} />
    </g>
  );
};
