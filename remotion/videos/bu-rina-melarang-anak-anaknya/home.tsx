/* The home places of "Bu Rina melarang anak-anaknya menahan bersin": Bu Rina's kitchen (a mint-green kulkas door close up with the rule note and the jadwal piket, a tiled
   counter with a rice cooker, a tudung saji and hanging utensils, a sleeping cat), the three-panel comic strip of where Yoga swallows his sneezes (class, mosque, in
   front of his crush) and the close-up of Yoga's head with the strange signs. Look 2d: flat, two tones per part, no outlines, tokens only, light from the top left. */
import React from "react";
import { BLACK, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, ISO, PLASTER, RED, STEAM, THEMES, WHITE, YELLOW, YELLOW_D } from "../../src/design/index.ts";
import { at, S, W } from "./plan.ts";
import { Bubble, Burst, Pill, Tag, bold, handAt, mono, pop, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import {
  CHEST_B, ELBOW_B, FIST_A, PINCH_B, Person, REST_A, REST_B, RINA, TASYA, TAU, TEMAN_A, TEMAN_B, TEMAN_C, YOGA, type Hand,
} from "./cast.tsx";

const peach = THEMES.peach;
const NOTE_A: Hand = { x: -2.0, y: -6.4 }, CROSS_A: Hand = { x: 0.45, y: -4.7 }, CROSS_B: Hand = { x: -0.45, y: -4.55 };
const FINGER_B: Hand = { x: 1.1, y: -6.9 }, OUT_B: Hand = { x: 2.0, y: -5.6 }, CHEEK_A: Hand = { x: -0.95, y: -6.2 }, CHEEK_B: Hand = { x: 0.95, y: -6.2 };
const FLICK_B: Hand = { x: 1.6, y: -5.8 }, POINTL_A: Hand = { x: -2.1, y: -6.0 }, THUMB_B: Hand = { x: 1.3, y: -5.7 };

/* ---------- the kitchen ---------- */
const Kulkas: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const note = pop(now, W.ditempel - 0.05), noteIn = now >= W.ditempel - 0.05;
  const flutter = 1.5 * Math.sin(amb * TAU * 60) * (noteIn ? 1 : 0);
  const piket = win(now, W.jadwal - 0.1, W.mau, 0.2);
  const stamp = pop(now, W.kulkas2 - 0.05);
  const wig = (a: number) => 8 * Math.sin(Math.max(0, now - a) * 30) * Math.exp(-Math.max(0, now - a) * 5) * (now > a ? 1 : 0);
  return (
    <g>
      {/* body: a retro mint-green two-door kulkas */}
      <rect x={60} y={290} width={380} height={1010} rx={44} fill={ISO.leaf[0]} />
      <rect x={372} y={290} width={68} height={1010} rx={30} fill={ISO.leaf[1]} opacity={0.55} />
      <rect x={60} y={606} width={380} height={10} fill={ISO.leaf[2]} opacity={0.6} />
      <rect x={80} y={1296} width={60} height={22} rx={6} fill={G1} /><rect x={360} y={1296} width={60} height={22} rx={6} fill={G1} />
      <rect x={402} y={400} width={20} height={160} rx={10} fill={G3} /><rect x={404} y={404} width={8} height={150} rx={4} fill={WHITE} opacity={0.6} />
      <rect x={402} y={680} width={20} height={280} rx={10} fill={G3} /><rect x={404} y={684} width={8} height={270} rx={4} fill={WHITE} opacity={0.6} />
      {/* the freezer door: a family photo and two magnets */}
      <g transform={`rotate(${-6 + wig(W.rumah) * 0.3} 190 440)`}>
        <rect x={120} y={360} width={150} height={160} rx={6} fill={WHITE} />
        <rect x={132} y={372} width={126} height={110} fill={STEAM} />
        {[160, 195, 232].map((x, i) => <g key={i}><circle cx={x} cy={430 - i * 4} r={14 - i * 2} fill={ISO.sand[0]} /><rect x={x - 14} y={444 - i * 4} width={28} height={40} rx={10} fill={[ISO.water[1], WHITE, RED][i]} /></g>)}
      </g>
      <circle cx={318 + wig(W.gang)} cy={420} r={22} fill={RED} /><circle cx={312} cy={414} r={7} fill={WHITE} opacity={0.5} />
      <g transform={`translate(${190 + wig(W.gang + 0.2)} 560)`}>{[0, 72, 144, 216, 288].map((r) => <circle key={r} cx={14 * Math.cos(r * Math.PI / 180)} cy={14 * Math.sin(r * Math.PI / 180)} r={11} fill={YELLOW} />)}<circle r={8} fill={YELLOW_D} /></g>
      {/* the rule note, stuck on at "ditempel" */}
      {noteIn && (
        <g transform={`translate(245 795) rotate(${-3 + flutter + (1 - note) * 12}) scale(${1 + (1 - note) * 0.25})`}>
          <rect x={-150} y={-140} width={300} height={290} rx={8} fill={BLACK} opacity={0.12} transform="translate(8 10)" />
          <rect x={-150} y={-140} width={300} height={290} rx={8} fill={WHITE} />
          <rect x={-50} y={-156} width={100} height={34} rx={4} fill={YELLOW} opacity={0.9} />
          <text x={0} y={-74} textAnchor="middle" fontSize={44} fill={RED} style={bold(900)}>DILARANG</text>
          <text x={0} y={-24} textAnchor="middle" fontSize={44} fill={BLACK} style={bold(900)}>TAHAN</text>
          <text x={0} y={26} textAnchor="middle" fontSize={44} fill={BLACK} style={bold(900)}>BERSIN!</text>
          {/* a pictogram: a head with an arm across the mouth */}
          <g transform="translate(-90 92)">
            <circle r={26} fill={G2} />
            <path d="M 34 30 L 6 6 L -30 -2" fill="none" stroke={G1} strokeWidth={14} strokeLinecap="round" strokeLinejoin="round" />
          </g>
          <text x={-46} y={100} fontSize={22} fill={G1} style={mono}>tutup pakai siku</text>
          {now > W.kulkas2 - 0.05 && (
            <g opacity={Math.min(1, stamp * 1.5)} transform={`translate(100 -100) rotate(-12) scale(${0.5 + 0.5 * stamp})`}>
              <circle r={44} fill="none" stroke={ISO.leaf[2]} strokeWidth={8} />
              <path d="M -20 0 L -4 16 L 22 -16" fill="none" stroke={ISO.leaf[2]} strokeWidth={10} strokeLinecap="round" strokeLinejoin="round" />
            </g>
          )}
        </g>
      )}
      {/* the jadwal piket */}
      <g transform={`translate(270 1095) rotate(${2 + 2 * piket * Math.sin(now * 18)})`}>
        <rect x={-120} y={-118} width={240} height={236} rx={6} fill={WHITE} />
        <circle cx={0} cy={-118} r={16} fill={RED} />
        <text x={0} y={-78} textAnchor="middle" fontSize={22} fill={G1} style={mono}>JADWAL PIKET</text>
        {["S", "S", "R", "K", "J"].map((d, i) => <text key={i} x={-30 + i * 32} y={-44} textAnchor="middle" fontSize={20} fill={G2} style={mono}>{d}</text>)}
        {["Yoga", "Tasya", "Ibu"].map((n, r) => (
          <g key={r}>
            <text x={-108} y={-6 + r * 46} fontSize={20} fill={G1} style={mono}>{n}</text>
            {[0, 1, 2, 3, 4].map((c) => <g key={c}><rect x={-44 + c * 32} y={-26 + r * 46} width={26} height={30} rx={4} fill={G4} />{(c + r) % 3 === 0 && <path d={`M ${-38 + c * 32} ${-12 + r * 46} l 6 7 l 10 -13`} fill="none" stroke={ISO.leaf[2]} strokeWidth={4} strokeLinecap="round" />}</g>)}
          </g>
        ))}
        {piket > 0 && <rect x={-124} y={-122} width={248} height={244} rx={8} fill="none" stroke={YELLOW} strokeWidth={8} opacity={piket} />}
      </g>
    </g>
  );
};

