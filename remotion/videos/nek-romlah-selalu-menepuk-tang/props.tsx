/* The things of "Nek Romlah menepuk tangan", drawn new for this video (B42, B89): Nek Romlah's rattan rocking chair, Bima's kite with its string, the clay
   hand-washing jar on its stand (padasan) with its stream, the wet cloth, a hanging bamboo tray (tampah) and a bamboo slit drum (kentongan) on the veranda,
   a tabby cat asleep on the tiles, the power pole by the field, and the big hands of the close-ups (B56: a whole hand seen from the back: the palm, four
   fingers of three bones with creases and nails, a thumb of two bones, knuckles, the wrist and the sleeve). Flat, two tones per part, tokens only; no object
   has a face (B44). Each component's parts are named in its comment. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, SKIN_A, SKIN_B, STEAM, WHITE } from "../../src/design/index.ts";
import { KawungFill, TAU } from "./bits.tsx";
import { SEAT_H } from "./plan.ts";

/** The rocking chair seen side-on facing +x, the origin on the floor under the seat. Parts: two curved rockers, front and back legs, the seat frame with a
 *  woven rattan seat, the tall back leaning back with its weave and a top rail, the armrest with its post. */
export const KursiGoyang: React.FC<{ far?: boolean }> = ({ far }) => {
  const wood = far ? COFFEE : COFFEE_LIGHT, dark = COFFEE;
  const sy = -SEAT_H;
  return (
    <g>
      <path d="M -170 -34 Q -150 6 0 4 Q 150 6 180 -30" fill="none" stroke={dark} strokeWidth={14} strokeLinecap="round" />
      {[-80, 72].map((x) => <line key={x} x1={x} y1={sy + 6} x2={x + (x < 0 ? -8 : 6)} y2={-2} stroke={wood} strokeWidth={13} strokeLinecap="round" />)}
      {/* the back: two rails leaning back, the woven panel between them */}
      <path d={`M -92 ${sy} L -150 ${sy - 290} L -110 ${sy - 296} L -60 ${sy - 4} Z`} fill={ISO.sand[1]} />
      {Array.from({ length: 9 }, (_, i) => <line key={i} x1={-92 + i * 0.4 - (i * 58) / 9 * 0.98} y1={sy - i * 32} x2={-60 - (i * 50) / 9} y2={sy - i * 32 - 4} stroke={ISO.sand[2]} strokeWidth={4} opacity={0.7} />)}
      <line x1={-94} y1={sy} x2={-152} y2={sy - 292} stroke={wood} strokeWidth={12} strokeLinecap="round" />
      <line x1={-150} y1={sy - 296} x2={-104} y2={sy - 300} stroke={dark} strokeWidth={14} strokeLinecap="round" />
      {/* the seat */}
      <rect x={-96} y={sy - 8} width={190} height={22} rx={8} fill={ISO.sand[1]} />
      {Array.from({ length: 8 }, (_, i) => <line key={i} x1={-88 + i * 24} y1={sy - 6} x2={-80 + i * 24} y2={sy + 12} stroke={ISO.sand[2]} strokeWidth={4} />)}
      <rect x={-98} y={sy + 10} width={194} height={10} rx={5} fill={wood} />
      {/* the armrest */}
      <line x1={-110} y1={sy - 96} x2={70} y2={sy - 90} stroke={wood} strokeWidth={13} strokeLinecap="round" />
      <line x1={64} y1={sy - 88} x2={66} y2={sy} stroke={wood} strokeWidth={10} strokeLinecap="round" />
    </g>
  );
};

