import React from "react";
import { BLACK, CaptionLayer, StoryVideo, TopText, WHITE, YELLOW, type SceneProps, type StoryT } from "../../src/design/index.ts";
import { CAVITY_SHADE, COFFEE, COFFEE_LIGHT, G1, G2, G3, G4, HOT2, LAB } from "../../src/tokens.ts";
import json from "./story.json";
import { ease as e, lin, makePlan, topsOf } from "./plan.ts";
import { at, Back, box, brass, brassD, brassL, cam, denim, denimL, dot, feltD, feltL, leaf, leafD, leafL, line, mod, Pencil, pill, PITCH, PLASTIC, reps, Rows, Slider, steel, steelD, steelL, TAU, Walls, Weaves, wood, woodD, woodL, words } from "./zip.tsx";

export const story = json as unknown as StoryT;
const plan = makePlan(story), T = plan.T, TOPS = topsOf(T);
const lead = (x: number, y: number, x2: number, y2: number, s: string, o: number, key = false) => o > 0 && <g opacity={o}>{line(`M${x} ${y} L${x2} ${y2}`, WHITE, 6)}{dot(x2, y2, 11, WHITE)}{pill(x, y, s, 1, key)}</g>;
const decay = (t: number, a: number, k: number) => t < a ? 0 : Math.exp(-k * (t - a));
const tick = (x: number, y: number, o: number, s = 1) => o > 0 && <g transform={`translate(${x} ${y}) scale(${s * (.5 + .5 * o)})`} opacity={o}>{dot(0, 0, 34, YELLOW)}{line("M-15 1 L-4 13 L17 -12", BLACK, 9)}</g>;

// ------------------------------------------------------------------ place 1: the front of a denim jacket
/** What shows in the open V: the brushed lining, then the far half of the jacket. */
const lining = (ys: number) => <>{box(-1500, ys - 3000, 3000, 6000, 0, G1)}{reps(26, (i) => <>{box(-1300 + i * 104, ys - 3000, 40, 6000, 0, G2, .5)}{box(-1300, ys - 2900 + i * 208, 2600, 34, 0, G2, .4)}</>)}</>;
const rivet = (x: number, y: number) => <>{dot(x, y, 25, brassD)}{dot(x - 2, y - 2, 21, brass)}{dot(x - 5, y - 6, 10, brassL)}{dot(x, y, 4, brassD)}</>;
function jacket(ys: number, smear: (y: number, side: number) => number, rot: number, stretch = 1, extra?: React.ReactNode, wide = false) {
  return <>{lining(ys)}<Rows ys={ys} lo={ys - 1900} hi={ys + 1500} cloth="denim" smear={smear} wide={wide} />
    {[-1, 1].map((d) => <g key={d}>{line(`M${d * 380} 3000 V500 Q${d * 384} 430 ${d * 470} 420 H${d * 900}`, woodL, 7, 1, "26 13")}{line(`M${d * 408} 3000 V520 Q${d * 412} 456 ${d * 480} 448 H${d * 900}`, woodL, 7, 1, "26 13", 9)}{rivet(d * 395, 432)}</g>)}
    {extra}<g transform={`translate(0 ${ys})`}><Slider rot={rot} stretch={stretch} /></g></>;
}
const flakes = (x: number, y: number, t: number, on: number, n = 9) => on > 0 && reps(n, (i) => { const p = mod(t * 1.5 + i / n, 1); return <g transform={`translate(${x + (i % 2 ? 1 : -1) * (10 + p * (24 + i * 7))} ${y - 34 * p + 130 * p * p}) rotate(${i * 50 + 200 * p})`} opacity={on * (1 - p * p)}><path d="M-9 -3 L2 -6 L10 1 L-3 6Z" fill={i % 3 ? G2 : G3} /></g>; });
/** The pencil point running along one open row, just above the slider. */
const onRow = (side: number, s: number) => { const q = at(side, s, 18); return [q.x, q.y] as const; };

function hookScene(t: number) {
  const s = 300 + 82 * Math.sin(t * TAU * 1.25), [px, py] = onRow(1, s), jerk = 16 * decay(t, T.macet, 7) * Math.sin((t - T.macet) * 26), z = 1.36 + .05 * e(t, .1, 2.8);
  return <g transform={cam(20, -70, z, 540, 960)}>{jacket(-jerk, (y, d) => d > 0 && y < -170 && y > -430 ? .35 + .5 * e(t, 0, 2.4) : 0, 9 * Math.sin(t * 2.2) + jerk)}
    {flakes(px, py, t, 1)}<Pencil x={px} y={py} rot={118 + 3 * Math.sin(t * TAU * 1.25 + 1)} s={.74} /></g>;
}
/** The slider's place while the voice pulls, rubs and pulls again. */
const pull = (t: number) => -20 * e(t, T.uji + .05, T.uji + .2) * (1 - e(t, T.uji + .5, T.uji + .75)) - 24 * e(t, T.seret1 - .15, T.seret1) * (1 - e(t, T.seret1 + .5, T.seret1 + .7)) - 60 * e(t, T.eh, T.eh + .3) - 1500 * e(t, T.luncur - .12, T.lagi + .55);
function ujiScene(t: number) {
  const hold = t < T.usap ? 1 : 0, ys = pull(t) + hold * 5 * Math.sin(t * 70) * (decay(t, T.uji + .15, 3) + decay(t, T.seret1, 3)), v = (pull(t - .05) - pull(t + .05)) / .1;
  const s = 290 + 100 * Math.sin((t - T.usap) * TAU * 2.4), hop = e(t, T.gosok2 + .02, T.gosok2 + .2), [ax, ay] = onRow(-1, s), [bx, by] = onRow(1, s), away = e(t, T.eh - .22, T.eh + .12), come = e(t, T.usap - .4, T.usap);
  const px = ax + (bx - ax) * hop, py = ay + (by - ay) * hop - 50 * Math.sin(Math.PI * hop), up = e(t, T.uji - .25, T.uji + .05);
  const smear = (y: number, d: number) => y < -150 && y > -1700 ? .9 * (d < 0 ? e(t, T.usap + .05, T.gosok2 + .1) : e(t, T.gosok2 + .1, T.eh - .1)) * (y > -470 ? 1 : .55) : 0;
  const cy = -40 + pull(t - .1) * .93, tug = decay(t, T.uji + .12, 4) + decay(t, T.seret1, 4);
  return <g transform={cam(0, cy, 1.2 - .12 * e(t, T.luncur - .1, T.luncur + .4), 540, 1060)}>{jacket(ys, smear, 180 * up + 4 * Math.sin(t * 9) * (1 - Math.min(1, v / 400)), 1 + .05 * tug, undefined, true)}
    {tug > .05 && t < T.usap && [-1, 1].map((d) => reps(3, (i) => <g key={`${d}${i}`}>{line(`M${d * (196 + i * 4)} ${-70 + i * 62} l${d * (34 + 30 * tug)} ${-14 + i * 14}`, YELLOW, 9, Math.min(1, tug * 1.6))}</g>))}
    {v > 300 && reps(8, (i) => line(`M${(i % 2 ? 1 : -1) * (190 + i * 17)} ${ys + 190 + i % 3 * 40} v${Math.min(420, v * .16) * (.5 + i % 4 * .2)}`, WHITE, 7, .55))}
    {come > 0 && away < 1 && <>{flakes(px, py, t * 1.3, come * (1 - away), 11)}<Pencil x={px + 700 * (1 - come) + 900 * away} y={py + 500 * (1 - come) + 500 * away} rot={118 + 5 * Math.sin(t * 15)} s={.74} /></>}
  </g>;
}

