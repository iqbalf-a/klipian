/* The three places of "Masuk ruangan lupa tujuan" (B75): the house (a living room and a kitchen with the doorway in the wall between them), the test lab and the inside of the head.
   Each is drawn in its own local coordinates and moved to its world offset by index.tsx (plan.ts PLACE). Ambient motion runs on the loop clock (B29): whole cycles per video.
   Two tones per part, no outlines, tokens only; objects have no faces (B44). */
import React from "react";
import { BLACK, BLUSH, COFFEE, COFFEE_LIGHT, FLOOR, G1, G2, G3, G4, HOT1, HOT2, PLASTER, RED, SKIN_A, SKIN_B, STEAM, WHITE, YELLOW, YELLOW_D, clamp01, springAt } from "../../src/design/index.ts";
import { DOOR_X, FY, HEAD, LAB, SLOT, ease } from "./plan.ts";
import { Box, Cloud, Door, LOOKS, Mark, Mate, Scissors, TAU, bold, type Expr } from "./people.tsx";

const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));

/* ---------- place 1: the house ---------- */
export const House: React.FC<{ now: number; amb: number; hook: number }> = ({ now, amb, hook }) => {
  const sway = Math.sin(amb * TAU * 8), sway2 = Math.sin(amb * TAU * 6 + 1.2);
  const curtain = 20 * sway;
  return (
    <g>
      {/* the two rooms and the floor, bleeding past the frame */}
      <rect x={-600} y={0} width={1520 + 600} height={FY} fill={PLASTER} />
      <rect x={-600} y={0} width={2120 + 600} height={110} fill={SKIN_B} opacity={0.3} />
      <rect x={1240} y={0} width={1200} height={FY} fill={G4} />
      <rect x={1240} y={0} width={1200} height={110} fill={STEAM} opacity={0.5} />
      <rect x={-600} y={FY} width={3200} height={500} fill={FLOOR} />
      {[-380, 0, 380, 760, 1140, 1520, 1900].map((x) => <rect key={x} x={x} y={FY + 96} width={300} height={8} fill={G3} opacity={0.5} />)}
      <rect x={-600} y={FY - 26} width={3200} height={26} fill={COFFEE_LIGHT} />
      {/* living room: a window with two curtains that sway, a framed picture, a sofa, a lamp, a plant, a rug */}
      <g transform="translate(0 0)">
        <rect x={300} y={330} width={380} height={520} rx={10} fill={COFFEE} /><rect x={318} y={348} width={344} height={484} fill={STEAM} /><rect x={318} y={348} width={150} height={484} fill={WHITE} opacity={0.22} />
        <rect x={486} y={348} width={14} height={484} fill={COFFEE} /><rect x={318} y={582} width={344} height={14} fill={COFFEE} />
        <path d={`M 290 330 L 420 330 Q ${430 + curtain} 600 ${400 + curtain * 1.2} 880 L 290 880 Z`} fill={BLUSH} /><path d={`M 290 330 L 330 330 Q ${340 + curtain} 600 ${312 + curtain * 1.2} 880 L 290 880 Z`} fill={RED} opacity={0.35} />
        <path d={`M 690 330 L 560 330 Q ${550 + curtain} 600 ${580 + curtain * 1.2} 880 L 690 880 Z`} fill={BLUSH} /><path d={`M 690 330 L 650 330 Q ${640 + curtain} 600 ${668 + curtain * 1.2} 880 L 690 880 Z`} fill={RED} opacity={0.35} />
        <rect x={20} y={470} width={190} height={250} rx={10} fill={COFFEE} /><rect x={36} y={486} width={158} height={218} fill={WHITE} />
        <path d="M 36 704 L 90 600 L 130 660 L 160 620 L 194 704 Z" fill={STEAM} /><circle cx={140} cy={540} r={26} fill={YELLOW} />
      </g>
      <ellipse cx={400} cy={FY + 60} rx={460} ry={34} fill={HOT2} opacity={0.35} />
      <g>
        <rect x={80} y={1250} width={460} height={190} rx={34} fill={HOT2} /><rect x={80} y={1240} width={460} height={92} rx={34} fill={HOT1} />
        <rect x={60} y={1300} width={70} height={190} rx={30} fill={HOT2} /><rect x={490} y={1300} width={70} height={190} rx={30} fill={HOT2} />
        <rect x={150} y={1310} width={150} height={110} rx={26} fill={WHITE} opacity={0.35} /><rect x={310} y={1310} width={150} height={110} rx={26} fill={BLACK} opacity={0.08} />
        <rect x={110} y={1470} width={30} height={30} fill={COFFEE} /><rect x={480} y={1470} width={30} height={30} fill={COFFEE} />
      </g>
      <g>
        <line x1={690} y1={FY} x2={690} y2={720} stroke={G2} strokeWidth={12} /><ellipse cx={690} cy={FY - 4} rx={60} ry={12} fill={G1} />
        <path d="M 630 720 L 660 600 L 720 600 L 750 720 Z" fill={YELLOW_D} /><path d="M 660 600 L 690 600 L 690 720 L 630 720 Z" fill={YELLOW} opacity={0.5} />
        <ellipse cx={690} cy={780} rx={110 + 6 * sway2} ry={90} fill={YELLOW} opacity={0.12} />
      </g>
      <g transform={`translate(840 ${FY})`}>
        <path d="M -44 0 L 44 0 L 36 -80 L -36 -80 Z" fill={COFFEE} /><rect x={-40} y={-84} width={80} height={14} rx={5} fill={COFFEE_LIGHT} />
        {[[-1, -150, -30], [0, -200, 4], [1, -150, 30]].map(([k, h, r], i) => <g key={i} transform={`rotate(${r + 3 * sway2} 0 -80)`}><path d={`M 0 -80 Q ${k * 50} ${h * 0.7} ${k * 8} ${h}`} stroke={G2} strokeWidth={8} fill="none" /><ellipse cx={k * 8} cy={h} rx={42} ry={20} fill={i === 1 ? YELLOW_D : G3} transform={`rotate(${k * 40} ${k * 8} ${h})`} /></g>)}
      </g>
      {/* the dividing wall with the doorway; the doorway itself comes from the hero layer while the hook is on */}
      <rect x={DOOR_X - 160} y={0} width={320} height={FY} fill={WHITE} />
      <rect x={DOOR_X - 160} y={0} width={34} height={FY} fill={G4} /><rect x={DOOR_X + 126} y={0} width={34} height={FY} fill={BLACK} opacity={0.07} />
      <rect x={DOOR_X - 160} y={0} width={320} height={120} fill={G4} opacity={0.8} />
      <g transform={`translate(${SLOT.x} ${SLOT.y}) scale(${SLOT.s})`} opacity={1 - hook}><Door /></g>
      {/* kitchen: a tiled back, upper cabinet, a hanging rack that swings, a pendant lamp, a counter with drawers and a stove with a steaming pot */}
      <rect x={1240} y={880} width={1200} height={350} fill={STEAM} opacity={0.55} />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((i) => <rect key={i} x={1240 + i * 110} y={880} width={6} height={350} fill={WHITE} opacity={0.6} />)}
      <rect x={1500} y={250} width={600} height={300} rx={12} fill={COFFEE} /><rect x={1500} y={250} width={600} height={20} rx={10} fill={COFFEE_LIGHT} opacity={0.7} />
      {[1500, 1700, 1900].map((x) => <g key={x}><rect x={x + 8} y={260} width={184} height={280} rx={8} fill={COFFEE_LIGHT} opacity={0.55} /><rect x={x + 168} y={380} width={10} height={60} rx={5} fill={G3} /></g>)}
      <g transform="translate(1580 640)">
        <rect x={-30} y={0} width={380} height={12} rx={6} fill={G1} />
        {[40, 140, 240].map((x, i) => <g key={x} transform={`rotate(${5 * Math.sin(amb * TAU * 8 + i * 1.7)} ${x} 6)`}><line x1={x} y1={6} x2={x} y2={110} stroke={G2} strokeWidth={8} strokeLinecap="round" /><ellipse cx={x} cy={128} rx={26} ry={22} fill={i === 1 ? G3 : HOT2} /></g>)}
      </g>
      <g transform={`rotate(${5 * Math.sin(amb * TAU * 7)} 1400 0)`}><line x1={1400} y1={0} x2={1400} y2={500} stroke={G1} strokeWidth={6} /><path d="M 1350 580 L 1376 500 L 1424 500 L 1450 580 Z" fill={HOT2} /><ellipse cx={1400} cy={584} rx={42} ry={8} fill={WHITE} /><ellipse cx={1400} cy={650} rx={90} ry={50} fill={YELLOW} opacity={0.14} /></g>
      <rect x={1420} y={1230} width={700} height={30} rx={6} fill={COFFEE_LIGHT} /><rect x={1420} y={1230} width={700} height={10} rx={5} fill={WHITE} opacity={0.25} />
      <rect x={1430} y={1260} width={680} height={FY - 1260} fill={COFFEE} />
      {[1430, 1665, 1900].map((x) => <g key={x}><rect x={x + 8} y={1280} width={216} height={80} rx={8} fill={COFFEE_LIGHT} opacity={0.6} /><rect x={x + 90} y={1312} width={52} height={14} rx={7} fill={G3} /><rect x={x + 8} y={1380} width={216} height={100} rx={8} fill={BLACK} opacity={0.1} /></g>)}
      <g transform="translate(1860 1230)">
        <rect x={-110} y={-26} width={220} height={26} rx={6} fill={G1} />
        <path d="M -60 -26 L 60 -26 L 54 -120 L -54 -120 Z" fill={G2} /><rect x={-64} y={-136} width={128} height={20} rx={8} fill={G1} /><rect x={-66} y={-126} width={22} height={34} rx={8} fill={G1} />
        {[0, 1, 2, 3].map((i) => { const k = ((amb * 24 + i * 0.25) % 1), o = Math.sin(Math.PI * k); return <ellipse key={i} cx={-20 + i * 14 + 10 * Math.sin(k * 6 + i)} cy={-150 - k * 150} rx={20 + k * 20} ry={14 + k * 12} fill={WHITE} opacity={0.55 * o} />; })}
      </g>
      {/* the note on the kitchen wall for the doubt beat: a pinned paper, a "?" that swings */}
      <g transform={`translate(1330 ${1010 + 190 * (1 - ease(clamp01((now - 44.2) / 0.5)))}) rotate(${3 * sway})`} opacity={clamp01((now - 44.0) / 0.3) * (1 - clamp01((now - 49.4) / 0.4))}>
        <rect x={-80} y={-100} width={160} height={200} rx={8} fill={WHITE} /><rect x={-80} y={-100} width={160} height={30} rx={8} fill={YELLOW} />
        <circle cx={0} cy={-100} r={10} fill={RED} />
        <text x={0} y={-30} fontSize={52} fill={BLACK} textAnchor="middle" style={bold(800)}>2021</text>
        <text x={0} y={52} fontSize={80} fill={G2} textAnchor="middle" style={bold(800)}>?</text>
      </g>
    </g>
  );
};