/** The kite (layangan) seen from below-front, centred at (0, 0), spinning a little: a diamond of paper in two colours on a bamboo cross, a tail of bows. */
export const Layangan: React.FC<{ s?: number; rot?: number; now: number }> = ({ s = 1, rot = 0, now }) => (
  <g transform={`scale(${s}) rotate(${rot})`}>
    <path d="M 0 -90 L 64 -10 L 0 90 L -64 -10 Z" fill={WHITE} />
    <path d="M 0 -90 L 64 -10 L 0 -10 Z M 0 90 L -64 -10 L 0 -10 Z" fill={ISO.water[1]} />
    <line x1={0} y1={-90} x2={0} y2={90} stroke={COFFEE} strokeWidth={5} />
    <path d="M -64 -10 Q 0 -24 64 -10" fill="none" stroke={COFFEE} strokeWidth={5} />
    <path d={`M 0 90 ${Array.from({ length: 6 }, (_, i) => `Q ${18 * Math.sin(now * 5 + i)} ${100 + i * 26} ${10 * Math.sin(now * 5 + i + 1)} ${112 + i * 26}`).join(" ")}`} fill="none" stroke={G2} strokeWidth={3} />
    {[0, 1, 2].map((i) => <path key={i} transform={`translate(${10 * Math.sin(now * 5 + i * 2)} ${130 + i * 46})`} d="M -14 -8 L 0 0 L -14 8 Z M 14 -8 L 0 0 L 14 8 Z" fill={i % 2 ? ISO.water[1] : WHITE} />)}
  </g>
);

/** The clay jar for washing hands (padasan) on its wooden stand, the origin on the ground under the stand. Parts: four legs and a ring board, the jar's
 *  round belly, neck and rim, a wooden lid with a knob, a short bamboo spout low on the front with its stopper, and the stream when `flow` > 0. */
export const Padasan: React.FC<{ flow: number; now: number }> = ({ flow, now }) => (
  <g>
    {[-70, 70].map((x) => <line key={x} x1={x} y1={0} x2={x * 0.8} y2={-300} stroke={COFFEE} strokeWidth={16} strokeLinecap="round" />)}
    {[-40, 40].map((x) => <line key={x} x1={x} y1={0} x2={x * 0.8} y2={-300} stroke={COFFEE} strokeWidth={12} strokeLinecap="round" opacity={0.6} />)}
    <rect x={-90} y={-318} width={180} height={22} rx={8} fill={COFFEE_LIGHT} />
    <ellipse cx={0} cy={-430} rx={112} ry={124} fill={ISO.sand[2]} />
    <ellipse cx={-26} cy={-446} rx={78} ry={98} fill={ISO.sand[1]} />
    <ellipse cx={-44} cy={-480} rx={22} ry={40} fill={ISO.sand[0]} opacity={0.6} />
    <rect x={-52} y={-566} width={104} height={34} rx={10} fill={ISO.sand[2]} />
    <ellipse cx={0} cy={-566} rx={64} ry={14} fill={COFFEE} />
    <ellipse cx={0} cy={-574} rx={66} ry={12} fill={COFFEE_LIGHT} />
    <circle cx={0} cy={-586} r={10} fill={COFFEE} />
    {/* the spout: a bamboo tube out of the jar's lower front, its node ring and the stopper pulled out while it flows */}
    <rect x={-150} y={-372} width={64} height={22} rx={10} fill={ISO.leaf[2]} />
    <rect x={-122} y={-374} width={6} height={26} fill={ISO.leaf[1]} />
    <rect x={-176 - 22 * flow} y={-370} width={24} height={18} rx={6} fill={COFFEE} />
    {flow > 0 && (
      <g opacity={flow}>
        <path d={`M -150 -360 Q -170 -320 ${-168 + 3 * Math.sin(now * 20)} -250 L ${-160 + 3 * Math.sin(now * 20)} -120`} fill="none" stroke={ISO.water[0]} strokeWidth={14} strokeLinecap="round" opacity={0.85} />
        <path d={`M -152 -358 Q -166 -320 ${-164 + 3 * Math.sin(now * 20)} -250`} fill="none" stroke={WHITE} strokeWidth={4} strokeLinecap="round" opacity={0.7} />
      </g>
    )}
    {/* the drain stones round the stand's foot */}
    {Array.from({ length: 7 }, (_, i) => <ellipse key={i} cx={-200 + i * 50} cy={6} rx={26} ry={12} fill={i % 2 ? ISO.stone[0] : ISO.stone[1]} />)}
  </g>
);