// ------------------------------------------------------------------ place 2: a felt sewing pad with the zip on its own
const spool = (x: number, y: number, r: number, c: readonly [string, string, string]) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{box(-76, -104, 152, 34, 12, woodD)}{box(-76, -106, 152, 28, 12, woodL)}{box(-76, 74, 152, 34, 12, woodD)}{box(-76, 72, 152, 28, 12, wood)}{box(-60, -76, 120, 150, 10, c[1])}{box(-60, -76, 26, 150, 8, c[0])}{box(36, -76, 24, 150, 8, c[2])}{reps(9, (i) => line(`M-58 ${-66 + i * 16} L58 ${-60 + i * 16}`, c[2], 3, .7))}{dot(0, -92, 13, BLACK, .5)}</g>;
const button = (x: number, y: number, r: number, c: readonly [string, string, string]) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{dot(4, 6, 52, c[2])}{dot(0, 0, 52, c[1])}<circle r={42} fill="none" stroke={c[0]} strokeWidth={6} />{dot(0, 0, 30, c[2], .45)}{[-11, 11].map((a) => [-11, 11].map((b) => dot(a, b, 6.5, G1)))}{line("M-11 -11 L11 11 M11 -11 L-11 11", woodL, 5)}</g>;
const pin = (x: number, y: number, r: number, c: string) => <g transform={`translate(${x} ${y}) rotate(${r})`}>{line("M0 0 V120", steelD, 7)}{line("M-1 0 V116", steelL, 3)}{dot(0, 0, 18, c)}{dot(-6, -6, 6, WHITE, .9)}</g>;
function pad(t: number) {
  return <>{box(-1600, -1600, 4400, 5200, 0, feltD)}{box(-1600, -1600, 4400, 5200, 0, BLACK, .42)}{box(-1600, -1600, 4400, 5200, 0, "url(#felt-weave)")}
    {line("M-420 1290 C-200 1180 60 1420 300 1300 S760 1330 1500 1230", leafD, 7)}{line("M-420 1288 C-200 1178 60 1418 300 1298 S760 1328 1500 1228", leafL, 3)}
    <g transform={`rotate(${2 * Math.sin(t * 2)} 300 1300)`}>{line("M236 1330 L372 1262", steelD, 12)}{line("M236 1328 L372 1260", steelL, 6)}{line("M352 1270 l12 -6", G1, 4)}</g></>;
}
const LEAF = [leafL, leaf, leafD] as const, STEEL = [steelL, steel, steelD] as const, DARK = [G3, G2, G1] as const;
const props = (t: number) => <>{spool(176, 640, -14 + 3 * Math.sin(t * 1.7), LEAF)}{button(820, 1322, 20 * Math.sin(t * 1.3), DARK)}{button(938, 1236, 40, STEEL)}{pin(884, 566, 26 + 5 * Math.sin(t * 3), leaf)}{pin(964, 618, 58 + 4 * Math.sin(t * 2.4), G1)}{pin(150, 1290, -120, WHITE)}</>;
/** The zip lying across the pad: its up is the frame's right. */
const lying = (k: number, x: number, y: number, child: React.ReactNode) => <g transform={`translate(${x} ${y}) rotate(90) scale(${k})`}>{child}</g>;
function dugaScene(t: number) {
  const z = e(t, T.duga + .25, T.gigi + .1), bad = e(t, T.rusak - .12, T.rusak + .14) * (1 - e(t, T.padahal, T.padahal + .25)), run = lin(t, T.rapi - .1, T.uji - .25), pan = e(t, T.rapi, T.uji - .1);
  const cx = 540 - 40 * z + 250 * pan, jolt = 6 * Math.sin(t * 60) * decay(t, T.rusak, 5);
  const HURT: Record<string, [number, number]> = { "-1:4": [34, 26], "1:5": [-28, 40], "-1:6": [62, 60], "1:3": [18, 16] };
  return <><g transform={cam(cx + jolt, 960, 1 + 1.05 * z - .12 * pan, 540, 940)}>{pad(t)}{props(t)}
    {lying(1.28, 850, 960, <><Rows ys={0} lo={-220} hi={1250} cloth="tape" bent={(i, d) => { const h = HURT[`${d}:${i}`]; return h && bad > 0 ? { r: h[0] * bad, x: h[1] * bad, o: 1 } : null; }} />
      {bad > 0 && Object.keys(HURT).map((k) => { const [d, i] = k.split(":").map(Number); return <rect key={k} x={d > 0 ? -16 : -76} y={i * PITCH + (d > 0 ? 22 : 0) - 11} width={92} height={22} rx={5} fill="none" stroke={WHITE} strokeWidth={4} strokeDasharray="9 7" opacity={bad} />; })}
      {run > 0 && reps(21, (i) => { const at0 = 18 - i, y = at0 * PITCH + 10, o = lin(run * 21, i, i + .7) * (1 - lin(run * 21, i + 2.4, i + 4)); return o > 0 && <g>{box(-82, y - 21, 164, 42, 9, YELLOW, .5 * o)}{line(`M-104 ${y} h-26 M104 ${y} h26`, YELLOW, 9, o)}</g>; })}
      <Slider rot={-62 + 4 * Math.sin(t * 2.3)} /></>)}
  </g>{pill(520, 440, "patah?", bad)}{pill(540, 440, "rapi semua", e(t, T.semua - .1, T.semua + .15) * (1 - e(t, T.uji - .5, T.uji - .3)), true)}</>;
}
function tanyaScene(t: number) {
  const z = e(t, T.kok + .12, T.kepala + .16), o = 1 - e(t, T.kok + .05, T.kok + .3), bob = 5 * Math.sin(t * 2.6), show = (k: number) => e(t, T.tanya + .1 + k * .3, T.tanya + .35 + k * .3);
  return <g transform={cam(540, 960 - 28 * z, 1 + 2.6 * z * z, 540, 960 + 20 * z)}>{pad(t)}{spool(170, 1240, 12, DARK)}{button(912, 640, 30 * Math.sin(t), LEAF)}{button(182, 610, 15, STEEL)}{pin(902, 1240, 150 + 5 * Math.sin(t * 3), leaf)}
    <g transform={`translate(540 ${930 + bob}) scale(1.12)`}><Rows ys={0} lo={-420} hi={460} cloth="tape" smear={(y) => y < 220 ? .8 : 0} />{[-1, 1].map((d) => { const q = at(d, 412, 22); return <g key={d} transform={`translate(${q.x} ${q.y}) rotate(${d * 12})`}>{box(-34, -15, 68, 30, 8, brassD)}{box(-34, -15, 64, 23, 8, brass)}{box(-28, -11, 40, 5, 2, brassL)}</g>; })}{box(-46, 436, 92, 40, 9, brassD)}{box(-46, 436, 87, 32, 9, brass)}{box(-38, 441, 60, 6, 3, brassL)}<Slider rot={8 * Math.sin(t * 2.1)} /></g>
    {lead(250, 800, 440, 860, "kepala: sama", o * show(0), false)}{lead(866, 850, 700, 668, "gigi: sama", o * show(1), false)}{lead(250, 1060, 402, 1200, "kain: sama", o * show(2), false)}
  </g>;
}

