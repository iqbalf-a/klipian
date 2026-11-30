/* Place 1 of "Kenapa pusing saat berdiri tiba-tiba?": Kak Laras's barbershop, seen flat from the front (B28 2d, B27 set rules in 2D).
   Real shapes checked against photos of Indonesian barbershops (B27.16): a hydraulic barber chair has a round chrome base, a pump column, a padded seat and back, a headrest on a bar,
   chrome arm rests and a footrest; a barber pole is a glass cylinder with a red, white and blue spiral between two caps; a comb jar is a tall glass jar of blue disinfectant with combs in it.
   Two tones per part, no outlines, tokens only. Objects have no faces (B44). Ambient motion runs on the B29 loop time `amb` (0..1 over the video, B29): whole cycles. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, FONT_BOLD, G1, G2, G3, G4, HOT1, METAL, PLASTER, RED, SKIN_B, STEAM, WALL, WHITE } from "../../src/design/index.ts";
import { CHAIR, FY } from "./plan.ts";

const TAU = Math.PI * 2;
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;

/** The barber chair, centred on CHAIR.x, standing on FY. */
export const Chair: React.FC = () => {
  const x = CHAIR.x, s = CHAIR.seat;
  return (
    <g>
      <ellipse cx={x} cy={FY - 8} rx={120} ry={16} fill={METAL} /><ellipse cx={x + 20} cy={FY - 4} rx={90} ry={8} fill={G3} opacity={0.6} />
      <rect x={x - 22} y={s + 60} width={44} height={FY - s - 66} fill={METAL} /><rect x={x + 4} y={s + 60} width={18} height={FY - s - 66} fill={G3} />
      <rect x={x - 40} y={s + 46} width={80} height={22} rx={8} fill={G2} />
      <rect x={x + 52} y={s + 64} width={60} height={10} rx={5} fill={METAL} transform={`rotate(18 ${x + 52} ${s + 69})`} />
      {/* footrest */}
      <rect x={x - 6} y={s + 50} width={12} height={CHAIR.foot - s - 50} fill={METAL} />
      <rect x={x - 100} y={CHAIR.foot} width={200} height={16} rx={6} fill={METAL} /><rect x={x - 100} y={CHAIR.foot + 9} width={200} height={7} rx={3} fill={G3} />
      {/* back and headrest */}
      <rect x={x - 6} y={1000} width={12} height={60} fill={METAL} />
      <rect x={x - 62} y={985} width={124} height={50} rx={20} fill={G1} /><rect x={x - 62} y={985} width={124} height={14} rx={7} fill={G2} opacity={0.6} />
      <rect x={x - 125} y={1060} width={250} height={s - 1050} rx={34} fill={G1} />
      <rect x={x + 10} y={1060} width={115} height={s - 1050} rx={30} fill={BLACK} opacity={0.35} />
      {[1110, 1170, 1230].map((y) => [x - 60, x, x + 60].map((cx) => <circle key={`${y}${cx}`} cx={cx} cy={y} r={6} fill={G2} />))}
      {/* seat */}
      <rect x={x - 140} y={s} width={280} height={56} rx={22} fill={G1} /><rect x={x - 140} y={s} width={280} height={16} rx={8} fill={G2} />
      {/* arm rests */}
      {[-1, 1].map((sg) => (
        <g key={sg}>
          <rect x={x + sg * 150 - 9} y={s - 60} width={18} height={84} fill={METAL} />
          <rect x={x + sg * 150 - 22} y={s - 74} width={44} height={22} rx={10} fill={G1} /><rect x={x + sg * 150 - 22} y={s - 74} width={44} height={8} rx={4} fill={G2} />
        </g>
      ))}
    </g>
  );
};

