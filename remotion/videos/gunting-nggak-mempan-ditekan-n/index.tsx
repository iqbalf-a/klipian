import React from "react";
import { CaptionLayer, StoryVideo, TopText, type SceneProps, type StoryT } from "../../src/design/index.ts";
import { D1, K, S1, W, Y, bold, box, dot, line, many, tr } from "./art.tsx";
import { hall, tips } from "./depan.tsx";
import { bite, far, near, openFor } from "./gunting.tsx";
import { alas, hookWork, mat, steel } from "./meja.tsx";
import { type Cam, FLAT, camAt, camTr, ease, edgeState, flatState, frontState, keys, makePlan, pulse } from "./plan.ts";
import { fingersNear, palmFar, thumbNear } from "./tangan.tsx";
import { EDGE, board, driver, onEdge, shove, tag, tipGap } from "./tepi.tsx";
import json from "./story.json";
export const story = json as unknown as StoryT;
const p = makePlan(story), { T, starts } = p;
const view = (c: Cam, x: number, y: number) => [540 + (x - c.x) * c.z, 960 + (y - c.y) * c.z] as const;

const hookText = (o: number) => <g opacity={o}>
  {box(96, 164, 888, 150, 30, K)}{bold(540, 283, 124, "Nggak diasah,")}
  {box(146, 330, 788, 150, 30, K)}{bold(540, 449, 124, "motong lagi?", Y)}
</g>;

/* ---- the places: each draws itself for a time, in the whole frame ---- */
function opening(t: number) {
  const h = p.hookClock(t), cam = camAt(h, [[-0.72, 470, 1000, 1.12], [0, 540, 960, 1], [1.2, 520, 968, 1.03], [T.kejepit + 0.2, 470, 1000, 1.12], [starts[1] + 0.3, 480, 990, 1.09]]);
  return <g><g transform={camTr(cam)}>{steel(h)}</g><g transform={camTr(cam)}>{hookWork(p, t)}</g></g>;
}
const matCam = (t: number): Cam => t < T.potong + 1.5 || t > T.lalu - 1
  ? camAt(t, [[starts[1], 480, 990, 1.09], [T.tumpulKah, 470, 1080, 1.2], [T.jangan, 480, 1070, 1.16], [T.diasah + 0.3, 560, 1030, 1.02], [T.tanganKanan, 610, 1040, 0.92], [T.jempol, 620, 1050, 0.94],
    [T.tuh - 0.3, 620, 1050, 0.92], [T.potong - 0.1, 520, 1070, 1.02], [T.potong + 0.5, 480, 1090, 1.1], [T.potong + 1.5, 540, 1090, 1.02],
    [T.lalu - 0.2, 470, 1060, 1.06], [T.cobaLagi + 0.4, 440, 1080, 1.14], [starts[9], 500, 1050, 1.0]])
  : camAt(t, [[T.padahal + 0.3, 540, 1090, 1.02], [T.diasahTadi, 640, 1180, 1.12], [T.kok - 0.05, 640, 1180, 1.14], [T.kok + 0.5, 420, 1110, 1.12], [starts[4], 300, 1090, 1.3]]);
function flat(t: number) {
  const s = ease(t, T.coba - 0.3, T.tanganKanan - 0.02) * (1 - ease(t, T.padahal - 0.1, T.padahal + 0.55)), squeeze = t > T.potong ? 1 : 0.4, gone = `translate(${820 * (1 - s)} ${300 * (1 - s)})`;
  const a = handOpen(t), c = matCam(t), swing = pulse(t, T.janganSampai, T.janganSampai + 0.25, T.seret + 0.3, T.seret + 0.5);
  return <g><g transform={camTr(c)}>{alas(p, t, s > 0.01 ? {
    under: <g transform={gone}>{palmFar(a)}</g>,
    over: <g transform={gone}><g transform={`rotate(${a})`}>{fingersNear(squeeze)}</g><g transform={`rotate(${-a})`}>{thumbNear()}</g></g>,
  } : undefined)}
    {swing > 0.01 && <g opacity={swing} transform={tr(FLAT.x, FLAT.y, FLAT.s)}>{line("M-598 -150 A620 620 0 0 0 -598 150", Y, 13)}{line("M-566 -164 L-596 -156 L-578 -190", Y, 13)}{line("M-566 164 L-596 156 L-578 190", Y, 13)}</g>}
  </g></g>;
}
const handOpen = (t: number) => flatState(p, t).open;

