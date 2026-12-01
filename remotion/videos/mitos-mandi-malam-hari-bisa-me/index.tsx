/* Mandi Malam Bikin Paru-Paru Basah? Cek Faktanya — look 2d (B28), 60 s.
   Three 2D places side-by-side (B75):
   1. Night bathroom (x 0): tiled wall, frosted crescent-moon vent, chrome shower head, towel bar, soap shelf, Mas Raka & Bude Ani.
   2. Skin cross-section (x 2400): tight outer epidermis tiles repelling water droplets above dermis and pore.
   3. Chest cutaway (x 4800): trachea, bronchi, two-tone anatomical lungs, blood vessels, and germs vs clean air.
   Hook (B44): plain sky background, 780 px wide 2D lung pair + water droplets, 126 px HookText in top third; loops back in outro. */
import React from "react";
import {
  BLACK, BLUSH, CaptionLayer, COFFEE, COFFEE_LIGHT, FONT_BOLD, FONT_MONO,
  G1, G2, G3, HOT1, HOT2, LAB, METAL, PLASTER, PLUG_FACE, RED, SAFE,
  SKIN_A, SKIN_B, STEAM, StoryVideo, THEMES, TopText, WHITE, YELLOW,
  blinkClosed, clamp01, loopClock, springAt, type SceneProps, type StoryT,
} from "../../src/design/index.ts";
import { StingMark } from "../../src/components/StingMark.tsx";
import storyJson from "./story.json";
import { CAST, FY, PLACE, TIMINGS, ambTime, camAt, hookAt } from "./plan.ts";

export const story = storyJson as unknown as StoryT;

const W = 1080;
const H = 1920;
const TAU = Math.PI * 2;
const SKY = THEMES.sky;

const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const mono = (w = 500) => ({ fontFamily: `"${FONT_MONO}", sans-serif`, fontWeight: w }) as const;
const win = (t: number, a: number, b: number, f = 0.28) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));

const KICKER: Record<string, string> = {
  konflik: "DI KAMAR MANDI",
  dugaan: "ANGGAPAN UMUM",
  kulit: "LAPISAN KULIT",
  jalur: "JALUR NAPAS",
  suhu: "REAKSI DINGIN",
  fakta: "HASIL CEK",
  tips: "TIPS AMAN",
};

/** 2D Anatomical Lungs (real shape: trachea with rings, right 3-lobe / left 2-lobe with cardiac notch, bronchi).
    Width in local units is ~260 (-130..130); at scale 3.0 -> 780 px (72 % of 1080 px frame). */
