/* Kartu tolmu nggak punya baterai, listriknya dikirim gerbang tol: look iso (the textured look, DESIGN-iso 10), voice first (B88). B106: three places on
   one strip, the camera whips between them: the reader on the toll kiosk (its lid opens on the board and its coil, the field rises and flips, the card
   comes down by a ruler, the field threads the card's coil and lights its chip), the toll plaza (four lanes, each with an island, a kiosk, a barrier,
   a lane light; cars queue, tap and leave; the office beyond), and the card on the car's dashboard (its three layers apart: the chip and the antenna's
   turns round its edge; the wallet). The viewer's card is the one green thing, their car the one blue one among grey ones (profile rule 10); yellow is
   the current and the lit chip; the field is white. The hook backdrop is the card's own printed face (B95). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO_VIVID as ISO, NAVY, NumberLabel, Pill, SAFE, SKIN_TONES, TopText, WHITE, YELLOW,
  darken as darker, lighten as lighter, makeShade,
  block, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, toneOf, useFonts, visible, type P2, type P3, type Poly, type StoryT, type Tones,
} from "../../src/design/index.ts";
import {
  ARM, CAR, CARD, CARD_K, CHIP, COIL, HERO_LANE, HOVER, ISL, ISLANDS, KH, KIOSK, LANES, ORIGIN, PLACE, RCOIL, RD, RULER_X, SLIDE, SPAN, TRAY, UNIT, WALLET,
  makePlan, stripAt, type PlaceId,
} from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const bold = { fontFamily: FONT_BOLD, fontWeight: 800 } as const;
const mono = { fontFamily: FONT_MONO } as const;
const TAU = Math.PI * 2;

// ------------------------------------------------------------------------------------------------------------------------------- the look
const NAVYT: Tones = [lighter(NAVY, 0.25), NAVY, darker(NAVY, 0.7)];
const WHITET: Tones = [WHITE, ISO.plastic[1], ISO.plastic[2]];
const CARDT: Tones = ISO.leaf;                                     // the viewer's card: the one green thing
const MYCAR: Tones = ISO.water;                                     // the viewer's car: the one blue car
const GREYS: Tones[] = [ISO.metal, WHITET, ISO.dark, ISO.sand, ISO.soil];   // no blue: the viewer's car is the one blue car
const KIOSKT: Tones = ISO.stone;
const COPPER = ISO.brass[1];
const PCB: Tones = [lighter(ISO.grass[2], 0.1), ISO.grass[2], darker(ISO.grass[2], 0.6)];
const FIELD = ISO.cloudWhite[0];
const SKIN = SKIN_TONES;
const UNIFORM = ISO.water[0], UNI_LEG = NAVY;                       // the toll officers: light-blue shirts, a white cross-strap, a brimmed cap
const LineCtx = React.createContext(1);
const lineOf = (fill: string) => darker(fill);
const lineW = (z: number) => 2.4 / z;
let SH: ReturnType<typeof makeShade> | null = null;
const sh = () => SH ??= makeShade([...Object.values(ISO).flat(), ...NAVYT, ...WHITET, ...PCB, ...SKIN.flat(), UNIFORM, UNI_LEG]);
const fillOf = (c: string) => sh().shade(c);
const Polys: React.FC<{ polys: readonly Poly[]; tones: Tones; opacity?: number }> = ({ polys, tones, opacity }) => {
  const w = React.useContext(LineCtx);
  return <g opacity={opacity}>{polys.map((p, i) => <polygon key={i} points={ptsAttr(p.pts)} fill={fillOf(tones[p.tone])} stroke={p.tone === 0 ? lighter(tones[0], 0.6) : lineOf(tones[p.tone])} strokeWidth={w} strokeLinejoin="round" />)}</g>;
};

// ------------------------------------------------------------------------------------------------------------------------------- solids
type V3 = [number, number, number];
const sub = (a: P3, b: P3): V3 => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
const cross = (a: P3, b: P3): V3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const dot = (a: P3, b: P3) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
const mean = (ps: readonly P3[]): P3 => [0, 1, 2].map((i) => ps.reduce((s, p) => s + p[i], 0) / ps.length) as unknown as P3;
/** The visible faces of a solid given by its faces' corner lists: outward normals from the solid's centre. */
function solid(faces: readonly (readonly P3[])[], u: number, o: P2): Poly[] {
  const c = mean(faces.flat()), out: Poly[] = [];
  for (const f of faces) {
    let n = cross(sub(f[1], f[0]), sub(f[2], f[0]));
    if (dot(n, sub(mean(f), c)) < 0) n = [-n[0], -n[1], -n[2]];
    if (visible(n)) out.push({ tone: toneOf(n), pts: f.map((p) => isoAt(p, u, o)) });
  }
  return out;
}
/** a prism: a profile (along, up) pushed across from v0 to v1; `at` maps (along, across, up) into the world */
const prism = (prof: readonly (readonly [number, number])[], v0: number, v1: number, at: (a: number, v: number, z: number) => P3) =>
  [...prof.map((p, i) => { const q = prof[(i + 1) % prof.length]; return [at(p[0], v0, p[1]), at(q[0], v0, q[1]), at(q[0], v1, q[1]), at(p[0], v1, p[1])]; }), prof.map((p) => at(p[0], v0, p[1])), prof.map((p) => at(p[0], v1, p[1]))];
const box8 = (a: P3, b: P3, f: (p: P3) => P3) => {
  const c: P3[] = []; for (const z of [a[2], b[2]]) for (const y of [a[1], b[1]]) for (const x of [a[0], b[0]]) c.push(f([x, y, z]));
  return [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].map((q) => q.map((i) => c[i]));
};
const boundsOf = (ps: readonly P3[]): { a: P3; b: P3 } => ({ a: [0, 1, 2].map((i) => Math.min(...ps.map((p) => p[i]))) as unknown as P3, b: [0, 1, 2].map((i) => Math.max(...ps.map((p) => p[i]))) as unknown as P3 });

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl], u = UNIT[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], u, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <Polys polys={block(a, b, u, o)} tones={tones} opacity={op} />;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  const ring = (c: P3, r: number, ax: P3, ay: P3, n = 24) => Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU; return P(c[0] + r * (Math.cos(a) * ax[0] + Math.sin(a) * ay[0]), c[1] + r * (Math.cos(a) * ax[1] + Math.sin(a) * ay[1]), c[2] + r * (Math.cos(a) * ax[2] + Math.sin(a) * ay[2])); });
  return { o, u, P, Box, flat, ring };
};
const K = { pembaca: kit("pembaca"), gerbang: kit("gerbang"), kartu: kit("kartu") };
type Kit = (typeof K)["pembaca"];
const seg = (k: Kit, a: P3, b: P3, c: string, sw: number, op = 1) => <line key={`${a}-${b}`} x1={k.P(...a)[0]} y1={k.P(...a)[1]} x2={k.P(...b)[0]} y2={k.P(...b)[1]} stroke={c} strokeWidth={sw} opacity={op} strokeLinecap="round" />;

type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
/** isoOrder, with a soft contact shadow under what stands on the floor (`so`: the shadow's offset in this place's metres; 0: none) */
const Ordered: React.FC<{ things: Thing[]; k: Kit; so?: number; floor?: number }> = ({ things, k, so = 0, floor = 0 }) => <>{isoOrder(things).map((x) => {
  const shade = so > 0 && Math.abs(x.a[2] - floor) < 0.01 && !/orang|jalan|lantai|aspal|pulau|kantor|pagar/.test(x.id);
  return <React.Fragment key={x.id}>
    {shade && <polygon points={k.flat(x.a[0] + 0.5 * so, x.a[1] + 0.2 * so, x.b[0] + so, x.b[1] + 0.7 * so, floor + 0.002)} fill={BLACK} opacity={0.22} filter="url(#lembut)" />}
    {x.node}
  </React.Fragment>;
})}</>;

