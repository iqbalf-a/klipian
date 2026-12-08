/* The three places of "Bu Yanti menjemur kasur" (B75), side by side in one world, each 1080 px wide (local px; the camera of plan.ts moves over them):
   1. kamar, Raka's bedroom: Bu Yanti pulls the mattress off the dipan while Raka grumbles by the window; a month later the calendar loses four Sundays to
      the rain, the mattress smells, Raka sleeps, wakes, sneezes twice and asks; the new sheet is tagged;
   2. halaman, the yard: Bu Yanti carries the folded mattress round the side of the house, hangs it over the jemuran, beats it, turns it at noon; the month of rain;
      the sunny Sunday when Raka carries it out first;
   3. lensa, inside the mattress: the weave of the sheet, the kapok, the mites, the falling skin flakes, the damp, the eggs, the sun beam.
   People are built in the B131 build (cast.tsx): every hand target is a point a one-stick arm can reach (0.5u to 1.1u from the shoulder) or one it points
   toward. People and things rest on what holds them (B127): standing feet on the floor line, the sleeper on the mattress with the pillow under the head.
   Ambient motion runs on the loop clock (amb, B29). Flat, two tones per part, no outlines, tokens only. */
import React from "react";
import { COFFEE, COFFEE_LIGHT, FLOOR, G3, ISO, THEMES, WALL, WHITE, YELLOW } from "../../src/design/index.ts";
import { CROSSES, FLOOR_Y, HAL, HITS, HUNG, KAMAR, S, SNEEZES, W, at, rainAt, sunAt } from "./plan.ts";
import { Kepul, Pill, TAU, Tag, hash, lerp, ramp, smooth, win, type PlaceProps } from "./bits.tsx";
import { RAKA, YANTI, Duduk, Samping, titik, type Hand, type Wajah } from "./cast.tsx";
import { Bantal, Burung, Dipan, Jemuran, Jendela, Kalender, Kasur, KasurGantung, KasurLipat, KipasAngin, Pagar, Penebah, Pepaya, RumahDepan, Selimut, Serat, Serpih, Telur, Tetes, Tungau } from "./props.tsx";

const SKY = THEMES.sky, PEACH = THEMES.peach;
const TY = titik(YANTI), TK = titik(RAKA);
/** Talking: the mouth opens and closes on the voice's syllables while a quoted line is spoken. */
const talk = (now: number, a: number, b: number) => (now >= a && now <= b ? 0.25 + 0.75 * Math.abs(Math.sin((now - a) * 11)) : 0);
const mix = (a: Hand, b: Hand, u: number): Hand => ({ x: lerp(a.x, b.x, u), y: lerp(a.y, b.y, u) });
const deg = (a: number) => (a * Math.PI) / 180;

/* ---------- 1. the bedroom ---------- */
const MATT_W = KAMAR.bedR - KAMAR.bedL;
/** How far Bu Yanti has pulled the mattress off the dipan toward her in the tantang beat (px). */
const slideAt = (t: number) => (t < S.ritual ? at([[4.5, 0], [6.4, 30], [7.3, 30], [9.4, 60]], t) : 0);
/** Raka in bed: 1 lying back on the pillow, 0 sitting up (he sits up on "bangun"). */
const lieAt = (t: number) => (t < S.lupa ? 0 : t < W.bangun ? 1 : 1 - smooth((t - W.bangun) / 0.5));