const Counter: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    {/* the upper cupboard and the tiles */}
    <rect x={560} y={360} width={520} height={230} rx={10} fill={COFFEE_LIGHT} />
    {[580, 750, 920].map((x) => <g key={x}><rect x={x} y={380} width={150} height={190} rx={8} fill={COFFEE} opacity={0.25} /><rect x={x + 120} y={460} width={10} height={40} rx={5} fill={G1} opacity={0.6} /></g>)}
    {Array.from({ length: 6 }, (_, r) => Array.from({ length: 9 }, (_, c) => <rect key={`${r}-${c}`} x={470 + c * 68} y={700 + r * 52} width={64} height={48} fill={r % 2 === c % 2 ? WHITE : G4} />))}
    {/* the hanging utensils: a rail and three that sway */}
    <rect x={580} y={640} width={360} height={10} rx={5} fill={G3} />
    {[[630, 150, 0], [740, 190, 1], [850, 130, 2]].map(([x, l, i]) => (
      <g key={i} transform={`translate(${x} 646) rotate(${5 * Math.sin(amb * TAU * (30 + i * 10) + i)})`}>
        <rect x={-5} y={0} width={10} height={l * 0.7} rx={5} fill={i === 1 ? G2 : COFFEE_LIGHT} />
        {i === 0 && <rect x={-26} y={l * 0.68} width={52} height={60} rx={10} fill={G3} />}
        {i === 1 && <ellipse cx={0} cy={l * 0.72 + 22} rx={34} ry={26} fill={G2} />}
        {i === 2 && [-14, 0, 14].map((d) => <ellipse key={d} cx={d * 0.6} cy={l * 0.7 + 34} rx={10} ry={36} fill="none" stroke={G3} strokeWidth={5} />)}
      </g>
    ))}
    {/* the counter */}
    <rect x={470} y={1010} width={610} height={46} rx={8} fill={COFFEE_LIGHT} />
    <rect x={490} y={1056} width={590} height={250} fill={COFFEE} />
    {[500, 700, 900].map((x) => <g key={x}><rect x={x} y={1074} width={180} height={210} rx={8} fill={COFFEE_LIGHT} opacity={0.35} /><rect x={x + 76} y={1090} width={30} height={10} rx={5} fill={G1} opacity={0.6} /></g>)}
    {/* a rice cooker with steam */}
    <rect x={580} y={900} width={140} height={112} rx={36} fill={WHITE} />
    <path d="M 586 930 Q 650 870 714 930 Z" fill={G4} />
    <rect x={642} y={870} width={16} height={14} rx={6} fill={G3} />
    <circle cx={650} cy={980} r={7} fill={RED} />
    {[0, 1, 2].map((i) => { const q = ((amb * 143 * 0.5 + i / 3) % 1); return <ellipse key={i} cx={650 + 14 * Math.sin(q * 7 + i)} cy={860 - q * 200} rx={18 + q * 24} ry={12 + q * 14} fill={WHITE} opacity={0.6 * (1 - q)} />; })}
    {/* a woven tudung saji over the food */}
    <path d="M 790 1012 Q 790 880 900 870 Q 1010 880 1010 1012 Z" fill={PLASTER} />
    {[0, 1, 2, 3].map((i) => <path key={i} d={`M ${800 + i * 2} ${990 - i * 34} Q 900 ${960 - i * 34} ${1000 - i * 2} ${990 - i * 34}`} fill="none" stroke={YELLOW_D} strokeWidth={8} opacity={0.6} />)}
    <circle cx={900} cy={866} r={14} fill={COFFEE} />
  </g>
);