/* ---------- place 2: the test lab ---------- */
const LANE = { a: 820, b: 1220 }, LU = 74;
const Who: React.FC<{ who: string; x: number; y: number; u: number; expr: Expr; la: number; ra: number; phase: number; walk: number; blink: number; hold?: React.ReactNode }> = ({ who, x, y, u, expr, la, ra, phase, walk, blink, hold }) => (
  <g transform={`translate(${x} ${y})`}><Mate look={LOOKS[who]} u={u} expr={expr} la={la} ra={ra} phase={phase} walk={walk} open={blink} hold={hold} /></g>
);
const Dim: React.FC<{ y: number; a: number; b: number; k: number }> = ({ y, a, b, k }) => (
  <g opacity={k}>
    <line x1={a} y1={y} x2={a + (b - a) * k} y2={y} stroke={YELLOW_D} strokeWidth={8} strokeLinecap="round" />
    <line x1={a} y1={y - 16} x2={a} y2={y + 16} stroke={YELLOW_D} strokeWidth={8} strokeLinecap="round" /><line x1={b} y1={y - 16} x2={b} y2={y + 16} stroke={YELLOW_D} strokeWidth={8} strokeLinecap="round" opacity={k > 0.95 ? 1 : 0} />
  </g>
);
export const Lab: React.FC<{ now: number; amb: number; blink: number }> = ({ now, amb, blink }) => {
  const lanes = 1 - clamp01((now - LAB.imagine + 0.3) / 0.5), im = clamp01((now - LAB.imagine - 0.2) / 0.5);
  const walkK = clamp01((now - LAB.walkA) / (LAB.walkB - LAB.walkA)), x = 150 + 710 * ease(walkK) , moving = now > LAB.walkA && now < LAB.walkB ? 1 : 0;
  const phase = (x / 110) * Math.PI;
  const q = [pop(now, LAB.q), pop(now, LAB.q + 0.25)], ruler = ease(clamp01((now - LAB.ruler) / 0.8)), glow = win(now, LAB.glowDoor, LAB.imagine, 0.3);
  const pulse = 1 + 0.04 * Math.sin(amb * TAU * 14);
  const lane = (y: number, label: string) => (
    <g key={y}>
      <rect x={-300} y={y} width={1700} height={44} fill={FLOOR} /><rect x={-300} y={y} width={1700} height={10} fill={G3} opacity={0.6} />
      {[0, 1, 2, 3, 4, 5, 6].map((k) => <rect key={k} x={150 + k * 118} y={y + 14} width={6} height={24} fill={G2} opacity={0.5} />)}
      <rect x={60} y={y - 400} width={310} height={56} rx={28} fill={WHITE} /><text x={215} y={y - 360} fontSize={34} fill={BLACK} textAnchor="middle" style={bold(800)}>{label}</text>
      <rect x={900} y={y - 44} width={130} height={44} rx={8} fill={COFFEE} /><rect x={900} y={y - 44} width={130} height={12} rx={6} fill={COFFEE_LIGHT} />
    </g>
  );
  const hold = (u: number) => <g transform={`translate(${0.85 * u} ${-1.55 * u})`}><Box s={u / 64} /></g>;
  return (
    <g>
      <rect x={-500} y={0} width={2100} height={1920} fill={G4} />
      <rect x={-500} y={0} width={2100} height={620} fill={STEAM} opacity={0.4} />
      <g opacity={lanes}>
        {lane(LANE.a, "SATU RUANGAN")}{lane(LANE.b, "LEWAT PINTU")}
        <rect x={450} y={LANE.b - 420} width={220} height={420} fill={WHITE} /><rect x={450} y={LANE.b - 420} width={22} height={420} fill={G4} />
        <g transform={`translate(560 ${LANE.b - 154}) scale(2.2)`}><Door /></g>
        <g opacity={glow}><rect x={442} y={LANE.b - 322} width={236} height={322} rx={12} fill="none" stroke={YELLOW} strokeWidth={12 * pulse} /></g>
        <Who who="beni" x={x} y={LANE.a} u={LU} expr={now < LAB.q ? "calm" : "puzzled"} la={moving ? 60 : 105} ra={moving ? 120 : 75} phase={phase} walk={moving} blink={blink} hold={hold(LU)} />
        <Who who="nita" x={x} y={LANE.b} u={LU} expr={now < LAB.q ? "calm" : "puzzled"} la={moving ? 60 : 105} ra={moving ? 120 : 75} phase={phase} walk={moving} blink={blink} hold={hold(LU)} />
        {[LANE.a, LANE.b].map((y, i) => <g key={y} transform={`translate(${x + 20} ${y - 5.1 * LU}) scale(${q[i] * (now >= LAB.tickA + i * 1.0 ? 0 : 1)})`}><circle r={44} fill={WHITE} /><text y={26} fontSize={70} fill={G2} textAnchor="middle" style={bold(800)}>?</text></g>)}
        <g transform={`translate(${x + 20} ${LANE.a - 5.1 * LU}) scale(${pop(now, LAB.tickA)})`}><Mark ok /></g>
        <g transform={`translate(${x + 20} ${LANE.b - 5.1 * LU}) scale(${pop(now, LAB.crossB)})`}><Mark ok={false} /></g>
        <Dim y={LANE.a + 78} a={150} b={860} k={ruler} /><Dim y={LANE.b + 78} a={150} b={860} k={ruler} />
        <g transform={`translate(215 1010) scale(${pop(now, LAB.ruler + 0.3)})`}><rect x={-150} y={-30} width={300} height={60} rx={30} fill={YELLOW} /><text y={13} fontSize={36} fill={BLACK} textAnchor="middle" style={bold(800)}>jarak sama</text></g>
      </g>
      {/* the imagined walk: someone sits still and only thinks of the doorway */}
      <g opacity={im}>
        <rect x={0} y={LANE.b} width={1100} height={44} fill={FLOOR} /><rect x={0} y={LANE.b} width={1100} height={10} fill={G3} opacity={0.6} />
        <Who who="dosen" x={300} y={LANE.b} u={LU + 8} expr={now > LAB.imaginedX ? "puzzled" : "calm"} la={105} ra={-150} phase={0} walk={0} blink={blink} />
        <g transform={`translate(650 ${760 + 6 * Math.sin(amb * TAU * 10)}) scale(${Math.max(0, springAt(now, LAB.imagine + 0.3, true))})`}>
          <Cloud w={1.5} tx={-330} ty={330}>
            <g transform="translate(0 -6) scale(0.62)"><Door /></g>
            <path d="M -92 40 Q -40 60 0 46 T 80 52" stroke={YELLOW_D} strokeWidth={6} strokeDasharray="4 12" strokeLinecap="round" fill="none" />
          </Cloud>
        </g>
        <g transform={`translate(880 1010) scale(${pop(now, LAB.imaginedX)})`}><Mark ok={false} s={1.3} /></g>
      </g>
    </g>
  );
};