const Lungs2D: React.FC<{
  amb: number;
  waterLevel?: number;
  germLevel?: number;
  shiver?: number;
}> = ({ amb, waterLevel = 0, germLevel = 0, shiver = 0 }) => {
  const breathe = 1 + 0.025 * Math.sin(amb * TAU * 12);
  const dx = shiver * Math.sin(amb * TAU * 45) * 4;
  const rightLungPath = "M-24,-34 C-68,-38 -118,8 -126,64 C-132,108 -108,128 -68,124 C-38,121 -22,102 -20,70 Z";
  const leftLungPath = "M24,-34 C68,-38 118,8 126,64 C132,108 106,126 70,122 C44,119 34,98 22,68 C32,48 32,20 24,-34 Z";
  return (
    <g transform={`translate(${dx} 0) scale(${breathe})`}>
      <defs>
        <clipPath id="rightLungClip"><path d={rightLungPath} /></clipPath>
        <clipPath id="leftLungClip"><path d={leftLungPath} /></clipPath>
      </defs>
      {/* Trachea */}
      <rect x={-16} y={-118} width={32} height={82} rx={10} fill={SKIN_A} />
      <rect x={0} y={-118} width={16} height={82} rx={6} fill={SKIN_B} opacity={0.45} />
      {[-106, -90, -74, -58].map((y) => (
        <rect key={y} x={-18} y={y} width={36} height={6} rx={3} fill={WHITE} opacity={0.75} />
      ))}
      {/* Main bronchi */}
      <path d="M-6,-42 Q-38,-24 -56,4" fill="none" stroke={SKIN_A} strokeWidth={18} strokeLinecap="round" />
      <path d="M6,-42 Q38,-24 56,4" fill="none" stroke={SKIN_A} strokeWidth={18} strokeLinecap="round" />

      {/* Right lung (viewer's left) */}
      <g>
        <path d={rightLungPath} fill={BLUSH} />
        <path
          d="M-24,-34 C-46,-36 -60,-10 -58,34 C-56,78 -44,116 -68,124 C-38,121 -22,102 -20,70 Z"
          fill={RED}
          opacity={0.22}
        />
        {/* Bronchial branches */}
        <path d="M-54,4 L-84,36 M-54,4 L-66,56 M-66,56 L-90,82" fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {waterLevel > 0.02 && (
          <g clipPath="url(#rightLungClip)">
            <path
              d={`M-135,${110 - waterLevel * 65} Q-74,${102 - waterLevel * 65 + Math.sin(amb * TAU * 15) * 6} -15,${110 - waterLevel * 65} L-15,135 L-135,135 Z`}
              fill={STEAM}
              opacity={0.78}
            />
          </g>
        )}
      </g>

      {/* Left lung (viewer's right, slightly narrower with cardiac notch) */}
      <g>
        <path d={leftLungPath} fill={BLUSH} />
        <path
          d="M72,-18 C98,2 114,40 116,74 C118,104 96,124 70,122 C96,112 104,76 92,34 Z"
          fill={RED}
          opacity={0.22}
        />
        <path d="M54,4 L84,36 M54,4 L66,56 M66,56 L92,80" fill="none" stroke={WHITE} strokeWidth={5} strokeLinecap="round" opacity={0.55} />
        {waterLevel > 0.02 && (
          <g clipPath="url(#leftLungClip)">
            <path
              d={`M15,${110 - waterLevel * 65} Q74,${102 - waterLevel * 65 - Math.sin(amb * TAU * 15) * 6} 135,${110 - waterLevel * 65} L135,135 L15,135 Z`}
              fill={STEAM}
              opacity={0.78}
            />
          </g>
        )}
      </g>

      {/* Germs / inflammation dots when germLevel > 0 */}
      {germLevel > 0.05 && (
        <g opacity={germLevel}>
          {[
            [-72, 42, 11], [-94, 74, 9], [-56, 86, 12],
            [74, 48, 11], [92, 82, 10], [58, 78, 8],
          ].map(([gx, gy, gr], i) => (
            <g key={i} transform={`translate(${gx} ${gy + Math.sin(amb * TAU * 12 + i) * 4})`}>
              <circle r={gr} fill={YELLOW} />
              <circle r={gr * 0.45} fill={RED} />
            </g>
          ))}
        </g>
      )}
    </g>
  );
};