/** Splashes where a stream lands (on hands or stones): small drops jumping out on the loop clock. */
export const Percik: React.FC<{ x: number; y: number; now: number; o: number }> = ({ x, y, now, o }) => (
  <g opacity={o}>
    {Array.from({ length: 6 }, (_, i) => {
      const q = (now * 2.2 + i / 6) % 1, a = (i / 6) * Math.PI + Math.PI;
      return <ellipse key={i} cx={x + Math.cos(a) * 60 * q} cy={y + Math.sin(a) * 50 * q + 80 * q * q} rx={7} ry={10} fill={ISO.water[0]} opacity={1 - q} />;
    })}
  </g>
);

/** The wet cloth folded in a strip (kain basah), centred at (0, 0) and `w` long: the cotton weave, a darker wet band, drips when `drip`. */
export const KainBasah: React.FC<{ w: number; drip: number; now: number; cold: number }> = ({ w, drip, now, cold }) => (
  <g>
    <rect x={-w / 2} y={-34} width={w} height={68} rx={22} fill={WHITE} />
    {Array.from({ length: Math.floor(w / 26) }, (_, i) => <rect key={i} x={-w / 2 + 12 + i * 26} y={-30} width={8} height={60} fill={STEAM} opacity={0.6} />)}
    <rect x={-w / 2} y={8} width={w} height={26} rx={12} fill={ISO.water[0]} opacity={0.35} />
    {drip > 0 && [0, 1, 2].map((i) => { const q = (now * 1.6 + i / 3) % 1; return <ellipse key={i} cx={-w / 3 + i * w / 3} cy={40 + 90 * q} rx={7} ry={11} fill={ISO.water[0]} opacity={drip * (1 - q)} />; })}
    {cold > 0 && [0, 1, 2, 3].map((i) => { const q = (now * 0.8 + i / 4) % 1; return <path key={`c${i}`} d={`M ${-w / 3 + i * w / 4.5} ${-40 - 70 * q} q 12 -16 0 -32 q -12 -16 0 -32`} fill="none" stroke={STEAM} strokeWidth={7} strokeLinecap="round" opacity={cold * Math.sin(q * Math.PI)} />; })}
  </g>
);

/** A round bamboo tray (tampah) hanging on the wall, swaying a little: the woven disc with its rim and a nail. */
export const Tampah: React.FC<{ sway: number }> = ({ sway }) => (
  <g transform={`rotate(${sway})`}>
    <line x1={0} y1={-130} x2={0} y2={-104} stroke={G2} strokeWidth={4} />
    <circle cx={0} cy={-136} r={7} fill={G1} />
    <circle r={104} fill={ISO.sand[1]} />
    {Array.from({ length: 7 }, (_, i) => <circle key={i} r={18 + i * 12} fill="none" stroke={ISO.sand[2]} strokeWidth={4} opacity={0.6} />)}
    <circle r={104} fill="none" stroke={COFFEE_LIGHT} strokeWidth={10} />
  </g>
);

/** A bamboo slit drum (kentongan) hanging by a cord, swinging a little: the tube, its slit, two node rings, the cord and the beater hanging beside it. */
export const Kentongan: React.FC<{ sway: number }> = ({ sway }) => (
  <g transform={`rotate(${sway})`}>
    <line x1={0} y1={-40} x2={0} y2={0} stroke={G2} strokeWidth={4} />
    <rect x={-30} y={0} width={60} height={190} rx={28} fill={ISO.sand[1]} />
    <rect x={-6} y={0} width={36} height={190} rx={18} fill={ISO.sand[2]} opacity={0.5} />
    <rect x={-6} y={40} width={12} height={110} rx={6} fill={G1} />
    {[24, 166].map((y) => <rect key={y} x={-31} y={y} width={62} height={8} rx={4} fill={COFFEE_LIGHT} />)}
    <line x1={44} y1={-30} x2={52} y2={120} stroke={COFFEE} strokeWidth={9} strokeLinecap="round" />
  </g>
);