/* ---------- place 3: inside the head ---------- */
const Mini: React.FC<{ kind: "living" | "kitchen"; amb: number; dim: number; q: number; glow: number }> = ({ kind, amb, dim, q, glow }) => (
  <g>
    <rect width={300} height={250} rx={14} fill={kind === "living" ? PLASTER : G4} />
    {kind === "living" ? (
      <g>
        <rect y={188} width={300} height={62} fill={FLOOR} /><rect x={30} y={130} width={150} height={66} rx={18} fill={HOT2} /><rect x={30} y={120} width={150} height={36} rx={16} fill={HOT1} />
        <rect x={210} y={40} width={64} height={86} rx={6} fill={COFFEE} /><rect x={218} y={48} width={48} height={70} fill={STEAM} />
        <g transform={`translate(150 66) scale(0.55)`}><Cloud tx={-60} ty={70}><Scissors glow={glow} /></Cloud></g>
      </g>
    ) : (
      <g>
        <rect y={188} width={300} height={62} fill={FLOOR} /><rect x={150} y={140} width={150} height={52} fill={COFFEE} /><rect x={150} y={134} width={150} height={10} fill={COFFEE_LIGHT} />
        <rect x={190} y={96} width={52} height={40} rx={8} fill={G2} /><ellipse cx={216} cy={80 - 10 * Math.sin(amb * TAU * 12)} rx={16} ry={10} fill={WHITE} opacity={0.6} />
        <g transform={`translate(80 96) scale(${0.5 + 0.04 * Math.sin(amb * TAU * 9)})`}><Cloud tx={-40} ty={80}><text y={34} fontSize={110} fill={G2} textAnchor="middle" style={bold(800)} opacity={q}>?</text></Cloud></g>
      </g>
    )}
    <rect width={300} height={250} rx={14} fill={G1} opacity={0.6 * dim} />
  </g>
);
export const Head: React.FC<{ now: number; amb: number; blink: number }> = ({ now, amb, blink }) => {
  const slide = ease(clamp01((now - HEAD.slide) / 0.9)), off = -340 * slide, open = pop(now, HEAD.open);
  const dim = clamp01((now - HEAD.grey) / 0.5), q = pop(now, HEAD.q), glow = clamp01((now - HEAD.glow) / 0.4);
  const door = win(now, HEAD.door, HEAD.slide + 0.6, 0.25), arrow = ease(clamp01((now - HEAD.arrow) / 0.7)), name = pop(now, HEAD.name);
  const scroll = (amb * 40 % 1) * 50;
  const frameX = (i: number) => 390 + i * 340 + off;
  return (
    <g>
      <rect x={-500} y={0} width={2100} height={1920} fill={G4} />
      {[...Array(14)].map((_, i) => <rect key={`h${i}`} x={-500} y={i * 140} width={2100} height={3} fill={G3} opacity={0.45} />)}
      {[...Array(16)].map((_, i) => <rect key={`v${i}`} x={i * 140 - 40} y={0} width={3} height={1920} fill={G3} opacity={0.45} />)}
      {/* the head in profile: skull, hair, ear, nose, one eye, a neck */}
      <g transform="translate(300 620)">
        <rect x={-70} y={170} width={120} height={150} rx={30} fill={SKIN_B} />
        <circle r={230} fill={SKIN_A} /><circle cx={40} cy={10} r={200} fill={SKIN_B} opacity={0.2} />
        <path d="M 200 40 L 262 100 L 196 120 Z" fill={SKIN_A} />
        <path d="M -230 40 Q -250 -260 20 -250 Q 230 -240 216 -60 Q 100 -120 20 -80 Q -60 -40 -110 140 Q -190 140 -230 40 Z" fill={COFFEE} />
        <ellipse cx={-70} cy={60} rx={36} ry={56} fill={SKIN_B} />
        <ellipse cx={120} cy={-6} rx={14} ry={Math.max(2, 20 * blink)} fill={BLACK} /><path d="M 100 -50 L 160 -42" stroke={BLACK} strokeWidth={9} strokeLinecap="round" />
        <path d="M 120 150 Q 150 160 176 140" stroke={BLACK} strokeWidth={8} fill="none" strokeLinecap="round" />
        <ellipse cx={130} cy={96} rx={32} ry={18} fill={BLUSH} opacity={0.5} />
        {[0, 1, 2].map((i) => { const k = ((amb * 30 + i / 3) % 1); return <circle key={i} cx={-20 + 90 * k + i * 30} cy={-100 - 150 * k} r={12 * (1 - k)} fill={YELLOW} opacity={0.8 * Math.sin(Math.PI * k)} />; })}
      </g>
      {/* the film strip of memory scenes: it slides one frame when the door is passed */}
      <g transform={`translate(540 ${970 + 30 * (1 - open)}) scale(1.2) translate(-540 0)`} opacity={open}>
        <rect x={-100} y={-40} width={1300} height={330} fill={G2} /><rect x={-100} y={-40} width={1300} height={12} fill={BLACK} opacity={0.2} />
        {[...Array(30)].map((_, i) => <g key={i}><rect x={i * 50 - 100 - scroll} y={-32} width={26} height={18} rx={4} fill={G1} /><rect x={i * 50 - 100 - scroll} y={264} width={26} height={18} rx={4} fill={G1} /></g>)}
        <g transform={`translate(${frameX(0)} 0)`}><Mini kind="living" amb={amb} dim={dim} q={0} glow={glow} /></g>
        <g transform={`translate(${frameX(1)} 0)`}><Mini kind="kitchen" amb={amb} dim={0} q={q} glow={0} /></g>
        <g opacity={door}><rect x={frameX(0) + 300 + 12} y={-40} width={16} height={330} fill={YELLOW} /><g transform={`translate(${frameX(0) + 320} 125) scale(0.55)`}><rect x={-34} y={-46} width={68} height={92} rx={6} fill={COFFEE} /><rect x={-24} y={-36} width={48} height={82} fill={G4} /></g></g>
        <path d={`M ${frameX(1) + 40} 300 Q ${frameX(1) - 120} 380 ${frameX(0) + 120 + 0 * arrow} 300`} stroke={YELLOW} strokeWidth={9} fill="none" strokeDasharray="14 14" strokeLinecap="round" opacity={arrow} />
      </g>
      <g transform={`translate(790 470) scale(${name})`}><rect x={-240} y={-70} width={480} height={140} rx={70} fill={WHITE} /><text y={-6} fontSize={60} fill={BLACK} textAnchor="middle" style={bold(800)}>EFEK PINTU</text><text y={48} fontSize={36} fill={G2} textAnchor="middle" style={bold(700)}>doorway effect</text></g>
    </g>
  );
};