/** The barber pole: a clipped spiral of red, white and blue that scrolls down; `spin` is the scroll offset in px. */
export const Pole: React.FC<{ spin: number; bright?: number }> = ({ spin, bright = 0 }) => (
  <g>
    <defs><clipPath id="poleGlass"><rect x={96} y={600} width={58} height={360} rx={26} /></clipPath></defs>
    <rect x={86} y={590} width={78} height={380} rx={30} fill={G4} />
    <g clipPath="url(#poleGlass)">
      <rect x={96} y={600} width={58} height={360} fill={WHITE} />
      {Array.from({ length: 14 }, (_, i) => {
        const y = 520 + i * 60 + (spin % 120);
        return <path key={i} d={`M 90 ${y} L 160 ${y + 50} L 160 ${y + 72} L 90 ${y + 22} Z`} fill={i % 2 ? STEAM : RED} />;
      })}
      <rect x={130} y={600} width={24} height={360} fill={BLACK} opacity={0.12} />
      <rect x={104} y={600} width={8} height={360} fill={WHITE} opacity={0.5} />
      <rect x={96} y={600} width={58} height={360} fill={RED} opacity={0.5 * bright} />
    </g>
    <rect x={80} y={570} width={90} height={34} rx={14} fill={METAL} /><rect x={80} y={958} width={90} height={34} rx={14} fill={METAL} />
    <rect x={80} y={570} width={90} height={10} rx={5} fill={WHITE} opacity={0.5} />
  </g>
);