/** A tabby cat asleep, curled on the tiles, its origin on the floor: the curled body, the head tucked with two ears, the tail round the front; `awake` 0..1
 *  lifts the head, opens its eyes and raises the tail; the tail tip flicks. */
export const Kucing: React.FC<{ now: number; awake: number }> = ({ now, awake }) => (
  <g>
    <ellipse cx={0} cy={2} rx={110} ry={14} fill={BLACK} opacity={0.12} />
    <ellipse cx={0} cy={-46} rx={100} ry={50} fill={G4} />
    {[-50, -14, 22].map((x) => <path key={x} d={`M ${x} -94 q 10 30 -4 60`} fill="none" stroke={COFFEE_LIGHT} strokeWidth={14} strokeLinecap="round" opacity={0.9} />)}
    <path d={`M 90 -30 Q 140 ${-20 - 40 * awake} ${120 + 10 * Math.sin(now * 3)} ${-60 - 50 * awake}`} fill="none" stroke={G4} strokeWidth={20} strokeLinecap="round" />
    <path d={`M ${116 + 10 * Math.sin(now * 3)} ${-50 - 50 * awake} L ${120 + 10 * Math.sin(now * 3)} ${-60 - 50 * awake}`} stroke={COFFEE_LIGHT} strokeWidth={20} strokeLinecap="round" />
    <g transform={`translate(-92 ${-44 - 26 * awake})`}>
      <circle r={40} fill={G4} />
      <path d="M -34 -18 L -30 -58 L -6 -32 Z M 34 -18 L 30 -58 L 6 -32 Z" fill={G4} />
      <path d="M -28 -26 L -27 -46 L -12 -32 Z" fill={ISO.brain[1]} />
      <path d="M -20 -40 q 20 -10 40 0" fill="none" stroke={COFFEE_LIGHT} strokeWidth={8} strokeLinecap="round" />
      {awake > 0.5 ? <>{[-14, 14].map((x) => <ellipse key={x} cx={x} cy={2} rx={5} ry={8} fill={G1} />)}</>
        : <>{[-14, 14].map((x) => <path key={x} d={`M ${x - 8} 2 q 8 6 16 0`} fill="none" stroke={G1} strokeWidth={4} strokeLinecap="round" />)}</>}
      <path d="M -4 14 L 4 14 L 0 19 Z" fill={ISO.brain[2]} />
    </g>
  </g>
);

/** A wooden power pole with a cross arm and two insulators, the origin at its foot; the wires leave it as smooth sags (B27.12). */
export const TiangListrik: React.FC = () => (
  <g>
    <rect x={-14} y={-900} width={28} height={900} rx={8} fill={COFFEE} />
    <rect x={-4} y={-900} width={10} height={900} fill={COFFEE_LIGHT} opacity={0.5} />
    <rect x={-110} y={-860} width={220} height={18} rx={6} fill={COFFEE} />
    {[-90, 90].map((x) => <rect key={x} x={x - 9} y={-890} width={18} height={30} rx={6} fill={G4} />)}
  </g>
);

/** A big hand seen from the back for the close-ups (B56), the wrist at (0, 0), the fingers pointing +x. `curl` 0 open .. 1 a loose fist (the fingers shorten
 *  as they fold toward the palm, their nails turn away), `thumb` -1 or 1 the side of the thumb, `old` adds wrinkles at the knuckles, `sleeve` draws the cuff
 *  over the wrist (a pattern for Nek Romlah's batik kebaya). Parts: the forearm and the cuff, the wrist, the back of the hand with its tendons, four fingers
 *  of three bones (the middle longest, the little finger shortest) with two creases each and a nail, the knuckle bumps, a two-bone thumb with its nail. */