export const KamarPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const g = FLOOR_Y, before = now < S.ritual;                                       // the Sunday morning before the rain, or the month after
  const rain = before ? 0 : 1;
  const sl = slideAt(now), mx = KAMAR.bedL + sl;
  // Raka by the window in the tantang beat: arms crossed, grumbling, then pointing at the mattress while he says it is not dirty
  const sh: Hand = { x: KAMAR.raka + TK.sampingShoulder.x, y: g + TK.sampingShoulder.y };
  const crossN: Hand = { x: sh.x + 0.45 * TK.u, y: sh.y + 0.3 * TK.u }, crossF: Hand = { x: sh.x + 0.5 * TK.u, y: sh.y + 0.18 * TK.u };
  const point = win(now, W.kasurnya - 0.15, W.bu + 0.25, 0.2);
  const rNear = mix(crossN, { x: mx + 40, y: KAMAR.mattTop + 6 }, point);
  const grumble = win(now, W.menggerutu - 0.1, W.kasurnya, 0.15);
  const rFace: Wajah = point > 0.3 ? { mulut: "bicara", buka: talk(now, W.kasurnya, W.quoteEnd), alis: -0.6, mata: "buka" }
    : { mulut: "cemberut", mata: now < W.raka ? "sipit" : "buka", alis: -0.5, tilt: grumble * 5 * Math.sin(now * 13) };
  // Bu Yanti pulls the mattress off by its end; she leans back, glances at him on "Bu"
  const yX = before ? KAMAR.yanti + sl : 930;
  const endPt: Hand = { x: mx + MATT_W, y: KAMAR.mattTop + 8 };
  // a month later: sniffing the mattress, pinching her nose on "apak"; on "Padahal sepreinya baru diganti" she lifts the sheet's corner, then a hand to her chin
  const sniff = win(now, W.apak - 0.2, 21.9, 0.25);
  const corner = win(now, W.seprei - 0.2, W.diganti, 0.2), chin = ramp(now, W.diganti, 0.3);
  const ySh: Hand = { x: yX - TY.sampingShoulder.x, y: g + TY.sampingShoulder.y };
  const nose: Hand = { x: yX - TY.sampingNose.x + 6, y: g + TY.sampingNose.y + 6 }, mouth: Hand = { x: yX - TY.sampingMouth.x, y: g + TY.sampingMouth.y + 14 };
  const yNear: Hand | undefined = before ? endPt : chin > 0 ? mix(mix({ x: ySh.x - 30, y: ySh.y + 60 }, { x: KAMAR.bedR - 6, y: KAMAR.mattTop + 2 }, corner), mouth, chin)
    : corner > 0 ? mix({ x: ySh.x - 30, y: ySh.y + 60 }, { x: KAMAR.bedR - 6, y: KAMAR.mattTop + 2 }, corner) : sniff > 0 ? mix({ x: ySh.x - 30, y: ySh.y + 60 }, nose, sniff) : undefined;
  const yFar: Hand | undefined = before ? { x: endPt.x + 6, y: endPt.y + 14 } : sniff > 0 ? { x: ySh.x - 60 + 26 * Math.sin(now * 12), y: ySh.y - 40 } : undefined;
  const yFace: Wajah = before ? (now > W.bu - 0.1 ? { mulut: "senyum", lirik: 1, alis: 0.4 } : { mulut: "datar", alis: -0.1 })
    : sniff > 0.3 ? { mata: "sipit", mulut: "cemberut", kerut: 1, alis: -0.4 } : chin > 0 ? { mulut: "datar", alis: 0.7, lirik: 1, tilt: -6 }
    : now > W.bu2 ? { mulut: "o", alis: 0.5, lirik: 1 } : { mulut: "datar", alis: 0.2 };
  // Raka in bed (lupa, bersin): asleep under the blanket, sits up on "bangun", sneezes twice, asks her, points, pats the sheet
  const lie = lieAt(now), lean = -78 * lie, lift = 34 * lie;
  const sn = SNEEZES.reduce((a, t) => Math.max(a, win(now, t - 0.35, t + 0.25, 0.08) * (now < t ? 0.4 : 1)), 0);
  const kerut = SNEEZES.reduce((a, t) => Math.max(a, now > t - 0.5 && now < t ? (now - (t - 0.5)) / 0.5 : 0), 0);
  const nod = SNEEZES.reduce((a, t) => a + (now > t && now < t + 0.3 ? 22 * Math.sin(((now - t) / 0.3) * Math.PI) : 0), 0) - (kerut > 0 ? 8 * kerut : 0);
  const asks = win(now, W.bu2 - 0.1, W.quoteEnd2 + 0.1, 0.2), pats = win(now, W.padahal, 27.9, 0.25);
  const hip: Hand = { x: KAMAR.rakaHip, y: KAMAR.mattTop - lift };
  const kNear: Hand | undefined = lie > 0.5 ? undefined : asks > 0 ? mix({ x: hip.x + 50, y: hip.y - 40 }, { x: 760, y: KAMAR.mattTop + 4 }, ramp(now, W.kasurnya2 - 0.2, 0.3)) : pats > 0 ? { x: 680, y: KAMAR.mattTop + 2 - 14 * Math.abs(Math.sin(now * 9)) } : kerut > 0 || sn > 0 ? { x: hip.x + 60, y: hip.y - 150 } : undefined;
  const kFace: Wajah = lie > 0.6 ? { mata: "pejam", mulut: "o", buka: 0.3 }
    : sn > 0.5 && SNEEZES.some((t) => now >= t) ? { mata: "pejam", mulut: "bersin", kerut: 1, alis: -0.3 }
    : kerut > 0 ? { mata: "sipit", mulut: "o", kerut, alis: 0.6, tilt: -6 * kerut }
    : asks > 0 ? { mulut: "bicara", buka: talk(now, W.bu2, W.quoteEnd2), alis: -0.4, lirik: 1 }
    : now < W.raka2 ? { mata: "sipit", mulut: "datar", alis: -0.2 } : { mulut: "cemberut", alis: 0.5, lirik: 1 };
  const smell = win(now, W.baunya - 0.2, 22.6, 0.4);
  const head = TK.dudukHead(lean);
  return (
    <g>
      {/* the wall, the ceiling beam, the floor tiles */}
      <rect x={0} y={-700} width={1080} height={g + 700} fill={WALL} />
      <rect x={0} y={g - 120} width={1080} height={120} fill={PEACH.wall} opacity={0.6} />
      <rect x={0} y={g - 124} width={1080} height={8} fill={COFFEE_LIGHT} opacity={0.5} />
      <rect x={0} y={420} width={1080} height={26} fill={COFFEE_LIGHT} />
      <rect x={0} y={g} width={1080} height={1200} fill={FLOOR} />
      {Array.from({ length: 6 }, (_, i) => <line key={i} x1={i * 200 + 60} y1={g} x2={i * 260 - 120} y2={g + 1200} stroke={ISO.floor[2]} strokeWidth={4} opacity={0.5} />)}
      {[0, 1, 2, 3].map((j) => <line key={`h${j}`} x1={0} y1={g + 70 + j * j * 70} x2={1080} y2={g + 70 + j * j * 70} stroke={ISO.floor[2]} strokeWidth={4} opacity={0.5} />)}
      <Jendela id="kamarJendela" x={50} y={700} w={280} h={300} rain={rain} now={now} amb={amb} />
      {!before && <rect x={50} y={1000} width={280} height={420} fill={ISO.cloudGrey[2]} opacity={0.08} />}
      <Kalender x={KAMAR.calX} y={KAMAR.calY} crossed={before ? 0 : CROSSES.reduce((a, t) => a + ramp(now, t, 0.25), 0)} amb={amb} />
      <KipasAngin x={640} y={530} now={now} />
      {/* the dipan, the pillow, the mattress (bare ticking that Sunday, the new pink sheet a month later) */}
      <g transform={`translate(${KAMAR.bedL} ${g})`}><Dipan w={MATT_W} h={g - KAMAR.frameTop} /></g>
      {!before && <Bantal x={KAMAR.bedL + 85} y={KAMAR.mattTop + 2} />}
      <Kasur id="kamarKasur" x={mx} y={KAMAR.mattTop} w={MATT_W} sheet={before ? 0 : 1} />
      {before && <Bantal x={KAMAR.bedL + 85} y={KAMAR.mattTop + 2} />}
      {/* the smell: green wavy lines rising off the damp mattress */}
      {smell > 0 && [0, 1, 2, 3].map((i) => {
        const q = (now * 0.5 + i / 4) % 1, x = 450 + i * 110;
        return <path key={i} d={`M ${x} ${KAMAR.mattTop - 10 - q * 200} q 20 -20 0 -40 q -20 -20 0 -40 q 20 -20 0 -40`} fill="none" stroke={ISO.grass[1]} strokeWidth={9} strokeLinecap="round" opacity={smell * Math.sin(q * Math.PI) * 0.85} />;
      })}
      {/* Raka in bed, the blanket over his legs (to his chest while he sleeps) */}
      {!before && (
        <g>
          <Duduk o={RAKA} x={hip.x} seatY={hip.y} d={1} f={kFace} dekat={kNear} amb={amb} seed={2} lean={lean} nod={nod} id="rakaBed" />
          <Selimut id="selimut" x0={lerp(hip.x + 10, hip.x - 120, lie)} x1={hip.x + 175} y={KAMAR.mattTop} h={lerp(44, 70, lie)} />
          {/* the sneeze spray */}
          {SNEEZES.map((t) => now > t && now < t + 0.5 && Array.from({ length: 9 }, (_, i) => {
            const d = (now - t) / 0.5, a = deg(-30 + hash(i + 3) * 60);
            const mx2 = hip.x + head.x + 0.66 * TK.H / 2 + 20, my = hip.y + head.y + 0.5 * TK.H / 2;
            return <circle key={`${t}-${i}`} cx={mx2 + Math.cos(a) * 160 * d} cy={my + Math.sin(a) * 160 * d + 40 * d * d} r={5 + (i % 3) * 2} fill={ISO.water[0]} opacity={1 - d} />;
          }))}
          {lie > 0.8 && now < W.bangun && [0, 1, 2].map((i) => {
            const q = (now * 0.5 + i / 3) % 1;
            return <circle key={i} cx={hip.x + head.x + 40 + 30 * q} cy={hip.y + head.y - 70 - 110 * q} r={8 + 10 * q} fill="none" stroke={G3} strokeWidth={5} opacity={Math.sin(q * Math.PI)} />;
          })}
        </g>
      )}
      {/* Raka by the window that Sunday morning */}
      {before && <Samping o={RAKA} x={KAMAR.raka} y={g} d={1} f={rFace} dekat={rNear} jauh={crossF} amb={amb} seed={2} lean={-3 + grumble * 3} id="rakaKamar" />}
      {/* Bu Yanti at the foot of the bed */}
      {(before || now > 19.3) && <Samping o={YANTI} x={yX} y={g} d={-1} f={yFace} dekat={yNear} jauh={yFar} amb={amb} seed={5} lean={before ? -7 + 3 * Math.sin(now * 3) : sniff * 4 + corner * 10} id="yantiKamar" />}
      <Pill x={KAMAR.calX} y={KAMAR.calY + 190} text="4 Minggu" a={W.minggu1} out={19.6} now={now} fs={34} />
      <Tag x={420} y={1336} text="seprei baru" tx={640} ty={KAMAR.mattTop + 10} a={W.seprei} out={S.fakta - 0.05} now={now} fs={30} />
    </g>
  );
};

