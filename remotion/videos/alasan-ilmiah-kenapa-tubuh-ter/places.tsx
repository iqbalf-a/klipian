/* The three places of this video (B75). Each is drawn in its own 1080 x ~1500 box and the camera whips between them (plan.ts PLACE).
   Warnet: a night internet cafe seen flat from the front (a wall, a window with the moon, three booths with screens, a wall fan, two benches).
   Close: Tigor's face on the pillow, his chest and his whole hand (the eyes, the breath and the finger that will not move).
   Head: a side cut of his head and neck: the brain, the brainstem with a switch, the spinal cord, the nerve to a muscle, the two chemicals. */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, FONT_BOLD, G1, G2, G3, G4, HOT1, HOT2, METAL, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D, clamp01, springAt } from "../../src/design/index.ts";
import { BENCH_Y, FY, STORY } from "./plan.ts";
import { Bench, Hand, Toggle } from "./parts.tsx";

const TAU = Math.PI * 2;
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));

/* ---------- place 1: the warnet ---------- */
const Screen: React.FC<{ x: number; amb: number; k: number }> = ({ x, amb, k }) => (
  <g transform={`translate(${x} 880)`}>
    <rect x={-8} y={88} width={16} height={34} fill={G2} />
    <rect x={-40} y={118} width={80} height={14} rx={6} fill={G2} />
    <rect x={-84} y={0} width={168} height={98} rx={10} fill={G1} />
    <rect x={-74} y={9} width={148} height={78} rx={5} fill={STEAM} opacity={0.82 + 0.1 * Math.sin(TAU * (6 + k) * amb)} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={-62} y={20 + i * 15} width={52 + ((i * 37 + k * 23) % 60)} height={6} rx={3} fill={WHITE} opacity={0.75} />)}
    <rect x={30 + 8 * Math.sin(TAU * (2 + k) * amb)} y={66} width={26} height={10} rx={4} fill={YELLOW_D} />
  </g>
);