const edgeCam = (t: number): Cam => t < T.padahal ? camAt(t, [[T.jempol - 0.3, 580, 980, 0.92], [T.tuh - 0.3, 574, 990, 0.97]])
  : t < starts[7] - 0.3 ? camAt(t, [[starts[6] - 0.2, 580, 980, 0.92], [T.kedua - 0.1, 574, 990, 0.96], [T.menekan, 300, 1024, 1.66], [T.hilang, 210, 1028, 1.9]])
  : t < starts[8] - 0.4 ? camAt(t, [[starts[7] - 0.3, 580, 1060, 0.92], [T.bilah - 0.1, 574, 1050, 0.96], [T.renggang, 290, 1036, 1.7], [T.makanya, 280, 1034, 1.76]])
  : camAt(t, [[starts[8] - 0.3, 540, 1120, 0.96], [T.ditekan + 0.3, 480, 1190, 1.06], [T.kencang, 470, 1186, 1.08], [T.sedikit, 420, 1172, 1.14], [T.lalu, 410, 1160, 1.16]]);
function edge(t: number) {
  const s = edgeState(p, t), c = edgeCam(t), tight = { thumb: s.thumb, grip: s.grip, loose: s.loose, hand: { side: s.side, in: s.hand }, screwTurn: s.turn };
  const first = t < T.padahal, second = !first && t < starts[7] - 0.3, left = t >= starts[7] - 0.3 && t < starts[8] - 0.4, fixing = t >= starts[8] - 0.4;
  const down = first ? pulse(t, T.dorong - 0.05, T.dorong + 0.3, T.tuh, T.tuh + 0.2) : second ? pulse(t, T.dorong2, T.dorong2 + 0.3, T.kedua, T.kedua + 0.25) : 0;
  const up = first ? pulse(t, T.tarik - 0.2, T.tarik + 0.15, T.tuh, T.tuh + 0.2) : second ? pulse(t, T.tarik2, T.tarik2 + 0.3, T.kedua, T.kedua + 0.25) : 0;
  const flip = left ? pulse(t, T.arah + 0.1, T.kebalik + 0.1, T.bilah, T.bilah + 0.2) : 0;
  const inn = fixing ? ease(t, T.ditekan - 0.1, T.ditekan + 0.42) : 0, [tx, ty] = view(c, EDGE.x - 524 * EDGE.s, EDGE.y), g = tipGap(tight) * EDGE.s * c.z;
  const gapMark = left ? pulse(t, T.bilah + 0.3, T.bilah + 0.6, T.makanya - 0.2, T.makanya) : second ? pulse(t, T.menekan - 0.34, T.menekan - 0.06, T.hilang - 0.45, T.hilang - 0.3) : fixing ? pulse(t, T.kencang, T.kencang + 0.3, T.lalu - 0.25, T.lalu - 0.05) : 0;
  return <g><g transform={camTr(c)}>{board(t)}
    <g transform={tr(EDGE.x, EDGE.y, EDGE.s)}>{onEdge(tight)}
      {inn > 0.01 && driver(s.turn, 92 + 9 * s.loose + 760 * (1 - inn))}
      {shove(424, 168, 1, down, "jempol", Math.sin(t * 9))}{shove(330, -318, -1, up, "jari", Math.sin(t * 9 + 1))}
      {left && <>{shove(424, -168, -1, flip, "jempol", Math.sin(t * 9))}{shove(330, 318, 1, flip, "jari", Math.sin(t * 9 + 1))}</>}
    </g></g>
    {gapMark > 0.01 && <g opacity={gapMark}>{line(`M${tx + 8} ${ty - g / 2 - 92} V${ty - g / 2 - 34}`, Y, 11)}{line(`M${tx - 12} ${ty - g / 2 - 56} L${tx + 8} ${ty - g / 2 - 34} L${tx + 28} ${ty - g / 2 - 56}`, Y, 11)}
      {line(`M${tx + 8} ${ty + g / 2 + 92} V${ty + g / 2 + 34}`, Y, 11)}{line(`M${tx - 12} ${ty + g / 2 + 56} L${tx + 8} ${ty + g / 2 + 34} L${tx + 28} ${ty + g / 2 + 56}`, Y, 11)}</g>}
  </g>;
}

