/* Minum air es habis makan bikin gemuk? — look 2d (B28), dongeng (B47), 100 s. A made-up warung story carried by one true fact: iced water is zero calories and does not freeze fat,
   the sugar in sweet tea is what adds weight. Places (B73): only Bu Sumi's warung (a gedek half-wall, a plank table with a sugar jar and a thermos, a glass display case, a sign board
   and a chalkboard on the wall). The cast is drawn for THIS video only (ian 2026-11-29: no fixed character in the repo, every video may draw its own people in the same flat two-tone style): a gran with a bun and an apron, a round man in a peci, a young woman with a ponytail and glasses, a boy in a cap with a backpack. Objects have no faces (B44).
   Hook (B44): a plain yellow frame, a ban ring (red ring and slash) round a glass of iced tea at 74 % of the width; as the camera comes out the glass and the ring fly onto the sign board of
   the wall. The turn (signature, B71 c): the ring and its slash slide from the glass to the sugar jar. For the loop (B41) both fly back and the yellow frame returns.
   Real shapes (B27.16): a drinking glass is a tapered tumbler; ice cubes are cubes (rotated squares with a pale face); a sugar jar is a wide jar with a lid; woven bamboo (gedek) is a
   diagonal weave. Two tones per part, no outlines, tokens only. Ambient motion runs on the loop clock (B29): every period is a whole number of cycles per video. */
import React from "react";
import {
  loopClock, blinkClosed, BLACK, BLUSH, CaptionLayer, COFFEE, COFFEE_LIGHT, FLOOR, FONT_BOLD, G1, G2, G3, G4, HOT1, HOT2, PLASTER, RED, SAFE, SKIN_A, SKIN_B, STEAM, StoryVideo, TopText, WHITE, YELLOW,
  YELLOW_D, clamp01, springAt, type SceneProps, type StoryT,
} from "../../src/design/index.ts";
import storyJson from "./story.json";
import { BOARD, BUBBLES, CARDS, CAST, CUBES, DIMAS_X, FY, MORE_GLASSES, ambTime, camAt, heroPose, hookAt, slashAt, through } from "./plan.ts";
import { StingMark } from "../../src/components/StingMark.tsx";

export const story = storyJson as unknown as StoryT;

const W = 1080, H = 1920, TAU = Math.PI * 2;
const KICKER: Record<string, string> = { aturan: "LARANGAN", ragu: "KERAGUAN", pekan: "TIMBANGAN", puncak: "HASILNYA", gula: "SENDOK GULA", sains: "KENYATAANNYA", akhir: "BESOKNYA" };
const bold = (w = 700) => ({ fontFamily: `"${FONT_BOLD}", sans-serif`, fontWeight: w }) as const;
const win = (t: number, a: number, b: number, f = 0.3) => clamp01((t - a) / f) * (1 - clamp01((t - b) / f));
const pop = (now: number, a: number) => Math.max(0, springAt(now, a, true));

/* ---------- small things: a glass, ice, a jar, steam ---------- */
type TumblerKind = "hot" | "ice" | "water";
/** A tumbler about 0.55 u high with its base at (0,0); `s` scales it. Hot tea steams, iced tea and water carry ice cubes. */
const Tumbler: React.FC<{ kind: TumblerKind; s: number; amb: number; tea?: boolean }> = ({ kind, s, amb, tea = true }) => {
  const liquid = kind === "water" ? STEAM : COFFEE_LIGHT, body = "M -32 0 L 32 0 L 40 -100 L -40 -100 Z", fill = "M -30 -6 L 30 -6 L 37 -82 L -37 -82 Z";
  return (
    <g transform={`scale(${s})`}>
      <path d={body} fill={STEAM} opacity={0.6} />
      {tea && <path d={fill} fill={liquid} />}
      {tea && <path d={fill} fill={BLACK} opacity={0.08} transform="translate(8 0)" />}
      {kind !== "hot" && tea && [[-14, -66, 12], [10, -74, -8], [-2, -40, 20]].map(([x, y, r], i) => {
        const dy = 4 * Math.sin(amb * TAU * 20 + i * 2);
        return <g key={i} transform={`translate(${x} ${y + dy}) rotate(${r})`}><rect x={-14} y={-14} width={28} height={28} rx={5} fill={WHITE} opacity={0.9} /><rect x={-14} y={-14} width={28} height={10} rx={5} fill={STEAM} opacity={0.5} /></g>;
      })}
      <path d="M -26 -4 L -32 -96" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.7} />
      {kind === "hot" && [-14, 4, 22].map((x, i) => {
        const k = (amb * 20 + i / 3) % 1;
        return <path key={i} d={`M ${x} ${-104 - 40 * k} q 8 -14 0 -26 t 0 -26`} stroke={WHITE} strokeWidth={6} strokeLinecap="round" fill="none" opacity={(1 - k) * 0.8} />;
      })}
    </g>
  );
};
const Jar: React.FC<{ s: number }> = ({ s }) => (
  <g transform={`scale(${s})`}>
    <rect x={-46} y={-100} width={92} height={100} rx={18} fill={WHITE} opacity={0.6} />
    <rect x={-40} y={-80} width={80} height={74} rx={12} fill={WHITE} />
    {[[-22, -26], [4, -30], [22, -18], [-6, -52], [18, -56], [-24, -58]].map(([x, y], i) => <rect key={i} x={x - 8} y={y - 8} width={16} height={16} rx={3} fill={G4} />)}
    <rect x={-48} y={-118} width={96} height={22} rx={8} fill={G2} />
    <rect x={-48} y={-118} width={96} height={8} rx={4} fill={G3} opacity={0.7} />
    <path d="M -34 -8 L -34 -72" stroke={WHITE} strokeWidth={6} strokeLinecap="round" opacity={0.6} />
  </g>
);

