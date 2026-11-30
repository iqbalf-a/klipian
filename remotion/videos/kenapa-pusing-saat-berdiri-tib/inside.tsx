/* Places 2 and 3 of "Kenapa pusing saat berdiri tiba-tiba?" (B75), each in its own local coordinates (x 0..1080), moved to its world offset by the caller (plan.ts PLACE).
   Place 2, the body map: Galih seen from the front on a dark ground, his vessels as red paths with blood dots; as he stands the dots drain into the legs and the belly, the legs fill
   from the feet up, the brain dims, a gravity arrow pulls down and a measuring jug fills to half and then one litre (Merck: half to one litre pools in the legs and trunk).
   Place 3, the neck and chest: the carotid artery in the neck and the aortic arch over the heart each carry a pressure sensor (baroreceptor) that blinks, a nerve signal runs up to the brain
   and down to the heart, the heart beats faster, a leg vein tightens its rings and pushes the dots up, and a bar fills for the few seconds it takes.
   Real shapes (B27.16): the aorta leaves the heart upward and arches over to the left side of the body (the viewer's right), the carotid runs up the side of the neck; the body is drawn whole.
   Two tones per part, no outlines (strokes only for vessels and signal paths, which are lines by nature), tokens only. Ambient motion on the B29 loop time `amb`. */
import React from "react";
import { BLACK, BLUSH, COFFEE, FONT_BOLD, G1, G2, G3, RED, SKIN_A, SKIN_B, WHITE, YELLOW, YELLOW_D, clamp01, springAt } from "../../src/design/index.ts";
import { EV } from "./plan.ts";

const TAU = Math.PI * 2;
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const ramp = (now: number, a: number, b: number) => clamp01((now - a) / (b - a));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));