export const PlaceWarnet: React.FC<{ now: number; amb: number }> = ({ amb }) => (
  <g>
    <rect x={-700} y={-300} width={2500} height={FY + 300} fill={G1} />
    {[0, 1, 2, 3, 4, 5, 6].map((i) => <rect key={i} x={-300 + i * 260} y={-300} width={10} height={FY + 300} fill={G2} opacity={0.3} />)}
    <rect x={-700} y={-300} width={2500} height={420} fill={BLACK} opacity={0.35} />
    {/* the window: night, a moon, twinkling stars and a far roof line */}
    <g transform="translate(700 380)">
      <rect x={-14} y={-14} width={368} height={428} rx={14} fill={COFFEE_LIGHT} />
      <rect width={340} height={400} fill={BLACK} />
      <circle cx={250} cy={96} r={46} fill={YELLOW} /><circle cx={272} cy={84} r={40} fill={BLACK} />
      {[[50, 60], [120, 130], [200, 40], [90, 220], [290, 210], [160, 300]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r={3.4} fill={WHITE} opacity={0.35 + 0.55 * Math.abs(Math.sin(TAU * (3 + i) * amb))} />
      ))}
      <path d="M 0 400 L 0 330 L 60 330 L 60 290 L 130 290 L 130 340 L 210 340 L 210 270 L 300 270 L 300 320 L 340 320 L 340 400 Z" fill={G1} />
      <rect x={168} y={0} width={5} height={400} fill={COFFEE_LIGHT} /><rect x={0} y={196} width={340} height={5} fill={COFFEE_LIGHT} />
    </g>
    {/* the sign over the booths */}
    <g transform="translate(70 470)">
      <rect width={420} height={118} rx={20} fill={G2} /><rect width={420} height={44} rx={20} fill={WHITE} opacity={0.1} />
      <text x={210} y={70} textAnchor="middle" fontSize={64} fill={YELLOW} style={bold(800)}>WARNET</text>
      <text x={210} y={104} textAnchor="middle" fontSize={26} fill={G3} style={bold(700)}>buka sampai pagi</text>
    </g>
    {/* the booths: a desk, three screens, a lamp */}
    <rect x={20} y={1000} width={600} height={30} rx={8} fill={COFFEE_LIGHT} />
    <rect x={30} y={1030} width={22} height={400} fill={COFFEE} /><rect x={590} y={1030} width={22} height={400} fill={COFFEE} />
    <rect x={20} y={1022} width={600} height={10} fill={COFFEE} opacity={0.5} />
    {[120, 300, 480].map((x, i) => <Screen key={x} x={x} amb={amb} k={i} />)}
    {[120, 300, 480].map((x) => <rect key={x} x={x - 52} y={1006} width={104} height={14} rx={5} fill={G2} />)}
    <g transform="translate(590 970)"><rect x={-5} y={0} width={10} height={36} fill={G2} /><path d="M -28 -2 L 28 -2 L 14 -36 L -14 -36 Z" fill={YELLOW} /><ellipse cx={0} cy={-2} rx={28} ry={6} fill={WHITE} opacity={0.6} />
      {[0, 1, 2].map((i) => <circle key={i} cx={34 * Math.sin(TAU * (2 + i) * amb + i * 2)} cy={-24 + 20 * Math.cos(TAU * (3 + i) * amb + i)} r={4} fill={WHITE} />)}
    </g>
    {/* the wall fan: the blades turn all the time */}
    <g transform="translate(560 700)">
      <circle r={84} fill={G2} opacity={0.5} /><circle r={84} fill="none" stroke={G3} strokeWidth={6} />
      <g transform={`rotate(${amb * 360 * 24})`}>{[0, 120, 240].map((a) => <ellipse key={a} cx={0} cy={-40} rx={22} ry={44} fill={G4} opacity={0.85} transform={`rotate(${a})`} />)}</g>
      <circle r={12} fill={METAL} />
    </g>
    <rect x={-700} y={FY} width={2500} height={600} fill={G2} />
    <rect x={-700} y={FY} width={2500} height={18} fill={G1} opacity={0.6} />
    {[-300, 100, 500, 900, 1300].map((x) => <rect key={x} x={x} y={FY + 100} width={260} height={8} fill={G1} opacity={0.5} />)}
    <Bench x={50} w={500} h={FY - BENCH_Y - 30} />
    <Bench x={590} w={450} h={FY - BENCH_Y - 30} />
    <g transform={`translate(0 ${BENCH_Y})`}>
      <rect x={60} y={-34} width={150} height={34} rx={17} fill={WHITE} /><rect x={60} y={-14} width={150} height={14} rx={7} fill={G3} opacity={0.5} />
      <rect x={600} y={-34} width={150} height={34} rx={17} fill={WHITE} /><rect x={600} y={-14} width={150} height={14} rx={7} fill={G3} opacity={0.5} />
    </g>
  </g>
);

/* ---------- place 2: the close-up of Tigor ---------- */
/** Where the pupils look (-1..1) in the close-up: still, then sweeping left and right on "matanya bisa gerak" (22.04 s). */
export const lookAt = (now: number) => (now < STORY.eyes ? 0 : now < 24.4 ? Math.sin((now - STORY.eyes) * 4.2) : 0);
/** Breath 0..1 in the close-up: it begins on "napasnya jalan" (23.5 s). */
export const breathAt = (now: number) => (now < STORY.breath ? 0.35 + 0.1 * Math.sin(now * 2) : 0.5 + 0.5 * Math.sin((now - STORY.breath) * 3.2));