const frontCam = (t: number): Cam => t < starts[6] ? camAt(t, [[T.lihat - 0.4, 0, 20, 1.1], [T.depan + 0.3, 0, 0, 1.12], [T.celah, 0, 0, 1.42], [T.kertas, 0, 0, 1.36], [T.nekuk + 0.5, 0, 0, 1.3], [T.nyelip + 0.5, 0, 10, 1.46], [starts[5], 0, 10, 1.48]])
  : t < starts[8] ? camAt(t, [[T.hilang - 0.4, 0, 0, 1.26], [T.hilang2, 0, 0, 1.3], [T.putus - 0.1, 0, 0, 1.52], [T.putusEnd + 0.4, 0, 0, 1.36]])
  : camAt(t, [[T.sudah - 0.3, 0, 0, 1.2], [T.kejepit2, 0, 0, 1.34], [T.nah - 0.1, 0, 10, 1.36], [T.nah + 0.75, -10, 30, 1.68], [T.akhir, -10, 30, 1.74]]);
const frontTr = (c: Cam) => `translate(540 1010) scale(${c.z}) translate(${-c.x} ${-c.y})`;
function front(t: number) {
  const f = frontState(p, t), c = frontCam(t), g = f.gap / 2, show = t < starts[6] ? pulse(t, T.antara, T.antara + 0.35, T.kertas - 0.1, T.kertas + 0.15) : 0;
  const name = pulse(t, T.celah - 0.06, T.celah + 0.2, T.kertas - 0.1, T.kertas + 0.15), worn = ease(t, T.baru - 0.1, T.baru + 0.3) * (t > starts[9] ? 1 : 0), y0 = 1010 - c.y * c.z;
  return <g>{hall(t, f.lean)}<g transform={frontTr(c)}>{tips("t", f)}
    {worn > 0.01 && <g opacity={worn}><path d={`M-62 ${f.over - 66} L0 ${f.over} V${f.over - 92}`} fill={Y} fillOpacity={0.28} stroke={Y} strokeWidth={6} strokeDasharray="12 10" strokeLinecap="round" strokeDashoffset={-t * 30} /></g>}
  </g>
    {show > 0.01 && <g opacity={show}>{many(2, (i) => <path key={i} d={`M${540 + (i ? g : -g) * c.z} ${y0 - 250} V${y0 + 250}`} stroke={Y} strokeWidth={6} strokeDasharray="16 15" strokeDashoffset={-t * 46} fill="none" />)}</g>}
    {name > 0.01 && <g opacity={name}>{line(`M${540 - g * c.z + 12} ${y0} H${540 + g * c.z - 12}`, Y, 10)}{many(2, (i) => line(`M${540 + (i ? 1 : -1) * (g * c.z - 30)} ${y0 - 18} L${540 + (i ? 1 : -1) * (g * c.z - 10)} ${y0} L${540 + (i ? 1 : -1) * (g * c.z - 30)} ${y0 + 18}`, Y, 10))}
      {line(`M540 ${y0 + 22} V${y0 + 196} H430`, W, 5)}{tag(332, y0 + 196, "celah")}</g>}
  </g>;
}

/** two hands, one pair of blades: the same bite side by side */
function pair(t: number) {
  const k = keys(t, [[T.makanya - 0.1, -60], [T.makanya + 0.5, -24], [T.bandel - 0.1, 0], [T.bandel + 0.22, 110], [T.kidalEnd + 0.4, 124]]), slip = keys(t, [[T.makanya - 0.1, -60], [T.makanya + 0.5, -24], [T.bandel - 0.1, 0], [T.bandel + 0.3, 150], [T.kidal, 150], [T.kidal + 0.3, 182]]);
  return <g>{hall(t, 0, false)}
    {many(2, (i) => <g key={i}><clipPath id={`pr${i}`}><rect x={i * 542} y={0} width={538} height={1920} /></clipPath><g clipPath={`url(#pr${i})`}>
      {box(i * 542, 0, 538, 1920, 0, D1, i ? 0 : 0.55)}
      <g transform={`translate(${269 + i * 542} 1030) scale(0.94)`}>{tips(`p${i}`, i ? { gap: 128, over: slip, split: 0, dull: 0, sheet: 1, lean: 0 } : { gap: 0, over: k, split: ease(t, T.bandel + 0.04, T.bandel + 0.3), dull: 0, sheet: 1, lean: 0 })}</g></g></g>)}
    {box(537, 0, 6, 1920, 0, S1, 0.9)}
    {tag(269, 560, "tangan kanan", ease(t, T.makanya, T.makanya + 0.25))}{tag(811, 560, "tangan kiri", ease(t, T.makanya + 0.1, T.makanya + 0.35))}
  </g>;
}

