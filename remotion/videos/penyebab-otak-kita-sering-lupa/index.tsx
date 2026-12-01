/* Masuk ruangan lupa tujuan: salahkan pintunya? — look 2d (B28), 60 s. A made-up everyday scene (Mbak Wulan wants the scissors and forgets in the kitchen) carried by one researched fact: the
   doorway effect (Radvansky and colleagues, Notre Dame 2011): a doorway is an event boundary, so what was in mind in the old room is harder to reach; a 2021 replication did not find it.
   Places (B73, B75): the house (a living room, a doorway in the dividing wall, a kitchen), the test lab (two lanes: the same distance in one room and through a door, then an imagined walk) and
   the inside of the head (a profile and a film strip of memory scenes that slides when the door is passed). The cast is drawn for THIS video only (ian 2026-11-29): rounded-square heads on
   bean bodies, a bob and a cardigan, a beanie, an afro puff with a headband, glasses. Hook (B44): a plain soft orange frame, the doorway at 70 % of the width with a "?" in its opening; as the camera comes out the doorway
   shrinks into the dividing wall, and it grows back for the loop (B41). The turn (signature, B71 c): the old frame of the film strip goes grey while the scissors in it stay lit.
   Real shapes (B27.16): a door frame is a tall rectangle with a threshold; a film strip has perforations; scissors cross at a pivot with two finger rings. Ambient motion runs on the loop clock (B29). */
import React from "react";
import { BLACK, CaptionLayer, FONT_BOLD, G1, G2, G4, HOT1, SAFE, StoryVideo, TopText, WHITE, YELLOW, blinkClosed, clamp01, loopClock, springAt, type SceneProps, type StoryT } from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BUBBLE, CARDS, FY, PLACE, U, ambTime, camAt, heroPose, hookAt, through, walking, WULAN_X } from "./plan.ts";
import { Door, LOOKS, Mate, Cloud, Phone, Scissors, handOf, poseAt, type ArmKey } from "./people.tsx";
import { Head, House, Lab } from "./places.tsx";
import { StingMark } from "../../src/components/StingMark.tsx";

export const story = storyJson as unknown as StoryT;

const W = 1080, H = 1920;
const KICKER: Record<string, string> = { niat: "LIMA LANGKAH", uji: "UJI COBA", jarak: "JARAKNYA SAMA", adegan: "DI DALAM KEPALA", jawab: "JAWABANNYA", ragu: "TAPI...", trik: "COBA INI" };
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));

const WULAN: ArmKey[] = [[0, "idle", "calm"], [6.4, "idle", "sure"], [10.0, "think", "blank"], [43.8, "shrug", "puzzled"], [45.6, "idle", "puzzled"], [48.6, "idle", "calm"], [50.4, "point", "sure"], [53.4, "phone", "happy"]];

const Card: React.FC<{ y: number; title: string; sub: string; a: number; out: number; now: number }> = ({ y, title, sub, a, out, now }) => {
  const p = springAt(now, a, true), o = 1 - clamp01((now - out) / 0.4);
  if (now < a || o <= 0) return null;
  return (
    <g transform={`translate(540 ${y + 68}) scale(${Math.max(0, p)}) translate(-540 ${-(y + 68)})`} opacity={o}>
      <rect x={SAFE.left} y={y} width={SAFE.right - SAFE.left} height={136} rx={38} fill={WHITE} />
      <rect x={SAFE.left + 28} y={y + 24} width={14} height={88} rx={7} fill={YELLOW} />
      <text x={SAFE.left + 68} y={y + 66} fontSize={50} fill={BLACK} style={bold(700)}>{title}</text>
      <text x={SAFE.left + 68} y={y + 112} fontSize={36} fill={G1} style={bold(600)}>{sub}</text>
    </g>
  );
};