export const PlaceClose: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const look = lookAt(now), br = breathAt(now), blink = Math.abs(Math.sin(TAU * 7 * amb)) > 0.985 ? 0.9 : 0;
  const tr = now >= STORY.finger && now < STORY.fingerLock ? clamp01((now - STORY.finger) / 0.4) : 0;
  const idx = now >= STORY.finger ? (now < STORY.fingerLock ? 6 + 8 * Math.abs(Math.sin((now - STORY.finger) * 7)) : 0) : 0;
  const lock = pop(now, STORY.fingerLock);
  return (
    <g>
      <rect x={-300} y={-200} width={1700} height={1900} fill={G1} />
      <path d="M 200 -200 L 560 -200 L 900 1700 L 380 1700 Z" fill={STEAM} opacity={0.07 + 0.02 * Math.sin(TAU * 3 * amb)} />
      <rect x={110} y={520} width={860} height={520} rx={110} fill={WHITE} />
      <rect x={110} y={900} width={860} height={140} rx={70} fill={G3} opacity={0.5} />
      <rect x={110} y={520} width={860} height={30} rx={15} fill={RED} opacity={0.5} />
      {/* the shoulders and the chest in the hoodie, rising with each breath */}
      <g transform={`translate(540 1330) scale(${1 + 0.035 * br} ${1 + 0.06 * br}) translate(-540 -1330)`}>
        <rect x={190} y={1050} width={700} height={420} rx={150} fill={HOT2} />
        <rect x={650} y={1050} width={240} height={420} rx={110} fill={BLACK} opacity={0.14} />
        <rect x={470} y={1050} width={140} height={150} rx={30} fill={SKIN_B} />
        <path d="M 380 1070 Q 540 1200 700 1070" fill="none" stroke={BLACK} strokeWidth={14} opacity={0.2} />
      </g>
      {/* the face, a head on its side of the pillow, seen from the front */}
      <circle cx={540} cy={800} r={300} fill={SKIN_B} /><circle cx={528} cy={790} r={292} fill={SKIN_A} />
      <path d="M 252 770 Q 226 500 540 478 Q 854 500 828 770 Q 800 650 700 624 Q 600 660 470 630 Q 330 650 252 770 Z" fill={BLACK} /><path d="M 340 540 Q 540 480 740 540" fill="none" stroke={WHITE} strokeWidth={16} strokeLinecap="round" opacity={0.15} />
      <ellipse cx={246} cy={820} rx={40} ry={64} fill={SKIN_A} /><ellipse cx={834} cy={820} rx={40} ry={64} fill={SKIN_B} />
      {[-1, 1].map((s) => {
        const ex = 540 + s * 112, o = Math.max(0.05, (1 - blink) * (now < STORY.wake ? 1 : 1));
        return (
          <g key={s}>
            <ellipse cx={ex} cy={790} rx={74} ry={64 * o} fill={WHITE} />
            <circle cx={ex + look * 26} cy={792} r={32 * Math.min(1, o + 0.2)} fill={BLACK} /><circle cx={ex + look * 26 - 10} cy={780} r={9} fill={WHITE} />
            <rect x={ex - 84} y={680} width={168} height={22} rx={11} fill={BLACK} transform={`rotate(${s * -6} ${ex} 690)`} />
          </g>
        );
      })}
      <path d="M 540 810 Q 560 880 530 905 Q 540 915 560 905" fill="none" stroke={SKIN_B} strokeWidth={12} strokeLinecap="round" />
      <path d="M 470 985 Q 540 1010 610 985" fill="none" stroke={BLUSH} strokeWidth={16} strokeLinecap="round" />
      {now >= STORY.breath && [0, 1, 2].map((i) => {
        const k = ((now - STORY.breath) * 0.7 + i / 3) % 1;
        return <circle key={i} cx={470 + i * 70 + 20 * Math.sin(k * 6)} cy={960 - k * 120} r={10 + 18 * k} fill={STEAM} opacity={0.7 * Math.sin(Math.PI * k)} />;
      })}
      {/* the hand: whole, back view, resting; its index finger tries and cannot */}
      <g transform="translate(800 1560) scale(1.55) rotate(-12)"><Hand index={idx} tremble={tr * (now < STORY.fingerLock ? 1 : 0)} /></g>
      <g transform={`translate(800 1290) scale(${0.62 * lock})`} opacity={lock}>
        <g transform="translate(0 -10)"><path d="M -56 -4 L -56 -70 A 56 56 0 0 1 56 -70 L 56 -4" fill="none" stroke={G3} strokeWidth={24} strokeLinecap="round" /><rect x={-100} y={-6} width={200} height={150} rx={26} fill={RED} /><circle cx={0} cy={60} r={20} fill={WHITE} /></g>
      </g>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={140 + 190 * i + 30 * Math.sin(TAU * (2 + i) * amb)} cy={300 + 70 * Math.cos(TAU * (3 + i) * amb)} r={5} fill={WHITE} opacity={0.4} />)}
    </g>
  );
};