/** the two edges close up: the only place that cuts runs from the screw to the tips */
function crossing(t: number) {
  const open = t < T.memotong + 0.35 ? keys(t, [[T.gunting - 0.2, 6], [T.memotong + 0.1, 13], [T.memotong + 0.35, openFor(-92)]]) : openFor(keys(t, [[T.memotong + 0.35, -92], [T.bergeser, -236], [T.sentuh + 0.2, -452], [T.sentuhEnd - 0.1, -505]])), x = bite(open), on = ease(t, T.memotong + 0.2, T.memotong + 0.5), s = 1.5;
  const cx = keys(t, [[T.gunting - 0.2, 330], [T.memotong + 0.3, 400], [T.bergeser, 330], [T.sentuh + 0.2, 236], [T.sentuhEnd - 0.1, 224]]), z = s + 0.42 * ease(t, T.bergeser, T.sentuhEnd);
  const put = `translate(540 1040) scale(${z}) translate(${-cx} ${-FLAT.y})`, hit = ease(t, T.sentuh, T.sentuh + 0.3);
  return <g><g transform={put}>{mat(t)}<g transform={tr(FLAT.x, FLAT.y, FLAT.s)}>{far("x", open)}{near("x", open)}
    {on > 0.01 && <g transform={`translate(${x} 0)`} opacity={on}>{many(2, (i) => { const k = (t * 1.25 + i * 0.5) % 1; return <circle key={i} cx={0} cy={0} r={20 + 58 * k} fill="none" stroke={Y} strokeWidth={7} opacity={1 - k} />; })}{dot(0, 0, 15 + 7 * hit, Y)}{dot(-3, -4, 6 + 3 * hit, W)}</g>}
  </g></g></g>;
}