export const TanganBesar: React.FC<{ s?: number; curl?: number; thumb?: 1 | -1; old?: boolean; arm?: number; sleeve?: { base: string; mark?: string; id: string } }> = ({ s = 1, curl = 0, thumb = -1, old, arm = 360, sleeve }) => {
  const fingers = [{ y: 52, L: 108, w: 34 }, { y: 18, L: 120, w: 36 }, { y: -16, L: 112, w: 34 }, { y: -48, L: 88, w: 30 }];   // index first
  const f = (y: number) => -thumb * y;                                                       // the index finger sits next to the thumb
  const k = 1 - 0.55 * curl;
  return (
    <g transform={`scale(${s})`}>
      {/* the forearm from behind the frame edge, then the cuff */}
      <path d={`M ${-arm} -62 L -30 -54 L -30 54 L ${-arm} 66 Z`} fill={SKIN_B} />
      <path d={`M ${-arm} -56 L -30 -50 L -30 20 L ${-arm} 24 Z`} fill={SKIN_A} />
      {sleeve && (sleeve.mark ? <KawungFill id={sleeve.id} d={`M ${-arm - 10} -84 L -84 -76 Q -70 0 -84 76 L ${-arm - 10} 88 Z`} base={sleeve.base} mark={sleeve.mark} x0={-arm - 30} y0={-100} w={arm} h={200} size={46} />
        : <path d={`M ${-arm - 10} -84 L -84 -76 Q -70 0 -84 76 L ${-arm - 10} 88 Z`} fill={sleeve.base} />)}
      {sleeve && <path d="M -84 -76 Q -70 0 -84 76" fill="none" stroke={sleeve.mark ?? G3} strokeWidth={10} />}
      {/* the back of the hand */}
      <path d={`M -36 -60 Q 40 -78 118 -66 Q 132 0 118 70 Q 40 80 -36 60 Z`} fill={SKIN_A} />
      <path d={`M -36 ${thumb * -60} Q 40 ${thumb * -78} 118 ${thumb * -66} L 118 ${thumb * -30} Q 40 ${thumb * -40} -36 ${thumb * -24} Z`} fill={SKIN_B} opacity={0.35} />
      {fingers.map((g, i) => <line key={`t${i}`} x1={0} y1={f(g.y) * 0.4} x2={100} y2={f(g.y) * 0.9} stroke={SKIN_B} strokeWidth={5} strokeLinecap="round" opacity={0.45} />)}
      {/* the fingers: three bones each, the creases at the two joints, a nail on the tip */}
      {fingers.map((g, i) => {
        const L = g.L * k, y = f(g.y);
        return (
          <g key={i} transform={`translate(112 ${y}) rotate(${-thumb * (i - 1.5) * 3})`}>
            <rect x={-10} y={-g.w / 2} width={L + 10} height={g.w} rx={g.w / 2} fill={SKIN_A} />
            <rect x={-10} y={thumb > 0 ? -g.w / 2 : g.w * 0.1} width={L + 10} height={g.w * 0.4} rx={g.w * 0.2} fill={SKIN_B} opacity={0.4} />
            {[0.46, 0.76].map((u, j) => <g key={j}>{[0, 1].map((c) => <rect key={c} x={L * u + c * 6} y={-g.w * 0.3} width={3} height={g.w * 0.6} rx={1.5} fill={SKIN_B} />)}</g>)}
            {old && <path d={`M ${L * 0.46 - 8} ${-g.w * 0.35} q 8 6 0 ${g.w * 0.7}`} fill="none" stroke={SKIN_B} strokeWidth={3} />}
            <rect x={L - g.w * 0.62} y={-g.w * 0.3} width={g.w * 0.56} height={g.w * 0.6} rx={g.w * 0.22} fill={WHITE} opacity={0.55 * (1 - curl)} />
            <circle cx={0} cy={0} r={g.w * 0.52} fill={SKIN_B} opacity={0.55} />
          </g>
        );
      })}
      {/* the thumb: two bones out of the side of the palm, its crease and nail */}
      <g transform={`translate(20 ${thumb * 58}) rotate(${thumb * 38})`}>
        <rect x={-10} y={-21} width={96} height={42} rx={21} fill={SKIN_A} />
        <rect x={-10} y={thumb > 0 ? 2 : -21} width={96} height={19} rx={9} fill={SKIN_B} opacity={0.4} />
        <rect x={44} y={-13} width={3} height={26} rx={1.5} fill={SKIN_B} />
        <rect x={62} y={-13} width={20} height={26} rx={8} fill={WHITE} opacity={0.55} />
      </g>
      {old && [0, 1, 2].map((i) => <path key={i} d={`M ${20 + i * 26} ${-30} q 6 30 0 60`} fill="none" stroke={SKIN_B} strokeWidth={3} opacity={0.6} />)}
    </g>
  );
};