// ------------------------------------------------------------------ place 3: inside the slider
const lab = (t: number) => <>{box(-2000, -2000, 5000, 6000, 0, LAB.slate)}{reps(44, (i) => <>{box(-2000, -1960 + i * 90, 5000, 3, 0, LAB.gridMajor)}{box(-1900 + i * 90, -2000, 3, 6000, 0, LAB.gridMajor)}</>)}{reps(14, (i) => dot(mod(i * 157 + t * (12 + i), 1300) - 100, 420 + (i * 97) % 940 + 16 * Math.sin(t + i), 5 + i % 3, LAB.glowInner))}</>;
const SY = 1100, SZ = 2.25;
/** open 0..1 = the front plate lifted by a growing window; feed = how far the row has run through. */
function insideSlider(t: number, o: { feed: number; open: number; y?: number; tab?: number; jolt?: number; dirt?: number }) {
  const { feed, open, y = 0, tab = 0, jolt = 0, dirt = 0 } = o, Y = [-1, 1].map((d) => Array.from({ length: 26 }, (_, i) => { const q = at(d, 196 * (1 - i / 16), 28 * Math.max(0, 1 - i / 13), true); return `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(" "));
  return <g transform={`translate(540 ${SY + jolt}) scale(${SZ})`}>
    {open > 0 && <Back />}<g transform={`translate(0 ${feed})`}><Rows ys={-feed} lo={-feed - 640} hi={-feed + 420} cloth="tape" wide /></g>
    {open > 0 && <Walls id="cut-walls" />}
    {dirt > 0 && reps(12, (i) => <g key={i} transform={`translate(${(i % 2 ? 1 : -1) * (80 - i % 3 * 5)} ${-20 + i * 14}) rotate(${i * 40})`}><path d="M-6 -3 L2 -6 L7 1 L-2 5Z" fill={i % 3 ? COFFEE : HOT2} opacity={dirt} /></g>)}
    {y > 0 && Y.map((d, i) => <g key={i}>{line(d, BLACK, 25, .8 * y, `${460 * y} 900`)}{line(d, YELLOW, 14, 1, `${460 * y} 900`)}</g>)}
    {open < 1 && <><clipPath id="plate-off"><path clipRule="evenodd" d={`M-900 -900 H900 V900 H-900Z M${-430 * open} 0 a${430 * open} ${430 * open} 0 1 0 ${860 * open} 0 a${430 * open} ${430 * open} 0 1 0 ${-860 * open} 0Z`} /></clipPath><g clipPath="url(#plate-off)"><Slider rot={tab} /></g>{open > 0 && <circle r={430 * open} fill="none" stroke={WHITE} strokeWidth={5} opacity={1 - open} />}</>}
  </g>;
}
function kepalaScene(t: number) {
  const go = Math.max(0, t - T.rapat + .3), feed = 150 * go * Math.min(1, go * 1.6) + 26 * lin(t, T.dalam, T.jalur), y = e(t, T.jalur, T.y + .1) * (1 - e(t, T.rapat, T.rapat + .3)), mesh = e(t, T.rapat + .25, T.rapat + .5);
  return <g transform={cam(540, SY, 1.02 + .06 * Math.sin((t - T.kepala) * .6) - .1 * (1 - e(t, T.kepala, T.kep)), 540, SY)}>{lab(t)}{insideSlider(t, { feed, open: e(t, T.dalam - .05, T.dalam + .6), y, tab: 7 * Math.sin(t * 2.4) })}
    {pill(540, 1486, "huruf Y", y, true)}{lead(810, 1470, 566, 1310, "merapat", mesh)}{lead(232, 1470, 330, 1300, "dinding", mesh)}
    {mesh > 0 && [-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * 300} ${690 + 20 * Math.sin(t * 7)}) rotate(${d * 24})`} opacity={mesh}><path d="M-15 -52 H15 V8 H36 L0 52 L-36 8 H-15Z" fill={YELLOW} stroke={BLACK} strokeWidth={7} strokeLinejoin="round" /></g>)}</g>;
}