/* ---- the joins: over the edge (tilt), in through the tips (dive), back out (rise), along (pan) ---- */
type Join = "cut" | "wipe" | "tilt" | "untilt" | "dive" | "rise" | "pan";
const SEG: { at: number; draw: (t: number) => React.ReactNode; how: Join; dur: number }[] = [
  { at: 0, draw: opening, how: "cut", dur: 0 },
  { at: starts[1], draw: flat, how: "wipe", dur: 0.4 },
  { at: T.jempol - 0.24, draw: edge, how: "tilt", dur: 0.34 },
  { at: T.tuh - 0.34, draw: flat, how: "untilt", dur: 0.34 },
  { at: starts[4] - 0.34, draw: front, how: "dive", dur: 0.5 },
  { at: starts[5] - 0.14, draw: crossing, how: "pan", dur: 0.34 },
  { at: starts[6] - 0.04, draw: edge, how: "tilt", dur: 0.34 },
  { at: T.hilang - 0.42, draw: front, how: "dive", dur: 0.44 },
  { at: starts[7] - 0.16, draw: edge, how: "rise", dur: 0.44 },
  { at: T.makanya - 0.2, draw: pair, how: "pan", dur: 0.34 },
  { at: starts[8] - 0.2, draw: edge, how: "pan", dur: 0.34 },
  { at: T.lalu - 0.2, draw: flat, how: "untilt", dur: 0.34 },
  { at: starts[9] - 0.3, draw: front, how: "dive", dur: 0.44 },
  { at: p.outro - 0.3, draw: opening, how: "rise", dur: 0.46 },
];
const TIP = [104, 1040] as const, SLOT = 1010;
function picture(t: number) {
  const i = SEG.reduce((n, s, k) => (s.at <= t ? k : n), 0), s = SEG[i], prev = SEG[i - 1], k = s.dur ? ease(t, s.at, s.at + s.dur) : 1;
  if (k >= 1 || !prev) return s.draw(t);
  const move = (id: string, dx: number, node: React.ReactNode) => <g transform={`translate(${Math.round(dx)} 0)`}><clipPath id={id}><rect x={-2} y={0} width={1084} height={1920} /></clipPath><g clipPath={`url(#${id})`}>{node}</g></g>;
  if (s.how === "tilt" || s.how === "untilt") {                     // the scissors roll onto their edge: a slot opens along the blades
    const inn = s.how === "tilt" ? s : prev, base = s.how === "tilt" ? prev : s, q = s.how === "tilt" ? k : 1 - k, top = Math.round(SLOT * (1 - q)), bottom = Math.round(SLOT + (1920 - SLOT) * q);
    const flatten = (v: number) => `translate(0 ${SLOT}) scale(1 ${v}) translate(0 ${-SLOT})`;
    return <><g transform={flatten(1 - 0.3 * q)}>{base.draw(t)}</g><clipPath id="sl"><rect x={0} y={top} width={1080} height={Math.max(1, bottom - top)} /></clipPath><g clipPath="url(#sl)"><g transform={flatten(0.16 + 0.84 * q)}>{inn.draw(t)}</g></g>{q < 0.98 && box(0, top - 4, 1080, 8, 0, S1, 0.9 * (1 - q))}{q < 0.98 && box(0, bottom - 4, 1080, 8, 0, S1, 0.9 * (1 - q))}</>;
  }
  if (s.how === "pan") return <>{move("pa", -1080 * k, prev.draw(t))}{move("pb", 1080 * (1 - k), s.draw(t))}</>;
  if (s.how === "wipe") return <>{prev.draw(t)}<clipPath id="wp"><path d={`M-10 -10 H${-700 + 2500 * k} L${-1400 + 2500 * k} 1930 H-10Z`} /></clipPath><g clipPath="url(#wp)">{s.draw(t)}</g></>;
  const inward = s.how === "dive", q = inward ? k : 1 - k, out = inward ? prev : s, inn = inward ? s : prev, [x, y] = TIP;
  return <><g transform={`translate(${x} ${y}) scale(${1 + 2.6 * q * q}) translate(${-x} ${-y})`}>{out.draw(t)}</g>
    <clipPath id="dv"><circle cx={x + (540 - x) * q} cy={y + (960 - y) * q} r={1180 * q ** 1.4} /></clipPath><g clipPath="url(#dv)"><g transform={`translate(${x * (1 - q)} ${y * (1 - q)}) scale(${0.35 + 0.65 * q})`}>{inn.draw(t)}</g></g></>;
}

/** when each heading leaves (before a close-up fills its space) */
const LEAVE: Record<string, number> = { duga: T.diasah + 0.3, uji: T.tuh - 0.4, tanya: starts[4] - 0.4, celah: T.nekuk - 0.1, geser: starts[6] - 0.55, rapat: starts[7] - 0.3, kiri: T.makanya - 0.25, baut: T.lalu - 0.25, tumpul: T.akhir - 0.3 };
const ENTER: Record<string, number> = { rapat: T.hilang - 0.02, tumpul: T.nah };
function Scene({ beat, index, t }: SceneProps) {
  const now = starts[index] + t, loop = beat.kind === "outro", from = ENTER[beat.id] ?? starts[index] + 0.12;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920">
    {picture(now)}
    {index === 0 || loop ? hookText(loop ? ease(now, p.last - 0.5, p.last) : 1)
      : now >= from && <g opacity={1 - ease(now, LEAVE[beat.id] - 0.2, LEAVE[beat.id])}><TopText headline={beat.id !== "uji" ? beat.text : now < T.jari - 0.05 ? beat.text.split(", ")[0] : beat.text.split(", ")[1].replace(/^./, (c) => c.toUpperCase())} t={beat.id === "uji" && now >= T.jari - 0.05 ? now - T.jari + 0.05 : now - from} onDark /></g>}
    {index === 1 && now < starts[1] + 0.2 && hookText(1 - ease(now, starts[1], starts[1] + 0.18))}
    {index !== 0 && !loop && <CaptionLayer beat={beat} t={t} />}
  </svg>;
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (props) => <StoryVideo {...props} scene={Scene} />;