/** Dirt on a fingertip and the germs it carries (kuman): small round cells in clusters, each a body and a nucleus (no faces, B44). */
export const Kuman: React.FC<{ x: number; y: number; r: number; seed: number; o: number; now: number }> = ({ x, y, r, seed, o, now }) => (
  <g opacity={o} transform={`translate(${x} ${y}) rotate(${(seed * 47 + now * 30) % 360})`}>
    <ellipse rx={r} ry={r * 0.72} fill={ISO.leaf[1]} />
    <ellipse cx={-r * 0.2} cy={-r * 0.1} rx={r * 0.35} ry={r * 0.25} fill={ISO.leaf[2]} />
    {Array.from({ length: 6 }, (_, i) => { const q = (i / 6) * TAU; return <line key={i} x1={Math.cos(q) * r} y1={Math.sin(q) * r * 0.72} x2={Math.cos(q) * r * 1.35} y2={Math.sin(q) * r} stroke={ISO.leaf[2]} strokeWidth={3} strokeLinecap="round" />; })}
  </g>
);

/** The fingertip that rubs the eye, seen in the lens (a giant): the finger from the top right down to its round pad at (x, y), the nail on its back, two
 *  creases at the last joint, the ridges of the fingerprint on the pad; `dirt` 0..1 grey specks of dirt on the pad. */
export const Jari: React.FC<{ x: number; y: number; dirt: number }> = ({ x, y, dirt }) => (
  <g transform={`translate(${x} ${y}) rotate(38)`}>
    <rect x={-120} y={-900} width={240} height={900} rx={120} fill={SKIN_A} />
    <rect x={30} y={-900} width={90} height={900} rx={45} fill={SKIN_B} opacity={0.45} />
    <rect x={-80} y={-300} width={160} height={190} rx={60} fill={WHITE} opacity={0.5} transform="translate(-30 0)" />
    {[-380, -360].map((yy) => <rect key={yy} x={-100} y={yy} width={200} height={8} rx={4} fill={SKIN_B} />)}
    {[0, 1, 2, 3, 4].map((i) => <path key={i} d={`M ${-70 + i * 6} ${-40 - i * 22} Q 0 ${-70 - i * 22} ${70 - i * 6} ${-40 - i * 22}`} fill="none" stroke={SKIN_B} strokeWidth={5} opacity={0.7} />)}
    {dirt > 0 && Array.from({ length: 9 }, (_, i) => <circle key={i} cx={-70 + ((i * 37) % 140)} cy={-20 - ((i * 23) % 70)} r={7 + (i % 3) * 4} fill={G2} opacity={dirt * 0.85} />)}
  </g>
);

/** A dragonfly (capung) seen from above at (0, 0) heading +x: the long body in segments, the head with two big eyes, four clear wings flickering. */
export const Capung: React.FC<{ now: number }> = ({ now }) => {
  const f = 0.6 + 0.4 * Math.abs(Math.sin(now * 40));
  return (
    <g>
      {[-1, 1].map((sd) => <g key={sd}>{[-8, 10].map((x) => <ellipse key={x} cx={x} cy={sd * 34 * f} rx={10} ry={34 * f} fill={WHITE} opacity={0.6} />)}</g>)}
      <rect x={-70} y={-5} width={80} height={10} rx={5} fill={ISO.water[2]} />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={-62 + i * 16} y={-5} width={3} height={10} fill={ISO.water[0]} />)}
      <ellipse cx={18} cy={0} rx={16} ry={9} fill={ISO.water[1]} />
      {[-1, 1].map((sd) => <circle key={sd} cx={34} cy={sd * 7} r={8} fill={ISO.leaf[2]} />)}
    </g>
  );
};