const HOT_FUR = ISO.sand[1];
const Kucing: React.FC<{ amb: number; now: number }> = ({ amb, now }) => {
  const wake = win(now, W.gawat, W.cubit2, 0.3);
  return (
    <g transform="translate(990 1640)">
      <ellipse cx={0} cy={40} rx={120} ry={26} fill={ISO.water[1]} opacity={0.6} />
      <path d={`M 70 20 Q ${130 + 20 * Math.sin(amb * TAU * 50)} ${-20} ${110 + 30 * Math.sin(amb * TAU * 50 + 1)} ${-60}`} fill="none" stroke={HOT_FUR} strokeWidth={18} strokeLinecap="round" />
      <ellipse cx={0} cy={10} rx={86} ry={46} fill={HOT_FUR} />
      {[-30, 0, 30].map((x) => <rect key={x} x={x - 6} y={-30} width={12} height={36} rx={6} fill={COFFEE} opacity={0.35} />)}
      <circle cx={-80} cy={-6} r={40} fill={HOT_FUR} />
      <path d="M -112 -26 L -104 -66 L -84 -36 Z" fill={HOT_FUR} /><path d="M -76 -38 L -58 -72 L -50 -30 Z" fill={HOT_FUR} />
      {wake > 0.5 ? <><circle cx={-94} cy={-8} r={6} fill={G1} /><circle cx={-66} cy={-8} r={6} fill={G1} /></> : <><path d="M -102 -6 q 8 6 16 0" fill="none" stroke={G1} strokeWidth={4} /><path d="M -74 -6 q 8 6 16 0" fill="none" stroke={G1} strokeWidth={4} /></>}
    </g>
  );
};