/** The ban ring round the glass (hook hero): a red ring and a slash in units where the ring has radius 100. */
const Ban: React.FC = () => (
  <g>
    <circle r={100} fill="none" stroke={RED} strokeWidth={16} />
    <line x1={-70} y1={-70} x2={70} y2={70} stroke={RED} strokeWidth={16} strokeLinecap="round" />
  </g>
);

/* ---------- the set: the warung ---------- */
const Gedek: React.FC = () => (
  <g>
    <defs>
      <pattern id="gedek" width={64} height={64} patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width={64} height={32} fill={SKIN_B} opacity={0.2} />
        <rect y={32} width={64} height={32} fill={WHITE} opacity={0.2} />
        <rect y={30} width={64} height={4} fill={BLACK} opacity={0.08} />
      </pattern>
    </defs>
    <rect x={-500} y={0} width={2200} height={640} fill={PLASTER} />
    <rect x={-500} y={0} width={2200} height={120} fill={SKIN_B} opacity={0.35} />
    <rect x={-500} y={618} width={2200} height={26} fill={COFFEE_LIGHT} />
    <rect x={-500} y={644} width={2200} height={FY - 644} fill={PLASTER} />
    <rect x={-500} y={644} width={2200} height={FY - 644} fill="url(#gedek)" />
    <rect x={-500} y={644} width={2200} height={FY - 644} fill={SKIN_B} opacity={0.2} />
    {[0, 1, 2, 3].map((i) => <rect key={i} x={30 + i * 560 - 14} y={644} width={28} height={FY - 644} fill={COFFEE} opacity={0.85} />)}
    <rect x={-500} y={FY - 30} width={2200} height={30} fill={COFFEE} />
    <rect x={-500} y={FY} width={2200} height={H - FY + 200} fill={FLOOR} />
    <rect x={-500} y={FY} width={2200} height={26} fill={G3} opacity={0.55} />
    {[-300, 80, 460, 840, 1220].map((x) => <rect key={x} x={x} y={FY + 90} width={300} height={8} fill={G3} opacity={0.45} />)}
  </g>
);

const Frame: React.FC<{ x: number; y: number; w: number; h: number }> = ({ x, y, w, h }) => (
  <g><rect x={x - 12} y={y - 12} width={w + 24} height={h + 24} rx={14} fill={COFFEE} /><rect x={x - 12} y={y - 12} width={w + 24} height={10} rx={5} fill={COFFEE_LIGHT} opacity={0.6} /></g>
);

/** The sign board: the shop's name and two slots (a glass, a sugar jar). The glass and the ban ring are drawn by the hero layer. */
const SignBoard: React.FC<{ now: number; hook: number }> = ({ now, hook }) => (
  <g>
    <Frame x={100} y={650} w={380} h={360} />
    <rect x={100} y={650} width={380} height={360} rx={8} fill={STEAM} />
    <text x={290} y={724} fontSize={38} fill={BLACK} textAnchor="middle" style={bold(800)}>WARUNG BU SUMI</text>
    <rect x={130} y={744} width={320} height={6} rx={3} fill={YELLOW} />
    <g transform={`translate(${380} ${850 + 62 * 0.62}) scale(0.62)`} opacity={1 - hook}><Jar s={1} /></g>
    <text x={210} y={968} fontSize={34} fill={G1} textAnchor="middle" style={bold(700)}>es</text>
    <text x={380} y={968} fontSize={34} fill={G1} textAnchor="middle" style={bold(700)}>gula</text>
    <g opacity={win(now, 86, 99, 0.6)}><rect x={150} y={984} width={260} height={4} rx={2} fill={YELLOW_D} /></g>
  </g>
);