/* ---------- 2. the yard ---------- */
/** The beater's angle (degrees, facing +x): raised back before each hit, down on the mattress at the hit, back to rest after. */
const WIND = [0.32, 0.24, 0.24];
const swingAt = (t: number) => {
  for (let i = 0; i < HITS.length; i++) {
    const h = HITS[i], w = WIND[i];
    if (t >= h - w && t < h) { const u = (t - (h - w)) / w; return u < 0.55 ? lerp(-45, -118, smooth(u / 0.55)) : lerp(-118, -14, smooth((u - 0.55) / 0.45)); }
    if (t >= h && t < h + 0.2 && !(HITS[i + 1] !== undefined && t >= HITS[i + 1] - WIND[i + 1])) return lerp(-14, -45, smooth((t - h) / 0.2));
  }
  return -45;
};
const hitAt = (t: number) => HITS.reduce((a, h) => Math.max(a, t >= h && t < h + 0.4 ? 1 - (t - h) / 0.4 : 0), 0);

export const HalamanPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const g = FLOOR_Y, back = 1290;
  const rain = rainAt(now), sunny = now >= S.minggu, ritual = now < 15.3;
  const sun = sunAt(now), cerah = ramp(now, W.cerah - 0.2, 0.5);
  const sx = sunny ? 800 : lerp(300, 700, sun), sy = sunny ? 300 : lerp(560, 230, sun);
  // Bu Yanti in the ritual: round the side of the house with the folded mattress, hangs it, beats it, turns it
  // she stops short of the post with the bundle (B127: it never passes through the post), then steps up to beat
  const yWalk = at([[10.55, HAL.enter], [11.85, 330], [12.1, 330], [12.45, HAL.yantiBeat]], now), yMoving = win(now, 10.55, 11.85, 0.12) + win(now, 12.1, 12.45, 0.08);
  const carrying = now < 12.05, hung = ramp(now, 12.0, 0.3);
  const holdPen = now >= 12.3 && (now < 13.45 || now >= 14.1);
  const ang = swingAt(now), ySh: Hand = { x: yWalk + TY.sampingShoulder.x, y: g + TY.sampingShoulder.y };
  const flip = smooth((now - W.dibalik) / 0.45);
  const turning = win(now, W.dibalik - 0.15, 14.1, 0.12);
  const yNear: Hand | undefined = carrying ? undefined : now < 12.3 ? mix({ x: ySh.x + 60, y: ySh.y - 30 }, { x: HUNG.x0 + 10, y: HAL.pole + 4 }, win(now, 11.9, 12.35, 0.12))
    : turning > 0 ? { x: HUNG.x0 + 8, y: lerp(HUNG.bottom - 10, HAL.pole + 20, Math.sin(flip * Math.PI)) }
    : holdPen ? { x: ySh.x + 0.9 * TY.u * Math.cos(deg(ang)), y: ySh.y + 0.9 * TY.u * Math.sin(deg(ang)) } : undefined;
  const yFar: Hand | undefined = carrying ? undefined : turning > 0 ? { x: HUNG.x0 + 2, y: lerp(HUNG.bottom - 30, HAL.pole + 30, Math.sin(flip * Math.PI)) } : undefined;
  const hit = hitAt(now);
  const yFace: Wajah = hit > 0.5 ? { mata: "sipit", mulut: "o", alis: 0.2 } : now > W.siang ? { mulut: "senyum", mata: "senang" } : { mulut: "senyum", alis: 0.2 };
  const dentX = HUNG.x0 + 130;
  // the payoff Sunday: Raka carries the mattress out first; Bu Yanti follows with the beater, surprised, then smiling
  const kWalk = at([[46.55, HAL.enter], [48.7, 360]], now), kMoving = win(now, 46.7, 48.9, 0.15);
  const yWalk2 = at([[47.6, HAL.enter - 140], [48.7, 115]], now), yMoving2 = win(now, 47.6, 48.7, 0.12);
  const yFace2: Wajah = now < 48.05 ? { mata: "kaget", mulut: "o", alis: 0.9 } : { mata: "senang", mulut: "tawa" };
  const bird = (sunny ? win(now, 44.3, 60, 0.1) : 0) + (ritual ? 1 : 0);
  const hop = Math.max(0, Math.sin(now * 5)) * 14, peck = Math.max(0, Math.sin(now * 3.1 + 1)) > 0.8 ? 1 : 0;
  return (
    <g>
      {/* the sky: blue, greying under the rain, the sun (the morning's climb to noon in the ritual, the bright Sunday) */}
      <rect x={0} y={-700} width={1080} height={back + 700} fill={SKY.wall} />
      <rect x={0} y={-700} width={1080} height={back + 700} fill={ISO.cloudGrey[1]} opacity={rain * 0.75} />
      {rain < 0.8 && (
        <g transform={`translate(${sx} ${sy})`} opacity={1 - rain}>
          {Array.from({ length: 10 }, (_, i) => <rect key={i} x={-6} y={-150 - 30 * cerah} width={12} height={46} rx={6} fill={ISO.sun[0]} transform={`rotate(${i * 36 + now * 20})`} opacity={sunny ? 0.6 + 0.4 * cerah : 0.5} />)}
          <circle r={120 + 30 * cerah} fill={ISO.sun[0]} opacity={0.3} />
          <circle r={80} fill={ISO.sun[1]} />
        </g>
      )}
      {[0, 1, 2, 3].map((i) => {
        const cx = ((hash(i + 2) * 1300 + amb * 60 * 14 * (0.6 + i * 0.2)) % 1400) - 160, cy = -120 + i * 190 + 260 * rain * (i % 2);
        const s = 1 + rain * 0.6;
        return (
          <g key={i} transform={`translate(${cx} ${cy}) scale(${s})`}>
            {[[-70, 10, 60], [0, -20, 80], [80, 10, 60], [20, 30, 70]].map(([x, y, r], j) => <circle key={j} cx={x} cy={y} r={r} fill={rain > 0.5 ? ISO.cloudGrey[j % 2 ? 1 : 2] : ISO.cloudWhite[j % 2 ? 0 : 1]} />)}
          </g>
        );
      })}
      {/* the papaya tree at the right, the picket fence behind, the house front */}
      <g transform={`translate(1040 ${back})`}><Pepaya amb={amb} /></g>
      <Pagar x0={340} x1={1100} ground={back} />
      <rect x={0} y={back} width={1080} height={1300} fill={ISO.grass[0]} />
      <rect x={0} y={back} width={1080} height={1300} fill={ISO.soil[1]} opacity={rain * 0.35} />
      {Array.from({ length: 16 }, (_, i) => {
        const x = hash(i + 7) * 1080, y = back + 30 + hash(i + 13) * 520, sw = 7 * Math.sin(amb * TAU * 11 + i);
        return <g key={i} transform={`translate(${x} ${y}) rotate(${sw})`}>{[-1, 0, 1].map((k2) => <path key={k2} d={`M ${k2 * 7} 0 Q ${k2 * 12} -20 ${k2 * 18} -34`} fill="none" stroke={ISO.grass[1 + (i % 2)]} strokeWidth={5} strokeLinecap="round" />)}</g>;
      })}
      {[[200, 1440], [300, 1480], [400, 1450]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={46} ry={14} fill={ISO.stone[0]} />)}
      {rain > 0 && [[640, 1500, 120], [900, 1460, 90], [420, 1560, 80]].map(([x, y, r], i) => (
        <g key={`p${i}`}>
          <ellipse cx={x} cy={y} rx={r} ry={r * 0.22} fill={ISO.water[0]} opacity={0.6 * rain} />
          {[0, 1].map((j) => { const q = (now * 1.2 + j / 2 + i * 0.3) % 1; return <ellipse key={j} cx={x + (j - 0.5) * r * 0.5} cy={y} rx={r * 0.5 * q} ry={r * 0.11 * q} fill="none" stroke={WHITE} strokeWidth={3} opacity={(1 - q) * rain} />; })}
        </g>
      ))}
      <RumahDepan ground={g} amb={amb} />
      {bird > 0 && <Burung x={520 + (sunny ? 40 * Math.sin(now * 0.8) : 0)} y={back - 150} hop={hop} peck={peck} />}
      <Jemuran x0={HAL.postL} x1={HAL.postR} ground={g - 10} pole={HAL.pole} wet={rain} now={now} />
      {/* the hung mattress (the ritual), with the dust off each beat */}
      {ritual && hung > 0 && (
        <g transform={`translate(0 ${(1 - hung) * 40})`} opacity={hung}>
          <KasurGantung id="kasurGantung" x0={HUNG.x0} x1={HUNG.x1} top={HUNG.top} bottom={HUNG.bottom} dent={hit} dentX={dentX} flip={flip} sway={6 * Math.sin(amb * TAU * 10) + 10 * hit} />
        </g>
      )}
      {ritual && HITS.map((h, i) => <Kepul key={i} x={dentX - 10} y={1200} at={h} now={now} dur={0.9} s={1.3} dir={i % 2 ? 1 : -1} />)}
      {ritual && now >= 13.45 && now < 14.1 && <g transform={`translate(${HAL.postL - 18} ${g - 14}) rotate(-80)`}><Penebah s={0.75} /></g>}
      {/* Bu Yanti in the ritual */}
      {ritual && now > 10.5 && (
        <g>
          <Samping o={YANTI} x={yWalk} y={g} d={1} f={yFace} dekat={yNear} jauh={yFar} amb={amb} seed={5} walk={yWalk - HAL.enter} moving={yMoving} lean={carrying ? -4 : hit * 6}
            hold={carrying ? <KasurLipat id="lipatYanti" u={TY.u} /> : undefined} id="yantiHal" />
          {holdPen && yNear && <g transform={`translate(${yNear.x} ${yNear.y}) rotate(${ang + 8})`}><Penebah s={0.8} /></g>}
        </g>
      )}
      {/* the payoff Sunday */}
      {sunny && now > 46.55 && <Samping o={RAKA} x={kWalk} y={g} d={1} f={{ mulut: "senyum", mata: now > W.duluan ? "senang" : "buka", alis: 0.3 }} amb={amb} seed={2} walk={kWalk - HAL.enter} moving={kMoving} lean={-4}
        hold={<KasurLipat id="lipatRaka" u={TK.u} />} id="rakaHal" />}
      {sunny && now > 47.55 && (
        <g>
          <Samping o={YANTI} x={yWalk2} y={g} d={1} f={yFace2} amb={amb} seed={5} walk={yWalk2 - HAL.enter} moving={yMoving2} dekat={{ x: yWalk2 + 60, y: g - 150 }} id="yantiHal2" />
          <g transform={`translate(${yWalk2 + 60} ${g - 150}) rotate(100)`}><Penebah s={0.6} /></g>
        </g>
      )}
      {/* the rain */}
      {rain > 0 && Array.from({ length: 60 }, (_, i) => {
        const q = (now * 1.8 + hash(i + 3)) % 1, x = hash(i + 17) * 1180 - 50;
        return <line key={`r${i}`} x1={x} y1={-700 + q * 2400} x2={x - 14} y2={-650 + q * 2400} stroke={WHITE} strokeWidth={4} strokeLinecap="round" opacity={0.75 * rain} />;
      })}
    </g>
  );
};

