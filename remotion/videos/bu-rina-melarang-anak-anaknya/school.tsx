/* The school places of "Bu Rina melarang anak-anaknya menahan bersin": the field at the Monday flag ceremony (a flag going up, the headmaster at his mimbar, three rows of
   students, dust) and the UKS room (a cot, a cloth screen, a P3K box, a phone with a search). Look 2d: flat, two tones per part, no outlines, tokens only.
   New in this video: the field is drawn in four paper layers that slide at their own speed when the camera pans (sky and building far, rows in the middle, the front row
   near), and the pletak is an x-ray flash of Yoga's neck. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT2, ISO, PLASTER, RED, SearchCard, STEAM, THEMES, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";
import { at, PLACE, S, W } from "./plan.ts";
import { Bubble, Burst, Dust, Pill, Tag, bold, handAt, mono, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { ELBOW_B, KEPSEK, NECK_B, PHONE_A, PHONE_B, PINCH_B, Person, REST_A, REST_B, TAU, TEMAN_A, TEMAN_B, TEMAN_C, YOGA, type Outfit } from "./cast.tsx";

const sky = THEMES.sky;
const ROW_BACK: [number, Outfit][] = [[470, TEMAN_B], [560, TEMAN_C], [650, TEMAN_A], [740, TEMAN_B], [830, TEMAN_C], [920, TEMAN_A], [1010, TEMAN_B]];
const ROW_MID: [number, Outfit][] = [[480, TEMAN_C], [600, TEMAN_A], [720, TEMAN_B], [840, TEMAN_C], [960, TEMAN_A]];

export const Lapangan: React.FC<PlaceProps> = ({ now, amb, camX }) => {
  const off = camX - (PLACE.lapangan + 540);                        // the camera's distance from the room's middle: far layers follow it part of the way
  const gust = 0.1 + 0.9 * Math.min(1, win(now, W.debu - 0.2, W.gatal + 1.2, 0.6) + win(now, W.debu2 - 0.2, W.yoga2 + 1.2, 0.6));
  const flagY = now < S.tahan ? at([[W.upacara - 0.1, 880], [W.upacara + 1.6, 360]], now) : 360;
  const H = 640, u = H / 7.4, YX = 700, YF = 1500;
  // Yoga in the front row
  const yB = handAt(now, [[0, REST_B], [W.cubit3 - 0.3, REST_B], [W.cubit3 + 0.05, PINCH_B], [W.pletak + 0.4, PINCH_B], [W.lehernya - 0.1, NECK_B], [S.hp, NECK_B],
    [S.siku, REST_B], [W.menutup - 0.2, REST_B], [W.sikunya, ELBOW_B], [W.keras + 0.6, ELBOW_B], [W.rumah2, REST_B]]);
  const strain = now < S.hp ? smooth((now - W.tahan) / (W.sekuat + 1.2 - W.tahan)) * (1 - ramp(now, W.pletak + 0.4, 0.8)) : 0;
  const pinch = win(now, W.cubit3 + 0.05, W.pletak + 0.4, 0.12);
  const itch = win(now, W.gatal - 0.1, W.kepsek, 0.2);
  const sneeze = win(now, W.bersin3 - 0.05, W.keras + 0.5, 0.06);
  const jerk = sneeze * (now < W.keras ? Math.sin((now - W.bersin3) * 30) * Math.exp(-(now - W.bersin3) * 6) : Math.sin((now - W.keras) * 30) * Math.exp(-(now - W.keras) * 6)) * 0.6;
  const wince = win(now, W.pletak, S.hp, 0.15);
  const nod = win(now, W.menunduk, W.rumah2, 0.3) * 0.8 + jerk;
  const jit = 2.5 * Math.sin(amb * TAU * 1100) * strain;
  const xray = now > W.pletak && now < W.pletak + 0.5 ? (Math.floor((now - W.pletak) * 12) % 3 === 2 ? 0.3 : 1) : 0;
  const talkK = (now > W.pidato && now < S.tahan) || (now > S.siku + 0.2 && now < W.debu2 + 0.6) ? now : 0;
  const friendsLook = win(now, W.pletak, S.hp, 0.2) + win(now, W.bersin3, W.rumah2, 0.2);
  return (
    <g>
      {/* far: the sky and the clouds */}
      <rect width={1080} height={980} fill={sky.wall} />
      {[[200, 300, 90], [760, 220, 120]].map(([x, y, s], i) => <g key={i} transform={`translate(${((x + off * 0.6 + amb * 2160) % 1300) - 110} ${y})`}><ellipse rx={s} ry={s * 0.32} fill={ISO.cloudWhite[0]} /><ellipse cx={s * 0.3} cy={-s * 0.16} rx={s * 0.5} ry={s * 0.3} fill={ISO.cloudWhite[0]} /></g>)}
      {/* far: the school building */}
      <g transform={`translate(${off * 0.35} 0)`}>
        <path d="M -400 690 L 1480 690 L 1430 610 L -350 610 Z" fill={HOT2} />
        <rect x={-400} y={684} width={1880} height={12} fill={COFFEE} opacity={0.4} />
        <rect x={-380} y={696} width={1840} height={290} fill={PLASTER} />
        {Array.from({ length: 12 }, (_, i) => <g key={i}><rect x={-340 + i * 160} y={740} width={100} height={120} rx={6} fill={STEAM} /><rect x={-340 + i * 160} y={796} width={100} height={8} fill={G3} /></g>)}
        <rect x={140} y={630} width={240} height={50} rx={6} fill={WHITE} />
        <text x={260} y={667} textAnchor="middle" fontSize={30} fill={G1} style={bold(800)}>SMA HARAPAN</text>
        {/* the bell for recess */}
        <g transform={`translate(1000 720) rotate(${win(now, W.istirahat - 0.1, W.istirahat + 1.6, 0.1) * 22 * Math.sin(now * 26)})`}>
          <rect x={-3} y={0} width={6} height={20} fill={G2} /><path d="M -26 66 Q -26 20 0 20 Q 26 20 26 66 Z" fill={YELLOW_D} /><circle cy={70} r={8} fill={G2} />
        </g>
      </g>
      {/* the field */}
      <rect y={960} width={1080} height={960} fill={ISO.sand[0]} />
      {[1060, 1230, 1420, 1640].map((y, i) => <rect key={i} x={0} y={y} width={1080} height={6} fill={ISO.sand[1]} opacity={0.6} />)}
      {/* middle: the flagpole, the mimbar with the headmaster, the back and the middle rows */}
      <g transform={`translate(${off * 0.15} 0)`}>
        <rect x={112} y={320} width={14} height={760} rx={7} fill={G3} /><rect x={92} y={1060} width={54} height={40} rx={6} fill={G2} />
        <path d={`M 126 ${flagY} ${Array.from({ length: 9 }, (_, i) => `L ${126 + i * 22} ${flagY + 10 * Math.sin(amb * TAU * 60 + i * 0.7) * (i / 8)}`).join(" ")} L ${126 + 176} ${flagY + 60 + 10 * Math.sin(amb * TAU * 60 + 5.6)} ${Array.from({ length: 9 }, (_, i) => `L ${126 + (8 - i) * 22} ${flagY + 60 + 10 * Math.sin(amb * TAU * 60 + (8 - i) * 0.7) * ((8 - i) / 8)}`).join(" ")} Z`} fill={RED} />
        <path d={`M 126 ${flagY + 60} ${Array.from({ length: 9 }, (_, i) => `L ${126 + i * 22} ${flagY + 60 + 10 * Math.sin(amb * TAU * 60 + i * 0.7) * (i / 8)}`).join(" ")} L ${126 + 176} ${flagY + 120 + 10 * Math.sin(amb * TAU * 60 + 5.6)} ${Array.from({ length: 9 }, (_, i) => `L ${126 + (8 - i) * 22} ${flagY + 120 + 10 * Math.sin(amb * TAU * 60 + (8 - i) * 0.7) * ((8 - i) / 8)}`).join(" ")} Z`} fill={WHITE} />
        {ROW_BACK.map(([x, o], i) => <g key={i} transform={`translate(${x} 1110)`}><Person o={o} H={260} amb={amb} seed={20 + i} f={{ look: (i % 3) - 1 }} /></g>)}
        <g transform="translate(300 1270)">
          <Person o={KEPSEK} H={560} amb={amb} seed={30} f={{ talk: talkK, mouth: "smile", look: 0.6 }} p={{ a: talkK ? { x: -1.6, y: -5.2 } : REST_A }} />
        </g>
        <rect x={210} y={1110} width={190} height={190} rx={8} fill={COFFEE} /><rect x={226} y={1126} width={158} height={70} rx={6} fill={COFFEE_LIGHT} opacity={0.5} />
        <rect x={348} y={850} width={6} height={260} fill={G1} /><circle cx={351} cy={846} r={14} fill={G1} />
        {talkK > 0 && [0, 1, 2].map((i) => { const q = (now * 1.5 + i / 3) % 1; return <path key={i} d={`M ${380 + q * 60} ${800} q 20 ${30} 0 ${60}`} transform={`translate(0 ${-q * 10})`} fill="none" stroke={G1} strokeWidth={6} opacity={1 - q} strokeLinecap="round" />; })}
        {ROW_MID.map(([x, o], i) => <g key={i} transform={`translate(${x} 1270)`}><Person o={o} H={370} amb={amb} seed={40 + i} f={{ look: friendsLook > 0.5 ? (x < 700 ? 1 : -1) : 0 }} /></g>)}
      </g>
      <Dust amb={amb} gust={gust} n={60} y0={620} y1={1500} fill={ISO.sand[1]} fill2={ISO.sand[2]} />
      {/* near: the front row with Yoga */}
      {[[470, TEMAN_A, 1], [930, TEMAN_B, -1]].map(([x, o, lk], i) => (
        <g key={i} transform={`translate(${x} ${YF})`}>
          <Person o={o as Outfit} H={H} amb={amb} seed={50 + i} f={{ look: friendsLook > 0.5 ? (lk as number) * 1.5 : 0, mouth: friendsLook > 0.5 ? "o" : "smile", eye: 1 + friendsLook * 0.3 }}
            p={{ b: i === 1 && now > W.keras + 0.4 && now < W.rumah2 ? { x: 1.2, y: -5.5 } : REST_B }} />
        </g>
      ))}
      <g transform={`translate(${YX + jit} ${YF})`}>
        <Person o={YOGA} H={H} amb={amb} seed={5}
          f={{ squeeze: pinch > 0.5 || sneeze > 0.5 || wince > 0.5 ? 1 : itch > 0.5 ? 0.4 : 0, puff: pinch * (0.5 + 0.5 * strain), strain, mouth: pinch > 0.5 ? "press" : wince > 0.5 ? "worry" : sneeze > 0.5 ? "open" : itch > 0.5 ? "worry" : "smile", look: itch > 0.5 ? 0 : -0.3 }}
          p={{ b: yB, nod }} />
      </g>
      {/* the itch: little squiggles at the nose */}
      {itch > 0 && [-1, 1].map((s) => <path key={s} d={`M 0 0 q ${s * 10} -8 ${s * 20} 0 t ${s * 20} 0`} fill="none" stroke={G1} strokeWidth={4} opacity={itch} transform={`translate(${YX + s * 26} ${YF - 6.27 * u + 6 * Math.sin(now * 30)})`} />)}
      <Tag x={YX + 90} y={YF - 7.9 * u} text="gatal..." tx={YX - 30} ty={YF - 6.2 * u} a={W.gatal} out={W.kepsek - 0.3} now={now} fs={36} />
      {/* the sneeze into the elbow: droplets stop at the sleeve */}
      {sneeze > 0 && Array.from({ length: 12 }, (_, i) => { const q = Math.min(1, (now - W.bersin3) * 4 + (i % 3) * 0.1); return <circle key={i} cx={YX - 10 - q * (30 + (i % 4) * 14)} cy={YF - 6.0 * u + (i - 6) * 3 * q} r={4} fill={STEAM} opacity={sneeze} />; })}
      <Burst x={YX - 150} y={YF - 7.3 * u} text="HATCHI!" a={W.bersin3} now={now} r={86} fs={36} dur={0.6} fill={WHITE} />
      <Burst x={YX + 140} y={YF - 7.4 * u} text="HATCHI!!" a={W.keras} now={now} r={96} fs={40} dur={0.9} fill={YELLOW} rot={8} />
      {/* the x-ray flash at the pletak (the signature moment) */}
      {xray > 0 && (
        <g opacity={xray}>
          <rect x={YX - 500} y={YF - 1200} width={1000} height={1300} fill={G1} opacity={0.9} />
          <ellipse cx={YX} cy={YF - 6.55 * u} rx={0.98 * 0.95 * u} ry={1.02 * 0.95 * u} fill="none" stroke={WHITE} strokeWidth={6} opacity={0.5} />
          {Array.from({ length: 5 }, (_, i) => <rect key={i} x={YX + 6} y={YF - 6.0 * u + i * 18} width={34} height={14} rx={6} fill={WHITE} opacity={0.7} />)}
          <rect x={YX - 26} y={YF - 6.1 * u} width={26} height={1.3 * u} rx={12} fill={STEAM} />
          <path d={`M ${YX - 30} ${YF - 5.55 * u} l 14 -10 l 6 16 l 14 -12 l 6 14`} fill="none" stroke={YELLOW} strokeWidth={6} strokeLinecap="round" strokeLinejoin="round" />
        </g>
      )}
      <Burst x={YX + 120} y={YF - 5.4 * u} text="PLETAK!" a={W.pletak} now={now} r={78} fs={38} dur={1.0} />
      <Bubble x={YX + 150} y={YF - 7.7 * u} text="ehem... krrk" tx={YX + 40} ty={YF - 6.3 * u} a={W.serak} out={W.istirahat + 0.2} now={now} fs={34} rough />
      <Pill x={YX + 100} y={YF - 7.7 * u} text="sampai jam istirahat" a={W.istirahat} out={S.hp - 0.2} now={now} fs={32} />
    </g>
  );
};