const Chalkboard: React.FC<{ now: number }> = ({ now }) => {
  const o = clamp01((now - BOARD.a) / 0.5) * (1 - clamp01((now - 97) / 0.5)), awal = pop(now, BOARD.awal), m4 = pop(now, BOARD.m4), p2 = pop(now, BOARD.plus2), z = pop(now, BOARD.zero);
  const X = { n: 622, a: 835, b: 935 };
  return (
    <g opacity={o}>
      <Frame x={600} y={650} w={460} h={360} />
      <rect x={600} y={650} width={460} height={360} rx={8} fill={G1} />
      <text x={830} y={712} fontSize={44} fill={WHITE} textAnchor="middle" style={bold(800)}>Timbangan warung</text>
      <text x={X.a} y={768} fontSize={26} fill={G3} textAnchor="middle" style={bold(700)}>awal</text>
      <text x={X.b} y={768} fontSize={26} fill={G3} textAnchor="middle" style={bold(700)} opacity={m4}>minggu 4</text>
      <line x1={620} y1={784} x2={1040} y2={784} stroke={G2} strokeWidth={3} />
      <text x={X.n} y={850} fontSize={34} fill={WHITE} style={bold(700)}>Pak Joko</text>
      <text x={X.n} y={940} fontSize={34} fill={WHITE} style={bold(700)}>Mbak Tari</text>
      <g opacity={awal}><text x={X.a} y={852} fontSize={46} fill={WHITE} textAnchor="middle" style={bold(800)}>70</text><text x={X.a} y={942} fontSize={46} fill={WHITE} textAnchor="middle" style={bold(800)}>55</text></g>
      <g opacity={m4}><text x={X.b} y={852} fontSize={46} fill={YELLOW} textAnchor="middle" style={bold(800)}>72</text><text x={X.b} y={942} fontSize={46} fill={WHITE} textAnchor="middle" style={bold(800)}>55</text></g>
      <g transform={`translate(1021 834) scale(${p2}) translate(-1021 -834)`}><rect x={984} y={816} width={74} height={36} rx={18} fill={YELLOW} /><text x={1021} y={842} fontSize={26} fill={BLACK} textAnchor="middle" style={bold(800)}>+2 kg</text></g>
      <g transform={`translate(1021 924) scale(${z}) translate(-1021 -924)`}><rect x={984} y={906} width={74} height={36} rx={18} fill={WHITE} /><text x={1021} y={932} fontSize={26} fill={BLACK} textAnchor="middle" style={bold(800)}>0 kg</text></g>
    </g>
  );
};

const FoodCase: React.FC = () => (
  <g>
    <Frame x={720} y={1030} w={560} h={470 - 30} />
    <rect x={720} y={1030} width={560} height={440} fill={STEAM} opacity={0.35} />
    <rect x={720} y={1030} width={560} height={440} fill={WHITE} opacity={0.12} />
    {[1190, 1330, 1460].map((y, i) => (
      <g key={y}>
        <rect x={724} y={y} width={552} height={12} fill={COFFEE_LIGHT} />
        {[0, 1, 2].map((k) => {
          const px = 790 + k * 180 + (i % 2) * 24;
          return (
            <g key={k}>
              <ellipse cx={px} cy={y - 14} rx={64} ry={14} fill={WHITE} />
              {i === 0 && <g><ellipse cx={px - 18} cy={y - 34} rx={26} ry={16} fill={SKIN_B} /><ellipse cx={px + 22} cy={y - 32} rx={24} ry={15} fill={HOT2} opacity={0.8} /></g>}
              {i === 1 && <g><rect x={px - 40} y={y - 46} width={34} height={24} rx={5} fill={PLASTER} /><rect x={px + 6} y={y - 44} width={34} height={22} rx={5} fill={SKIN_B} /></g>}
              {i === 2 && <g><ellipse cx={px} cy={y - 32} rx={40} ry={18} fill={HOT1} /><ellipse cx={px - 10} cy={y - 38} rx={14} ry={7} fill={WHITE} opacity={0.5} /></g>}
            </g>
          );
        })}
      </g>
    ))}
    <rect x={730} y={1038} width={14} height={420} fill={WHITE} opacity={0.35} />
  </g>
);

const Table: React.FC<{ amb: number }> = ({ amb }) => (
  <g>
    <rect x={20} y={1380} width={520} height={30} rx={6} fill={COFFEE_LIGHT} />
    <rect x={20} y={1380} width={520} height={10} rx={5} fill={WHITE} opacity={0.25} />
    <rect x={30} y={1410} width={500} height={FY - 1410} fill={COFFEE} />
    {[1440, 1470].map((y) => <rect key={y} x={30} y={y} width={500} height={4} fill={BLACK} opacity={0.18} />)}
    {[110, 280, 450].map((x) => <rect key={x} x={x} y={1410} width={4} height={FY - 1410} fill={BLACK} opacity={0.14} />)}
    <g transform="translate(120 1380)"><Jar s={1} /></g>
    {/* the thermos: a tall grey cylinder with a cap, a spout and a yellow band */}
    <rect x={438} y={1258} width={64} height={122} rx={14} fill={G2} /><rect x={438} y={1258} width={22} height={122} rx={11} fill={G3} opacity={0.5} />
    <rect x={434} y={1238} width={72} height={26} rx={8} fill={G1} /><rect x={438} y={1312} width={64} height={14} fill={YELLOW} />
    <rect x={500} y={1262} width={26} height={9} rx={4} fill={G1} />
    <g transform="translate(330 1380)"><Tumbler kind="water" s={0.8} amb={amb} tea={false} /></g>
  </g>
);

