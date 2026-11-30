/* Kenapa pusing saat berdiri tiba-tiba? — look 2d (B28), dongeng (B47), 100 s. A made-up barbershop story carried by one true fact: standing up suddenly lets gravity pull half to
   one litre of blood into the legs and belly; pressure sensors in the neck and chest make the heart beat faster and the veins tighten, which takes a few seconds, so the brain is short of blood for a moment.
   Places (B75): Kak Laras's barbershop (shop.tsx), the body's vessel map and the neck and chest close-up (inside.tsx). The cast is this video's own (cast.tsx, B43). Objects have no faces (B44).
   Hook (B44): plain blue, the empty barber chair at about 74 % of the width, "Berdiri? Hitung tiga dulu!"; the camera pulls back into the shop. The turn (signature, B71 c): the camera dives into
   the barber pole whose red spiral races down, and whips into the body where the same red runs down into the legs. For the loop (B41) the camera returns to the empty chair on plain blue.
   Ambient motion runs on the B29 loop time: every period is a whole number of cycles per video. */
import React from "react";
import {
  loopClock, blinkClosed, BLACK, CaptionLayer, FONT_BOLD, G1, G2, G3, SAFE, STEAM, StoryVideo, TopText, WHITE, YELLOW,
  clamp01, springAt, type SceneProps, type StoryT,
} from "../../src/design/index.ts";
import storyJson from "./story.json";
import { CAST, CHAIR, EV, FY, PLACE, ambTime, camAt, hookAt, whipAt } from "./plan.ts";
import { Clipper, LOOKS, Phone, Sit, Stand, Stick, type Expr } from "./cast.tsx";
import { Chair, Shop } from "./shop.tsx";
import { PlaceBody, PlaceSens, Tag } from "./inside.tsx";
import { StingMark } from "../../src/components/StingMark.tsx";

export const story = storyJson as unknown as StoryT;

const W = 1080, H = 1920, TAU = Math.PI * 2;
const KICKER: Record<string, string> = { aturan: "PANGKAS KAK LARAS", ragu: "SI PALING BURU-BURU", cukur: "SAMBIL MENUNGGU", puncak: "BEGITU BERDIRI", opa: "KATA OPA", turun: "SAAT BERDIRI", sensor: "LALU TUBUH", akhir: "MINGGU DEPANNYA" };
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));
const sm = (x: number) => x * x * (3 - 2 * x);
/** Keyed values that ease over `d` seconds into each key. */
function kv(keys: [number, number][], t: number, d = 0.3) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const prev = keys[Math.max(0, i - 1)][1], cur = keys[i][1];
  return i === 0 ? cur : prev + (cur - prev) * sm(clamp01((t - keys[i][0]) / d));
}
function pick<T>(keys: [number, T][], t: number): T {
  let v = keys[0][1];
  for (const [a, x] of keys) if (t >= a) v = x;
  return v;
}

/* ---------- acting keys ---------- */
const LARAS_RA: [number, number][] = [[0, 80], [5.6, -70], [13.6, -70], [14.0, -80], [14.5, -62], [14.75, -82], [15.0, -62], [15.25, -82], [15.5, -62], [15.9, -70], [17.0, 80], [24.6, -25], [26.0, 80], [28.4, -70], [39.4, -70], [39.8, -100], [40.4, 60], [52.5, 80], [59.0, -30], [62.0, 80], [88, 80], [94.2, -82], [94.4, -62], [94.65, -82], [94.9, -62], [95.15, -82], [95.4, -62], [95.8, 80]];
const LARAS_LA: [number, number][] = [[0, 100], [10.4, 205], [13.6, 100], [24.6, 205], [26.0, 100], [40.0, 160], [40.6, 100]];
const LARAS_EX: [number, Expr][] = [[0, "calm"], [10.4, "happy"], [13.6, "calm"], [24.6, "grin"], [26.4, "calm"], [42.6, "calm"], [50.4, "happy"], [52.5, "calm"], [88, "happy"]];
const GALIH_EX: [number, Expr][] = [[0, "calm"], [20.2, "grin"], [24.2, "calm"], [26.6, "grin"], [28.4, "calm"], [41.3, "surprised"], [42.6, "dizzy"], [50.4, "surprised"], [51.4, "calm"], [53.0, "surprised"], [57.2, "puzzled"], [61.6, "surprised"], [62.4, "calm"], [88, "happy"], [91.5, "calm"]];
const GALIH_LA: [number, number][] = [[41.0, 100], [41.2, 200], [41.6, 110], [46.4, -125], [50.6, 100], [57.2, 150], [58.7, 100], [88, 100], [94.2, 70], [94.4, 40], [94.65, 70], [94.9, 40], [95.15, 70], [95.4, 40], [95.8, 100]];
const GALIH_RA: [number, number][] = [[41.0, 80], [41.2, -20], [41.6, 70], [44.6, 20], [47.6, 70], [57.2, 30], [58.7, 80], [88, 80]];
const OPA_EX: [number, Expr][] = [[0, "calm"], [34.0, "grin"], [37.6, "calm"], [43.0, "surprised"], [45.0, "calm"], [52.3, "happy"], [57.2, "calm"]];
const ADIK_EX: [number, Expr][] = [[88, "happy"], [91.5, "calm"], [94.4, "happy"]];