export const Dapur: React.FC<PlaceProps> = ({ now, amb }) => {
  // Bu Rina
  const rinaA = handAt(now, [[0, REST_A], [W.aturan - 0.2, REST_A], [W.ditempel, NOTE_A], [W.ditempel + 0.6, NOTE_A], [W.ditempel + 1.2, REST_A],
    [W.kuno + 0.1, REST_A], [W.kuno + 0.5, CROSS_A], [S.diam, CROSS_A], [S.tantang, REST_A], [W.khawatir - 0.5, REST_A], [W.khawatir, CHEEK_A], [S.upacara, CHEEK_A], [S.siku, REST_A]]);
  const rinaB = handAt(now, [[0, REST_B], [W.tutup - 0.4, REST_B], [W.tutup + 0.2, ELBOW_B], [W.siku + 0.6, ELBOW_B], [W.siku + 1.1, REST_B],
    [W.kuno + 0.1, REST_B], [W.kuno + 0.5, CROSS_B], [S.diam, CROSS_B], [S.tantang, REST_B], [W.rinaBilang - 0.1, REST_B], [W.rinaBilang + 0.4, FINGER_B], [W.keluar - 0.2, FINGER_B], [W.keluar + 0.3, OUT_B], [W.keluar + 0.9, OUT_B], [W.keluar + 1.4, REST_B],
    [W.khawatir - 0.5, REST_B], [W.khawatir, CHEEK_B], [S.upacara, CHEEK_B], [S.siku, REST_B]]);
  const geleng = win(now, W.geleng - 0.1, W.geleng + 1.1, 0.15) * Math.sin((now - W.geleng) * 14);
  const rinaTalk = now > W.harus - 0.7 && now < W.keluar + 0.4 ? now : 0;
  const rinaWorry = win(now, W.kuno, S.diam, 0.3) + win(now, W.menantang, S.tasya, 0.3) + win(now, W.khawatir - 0.2, S.upacara, 0.2);
  const rinaSmile = now > W.senyum - 0.1;
  const rinaElbow = win(now, W.tutup + 0.1, W.siku + 0.6, 0.12);
  const rinaLook = now < S.yoga ? -0.6 : now < S.tasya ? 0.8 : now < S.siku ? -0.7 : now < W.senyum ? -0.8 : -1;
  // Yoga (home from 15.4 s to the end of the tasya beat)
  const yogaOn = now > S.yoga - 0.3 && now < S.upacara + 0.1;
  const yx = at([[S.yoga - 0.2, 1240], [S.yoga + 1.1, 830]], now), ystep = now < S.yoga + 1.1 ? (now - S.yoga) * 2.2 : 0;
  const yogaA = handAt(now, [[0, REST_A], [W.bu - 0.2, REST_A], [W.bu + 0.2, POINTL_A], [W.dulu + 0.3, POINTL_A], [W.dulu + 0.8, REST_A],
    [W.menantang - 0.3, REST_A], [W.menantang + 0.1, FIST_A], [W.seminggu + 0.6, FIST_A], [W.seminggu + 1.1, REST_A]]);
  const yogaB = handAt(now, [[0, REST_B], [W.kuno - 0.3, REST_B], [W.kuno + 0.1, FLICK_B], [W.kuno + 0.5, REST_B], [W.bangga - 0.2, REST_B], [W.bangga + 0.15, CHEST_B], [W.tanpa - 0.25, CHEST_B], [W.tanpa + 0.05, PINCH_B], [S.diam, PINCH_B],
    [S.tantang, REST_B], [W.semua - 0.3, REST_B], [W.semua + 0.1, PINCH_B], [W.semua + 1.2, PINCH_B], [W.semua + 1.7, REST_B], [67.1, REST_B], [67.5, THUMB_B], [68.6, THUMB_B], [69.1, REST_B]]);
  const yogaPinch = win(now, W.tanpa, S.diam + 0.2, 0.15) + win(now, W.semua + 0.1, W.semua + 1.3, 0.15);
  const yogaTalk = now > W.bu && now < W.dulu + 0.4 ? now : 0;
  // Tasya (home from 60.4 s to the end of her beat, and again at the end)
  const tasyaOn = (now > W.gawat - 0.1 && now < S.upacara + 0.1) || now > S.siku + 8;
  const tx = now < S.siku ? at([[W.gawat, -160], [W.tasya, 240]], now) : 240, tstep = now < W.tasya && now > W.gawat ? (now - W.gawat) * 2.6 : 0;
  const tasyaA = handAt(now, [[0, REST_A], [W.aku - 0.3, REST_A], [W.aku + 0.05, FIST_A], [W.aku + 0.8, FIST_A], [W.aku + 1.2, REST_A]]);
  const tasyaB = handAt(now, [[0, REST_B], [W.cubit2 - 0.3, REST_B], [W.cubit2 + 0.05, PINCH_B], [W.cubit2 + 1.3, PINCH_B], [W.cubit2 + 1.7, REST_B],
    [W.tasya2 - 0.2, REST_B], [W.tasya2 + 0.4, ELBOW_B], [W.bersin4 + 0.9, ELBOW_B], [W.bersin4 + 1.5, REST_B]]);
  const tasyaPinch = win(now, W.cubit2 + 0.05, W.cubit2 + 1.35, 0.12);
  const tasyaSneeze = win(now, W.bersin4 - 0.05, W.bersin4 + 0.6, 0.08);
  const hop = now > W.aku && now < W.aku + 0.5 ? -0.35 * Math.sin(((now - W.aku) / 0.5) * Math.PI) : 0;
  return (
    <g>
      <rect width={1080} height={1310} fill={peach.wall} />
      <rect y={1300} width={1080} height={620} fill={peach.floor} />
      {Array.from({ length: 7 }, (_, i) => <rect key={i} x={0} y={1360 + i * 90} width={1080} height={5} fill={peach.floorEdge} opacity={0.5} />)}
      <rect y={1290} width={1080} height={16} fill={peach.floorEdge} />
      <Counter amb={amb} />
      <Kulkas now={now} amb={amb} />
      <Kucing amb={amb} now={now} />
      {/* Bu Rina next to the kulkas */}
      <g transform="translate(470 1520)">
        <Person o={RINA} H={800} amb={amb} seed={1}
          f={{ mouth: rinaSmile ? "grin" : rinaWorry > 0.5 ? "worry" : rinaElbow > 0.5 ? "press" : "smile", brow: rinaWorry > 0.5 ? -0.6 : 0, look: rinaLook, talk: rinaTalk, squeeze: rinaElbow > 0.5 ? 1 : 0 }}
          p={{ a: rinaA, b: rinaB, turn: geleng + (rinaSmile ? -0.5 : 0), nod: rinaElbow * 0.6 }} />
        {now > W.khawatir && now < S.upacara && <ellipse cx={80} cy={-660 + 30 * ((now * 1.2) % 1)} rx={12} ry={18} fill={STEAM} opacity={0.9} />}
      </g>
      <Burst x={470 - 160} y={1520 - 700} text="hatchi" a={W.siku} now={now} r={70} fs={30} dur={0.7} fill={WHITE} />
      {yogaOn && (
        <g transform={`translate(${yx} 1540)`}>
          <Person o={YOGA} H={880} amb={amb} seed={2}
            f={{ mouth: yogaPinch > 0.5 ? "press" : yogaTalk ? "open" : now > W.menantang - 0.2 && now < S.tasya ? "grin" : now > W.kuno ? "grin" : "smile", talk: yogaTalk, squeeze: yogaPinch > 0.5 ? 1 : 0, puff: yogaPinch * 0.8,
              look: now < S.tantang ? -1 : now < S.tasya ? -0.8 : -1, brow: now > W.menantang - 0.2 && now < S.tasya ? -0.5 : 0 }}
            p={{ a: yogaA, b: yogaB, step: ystep, bob: ystep ? -0.05 * Math.abs(Math.sin(ystep * TAU)) : 0, lean: now > W.bangga && now < W.tanpa ? -0.6 : 0 }} />
        </g>
      )}
      <Pill x={830} y={1540 - 960} text="Kelas 11" key1="11" a={W.kelas11} out={W.kuno + 1.2} now={now} />
      <Bubble x={720} y={1540 - 1080} text="Mitos!" tx={800} ty={1540 - 900} a={W.mitos} out={W.dulu + 0.9} now={now} fs={64} />
      <Burst x={yx + 140} y={1540 - 860} text="hmpf" a={W.suara - 0.1} now={now} r={60} fs={30} dur={0.8} fill={WHITE} />
      {now > W.suara && now < S.diam + 0.3 && [0, 1, 2].map((i) => <path key={i} d="M 0 -18 L 5 -5 L 18 0 L 5 5 L 0 18 L -5 5 L -18 0 L -5 -5 Z" fill={YELLOW} transform={`translate(${yx - 120 + i * 120} ${1540 - 1010 - i * 30}) scale(${pop(now, W.suara + i * 0.08)})`} />)}
      <Pill x={760} y={560} text="Seminggu = 7 hari" key1="7 hari" a={W.seminggu} out={S.tasya - 0.4} now={now} fs={50} />
      {tasyaOn && (
        <g transform={`translate(${tx} 1580)`}>
          <Person o={TASYA} H={600} amb={amb} seed={3}
            f={{ mouth: tasyaPinch > 0.5 || tasyaSneeze > 0.5 ? "press" : now > W.tasyaBilang && now < W.aku + 0.6 ? "open" : "grin", talk: now > W.tasyaBilang + 0.6 && now < W.aku + 0.5 ? now : 0, squeeze: tasyaPinch > 0.5 || tasyaSneeze > 0.5 ? 1 : 0, puff: tasyaPinch * 0.9, look: 1 }}
            p={{ a: tasyaA, b: tasyaB, step: tstep, bob: hop + (tstep ? -0.05 * Math.abs(Math.sin(tstep * TAU)) : 0), nod: tasyaSneeze * 0.7 }} />
        </g>
      )}
      <Pill x={240} y={1580 - 700} text="Kelas 5" key1="5" a={W.kelas5} out={W.cubit2 + 0.4} now={now} />
      <Burst x={240 - 120} y={1580 - 470} text="hatchi!" a={W.bersin4} now={now} r={80} fs={34} dur={0.8} fill={WHITE} />
    </g>
  );
};