/* ---------- 3. the lens: inside the mattress ---------- */
const FIBRES = Array.from({ length: 22 }, (_, i) => {
  const y = 640 + i * 52 + hash(i + 2) * 30, x0 = -60 + hash(i + 5) * 200;
  return { y, d: (sw: number) => `M ${x0} ${y} C ${300 + hash(i) * 200} ${y - 80 + sw} ${600 + hash(i + 9) * 200} ${y + 90 - sw} ${1140} ${y - 20 + hash(i + 4) * 60}`, w: 10 + (i % 3) * 4 };
});
const DROPS = [[560, 1060], [690, 1120], [610, 1190], [760, 1020], [480, 1130], [430, 1010]];
const EGGS = [[330, 1230], [372, 1214], [352, 1262], [396, 1250], [310, 1272], [418, 1222]];
/** A mite walking: its place and heading at time t along a gentle wander, or toward a target. */
const wander = (t: number, x: number, y: number, rx: number, ry: number, sp: number, ph: number) => {
  const a = t * sp + ph, px = x + rx * Math.sin(a), py = y + ry * Math.sin(a * 1.7);
  const vx = rx * Math.cos(a), vy = ry * 1.7 * Math.cos(a * 1.7);
  return { x: px, y: py, h: (Math.atan2(vy, vx) * 180) / Math.PI };
};