/** Mas Raka: young man in dark t-shirt + white towel over shoulders, tousled hair. */
const MasRaka: React.FC<{
  x: number;
  u: number;
  amb: number;
  now: number;
  shiver?: number;
  armRaise?: number;
}> = ({ x, u, amb, now, shiver = 0, armRaise = 0 }) => {
  const blink = blinkClosed(now, 3.2);
  const bob = Math.sin(amb * TAU * 15) * 3;
  const sx = shiver * Math.sin(amb * TAU * 50) * 5;
  return (
    <g transform={`translate(${x + sx} ${FY + bob})`}>
      {/* Legs */}
      <rect x={-0.36 * u} y={-1.5 * u} width={0.28 * u} height={1.5 * u} rx={0.12 * u} fill={G2} />
      <rect x={0.08 * u} y={-1.5 * u} width={0.28 * u} height={1.5 * u} rx={0.12 * u} fill={G1} />
      {/* Sandals */}
      <rect x={-0.42 * u} y={-0.14 * u} width={0.38 * u} height={0.14 * u} rx={0.06 * u} fill={COFFEE} />
      <rect x={0.06 * u} y={-0.14 * u} width={0.38 * u} height={0.14 * u} rx={0.06 * u} fill={COFFEE} />
      {/* Torso (t-shirt) */}
      <rect x={-0.58 * u} y={-2.85 * u} width={1.16 * u} height={1.45 * u} rx={0.32 * u} fill={PLUG_FACE} />
      <rect x={0.05 * u} y={-2.85 * u} width={0.53 * u} height={1.45 * u} rx={0.26 * u} fill={G1} opacity={0.55} />
      {/* White towel draped on shoulders */}
      <path d={`M${-0.46 * u},${-2.88 * u} Q0,${-2.42 * u} ${0.46 * u},${-2.88 * u} L${0.5 * u},${-2.3 * u} L${0.28 * u},${-2.3 * u} L${0.22 * u},${-2.55 * u} L${-0.22 * u},${-2.55 * u} L${-0.28 * u},${-2.3 * u} L${-0.5 * u},${-2.3 * u} Z`} fill={WHITE} />
      {/* Arms */}
      <g transform={`translate(${-0.56 * u} ${-2.65 * u}) rotate(${14 + armRaise * 25})`}>
        <rect x={-0.14 * u} y={0} width={0.28 * u} height={1.05 * u} rx={0.14 * u} fill={SKIN_A} />
        <circle cx={0} cy={1.06 * u} r={0.15 * u} fill={SKIN_A} />
      </g>
      <g transform={`translate(${0.56 * u} ${-2.65 * u}) rotate(${-18 - armRaise * 35})`}>
        <rect x={-0.14 * u} y={0} width={0.28 * u} height={1.05 * u} rx={0.14 * u} fill={SKIN_B} />
        <circle cx={0} cy={1.06 * u} r={0.15 * u} fill={SKIN_B} />
      </g>
      {/* Head */}
      <g transform={`translate(0 ${-3.45 * u})`}>
        <circle r={0.62 * u} fill={SKIN_A} />
        <path d={`M0,${-0.62 * u} A${0.62 * u},${0.62 * u} 0 0,1 0,${0.62 * u} Z`} fill={SKIN_B} opacity={0.3} />
        {/* Hair */}
        <path d={`M${-0.64 * u},${-0.1 * u} C${-0.7 * u},${-0.75 * u} ${0.65 * u},${-0.82 * u} ${0.64 * u},${-0.12 * u} Q${0.2 * u},${-0.42 * u} ${-0.64 * u},${-0.1 * u} Z`} fill={BLACK} />
        {/* Eyes & blush */}
        {blink ? (
          <g>
            <line x1={-0.26 * u} y1={-0.02 * u} x2={-0.10 * u} y2={-0.02 * u} stroke={BLACK} strokeWidth={5} strokeLinecap="round" />
            <line x1={0.10 * u} y1={-0.02 * u} x2={0.26 * u} y2={-0.02 * u} stroke={BLACK} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx={-0.18 * u} cy={-0.02 * u} r={0.09 * u} fill={BLACK} />
            <circle cx={-0.15 * u} cy={-0.05 * u} r={0.03 * u} fill={WHITE} />
            <circle cx={0.18 * u} cy={-0.02 * u} r={0.09 * u} fill={BLACK} />
            <circle cx={0.21 * u} cy={-0.05 * u} r={0.03 * u} fill={WHITE} />
          </g>
        )}
        <circle cx={-0.34 * u} cy={0.16 * u} r={0.1 * u} fill={BLUSH} opacity={0.45} />
        <circle cx={0.34 * u} cy={0.16 * u} r={0.1 * u} fill={BLUSH} opacity={0.45} />
        <path d={`M${-0.12 * u},${0.25 * u} Q0,${0.35 * u} ${0.12 * u},${0.25 * u}`} fill="none" stroke={BLACK} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Bude Ani: auntie with neat low hair bun, warm plaster/coffee tunic, expressive warning hand. */
const BudeAni: React.FC<{ x: number; u: number; amb: number; now: number; warn: number }> = ({ x, u, amb, now, warn }) => {
  const blink = blinkClosed(now, 4.1);
  const bob = Math.sin(amb * TAU * 12 + 1.2) * 2.5;
  return (
    <g transform={`translate(${x} ${FY + bob})`}>
      {/* Long skirt */}
      <path d={`M${-0.5 * u},${-1.5 * u} L${0.5 * u},${-1.5 * u} L${0.58 * u},0 L${-0.58 * u},0 Z`} fill={COFFEE} />
      {/* Tunic */}
      <rect x={-0.54 * u} y={-2.8 * u} width={1.08 * u} height={1.4 * u} rx={0.28 * u} fill={PLASTER} />
      <rect x={0.04 * u} y={-2.8 * u} width={0.5 * u} height={1.4 * u} rx={0.24 * u} fill={COFFEE_LIGHT} opacity={0.35} />
      {/* Shawl */}
      <rect x={-0.48 * u} y={-2.82 * u} width={0.26 * u} height={1.25 * u} rx={0.1 * u} fill={HOT2} />
      {/* Warning left arm pointing toward Mas Raka */}
      <g transform={`translate(${-0.54 * u} ${-2.6 * u}) rotate(${25 + warn * 55})`}>
        <rect x={-0.13 * u} y={0} width={0.26 * u} height={1.0 * u} rx={0.13 * u} fill={SKIN_A} />
        <circle cx={0} cy={1.02 * u} r={0.14 * u} fill={SKIN_A} />
      </g>
      <g transform={`translate(${0.54 * u} ${-2.6 * u}) rotate(-14)`}>
        <rect x={-0.13 * u} y={0} width={0.26 * u} height={1.0 * u} rx={0.13 * u} fill={SKIN_B} />
        <circle cx={0} cy={1.02 * u} r={0.14 * u} fill={SKIN_B} />
      </g>
      {/* Head with low bun */}
      <g transform={`translate(0 ${-3.4 * u})`}>
        <circle cx={0.56 * u} cy={0.1 * u} r={0.26 * u} fill={G1} />
        <circle r={0.6 * u} fill={SKIN_A} />
        <path d={`M${-0.62 * u},${-0.06 * u} C${-0.64 * u},${-0.84 * u} ${0.64 * u},${-0.84 * u} ${0.62 * u},${-0.06 * u} Q0,${-0.38 * u} ${-0.62 * u},${-0.06 * u} Z`} fill={G1} />
        {blink ? (
          <g>
            <line x1={-0.25 * u} y1={-0.02 * u} x2={-0.09 * u} y2={-0.02 * u} stroke={BLACK} strokeWidth={5} strokeLinecap="round" />
            <line x1={0.09 * u} y1={-0.02 * u} x2={0.25 * u} y2={-0.02 * u} stroke={BLACK} strokeWidth={5} strokeLinecap="round" />
          </g>
        ) : (
          <g>
            <circle cx={-0.17 * u} cy={-0.02 * u} r={0.085 * u} fill={BLACK} />
            <circle cx={-0.14 * u} cy={-0.05 * u} r={0.028 * u} fill={WHITE} />
            <circle cx={0.17 * u} cy={-0.02 * u} r={0.085 * u} fill={BLACK} />
            <circle cx={0.20 * u} cy={-0.05 * u} r={0.028 * u} fill={WHITE} />
          </g>
        )}
        <circle cx={-0.32 * u} cy={0.15 * u} r={0.09 * u} fill={BLUSH} opacity={0.45} />
        <circle cx={0.32 * u} cy={0.15 * u} r={0.09 * u} fill={BLUSH} opacity={0.45} />
        <path d={`M${-0.14 * u},${0.26 * u} Q0,${warn > 0.4 ? 0.16 * u : 0.34 * u} ${0.14 * u},${0.26 * u}`} fill="none" stroke={BLACK} strokeWidth={4} strokeLinecap="round" />
      </g>
    </g>
  );
};

/** Place 1: Night Bathroom (tiled wall, crescent moon vent, chrome shower head, falling drops, towel rail). */
const PlaceBathroom: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const warn = win(now, TIMINGS.aniWarn, 16.5, 0.35);
  const myth = win(now, TIMINGS.mythArrows, 16.8, 0.35);
  const warm = win(now, TIMINGS.warmSteam, 56.5, 0.4);
  const shiver = win(now, TIMINGS.shiverStart, 41.0, 0.3);
  return (
    <g>
      {/* Wall & floor bleeding past frame */}
      <rect x={-300} y={0} width={1680} height={FY} fill={SKY.wall} />
      {/* Subtle bathroom tile grid */}
      {[420, 560, 700, 840, 980, 1120, 1260, 1400].map((y) => (
        <line key={y} x1={-300} y1={y} x2={1380} y2={y} stroke={SKY.ring} strokeWidth={3} />
      ))}
      {[120, 280, 440, 600, 760, 920].map((x) => (
        <line key={x} x1={x} y1={360} x2={x} y2={FY} stroke={SKY.ring} strokeWidth={3} />
      ))}
      <rect x={-300} y={FY} width={1680} height={H - FY + 200} fill={SKY.floor} />
      <rect x={-300} y={FY} width={1680} height={24} fill={SKY.floorEdge} />

      {/* Night vent window with crescent moon */}
      <rect x={700} y={420} width={220} height={170} rx={18} fill={G1} />
      <rect x={716} y={436} width={188} height={138} rx={12} fill={PLUG_FACE} />
      <circle cx={785} cy={495} r={28} fill={YELLOW} />
      <circle cx={798} cy={488} r={24} fill={PLUG_FACE} />

      {/* Chrome shower pipe & head */}
      <rect x={140} y={460} width={22} height={320} rx={8} fill={METAL} />
      <path d="M150,470 L320,470 L350,515" fill="none" stroke={METAL} strokeWidth={20} strokeLinecap="round" />
      <polygon points="315,515 395,515 415,548 295,548" fill={G3} />
      {/* Falling water droplets (loop-clocked) */}
      {[0, 1, 2, 3, 4, 5].map((i) => {
        const py = ((amb * 12 + i * 0.16) % 1) * 580;
        const px = 310 + (i % 4) * 26;
        return <ellipse key={i} cx={px} cy={565 + py} rx={7} ry={13} fill={warm > 0.5 ? HOT1 : STEAM} opacity={0.85} />;
      })}
      {/* Warm steam puffs during tips beat */}
      {warm > 0.05 && (
        <g opacity={warm}>
          {[0, 1, 2].map((i) => {
            const sy = 640 - ((amb * 8 + i * 0.33) % 1) * 180;
            return <circle key={i} cx={330 + i * 40} cy={sy} r={26 + i * 6} fill={WHITE} opacity={0.65} />;
          })}
        </g>
      )}

      {/* Soap shelf */}
      <rect x={510} y={960} width={150} height={18} rx={8} fill={COFFEE_LIGHT} />
      <rect x={535} y={910} width={38} height={50} rx={8} fill={YELLOW} />
      <rect x={588} y={926} width={48} height={34} rx={8} fill={WHITE} />

      {/* Cast */}
      <MasRaka x={CAST.raka.x} u={CAST.raka.u} amb={amb} now={now} shiver={shiver} armRaise={myth} />
      <BudeAni x={CAST.ani.x} u={CAST.ani.u} amb={amb} now={now} warn={warn} />

      {/* Speech bubble for Bude Ani */}
      {warn > 0.05 && (
        <g opacity={warn} transform={`translate(${CAST.ani.x - 120} 960)`}>
          <rect x={-160} y={-54} width={310} height={82} rx={22} fill={WHITE} />
          <text x={-5} y={-2} fontSize={34} fill={BLACK} textAnchor="middle" style={bold(800)}>Jangan mandi malam!</text>
        </g>
      )}

      {/* Myth arrows pointing into Mas Raka's chest during `dugaan` */}
      {myth > 0.05 && (
        <g opacity={myth}>
          <circle cx={CAST.raka.x} cy={1230} r={96} fill={LAB.slate} opacity={0.9} />
          <g transform={`translate(${CAST.raka.x} 1230) scale(0.55)`}>
            <Lungs2D amb={amb} waterLevel={0.45} />
          </g>
          <path d={`M${CAST.raka.x - 160},1180 Q${CAST.raka.x - 95},1190 ${CAST.raka.x - 55},1215`} fill="none" stroke={RED} strokeWidth={10} strokeLinecap="round" strokeDasharray="12 10" />
        </g>
      )}
    </g>
  );
};

/** Place 2: Skin Cross-Section (x 2400): tight epidermis barrier repelling water drops. */
const PlaceSkin: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const dropPhase = (amb * 15) % 1;
  const labelPop = pop(now, TIMINGS.skinBounceLabel);
  return (
    <g transform={`translate(${PLACE.skin} 0)`}>
      {/* Clean sky background above skin */}
      <rect x={-200} y={0} width={1480} height={H} fill={SKY.wall} />
      {/* Dermis & subcutaneous fat layers */}
      <rect x={-200} y={980} width={1480} height={360} fill={BLUSH} opacity={0.45} />
      <rect x={-200} y={1340} width={1480} height={600} fill={PLASTER} />
      {/* Tight Epidermis barrier (bricks of flat skin cells) */}
      <rect x={-200} y={840} width={1480} height={140} fill={SKIN_A} />
      <rect x={-200} y={840} width={1480} height={32} fill={SKIN_B} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <rect key={i} x={40 + i * 120} y={885} width={96} height={38} rx={10} fill={SKIN_B} opacity={0.55} />
      ))}
      {/* Sweat pore */}
      <path d="M520,840 L520,1240 L560,1240 L560,840 Z" fill={LAB.slate} opacity={0.22} />

      {/* Water droplets falling and BOUNCING off the tight epidermis */}
      {[220, 400, 680, 860].map((dx, i) => {
        const p = (dropPhase + i * 0.25) % 1;
        const y = p < 0.5 ? 480 + p * 2 * 330 : 810 - (p - 0.5) * 2 * 140;
        const bounceX = p >= 0.5 ? (i % 2 === 0 ? -1 : 1) * (p - 0.5) * 160 : 0;
        return (
          <g key={i} transform={`translate(${dx + bounceX} ${y})`}>
            <ellipse rx={18} ry={24} fill={STEAM} />
            <circle cx={-5} cy={-6} r={5} fill={WHITE} opacity={0.8} />
          </g>
        );
      })}

      {/* Barrier shield pill */}
      <g transform={`translate(540 760) scale(${labelPop})`}>
        <rect x={-240} y={-44} width={480} height={88} rx={44} fill={BLACK} />
        <text y={14} fontSize={42} fill={YELLOW} textAnchor="middle" style={bold(800)}>LAPISAN KULIT RAPAT</text>
      </g>
    </g>
  );
};