/** The shop behind the people: wall, mirror and shelf, rule board, haircut chart, bench and the checker floor. */
export const Shop: React.FC<{ amb: number; spin: number; poleBright: number }> = ({ amb, spin, poleBright }) => (
  <g>
    <defs>
      <pattern id="stripes" width={60} height={60} patternUnits="userSpaceOnUse"><rect width={60} height={60} fill={WALL} /><rect x={0} width={8} height={60} fill={STEAM} opacity={0.45} /></pattern>
      <pattern id="checker" width={120} height={120} patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width={120} height={120} fill={G4} /><rect width={60} height={60} fill={G1} /><rect x={60} y={60} width={60} height={60} fill={G1} /></pattern>
    </defs>
    <rect x={-700} y={-200} width={2500} height={FY + 200} fill="url(#stripes)" />
    <rect x={-700} y={1120} width={2500} height={FY - 1120} fill={HOT1} />
    {Array.from({ length: 16 }, (_, i) => <rect key={i} x={-660 + i * 160} y={1150} width={130} height={FY - 1180} rx={8} fill={SKIN_B} opacity={0.22} />)}
    <rect x={-700} y={1100} width={2500} height={24} fill={COFFEE_LIGHT} /><rect x={-700} y={1100} width={2500} height={8} fill={WHITE} opacity={0.35} />
    <rect x={-700} y={FY} width={2500} height={700} fill="url(#checker)" />
    <rect x={-700} y={FY} width={2500} height={22} fill={BLACK} opacity={0.18} />
    {/* the mirror over a low counter with doors; on the counter: the comb jar, a spray bottle, a clipper on its charger, a talc tin */}
    <rect x={268} y={748} width={544} height={540} rx={26} fill={COFFEE} /><rect x={268} y={748} width={544} height={14} rx={7} fill={COFFEE_LIGHT} />
    <rect x={290} y={770} width={500} height={500} rx={14} fill={STEAM} />
    <rect x={540} y={770} width={250} height={500} rx={14} fill={G3} opacity={0.25} />
    <path d="M 340 800 L 420 800 L 330 980 L 300 980 Z" fill={WHITE} opacity={0.5} /><path d="M 700 800 L 730 800 L 640 990 L 620 990 Z" fill={WHITE} opacity={0.35} />
    <rect x={220} y={1280} width={620} height={24} rx={6} fill={COFFEE_LIGHT} /><rect x={220} y={1280} width={620} height={8} rx={4} fill={WHITE} opacity={0.3} />
    <rect x={232} y={1304} width={596} height={FY - 1304} fill={COFFEE} />
    {[0, 1, 2, 3].map((i) => <g key={i}><rect x={246 + i * 146} y={1320} width={128} height={FY - 1340} rx={6} fill={COFFEE_LIGHT} opacity={0.5} /><rect x={300 + i * 146} y={1400} width={22} height={8} rx={4} fill={METAL} /></g>)}
    <g transform="translate(290 1280)">
      <rect x={-30} y={-96} width={60} height={96} rx={10} fill={STEAM} opacity={0.75} /><rect x={-30} y={-64} width={60} height={64} rx={8} fill={STEAM} />
      {[-16, -3, 10, 20].map((cx, i) => <rect key={i} x={cx - 4} y={-140 + (i % 2) * 10} width={8} height={84} rx={3} fill={i % 2 ? G1 : COFFEE} />)}
      <rect x={-34} y={-104} width={68} height={14} rx={5} fill={G2} />
    </g>
    <g transform="translate(370 1280)">
      <rect x={-20} y={-80} width={40} height={80} rx={12} fill={G4} /><rect x={-20} y={-80} width={14} height={80} rx={7} fill={WHITE} opacity={0.7} />
      <rect x={-11} y={-104} width={22} height={26} rx={4} fill={G2} /><rect x={8} y={-98} width={24} height={8} rx={3} fill={G2} />
      <rect x={-20} y={-56} width={40} height={20} fill={STEAM} />
    </g>
    <g transform="translate(790 1280)">
      <rect x={-26} y={-70} width={52} height={70} rx={8} fill={HOT1} /><rect x={-26} y={-70} width={52} height={13} rx={6} fill={WHITE} />
      <rect x={6} y={-70} width={20} height={70} rx={6} fill={SKIN_B} opacity={0.4} />
    </g>
    <g transform="translate(710 1280)">
      <rect x={-36} y={-24} width={72} height={24} rx={8} fill={G1} /><rect x={-13} y={-60} width={26} height={40} rx={8} fill={G2} />
      <circle cx={24} cy={-12} r={5} fill={STEAM} opacity={0.5 + 0.5 * Math.sin(amb * TAU * 50)} />
    </g>
    <g transform="translate(0 240)">
    {/* the rule board */}
    <g transform={`rotate(${1.5 * Math.sin(amb * TAU * 10)} 935 470)`}>
      <line x1={935} y1={470} x2={880} y2={520} stroke={G2} strokeWidth={4} /><line x1={935} y1={470} x2={990} y2={520} stroke={G2} strokeWidth={4} /><circle cx={935} cy={470} r={7} fill={G2} />
      <rect x={850} y={515} width={170} height={190} rx={12} fill={COFFEE} />
      <rect x={862} y={527} width={146} height={166} rx={8} fill={PLASTER} />
      <text x={935} y={578} fontSize={30} fill={BLACK} textAnchor="middle" style={bold(800)}>HITUNG</text>
      <text x={935} y={636} fontSize={44} fill={RED} textAnchor="middle" style={bold(800)}>1 2 3</text>
      <text x={935} y={676} fontSize={24} fill={G1} textAnchor="middle" style={bold(700)}>baru berdiri</text>
    </g>
    {/* the haircut chart: three heads seen from the back with three cuts */}
    <rect x={860} y={740} width={160} height={250} rx={10} fill={WHITE} /><rect x={860} y={740} width={160} height={30} rx={8} fill={G1} />
    {[0, 1, 2].map((i) => (
      <g key={i} transform={`translate(940 ${818 + i * 62})`}>
        <ellipse cx={0} cy={6} rx={22} ry={24} fill={SKIN_B} />
        <path d={i === 0 ? "M -24 4 Q -24 -22 0 -22 Q 24 -22 24 4 Q 12 -6 0 -6 Q -12 -6 -24 4 Z" : i === 1 ? "M -24 10 Q -26 -26 0 -24 Q 26 -26 24 10 Z" : "M -18 -2 L -12 -28 L 0 -14 L 10 -30 L 20 -4 Q 0 -12 -18 -2 Z"} fill={i === 1 ? COFFEE : G1} />
        <rect x={30} y={-6} width={40} height={8} rx={4} fill={G3} />
      </g>
    ))}
    </g>
    {/* the waiting bench */}
    <rect x={760} y={1355} width={480} height={34} rx={10} fill={COFFEE_LIGHT} /><rect x={760} y={1355} width={480} height={10} rx={5} fill={WHITE} opacity={0.3} />
    <rect x={760} y={1388} width={480} height={14} fill={COFFEE} />
    {[790, 1200].map((x) => <rect key={x} x={x} y={1400} width={16} height={FY - 1400} fill={G2} />)}
    <rect x={760} y={1250} width={480} height={26} rx={10} fill={COFFEE_LIGHT} /><rect x={790} y={1270} width={12} height={90} fill={COFFEE} /><rect x={1200} y={1270} width={12} height={90} fill={COFFEE} />
    <Pole spin={spin} bright={poleBright} />
  </g>
);