/* ---------- the people ---------- */
type PoseKey = [number, "idle" | "wave" | "cheer" | "point" | "ouch", "calm" | "happy" | "surprised" | "ouch"];
const ANG: Record<string, [number, number]> = { idle: [115, 65], wave: [115, -55], cheer: [-130, -50], point: [115, -15], ouch: [-160, 20] };
function poseAt(keys: PoseKey[], t: number) {
  let i = 0;
  while (i + 1 < keys.length && keys[i + 1][0] <= t) i++;
  const cur = keys[i], prev = keys[Math.max(0, i - 1)], mix = clamp01((t - cur[0]) / 0.35);
  const ra = ANG[prev[1]][1] + (ANG[cur[1]][1] - ANG[prev[1]][1]) * mix, la = ANG[prev[1]][0] + (ANG[cur[1]][0] - ANG[prev[1]][0]) * mix;
  return { pose: prev[1], poseTo: cur[1], mix, expr: cur[2], ra, la };
}
const SUMI: PoseKey[] = [[0, "idle", "calm"], [22.8, "point", "calm"], [25.8, "idle", "calm"], [44.4, "idle", "surprised"], [52, "idle", "calm"], [65, "idle", "surprised"], [69, "idle", "calm"], [86, "cheer", "happy"], [95.5, "idle", "calm"]];
const JOKO: PoseKey[] = [[0, "idle", "calm"], [44.6, "idle", "surprised"], [50, "idle", "calm"], [84, "idle", "happy"]];
const TARI: PoseKey[] = [[0, "idle", "calm"], [47.4, "cheer", "happy"], [52, "idle", "happy"]];
const DIMAS: PoseKey[] = [[0, "idle", "calm"], [19.6, "point", "happy"], [41, "point", "calm"], [44.6, "cheer", "happy"], [50, "point", "happy"], [55.4, "point", "calm"], [69, "idle", "calm"], [86, "wave", "happy"], [95.5, "idle", "calm"]];