// ------------------------------------------------------------------ place 4: the gap between the slider's wall and the teeth, very close
const FACE = 520, ROW = 560;
const rough = (y: number, k: number) => 9 * Math.sin(y * .071 + k) + 6 * Math.sin(y * .19 + k * 2) + 4 * Math.sin(y * .43 + k);
const edge = (x: number, y0: number, y1: number, k: number, amp = 1) => { const p: string[] = []; for (let y = y0; y <= y1; y += 9) p.push(`${(x + amp * rough(y, k)).toFixed(1)} ${y}`); return p; };
/** P = how far the teeth have run down; rust, dirt, film 0..1; loose = the film's sheets slide. */
function gap(t: number, o: { P: number; rust?: number; dirt?: number; film?: number; heat?: number; arrow?: number; short?: number }) {
  const { P, rust = 0, dirt = 0, film = 0, heat = 0, arrow = 0, short = 1 } = o, first = Math.floor(-P / ROW) - 1;
  const body = `M-500 -500 L${edge(FACE - 34, -500, 2400, 1).join(" L")} L-500 2400Z`;
  return <g transform="translate(1500 380) rotate(90)">{box(-500, -500, 2200, 3400, 0, BLACK)}
    <path d={body} fill={steelD} /><path d={body} fill={BLACK} opacity={.42} /><clipPath id="wall-cut"><path d={body} /></clipPath>
    <g clipPath="url(#wall-cut)">{reps(44, (i) => line(`M-460 ${-300 + i * 74} L520 ${-1000 + i * 74}`, G2, 9, .75))}{reps(16, (i) => <>{dot(60 + (i * 97) % 350, 200 + (i * 211) % 1500, 9 + i % 3 * 4, BLACK, .5)}{dot(63 + (i * 97) % 350, 203 + (i * 211) % 1500, 6 + i % 3 * 3, G2)}</>)}</g>
    {line(`M${edge(FACE - 40, -500, 2400, 1).join(" L")}`, WHITE, 9, .9)}
    {reps(6, (j) => { const n = first + j, y = n * ROW + P, x = FACE + 34, k = n * 1.7 + 3, top = y + 30, bot = y + ROW - 46, d = `M${x + 40} ${top} L${edge(x, top + 34, bot - 34, k).map((q, i) => { const yy = top + 34 + i * 9; return `${(x + rough(yy - P, k)).toFixed(1)} ${q.split(" ")[1]}`; }).join(" L")} L${x + 40} ${bot} H1700 V${top}Z`;
      return <g key={n}><path d={d} fill={brass} /><path d={`M${x + 44} ${top} H1700 v26 H${x + 30}Z`} fill={brassL} /><path d={`M${x + 44} ${bot} H1700 v-40 H${x + 26}Z`} fill={brassD} />
        <path d={`M${x + 90} ${top + 90} H1700 V${bot - 96} H${x + 90} Q${x + 70} ${(top + bot) / 2} ${x + 90} ${top + 90}Z`} fill={brassL} opacity={.45} />
        {reps(6, (i) => line(`M${x + 60 + (i * 83) % 300} ${top + 70 + i * 58} l${70 + i % 3 * 30} ${i % 2 ? 9 : -7}`, i % 2 ? brassD : brassL, 6, .7))}
        {rust > 0 && (() => { const y0 = top + 40, y1 = bot - 40, patch = (depth: number, seed: number, a: number, b: number) => `M${x + 2} ${a} ${Array.from({ length: 25 }, (_, q) => { const yy = a + (b - a) * q / 24, w = Math.pow(Math.sin(Math.PI * q / 24), .5); return `L${(x + 4 + rust * w * depth * (.62 + .24 * Math.sin(q * 1.3 + seed) + .2 * Math.sin(q * 2.9 + seed * 2))).toFixed(1)} ${yy.toFixed(1)}`; }).join(" ")} L${x + 2} ${b}Z`; return <>
          <path d={patch(150, n, y0, y1)} fill={COFFEE_LIGHT} opacity={.55} /><path d={patch(104, n * 2 + 1, y0 + 12, y0 + 250)} fill={COFFEE} /><path d={patch(88, n + 4, y0 + 230, y1 - 6)} fill={COFFEE} /><path d={patch(52, n + 2, y0 + 40, y0 + 190)} fill={HOT2} opacity={.6} /><path d={patch(44, n + 5, y0 + 270, y1 - 40)} fill={HOT2} opacity={.55} />
          {reps(22, (q) => dot(x + 14 + (q * 47) % 130, y0 + 14 + (q * 89) % (y1 - y0 - 28), (2 + q % 4 * 2) * rust, q % 3 ? COFFEE : HOT2, .85))}</>; })()}
        {film > 0 && <path d={`M${edge(x, top + 34, bot - 34, k).map((q, i) => `${(x - 2 + rough(top + 34 + i * 9 - P, k) * (1 - .75 * film)).toFixed(1)} ${q.split(" ")[1]}`).join(" L")}`} fill="none" stroke={G2} strokeWidth={42 * film} strokeLinejoin="round" />}
      </g>; })}
    {film > 0 && reps(3, (c) => <g key={c} opacity={film}>{line(`M${FACE - 22 + c * 17} -400 V2300`, c === 1 ? G3 : G2, 13, 1, "120 16", -P * (.25 + c * .25))}</g>)}
    {heat > 0 && reps(10, (i) => { const y = 300 + i * 128 + (P * .6) % 128, q = mod(t * 3 + i * .37, 1); return <g key={i} opacity={heat * (1 - q)}>{line(`M${FACE - 4} ${y} l${-34 - 26 * q} -16 M${FACE + 4} ${y + 22} l${36 + 24 * q} 14`, WHITE, 7)}</g>; })}
    {dirt > 0 && reps(20, (i) => { const g = lin(dirt * 24, i, i + 5), fall = (1 - g) * -500, x = FACE + 2 + (i * 29) % 34 - 17, y = 430 + (i * 211) % 1040 + fall + P * .03; return g > 0 && <g transform={`translate(${x} ${y}) rotate(${i * 53 + P * .1}) scale(${.8 + i % 4 * .28})`}>{i % 5 === 4 ? line("M-34 6 q18 -30 36 -4 t30 -10", G4, 6) : <><path d="M-24 -8 L-6 -24 L20 -14 L25 10 L2 24 L-20 16Z" fill={i % 2 ? COFFEE : G2} /><path d="M-16 -7 L-5 -16 L10 -10 L2 3Z" fill={i % 2 ? COFFEE_LIGHT : G3} /></>}</g>; })}
    {arrow > 0 && <g opacity={arrow} transform={`translate(880 ${900 + 14 * Math.sin(t * 6) * short})`}><path d={`M-30 ${-190 * short} H30 V${70 * short} H72 L0 ${70 * short + 96} L-72 ${70 * short} H-30Z`} fill={YELLOW} stroke={BLACK} strokeWidth={12} strokeLinejoin="round" /></g>}
  </g>;
}
/** The teeth's run in the jam: steady, then sticking, then still. */
const jam = (t: number) => { const a = Math.max(0, t - T.logam + .3), slow = Math.max(0, Math.min(t, T.seretEnd) - T.jalan), base = 330 * Math.min(a, T.jalan - T.logam + .3); return base + reps0(5, (i) => 30 * e(slow, i * .22 + .05, i * .22 + .1)); };
const reps0 = (n: number, f: (i: number) => number) => Array.from({ length: n }, (_, i) => f(i)).reduce((a, b) => a + b, 0);
function seretScene(t: number) {
  const into = e(t, T.tarik + .3, T.logam + .08), tug = e(t, T.tarik - .1, T.tarik + .2);
  if (t < T.logam - .12) return <g transform={cam(540 - 190 * into, SY + 90 * into, 1.02 + 3.6 * into * into, 540, SY)}>{lab(t)}{insideSlider(t, { feed: 60 * (t - T.seret) + 120 * Math.max(0, t - T.tarik), open: 1, jolt: -14 * tug * Math.abs(Math.sin((t - T.tarik) * 9)) })}
    <g transform={`translate(540 ${560 - 20 * Math.abs(Math.sin(t * 6))})`} opacity={(1 - into)}><path d="M-22 60 V-20 H-52 L0 -82 L52 -20 H22 V60Z" fill={YELLOW} stroke={BLACK} strokeWidth={9} strokeLinejoin="round" /></g></g>;
  const P = jam(t), slow = e(t, T.jalan - .1, T.makin + .2), stick = 7 * Math.sin(t * 58) * slow * (1 - e(t, T.seretEnd - .2, T.seretEnd));
  return <g transform={cam(540, 960, 1 + .07 * lin(t, T.logam, T.seretEnd) + .1 * e(t, T.makin, T.seretEnd), 540 + stick, 960)}>{gap(t, { P, rust: e(t, T.karat - .1, T.karat + .5), dirt: lin(t, T.kotor - .25, T.jalan + .15), heat: e(t, T.gesek - .1, T.gesek + .15) * (1 - e(t, T.seretEnd - .1, T.seretEnd)), arrow: 1, short: 1 - .62 * slow })}
    {pill(250, 760, "kepala", e(t, T.logam, T.logam + .2) * (1 - e(t, T.kena, T.kena + .2)))}{pill(250, 1080, "gigi", e(t, T.logam2 - .1, T.logam2 + .15) * (1 - e(t, T.kena, T.kena + .2)))}
    {pill(300, 1330, "karat", e(t, T.karat, T.karat + .2) * (1 - e(t, T.makin, T.makin + .2)))}{pill(760, 700, "kotoran", e(t, T.kotor, T.kotor + .2) * (1 - e(t, T.makin, T.makin + .2)))}</g>;
}