// ------------------------------------------------------------------------------------------------------------------------------- the card
/** the antenna's turns as one spiral in the card's own plane (x along its length, y across), from the outer turn inwards, ending at the chip */
const spiral = (): P2[] => {
  const pts: P2[] = [];
  for (let j = 0; j < COIL.turns; j++) {
    const d = COIL.in0 + j * COIL.step, d2 = d + COIL.step;
    const x0 = -CARD.L / 2 + d, x1 = CARD.L / 2 - d, y0 = -CARD.W / 2 + d, y1 = CARD.W / 2 - d;
    pts.push([x0, y1], [x0, y0], [x1, y0], [x1, y1], [-CARD.L / 2 + d2, y1]);
  }
  pts.push([CHIP.x - CHIP.s / 2, CHIP.y + CHIP.s / 2]);
  return pts;
};
const SPIRAL = spiral();
const polyLen = (ps: readonly P2[]) => ps.slice(1).reduce((s, p, i) => s + Math.hypot(p[0] - ps[i][0], p[1] - ps[i][1]), 0);

/** The card: three layers (back, the white inlay with the antenna's copper turns and the chip, the printed face). `e` pulls the layers apart (the face
    slides back and up, so the inlay shows), `xray` fades the face so the turns show through, `lit` lights the chip, `cur` runs the current round the
    turns, `trace` runs a white tracer once along them. `at` is the card's centre at its bottom. */
const Card: React.FC<{ k: Kit; at: P3; e?: number; xray?: number; lit?: number; cur?: number; trace?: number; t: number; dark?: number }> = ({ k, at, e = 0, xray = 0, lit = 0, cur = 0, trace = -1, t, dark = 0 }) => {
  const T = CARD.T, L2 = CARD.L / 2, W2 = CARD.W / 2;
  const off: P3 = [0, -0.075 * e, 0.02 * e];
  const layer = (z0: number, d: P3) => solid(box8([at[0] - L2 + d[0], at[1] - W2 + d[1], at[2] + z0 + d[2]], [at[0] + L2 + d[0], at[1] + W2 + d[1], at[2] + z0 + T + d[2]], (p) => p), k.u, k.o);
  const on = (x: number, y: number, z: number): P2 => k.P(at[0] + x, at[1] + y, at[2] + z);
  const zi = 2 * T + 0.00005;
  const coilPts = SPIRAL.map((p) => on(p[0], p[1], zi));
  const coilD = `M ${coilPts.map((p) => `${p[0]} ${p[1]}`).join(" L ")}`;
  const len = polyLen(coilPts);
  const chipC = on(CHIP.x, CHIP.y, zi + 0.0003);
  const chip = [[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, b]) => on(CHIP.x + (a * CHIP.s) / 2, CHIP.y + (b * CHIP.s) / 2, zi + 0.0003));
  const zt = 3 * T + 0.00005;
  const fo = (x: number, y: number): P2 => k.P(at[0] + x + off[0], at[1] + y + off[1], at[2] + zt + off[2]);
  const faceOp = 1 - 0.78 * xray;
  const face = <g>
    <Polys polys={layer(2 * T, off)} tones={CARDT} opacity={faceOp} />
    <g opacity={faceOp}>
      {/* the print: two light bands, a dark strip and the contactless mark (no brand) */}
      <polygon points={ptsAttr([fo(-L2 + 0.004, -W2 + 0.012), fo(L2 - 0.004, -W2 + 0.012), fo(L2 - 0.004, -W2 + 0.019), fo(-L2 + 0.004, -W2 + 0.019)])} fill={lighter(CARDT[0], 0.5)} />
      <polygon points={ptsAttr([fo(-L2 + 0.004, W2 - 0.016), fo(L2 - 0.004, W2 - 0.016), fo(L2 - 0.004, W2 - 0.006), fo(-L2 + 0.004, W2 - 0.006)])} fill={darker(CARDT[2], 0.75)} />
      {[0.006, 0.0095, 0.013].map((r, i) => <polyline key={i} points={ptsAttr(Array.from({ length: 9 }, (_, q) => { const a = -0.7 + (q / 8) * 1.4; return fo(0.026 + r * Math.cos(a), -0.004 + r * Math.sin(a)); }))} fill="none" stroke={WHITE} strokeWidth={0.0011 * k.u} strokeLinecap="round" />)}
    </g>
  </g>;
  const faceFirst = e > 0.75;                                       // apart, the face lies behind the inlay; together, on top of it
  return (
    <g>
      <Polys polys={layer(0, [0, 0, 0])} tones={WHITET} />
      {faceFirst && face}
      <Polys polys={layer(T, [0, 0, 0])} tones={WHITET} />
      <path d={coilD} fill="none" stroke={COPPER} strokeWidth={0.0009 * k.u} strokeLinejoin="round" />
      <polygon points={ptsAttr(chip)} fill={lit > 0.02 ? YELLOW : G1} stroke={ISO.brass[0]} strokeWidth={0.0008 * k.u} />
      {trace >= 0 && trace <= 1 && <path d={coilD} fill="none" stroke={WHITE} strokeWidth={0.0022 * k.u} strokeLinecap="round" strokeDasharray={`${len * 0.12} ${len * 2}`} strokeDashoffset={-trace * len * 0.92} />}
      {!faceFirst && face}
      {cur > 0.01 && <path d={coilD} fill="none" stroke={YELLOW} strokeWidth={0.0014 * k.u} strokeLinecap="round" strokeDasharray={`${0.004 * k.u} ${0.005 * k.u}`} strokeDashoffset={-t * 0.03 * k.u} opacity={cur} />}
      {lit > 0.02 && <g opacity={lit}>
        {[0.034, 0.022, 0.013].map((r, i) => <circle key={i} cx={chipC[0]} cy={chipC[1]} r={r * k.u} fill={YELLOW} opacity={0.22 + i * 0.22} />)}
        <circle cx={chipC[0]} cy={chipC[1]} r={0.005 * k.u} fill={WHITE} />
        {Array.from({ length: 8 }, (_, i) => { const a = (i / 8) * TAU + 0.2; return <line key={i} x1={chipC[0] + Math.cos(a) * 0.017 * k.u} y1={chipC[1] + Math.sin(a) * 0.017 * k.u} x2={chipC[0] + Math.cos(a) * 0.036 * k.u} y2={chipC[1] + Math.sin(a) * 0.036 * k.u} stroke={YELLOW} strokeWidth={0.0022 * k.u} strokeLinecap="round" />; })}
      </g>}
      {dark > 0.01 && <g opacity={dark}>
        <circle cx={chipC[0]} cy={chipC[1] - 0.03 * k.u} r={0.016 * k.u} fill={WHITE} stroke={G3} strokeWidth={0.0015 * k.u} />
        <circle cx={chipC[0]} cy={chipC[1] - 0.03 * k.u} r={0.009 * k.u} fill="none" stroke={G1} strokeWidth={0.0024 * k.u} strokeDasharray={`${0.046 * k.u} ${0.011 * k.u}`} transform={`rotate(-107 ${chipC[0]} ${chipC[1] - 0.03 * k.u})`} strokeLinecap="round" />
        <line x1={chipC[0]} y1={chipC[1] - 0.043 * k.u} x2={chipC[0]} y2={chipC[1] - 0.031 * k.u} stroke={G1} strokeWidth={0.0024 * k.u} strokeLinecap="round" />
      </g>}
    </g>
  );
};
const cardBox = (at: P3, e = 0): { a: P3; b: P3 } => ({
  a: [at[0] - CARD.L / 2, at[1] - CARD.W / 2 - 0.075 * e, at[2]],
  b: [at[0] + CARD.L / 2, at[1] + CARD.W / 2, at[2] + 3 * CARD.T + 0.02 * e],
});