/** Place 3: Chest Cutaway (x 4800): trachea, lungs, cold vessel constriction, and MITOS verdict. */
const PlaceChest: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const cold = win(now, TIMINGS.coldVessel, 41.0, 0.35);
  const verdict = win(now, TIMINGS.verdictStamp, 49.0, 0.25);
  const germs = win(now, TIMINGS.germsIn, 49.0, 0.4);
  const srcPop = pop(now, TIMINGS.sourceCard);
  const stampPop = pop(now, TIMINGS.verdictStamp);
  const vesselWidth = 18 - cold * 8;
  return (
    <g transform={`translate(${PLACE.chest} 0)`}>
      <rect x={-200} y={0} width={1480} height={H} fill={SKY.wall} />
      {/* Dark lab cutaway panel below the TopText zone (y >= 430) so TopText stays high-contrast (B37) */}
      <rect x={40} y={430} width={1000} height={1090} rx={36} fill={LAB.slate} />
      {/* Subtle lab grid inside panel */}
      {[520, 700, 880, 1060, 1240, 1420].map((y) => (
        <line key={y} x1={60} y1={y} x2={1020} y2={y} stroke={LAB.grid} strokeWidth={2} />
      ))}
      {/* Torso silhouette */}
      <path d="M180,520 Q540,460 900,520 L950,1520 L130,1520 Z" fill={PLUG_FACE} opacity={0.55} />

      {/* Main Lung cutaway */}
      <g transform="translate(540 940) scale(2.45)">
        <Lungs2D amb={amb} waterLevel={germs * 0.55} germLevel={germs} shiver={cold * 0.7} />
      </g>

      {/* Air particles flowing down trachea */}
      {[0, 1, 2].map((i) => {
        const ay = 520 + ((amb * 14 + i * 0.33) % 1) * 260;
        return <circle key={i} cx={540} cy={ay} r={10} fill={WHITE} opacity={0.85} />;
      })}

      {/* Blood vessel gauge on right side during `suhu` */}
      {cold > 0.05 && (
        <g opacity={cold} transform="translate(760 1240)">
          <rect x={-150} y={-65} width={300} height={130} rx={24} fill={G1} />
          <line x1={-110} y1={0} x2={110} y2={0} stroke={RED} strokeWidth={vesselWidth} strokeLinecap="round" />
          <text y={46} fontSize={26} fill={WHITE} textAnchor="middle" style={mono(500)}>PEMBULUH MENYEMPIT</text>
        </g>
      )}

      {/* MITOS Verdict Stamp */}
      {verdict > 0.05 && (
        <g opacity={verdict} transform={`translate(540 540) rotate(-6) scale(${stampPop})`}>
          <rect x={-190} y={-62} width={380} height={124} rx={24} fill={BLACK} />
          <rect x={-180} y={-52} width={360} height={104} rx={18} fill={RED} />
          <text y={22} fontSize={72} fill={WHITE} textAnchor="middle" style={bold(900)}>MITOS!</text>
        </g>
      )}

      {/* Source card */}
      {now >= TIMINGS.sourceCard && now < 49.0 && (
        <g transform={`translate(540 1400) scale(${srcPop})`}>
          <rect x={-360} y={-56} width={720} height={112} rx={22} fill={WHITE} />
          <text x={-320} y={-8} fontSize={30} fill={BLACK} style={bold(700)}>Pneumonia = infeksi bakteri / virus</text>
          <text x={-320} y={32} fontSize={24} fill={G2} style={mono(500)}>alodokter.com · nhs.uk · who.int</text>
        </g>
      )}
    </g>
  );
};