// ------------------------------------------------------------------ place 5: the pencil opened, then its core as sheets
const SHEETS = 7, ISO_DARK = CAVITY_SHADE;
function sheets(t: number) {
  const split = e(t, T.lapis - .1, T.tipis), thin = e(t, T.tipis, T.tipis + .25) * (1 - e(t, T.gampang - .1, T.gampang + .15)), go = Math.max(0, t - T.gampang), amp = e(t, T.gampang, T.geser + .1);
  const slide = (r: number) => amp * (r - 3) * 34 * Math.sin(go * 3.3 + .25 * r) + amp * (r % 2 ? 58 : -58) * Math.sin(go * 4.1);
  const y = (r: number) => 960 + (r - 3) * (H + 48 * split), W = 11, D = 82, H = 78, half = (W - 1) / 2;
  return <>{lab(t)}{reps(SHEETS - 1, (r) => split > .3 && reps(W, (i) => { const x0 = 540 + (i - half) * D + slide(r), x1 = 540 + (i - half) * D + slide(r + 1); return Math.abs(x1 - x0) < 120 && line(`M${x0} ${y(r) + H / 2} L${x1} ${y(r + 1) - H / 2}`, G3, 4, .5 * split, "4 13"); }))}
    {reps(SHEETS, (r) => { const hit = thin * (r === 6 ? 1 : 0), dx = slide(r), Y = y(r); return <g key={r} transform={`translate(${dx} ${Y})`}>
      {box(540 - W / 2 * D, -H / 2, W * D, H, 16, BLACK)}{box(540 - W / 2 * D, -H / 2, W * D, H - 12, 16, hit > .1 ? YELLOW : r % 2 ? G1 : ISO_DARK)}{hit > .1 && box(540 - W / 2 * D + 9, -H / 2 + 9, W * D - 18, H - 30, 10, G1)}{box(540 - W / 2 * D + 18, -H / 2 + 6, W * D - 36, 6, 3, G3, .85)}
      {line(Array.from({ length: W }, (_, i) => `${i ? "L" : "M"}${540 + (i - half) * D} ${i % 2 ? 11 : -13}`).join(" "), G3, 9)}{reps(W, (i) => <>{dot(540 + (i - half) * D, i % 2 ? 11 : -13, 21, G2)}{dot(540 + (i - half) * D - 5, (i % 2 ? 11 : -13) - 6, 12, G4)}</>)}
      {split < 1 && box(540 - W / 2 * D, -H / 2 - 2, W * D, H + 4, 0, G1, 1 - split)}</g>; })}
    {split < 1 && reps(16, (i) => line(`M${70 + (i * 173) % 860} ${760 + (i * 61) % 400} l${50 + i % 4 * 30} -9`, G3, 6, .7 * (1 - split)))}
    {lead(300, 1488, 372, y(6) + 34, "1 lapis", thin)}
    {amp > 0 && [-1, 1].map((d) => <g key={d} transform={`translate(${540 + d * (300 + 30 * Math.sin(go * 8))} ${d < 0 ? 500 : 1450}) scale(${d} 1)`} opacity={amp}><path d="M-86 -17 H18 V-44 L86 0 L18 44 V17 H-86Z" fill={YELLOW} stroke={BLACK} strokeWidth={8} strokeLinejoin="round" /></g>)}</>;
}
function grafitScene(t: number) {
  const cut = e(t, T.isi - .15, T.isi + .3), z = e(t, T.kandung + .1, T.grafit + .22), into = e(t, T.grafit + .3, T.lapis - .06), roll = 3 * Math.sin(t * 2);
  if (t >= T.lapis - .12) return sheets(t);
  const rot = 30 + roll * .4, px = 250, py = 1470 + 5 * Math.sin(t * 2.6), S = 1.42, on = (L: number): [number, number] => [px + L * S * Math.sin(rot * Math.PI / 180), py - L * S * Math.cos(rot * Math.PI / 180)], k = 1 + .75 * z + 9 * into * into, [cx, cy] = [540 + (on(430)[0] - 540) * z, 960 + (on(430)[1] - 960) * z], scr = (p: [number, number]): [number, number] => [540 + (p[0] - cx) * k, 960 + (p[1] - cy) * k], tip = scr(on(430)), mid = scr(on(300));
  return <><g transform={cam(cx, cy, k, 540, 960)}>{lab(t)}
    <Pencil x={px} y={py} rot={rot} s={S} cut={cut} />
    {reps(7, (i) => { const p = mod(t * .7 + i / 7, 1); return cut > 0 && <g transform={`translate(${430 + i * 62 + 90 * p} ${1180 - i * 84 + 300 * p * p}) rotate(${300 * p + i * 40})`} opacity={cut * (1 - p)}><path d="M-24 -6 Q0 -22 26 -4 Q4 -6 -18 9Z" fill={i % 2 ? woodL : wood} /></g>; })}
    </g>{lead(800, 1330, mid[0], mid[1], "isinya", cut * (1 - e(t, T.kandung, T.kandung + .2)))}{into < .3 && lead(790, 1230, tip[0], tip[1], "grafit", e(t, T.grafit - .06, T.grafit + .12), true)}</>;
}
function licinScene(t: number) {
  const z = e(t, T.digosok + .42, T.graf + .02);
  if (t < T.graf - .06) { const s = 300 + 60 * Math.sin((t - T.licin) * TAU * 1.9), [px, py] = onRow(1, s); return <g transform={cam(90 + 60 * z, -260, 2.1 + 5 * z * z, 540, 960)}>{jacket(0, (y, d) => d > 0 && y < -190 && y > -430 ? .9 * lin(t, T.licin, T.graf) : 0, 6 * Math.sin(t * 2))}{flakes(px, py, t * 1.2, 1, 14)}<Pencil x={px} y={py} rot={112 + 5 * Math.sin(t * 13)} s={.74} /></g>; }
  const film = .12 + .88 * e(t, T.tempel - .15, T.digigi + .4), go = Math.max(0, t - T.jadi + .2), P = 40 * (t - T.graf) + 520 * go * Math.min(1, go * .8);
  return <g transform={cam(540, 960, 1.12 - .08 * lin(t, T.graf, T.cocok), 540, 960)}>{gap(t, { P, film, arrow: e(t, T.jadi - .1, T.jadi + .2), short: 1.15 })}
    {reps(34, (i) => { const a = T.graf - .15 + i * .035, p = lin(t, a, a + .55), x = 40 + (i * 173) % 1000; return p > 0 && p < 1 && <g transform={`translate(${x + 240 * (1 - p)} ${908 + 460 * (1 - p) * (1 - p)}) rotate(${i * 40 + 240 * p}) scale(${1.1 + i % 3 * .35})`}><path d="M-30 -9 L4 -19 L32 -3 L20 13 L-18 16Z" fill={i % 3 ? G2 : G3} /></g>; })}
    {pill(540, 700, "grafit", e(t, T.tempel, T.tempel + .2) * (1 - e(t, T.jadi, T.jadi + .2)), true)}{pill(540, 700, "pelumas kering", e(t, T.pelumas - .05, T.pelumas + .15), true, 400)}</g>;
}