// ------------------------------------------------------------------------------------------------------------------------------- place 1: the reader
const Pembaca: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.pembaca, P = k.P, w = React.useContext(LineCtx), m = Pl.m;
  const things: Thing[] = [];
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  const lit = Pl.chipLit(t);
  // the kiosk: its body runs off the bottom of the frame; on its top the reader's recess (the board and the coil under the lid), the LEDs, the arrow
  add("kios", [KIOSK.x0, KIOSK.y0, KIOSK.z0], [KIOSK.x1, KIOSK.y1, 0], <g>
    <k.Box a={[KIOSK.x0, KIOSK.y0, KIOSK.z0]} b={[KIOSK.x1, KIOSK.y1, 0]} tones={KIOSKT} />
    {[-0.05, -0.09].map((z) => <polygon key={z} points={ptsAttr([P(KIOSK.x0, KIOSK.y1 + 0.001, z), P(KIOSK.x1, KIOSK.y1 + 0.001, z), P(KIOSK.x1, KIOSK.y1 + 0.001, z - 0.018), P(KIOSK.x0, KIOSK.y1 + 0.001, z - 0.018)])} fill={z === -0.05 ? YELLOW : G1} opacity={0.9} />)}
    <polygon points={k.flat(RD.x0 - 0.012, RD.y0 - 0.012, RD.x1 + 0.012, RD.y1 + 0.012, 0.0002)} fill={fillOf(NAVYT[0])} stroke={lineOf(NAVY)} strokeWidth={w} />
    <polygon points={k.flat(RD.x0, RD.y0, RD.x1, RD.y1, 0.0004)} fill={fillOf(PCB[0])} stroke={lighter(PCB[0], 0.4)} strokeWidth={w} />
    {Array.from({ length: RCOIL.turns }, (_, j) => { const d = RCOIL.in0 + j * RCOIL.step; return <polygon key={j} points={k.flat(RD.x0 + d, RD.y0 + d, RD.x1 - d, RD.y1 - d, 0.0006)} fill="none" stroke={COPPER} strokeWidth={0.0018 * k.u} />; })}
    <k.Box a={[RD.x1 - 0.03, RD.y1 - 0.025, 0.0004]} b={[RD.x1 - 0.014, RD.y1 - 0.01, 0.0034]} tones={NAVYT} />
    {[0, 1, 2].map((i) => { const c = P(0.16 + i * 0.03, 0.1, 0.0005), on2 = i === 2 && Pl.write(t) >= 1 && t < m.palang; return <ellipse key={i} cx={c[0]} cy={c[1]} rx={0.008 * k.u} ry={0.0046 * k.u} fill={on2 ? ISO.leaf[0] : i === 0 && lit > 0.5 ? YELLOW : G2} stroke={G1} strokeWidth={w} />; })}
    <polygon points={ptsAttr([P(0.16, -0.16, 0.0005), P(0.24, -0.16, 0.0005), P(0.24, -0.1, 0.0005), P(0.16, -0.1, 0.0005)])} fill={G1} stroke={G2} strokeWidth={w} />
  </g>);
  // the lid: hinged on the far edge, opening up and back on "kumparan"
  const th = Pl.lid(t) * Math.PI;   // the lid flips right over and lies flat behind its hinge, out of the field's way
  const hinge = (p: P3): P3 => { const yr = p[1] - RD.y0, zr = p[2] - RD.lid, c = Math.cos(th), s = Math.sin(th); return [p[0], RD.y0 + yr * c - zr * s, RD.lid + yr * s + zr * c]; };
  const lidFaces = box8([RD.x0, RD.y0, 0.0004], [RD.x1, RD.y1, RD.lid], hinge);
  const lb = boundsOf(lidFaces.flat());
  add("tutup", lb.a, lb.b, <g>
    <Polys polys={solid(lidFaces, k.u, k.o)} tones={WHITET} />
    {th < 1.4 && [0.018, 0.03, 0.042].map((r, i) => <polyline key={i} points={ptsAttr(Array.from({ length: 11 }, (_, q) => { const a = -0.8 + (q / 10) * 1.6; return k.P(...hinge([-0.02 + r * Math.cos(a), r * Math.sin(a), RD.lid + 0.0002])); }))} fill="none" stroke={ISO.stone[1]} strokeWidth={0.003 * k.u} strokeLinecap="round" />)}
  </g>, ["kios"]);
  // the ruler beside the card while it comes down
  const ru = Pl.ruler(t);
  if (ru > 0.01) add("penggaris", [RULER_X - 0.006, 0.025, 0], [RULER_X + 0.006, 0.031, 0.14], <g opacity={ru}>
    <k.Box a={[RULER_X - 0.006, 0.025, 0]} b={[RULER_X + 0.006, 0.031, 0.14]} tones={WHITET} />
    {Array.from({ length: 15 }, (_, i) => seg(k, [RULER_X - 0.006, 0.0312, i * 0.01], [RULER_X - 0.006 + (i % 5 === 0 ? 0.01 : 0.005), 0.0312, i * 0.01], i === 10 ? YELLOW : G1, (i === 10 ? 0.003 : 0.0012) * k.u))}
  </g>, ["kios"]);
  // the card
  const cz = Pl.cardZ(t);
  if (cz < 0.3) {
    const at: P3 = [0, 0, cz];
    add("kartu", cardBox(at).a, cardBox(at).b, <Card k={k} at={at} xray={Pl.xray(t)} lit={lit} cur={Pl.current(t)} t={t} />);
  }
  // the field over the coil (air: after every object): loops from the coil's middle up and round to its outside, in two planes; they flip
  const fd = Pl.field(t), fl = Pl.flipSign(t);
  const loops: React.ReactNode[] = [];
  if (fd > 0.01) {
    const through = 0.5 + 0.5 * Pl.xray(t);
    [[0.022, 0.07], [0.04, 0.115], [0.062, 0.165]].forEach(([c, h], i) => {
      for (const [ax, ay] of [[1, 0], [-1, 0], [0, 1], [0, -1]] as const) {
        const pts = Array.from({ length: 25 }, (_, q) => { const a = (q / 24) * Math.PI, r = c - c * Math.cos(a); return P(ax * r, ay * r, h * Math.sin(a) + 0.006); });
        const mid = P(ax * c, ay * c, h + 0.006), dir = fl >= 0 ? 1 : -1;
        const tip = P(ax * (c + dir * 0.006), ay * (c + dir * 0.006), h + 0.006);
        const th2 = Math.atan2(tip[1] - mid[1], tip[0] - mid[0]);
        const op = fd * (0.45 + 0.45 * Math.abs(fl)) * (h > HOVER ? through : 1) * (1 - 0.5 * lit);   // the lit chip, not the field, is the brightest thing
        loops.push(<g key={`${i}${ax}${ay}`} opacity={op}>
          <polyline points={ptsAttr(pts)} fill="none" stroke={FIELD} strokeWidth={(i === 2 ? 3.2 : 2.4) * w} strokeLinecap="round" />
          <path d={`M ${mid[0] + Math.cos(th2) * 9 * w} ${mid[1] + Math.sin(th2) * 9 * w} L ${mid[0] + Math.cos(th2 + 2.5) * 9 * w} ${mid[1] + Math.sin(th2 + 2.5) * 9 * w} L ${mid[0] + Math.cos(th2 - 2.5) * 9 * w} ${mid[1] + Math.sin(th2 - 2.5) * 9 * w} Z`} fill={FIELD} />
        </g>);
      }
    });
    const c0 = P(0, 0, 0.006), c1 = P(0, 0, 0.2);
    loops.push(<line key="axis" x1={c0[0]} y1={c0[1]} x2={c1[0]} y2={c1[1]} stroke={FIELD} strokeWidth={3 * w} opacity={fd * 0.7} strokeDasharray={`${12 * w} ${8 * w}`} strokeDashoffset={-t * 120 * w * (fl >= 0 ? 1 : -1)} />);
  }
  // the hook's waves: rings rising from the reader to the card
  const wv = Pl.waves(t);
  const rings = wv > 0.01 ? [0, 1, 2].map((i) => {
    const ph = ((t * 1.1) + i / 3) % 1, z = 0.006 + ph * (Math.max(cz, 0.02) - 0.008), s = 0.05 + 0.03 * ph;
    return <polygon key={i} points={k.flat(-s, -s * 0.7, s, s * 0.7, z)} fill="none" stroke={FIELD} strokeWidth={3 * w} opacity={wv * (1 - ph) * 0.9} strokeLinejoin="round" />;
  }) : null;
  return (
    <g>
      <Ordered things={things} k={k} />
      {rings}
      {loops}
      {ru > 0.01 && cz < 0.2 && (() => { const a = P(RULER_X - 0.006, 0.028, cz), b = P(CARD.L / 2, 0, cz); return <line x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={YELLOW} strokeWidth={3 * w} strokeDasharray={`${10 * w} ${7 * w}`} opacity={ru} />; })()}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- place 2: the toll plaza
/** a car: a side profile pushed across its width (an MPV or a sedan), wheels and glass on the near (+y) side, the rear glass and lights facing the
    camera (the cars drive away to -x) */
const MPV: [number, number][] = [[-2.2, 0.32], [-2.2, 0.85], [-1.55, 1.0], [-0.95, 1.62], [1.95, 1.66], [2.2, 1.5], [2.2, 0.32]];
const SEDAN: [number, number][] = [[-2.25, 0.3], [-2.25, 0.78], [-1.4, 0.95], [-0.7, 1.42], [0.75, 1.44], [1.5, 1.0], [2.25, 0.92], [2.25, 0.3]];
const roofOf = (sedan: boolean) => sedan ? 1.44 : 1.66;
const Car: React.FC<{ k: Kit; x: number; y: number; tones: Tones; sedan?: boolean; driver?: boolean }> = ({ k, x, y, tones, sedan, driver }) => {
  const w = React.useContext(LineCtx), P = k.P, W2 = CAR.W / 2;
  const prof = sedan ? SEDAN : MPV;
  const yN = y + W2 + 0.004;
  const glass = (pts: [number, number][]) => <polygon points={ptsAttr(pts.map(([a, z]) => P(x + a, yN, z)))} fill={fillOf(NAVYT[1])} stroke={lineOf(NAVY)} strokeWidth={w} />;
  const rearX = x + prof[prof.length - 1][0] + 0.004;
  return (
    <g>
      <Polys polys={solid(prism(prof, y - W2, y + W2, (a, v, z) => [x + a, v, z]), k.u, k.o)} tones={tones} />
      {sedan ? glass([[-0.6, 1.0], [-0.5, 1.36], [0.7, 1.38], [1.3, 1.0]]) : glass([[-0.85, 1.1], [-0.75, 1.55], [1.85, 1.58], [1.95, 1.1]])}
      {seg(k, [x + 0.35, yN, 1.02], [x + 0.35, yN, sedan ? 1.4 : 1.6], darker(tones[1], 0.7), 0.07 * k.u)}
      {driver && <g>
        <circle cx={P(x - 0.45, yN, 1.3)[0]} cy={P(x - 0.45, yN, 1.3)[1]} r={0.13 * k.u} fill={fillOf(SKIN[0][1])} />
        <path d={`M ${P(x - 0.58, yN, 1.33)[0]} ${P(x - 0.58, yN, 1.33)[1]} Q ${P(x - 0.45, yN, 1.5)[0]} ${P(x - 0.45, yN, 1.5)[1]} ${P(x - 0.32, yN, 1.33)[0]} ${P(x - 0.32, yN, 1.33)[1]} Z`} fill={G1} />
      </g>}
      {seg(k, [x - 0.4, yN, 0.75], [x - 0.15, yN, 0.75], darker(tones[1], 0.6), 0.04 * k.u)}
      {seg(k, [x + 0.6, yN, 0.75], [x + 0.85, yN, 0.75], darker(tones[1], 0.6), 0.04 * k.u)}
      {[-1.45, 1.45].map((a) => <g key={a}>
        <polygon points={ptsAttr(k.ring([x + a, yN + 0.002, 0.33], 0.33, [1, 0, 0], [0, 0, 1]))} fill={G1} />
        <polygon points={ptsAttr(k.ring([x + a, yN + 0.004, 0.33], 0.15, [1, 0, 0], [0, 0, 1]))} fill={ISO.metal[1]} />
      </g>)}
      <polygon points={ptsAttr([P(rearX, y - W2 + 0.18, sedan ? 0.84 : 1.12), P(rearX, y + W2 - 0.18, sedan ? 0.84 : 1.12), P(rearX, y + W2 - 0.18, sedan ? 0.88 : 1.42), P(rearX, y - W2 + 0.18, sedan ? 0.88 : 1.42)])} fill={fillOf(NAVYT[2])} />
      {[-1, 1].map((sd) => <polygon key={sd} points={ptsAttr([P(rearX + 0.001, y + sd * (W2 - 0.08), 0.68), P(rearX + 0.001, y + sd * (W2 - 0.32), 0.68), P(rearX + 0.001, y + sd * (W2 - 0.32), 0.8), P(rearX + 0.001, y + sd * (W2 - 0.08), 0.8)])} fill={ISO.organ[1]} />)}
    </g>
  );
};
/** a toll officer (a billboard): dark trousers, a light-blue uniform shirt with a white cross-strap, a brimmed cap; `walk` swings the legs */
const Officer: React.FC<{ k: Kit; at: P3; n: number; walk?: number; face?: 1 | -1; wave?: boolean }> = ({ k, at, n, walk, face = 1, wave }) => {
  const w = React.useContext(LineCtx), U = k.u * (0.96 + 0.06 * (n % 3)), [x, y] = k.P(...at);
  const skin = SKIN[(n + 1) % 2][n % 2], sw = walk === undefined ? 0 : Math.sin(walk) * 0.1 * U;
  const Y = (h: number) => y - h * U;
  return (
    <g>
      <ellipse cx={x} cy={y} rx={0.27 * U} ry={0.12 * U} fill={BLACK} opacity={0.16} />
      {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 0.09 * U - 0.07 * U + sd * sw} y={Y(0.84)} width={0.14 * U} height={0.8 * U} rx={0.04 * U} fill={UNI_LEG} />)}
      {[-1, 1].map((sd) => <ellipse key={`f${sd}`} cx={x + sd * 0.09 * U + sd * sw + face * 0.04 * U} cy={y - 0.03 * U} rx={0.09 * U} ry={0.04 * U} fill={G1} />)}
      <rect x={x - 0.23 * U} y={Y(1.42)} width={0.46 * U} height={0.64 * U} rx={0.09 * U} fill={fillOf(UNIFORM)} stroke={lineOf(UNIFORM)} strokeWidth={w} />
      <path d={`M ${x - 0.2 * U} ${Y(1.38)} L ${x + 0.2 * U} ${Y(0.84)} M ${x + 0.2 * U} ${Y(1.38)} L ${x - 0.2 * U} ${Y(0.84)}`} stroke={WHITE} strokeWidth={0.05 * U} />
      <line x1={x - 0.24 * U} y1={Y(1.34)} x2={x - 0.3 * U - sw * 0.5} y2={Y(0.9)} stroke={darker(UNIFORM, 0.85)} strokeWidth={0.1 * U} strokeLinecap="round" />
      <line x1={x + 0.24 * U} y1={Y(1.34)} x2={wave ? x + 0.36 * U : x + 0.3 * U + sw * 0.5} y2={wave ? Y(1.72) : Y(0.9)} stroke={darker(UNIFORM, 0.85)} strokeWidth={0.1 * U} strokeLinecap="round" />
      <circle cx={wave ? x + 0.36 * U : x + 0.3 * U + sw * 0.5} cy={wave ? Y(1.76) : Y(0.86)} r={0.055 * U} fill={skin} />
      <circle cx={x - 0.3 * U - sw * 0.5} cy={Y(0.86)} r={0.055 * U} fill={skin} />
      <circle cx={x} cy={Y(1.62)} r={0.15 * U} fill={fillOf(skin)} stroke={lineOf(skin)} strokeWidth={w} />
      <path d={`M ${x - 0.16 * U} ${Y(1.68)} Q ${x} ${Y(1.86)} ${x + 0.16 * U} ${Y(1.68)} Z`} fill={NAVY} />
      <rect x={face > 0 ? x - 0.02 * U : x - 0.22 * U} y={Y(1.7)} width={0.24 * U} height={0.035 * U} rx={0.015 * U} fill={NAVY} />
      {[-1, 1].map((sd) => <circle key={`e${sd}`} cx={x + sd * 0.05 * U + face * 0.03 * U} cy={Y(1.6)} r={0.017 * U} fill={G1} />)}
    </g>
  );
};
const personBox = (x: number, y: number, z = 0): { a: P3; b: P3 } => ({ a: [x - 0.25, y - 0.25, z], b: [x + 0.25, y + 0.25, z + 1.9] });

