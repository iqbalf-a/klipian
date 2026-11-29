/* The two other places of "Minum air es habis makan bikin gemuk?" (B75: a 2d video has at least three places; the warung is the first, in index.tsx).
   Place 2, the tea counter (PlaceTea): a wall of tiles, a shelf, a rack of swinging ladles, a swinging lamp, a giant glass of hot tea and a sugar jar; an arm holds a spoon and three cubes drop in and
   dissolve, two more glasses slide in (three glasses a day). Place 3, inside the belly (PlaceC): a torso with a stomach, a glass of iced water pours in, the ice melts, a thermometer climbs
   to 37 degrees and the fat blobs stay soft (a snowflake with a slash). Both are drawn in their own local coordinates (x 0..1080) and moved to their world offset by the caller (plan.ts PLACE).
   Ambient motion runs on the loop clock (B29): whole cycles per video. Two tones per part, no outlines, tokens only; objects have no faces (B44). */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, FONT_BOLD, G1, G2, G3, G4, HOT1, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D, clamp01, springAt } from "../../src/design/index.ts";
import { CUBES, MORE_GLASSES, WATER } from "./plan.ts";
import { Jar, Tumbler } from "./things.tsx";

const TAU = Math.PI * 2;
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const pulse = (now: number, a: number, w = 0.3) => Math.max(0, 1 - Math.abs(now - a) / w);