// ------------------------------------------------------------------ metal or plastic, then place 6: a cream canvas bag
function logamScene(t: number) {
  const good = e(t, T.buat - .1, T.buat + .2), glide = 60 * Math.sin((t - T.cocok) * 3.1), s2 = 12 * Math.sin((t - T.cocok) * 13);
  return <g>{pad(t)}{pin(930, 1300, 140 + 4 * Math.sin(t * 3), leaf)}{button(150, 1290, 20 * Math.sin(t * 1.4), DARK)}
    {[0, 1].map((k) => { const x = 300 + k * 480; return <g key={k} transform={`translate(${x} 880) scale(.98)`}><clipPath id={`lane-${k}`}><rect x={-225} y={-420} width={450} height={940} rx={34} /></clipPath>{box(-225, -408, 450, 944, 34, feltD)}<g clipPath={`url(#lane-${k})`}>{box(-225, -420, 450, 940, 34, k ? feltL : woodL)}<Rows ys={k ? s2 * .3 : -40 + glide} lo={-560} hi={620} cloth="tape" look={k ? PLASTIC : undefined} plastic={!!k} smear={(y) => k ? 0 : y < 260 ? .75 : .2} /><g transform={`translate(0 ${k ? s2 * .3 : -40 + glide})`}><Slider rot={k ? 5 * Math.sin(t * 3) : 9 * Math.sin(t * 3.1)} /></g></g>
      {good > 0 && <rect x={-225} y={-420} width={450} height={940} rx={34} fill="none" stroke={k ? G2 : YELLOW} strokeWidth={14} opacity={good} />}</g>; })}
    {pill(300, 1392, "logam", e(t, T.gigi3 - .1, T.gigi3 + .15), true)}{pill(780, 1392, "plastik", e(t, T.logam3, T.logam3 + .2))}{tick(300, 490, good, 1.5)}
  </g>;
}
function kanvasScene(t: number) {
  const s = 330 + 110 * Math.sin((t - T.awas) * TAU * 1.5), [px, py] = onRow(1, s), away = e(t, T.terang, T.terang + .35), stain = e(t, T.terang - .1, T.noda + .3), z = e(t, T.terang - .1, T.noda);
  return <><g transform={cam(70 * z, -90 - 100 * z, 1.18 + .42 * z, 540, 960)}>{box(-1500, -2500, 3000, 5000, 0, wood)}{reps(20, (i) => box(-1300 + i * 140, -2500, 60, 5000, 0, woodD, .5))}
    <Rows ys={0} lo={-1700} hi={1300} cloth="canvas" smear={(y, d) => d > 0 && y < -150 && y > -560 ? .95 : 0} />
    {stain > 0 && (() => { const zz = (n: number, u0: number, u1: number, s0: number, s1: number) => Array.from({ length: n }, (_, i) => { const q = at(1, s0 + (s1 - s0) * i / (n - 1), i % 2 ? u1 - i * 7 % 26 : u0 + i * 5 % 22); return `${i ? "L" : "M"}${q.x.toFixed(1)} ${q.y.toFixed(1)}`; }).join(" "), len = 3400; return <>
      {line(zz(17, 96, 250, 200, 560), G2, 34, .3, `${len * stain} 9000`)}{line(zz(19, 104, 222, 215, 545), G1, 12, .42, `${len * stain} 9000`)}{line(zz(15, 120, 262, 230, 520), G2, 7, .6, `${len * stain} 9000`)}
      {reps(26, (i) => { const q = at(1, 200 + (i * 71) % 380, 90 + (i * 53) % 210); return dot(q.x, q.y, (3 + i % 4 * 2) * stain, G1, .6); })}</>; })()}
    <Slider rot={8 * Math.sin(t * 2.6)} />{line("M-440 1300 V330 Q-436 300 -400 296 H-300", woodD, 7, 1, "26 13")}
    {away < 1 && <>{flakes(px, py, t * 1.4, 1 - away, 12)}<Pencil x={px + 800 * away} y={py + 500 * away} rot={118 + 5 * Math.sin(t * 13)} s={.74} /></>}
  </g>{pill(760, 1380, "noda hitam", e(t, T.noda - .1, T.noda + .15), false, 330)}</>;
}