/* ---------- the cast of this video: flat two-tone people, no outlines, light from the top left ---------- */
type Look = { skin: string; skinShade: string; hair: "bun" | "peci" | "ponytail" | "cap"; hairColor: string; shirt: string; shirtShade: string; wf: number; extra: "apron" | "belly" | "hoodie" | "backpack"; mustache?: boolean; glasses?: boolean; brow: number };
const LOOKS: Record<string, Look> = {
  sumi: { skin: SKIN_B, skinShade: COFFEE_LIGHT, hair: "bun", hairColor: G2, shirt: BLUSH, shirtShade: RED, wf: 1.05, extra: "apron", brow: 0 },
  joko: { skin: SKIN_B, skinShade: COFFEE_LIGHT, hair: "peci", hairColor: BLACK, shirt: PLASTER, shirtShade: SKIN_B, wf: 1.3, extra: "belly", mustache: true, brow: 0 },
  tari: { skin: SKIN_A, skinShade: SKIN_B, hair: "ponytail", hairColor: G1, shirt: STEAM, shirtShade: G3, wf: 0.95, extra: "hoodie", glasses: true, brow: 0 },
  dimas: { skin: SKIN_A, skinShade: SKIN_B, hair: "cap", hairColor: YELLOW, shirt: WHITE, shirtShade: G3, wf: 0.9, extra: "backpack", brow: 0 },
};
const Folk: React.FC<{ u: number; look: Look; expr: "calm" | "happy" | "surprised" | "ouch"; la: number; ra: number; open: number; breath: number }> = ({ u, look: L, expr, la, ra, open, breath }) => {
  const hip = -0.62 * u, top = hip - 0.95 * u, hy = top - 0.8 * u, bw = 0.62 * u * L.wf, sw = 0.52 * u * L.wf;
  const arm = (sgn: number, ang: number) => {
    const a: [number, number] = [sgn * sw, top + 0.28 * u], e: [number, number] = [a[0] + 0.62 * u * Math.cos((ang * Math.PI) / 180), a[1] + 0.62 * u * Math.sin((ang * Math.PI) / 180)];
    return <g key={sgn}><line x1={a[0]} y1={a[1]} x2={e[0]} y2={e[1]} stroke={L.shirt} strokeWidth={0.3 * u} strokeLinecap="round" /><line x1={a[0] + 0.07 * u} y1={a[1] + 0.05 * u} x2={e[0] + 0.07 * u} y2={e[1] + 0.05 * u} stroke={L.shirtShade} strokeWidth={0.08 * u} strokeLinecap="round" opacity={0.5} /><circle cx={e[0]} cy={e[1]} r={0.17 * u} fill={L.skin} /></g>;
  };
  const eye = (x: number) => <g><ellipse cx={x} cy={hy - 0.02 * u} rx={0.1 * u} ry={0.14 * u * open + 0.01 * u} fill={BLACK} /><circle cx={x - 0.03 * u} cy={hy - 0.07 * u} r={0.035 * u} fill={WHITE} opacity={open} /></g>;
  const mouth = expr === "happy" ? <path d={`M ${-0.17 * u} ${hy + 0.3 * u} Q 0 ${hy + 0.5 * u} ${0.17 * u} ${hy + 0.3 * u}`} stroke={BLACK} strokeWidth={0.05 * u} fill="none" strokeLinecap="round" />
    : expr === "surprised" || expr === "ouch" ? <ellipse cx={0} cy={hy + 0.38 * u} rx={0.09 * u} ry={0.12 * u} fill={BLACK} />
    : <path d={`M ${-0.12 * u} ${hy + 0.36 * u} Q 0 ${hy + 0.42 * u} ${0.12 * u} ${hy + 0.36 * u}`} stroke={BLACK} strokeWidth={0.05 * u} fill="none" strokeLinecap="round" />;
  const hairBack = L.hair === "ponytail" ? <path d={`M ${0.85 * u} ${hy - 0.3 * u} q ${0.55 * u} ${0.05 * u} ${0.4 * u} ${0.8 * u} q ${-0.2 * u} ${0.2 * u} ${-0.45 * u} ${-0.05 * u} z`} fill={L.hairColor} /> : null;
  const cap = (d: string) => <path d={d} fill={L.hairColor} />;
  return (
    <g transform={`scale(1 ${breath})`}>
      {[-1, 1].map((sg) => <g key={sg}><rect x={sg * 0.3 * u - 0.17 * u} y={hip} width={0.34 * u} height={-hip - 0.2 * u} rx={0.12 * u} fill={L.extra === "hoodie" ? G2 : G1} /><rect x={sg * 0.3 * u - 0.24 * u} y={-0.24 * u} width={0.48 * u} height={0.24 * u} rx={0.11 * u} fill={BLACK} /></g>)}
      {L.extra === "backpack" && <rect x={-bw - 0.16 * u} y={top + 0.1 * u} width={2 * bw + 0.32 * u} height={0.95 * u} rx={0.2 * u} fill={HOT2} />}
      {arm(-1, la)}
      <rect x={-bw} y={top} width={2 * bw} height={hip + 0.1 * u - top} rx={0.34 * u} fill={L.shirt} />
      <rect x={0.1 * bw} y={top} width={0.9 * bw} height={hip + 0.1 * u - top} rx={0.3 * u} fill={L.shirtShade} opacity={0.3} />
      {L.extra === "apron" && <g><rect x={-0.5 * bw} y={top + 0.5 * u} width={bw} height={0.65 * u} rx={0.12 * u} fill={WHITE} /><rect x={-0.5 * bw} y={top + 0.5 * u} width={0.12 * u} height={0.65 * u} fill={G4} />{[[-0.7, 0.3], [0.7, 0.4], [-0.5, 0.15]].map(([x, y], i) => <circle key={i} cx={x * bw} cy={top + y * u} r={0.06 * u} fill={WHITE} />)}</g>}
      {L.extra === "belly" && <g><ellipse cx={0} cy={top + 0.78 * u} rx={bw * 0.95} ry={0.5 * u} fill={L.shirt} /><ellipse cx={0.15 * bw} cy={top + 0.9 * u} rx={bw * 0.7} ry={0.4 * u} fill={L.shirtShade} opacity={0.35} /><circle cx={0} cy={top + 0.5 * u} r={0.045 * u} fill={G2} /><circle cx={0} cy={top + 0.7 * u} r={0.045 * u} fill={G2} /></g>}
      {L.extra === "hoodie" && <g><path d={`M ${-0.4 * u} ${top} Q 0 ${top + 0.3 * u} ${0.4 * u} ${top} Z`} fill={L.shirtShade} /><rect x={-0.4 * bw} y={top + 0.7 * u} width={0.8 * bw} height={0.3 * u} rx={0.1 * u} fill={L.shirtShade} opacity={0.6} /></g>}
      {L.extra === "backpack" && [-1, 1].map((sg) => <rect key={sg} x={sg * 0.32 * u - 0.05 * u} y={top} width={0.1 * u} height={0.8 * u} fill={HOT2} />)}
      {arm(1, ra)}
      {hairBack}
      <ellipse cx={0} cy={hy} rx={1.0 * u} ry={0.88 * u} fill={L.skin} />
      <ellipse cx={0.28 * u} cy={hy + 0.1 * u} rx={0.7 * u} ry={0.76 * u} fill={L.skinShade} opacity={0.25} />
      {L.hair === "bun" && <g><circle cx={0} cy={hy - 0.98 * u} r={0.34 * u} fill={L.hairColor} />{cap(`M ${-0.98 * u} ${hy - 0.1 * u} Q ${-0.9 * u} ${hy - 0.95 * u} 0 ${hy - 0.92 * u} Q ${0.9 * u} ${hy - 0.95 * u} ${0.98 * u} ${hy - 0.1 * u} Q ${0.5 * u} ${hy - 0.55 * u} 0 ${hy - 0.5 * u} Q ${-0.5 * u} ${hy - 0.55 * u} ${-0.98 * u} ${hy - 0.1 * u} Z`)}</g>}
      {L.hair === "peci" && <g><rect x={-0.72 * u} y={hy - 1.1 * u} width={1.44 * u} height={0.55 * u} rx={0.14 * u} fill={BLACK} /><rect x={-0.72 * u} y={hy - 0.68 * u} width={1.44 * u} height={0.1 * u} fill={YELLOW_D} /></g>}
      {L.hair === "ponytail" && cap(`M ${-0.98 * u} ${hy - 0.05 * u} Q ${-0.9 * u} ${hy - 0.95 * u} 0 ${hy - 0.92 * u} Q ${0.9 * u} ${hy - 0.95 * u} ${0.98 * u} ${hy - 0.05 * u} Q ${0.4 * u} ${hy - 0.5 * u} ${-0.2 * u} ${hy - 0.45 * u} Q ${-0.7 * u} ${hy - 0.4 * u} ${-0.98 * u} ${hy - 0.05 * u} Z`)}
      {L.hair === "cap" && <g>{cap(`M ${-0.98 * u} ${hy - 0.3 * u} Q ${-0.9 * u} ${hy - 1.0 * u} 0 ${hy - 0.98 * u} Q ${0.9 * u} ${hy - 1.0 * u} ${0.98 * u} ${hy - 0.3 * u} Z`)}<rect x={-1.25 * u} y={hy - 0.34 * u} width={1.0 * u} height={0.14 * u} rx={0.07 * u} fill={YELLOW_D} /></g>}
      <ellipse cx={-0.55 * u} cy={hy + 0.25 * u} rx={0.14 * u} ry={0.09 * u} fill={BLUSH} opacity={0.55} /><ellipse cx={0.55 * u} cy={hy + 0.25 * u} rx={0.14 * u} ry={0.09 * u} fill={BLUSH} opacity={0.55} />
      {eye(-0.34 * u)}{eye(0.34 * u)}
      <path d={`M ${-0.5 * u} ${hy - 0.26 * u - L.brow * 0.04 * u} L ${-0.2 * u} ${hy - 0.26 * u + L.brow * 0.04 * u}`} stroke={BLACK} strokeWidth={0.05 * u} strokeLinecap="round" />
      <path d={`M ${0.2 * u} ${hy - 0.26 * u + L.brow * 0.04 * u} L ${0.5 * u} ${hy - 0.26 * u - L.brow * 0.04 * u}`} stroke={BLACK} strokeWidth={0.05 * u} strokeLinecap="round" />
      {L.glasses && <g fill="none" stroke={G1} strokeWidth={0.05 * u}><circle cx={-0.34 * u} cy={hy - 0.02 * u} r={0.22 * u} /><circle cx={0.34 * u} cy={hy - 0.02 * u} r={0.22 * u} /><line x1={-0.12 * u} y1={hy - 0.02 * u} x2={0.12 * u} y2={hy - 0.02 * u} /></g>}
      {mouth}
      {L.mustache && <path d={`M ${-0.3 * u} ${hy + 0.27 * u} Q 0 ${hy + 0.18 * u} ${0.3 * u} ${hy + 0.27 * u} Q 0 ${hy + 0.3 * u} ${-0.3 * u} ${hy + 0.27 * u} Z`} fill={BLACK} />}
    </g>
  );
};