const Gerbang: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.gerbang, P = k.P, w = React.useContext(LineCtx), m = Pl.m;
  const things: Thing[] = [];
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  const h = ISL.h;
  ISLANDS.forEach((yi, j) => {
    add(`pulau${j}`, [ISL.x0, yi - ISL.w / 2, 0], [ISL.x1, yi + ISL.w / 2, h], <g>
      <k.Box a={[ISL.x0, yi - ISL.w / 2, 0]} b={[ISL.x1, yi + ISL.w / 2, h]} tones={WHITET} />
      {Array.from({ length: 5 }, (_, q) => <polygon key={q} points={ptsAttr([P(ISL.x0 + q * 0.36, yi + ISL.w / 2 + 0.002, 0), P(ISL.x0 + q * 0.36 + 0.18, yi + ISL.w / 2 + 0.002, 0), P(ISL.x0 + q * 0.36 + 0.18, yi + ISL.w / 2 + 0.002, h), P(ISL.x0 + q * 0.36, yi + ISL.w / 2 + 0.002, h)])} fill={G1} />)}
      <polygon points={k.flat(ISL.x0, yi - ISL.w / 2, ISL.x0 + 1.6, yi + ISL.w / 2, h + 0.002)} fill={YELLOW} opacity={0.9} />
    </g>);
    // a lamp post at the island's near end
    add(`tiang-lampu${j}`, [4.85, yi - 0.06, h], [4.97, yi + 0.06, 7.4], <k.Box a={[4.85, yi - 0.06, h]} b={[4.97, yi + 0.06, 7.4]} tones={ISO.metal} />, [`pulau${j}`]);
    add(`lampu${j}`, [4.6, yi - 1.6, 7.4], [5.2, yi + 0.06, 7.6], <g>
      <k.Box a={[4.85, yi - 1.6, 7.4]} b={[4.97, yi + 0.06, 7.52]} tones={ISO.metal} />
      <k.Box a={[4.6, yi - 1.7, 7.3]} b={[5.2, yi - 1.3, 7.42]} tones={NAVYT} />
    </g>);
    if (j === 0) return;
    const lane = j - 1;
    // the lane's kiosk (its reader on top at the lane side), the barrier housing and its arm, the lane light
    add(`kios${j}`, [-0.3, yi - 0.45, h], [0.3, yi + 0.05, KH], <g>
      <k.Box a={[-0.3, yi - 0.45, h]} b={[0.3, yi + 0.05, KH]} tones={KIOSKT} />
      <polygon points={k.flat(-0.12, yi - 0.42, 0.12, yi - 0.22, KH + 0.002)} fill={WHITE} stroke={G3} strokeWidth={w} />
      <polygon points={ptsAttr([P(-0.3, yi + 0.052, KH - 0.12), P(0.3, yi + 0.052, KH - 0.12), P(0.3, yi + 0.052, KH - 0.3), P(-0.3, yi + 0.052, KH - 0.3)])} fill={YELLOW} opacity={0.85} />
    </g>, [`pulau${j}`]);
    add(`rumah-palang${j}`, [ARM.x - 0.22, yi - 0.38, h], [ARM.x + 0.22, yi + 0.06, 1.2], <g>
      <k.Box a={[ARM.x - 0.22, yi - 0.38, h]} b={[ARM.x + 0.22, yi + 0.06, 1.2]} tones={ISO.sand} />
      <polygon points={ptsAttr(k.ring([ARM.x + 0.221, yi - 0.16, 0.85], 0.1, [0, 1, 0], [0, 0, 1]))} fill={G1} />
    </g>, [`pulau${j}`]);
    const open = Pl.armOpen(lane, t), a = open * 1.45, py = yi - 0.4;
    const armMap = (p: P3): P3 => [p[0], py + p[1] * Math.cos(a), ARM.z - p[1] * Math.sin(a) + p[2]];
    const armFaces = box8([ARM.x - 0.045, -ARM.len, -0.045], [ARM.x + 0.045, 0, 0.045], armMap);
    const ab = boundsOf(armFaces.flat());
    add(`lengan-palang${j}`, ab.a, ab.b, <g>
      <Polys polys={solid(armFaces, k.u, k.o)} tones={WHITET} />
      {Array.from({ length: 4 }, (_, q) => { const y0 = -ARM.len + q * 0.72, y1 = y0 + 0.36; return <polygon key={q} points={ptsAttr([armMap([ARM.x + 0.046, y0, 0.046]), armMap([ARM.x + 0.046, y1, 0.046]), armMap([ARM.x + 0.046, y1, -0.046]), armMap([ARM.x + 0.046, y0, -0.046])].map((p) => P(...p)))} fill={NAVY} />; })}
    </g>, [`rumah-palang${j}`]);
    const go = open > 0.6;
    add(`lampu-jalur${j}`, [ARM.x - 0.85, yi - 0.12, h], [ARM.x - 0.65, yi + 0.12, 2.2], <g>
      <k.Box a={[ARM.x - 0.78, yi - 0.04, h]} b={[ARM.x - 0.72, yi + 0.04, 1.8]} tones={ISO.metal} />
      <k.Box a={[ARM.x - 0.85, yi - 0.12, 1.8]} b={[ARM.x - 0.65, yi + 0.12, 2.2]} tones={NAVYT} />
      <polygon points={ptsAttr(k.ring([ARM.x - 0.649, yi, go ? 1.9 : 2.1], 0.06, [0, 1, 0], [0, 0, 1], 16))} fill={go ? ISO.leaf[0] : ISO.organ[1]} />
    </g>, [`pulau${j}`]);
    // the lane's cars
    const yl = LANES[lane];
    for (const c of Pl.laneCars(lane, t)) {
      if (c.x < -40 || c.x > 40) continue;
      const hero = lane === HERO_LANE && c.i === -1;
      const n = ((c.i % 7) + 7) % 7, sedan = !hero && (n * 3 + lane) % 3 === 0;
      const id = hero ? "mobil-kamu" : `mobil${lane}-${c.i}`;
      add(id, [c.x - CAR.L / 2 - 0.05, yl - CAR.W / 2, 0], [c.x + CAR.L / 2 + 0.05, yl + CAR.W / 2 + 0.01, roofOf(sedan)], <Car k={k} x={c.x} y={yl} tones={hero ? MYCAR : GREYS[(n + lane * 2) % GREYS.length]} sedan={sedan} driver={hero} />);
      if (hero) {
        // the driver's arm out of the window, the card held over the reader until "menjauh"
        const r = Pl.reach(t), sh0: P3 = [c.x - 0.45, yl + CAR.W / 2 + 0.02, 1.15];
        const hand: P3 = [sh0[0], sh0[1] + (yi - 0.32 - sh0[1]) * r, sh0[2] + (KH + 0.05 - sh0[2]) * r];
        if (r > 0.02) {
          const ps: P3[] = [sh0, hand];
          const bb = boundsOf(ps);
          add("lengan", [bb.a[0] - 0.08, bb.a[1], bb.a[2] - 0.05], [bb.b[0] + 0.08, bb.b[1] + 0.05, bb.b[2] + 0.06], <g>
            {seg(k, sh0, hand, fillOf(ISO.stone[0]), 0.11 * k.u)}
            <circle cx={P(...hand)[0]} cy={P(...hand)[1]} r={0.06 * k.u} fill={SKIN[0][1]} />
            <polygon points={k.flat(hand[0] - CARD.L / 2, hand[1] - CARD.W / 2 - 0.02, hand[0] + CARD.L / 2, hand[1] + CARD.W / 2 - 0.02, hand[2] + 0.01)} fill={fillOf(CARDT[0])} stroke={lineOf(CARDT[1])} strokeWidth={w} />
          </g>, ["mobil-kamu", `kios${j}`, `pulau${j}`]);
        }
      }
    }
  });
  // the officers: one on the first island, one walking the office's walkway; the office with its glass band and sign
  add("orang-petugas0", personBox(-6.6, ISLANDS[0], h).a, personBox(-6.6, ISLANDS[0], h).b, <Officer k={k} at={[-6.6, ISLANDS[0], h]} n={3} face={1} wave={t > m.uang && t < m.dalam} />, ["pulau0"]);
  const wx = Pl.walker(0, 1, t, 18);
  add("orang-jalan", personBox(wx, -10.6).a, personBox(wx, -10.6).b, <Officer k={k} at={[wx, -10.6, 0]} n={8} face={1} walk={(t * TAU * Math.round(1.2 * Pl.total)) / Pl.total} />);
  add("kantor", [-16, -14.5, 0], [4, -11.2, 4.2], <g>
    <k.Box a={[-16, -14.5, 0]} b={[4, -11.2, 4.2]} tones={ISO.wall} />
    <polygon points={ptsAttr([P(-15.5, -11.199, 1.2), P(3.5, -11.199, 1.2), P(3.5, -11.199, 2.6), P(-15.5, -11.199, 2.6)])} fill={fillOf(NAVYT[1])} />
    {Array.from({ length: 13 }, (_, i) => seg(k, [-15.5 + i * 1.58, -11.198, 1.2], [-15.5 + i * 1.58, -11.198, 2.6], ISO.wall[0], 0.08 * k.u))}
    <polygon points={ptsAttr([P(-9, -11.198, 2.9), P(-2, -11.198, 2.9), P(-2, -11.198, 3.8), P(-9, -11.198, 3.8)])} fill={fillOf(NAVYT[1])} />
    <text transform={`matrix(0.866,0.5,0,1,${P(-8.6, -11.197, 3.05)[0]},${P(-8.6, -11.197, 3.05)[1]})`} fontSize={0.62 * k.u} fill={WHITE} style={bold}>GERBANG TOL</text>
  </g>);
  add("pagar", [-40, 10.4, 0], [40, 11.4, 0.9], <k.Box a={[-40, 10.4, 0]} b={[40, 11.4, 0.9]} tones={ISO.grass} />);
  return (
    <g>
      <polygon points={k.flat(-60, -11.2, 60, 40, -0.001)} fill={fillOf(ISO.grass[1])} />
      <polygon points={k.flat(-60, -10, 60, 10, 0)} fill={fillOf(ISO.dark[1])} />
      <polygon points={k.flat(-60, -11.2, 60, -10, 0.001)} fill={fillOf(ISO.plastic[1])} />
      {ISLANDS.map((yi) => [[-60, ISL.x0], [ISL.x1, 60]].map(([a, b]) => Array.from({ length: Math.floor((b - a) / 3) }, (_, q) => <React.Fragment key={`${yi}${a}${q}`}>{seg(k, [a + q * 3 + 0.5, yi, 0.002], [a + q * 3 + 2, yi, 0.002], WHITE, 0.12 * k.u, 0.8)}</React.Fragment>)))}
      {[-10, 10].map((yy) => <React.Fragment key={yy}>{seg(k, [-60, yy + (yy < 0 ? 0.2 : -0.2), 0.002], [60, yy + (yy < 0 ? 0.2 : -0.2), 0.002], WHITE, 0.12 * k.u, 0.8)}</React.Fragment>)}
      <Ordered things={things} k={k} so={0.5} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- place 3: the dashboard
const Kartu: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.kartu, P = k.P, w = React.useContext(LineCtx), m = Pl.m;
  const things: Thing[] = [];
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  // the dashboard's top with its rubber tray, the ridge under the windscreen with its vent
  add("dasbor", [-0.6, -0.5, -0.25], [0.6, 0.35, 0], <g>
    <k.Box a={[-0.6, -0.5, -0.25]} b={[0.6, 0.35, 0]} tones={ISO.dark} />
    <polygon points={k.flat(TRAY.x0, TRAY.y0, TRAY.x1, TRAY.y1, 0.0002)} fill={fillOf(NAVYT[1])} stroke={lineOf(NAVY)} strokeWidth={w} />
    {Array.from({ length: 14 }, (_, i) => <React.Fragment key={i}>{seg(k, [TRAY.x0 + 0.006, TRAY.y0 + 0.006 + i * 0.01, 0.0004], [TRAY.x1 - 0.006, TRAY.y0 + 0.006 + i * 0.01, 0.0004], NAVYT[0], 0.0015 * k.u, 0.6)}</React.Fragment>)}
  </g>);
  add("lis-kaca", [-0.6, -0.5, 0], [0.6, -0.4, 0.05], <g>
    <k.Box a={[-0.6, -0.5, 0]} b={[0.6, -0.4, 0.05]} tones={ISO.dark} />
    {Array.from({ length: 18 }, (_, i) => seg(k, [-0.3 + i * 0.025, -0.45, 0.0502], [-0.3 + i * 0.025, -0.41, 0.0502], G1, 0.008 * k.u))}
  </g>);
  // a car key with its fob, lying beyond the tray
  add("kunci", [-0.2, 0.07, 0], [-0.14, 0.11, 0.012], <g>
    <k.Box a={[-0.2, 0.07, 0]} b={[-0.165, 0.11, 0.012]} tones={NAVYT} />
    <k.Box a={[-0.165, 0.086, 0.003]} b={[-0.14, 0.094, 0.006]} tones={ISO.metal} />
    <circle cx={P(-0.183, 0.09, 0.0122)[0]} cy={P(-0.183, 0.09, 0.0122)[1]} r={0.005 * k.u} fill={ISO.stone[0]} />
  </g>);
  // the wallet lying open: two leather panels, the pocket's front on the left one
  const wh = WALLET.h, fold = (WALLET.x0 + WALLET.x1) / 2;
  add("dompet", [WALLET.x0, WALLET.y0, 0], [WALLET.x1, WALLET.y1, wh], <g>
    <k.Box a={[WALLET.x0, WALLET.y0, 0]} b={[WALLET.x1, WALLET.y1, wh]} tones={ISO.soil} />
    {seg(k, [fold, WALLET.y0, wh + 0.0002], [fold, WALLET.y1, wh + 0.0002], darker(ISO.soil[0], 0.8), 0.0012 * k.u)}
    {[0.004, 0.0085].map((d, i) => <polygon key={i} points={k.flat(fold + 0.006, WALLET.y0 + d + 0.006 * i, WALLET.x1 - 0.006, WALLET.y1 - d, wh + 0.0003)} fill="none" stroke={darker(ISO.soil[0], 0.85)} strokeWidth={0.0008 * k.u} strokeDasharray={`${0.002 * k.u} ${0.0015 * k.u}`} />)}
  </g>);
  // the card: on the tray, its layers apart on "Di dalam", together again on "Tapi", into the pocket on "dompet"
  const s = Pl.slide(t), e = Pl.explode(t);
  const at: P3 = [CARD_K[0] + SLIDE * s, CARD_K[1], wh * (s <= 0 ? 0 : Math.min(1, s / 0.55)) + 0.0001];
  const trace = t > m.kawat - 0.1 && t < m.tepinya + 0.5 ? (t - m.kawat + 0.1) / (m.tepinya + 0.5 - m.kawat + 0.1) : -1;
  add("kartu", cardBox(at, e).a, cardBox(at, e).b, <Card k={k} at={at} e={e} t={t} trace={trace} dark={clamp01((t - m.chipnyaM) / 0.3) * (t < m.lalu ? 1 : 0)} />, ["dompet"]);
  add("saku", [WALLET.x0, WALLET.y0 + 0.003, wh + 3 * CARD.T + 0.0003], [fold - 0.003, WALLET.y1 - 0.003, wh + 3 * CARD.T + 0.0018], <g>
    <k.Box a={[WALLET.x0, WALLET.y0 + 0.003, wh + 3 * CARD.T + 0.0003]} b={[fold - 0.003, WALLET.y1 - 0.003, wh + 3 * CARD.T + 0.0018]} tones={[lighter(ISO.soil[0], 0.15), ISO.soil[1], ISO.soil[2]]} />
    {seg(k, [WALLET.x0 + 0.003, WALLET.y0 + 0.006, wh + 3 * CARD.T + 0.0019], [WALLET.x0 + 0.003, WALLET.y1 - 0.006, wh + 3 * CARD.T + 0.0019], darker(ISO.soil[0], 0.8), 0.0009 * k.u)}
  </g>, ["dompet", "kartu"]);
  return <Ordered things={things} k={k} />;
};