// ------------------------------------------------------------------ the lining caught under the slider, then pulled free
const CLOTH = (w: number) => `M-20 -34 C60 ${-70 + w} 150 ${-20 - w} 250 ${-90 + w} C330 ${-140 - w} 420 ${-60 + w} 620 -150 L640 150 C470 ${120 + w} 380 ${190 - w} 262 ${112 + w} C170 ${60 + w} 80 ${84 - w} -20 40Z`;
/** The shirt tail: white cotton with a blue check, a turned hem and its stitches. */
const rag = (t: number, k = 1) => { const w = 12 * Math.sin(t * 5), run = (y: number) => `M-20 ${y * .24} C80 ${y * .42 + w * .5} 170 ${y * .5 - w} 262 ${y - 6 + w} S480 ${y - 20 - w} 640 ${y}`; return <g transform={`scale(${k})`}>
  <g transform="translate(6 12)"><path d={CLOTH(w)} fill={BLACK} opacity={.25} /></g><clipPath id="tail"><path d={CLOTH(w)} /></clipPath><path d={CLOTH(w)} fill={WHITE} />
  <g clipPath="url(#tail)">{[-150, -90, -30, 30, 90, 150].map((y) => <React.Fragment key={y}>{line(run(y), denimL, 26, .5)}{line(run(y + 26), denim, 5, .7)}</React.Fragment>)}{reps(11, (i) => <>{line(`M${20 + i * 60} -220 q${10 + w} 200 0 420`, denimL, 26, .5)}{line(`M${46 + i * 60} -220 q${10 + w} 200 0 420`, denim, 5, .7)}</>)}
    {line(`M0 24 C110 ${60 + w} 190 ${40 - w} 300 ${74 + w} S520 90 640 110`, G3, 16, .45)}{line(`M10 -14 C110 ${-50 + w} 200 ${-10 - w} 330 ${-60 + w}`, G3, 12, .4)}{box(586, -200, 60, 400, 0, WHITE, .75)}{line("M588 -200 V200", G3, 5, .8)}{line("M602 -200 V200", denim, 5, 1, "16 11")}</g></g>; };
