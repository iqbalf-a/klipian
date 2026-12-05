/* The case report of "Bu Rina melarang anak-anaknya menahan bersin" (BMJ Case Reports 2018, via EurekAlert): the cut-away lens of a man's head and throat (air pushed up
   from the chest, the nose pinched, the mouth shut, the back of the throat tearing, a painful swallow, the voice going) and the hospital room (seven days, a feeding tube,
   the doctors' warning). The lens is an illustration and says so. Look 2d: flat, two tones per part, no outlines, tokens only. */
import React from "react";
import { COFFEE_LIGHT, G1, G2, G3, G4, ISO, PLASTER, RED, SKIN_A, SKIN_B, SourceCard, STEAM, THEMES, WHITE, YELLOW, YELLOW_D, clamp01 } from "../../src/design/index.ts";
import { S, W } from "./plan.ts";
import { Pill, Tag, bold, mono, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { PRIA, Person, TAU } from "./cast.tsx";

/* ---------- the lens: a side cut of the head and the throat, facing left ---------- */
const PROFILE = "M 60 -420 C -120 -430 -230 -340 -240 -220 C -244 -170 -250 -150 -262 -120 L -330 -40 L -262 -20 C -270 10 -268 30 -262 40 L -272 60 C -266 80 -262 100 -250 120 C -240 150 -200 165 -150 170 C -110 175 -100 200 -100 260 L -110 440 L 180 440 L 160 200 C 260 120 300 0 300 -140 C 300 -320 200 -420 60 -420 Z";
const NOSE_WAY = "M -300 -42 C -200 -96 -50 -112 64 -92 L 78 -52 C -40 -64 -180 -44 -286 -18 Z";
const MOUTH_WAY = "M -252 44 C -150 30 -20 30 44 50 L 52 96 C -20 112 -150 104 -252 72 Z";
const THROAT = "M 48 -96 L 112 -96 C 122 0 112 100 104 200 L 104 440 L 34 440 L 42 200 C 52 100 50 0 48 -96 Z";
/** Where the air goes: up the throat, then forward through the mouth or the nose (lens units). */
const PATH: [number, number][] = [[70, 430], [72, 200], [78, 40], [80, -70], [-60, -90], [-200, -70], [-300, -40]];
const along = (q: number) => {
  const segs = PATH.slice(1).map((p, i) => Math.hypot(p[0] - PATH[i][0], p[1] - PATH[i][1])), tot = segs.reduce((a, b) => a + b, 0);
  let d = q * tot;
  for (let i = 0; i < segs.length; i++) { if (d <= segs[i]) { const f = d / segs[i]; return [PATH[i][0] + (PATH[i + 1][0] - PATH[i][0]) * f, PATH[i][1] + (PATH[i + 1][1] - PATH[i][1]) * f]; } d -= segs[i]; }
  return PATH[PATH.length - 1];
};
export const Tenggorokan: React.FC<PlaceProps> = ({ now, amb }) => {
  const R = 420 * pop(now, S.fakta + 0.05), cx = 540, cy = 1000;
  const push = ramp(now, W.menahan - 0.1, 0.4), pinched = ramp(now, W.cubitPria - 0.05, 0.25), shut = ramp(now, W.tutupMulut - 0.05, 0.25);
  const blocked = pinched > 0.5 && shut > 0.5;
  const tear = ramp(now, W.robek - 0.05, 0.25);
  const swallow = clamp01((now - W.menelan) / 1.4);
  const voice = 1 - smooth((now - W.suaraPria - 0.1) / 0.9);
  const press = blocked ? clamp01((now - W.tutupMulut) / 2.4) : 0;
  return (
    <g>
      <rect width={1080} height={1920} fill={G4} />
      {Array.from({ length: 19 }, (_, i) => <rect key={`v${i}`} x={i * 60} y={0} width={2} height={1920} fill={G3} opacity={0.6} />)}
      {Array.from({ length: 32 }, (_, i) => <rect key={`h${i}`} x={0} y={i * 60} width={1080} height={2} fill={G3} opacity={0.6} />)}
      {R > 1 && (
        <g>
          <clipPath id="lensaLeher"><circle cx={cx} cy={cy} r={R} /></clipPath>
          <g clipPath="url(#lensaLeher)">
            <circle cx={cx} cy={cy} r={R} fill={PLASTER} />
            <g transform={`translate(${cx + 30} ${cy - 10}) scale(0.92)`}>
              <path d={PROFILE} fill={SKIN_A} />
              <path d={PROFILE} fill={SKIN_B} opacity={0.3} transform="translate(14 0)" />
              <ellipse cx={50} cy={-250} rx={200} ry={120} fill={ISO.brain[0]} opacity={0.8} />
              {Array.from({ length: 7 }, (_, i) => <rect key={i} x={150} y={-20 + i * 64} width={56} height={50} rx={14} fill={WHITE} opacity={0.75} />)}
              <path d={NOSE_WAY} fill={ISO.organ[0]} />
              <path d={MOUTH_WAY} fill={ISO.organ[2]} />
              <ellipse cx={-90} cy={70} rx={130} ry={32} fill={ISO.organ[0]} />
              <path d={THROAT} fill={ISO.organ[1]} />
              <path d={THROAT} fill={ISO.organ[2]} opacity={0.35} transform="translate(30 0) scale(0.5 1)" />
              {/* the lips: open a little, then shut */}
              <rect x={-290} y={44 - 14 * (1 - shut)} width={46} height={28 * (1 - shut) + 6} rx={6} fill={ISO.organ[2]} />
              <rect x={-292} y={30} width={48} height={14} rx={7} fill={SKIN_B} /><rect x={-292} y={70 - 14 * (1 - shut)} width={48} height={14} rx={7} fill={SKIN_B} />
              {/* the air: yellow puffs that run up and out, or pile up at the back of the throat when both ways are shut */}
              {push > 0 && Array.from({ length: 14 }, (_, i) => {
                const q0 = (now * 0.55 + i / 14) % 1, q = blocked ? Math.min(q0, 0.4 + 0.05 * Math.sin(i)) : q0;
                const [x, y] = along(q), j = blocked ? 10 * Math.sin(now * 40 + i) * press : 0;
                return <circle key={i} cx={x + j} cy={y + j * 0.5} r={18 + 10 * press} fill={YELLOW} opacity={push * 0.9} />;
              })}
              {press > 0 && [-1, 1].map((s) => <path key={s} d={`M ${140 + 40 * press} ${20 + s * 40} l -30 -16 l 0 32 Z`} fill={RED} opacity={press} />)}
              {/* the tear at the back of the throat */}
              {tear > 0 && (
                <g transform={`translate(108 30) scale(${tear})`}>
                  <path d="M 0 -60 L 14 -34 L -6 -12 L 16 10 L -4 34 L 10 60" fill="none" stroke={RED} strokeWidth={14} strokeLinejoin="round" strokeLinecap="round" />
                  <circle r={70 + 10 * Math.sin(now * 12)} fill="none" stroke={RED} strokeWidth={6} opacity={0.6} />
                </g>
              )}
              {/* a swallow passes the tear: it hurts */}
              {swallow > 0 && swallow < 1 && <ellipse cx={-120 + Math.min(1, swallow * 2.2) * 200} cy={swallow < 0.45 ? 60 : 60 + (swallow - 0.45) * 700} rx={34} ry={26} fill={COFFEE_LIGHT} />}
              {swallow > 0.3 && swallow < 1 && [0, 1, 2].map((i) => <path key={i} d={`M ${130 + i * 6} ${-20 + i * 40} l 22 -10 l -6 16 l 22 -8`} fill="none" stroke={RED} strokeWidth={6} strokeLinecap="round" opacity={0.5 + 0.5 * Math.sin(now * 30 + i)} />)}
              {/* the pinching fingers on the nose */}
              {pinched > 0 && (
                <g transform={`translate(${-330 - 40 * (1 - pinched)} -40)`}>
                  <rect x={-90} y={-46} width={110} height={36} rx={18} fill={SKIN_A} /><rect x={-90} y={10} width={110} height={36} rx={18} fill={SKIN_A} />
                  <rect x={-90} y={-34} width={110} height={10} rx={5} fill={SKIN_B} opacity={0.5} /><rect x={-90} y={22} width={110} height={10} rx={5} fill={SKIN_B} opacity={0.5} />
                </g>
              )}
            </g>
            {/* the voice: a wave that flattens */}
            {now > W.suaraPria - 0.2 && (
              <g transform={`translate(${cx - 330} ${cy + 300})`} opacity={ramp(now, W.suaraPria - 0.2, 0.2)}>
                <path d={`M 0 0 ${Array.from({ length: 24 }, (_, i) => `L ${i * 10} ${Math.sin(i * 1.1 + now * 14) * 30 * voice}`).join(" ")}`} fill="none" stroke={G1} strokeWidth={6} strokeLinecap="round" />
                <text x={0} y={60} fontSize={26} fill={G2} style={mono}>suara</text>
              </g>
            )}
          </g>
          <circle cx={cx} cy={cy} r={R} fill="none" stroke={YELLOW_D} strokeWidth={20} />
          <circle cx={cx} cy={cy} r={R - 14} fill="none" stroke={WHITE} strokeWidth={4} opacity={0.4} />
        </g>
      )}
      <Pill x={540} y={480} text="Pria, 34 tahun" key1="34 tahun" a={W.umur} out={S.rawat - 0.3} now={now} fs={56} />
      <Tag x={70} y={1320} text="belakang tenggorokan" tx={540 + 30 + 108 * 0.92} ty={1000 - 10 + 30 * 0.92} a={W.tenggorokan} out={W.menelan} now={now} fs={34} />
      <Pill x={860} y={1350} text="robek" a={W.robek} out={W.menelan - 0.1} now={now} fs={48} red />
      <Tag x={70} y={1320} text="sakit saat menelan" tx={540 + 30 + 120 * 0.92} ty={1040} a={W.sakit - 0.4} out={W.suaraPria} now={now} fs={34} />
      <text x={1010} y={1300} textAnchor="end" fontSize={24} fill={G2} opacity={ramp(now, S.fakta + 0.4, 0.4)} style={mono}>ilustrasi</text>
    </g>
  );
};

/* ---------- the hospital room ---------- */
export const Rs: React.FC<PlaceProps> = ({ now, amb }) => {
  const sky = THEMES.sky, H = 600, u = H / 7.4, MX = 430, FY = 1180 + 1.8 * u;
  const days = Array.from({ length: 7 }, (_, i) => ramp(now, W.tujuh + 0.05 + i * 0.12, 0.1));
  const tube = clamp01((now - W.selang + 0.25) / 0.8);
  const card = win(now, W.dokternya - 0.1, S.siku + 0.2, 0.2);
  const stamp = pop(now, W.berbahaya - 0.05);
  const noseY = FY + (-6.55 + 1.2) * u + 0.28 * 0.95 * u;
  return (
    <g>
      <rect width={1080} height={1310} fill={sky.wall} />
      <rect y={1300} width={1080} height={620} fill={sky.floor} />
      {Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={1340 + i * 70} width={1080} height={4} fill={sky.floorEdge} opacity={0.6} />)}
      {/* the day board: seven days tick off */}
      <rect x={640} y={430} width={390} height={190} rx={14} fill={WHITE} />
      <text x={664} y={474} fontSize={24} fill={G2} style={mono}>HARI KE</text>
      {days.map((d, i) => <g key={i}><rect x={664 + i * 50} y={500} width={42} height={52} rx={6} fill={d > 0.5 ? ISO.leaf[1] : G4} /><text x={685 + i * 50} y={538} textAnchor="middle" fontSize={26} fill={d > 0.5 ? WHITE : G3} style={bold(800)}>{i + 1}</text></g>)}
      <Pill x={835} y={680} text="7 hari" key1="7" a={W.tujuh} out={W.dokternya} now={now} fs={50} />
      {/* a heart monitor on a stand */}
      <rect x={160} y={900} width={10} height={420} fill={G3} />
      <rect x={70} y={760} width={200} height={150} rx={14} fill={G1} />
      <path d={`M 84 840 ${Array.from({ length: 18 }, (_, i) => { const x = 84 + i * 10, ph = (i * 10 + now * 160) % 90; return `L ${x} ${840 - (ph < 10 ? 40 * Math.sin(ph / 10 * Math.PI) : 0)}`; }).join(" ")}`} fill="none" stroke={ISO.leaf[0]} strokeWidth={5} />
      <text x={250} y={890} textAnchor="end" fontSize={26} fill={ISO.leaf[0]} style={mono}>84</text>
      {/* the bed with its back raised */}
      <rect x={300} y={1230} width={16} height={130} fill={G3} /><rect x={900} y={1230} width={16} height={130} fill={G3} />
      <path d="M 290 1180 L 290 760 L 330 750 L 330 1180 Z" fill={G3} />
      <rect x={280} y={1160} width={660} height={80} rx={18} fill={WHITE} />
      <g transform={`translate(${MX} ${FY})`}>
        <Person o={PRIA} H={H} amb={amb} seed={7} f={{ eye: 0.75, mouth: win(now, W.makan, W.dokternya, 0.2) > 0.5 ? "worry" : "flat", look: 0.4 }} p={{ sit: true, a: { x: -1.0, y: -3.4 }, b: { x: 1.0, y: -3.4 } }} />
      </g>
      <path d={`M 340 1110 L 930 1110 L 940 1250 L 330 1250 Z`} fill={STEAM} /><path d="M 340 1110 L 930 1110 L 932 1140 L 338 1140 Z" fill={WHITE} opacity={0.5} />
      {/* the drip pole, the feeding bag and the tube to the nose */}
      <rect x={995} y={620} width={10} height={720} fill={G3} /><rect x={960} y={1330} width={80} height={14} rx={7} fill={G2} />
      <rect x={955} y={650} width={90} height={130} rx={18} fill={WHITE} opacity={0.9} /><rect x={963} y={700} width={74} height={72} rx={12} fill={COFFEE_LIGHT} />
      <rect x={992} y={780} width={16} height={40} rx={6} fill={WHITE} opacity={0.8} />
      {[0, 1].map((i) => { const q = (now * 1.2 + i / 2) % 1; return <circle key={i} cx={1000} cy={786 + q * 30} r={5} fill={COFFEE_LIGHT} opacity={1 - q} />; })}
      {tube > 0 && <path d={`M 1000 820 C 1000 960 660 900 ${MX + 40} ${noseY + 6} L ${MX + 6} ${noseY}`} fill="none" stroke={WHITE} strokeWidth={8} pathLength={1} strokeDasharray="1 1" strokeDashoffset={1 - tube} strokeLinecap="round" />}
      <Tag x={560} y={1000} text="selang makan" tx={760} ty={918} a={W.selang} out={W.dokternya} now={now} fs={34} />
      {/* the doctors' warning */}
      {card > 0 && (
        <g opacity={card}>
          <SourceCard x={60} y={420} w={560} quote="Menahan bersin dengan menutup hidung dan mulut itu berbahaya." org="BMJ Case Reports" domain="BMJ Case Reports · eurekalert.org" date="2018" t={now} start={W.dokternya - 0.05} />
          {now > W.berbahaya - 0.05 && (
            <g transform={`translate(420 660) rotate(-10) scale(${0.5 + 0.5 * stamp})`} opacity={Math.min(1, stamp * 1.5)}>
              <rect x={-150} y={-40} width={300} height={80} rx={10} fill={RED} />
              <text x={0} y={16} textAnchor="middle" fontSize={44} fill={WHITE} style={bold(900)}>BERBAHAYA</text>
            </g>
          )}
        </g>
      )}
      <Pill x={330} y={1430} text="jarang" a={W.jarang} out={S.siku} now={now} fs={50} />
      <Pill x={720} y={1430} text="tapi nyata" key1="nyata" a={W.nyata} out={S.siku} now={now} fs={50} />
      {/* the window light: a soft square that sways a little */}
      <rect x={380} y={420 + 6 * Math.sin(amb * TAU * 20)} width={200} height={160} rx={8} fill={WHITE} opacity={0.35} />
      <rect x={476} y={420} width={8} height={160} fill={sky.ring} opacity={0.6} />
    </g>
  );
};