// ------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow, inside SAFE; on the hook and back over the last 0.5 s. */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["Kartu tol", ""], ["", "tanpa"], ["", "baterai"]];
  const fs = Math.min(140, ...lines.map(([a, k2]) => (140 * (SAFE.right - SAFE.left - 90)) / textWidthEstimate(a + k2, 140)));
  return (
    <g opacity={op}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76, y = 190 + i * (fs + 44);
        return <g key={i}><rect x={SAFE.left} y={y} width={w} height={fs + 30} rx={22} fill={BLACK} /><text x={SAFE.left + 38} y={y + fs * 0.95} fontSize={fs} fill={WHITE} style={bold}>{a}<tspan fill={YELLOW}>{k2}</tspan></text></g>;
      })}
    </g>
  );
};
/** Behind the hook (B95: the hero's own material): the card's green printed face, its light bands running at the iso angle, low contrast; they drift a
    whole number of 150 px periods, slowly (2 px a frame: the loop's last frame stays close to frame 0) over the video so the loop still meets frame 0. */
const FaceBackdrop: React.FC<{ t: number; total: number }> = ({ t, total }) => (
  <g>
    <rect width={W} height={H} fill={darker(CARDT[2], 0.55)} />
    {Array.from({ length: 24 }, (_, i) => { const x = -1400 + i * 150 + (((t * Math.round(0.4 * total)) / total) * 150) % 150; return <line key={i} x1={x} y1={H} x2={x + 1100} y2={0} stroke={darker(CARDT[1], 0.7)} strokeWidth={46} opacity={0.3} />; })}
  </g>
);
/** the saldo card: the balance as a bar and the chip's memory cells; on "dipotong" the bar shortens, on "ditulis ulang" a write runs over the cells */
const SaldoCard: React.FC<{ op: number; t: number; Pl: Plan }> = ({ op, t, Pl }) => {
  if (op <= 0.01) return null;
  const x = 110, y = 470, w = 860, h = 300, cut = Pl.cut(t), wr = Pl.write(t);
  const bits = (row: number, i: number, after: boolean) => ((i * 7 + row * 3 + (after ? 5 : 0)) % 5) < 2;
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={26} fill={WHITE} stroke={G3} strokeWidth={4} />
      <text x={x + 40} y={y + 66} fontSize={34} fill={G2} style={mono}>SALDO DI CHIP</text>
      <rect x={x + 40} y={y + 96} width={w - 80} height={44} rx={22} fill={G4} />
      <rect x={x + 40} y={y + 96} width={(w - 80) * (0.8 - 0.22 * cut)} height={44} rx={22} fill={fillOf(CARDT[1])} stroke={lineOf(CARDT[1])} strokeWidth={3} />
      {[0, 1].map((row) => Array.from({ length: 16 }, (_, i) => {
        const cx = x + 40 + i * 49, cy = y + 170 + row * 56, done = wr > (i + 1) / 16;
        return <rect key={`${row}${i}`} x={cx} y={cy} width={40} height={44} rx={8} fill={bits(row, i, done && wr > 0) ? NAVY : G4} stroke={G3} strokeWidth={2} />;
      }))}
      {wr > 0 && wr < 1 && <rect x={x + 36 + wr * 16 * 49 - 6} y={y + 160} width={12} height={124} rx={6} fill={YELLOW} />}
    </g>
  );
};
/** the field's flips per second, counted up on "tiga belas koma lima enam juta" */
const FlipCard: React.FC<{ op: number; t: number; Pl: Plan }> = ({ op, t, Pl }) => {
  if (op <= 0.01) return null;
  const x = 120, y = 1330, w = 840, h = 230, n = Math.round(Pl.flipCount(t) / 10_000) * 10_000;
  const sx = (q: number) => x + w - 300 + q * 260;
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={26} fill={WHITE} stroke={G3} strokeWidth={4} />
      <text x={x + 40} y={y + 60} fontSize={32} fill={G2} style={mono}>BOLAK-BALIK</text>
      <text x={x + 40} y={y + 145} fontSize={78} fill={G1} style={{ ...mono, fontWeight: 700 }}>{n.toLocaleString("id-ID")}</text>
      <text x={x + 40} y={y + 200} fontSize={34} fill={G1} style={bold}>kali per detik</text>
      <polyline points={Array.from({ length: 41 }, (_, q) => `${sx(q / 40)},${y + 120 - 42 * Math.sin((q / 40) * TAU * 3 + t * 9)}`).join(" ")} fill="none" stroke={ISO.water[1]} strokeWidth={6} strokeLinecap="round" />
    </g>
  );
};