/** Hook text at frame 0 (B44, B41): 2-4 words in top third, fades back in over last 0.5 s of outro. */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 59.5) / 0.45) : 1 - clamp01((now - 2.6) / 0.35);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [
    ["Mandi Malam", false],
    ["Paru Basah?", true],
  ];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={240 + i * 164} width={ln.length * 70 + 70} height={144} rx={26} fill={BLACK} />
          <text x={SAFE.left + 35} y={240 + i * 164 + 108} fontSize={124} fill={key ? YELLOW : WHITE} style={bold(800)}>
            {ln}
          </text>
        </g>
      ))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story: s } = props;
  const now = props.clock;
  const total = s.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now);
  const amb = loopClock(tw, total, 60) / 60;
  const cam = camAt(now);
  const hook = hookAt(now);
  const sting = beat.kind === "sting";
  const outro = beat.kind === "outro";
  const hookBeat = beat.kind === "hook";
  const tx = `translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill={SKY.wall} />
      <g transform={tx}>
        <PlaceBathroom now={now} amb={amb} />
        {now > 16.0 && now < 26.2 && <PlaceSkin now={now} amb={amb} />}
        {now > 24.5 && now < 50.0 && <PlaceChest now={now} amb={amb} />}

        {/* Plain hook backdrop + 780 px wide lung hero (72 % of 1080 px, B44) */}
        <rect x={-3000} y={-3000} width={7000} height={7000} fill={SKY.wall} opacity={hook} />
        {hook > 0.01 && (
          <g transform={`translate(540 1070) scale(${3.0 * (0.65 + 0.35 * hook)})`} opacity={hook}>
            <Lungs2D amb={amb} waterLevel={0.45} />
          </g>
        )}
      </g>

      {(hookBeat || outro) && <HookText now={now} />}
      {sting && <StingMark slug="mitos-mandi-malam-hari-bisa-me" t={t} clock={now} />}
      {!hookBeat && !sting && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !sting && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => (
  <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />
);