const Person: React.FC<{ who: string; tw: number; x: number; u: number; keys: PoseKey[]; now: number; amb: number; blink: number; hand?: (r: [number, number]) => React.ReactNode }> =
  ({ who, tw, x, u, keys, now, amb, blink, hand }) => {
    const p = poseAt(keys, now), top = -1.57 * u, sh: [number, number] = [0.52 * u * LOOKS[who].wf, top + 0.28 * u];
    const r: [number, number] = [sh[0] + 0.62 * u * Math.cos((p.ra * Math.PI) / 180), sh[1] + 0.62 * u * Math.sin((p.ra * Math.PI) / 180)];
    const open = blinkClosed(tw, blink) > 0.3 ? 0.15 : 1, breath = 1 + 0.006 * Math.sin(amb * TAU * 40 + x);
    return (
      <g transform={`translate(${x} ${FY})`}>
        <ellipse cx={0} cy={10} rx={1.6 * u} ry={0.18 * u} fill={BLACK} opacity={0.16} />
        <Folk u={u} look={LOOKS[who]} expr={p.expr} la={p.la} ra={p.ra} breath={breath} open={open} />
        {hand && <g transform={`translate(${r[0]} ${r[1]})`}>{hand(r)}</g>}
      </g>
    );
  };

const Phone: React.FC<{ u: number }> = ({ u }) => (
  <g transform={`translate(${0.1 * u} ${-0.3 * u}) rotate(-12)`}>
    <rect x={-0.17 * u} y={-0.33 * u} width={0.34 * u} height={0.6 * u} rx={0.06 * u} fill={G1} />
    <rect x={-0.13 * u} y={-0.28 * u} width={0.26 * u} height={0.46 * u} rx={0.04 * u} fill={STEAM} />
    <rect x={-0.1 * u} y={-0.2 * u} width={0.2 * u} height={0.05 * u} rx={0.02 * u} fill={WHITE} opacity={0.8} />
  </g>
);