/** The hook claim at frame 0: a black box per line, the key word yellow, in the top third; the last 0.5 s of the outro brings it back (B41: the loop). */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 59.4) / 0.4) : 1 - clamp01((now - 2.7) / 0.3);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [["Masuk dapur,", false], ["lupa!", true]];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={250 + i * 168} width={ln.length * 66 + 70} height={148} rx={26} fill={BLACK} />
          <text x={SAFE.left + 35} y={250 + i * 168 + 108} fontSize={120} fill={key ? YELLOW : WHITE} style={bold(800)}>{ln}</text>
        </g>
      ))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story } = props, now = props.clock;
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 60) / 60;
  const cam = camAt(now), hook = hookAt(now), hp = heroPose(hook), wx = through(WULAN_X, now);
  const sting = beat.kind === "sting", outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const blink = blinkClosed(tw, 3.4) > 0.3 ? 0.15 : 1;
  const wk = walking(now) ? 1 : 0, phase = (wx / 128) * Math.PI, p = poseAt(WULAN, now), back = now > 45.6 && now < 48.6;
  const hand = handOf(U, LOOKS.wulan.wf, p.ra);
  const showLab = now > 9.8 && now < 27.9, showHead = now > 26.3 && now < 43.9;
  const sc = pop(now, BUBBLE.scissors.a) * (1 - clamp01((now - BUBBLE.scissors.b) / 0.2)), qb = pop(now, BUBBLE.question.a) * (1 - clamp01((now - 43.4) / 0.3));
  const speak = win(now, BUBBLE.gunting.a, BUBBLE.gunting.b, 0.25), headY = FY - 3.9 * U;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill={G4} />
      <g transform={tx}>
        <House now={now} amb={amb} hook={hook} />
        {/* Mbak Wulan: the cloud over her head holds the scissors until the kitchen, then a "?" */}
        <g transform={`translate(${wx} ${FY})`}>
          <Mate look={LOOKS.wulan} u={U} expr={p.expr} la={p.la} ra={p.ra} phase={phase} walk={wk} open={blink} flip={back}
            hold={now > 53.8 ? <g transform={`translate(${hand[0]} ${hand[1] - 40}) rotate(8)`}><Phone s={1.5} /></g> : undefined} />
        </g>
        {sc > 0.01 && <g transform={`translate(${wx + 90} ${headY - 150}) scale(${0.9 * sc})`}><Cloud tx={-90} ty={170}><Scissors glow={0.6 + 0.4 * Math.sin(amb * Math.PI * 2 * 12)} /></Cloud></g>}
        {qb > 0.01 && <g transform={`translate(${wx + 90} ${headY - 150}) scale(${0.9 * qb})`}><Cloud tx={-90} ty={170}><text y={34} fontSize={110} fill={G2} textAnchor="middle" style={bold(800)}>?</text></Cloud></g>}
        {speak > 0.01 && (
          <g transform={`translate(${wx + 40} ${headY - 90}) scale(${speak})`}>
            <path d="M -30 38 L -50 90 L 14 38 Z" fill={WHITE} /><rect x={-160} y={-40} width={320} height={84} rx={42} fill={WHITE} />
            <text y={20} fontSize={50} fill={BLACK} textAnchor="middle" style={bold(800)}>"Gunting!"</text>
          </g>
        )}
        {showLab && <g transform={`translate(${PLACE.lab} 0)`}><Lab now={now} amb={amb} blink={blink} /></g>}
        {showHead && <g transform={`translate(${PLACE.head} 0)`}><Head now={now} amb={amb} blink={blink} /></g>}
        <rect x={-3000} y={-3000} width={9000} height={9000} fill={HOT1} opacity={hook} />
        {/* the hero: the doorway, big on the plain frame; it shrinks into the dividing wall of the house and grows back for the loop */}
        <g transform={`translate(${hp.x} ${hp.y}) scale(${hp.s})`} opacity={hook > 0 ? 1 : 0}><Door q={hook > 0.5 ? 1 : hook * 2} /></g>
      </g>
      <Card y={1260} title="5 langkah, 1 pintu" sub="niatnya hilang" a={CARDS.langkah.a} out={CARDS.langkah.out} now={now} />
      <Card y={1310} title="Notre Dame, 2011" sub="jalan sambil membawa benda" a={CARDS.nd.a} out={CARDS.nd.out} now={now} />
      <Card y={1310} title="Jarak sama" sub="bedanya cuma ada pintu" a={CARDS.sama.a} out={CARDS.sama.out} now={now} />
      <Card y={1310} title="Cuma membayangkan" sub="lupanya tetap naik" a={CARDS.bayang.a} out={CARDS.bayang.out} now={now} />
      <Card y={1340} title="Pintu = batas adegan" sub="satu ditutup, satu dibuka" a={CARDS.adegan.a} out={CARDS.adegan.out} now={now} />
      <Card y={1340} title="Niat tertinggal" sub="di adegan yang lama" a={CARDS.efek.a} out={CARDS.efek.out} now={now} />
      <Card y={1260} title="Studi 2021" sub="tidak menemukan efeknya" a={CARDS.studi.a} out={CARDS.studi.out} now={now} />
      <Card y={1260} title="Ucapkan tujuanmu" sub="sebelum lewat pintu" a={CARDS.ucap.a} out={CARDS.ucap.out} now={now} />
      <Card y={1260} title="Catat di hape" sub="sebelum pindah ruangan" a={CARDS.catat.a} out={CARDS.catat.out} now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {sting && <StingMark slug="penyebab-otak-kita-sering-lupa" t={t} clock={now} />}
      {!hookBeat && !sting && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !sting && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