export const LensaPlace: React.FC<PlaceProps> = ({ now, amb }) => {
  const damp = ramp(now, W.lembap - 0.15, 0.5), beam = ramp(now, W.matahari - 0.1, 0.5), dead = ramp(now, W.tidak2, 0.6);
  const sw = 14 * Math.sin(amb * TAU * 6);
  // the flakes falling through the weave on "serpihan kulit", and the one mite B eats
  const flakes = Array.from({ length: 7 }, (_, i) => {
    const t0 = 34.1 + i * 0.22, q = smooth((now - t0) / 1.4);
    const x = 300 + i * 90 + 30 * Math.sin(now * 2 + i), y = lerp(-80, 690 + (i % 3) * 60, q);
    return { x, y, rot: now * 60 * (i % 2 ? 1 : -1) + i * 40, on: now > t0, i };
  });
  const eat = ramp(now, 35.25, 1.4);
  const mB = now < 34.6 ? wander(now, 400, 800, 40, 20, 0.6, 1) : { x: lerp(400, 540, smooth((now - 34.6) / 0.6)), y: lerp(800, 720, smooth((now - 34.6) / 0.6)), h: -20 };
  const mA = wander(now, 640, 1050, 90, 30, 0.45, 0);
  const mC = wander(now, 820, 1300, 60, 40, 0.35, 2);
  const born = ramp(now, 37.9, 0.4);
  const mD = wander(now, 700, 1180, 50, 30, 0.7, 3), mE = wander(now, 520, 1200, 60, 20, 0.6, 4);
  const mites = [{ m: mA, s: 1, k: 1 }, { m: mB, s: 0.9, k: 2 }, { m: mC, s: 0.85, k: 3 }, ...(born > 0 ? [{ m: mD, s: 0.75 * born, k: 4 }, { m: mE, s: 0.7 * born, k: 5 }] : [])];
  return (
    <g>
      {/* above the sheet: the air where the flakes come from */}
      <rect x={0} y={-700} width={1080} height={1120} fill={PEACH.wall} />
      {/* the kapok inside, darker toward the middle */}
      <rect x={0} y={520} width={1080} height={2100} fill={COFFEE_LIGHT} />
      {[[200, 1000, 300], [800, 1400, 360], [500, 1700, 300]].map(([x, y, r], i) => <circle key={i} cx={x} cy={y} r={r} fill={COFFEE} opacity={0.25} />)}
      {FIBRES.map((f, i) => <Serat key={i} d={f.d(sw * (i % 2 ? 1 : -1))} w={f.w} />)}
      {/* the weave of the sheet and the ticking under it: threads over and under, gaps between */}
      <rect x={0} y={420} width={1080} height={70} fill={PEACH.ring} />
      {Array.from({ length: 28 }, (_, i) => <ellipse key={i} cx={i * 40 + 20} cy={455 + (i % 2 ? -12 : 12)} rx={22} ry={16} fill={i % 2 ? PEACH.spotInner : PEACH.floorEdge} />)}
      <rect x={0} y={490} width={1080} height={34} fill={WHITE} />
      {Array.from({ length: 24 }, (_, i) => <rect key={`t${i}`} x={i * 46} y={490} width={18} height={34} fill={ISO.water[1]} />)}
      {/* the flakes */}
      {flakes.map((f) => f.on && !(f.i === 3 && eat >= 1) && <g key={f.i} transform={`translate(${f.i === 3 ? lerp(f.x, 560, smooth((now - 35.6) / 0.3)) : f.x} ${f.y})`}><Serpih s={f.i === 3 ? 1.2 * (1 - eat) + 0.01 : 1} rot={f.y > 600 ? f.i * 40 : f.rot} i={f.i} /></g>)}
      {[[150, 760], [880, 860], [260, 1400], [960, 1180]].map(([x, y], i) => <g key={`old${i}`} transform={`translate(${x} ${y})`}><Serpih s={0.8} rot={i * 50} i={i + 10} /></g>)}
      {/* the damp: droplets on the fibres, drying in the beam */}
      {damp > 0 && DROPS.map(([x, y], i) => <Tetes key={i} x={x} y={y} s={damp * (0.8 + (i % 3) * 0.2) * (1 + 0.06 * Math.sin(now * 4 + i))} dry={x < 680 ? ramp(now, W.matahari + 0.2 + i * 0.1, 0.8) : 0} now={now} />)}
      {/* the eggs */}
      {EGGS.map(([x, y], i) => <Telur key={i} x={x} y={y} dead={dead} />)}
      {/* the mites */}
      {mites.map(({ m, s, k }) => <g key={k} transform={`translate(${m.x} ${m.y}) rotate(${m.h})`}><Tungau s={s} step={now * 9 + k} eat={k === 2 && eat > 0 && eat < 1 ? now : 0} /></g>)}
      {/* the sun beam on "matahari langsung", with motes */}
      {beam > 0 && (
        <g opacity={beam}>
          <path d="M 620 -700 L 1180 -700 L 520 1700 L -40 1700 Z" fill={ISO.sun[0]} opacity={0.42} />
          <path d="M 760 -700 L 1040 -700 L 380 1700 L 100 1700 Z" fill={YELLOW} opacity={0.25} />
          {Array.from({ length: 12 }, (_, i) => { const q = (now * 0.4 + hash(i + 70)) % 1; return <circle key={i} cx={lerp(900, 250, q) + (hash(i + 80) - 0.5) * 300} cy={lerp(200, 1450, q)} r={4 + (i % 3) * 2} fill={WHITE} opacity={0.8 * Math.sin(q * Math.PI)} />; })}
        </g>
      )}
      {/* the three hours: a small arc with the sun sliding along it, and the figure */}
      {now > W.tiga - 0.1 && now < 43.0 && (
        <g opacity={win(now, W.tiga - 0.1, 42.9, 0.2)}>
          <path d="M 520 620 A 120 120 0 0 1 760 620" fill="none" stroke={WHITE} strokeWidth={8} strokeDasharray="4 16" strokeLinecap="round" />
          {(() => { const a = Math.PI * (1 - smooth((now - W.tiga) / 1.0)); return <circle cx={640 + 120 * Math.cos(a)} cy={620 - 120 * Math.sin(a)} r={22} fill={ISO.sun[1]} />; })()}
        </g>
      )}
      <Pill x={640} y={700} text="3 jam" a={W.tiga} out={42.9} now={now} fs={56} />
      {/* the tags, one at a time */}
      <Tag x={720} y={880} text="tungau" tx={mA.x + 20} ty={mA.y - 20} a={W.tungau} out={33.9} now={now} fs={46} />
      <Tag x={620} y={250} text="serpihan kulit" tx={flakes[4].x} ty={flakes[4].y - 10} a={W.serpihan + 0.05} out={36.9} now={now} fs={44} />
      <Tag x={700} y={880} text="lembap" tx={DROPS[3][0]} ty={DROPS[3][1] - 10} a={W.lembap} out={39.3} now={now} fs={44} />
      <Tag x={120} y={1000} text="telur" tx={EGGS[1][0]} ty={EGGS[1][1] - 16} a={W.telur} out={40.75} now={now} fs={40} />
    </g>
  );
};