const Bubble: React.FC<{ x: number; y: number; text: string; a: number; b: number; now: number; tail: number }> = ({ x, y, text, a, b, now, tail }) => {
  const o = win(now, a, b, 0.25), p = pop(now, a);
  if (o <= 0) return null;
  const w = text.length * 24 + 70;
  return (
    <g opacity={o} transform={`translate(${x} ${y}) scale(${p})`}>
      <path d={`M ${tail - 14} 32 L ${tail} 78 L ${tail + 20} 32 Z`} fill={WHITE} />
      <rect x={-w / 2} y={-34} width={w} height={74} rx={37} fill={WHITE} />
      <text x={0} y={16} fontSize={42} fill={BLACK} textAnchor="middle" style={bold(800)}>{text}</text>
    </g>
  );
};

/* ---------- screen pieces ---------- */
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

/** The four weeks of the month, one dot filling per week. */
const Weeks: React.FC<{ now: number }> = ({ now }) => {
  const o = win(now, CARDS.minggu.a, CARDS.minggu.out, 0.4);
  if (o <= 0) return null;
  return (
    <g opacity={o}>
      <rect x={SAFE.left} y={1260} width={SAFE.right - SAFE.left} height={130} rx={44} fill={WHITE} />
      <text x={SAFE.left + 40} y={1338} fontSize={46} fill={BLACK} style={bold(700)}>sebulan penuh</text>
      {BOARD.dots.map((a, i) => <circle key={i} cx={SAFE.left + 560 + i * 74} cy={1325} r={26} fill={now >= a ? YELLOW : G4} transform={now >= a ? `translate(${SAFE.left + 560 + i * 74} 1325) scale(${0.8 + 0.2 * pop(now, a)}) translate(${-(SAFE.left + 560 + i * 74)} -1325)` : undefined} />)}
    </g>
  );
};

/** The sugar count: a glass that takes three cubes, then three glasses a day. */
const Sugar: React.FC<{ now: number; amb: number }> = ({ now, amb }) => {
  const o = win(now, CARDS.gula.a, CARDS.gula.out, 0.4);
  if (o <= 0) return null;
  const more = pop(now, MORE_GLASSES);
  const glass = (x: number, k: number, key: number) => (
    <g key={key} transform={`translate(${x} 1490) scale(1.35)`}>
      <Tumbler kind="water" s={1} amb={amb} tea={false} />
      {CUBES.map((a, i) => <g key={i} transform={`translate(${-18 + i * 18} ${-14 - (i % 2) * 14}) scale(${pop(now, a) * k})`}><rect x={-9} y={-9} width={18} height={18} rx={3} fill={G3} /><rect x={-9} y={-9} width={18} height={14} rx={3} fill={WHITE} /></g>)}
    </g>
  );
  return (
    <g opacity={o}>
      <rect x={SAFE.left} y={1250} width={SAFE.right - SAFE.left} height={262} rx={44} fill={WHITE} />
      <text x={SAFE.left + 40} y={1318} fontSize={46} fill={BLACK} style={bold(700)}>3 sendok segelas</text>
      <text x={SAFE.right - 40} y={1318} fontSize={46} fill={BLACK} textAnchor="end" style={bold(800)} opacity={more}>× 3 gelas</text>
      {glass(300, 1, 0)}
      <g opacity={more} transform={`translate(0 0)`}>{glass(520, 1, 1)}{glass(740, 1, 2)}</g>
    </g>
  );
};

/** The hook claim at frame 0: a black box per line, the key words yellow, in the top third; the last 0.5 s of the outro brings it back (B41: the loop). */
const HookText: React.FC<{ now: number }> = ({ now }) => {
  const o = now > 20 ? clamp01((now - 99.4) / 0.4) : 1 - clamp01((now - 2.7) / 0.3);
  if (o <= 0) return null;
  const lines: [string, boolean][] = [["Habis makan", false], ["jangan es!", true]];
  return (
    <g opacity={o}>
      {lines.map(([ln, key], i) => (
        <g key={ln}>
          <rect x={SAFE.left} y={250 + i * 168} width={ln.length * 70 + 70} height={148} rx={26} fill={BLACK} />
          <text x={SAFE.left + 35} y={250 + i * 168 + 112} fontSize={128} fill={key ? YELLOW : WHITE} style={bold(800)}>{ln}</text>
        </g>
      ))}
    </g>
  );
};