/* ---------- the comic strip: three panels ---------- */
const PANELS = [{ y: 470, a: W.kelas, label: "DI KELAS" }, { y: 810, a: W.masjid, label: "DI MASJID" }, { y: 1150, a: W.gebetan, label: "DEPAN GEBETAN" }];
export const Panel: React.FC<PlaceProps> = ({ now, amb }) => {
  const pinch = handAt(now, [[0, REST_B], [W.hidung - 0.3, REST_B], [W.hidung + 0.1, PINCH_B], [S.tanda + 0.5, PINCH_B]]);
  const pz = ramp(now, W.hidung, 0.2), puff = ramp(now, W.mulut, 0.3) * 0.9, gulp = win(now, W.ditelan, W.ditelan + 0.9, 0.2);
  const wow = ramp(now, W.teman - 0.05, 0.3);
  const face = { squeeze: pz > 0.5 ? 1 : 0, puff, mouth: (pz > 0.5 ? "press" : "smile") as "press" | "smile", look: 0 };
  return (
    <g>
      <rect width={1080} height={1920} fill={peach.floor} />
      {Array.from({ length: 22 }, (_, r) => Array.from({ length: 12 }, (_, c) => <circle key={`${r}-${c}`} cx={c * 96 + (r % 2) * 48} cy={420 + r * 60} r={7} fill={peach.floorEdge} opacity={0.5} />))}
      {PANELS.map((pn, i) => {
        const p = pop(now, pn.a - 0.08), on = now > pn.a - 0.08;
        return (
          <g key={i}>
            <rect x={70} y={pn.y} width={940} height={320} rx={14} fill={peach.floorEdge} opacity={0.6} />
            {on && (
              <g transform={`translate(${(1 - p) * (i % 2 ? -900 : 900)} 0) rotate(${(1 - p) * (i % 2 ? -4 : 4)} 540 ${pn.y + 160})`}>
                <clipPath id={`bukuPanel${i}`}><rect x={70} y={pn.y} width={940} height={320} rx={14} /></clipPath>
                <g clipPath={`url(#bukuPanel${i})`}>
                  {i === 0 && <Kelas y={pn.y} now={now} amb={amb} pinch={pinch} face={face} gulp={gulp} wow={wow} />}
                  {i === 1 && <Masjid y={pn.y} now={now} amb={amb} pinch={pinch} face={face} gulp={gulp} wow={wow} />}
                  {i === 2 && <Gebetan y={pn.y} now={now} amb={amb} pinch={pinch} face={face} gulp={gulp} wow={wow} />}
                </g>
                <rect x={90} y={pn.y + 18} width={pn.label.length * 21 + 36} height={50} rx={8} fill={YELLOW} />
                <text x={108} y={pn.y + 53} fontSize={30} fill={BLACK} style={mono}>{pn.label}</text>
              </g>
            )}
          </g>
        );
      })}
    </g>
  );
};
type PanelP = { y: number; now: number; amb: number; pinch: Hand; face: { squeeze: number; puff: number; mouth: "press" | "smile"; look: number }; gulp: number; wow: number };
const Gulp: React.FC<{ x: number; y: number; g: number }> = ({ x, y, g }) => g > 0 ? <g opacity={g}><text x={x} y={y} fontSize={30} fill={G1} style={bold(800)}>glek</text></g> : null;
const Stars: React.FC<{ x: number; y: number; w: number; amb: number }> = ({ x, y, w, amb }) => w > 0 ? <g opacity={w}>{[-1, 1].map((s) => <path key={s} d="M 0 -14 L 4 -4 L 14 0 L 4 4 L 0 14 L -4 4 L -14 0 L -4 -4 Z" fill={YELLOW} transform={`translate(${x + s * 30} ${y - 10 * Math.abs(Math.sin(amb * TAU * 80 + s))}) scale(${w})`} />)}</g> : null;
const Kelas: React.FC<PanelP> = ({ y, now, amb, pinch, face, gulp, wow }) => (
  <g>
    <rect x={70} y={y} width={940} height={320} fill={PLASTER} />
    <rect x={250} y={y + 30} width={560} height={150} rx={8} fill={ISO.leaf[2]} />
    <text x={290} y={y + 110} fontSize={44} fill={WHITE} opacity={0.75} style={mono}>2x + 3 = 11</text>
    <path d={`M 600 ${y + 140} q 40 -30 80 0 t 80 0`} fill="none" stroke={WHITE} strokeWidth={4} opacity={0.6} />
    {[[230, TEMAN_A, 0.5], [500, YOGA, 0], [770, TEMAN_B, -0.5]].map(([x, o, lk], i) => (
      <g key={i} transform={`translate(${x} ${y + 560})`}>
        <Person o={o as typeof YOGA} H={420} amb={amb} seed={10 + i} f={i === 1 ? face : { look: wow > 0.5 ? (lk as number) * 2 : 0, mouth: wow > 0.5 ? "o" : "smile", eye: 1 + wow * 0.3 }} p={i === 1 ? { b: pinch } : {}} />
      </g>
    ))}
    {[230, 500, 770].map((x) => <g key={x}><rect x={x - 120} y={y + 262} width={240} height={30} rx={6} fill={COFFEE_LIGHT} /><rect x={x - 110} y={y + 292} width={220} height={40} fill={COFFEE} /></g>)}
    <Gulp x={540} y={y + 230} g={gulp} />
    <Stars x={230} y={y + 150} w={wow} amb={amb} /><Stars x={770} y={y + 150} w={wow} amb={amb} />
    <rect x={420} y={y + 300} width={8} height={10} fill={G1} opacity={0.4 + 0.2 * Math.sin(now * 3)} />
  </g>
);
const Masjid: React.FC<PanelP> = ({ y, amb, pinch, face, gulp, wow }) => (
  <g>
    <rect x={70} y={y} width={940} height={320} fill={WHITE} />
    {[160, 380, 600, 820].map((x) => <g key={x}><path d={`M ${x} ${y + 200} L ${x} ${y + 90} Q ${x + 50} ${y + 20} ${x + 100} ${y + 90} L ${x + 100} ${y + 200} Z`} fill={STEAM} /><path d={`M ${x + 50} ${y + 200} L ${x + 50} ${y + 60}`} stroke={WHITE} strokeWidth={4} /></g>)}
    <rect x={70} y={y + 240} width={940} height={80} fill={ISO.leaf[1]} />
    {Array.from({ length: 12 }, (_, i) => <rect key={i} x={70 + i * 80} y={y + 240} width={40} height={80} fill={ISO.leaf[2]} opacity={0.4} />)}
    <g transform={`translate(470 ${y + 470})`}><Person o={{ ...YOGA, hair: "peci" }} H={380} amb={amb} seed={12} f={face} p={{ b: pinch, sit: true }} /></g>
    <g transform={`translate(760 ${y + 470})`}><Person o={TEMAN_C} H={380} amb={amb} seed={13} f={{ look: wow > 0.5 ? -2 : 0, mouth: wow > 0.5 ? "grin" : "smile" }} p={{ sit: true, b: wow > 0.5 ? { x: 1.2, y: -5.4 } : REST_B }} /></g>
    {/* a hanging lamp chain sways in the fan's air */}
    <path d={`M 300 ${y} L ${300 + 10 * Math.sin(amb * TAU * 40)} ${y + 50}`} stroke={G2} strokeWidth={4} />
    <circle cx={300 + 10 * Math.sin(amb * TAU * 40)} cy={y + 60} r={14} fill={YELLOW} />
    <Gulp x={510} y={y + 210} g={gulp} />
    <Stars x={760} y={y + 120} w={wow} amb={amb} />
  </g>
);
const Gebetan: React.FC<PanelP> = ({ y, now, amb, pinch, face, gulp, wow }) => (
  <g>
    <rect x={70} y={y} width={940} height={320} fill={ISO.sand[0]} />
    {[120, 300, 480, 660, 840].map((x, i) => <g key={x}><rect x={x} y={y + 50} width={150} height={230} rx={6} fill={i % 2 ? ISO.water[1] : ISO.water[0]} /><rect x={x + 120} y={y + 150} width={10} height={40} rx={5} fill={G2} /></g>)}
    <g transform={`translate(380 ${y + 610})`}><Person o={YOGA} H={560} amb={amb} seed={14} f={{ ...face, look: 1 }} p={{ b: pinch }} /></g>
    {/* the crush: only her school bag strap and her ponytail at the panel's edge */}
    <path d={`M 940 ${y + 120} Q ${905 + 8 * Math.sin(amb * TAU * 60)} ${y + 200} 930 ${y + 290}`} fill="none" stroke={COFFEE} strokeWidth={40} strokeLinecap="round" />
    <rect x={960} y={y + 90} width={50} height={230} fill={ISO.water[2]} />
    <text x={720} y={y + 120} fontSize={28} fill={G1} style={mono}>gebetan →</text>
    {[0, 1, 2, 3].map((i) => { const q = ((now * 0.6 + i / 4) % 1); return <path key={i} d="M 0 6 C -16 -8 -10 -20 0 -10 C 10 -20 16 -8 0 6 Z" transform={`translate(${560 + 40 * Math.sin(i * 2 + q * 4)} ${y + 260 - q * 200}) scale(${1.4 + wow})`} fill={RED} opacity={(1 - q) * 0.8} />; })}
    <Gulp x={420} y={y + 200} g={gulp} />
  </g>
);