/* ---------- place 2: the tea counter ---------- */
export const PlaceTea: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const sway = 7 * Math.sin(amb * TAU * 8);
  const sweet = CUBES.filter((a) => now >= a + 0.5).length / 3;
  const arm = 1 - clamp01((now - 55.6) / 0.7);
  const dip = CUBES.reduce((s, a) => s + pulse(now, a, 0.3), 0);
  const next = CUBES.findIndex((a) => now < a);
  const more = Math.max(0, springAt(now, MORE_GLASSES, true));
  const glass = "M -30 -6 L 30 -6 L 37 -82 L -37 -82 Z";
  return (
    <g>
      <defs>
        <pattern id="tile" width={120} height={120} patternUnits="userSpaceOnUse">
          <rect width={120} height={120} fill={STEAM} />
          <rect width={120} height={5} fill={G4} /><rect width={5} height={120} fill={G4} />
        </pattern>
      </defs>
      <rect x={-600} y={0} width={2600} height={1200} fill="url(#tile)" />
      <rect x={-600} y={0} width={2600} height={1200} fill={SKIN_B} opacity={0.12} />
      <rect x={-600} y={540} width={2600} height={22} fill={COFFEE_LIGHT} />
      <rect x={-600} y={562} width={2600} height={8} fill={BLACK} opacity={0.08} />
      {[120, 300, 480].map((x, i) => <g key={x} transform={`translate(${x} 540)`}><Tumbler kind="water" s={0.7 + i * 0.05} amb={amb} tea={false} /></g>)}
      <rect x={700} y={430} width={50} height={110} rx={12} fill={G2} /><rect x={696} y={414} width={58} height={22} rx={7} fill={G1} /><rect x={700} y={480} width={50} height={12} fill={YELLOW} />
      {/* a rack of ladles on the wall: the three ladles swing a little (eight whole cycles in the video) */}
      <g transform="translate(150 330)">
        <rect x={-90} y={0} width={180} height={14} rx={7} fill={COFFEE} />
        {[-55, 0, 55].map((x, i) => (
          <g key={x} transform={`rotate(${6 * Math.sin(amb * TAU * 8 + i * 1.3)} ${x} 7)`}>
            <line x1={x} y1={7} x2={x} y2={120} stroke={G2} strokeWidth={9} strokeLinecap="round" />
            <ellipse cx={x} cy={134} rx={22} ry={26} fill={G2} /><ellipse cx={x - 5} cy={130} rx={11} ry={16} fill={G3} opacity={0.6} />
          </g>
        ))}
      </g>
      {/* the lamp: a cord, a shade and a glow, swinging a little */}
      <g transform={`rotate(${sway} 900 0)`}>
        <line x1={900} y1={0} x2={900} y2={330} stroke={G1} strokeWidth={6} />
        <path d="M 840 400 L 870 330 L 930 330 L 960 400 Z" fill={YELLOW_D} /><path d="M 870 330 L 900 330 L 900 400 L 840 400 Z" fill={YELLOW} opacity={0.5} />
        <ellipse cx={900} cy={404} rx={44} ry={9} fill={WHITE} opacity={0.9} />
        <ellipse cx={900} cy={470} rx={90} ry={55} fill={YELLOW} opacity={0.14} />
      </g>
      <rect x={-600} y={1180} width={2600} height={120} fill={COFFEE_LIGHT} />
      <rect x={-600} y={1180} width={2600} height={14} fill={WHITE} opacity={0.3} />
      <rect x={-600} y={1300} width={2600} height={700} fill={COFFEE} />
      <g transform="translate(190 1180)"><Jar s={2.1} /></g>
      {/* the giant glass of hot tea: the tea darkens with every cube */}
      <g transform="translate(620 1180)">
        <Tumbler kind="hot" s={3} amb={amb} />
        <g transform="scale(3)"><path d={glass} fill={COFFEE} opacity={0.5 * sweet} /></g>
        {now > 57.5 && now < 69 && (
          <g opacity={0.5} transform={`translate(0 -190) rotate(${amb * 360 * 40})`}>
            <path d="M -50 0 A 50 14 0 0 1 50 0" stroke={WHITE} strokeWidth={6} fill="none" strokeLinecap="round" /><path d="M 50 0 A 50 14 0 0 1 -50 0" stroke={WHITE} strokeWidth={4} fill="none" strokeLinecap="round" opacity={0.5} />
          </g>
        )}
      </g>
      {CUBES.map((a, i) => {
        const p = (now - a) / 0.55;
        if (p < 0 || now > a + 1.5) return null;
        const inGlass = p >= 1, s = inGlass ? 1 - clamp01((now - a - 0.55) / 0.9) : 1;
        const y = inGlass ? 940 + (now - a - 0.55) * 36 : 705 + 235 * p * p, x = 640 + (i - 1) * 16;
        return (
          <g key={i}>
            <g transform={`translate(${x} ${y}) rotate(${(inGlass ? 40 : 40 * p)}) scale(${s})`} opacity={inGlass ? 0.85 : 1}><rect x={-22} y={-22} width={44} height={44} rx={6} fill={G3} /><rect x={-22} y={-22} width={44} height={34} rx={6} fill={WHITE} /></g>
            {p >= 1 && p < 1.9 && <ellipse cx={x} cy={936} rx={30 + 70 * (p - 1)} ry={8 + 14 * (p - 1)} fill="none" stroke={WHITE} strokeWidth={5} opacity={1 - (p - 1) / 0.9} />}
          </g>
        );
      })}
      {/* the arm from the top right, a spoon with a cube on it */}
      <g transform={`translate(${380 * arm} ${-60 * arm})`}>
        <line x1={1220} y1={220} x2={900} y2={640} stroke={WHITE} strokeWidth={70} strokeLinecap="round" />
        <line x1={1236} y1={236} x2={916} y2={656} stroke={G3} strokeWidth={26} strokeLinecap="round" opacity={0.5} />
        <circle cx={900} cy={640} r={46} fill={SKIN_A} />
        <g transform={`translate(900 640) rotate(${-8 + 16 * dip})`}>
          <line x1={0} y1={0} x2={-250} y2={95} stroke={G2} strokeWidth={14} strokeLinecap="round" />
          <ellipse cx={-262} cy={100} rx={46} ry={22} fill={G2} /><ellipse cx={-262} cy={96} rx={36} ry={14} fill={G3} />
          {next >= 0 && <g transform="translate(-262 74)"><rect x={-20} y={-20} width={40} height={40} rx={6} fill={G3} /><rect x={-20} y={-20} width={40} height={30} rx={6} fill={WHITE} /></g>}
        </g>
      </g>
      {/* three glasses a day: two more slide in */}
      {[880, 1010].map((x, i) => (
        <g key={x} transform={`translate(${x + (1 - more) * (320 + i * 120)} 1180)`} opacity={more > 0.01 ? 1 : 0}><Tumbler kind="hot" s={1.5} amb={amb + i * 0.01} /></g>
      ))}
    </g>
  );
};