/** A white pill with a black label that pops in at `a` and fades at `b`. */
export const Tag: React.FC<{ x: number; y: number; text: string; a: number; b: number; now: number; fs?: number; dark?: boolean }> = ({ x, y, text, a, b, now, fs = 46, dark }) => {
  if (now < a || now > b + 0.3) return null;
  const p = pop(now, a), o = 1 - clamp01((now - b) / 0.3), w = text.length * fs * 0.56 + fs * 1.2;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${p})`}>
      <rect x={-w / 2} y={-fs * 0.85} width={w} height={fs * 1.6} rx={fs * 0.8} fill={dark ? BLACK : WHITE} />
      <text x={0} y={fs * 0.32} fontSize={fs} fill={dark ? YELLOW : BLACK} textAnchor="middle" style={bold(800)}>{text}</text>
    </g>
  );
};

/** A point along a polyline at share s (0..1). */
function along(pts: [number, number][], s: number): [number, number] {
  const seg = pts.slice(1).map((p, i) => Math.hypot(p[0] - pts[i][0], p[1] - pts[i][1]));
  let d = s * seg.reduce((a, b) => a + b, 0);
  for (let i = 0; i < seg.length; i++) {
    if (d <= seg[i]) { const k = seg[i] ? d / seg[i] : 0; return [pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k]; }
    d -= seg[i];
  }
  return pts[pts.length - 1];
}
const poly = (pts: [number, number][]) => pts.map((p, i) => `${i ? "L" : "M"} ${p[0]} ${p[1]}`).join(" ");

const UP: [number, number][] = [[560, 770], [545, 660], [540, 560]];
const LEG_L: [number, number][] = [[560, 790], [540, 900], [520, 1060], [470, 1120], [468, 1470]];
const LEG_R: [number, number][] = [[560, 790], [560, 900], [560, 1060], [612, 1120], [612, 1470]];

/* ---------- place 2: the body map ---------- */
export const PlaceBody: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const rise = ramp(now, EV.rise.a, EV.rise.b), lift = 150 * (1 - rise * rise * (3 - 2 * rise));
  const drain = ramp(now, EV.pool.a - 1.6, EV.pool.b), brain = 1 - 0.6 * ramp(now, EV.brain.a, EV.brain.b);
  const jug = now < EV.jug.a ? 0 : now < (EV.jug.a + EV.jug.b) / 2 ? 0.5 * ramp(now, EV.jug.a, (EV.jug.a + EV.jug.b) / 2) : 0.5 + 0.5 * ramp(now, (EV.jug.a + EV.jug.b) / 2 + 0.3, EV.jug.b);
  const g = pop(now, EV.gravity), bob = 24 * Math.sin(amb * TAU * 40);
  const legFill = 360 * drain, vw = 16 + 16 * drain;
  return (
    <g>
      <rect x={-700} y={-300} width={2500} height={2600} fill={G1} />
      {Array.from({ length: 13 }, (_, i) => Array.from({ length: 20 }, (_, j) => <circle key={`${i}-${j}`} cx={-40 + i * 100} cy={20 + j * 100} r={4} fill={G2} opacity={0.5} />))}
      <g transform={`translate(0 ${lift})`}>
        <defs><clipPath id="legs"><rect x={420} y={1060} width={100} height={460} rx={40} /><rect x={560} y={1060} width={100} height={460} rx={40} /><ellipse cx={540} cy={960} rx={120} ry={90} /></clipPath></defs>
        {/* the body, whole: head, neck, torso, arms, legs, feet */}
        <g fill={SKIN_B} opacity={0.5}>
          <circle cx={540} cy={520} r={112} /><rect x={500} y={610} width={80} height={60} />
          <rect x={395} y={650} width={290} height={430} rx={70} />
          <rect x={340} y={670} width={60} height={390} rx={30} /><rect x={680} y={670} width={60} height={390} rx={30} />
          <circle cx={370} cy={1070} r={34} /><circle cx={710} cy={1070} r={34} />
          <rect x={420} y={1060} width={100} height={460} rx={40} /><rect x={560} y={1060} width={100} height={460} rx={40} />
          <rect x={400} y={1490} width={120} height={36} rx={16} /><rect x={560} y={1490} width={120} height={36} rx={16} />
        </g>
        <rect x={540} y={650} width={145} height={430} rx={60} fill={BLACK} opacity={0.15} />
        {/* the pool of blood in the legs and the belly, rising from the feet */}
        <g clipPath="url(#legs)">
          <rect x={400} y={1520 - legFill} width={280} height={legFill} fill={RED} opacity={0.55} />
          <ellipse cx={540} cy={960} rx={120} ry={90} fill={RED} opacity={0.4 * drain} />
        </g>
        {/* the brain */}
        <ellipse cx={540} cy={500} rx={82} ry={62} fill={BLUSH} opacity={0.35 + 0.65 * brain} />
        {[[-40, -10], [0, -25], [36, 4], [-10, 18]].map(([x, y], i) => <path key={i} d={`M ${540 + x - 22} ${500 + y} q 11 -14 22 0 t 22 0`} stroke={RED} strokeWidth={5} fill="none" opacity={0.4 * brain} />)}
        <circle cx={540} cy={500} r={110} fill={BLUSH} opacity={0.12 * brain * (1 + 0.3 * Math.sin(amb * TAU * 60))} />
        {/* vessels and their blood dots */}
        <path d={poly(UP)} stroke={RED} strokeWidth={16 - 6 * drain} fill="none" strokeLinecap="round" opacity={0.85} />
        <path d={poly(LEG_L)} stroke={RED} strokeWidth={vw} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        <path d={poly(LEG_R)} stroke={RED} strokeWidth={vw} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={0.85} />
        <path d="M 560 790 C 640 760 640 700 590 700 C 560 700 560 740 560 770" fill={RED} />
        {Array.from({ length: 6 }, (_, i) => { const s = (amb * 60 + i / 6) % 1, p = along(UP, 1 - s); return <circle key={`u${i}`} cx={p[0]} cy={p[1]} r={9} fill={WHITE} opacity={0.75 * (1 - 0.8 * drain)} />; })}
        {[LEG_L, LEG_R].map((path, k) => Array.from({ length: 8 }, (_, i) => { const s = (amb * 60 + i / 8) % 1, p = along(path, s); return <circle key={`l${k}${i}`} cx={p[0]} cy={p[1]} r={9 + 4 * drain} fill={WHITE} opacity={0.75} />; }))}
      </g>
      {/* gravity pulls down */}
      <g opacity={g} transform={`translate(900 ${800 + bob}) scale(${g})`}>
        <rect x={-16} y={0} width={32} height={260} rx={16} fill={G3} />
        <path d="M -60 250 L 60 250 L 0 340 Z" fill={G3} />
        <text x={0} y={-30} fontSize={40} fill={WHITE} textAnchor="middle" style={bold(800)}>gravitasi</text>
      </g>
      {/* the measuring jug, filling to half and then one litre */}
      <g opacity={ramp(now, EV.jug.a - 0.6, EV.jug.a - 0.2)} transform="translate(190 1440)">
        <path d="M -80 0 L 80 0 L 92 -300 L -92 -300 Z" fill={WHITE} opacity={0.18} />
        <path d={`M -80 0 L 80 0 L ${80 + 12 * jug} ${-270 * jug} L ${-80 - 12 * jug} ${-270 * jug} Z`} fill={RED} />
        <path d={`M -80 0 L -10 0 L -10 ${-270 * jug} L ${-80 - 12 * jug} ${-270 * jug} Z`} fill={WHITE} opacity={0.12} />
        <path d="M 92 -270 q 50 20 40 110 q -6 60 -48 70" stroke={WHITE} strokeWidth={14} fill="none" opacity={0.25} />
        {[[-135, "½ L"], [-270, "1 L"]].map(([y, s]) => <g key={s as string}><rect x={-90} y={(y as number) - 3} width={50} height={6} fill={WHITE} opacity={0.7} /><text x={-34} y={(y as number) + 12} fontSize={34} fill={WHITE} style={bold(700)}>{s}</text></g>)}
      </g>
    </g>
  );
};

/* ---------- place 3: the neck and the chest ---------- */
const SIG_UP: [number, number][] = [[470, 760], [400, 640], [600, 470], [800, 520]];
const SIG_UP2: [number, number][] = [[640, 972], [760, 800], [820, 560], [800, 520]];
const SIG_DOWN: [number, number][] = [[800, 520], [880, 700], [760, 1100], [580, 1190]];
export const PlaceSens: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const fast = now >= EV.fast, period = fast ? 0.5 : 1.0;
  const beat = Math.pow(Math.max(0, Math.sin(((now % period) / period) * Math.PI)), 6);
  const blink = (a: number) => (now >= a ? 0.55 + 0.45 * Math.sin((now - a) * TAU * 2) : 0);
  const sq = ramp(now, EV.squeeze, EV.squeeze + 0.8), vw = 74 - 26 * sq;
  const upS = ramp(now, EV.up.a, EV.up.b), dnS = ramp(now, EV.down.a, EV.down.b);
  const wait = ramp(now, EV.wait.a, EV.wait.b), pushed = now >= EV.push;
  const sway = 6 * Math.sin(amb * TAU * 30);
  return (
    <g>
      <rect x={-700} y={-300} width={2500} height={2600} fill={COFFEE} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={-600 + i * 260} y={-300} width={120} height={2600} fill={BLACK} opacity={0.08} />)}
      {/* neck and chest, whole within the frame: shoulders bleed past the sides */}
      <g>
        <rect x={400} y={540} width={260} height={420} rx={60} fill={SKIN_A} opacity={0.85} />
        <path d="M -200 1000 Q 120 900 400 900 L 660 900 Q 940 900 1280 1000 L 1280 1800 L -200 1800 Z" fill={SKIN_A} opacity={0.85} />
        <path d="M 540 900 L 660 900 Q 940 900 1280 1000 L 1280 1800 L 540 1800 Z" fill={SKIN_B} opacity={0.35} />
        <rect x={530} y={540} width={130} height={420} rx={50} fill={SKIN_B} opacity={0.3} />
      </g>
      {/* the carotid in the neck and the aortic arch over the heart */}
      <path d="M 470 540 L 470 900 Q 470 980 540 1020" stroke={RED} strokeWidth={34} fill="none" strokeLinecap="round" />
      <path d="M 560 1150 L 560 1010 Q 560 950 640 950 Q 720 950 720 1030 L 720 1300" stroke={RED} strokeWidth={40} fill="none" strokeLinecap="round" />
      <path d="M 470 540 L 470 900" stroke={BLACK} strokeWidth={10} opacity={0.15} transform="translate(10 0)" />
      {/* the heart */}
      <g transform={`translate(560 1200) scale(${1 + 0.12 * beat})`}>
        <path d="M 0 -40 C -40 -110 -150 -60 -110 20 C -80 80 -20 110 0 140 C 20 110 80 80 110 20 C 150 -60 40 -110 0 -40 Z" fill={RED} />
        <path d="M 0 -40 C 40 -110 150 -60 110 20 C 80 80 20 110 0 140 Z" fill={BLACK} opacity={0.18} />
        <ellipse cx={-50} cy={-30} rx={22} ry={14} fill={WHITE} opacity={0.3} />
      </g>
      {/* the two pressure sensors (baroreceptors) */}
      {[[470, 760, EV.sens[0]], [640, 952, EV.sens[1]]].map(([x, y, a]) => (
        <g key={a} opacity={now >= a ? 1 : 0}>
          <circle cx={x} cy={y} r={42 + 8 * pop(now, a)} fill="none" stroke={YELLOW} strokeWidth={10} opacity={blink(a)} />
          <circle cx={x} cy={y} r={14} fill={YELLOW} />
        </g>
      ))}
      {/* the brain, cut by nothing: a small icon top right, where the signals go */}
      <g transform={`translate(800 520) rotate(${sway * 0.3})`}>
        <circle r={86} fill={G1} />
        <ellipse rx={58} ry={44} fill={BLUSH} />
        {[[-24, -8], [8, -18], [20, 10]].map(([x, y], i) => <path key={i} d={`M ${x - 16} ${y} q 8 -10 16 0 t 16 0`} stroke={RED} strokeWidth={4} fill="none" opacity={0.5} />)}
      </g>
      {/* nerve signals: up from the sensors to the brain, then down to the heart */}
      {upS > 0 && upS < 1 && [SIG_UP, SIG_UP2].map((p, k) => <g key={k}><path d={poly(p)} stroke={YELLOW_D} strokeWidth={5} fill="none" strokeDasharray="14 12" opacity={0.6} />{[0, 0.08, 0.16].map((d) => { const q = along(p, clamp01(upS - d)); return <circle key={d} cx={q[0]} cy={q[1]} r={13 - d * 40} fill={YELLOW} />; })}</g>)}
      {dnS > 0 && dnS < 1 && <g><path d={poly(SIG_DOWN)} stroke={YELLOW_D} strokeWidth={5} fill="none" strokeDasharray="14 12" opacity={0.6} />{[0, 0.08, 0.16].map((d) => { const q = along(SIG_DOWN, clamp01(dnS - d)); return <circle key={d} cx={q[0]} cy={q[1]} r={13 - d * 40} fill={YELLOW} />; })}</g>}
      {/* a leg vein: rings that tighten and push the blood up */}
      <g opacity={ramp(now, EV.squeeze - 1.2, EV.squeeze - 0.6)} transform="translate(220 1270)">
        <rect x={-130} y={-150} width={260} height={330} rx={40} fill={BLACK} opacity={0.35} />
        <rect x={-vw / 2} y={-130} width={vw} height={290} rx={vw / 2} fill={RED} opacity={0.85} />
        {[-80, 0, 80].map((y) => <rect key={y} x={-vw / 2 - 12} y={y - 9} width={vw + 24} height={18} rx={9} fill={G3} />)}
        {Array.from({ length: 5 }, (_, i) => { const s = pushed ? (amb * 80 + i / 5) % 1 : i / 5; return <circle key={i} cx={0} cy={140 - 270 * s} r={11} fill={WHITE} opacity={0.75} />; })}
        <path d="M 95 40 L 95 -90 M 70 -60 L 95 -95 L 120 -60" stroke={WHITE} strokeWidth={10} fill="none" strokeLinecap="round" opacity={pushed ? 1 : 0} />
      </g>
      {/* a few seconds */}
      <g opacity={ramp(now, EV.wait.a - 0.2, EV.wait.a + 0.2)}>
        <rect x={560} y={1400} width={360} height={36} rx={18} fill={BLACK} opacity={0.4} />
        <rect x={560} y={1400} width={360 * wait} height={36} rx={18} fill={YELLOW} />
      </g>
    </g>
  );
};