function jepitScene(t: number) {
  const tug = e(t, T.jepit2 - .1, T.jepit2 + .1) * (1 - e(t, T.lepas - .1, T.lepas)), out = e(t, T.lepas + .15, T.kain3 + .15), jerk = tug * 9 * Math.sin(t * 34), ease2 = out * 520;
  return <><g transform={cam(40, -30, 1.32 + .1 * e(t, T.kain2, T.jepit2), 540, 1090)}>{jacket(-jerk - 40 * e(t, T.kain3, T.outro), (y) => y < -100 ? .5 : 0, 180 * tug + 6 * Math.sin(t * 3), 1, <g transform={`translate(${78 + ease2} ${18 - 60 * out}) rotate(${-6 + 5 * Math.sin(t * 4) - 12 * out}) scale(${1 + .04 * jerk / 9} 1)`}>{rag(t, .86)}</g>, true)}
    {tug > 0 && reps(4, (i) => line(`M${196 + i * 5} ${-86 + i * 48} l${46 + 8 * Math.sin(t * 20 + i)} ${-22 + i * 13}`, YELLOW, 9, tug))}
  </g>{pill(735, 760, "kain terjepit", e(t, T.jepit2 - .05, T.jepit2 + .15) * (1 - e(t, T.lepas, T.lepas + .2)), false, 390)}{tick(830, 1130, e(t, T.kain3, T.kain3 + .2), 2.2)}</>;
}

// ------------------------------------------------------------------ the run of scenes; a whip or a zoom joins two places
type Join = "cut" | "left" | "up" | "zoom";
const SCENES: { a: number; draw: (t: number) => React.ReactNode; join: Join }[] = [
  { a: 0, draw: hookScene, join: "cut" }, { a: T.duga, draw: dugaScene, join: "left" }, { a: T.uji - .1, draw: ujiScene, join: "up" }, { a: T.tanya, draw: tanyaScene, join: "left" }, { a: T.kepala, draw: kepalaScene, join: "zoom" },
  { a: T.seret, draw: seretScene, join: "cut" }, { a: T.nah, draw: grafitScene, join: "up" }, { a: T.licin, draw: licinScene, join: "left" }, { a: T.cocok, draw: logamScene, join: "up" }, { a: T.awas, draw: kanvasScene, join: "left" }, { a: T.jepit, draw: jepitScene, join: "up" },
];
function world(t: number) {
  const i = SCENES.filter((c) => t >= c.a).length - 1, s = SCENES[i], k = s.join === "cut" ? 1 : e(t, s.a, s.a + (s.join === "zoom" ? .16 : .3));
  if (k >= 1) return s.draw(t);
  const prev = SCENES[i - 1].draw(t);
  if (s.join === "zoom") return <>{prev}<g opacity={k}>{s.draw(t)}</g></>;
  const off = (d: number) => s.join === "left" ? `translate(${Math.round(1080 * d)} 0)` : `translate(0 ${Math.round(1920 * d)})`;
  return <><g transform={off(-k)}><clipPath id="was"><rect width={1082} height={1922} /></clipPath><g clipPath="url(#was)">{prev}</g></g><g transform={off(1 - k)}><clipPath id="next"><rect width={1080} height={1920} /></clipPath><g clipPath="url(#next)">{s.draw(t)}</g></g></>;
}
/** A long strip of the same check, drawn across the frame to bring the hook back. */
const veil = (t: number) => { const wave = (x: number, a: number, k: number) => Array.from({ length: 41 }, (_, i) => `${(x + a * Math.sin(i * .42 + k + t * 6)).toFixed(1)} ${-60 + i * 51}`), edges = `M${wave(-170, 20, 0).join(" L")} L${wave(230, 26, 1.4).reverse().join(" L")}Z`; return <><g transform="translate(16 0)"><path d={edges} fill={BLACK} opacity={.3} /></g><clipPath id="veil"><path d={edges} /></clipPath><path d={edges} fill={WHITE} />
  <g clipPath="url(#veil)">{[-130, -50, 30, 110, 190].map((x) => <React.Fragment key={x}>{line(`M${wave(x, 22, .4).join(" L")}`, denimL, 36, .5)}{line(`M${wave(x + 34, 22, .4).join(" L")}`, denim, 6, .7)}</React.Fragment>)}{reps(25, (i) => <>{line(`M-240 ${-40 + i * 80} q240 ${24 * Math.sin(t * 6 + i)} 520 0`, denimL, 36, .5)}{line(`M-240 ${-6 + i * 80} q240 ${24 * Math.sin(t * 6 + i)} 520 0`, denim, 6, .7)}</>)}
    {line(`M${wave(-150, 20, 0).join(" L")}`, WHITE, 34, .8)}{line(`M${wave(-146, 20, 0).join(" L")}`, denim, 6, 1, "18 12")}{line(`M${wave(60, 34, 2).join(" L")}`, G3, 22, .4)}</g></>; };
const hookText = <g>{box(70, 170, 850, 142, 18, BLACK)}{words(495, 280, 112, "Digosok pensil,")}{box(112, 322, 766, 156, 18, BLACK)}{words(495, 442, 130, "lancar lagi?", YELLOW)}</g>;

function Scene({ beat, t }: SceneProps) {
  const i = story.beats.findIndex((b) => b.id === beat.id), now = plan.starts[i] + t, end = beat.kind === "outro";
  const top = TOPS.find((w) => w.beat === beat.id && now >= w.a && now < w.b), off = end ? e(t, 0, .5) : 0;
  return <svg width={1080} height={1920} viewBox="0 0 1080 1920"><Weaves />
    {end ? <>{hookScene(0)}{hookText}{off < 1 && <><clipPath id="wiped"><path d={`M-10 -10 H${1300 - 1500 * off} L${1090 - 1500 * off} 1930 H-10Z`} /></clipPath><g clipPath="url(#wiped)">{jepitScene(now)}</g><g transform={`translate(${1195 - 1500 * off} 0) skewX(-6)`}>{veil(now)}</g></>}</> : world(now)}
    {i === 0 && hookText}
    {top && <g opacity={1 - e(now, top.b - .15, top.b)}><TopText kicker={beat.kicker} headline={beat.headline ?? beat.text} t={now - top.a} onDark={top.dark} /></g>}
    {!end && <CaptionLayer beat={beat} t={t} />}
  </svg>;
}
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo {...p} scene={Scene} />;