/* ---------- Yoga's head close up: the strange signs ---------- */
export const Kepala: React.FC<PlaceProps> = ({ now, amb }) => {
  const strain = 0.25 + 0.6 * smooth((now - W.telinga) / (W.dalam - W.telinga));
  const ring = ramp(now, W.telinga - 0.05, 0.2), tear = ramp(now, W.mata - 0.05, 0.3), neck = ramp(now, W.leher - 0.05, 0.3);
  const H = 2200, u = H / 7.4, feetY = 900 + 6.55 * u, r = 0.95 * u;
  const needle = -70 + 140 * smooth((now - W.telinga + 0.5) / (W.dalam - W.telinga + 0.5));
  const jit = 3 * Math.sin(amb * TAU * 900) * strain;
  return (
    <g>
      <rect width={1080} height={1920} fill={peach.wall} />
      {Array.from({ length: 9 }, (_, i) => <circle key={i} cx={540} cy={900} r={260 + i * 120} fill="none" stroke={peach.ring} strokeWidth={36} opacity={0.6} />)}
      <g transform={`translate(${540 + jit} ${feetY})`}>
        <Person o={YOGA} H={H} amb={amb} seed={4} f={{ squeeze: 1, puff: 0.8, strain, mouth: "press", tear }} p={{ b: PINCH_B }} />
      </g>
      {/* the ears ring */}
      {ring > 0 && [-1, 1].map((s) => (
        <g key={s} opacity={ring} transform={`translate(${540 + s * 1.05 * r} ${900 + 0.12 * r})`}>
          {[0, 1, 2].map((i) => { const q = (now * 2.2 + i / 3) % 1; return <path key={i} d={`M ${s * (30 + q * 90)} ${-60 - q * 40} Q ${s * (60 + q * 110)} 0 ${s * (30 + q * 90)} ${60 + q * 40}`} fill="none" stroke={YELLOW_D} strokeWidth={12} strokeLinecap="round" opacity={1 - q} />; })}
        </g>
      ))}
      <Tag x={60} y={560} text="nging..." tx={540 - 1.05 * r - 40} ty={900} a={W.telinga} out={W.mata + 0.3} now={now} fs={44} />
      <Tag x={600} y={1360} text="berair" tx={540 + 0.5 * r} ty={900 + 0.5 * r} a={W.berair} out={W.leher} now={now} fs={44} />
      {/* the neck: a window into it, the airway pressed from inside */}
      {neck > 0 && (
        <g opacity={neck} transform={`translate(540 ${900 + 1.05 * u})`}>
          <ellipse rx={150} ry={95} fill={G1} opacity={0.82} />
          <rect x={-44} y={-95} width={88} height={190} fill={ISO.organ[0]} />
          <rect x={-44} y={-95} width={26} height={190} fill={ISO.organ[1]} opacity={0.6} />
          {[-1, 1].map((s) => [0, 1, 2].map((i) => { const q = (now * 1.6 + i / 3) % 1; return <path key={`${s}${i}`} d={`M ${s * (74 + q * 60)} ${-50 + i * 50} l ${-s * 28} -16 l 0 32 Z`} fill={YELLOW} opacity={1 - q} />; }))}
          <circle r={130 + 8 * Math.sin(now * 10)} fill="none" stroke={RED} strokeWidth={8} opacity={0.6} />
        </g>
      )}
      <Pill x={540} y={900 + 1.05 * u + 170} text="ditekan dari dalam" a={W.ditekan} out={W.dalam + 1.2} now={now} fs={44} red />
      {/* a pressure dial */}
      <g transform="translate(900 560)" opacity={ramp(now, W.aneh - 0.2, 0.4)}>
        <circle r={110} fill={WHITE} /><circle r={110} fill="none" stroke={G3} strokeWidth={14} />
        <path d="M -78 50 A 94 94 0 0 1 78 50" fill="none" stroke={ISO.leaf[1]} strokeWidth={14} />
        <path d="M 40 -84 A 94 94 0 0 1 90 28" fill="none" stroke={RED} strokeWidth={14} />
        <g transform={`rotate(${needle + 4 * Math.sin(now * 40) * strain})`}><rect x={-6} y={-88} width={12} height={92} rx={6} fill={G1} /></g>
        <circle r={16} fill={G1} />
        <text x={0} y={70} textAnchor="middle" fontSize={24} fill={G2} style={mono}>TEKANAN</text>
      </g>
      <Burst x={300} y={520} text="?" a={W.aneh - 0.05} now={now} r={70} fs={80} dur={1.4} fill={WHITE} />
    </g>
  );
};