/* ---------- place 3: inside the belly ---------- */
const STOMACH = "M 372 560 C 372 470 570 462 650 540 C 780 560 830 710 790 870 C 750 1030 560 1100 440 1020 C 330 950 352 830 430 800 C 478 778 472 650 372 560 Z";
export const PlaceC: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const sq = 1 + 0.02 * Math.sin(amb * TAU * 30);
  const level = 1020 - 220 * clamp01((now - WATER.pour) / 1.6);
  const warm = clamp01((now - WATER.pour - 1.2) / 3.2);
  const temp = 4 + 33 * (warm < 1 ? 1 - Math.pow(1 - warm, 2) : 1);
  const snow = Math.max(0, springAt(now, WATER.snow, true));
  const stream = clamp01((now - WATER.pour) / 0.25) * (1 - clamp01((now - WATER.pour - 1.5) / 0.3));
  const glassTilt = -38 * stream;
  return (
    <g>
      <rect x={-600} y={0} width={2600} height={1920} fill={STEAM} />
      <rect x={-600} y={0} width={2600} height={1920} fill={BLUSH} opacity={0.35} />
      {/* the torso: a rounded body in the skin tones, the belly open to show the stomach */}
      <rect x={70} y={290} width={940} height={980} rx={260} fill={SKIN_B} />
      <rect x={70} y={290} width={500} height={980} rx={260} fill={SKIN_A} opacity={0.45} />
      <rect x={180} y={400} width={720} height={780} rx={200} fill={BLUSH} opacity={0.6} />
      <g transform={`translate(540 800) scale(${sq}) translate(-540 -800)`}>
        <clipPath id="stomach"><path d={STOMACH} /></clipPath>
        <path d={STOMACH} fill={BLUSH} /><path d={STOMACH} fill={RED} opacity={0.14} transform="translate(14 10)" />
        <g clipPath="url(#stomach)">
          <rect x={300} y={level} width={600} height={500} fill={STEAM} opacity={0.85} />
          <rect x={300} y={level} width={600} height={500} fill={HOT1} opacity={0.45 * warm} />
          <path d={`M 300 ${level} q 60 -${14 + 6 * Math.sin(amb * TAU * 30)} 120 0 t 120 0 t 120 0 t 120 0 t 120 0`} stroke={WHITE} strokeWidth={8} fill="none" />
          {[0, 1, 2, 3].map((i) => {
            const bx = 520 + (i - 1.5) * 62, by = level + 70 + 22 * Math.sin(amb * TAU * 20 + i * 1.7);
            return <circle key={i} cx={bx} cy={by} r={20 - (i % 2) * 4} fill={YELLOW} opacity={now > WATER.pour + 1.6 ? 1 : 0}><title>fat</title></circle>;
          })}
        </g>
        {[[440, 640, 40], [680, 600, -30], [740, 760, 20]].map(([x, y, r], i) => <path key={i} d={`M ${x} ${y} q 40 -22 80 0`} stroke={RED} strokeWidth={8} fill="none" strokeLinecap="round" opacity={0.25} transform={`rotate(${r} ${x} ${y})`} />)}
      </g>
      {/* the glass of iced water pours from the top */}
      <g transform={`translate(430 360) rotate(${glassTilt} 60 80)`} opacity={clamp01((now - (WATER.pour - 0.5)) / 0.3) * (1 - clamp01((now - WATER.pour - 1.8) / 0.4))}>
        <Tumbler kind="ice" s={1.4} amb={amb} />
      </g>
      <rect x={494} y={420} width={22} height={Math.max(0, level - 420)} rx={11} fill={STEAM} opacity={0.85 * stream} />
      {WATER.ice.map((a, i) => {
        const p = clamp01((now - a) / 0.5), melt = 1 - clamp01((now - WATER.melt - i * 0.4) / 1.8);
        if (now < a || melt <= 0) return null;
        const y = 440 + (level - 12 - 440) * p * p + 6 * Math.sin(amb * TAU * 20 + i), x = 480 + i * 34;
        return <g key={i} transform={`translate(${x} ${y}) rotate(${12 * i - 10}) scale(${melt})`}><rect x={-20} y={-20} width={40} height={40} rx={6} fill={WHITE} /><rect x={-20} y={-20} width={40} height={14} rx={6} fill={STEAM} opacity={0.6} /></g>;
      })}
      {/* warmth rises off the water once it warms */}
      {[0, 1, 2].map((i) => {
        const k = (amb * 30 + i / 3) % 1;
        return <path key={i} d={`M ${470 + i * 70} ${level - 6 - 70 * k} q 14 -16 0 -30 t 0 -30`} stroke={RED} strokeWidth={6} fill="none" strokeLinecap="round" opacity={0.5 * warm * (1 - k)} />;
      })}
      {/* the thermometer climbs to 37 */}
      <g transform="translate(930 520)" opacity={clamp01((now - 71) / 0.4)}>
        <rect x={-22} y={0} width={44} height={420} rx={22} fill={WHITE} /><circle cx={0} cy={440} r={42} fill={WHITE} />
        <rect x={-10} y={420 - 400 * ((temp - 4) / 40)} width={20} height={400 * ((temp - 4) / 40) + 20} rx={10} fill={RED} /><circle cx={0} cy={440} r={30} fill={RED} />
        <text x={0} y={-24} fontSize={52} fill={BLACK} textAnchor="middle" style={bold(800)}>{Math.round(temp)}°</text>
      </g>
      {/* the fat stays soft: a snowflake with the ban slash */}
      <g transform={`translate(250 640) scale(${snow})`}>
        {[0, 60, 120].map((a) => <line key={a} x1={0} y1={-46} x2={0} y2={46} stroke={G1} strokeWidth={9} strokeLinecap="round" transform={`rotate(${a})`} />)}
        <g transform="scale(0.55)"><circle r={100} fill="none" stroke={RED} strokeWidth={16} /><line x1={-70} y1={-70} x2={70} y2={70} stroke={RED} strokeWidth={16} strokeLinecap="round" /></g>
      </g>
    </g>
  );
};