const Scene = (props: SceneProps) => {
  const { beat, t, story } = props, now = props.clock;
  const total = story.beats.reduce((a, b) => a + b.dur, 0);
  const tw = ambTime(now), amb = loopClock(tw, total, 100) / 100;
  const cam = camAt(now), hook = hookAt(now), j = slashAt(now), hp = heroPose(hook, j), dx = through(DIMAS_X, now);
  const sting = beat.kind === "sting", outro = beat.kind === "outro", hookBeat = beat.kind === "hook";
  const tx = `translate(${W / 2} ${H / 2}) scale(${cam.z}) translate(${-cam.x} ${-cam.y})`;
  const hot = (now < 55.4 || now >= 69) && now < 84, iced = now >= 84 && now < 96;
  const dimasGlass = now >= 55.4 && now < 69;
  const jokoHand = (u: number) => (): React.ReactNode => hot || iced ? <g transform={`translate(${0.02 * u} ${0.12 * u})`}><Tumbler kind={hot ? "hot" : "ice"} s={u / 150} amb={amb} /></g> : null;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`}>
      <rect width={W} height={H} fill={G4} />
      <g transform={tx}>
        <Gedek />
        <SignBoard now={now} hook={hook} />
        <Chalkboard now={now} />
        <FoodCase />
        <Person who="sumi" tw={tw} x={CAST.sumi.x} u={CAST.sumi.u} keys={SUMI} now={now} amb={amb} blink={3.1} />
        <Table amb={amb} />
        <Person who="joko" tw={tw} x={CAST.joko.x} u={CAST.joko.u} keys={JOKO} now={now} amb={amb} blink={3.7} hand={jokoHand(CAST.joko.u)} />
        <Person who="tari" tw={tw} x={CAST.tari.x} u={CAST.tari.u} keys={TARI} now={now} amb={amb} blink={4.3}
          hand={now >= 31 && now < 96 ? () => <g transform={`translate(${0.02 * CAST.tari.u} ${0.12 * CAST.tari.u})`}><Tumbler kind="ice" s={CAST.tari.u / 150} amb={amb} tea={false} /></g> : undefined} />
        <Person who="dimas" tw={tw} x={dx} u={CAST.dimas.u} keys={DIMAS} now={now} amb={amb} blink={3.4}
          hand={(now >= 19.6 && now < 55.4) ? () => <Phone u={CAST.dimas.u} /> : dimasGlass ? () => <g transform={`translate(0 ${0.1 * CAST.dimas.u})`}><Tumbler kind="hot" s={CAST.dimas.u / 120} amb={amb} /></g> : now >= 86 && now < 96 ? () => <Tumbler kind="ice" s={CAST.dimas.u / 150} amb={amb} /> : undefined} />
        <Bubble x={dx - 40} y={1085} text="Bu, es itu cuma air biasa!" a={BUBBLES.dimas.a} b={BUBBLES.dimas.b} now={now} tail={-10} />
        <Bubble x={CAST.sumi.x + 90} y={1060} text="Buktikan dulu!" a={BUBBLES.sumi.a} b={BUBBLES.sumi.b} now={now} tail={-40} />
        <rect x={-3000} y={-3000} width={7000} height={7000} fill={YELLOW} opacity={hook} />
        {/* the hero: a glass of iced tea and the ban ring round it; both fly onto the sign board, the ring later jumps to the sugar jar */}
        <g transform={`translate(${hp.glass.x} ${hp.glass.y}) scale(${hp.glass.s})`}><g transform="translate(0 55)"><Tumbler kind="ice" s={1.1} amb={amb} /></g></g>
        <g transform={`translate(${hp.ring.x} ${hp.ring.y}) scale(${hp.ring.s})`}><Ban /></g>
      </g>
      <Card y={1260} title="Teh manis hangat" sub="pesanan tetap Pak Joko" a={CARDS.teh.a} out={CARDS.teh.out} now={now} />
      <Weeks now={now} />
      <Card y={1245} title="Pak Joko: naik 2 kg" sub="teh manis hangat" a={CARDS.joko.a} out={CARDS.joko.out} now={now} />
      <Card y={1390} title="Mbak Tari: tetap" sub="air es habis makan" a={CARDS.tari.a} out={CARDS.tari.out} now={now} />
      <Sugar now={now} amb={amb} />
      <Card y={1245} title="Air es: 0 kalori" sub="air putih tanpa gula" a={CARDS.nol.a} out={CARDS.nol.out} now={now} />
      <Card y={1390} title="Di perut: 37 °C" sub="jadi suhu tubuh" a={CARDS.suhu.a} out={CARDS.suhu.out} now={now} />
      <Card y={1260} title="Kalori berlebih" sub="misalnya gula di teh manis" a={CARDS.kalori.a} out={CARDS.kalori.out} now={now} />
      <Card y={1260} title="Gula: sesendok" sub="es batu tetap boleh" a={CARDS.akhir.a} out={CARDS.akhir.out} now={now} />
      {(hookBeat || outro) && <HookText now={now} />}
      {sting && <StingMark slug="minum-air-es-habis-makan-bikin" t={t} clock={now} />}
      {!hookBeat && !sting && !outro && <TopText key={beat.id} kicker={KICKER[beat.id]} headline={beat.text} t={t} />}
      {!hookBeat && !sting && !outro && <CaptionLayer beat={beat} t={t} />}
    </svg>
  );
};

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = (p) => <StoryVideo story={p.story} scene={Scene} layoutDebug={p.layoutDebug} />;