/* ---------- small screen pieces ---------- */
const Bubble: React.FC<{ x: number; y: number; text: string; a: number; b: number; now: number; tail: number }> = ({ x, y, text, a, b, now, tail }) => {
  const o = win(now, a, b, 0.25), p = pop(now, a);
  if (o <= 0) return null;
  const w = text.length * 22 + 70;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${p})`}>
      <path d={`M ${tail - 14} 30 L ${tail} 74 L ${tail + 20} 30 Z`} fill={WHITE} />
      <rect x={-w / 2} y={-34} width={w} height={72} rx={36} fill={WHITE} />
      <text x={0} y={14} fontSize={40} fill={BLACK} textAnchor="middle" style={bold(800)}>{text}</text>
    </g>
  );
};
const Count: React.FC<{ x: number; y: number; at: number[]; now: number }> = ({ x, y, at, now }) => (
  <g>{at.map((a, i) => {
    const o = win(now, a, at[2] + 1.2, 0.2), p = pop(now, a);
    return o > 0 ? <g key={i} opacity={o} transform={`translate(${x + (i - 1) * 84} ${y - 30 * p}) scale(${p})`}><circle r={36} fill={YELLOW} /><text y={16} fontSize={46} fill={BLACK} textAnchor="middle" style={bold(800)}>{i + 1}</text></g> : null;
  })}</g>
);
/** Twenty minutes: a pill with a ring that fills. */
const Timer: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, EV.timer.a, EV.timer.b, 0.3), k = clamp01((now - EV.timer.a - 0.4) / (EV.timer.b - EV.timer.a - 1.2));
  if (o <= 0) return null;
  const r = 30, c = 2 * Math.PI * r;
  return (
    <g opacity={o} transform={`translate(540 1310) scale(${pop(now, EV.timer.a)})`}>
      <rect x={-200} y={-52} width={400} height={104} rx={52} fill={WHITE} />
      <circle cx={-136} cy={0} r={r} fill="none" stroke={G3} strokeWidth={12} />
      <circle cx={-136} cy={0} r={r} fill="none" stroke={YELLOW} strokeWidth={12} strokeDasharray={`${c * k} ${c}`} transform="rotate(-90 -136 0)" />
      <text x={30} y={18} fontSize={52} fill={BLACK} textAnchor="middle" style={bold(800)}>20 menit</text>
    </g>
  );
};
/** The hook claim at frame 0 (B41, B44): a black box per line, the key words yellow, in the top third; it fades back in over the last 0.5 s. */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 99.4) / 0.4) : 1 - clamp01((now - 2.7) / 0.3);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [["Berdiri?", false], ["Hitung tiga", true], ["dulu!", false]];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={170 + i * 140} width={ln.length * 59 + 60} height={126} rx={24} fill={BLACK} />
          <text x={SAFE.left + 32} y={170 + i * 140 + 94} fontSize={110} fill={key ? YELLOW : WHITE} style={bold(800)}>{ln}</text>
        </g>
      ))}
    </g>
  );
};

/** Twinkling white stars round Galih's head while his vision goes dark. */
const Sparkles: React.FC<{ now: number; x: number; y: number }> = ({ now, x, y }) => {
  const o = win(now, EV.sparks.a, EV.sparks.b, 0.4);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      {Array.from({ length: 9 }, (_, i) => {
        const a = (i / 9) * TAU + now * 0.8, r = 120 + 40 * Math.sin(i * 2.3), s = 0.5 + 0.5 * Math.abs(Math.sin(now * 5 + i));
        return <path key={i} transform={`translate(${x + r * Math.cos(a)} ${y + 0.6 * r * Math.sin(a)}) scale(${s})`} d="M 0 -22 L 5 -5 L 22 0 L 5 5 L 0 22 L -5 5 L -22 0 L -5 -5 Z" fill={WHITE} />;
      })}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story } = props, now = props.clock;
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 100) / 100;
  const cam = camAt(now), hook = hookAt(now), whip = whipAt(now);
  const sting = beat.kind === "sting", outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const inShop = now < 63.4 || now >= 88.2, inBody = now >= 63.4 && now < 75.2, inSens = now >= 75.2 && now < 88.2;
  const onDark = beat.id === "turun" || beat.id === "sensor";
  const open = (period: number) => (blinkClosed(tw, period) > 0.3 ? 0.12 : 1);

  // the pole: 40 whole scrolls per video, plus a fast run down into the turn (only while the camera dives into it)
  const dive = clamp01((now - 62.3) / 1.1), spin = amb * 120 * 40 + (now > 62.3 && now < 63.6 ? 900 * dive * dive : 0);

  // Galih: seated with the cape until he jumps up; the cape flies off at EV.cape
  const sits = now < EV.stand || now >= 96;
  const capeOff = clamp01((now - EV.cape) / 0.5);
  const jump = now >= EV.stand && now < EV.stand + 0.5 ? Math.sin(((now - EV.stand) / 0.5) * Math.PI) * 50 : 0;
  const wob = now >= EV.wobble.a && now < EV.wobble.b ? 7 * Math.sin((now - EV.wobble.a) * TAU * 1.4) * win(now, EV.wobble.a, EV.wobble.b, 0.4) : 0;
  const gx = kv([[0, 540], [EV.grab - 0.4, 540], [EV.grab, 480], [50.6, 480], [52.6, 600], [88, 600]], now, 0.6);
  const heartBeat = now >= EV.heart.a && now < EV.heart.b ? 1 + 0.35 * Math.abs(Math.sin((now - EV.heart.a) * TAU * 1.6)) : 0;
  const galihStanding = !sits && now < 88;
  const galihBench = now >= 88 && now < 96;
  const benchUp = clamp01((now - EV.stand2) / 0.6);
  const adikIn = now >= 88 && now < 96;
  const adikStand = clamp01((now - EV.stand2) / 0.6);
  const adikX = kv([[88, CHAIR.x], [EV.stand2 + 0.4, CHAIR.x], [97.0, 330]], now, 1.0);
  const opaHop = now >= EV.laugh && now < EV.laugh + 1.6 ? Math.abs(Math.sin((now - EV.laugh) * TAU * 1.5)) * 12 : 0;
  const capeOn = now < EV.cape + 0.5;

  // vision going dark (screen space, round Galih's head)
  const dark = now < EV.dark.a ? 0 : now < EV.dark.peak ? sm(clamp01((now - EV.dark.a) / (EV.dark.peak - EV.dark.a))) : now < 48.6 ? 1 : 1 - sm(clamp01((now - 48.6) / (EV.dark.b - 48.6)));
  const headW = { x: gx, y: FY - 0.62 * 96 - 0.95 * 96 - 0.76 * 96 };
  const headS = { x: W / 2 + (headW.x - cam.x) * cam.z, y: H / 2 + (headW.y - cam.y) * cam.z };
  const hole = 900 - 600 * dark;

  // hair clumps falling while Laras cuts (aturan to cukur)
  const hair = now > 5 && now < 39.6 ? Array.from({ length: 6 }, (_, i) => { const k = (amb * 50 + i / 6) % 1; return { x: CHAIR.x - 110 + i * 44 + 20 * Math.sin(k * TAU + i), y: 1180 + k * 300, o: 1 - k }; }) : [];

  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <defs><filter id="whip" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation={`${60 * whip} 0`} /></filter></defs>
      <rect width={W} height={H} fill={G1} />
      <g transform={tx} filter={whip > 0.02 ? "url(#whip)" : undefined}>
        {inShop && (
          <g>
            <Shop amb={amb} spin={spin} poleBright={dive} />
            {/* Opa Hendra on the waiting bench, with his newspaper and his stick */}
            {now < 88 && (
              <g transform={`translate(${CAST.opa.x} ${1355 - opaHop})`}>
                <g transform={`translate(${-0.9 * CAST.opa.u} ${-0.2 * CAST.opa.u}) rotate(8)`}><Stick u={CAST.opa.u} /></g>
                <Sit u={CAST.opa.u} L={LOOKS.opa} expr={pick(OPA_EX, now)} open={open(4.1)} shin={FY - 1355} la={now >= 28 && now < 33.8 ? 20 : 70} ra={now >= 28 && now < 33.8 ? 160 : 110} />
                {now >= 28 && now < 34.2 && <g opacity={1 - clamp01((now - 33.8) / 0.4)} transform={`translate(0 ${-0.55 * CAST.opa.u})`}>
                  <rect x={-0.85 * CAST.opa.u} y={-0.4 * CAST.opa.u} width={1.7 * CAST.opa.u} height={0.95 * CAST.opa.u} rx={6} fill={WHITE} />
                  <rect x={0} y={-0.4 * CAST.opa.u} width={0.85 * CAST.opa.u} height={0.95 * CAST.opa.u} fill={G3} opacity={0.35} />
                  {[0, 1, 2, 3].map((i) => <rect key={i} x={-0.75 * CAST.opa.u} y={(-0.28 + i * 0.2) * CAST.opa.u} width={(i ? 0.6 : 1.4) * CAST.opa.u} height={0.08 * CAST.opa.u} fill={G2} />)}
                </g>}
              </g>
            )}
            {/* Galih on the bench next week */}
            {galihBench && (benchUp < 1
              ? <g transform={`translate(880 1355)`}><Sit u={CAST.galih.u} L={LOOKS.galih} expr={pick(GALIH_EX, now)} open={open(3.5)} shin={FY - 1355} la={kv(GALIH_LA, now, 0.12)} ra={110} /></g>
              : <g transform={`translate(880 ${FY})`}><Stand u={CAST.galih.u} L={LOOKS.galih} expr="happy" la={100} ra={80} open={open(3.5)} /></g>)}
            {/* Kak Laras, standing beside the chair */}
            <g transform={`translate(${CAST.laras.x} ${FY})`}>
              <Stand u={CAST.laras.u} L={LOOKS.laras} expr={pick(LARAS_EX, now)} la={kv(LARAS_LA, now)} ra={kv(LARAS_RA, now, 0.18)} open={open(3.9)}
                tilt={now >= 24.6 && now < 26.4 ? -8 : 0}
                rh={(now > 5.4 && now < 13.8) || (now > 28.4 && now < 39.6) ? <Clipper u={CAST.laras.u} buzz={3 * Math.sin(now * 90)} /> : undefined} />
            </g>
            {/* the hook layer: plain blue over the shop, the chair stays on top */}
            <rect x={-3000} y={-3000} width={9000} height={9000} fill={STEAM} opacity={hook} />
            <Chair />
            {/* who sits in the chair */}
            {sits && now < 96 && (
              <g transform={`translate(${CHAIR.x} ${CHAIR.seat})`} opacity={1 - hook}>
                <Sit u={CAST.galih.u} L={LOOKS.galih} expr={pick(GALIH_EX, now)} open={now > 30 && now < 37 ? 0.45 : open(3.5)} shin={CHAIR.foot - CHAIR.seat} cape={capeOn && capeOff < 0.01}
                  rh={now >= EV.phone && now < 26 ? <Phone u={CAST.galih.u} /> : undefined} />
              </g>
            )}
            {capeOn && capeOff > 0 && capeOff < 1 && (
              <g transform={`translate(${CHAIR.x + 260 * capeOff} ${CHAIR.seat - 140 - 220 * capeOff}) rotate(${40 * capeOff})`} opacity={1 - capeOff}>
                <path d="M -60 -40 L 60 -40 L 140 120 L -140 120 Z" fill={WHITE} /><path d="M 0 -40 L 60 -40 L 140 120 L 20 120 Z" fill={G3} opacity={0.3} />
              </g>
            )}
            {adikIn && (adikStand < 1
              ? <g transform={`translate(${CHAIR.x} ${CHAIR.seat})`}><Sit u={CAST.adik.u} L={LOOKS.adik} expr={pick(ADIK_EX, now)} open={open(3.2)} shin={CHAIR.foot - CHAIR.seat} la={kv([[88, 70], [94.2, 20], [94.4, 40], [94.65, 20], [94.9, 40], [95.15, 20], [95.4, 40], [95.8, 70]], now, 0.12)} /></g>
              : null)}
            {now >= EV.stand2 && now < 99 && adikStand >= 1 && (
              <g transform={`translate(${adikX} ${FY})`} opacity={1 - hook}><Stand u={CAST.adik.u} L={LOOKS.adik} expr="happy" la={110} ra={-30} open={open(3.2)} /></g>
            )}
            {galihStanding && (
              <g transform={`translate(${gx} ${FY - jump})`}>
                <Stand u={CAST.galih.u} L={LOOKS.galih} expr={pick(GALIH_EX, now)} la={kv(GALIH_LA, now, 0.25)} ra={kv(GALIH_RA, now, 0.25)} open={open(3.5)} wob={wob} squat={win(now, EV.wobble.a, EV.wobble.b, 0.5) * 0.5} heart={heartBeat}
                  tilt={now >= EV.bengong && now < 59 ? 10 : 0} />
                {now >= EV.bengong && now < 59 && <text x={70} y={-360} fontSize={90} fill={BLACK} style={bold(800)} opacity={pop(now, EV.bengong)}>?</text>}
              </g>
            )}
            {hair.map((h, i) => <ellipse key={i} cx={h.x} cy={h.y} rx={10} ry={5} fill={G1} opacity={h.o * (1 - hook)} transform={`rotate(${i * 30} ${h.x} ${h.y})`} />)}
            <Count x={CHAIR.x - 150} y={1180} at={EV.taps} now={now} />
            <Count x={CHAIR.x} y={1040} at={EV.taps2} now={now} />
            <Bubble x={CAST.laras.x + 120} y={1030} text="Biar potongannya awet!" a={EV.awet.a} b={EV.awet.b} now={now} tail={-60} />
            <Bubble x={640} y={1000} text="Kak, hitungan itu cuma mitos!" a={EV.bubbleG.a} b={EV.bubbleG.b} now={now} tail={-40} />
            <Bubble x={CAST.laras.x + 90} y={1030} text="Coba saja." a={EV.bubbleL.a} b={EV.bubbleL.b} now={now} tail={-30} />
            <Bubble x={CAST.opa.x - 120} y={1080} text="Makanya dihitung, Nak." a={EV.bubbleO.a} b={EV.bubbleO.b} now={now} tail={60} />
            <Tag x={760} y={1430} text="kaki diam" a={EV.legs} b={EV.legs + 2.4} now={now} fs={38} />
          </g>
        )}
        {inBody && <g transform={`translate(${PLACE.body} 0)`}><PlaceBody now={now} amb={amb} />
          <Tag x={300} y={1080} text="½–1 liter darah" a={EV.liter.a} b={EV.liter.b} now={now} />
          <Tag x={640} y={680} text="ke otak berkurang" a={EV.otak.a} b={EV.otak.b} now={now} fs={42} dark />
        </g>}
        {inSens && <g transform={`translate(${PLACE.sens} 0)`}><PlaceSens now={now} amb={amb} />
          <Tag x={300} y={640} text="sensor tekanan" a={EV.sens[0]} b={78.6} now={now} fs={42} />
          <Tag x={720} y={1100} text="jantung dipacu" a={EV.fast} b={83.4} now={now} fs={40} dark />
          <Tag x={220} y={1095} text="pembuluh kaki" a={EV.squeeze - 0.6} b={86.0} now={now} fs={36} />
          <Tag x={740} y={1360} text="beberapa detik" a={EV.wait.a} b={EV.wait.b} now={now} fs={36} dark />
        </g>}
      </g>
      {/* the vision goes dark round Galih's head, with sparkles */}
      {dark > 0 && <path fillRule="evenodd" d={`M 0 0 H ${W} V ${H} H 0 Z M ${headS.x - hole} ${headS.y} a ${hole} ${hole} 0 1 0 ${2 * hole} 0 a ${hole} ${hole} 0 1 0 ${-2 * hole} 0 Z`} fill={BLACK} opacity={0.88 * dark} />}
      <Sparkles now={now} x={headS.x} y={headS.y} />
      <Timer now={now} />
      <Tag x={540} y={1330} text="beberapa detik" a={EV.detik.a} b={EV.detik.b} now={now} />
      <Tag x={540} y={1330} text="bukan buat rambut" a={EV.scissors.a} b={61.4} now={now} />
      <Tag x={540} y={1330} text="tapi buat jantung" a={61.6} b={62.4} now={now} dark />
      <Tag x={540} y={1330} text="seminggu kemudian" a={EV.week.a} b={EV.week.b} now={now} dark />
      {(hookBeat || outro) && <HookText now={now} />}
      {sting && <StingMark slug="kenapa-pusing-saat-berdiri-tib" t={t} clock={now} />}
      {!hookBeat && !sting && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} onDark={onDark || dark > 0.5} />}
      {!hookBeat && !sting && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