/** One place of the strip, clipped to its own span so it never spills into the next place. */
const Place: React.FC<{ at: number; id: string; children: React.ReactNode }> = ({ at, id, children }) => (
  <g transform={`translate(${at} 0)`}>
    <defs><clipPath id={`pl-${id}`}><rect x={540 - SPAN / 2} y={-40000} width={SPAN} height={80000} /></clipPath></defs>
    <g clipPath={`url(#pl-${id})`}>{children}</g>
  </g>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ story: s }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const Pl = React.useMemo(() => makePlan(s), [s]);
  const { m } = Pl, cam = Pl.cam(t);
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const top = Pl.tops.find((x) => t >= x.a && t < x.b);
  const bt = t - Pl.beat(beat.id).a;
  const near = (pl: PlaceId) => Math.abs(cam.x - (PLACE[pl] + 540)) < SPAN / 2 + 700 / Math.min(1, cam.zoom);
  // the last frame is total - 1/FPS: the loop-back fade ends there so the last frame is frame 0
  const last = Pl.total - 0.06;
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + (t > m.outro ? clamp01((t - (last - 0.5)) / 0.5) : 0);
  // the hook backdrop: full in the plain hook framing, gone once the camera has pulled back onto the reader, back in the loop-back
  const bd = 1 - ramp01(t, m.listriknya, Pl.revealEnd) + ramp01(t, Pl.toHook + 0.1, Pl.toHook + 0.6);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const yi = ISLANDS[HERO_LANE + 1];
  const cardAt = Pl.cardZ(t);
  const kc: P3 = [CARD_K[0], CARD_K[1], 0];
  const tags: { text: string; at: P2; from: number; to: number }[] = [
    { text: "Pembaca kartu", at: sc("gerbang", [0, yi - 0.3, KH]), from: m.uang, to: Pl.toCard - 0.6 },
    { text: "Chip", at: sc("kartu", [kc[0] + CHIP.x, kc[1] + CHIP.y, 0.002]), from: m.chipI, to: m.kawat - 0.1 },
    { text: "Lilitan kawat", at: sc("kartu", [kc[0] + CARD.L / 2 - 0.004, kc[1] + CARD.W / 2 - 0.004, 0.002]), from: m.kawat, to: m.tepinya + 0.6 },
    { text: "Dompet", at: sc("kartu", [0.24, 0.02, WALLET.h]), from: m.dompet, to: m.lalu - 0.1 },
    { text: "Kumparan pembaca", at: sc("pembaca", [RD.x1 - RCOIL.in0, RD.y1 - RCOIL.in0, 0.001]), from: m.kumparan + 0.1, to: m.memancarkan },
    { text: "Medan magnet", at: sc("pembaca", [0.062 * 2 - 0.01, 0, 0.06]), from: m.magnet, to: m.tiga - 0.1 },
    { text: "Lilitan kartu", at: sc("pembaca", [CARD.L / 2 - 0.004, CARD.W / 2 - 0.004, cardAt]), from: m.lilitan, to: m.membangkitkan },
    { text: "Arus listrik", at: sc("pembaca", [-CARD.L / 2 + 0.004, CARD.W / 2 - 0.004, cardAt]), from: m.listrik, to: m.chipnya - 0.1 },
    { text: "Palang", at: sc("gerbang", [ARM.x, yi - 0.4, 2.0]), from: m.terbuka, to: m.menjauh },
  ];
  const ruler = Pl.ruler(t);
  const r10 = sc("pembaca", [RULER_X + 0.01, 0.031, 0.1]);
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {React.createElement(sh().ShadeDefs)}
        <rect width={W} height={H} fill={ISO.wall[2]} />
        {bd > 0.01 && <g opacity={clamp01(bd)}><FaceBackdrop t={t} total={Pl.total} /></g>}
        <LineCtx.Provider value={lineW(cam.zoom)}><g transform={layerTransform(cam, 1)}>
          {near("pembaca") && <Place at={PLACE.pembaca} id="pembaca"><Pembaca t={t} Pl={Pl} /></Place>}
          {near("gerbang") && <Place at={PLACE.gerbang} id="gerbang"><Gerbang t={t} Pl={Pl} /></Place>}
          {near("kartu") && <Place at={PLACE.kartu} id="kartu"><Kartu t={t} Pl={Pl} /></Place>}
        </g></LineCtx.Provider>
        {ruler > 0.05 && <g opacity={ruler}>
          <rect x={r10[0] - 190} y={r10[1] - 40} width={150} height={70} rx={16} fill={BLACK} />
          <text x={r10[0] - 115} y={r10[1] + 10} fontSize={46} fill={YELLOW} style={{ ...mono, fontWeight: 700 }} textAnchor="middle">10 cm</text>
        </g>}
        {tags.filter((x) => t >= x.from && t < x.to).map((x) => <NumberLabel key={x.text} text={x.text} x={Math.min(760, Math.max(320, x.at[0]))} y={Math.max(600, Math.min(1300, x.at[1] - 170))} ax={x.at[0]} ay={x.at[1]} fs={44} t={t} start={x.from} end={x.to} />)}
        <SaldoCard op={Pl.saldoCard(t)} t={t} Pl={Pl} />
        <FlipCard op={Pl.flips(t)} t={t} Pl={Pl} />
        {Pl.ask(t) > 0.01 && <g opacity={Pl.ask(t)}>
          <circle cx={540} cy={720} r={110} fill={WHITE} stroke={G3} strokeWidth={5} />
          <text x={540} y={772} fontSize={150} fill={G1} style={bold} textAnchor="middle">?</text>
        </g>}
        {t >= m.oktober && t < m.elektronik + 0.5 && <Pill text="Okt 2017: 100% nontunai" x={540} y={1330} fs={58} t={t} start={m.oktober} />}
        {t >= m.hidup && t < m.saldo - 0.2 && <Pill text="Chip hidup!" x={540} y={1360} fs={64} t={t} start={m.hidup} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} onDark={near("gerbang") && Math.abs(cam.x - (PLACE.gerbang + 540)) < SPAN / 2} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
const ramp01 = (t: number, a: number, b: number) => clamp01((t - a) / Math.max(1e-6, b - a));