/* ---------- the UKS room ---------- */
export const Uks: React.FC<PlaceProps> = ({ now, amb }) => {
  const mint = THEMES.mint, H = 640, u = H / 7.4, YX = 420, FY = 1150 + 1.8 * u;
  const hA = handAt(now, [[0, REST_A], [W.mencari - 0.4, REST_A], [W.mencari, PHONE_A]]);
  const hB = handAt(now, [[0, NECK_B], [W.mencari - 0.4, NECK_B], [W.mencari, PHONE_B]]);
  const shock = ramp(now, W.parah - 0.1, 0.2);
  const card = win(now, W.hp - 0.1, S.fakta + 0.3, 0.2), mark = ramp(now, W.dokter - 0.05, 0.4);
  return (
    <g>
      <rect width={1080} height={1310} fill={mint.wall} />
      <rect y={1300} width={1080} height={620} fill={mint.floor} />
      {Array.from({ length: 10 }, (_, i) => <rect key={i} x={i * 120} y={1300} width={4} height={620} fill={mint.floorEdge} opacity={0.6} />)}
      {/* a P3K box and a height ruler */}
      <rect x={640} y={480} width={170} height={130} rx={12} fill={WHITE} /><rect x={710} y={505} width={30} height={80} fill={ISO.leaf[1]} /><rect x={685} y={530} width={80} height={30} fill={ISO.leaf[1]} />
      <text x={725} y={640} textAnchor="middle" fontSize={24} fill={G2} style={mono}>P3K</text>
      <rect x={980} y={420} width={50} height={720} rx={6} fill={WHITE} />
      {Array.from({ length: 18 }, (_, i) => <rect key={i} x={980} y={440 + i * 38} width={i % 2 ? 18 : 30} height={4} fill={G2} />)}
      {/* a cloth screen whose hem sways */}
      <rect x={40} y={700} width={12} height={620} fill={G3} /><rect x={238} y={700} width={12} height={620} fill={G3} />
      <path d={`M 52 720 L 238 720 L 238 1240 ${Array.from({ length: 7 }, (_, i) => `Q ${238 - i * 31 - 15} ${1270 + 12 * Math.sin(amb * TAU * 30 + i)} ${238 - (i + 1) * 31} 1240`).join(" ")} Z`} fill={STEAM} />
      {[90, 140, 190].map((x) => <rect key={x} x={x} y={720} width={10} height={520} fill={ISO.water[1]} opacity={0.35} />)}
      {/* the cot */}
      <rect x={270} y={1210} width={16} height={150} fill={G3} /><rect x={900} y={1210} width={16} height={150} fill={G3} />
      <rect x={260} y={1140} width={670} height={80} rx={18} fill={WHITE} /><rect x={260} y={1190} width={670} height={30} rx={10} fill={G4} />
      <rect x={780} y={1100} width={150} height={56} rx={24} fill={G4} />
      {/* Yoga sits on its edge: his shins hang down */}
      {[-1, 1].map((s) => <g key={s}><rect x={YX + s * 32 - 23} y={1170} width={46} height={180} rx={18} fill={YOGA.pants} /><ellipse cx={YX + s * 40} cy={1352} rx={34} ry={18} fill={BLACK} /></g>)}
      <g transform={`translate(${YX} ${FY})`}>
        <Person o={YOGA} H={H} amb={amb} seed={6} f={{ eye: 1 + shock * 0.4, mouth: shock > 0.5 ? "o" : now < W.mencari ? "worry" : "flat", look: now > W.mencari ? 0.4 : 0, squeeze: now < W.mencari - 0.3 ? 1 : 0 }}
          p={{ a: hA, b: hB, sit: true, nod: now > W.mencari ? 0.3 : 0 }}
          prop={now > W.mencari - 0.1 ? <g transform={`translate(0 ${-4.75 * u})`}><rect x={-36} y={-62} width={72} height={124} rx={12} fill={G1} /><rect x={-28} y={-52} width={56} height={100} rx={6} fill={STEAM} opacity={0.6 + 0.3 * Math.sin(now * 6)} /></g> : null} />
      </g>
      {shock > 0 && <ellipse cx={YX + 90} cy={FY + (-7.0 + 1.2) * u + 40 * ((now * 1.3) % 1)} rx={12} ry={18} fill={STEAM} opacity={shock} />}
      {/* a tissue box whose tissue flutters */}
      <rect x={830} y={1080} width={90} height={60} rx={8} fill={ISO.water[1]} />
      <path d={`M 875 1080 q ${-20 + 10 * Math.sin(amb * TAU * 70)} -40 ${10 * Math.sin(amb * TAU * 70 + 1)} -60 q 20 20 18 60 Z`} fill={WHITE} />
      {/* the search on his phone, big */}
      {card > 0 && (
        <g opacity={card} transform={`translate(0 ${shock > 0 ? 4 * Math.sin(now * 50) * (1 - ramp(now, W.parah + 0.5, 0.3)) : 0})`}>
          <SearchCard x={470} y={620} w={560} query="bahaya menahan bersin" t={now} start={W.hp - 0.05}
            results={[{ title: "Tahan bersin, tenggorokan robek", domain: "eurekalert.org" }, { title: "Laporan kasus dokter, 2018", domain: "casereports.bmj.com" }]} />
          {mark > 0 && <rect x={490} y={620 + 126} width={(560 - 40) * mark} height={92} rx={12} fill={YELLOW} opacity={0.35} />}
        </g>
      )}
      <Tag x={620} y={1060} text="kasus nyata" tx={760} ty={840} a={W.mencatat} out={S.fakta} now={now} fs={36} />
      <Pill x={800} y={1180} text="jauh lebih parah" a={W.parah - 0.5} out={S.fakta - 0.1} now={now} fs={40} red />
    </g>
  );
};