/** A banana plant (pisang) at its foot (0, 0): the trunk of wrapped leaf sheaths, five long leaves with a midrib and torn edges, swaying on the loop clock. */
export const Pisang: React.FC<{ amb: number; s?: number }> = ({ amb, s = 1 }) => (
  <g transform={`scale(${s})`}>
    <rect x={-34} y={-520} width={68} height={520} rx={26} fill={ISO.leaf[2]} />
    <rect x={-34} y={-520} width={26} height={520} rx={13} fill={ISO.leaf[1]} opacity={0.7} />
    {[-150, -20, 110, -80, 60].map((a, i) => {
      const sw = 6 * Math.sin(amb * TAU * (9 + i) + i);
      return (
        <g key={i} transform={`translate(0 ${-500 - i * 10}) rotate(${a * 0.6 + sw})`}>
          <path d="M 0 0 Q 160 -120 340 -60 Q 180 30 0 0 Z" fill={i % 2 ? ISO.leaf[0] : ISO.leaf[1]} />
          <path d="M 0 0 Q 170 -70 340 -60" fill="none" stroke={ISO.leaf[2]} strokeWidth={6} />
          {[0, 1, 2].map((k) => <line key={k} x1={110 + k * 70} y1={-60 - k * 6} x2={130 + k * 70} y2={-20 - k * 8} stroke={ISO.leaf[2]} strokeWidth={4} opacity={0.6} />)}
        </g>
      );
    })}
  </g>
);

/** A clump of bamboo (rumpun bambu) at its foot (0, 0): five culms with node rings, leaning and swaying, thin leaves in sprays. */
export const RumpunBambu: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    {[-60, -30, 0, 30, 60].map((x, i) => {
      const lean = x * 0.12 + 2 * Math.sin(amb * TAU * (7 + i) + i);
      return (
        <g key={i} transform={`translate(${x} 0) rotate(${lean})`}>
          <rect x={-9} y={-900 + i * 40} width={18} height={900 - i * 40} fill={i % 2 ? ISO.leaf[1] : ISO.grass[1]} />
          {Array.from({ length: 8 }, (_, k) => <rect key={k} x={-11} y={-120 - k * 100} width={22} height={6} rx={3} fill={ISO.leaf[2]} />)}
          {[0, 1, 2].map((k) => <g key={`l${k}`} transform={`translate(0 ${-880 + i * 40 + k * 140}) rotate(${(k % 2 ? 1 : -1) * 50 + 8 * Math.sin(amb * TAU * 11 + k)})`}>
            {[0, 1, 2].map((j) => <ellipse key={j} cx={40 + j * 10} cy={j * 14 - 14} rx={42} ry={8} fill={ISO.leaf[0]} transform={`rotate(${(j - 1) * 18})`} />)}
          </g>)}
        </g>
      );
    })}
  </g>
);

/** A football goal made of bamboo (gawang) at (0, 0) the foot of its left post: two posts, the crossbar, the joints tied with rope. */
export const Gawang: React.FC<{ w: number; h: number }> = ({ w, h }) => (
  <g>
    {[0, w].map((x) => <rect key={x} x={x - 9} y={-h} width={18} height={h} rx={8} fill={ISO.sand[1]} />)}
    <rect x={-9} y={-h - 9} width={w + 18} height={18} rx={8} fill={ISO.sand[1]} />
    {[0, w].map((x) => <rect key={`t${x}`} x={x - 12} y={-h - 6} width={24} height={12} rx={4} fill={COFFEE} />)}
    {[0.25, 0.5, 0.75].map((u) => <rect key={u} x={-9} y={-h * u} width={18} height={5} fill={ISO.sand[2]} />)}
  </g>
);