/* ---------- place 3: inside the head ---------- */
const CORD: [number, number][] = [[470, 880], [470, 1040], [490, 1130], [560, 1170], [640, 1190], [700, 1200]];
const along = (s: number): [number, number] => {
  const seg = s * (CORD.length - 1), i = Math.min(CORD.length - 2, Math.floor(seg)), f = seg - i;
  return [CORD[i][0] + (CORD[i + 1][0] - CORD[i][0]) * f, CORD[i][1] + (CORD[i + 1][1] - CORD[i][1]) * f];
};
export const PlaceHead: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const on = now < STORY.switchOn ? 0 : clamp01((now - STORY.switchOn) / 0.35);
  const flow = now >= STORY.flow, numb = clamp01((now - (STORY.flow + 1.2)) / 1.4);
  const awake = clamp01((now - STORY.awake) / 0.5), dream = Math.max(0, Math.min(clamp01((now - STORY.dream) / 0.4), 1 - clamp01((now - STORY.dreamOut) / 0.4)));
  const stuck = now >= STORY.stuck ? 0.5 + 0.5 * Math.sin((now - STORY.stuck) * 7) : 0;
  const open = clamp01((now - STORY.brainOpen) / 0.5);
  const head = "M 300 1010 Q 190 800 250 600 Q 300 380 490 350 Q 700 340 745 520 L 760 600 L 810 700 Q 800 740 748 748 Q 768 780 758 800 Q 782 830 730 905 Q 700 940 640 930 L 610 1010 Z";
  return (
    <g>
      <rect x={-300} y={-200} width={1700} height={1900} fill={G1} />
      <circle cx={500} cy={700} r={560} fill={STEAM} opacity={0.07} />
      <path d={head} fill={SKIN_B} /><path d={head} fill={SKIN_A} transform="translate(-9 -7)" />
      <ellipse cx={400} cy={520} rx={5} ry={5} fill={SKIN_A} />
      <g opacity={open}>
        <ellipse cx={480} cy={560} rx={200} ry={150} fill={BLUSH} />
        <ellipse cx={440} cy={520} rx={150} ry={92} fill={WHITE} opacity={0.12} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${340 + i * 70} 470 q 30 40 0 90 q -30 40 0 80`} fill="none" stroke={HOT1} strokeWidth={9} strokeLinecap="round" />)}
        <circle cx={480} cy={560} r={210 + 14 * Math.sin(TAU * 5 * amb)} fill={YELLOW} opacity={0.34 * awake} />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} x={-5} y={-250} width={10} height={44 * awake} rx={5} fill={YELLOW} transform={`translate(480 560) rotate(${-75 + i * 30})`} opacity={awake} />)}
        <rect x={438} y={690} width={68} height={210} rx={30} fill={HOT2} /><rect x={480} y={690} width={26} height={210} rx={13} fill={BLACK} opacity={0.15} />
        <text x={300} y={832} fontSize={34} fill={WHITE} style={bold(800)}>batang otak</text>
        <path d="M 420 810 L 440 800" stroke={WHITE} strokeWidth={4} />
      </g>
      {/* the spinal cord and the nerve: yellow dots (GABA) and orange dots (glisin) run to the muscle once the switch is on */}
      <path d={`M ${CORD.map((p) => p.join(" ")).join(" L ")}`} fill="none" stroke={WHITE} strokeWidth={30} strokeLinecap="round" strokeLinejoin="round" />
      <path d={`M ${CORD.map((p) => p.join(" ")).join(" L ")}`} fill="none" stroke={G3} strokeWidth={12} strokeLinecap="round" strokeLinejoin="round" />
      {flow && [0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const k = ((now - STORY.flow) * 0.32 + i / 8) % 1, [x, y] = along(Math.min(1, k * 1.05));
        return <circle key={i} cx={x} cy={y} r={i % 2 ? 13 : 16} fill={i % 2 ? HOT2 : YELLOW} opacity={0.96} />;
      })}
      {/* the muscle at the end of the nerve: red and alive, then grey and limp */}
      <g transform="translate(690 1100)">
        <path d="M 0 40 Q 40 -40 150 -10 Q 240 10 220 110 Q 160 200 40 170 Q -30 150 0 40 Z" fill={RED} opacity={1 - numb} />
        <path d="M 0 40 Q 40 -40 150 -10 Q 240 10 220 110 Q 160 200 40 170 Q -30 150 0 40 Z" fill={G3} opacity={numb} />
        {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${30 + i * 40} 20 Q ${60 + i * 36} 90 ${30 + i * 40} 160`} fill="none" stroke={BLACK} strokeWidth={6} opacity={0.22} />)}
        <ellipse cx={90} cy={30} rx={60} ry={20} fill={WHITE} opacity={0.18} />
      </g>
      <text x={800} y={1212} textAnchor="middle" fontSize={34} fill={WHITE} style={bold(800)}>otot lengan</text>
      {/* the switch on the brainstem: it flips on and stays on */}
      <g transform="translate(655 800) scale(0.9)"><Toggle on={on} glow={stuck} /></g>
      <path d="M 600 800 L 520 800" stroke={YELLOW} strokeWidth={5} strokeDasharray="10 8" opacity={on} />
      {now >= 40.68 && <g transform={`translate(660 940) scale(${pop(now, 40.68)})`}><rect x={-70} y={-34} width={140} height={58} rx={29} fill={YELLOW} /><text x={0} y={7} textAnchor="middle" fontSize={34} fill={BLACK} style={bold(800)}>GABA</text></g>}
      {now >= 41.62 && <g transform={`translate(660 1020) scale(${pop(now, 41.62)})`}><rect x={-76} y={-34} width={152} height={58} rx={29} fill={HOT2} /><text x={0} y={7} textAnchor="middle" fontSize={34} fill={BLACK} style={bold(800)}>glisin</text></g>}
      {/* the dream: a cloud with a little runner whose legs go all the time, while the muscle stays limp */}
      <g opacity={dream} transform="translate(840 440)">
        {[[0, 0, 110], [-100, 20, 80], [100, 14, 84], [-40, -60, 76], [60, -64, 70]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={WHITE} />)}
        <circle cx={-170} cy={150} r={24} fill={WHITE} /><circle cx={-220} cy={220} r={14} fill={WHITE} />
        <g transform={`translate(0 20) translate(${14 * Math.sin(TAU * 6 * amb)} 0)`}>
          <circle cy={-60} r={22} fill={G1} />
          <line x1={0} y1={-38} x2={0} y2={20} stroke={G1} strokeWidth={13} strokeLinecap="round" />
          {[-1, 1].map((s) => <line key={s} x1={0} y1={20} x2={s * 34 * Math.sin(TAU * 12 * amb)} y2={70} stroke={G1} strokeWidth={13} strokeLinecap="round" />)}
          {[-1, 1].map((s) => <line key={s} x1={0} y1={-24} x2={-s * 36 * Math.sin(TAU * 12 * amb)} y2={14} stroke={G1} strokeWidth={11} strokeLinecap="round" />)}
        </g>
      </g>
      {[0, 1, 2, 3, 4].map((i) => <circle key={i} cx={140 + 200 * i + 26 * Math.sin(TAU * (2 + i) * amb)} cy={1330 + 40 * Math.cos(TAU * (3 + i) * amb)} r={5} fill={WHITE} opacity={0.35} />)}
    </g>
  );
};

