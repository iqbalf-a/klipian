/* Satu dari tiga ember air PDAM hilang sebelum sampai ke keranmu: look iso, voice first (B88). B106: three places on one strip, the camera whips between them:
   a house yard where three full buckets stand under the tap (the third one drains on "hilang"), the treatment plant from the river to the reservoir (the
   water clears from brown to blue basin by basin; the settling basin, the sand filter and the reservoir are cut open to show what happens inside), and a
   street cut open along the pavement, where the main pipe runs to four houses, cracks and leaks, and loses water at meters read wrong, at a connection with
   no meter and at a tapped one. Water is the blue thing everywhere; red only for the loss. The hook backdrop is a water surface (B95, the hero's material);
   the set comes in as the camera pulls back and goes out in the loop-back. */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO, IsoBlock, NumberLabel, Pill, Polys, RED, SAFE, TopText, WALL, WHITE, YELLOW,
  cylinder, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, useFonts, type P2, type P3, type StoryT, type Tones,
} from "../../src/design/index.ts";
import { BK, EMBER, HOUSE, IPA, LOST, ORIGIN, PLACE, RISER_Y, SPAN, ST, UNIT, YARD, makePlan, ramp, stripAt, type PlaceId } from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const bold = { fontFamily: FONT_BOLD, fontWeight: 800 } as const;
const TAU = Math.PI * 2;
const md = (a: number, n: number) => ((a % n) + n) % n;

/** The objects of a place in their paint order (B106 g, B127): each with the world box that holds all of it, sorted by isoOrder, never by hand. */
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const Ordered: React.FC<{ things: Thing[] }> = ({ things }) => <>{isoOrder(things).map((x) => <React.Fragment key={x.id}>{x.node}</React.Fragment>)}</>;

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl], u = UNIT[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], u, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={u} o={o} tones={tones} /></g>;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  /** a face of the plane y = y0, coordinates (x, z) */
  const face = (y0: number, pts: [number, number][]) => ptsAttr(pts.map(([x, z]) => P(x, y0, z)));
  const DrumZ: React.FC<{ x: number; y: number; z0: number; z1: number; r: number; tones: Tones; r1?: number }> = ({ x, y, z0, z1, r, tones, r1 }) =>
    <Polys polys={cylinder([x, y, z0], [x, y, z1], r, r1 ?? r, [1, 0, 0], [0, 1, 0], u, o)} tones={tones} />;
  /** a pipe along x (y, z its axis) */
  const PipeX: React.FC<{ x0: number; x1: number; y: number; z: number; r: number; tones: Tones }> = ({ x0, x1, y, z, r, tones }) =>
    <Polys polys={cylinder([x0, y, z], [x1, y, z], r, r, [0, 1, 0], [0, 0, 1], u, o)} tones={tones} />;
  /** a pipe along y */
  const PipeY: React.FC<{ y0: number; y1: number; x: number; z: number; r: number; tones: Tones }> = ({ y0, y1, x, z, r, tones }) =>
    <Polys polys={cylinder([x, y0, z], [x, y1, z], r, r, [1, 0, 0], [0, 0, 1], u, o)} tones={tones} />;
  return { o, u, P, Box, flat, face, DrumZ, PipeX, PipeY };
};
const K = { rumah: kit("rumah"), ipa: kit("ipa"), jalan: kit("jalan") };
const PIPE: Tones = ISO.labPlastic;                                     // grey plastic water pipes
const MUDDY = ISO.soil[2];                                               // laid over the water's blue where it is still muddy

// ------------------------------------------------------------------------------------------------------------------------------------- the yard
/** One plastic bucket at c: a soft shadow, the tapered body, the open top (the inner wall seen across it), the water inside at `lv` m, the rim, the
    wire handle; the lost one also gets its crack, the trickle from it and the puddle on the floor. */
const Ember: React.FC<{ i: number; c: P3; lv: number; crack: number; puddle: number }> = ({ i, c, lv, crack, puddle }) => {
  const { o, u, P } = K.rumah;
  const ring = (r: number, z: number, n = 64, x = c[0], y = c[1]) => Array.from({ length: n }, (_, k) => P(x + r * Math.cos((k / n) * TAU), y + r * Math.sin((k / n) * TAU), z));
  const rIn = BK.r1 - 0.008, rW = BK.r0 + ((BK.r1 - BK.r0) * lv) / BK.h - 0.008;
  const side = (th: number, z: number): P2 => { const r = BK.r0 + ((BK.r1 - BK.r0) * z) / BK.h; return P(c[0] + r * Math.cos(th), c[1] + r * Math.sin(th), z); };
  const e1 = P(c[0] + 0.707 * BK.r1, c[1] - 0.707 * BK.r1, BK.h - 0.03), e2 = P(c[0] - 0.707 * BK.r1, c[1] + 0.707 * BK.r1, BK.h - 0.03), top = P(c[0], c[1], BK.h + 0.2);
  const cr = side(Math.PI / 4, 0.03);
  return (
    <g>
      <polygon points={ptsAttr(ring(BK.r1 + 0.03, 0.001))} fill={G1} opacity={0.18} />
      {puddle > 0 && <polygon points={ptsAttr(ring(0.05 + 0.22 * puddle, 0.002, 48, c[0] + 0.24, c[1] + 0.2))} fill={ISO.water[1]} opacity={0.85} />}
      <Polys polys={cylinder([c[0], c[1], 0], [c[0], c[1], BK.h], BK.r0, BK.r1, [1, 0, 0], [0, 1, 0], u, o)} tones={ISO.plastic} />
      <polygon points={ptsAttr(ring(rIn, BK.h))} fill={ISO.plastic[2]} />
      <clipPath id={`ember-in-${i}`}><polygon points={ptsAttr(ring(rIn, BK.h))} /></clipPath>
      <g clipPath={`url(#ember-in-${i})`}>
        <polygon points={ptsAttr(ring(rW, lv))} fill={ISO.water[0]} />
        <polygon points={ptsAttr(ring(rW * 0.35, lv + 0.0005, 24, c[0] - rW * 0.35, c[1] - rW * 0.2))} fill={WHITE} opacity={0.35} />
      </g>
      <polygon points={ptsAttr(ring(BK.r1, BK.h))} fill="none" stroke={ISO.plastic[1]} strokeWidth={0.01 * u} />
      {[0.08, 0.16].map((z) => <polyline key={z} points={ptsAttr(Array.from({ length: 25 }, (_, k) => side(-Math.PI / 4 + (k / 24) * Math.PI, z)))} fill="none" stroke={ISO.plastic[2]} strokeWidth={0.004 * u} />)}
      <path d={`M ${e1[0]} ${e1[1]} Q ${top[0]} ${top[1]} ${e2[0]} ${e2[1]}`} fill="none" stroke={ISO.metal[2]} strokeWidth={0.008 * u} />
      {crack > 0 && <g opacity={crack}>
        <polyline points={ptsAttr([side(Math.PI / 4 - 0.12, 0.012), side(Math.PI / 4 + 0.05, 0.035), side(Math.PI / 4 - 0.06, 0.06), side(Math.PI / 4 + 0.1, 0.09)])} fill="none" stroke={G1} strokeWidth={0.005 * u} />
        {lv > 0.03 && <path d={`M ${cr[0]} ${cr[1]} Q ${cr[0] + 0.06 * u} ${cr[1] + 0.01 * u} ${cr[0] + 0.09 * u} ${cr[1] + 0.03 * u}`} fill="none" stroke={ISO.water[1]} strokeWidth={0.012 * u} strokeLinecap="round" />}
      </g>}
    </g>
  );
};

/** The yard: a concrete floor, the house wall with its own small window, the water meter, the pipe up the wall and the tap over the lost bucket. */
const Rumah: React.FC<{ t: number; Pl: Plan; sw: number }> = ({ t, Pl, sw }) => {
  const { P, Box, flat, PipeX, PipeY } = K.rumah, m = Pl.m;
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const lostOn = t >= m.hilangH - 0.1 && t <= m.olah + 1;
  const drained = clamp01((BK.full - Pl.level(LOST, t)) / (BK.full - 0.025));
  const things: Thing[] = EMBER.map((c, i) => ({ id: `ember${i}`, a: [c[0] - BK.r1, c[1] - BK.r1, 0], b: [c[0] + BK.r1, c[1] + BK.r1, BK.h + 0.2],
    node: <Ember i={i} c={c} lv={Pl.level(i, t)} crack={i === LOST && lostOn ? 1 : 0} puddle={i === LOST && lostOn ? drained : 0} /> }));
  const wy = YARD.wallY, tz = YARD.tapZ;
  things.push(
    { id: "dinding", a: [-3, wy - 0.25, 0], b: [3, wy, 2.6], node: room(<g>
      <Box a={[-3, wy - 0.25, 0]} b={[3, wy, 2.6]} tones={ISO.wall} />
      <polygon points={ptsAttr([P(-3, wy + 0.001, 0), P(3, wy + 0.001, 0), P(3, wy + 0.001, 0.12), P(-3, wy + 0.001, 0.12)])} fill={ISO.stone[1]} />
      <polygon points={ptsAttr([P(-1.9, wy + 0.001, 0.95), P(-0.9, wy + 0.001, 0.95), P(-0.9, wy + 0.001, 2.0), P(-1.9, wy + 0.001, 2.0)])} fill={ISO.wall[2]} />
      <polygon points={ptsAttr([P(-1.84, wy + 0.002, 1.01), P(-0.96, wy + 0.002, 1.01), P(-0.96, wy + 0.002, 1.94), P(-1.84, wy + 0.002, 1.94)])} fill={G2} />
      <polygon points={ptsAttr([P(-1.42, wy + 0.003, 1.01), P(-1.38, wy + 0.003, 1.01), P(-1.38, wy + 0.003, 1.94), P(-1.42, wy + 0.003, 1.94)])} fill={ISO.wall[2]} />
    </g>) },
    { id: "meteran", a: [0.85, wy + 0.01, 0], b: [1.1, wy + 0.25, 0.22], node: room(<g>
      <Box a={[0.85, wy + 0.01, 0]} b={[1.1, wy + 0.25, 0.2]} tones={ISO.labPlastic} />
      <polygon points={ptsAttr(Array.from({ length: 32 }, (_, k) => P(0.975 + 0.07 * Math.cos((k / 32) * TAU), wy + 0.13 + 0.07 * Math.sin((k / 32) * TAU), 0.201)))} fill={WHITE} />
      {(() => { const a = t * 3, c = P(0.975, wy + 0.13, 0.202), e = P(0.975 + 0.055 * Math.cos(a), wy + 0.13 + 0.055 * Math.sin(a), 0.202); return <polyline points={ptsAttr([c, e])} stroke={RED} strokeWidth={4} />; })()}
    </g>) },
    { id: "pipa", a: [0.31, wy + 0.005, 0.22], b: [1.0, wy + 0.09, 0.66], node: room(<g>
      <Polys polys={cylinder([0.975, wy + 0.05, 0.22], [0.975, wy + 0.05, tz], 0.016, 0.016, [1, 0, 0], [0, 1, 0], UNIT.rumah, ORIGIN.rumah)} tones={PIPE} />
      <PipeX x0={0.33} x1={0.99} y={wy + 0.05} z={tz} r={0.016} tones={PIPE} />
    </g>) },
    { id: "keran", a: [0.3, wy + 0.09, 0.5], b: [0.36, -0.33, 0.68], node: room(<g>
      <PipeY y0={wy + 0.09} y1={-0.35} x={0.33} z={tz} r={0.014} tones={ISO.metal} />
      <Polys polys={cylinder([0.33, -0.35, tz], [0.33, -0.35, 0.52], 0.013, 0.011, [1, 0, 0], [0, 1, 0], UNIT.rumah, ORIGIN.rumah)} tones={ISO.metal} />
      <Box a={[0.31, -0.47, tz + 0.015]} b={[0.35, -0.4, tz + 0.05]} tones={ISO.metal} />
    </g>) },
  );
  return (
    <g>
      {room(<g>
        <polygon points={flat(-4, -1.0, 4, 3, 0)} fill={ISO.floor[0]} />
        {Array.from({ length: 19 }, (_, k) => -3.6 + k * 0.4).map((v) => <g key={v}>
          <polyline points={ptsAttr([P(v, wy, 0.0005), P(v, 3, 0.0005)])} stroke={ISO.floor[1]} strokeWidth={3} />
          <polyline points={ptsAttr([P(-4, v + 3.6 + wy, 0.0005), P(4, v + 3.6 + wy, 0.0005)])} stroke={ISO.floor[1]} strokeWidth={3} />
        </g>)}
      </g>)}
      <Ordered things={things} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the plant
/** An open basin x0..x1 by -h..h: the floor slab, the far walls, the water (its surface, or a cut-open block when `cut`), what is in it, the near walls.
    Water over a still-muddy basin gets the brown laid on it by `mud`. */
const Basin: React.FC<{ x0: number; x1: number; h: number; level: number; mud: number; cut?: boolean; inner?: React.ReactNode; over?: React.ReactNode; tones?: Tones }> = ({ x0, x1, h, level, mud, cut, inner, over, tones = ISO.stone }) => {
  const { Box, flat } = K.ipa, w = IPA.wall, top = IPA.top;
  return (
    <g>
      <Box a={[x0, -h, 0]} b={[x1, h, 0.3]} tones={tones} />
      <Box a={[x0, -h, 0.3]} b={[x1, -h + w, top]} tones={tones} />
      <Box a={[x0, -h + w, 0.3]} b={[x0 + w, h, top]} tones={tones} />
      {cut ? <g>
        {inner}
        <Box a={[x0 + w, -h + w, 0.3]} b={[x1 - w, h, level]} tones={ISO.water} op={0.9} />
        {mud > 0 && <Box a={[x0 + w, -h + w, 0.3]} b={[x1 - w, h, level]} tones={[MUDDY, MUDDY, MUDDY]} op={mud} />}
      </g> : <g>
        <polygon points={flat(x0 + w, -h + w, x1 - w, h - w, level)} fill={ISO.water[1]} />
        {mud > 0 && <polygon points={flat(x0 + w, -h + w, x1 - w, h - w, level)} fill={MUDDY} opacity={mud} />}
      </g>}
      {over}
      <Box a={[x1 - w, -h + w, 0.3]} b={[x1, h, top]} tones={tones} />
      {!cut && <Box a={[x0 + w, h - w, 0.3]} b={[x1 - w, h, top]} tones={tones} />}
    </g>
  );
};
/** A dosing drum outside a basin's far wall and its feed pipe over the wall; drops fall into the water while `on`. */
const doser = (id: string, x: number, yDrop: number, on: number, t: number, tones: Tones): { thing: Thing; feed: React.ReactNode } => {
  const { P, DrumZ } = K.ipa, y = -IPA.half - 1.0;
  const pts = [P(x, y, 1.5), P(x, y, 2.9), P(x, yDrop, 2.9), P(x, yDrop, 2.5)];
  const drops = on > 0 ? Array.from({ length: 4 }, (_, k) => { const ph = md(t * 1.6 + k / 4, 1); return <circle key={k} cx={P(x, yDrop, 2.45 - ph * 0.45)[0]} cy={P(x, yDrop, 2.45 - ph * 0.45)[1]} r={5} fill={WHITE} opacity={on * (1 - ph * 0.5)} />; }) : null;
  return {
    thing: { id, a: [x - 0.55, y - 0.55, 0], b: [x + 0.55, y + 0.55, 1.6], node: <g><DrumZ x={x} y={y} z0={0} z1={1.45} r={0.55} tones={tones} /><DrumZ x={x} y={y} z0={1.45} z1={1.6} r={0.2} tones={ISO.dark} /></g> },
    feed: <g><polyline points={ptsAttr(pts)} fill="none" stroke={PIPE[2]} strokeWidth={6} strokeLinejoin="round" />{drops}</g>,
  };
};

const Ipa: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const { P, Box, flat, PipeX, DrumZ } = K.ipa, m = Pl.m, hb = IPA.halfBig, hs = IPA.half, w = IPA.wall;
  // the flocs of the channel: pairs of fine specks that join into one floc on "menggumpal", drifting along the channel
  const join = ramp(t, m.gumpal - 0.5, m.gumpal + 0.5);
  const flocs = Array.from({ length: 22 }, (_, i) => {
    const x = IPA.flok[0] + 0.8 + md(i * 2.37 + t * 0.7, IPA.flok[1] - IPA.flok[0] - 1.6), y = -hs + 1.0 + md(i * 1.91, 2 * hs - 2);
    const off = 0.5 * (1 - join), r = 2.5 + 5 * join;
    return <g key={i}>{[-1, 1].map((s) => { const p = P(x + s * off, y, IPA.water + 0.01); return <circle key={s} cx={p[0]} cy={p[1]} r={r} fill={ISO.soil[2]} />; })}</g>;
  });
  // the settling basin, cut open: the flocs sink to the floor on "mengendap", the sludge grows, the water above clears
  const sink = (i: number) => ramp(t, m.endap - 0.1 + (i % 7) * 0.12, m.endap + 0.9 + (i % 7) * 0.12);
  const sludge = 0.3 + 0.2 * ramp(t, m.endap, m.endap + 1.6);
  const kolamFlocs = Array.from({ length: 30 }, (_, i) => {
    const x = IPA.kolam[0] + 1 + md(i * 3.13, IPA.kolam[1] - IPA.kolam[0] - 2), z0 = 0.8 + md(i * 0.71, 1.3), z = z0 + (sludge + 0.05 - z0) * sink(i);
    const p = P(x, hb + 0.01, z);
    return <circle key={i} cx={p[0]} cy={p[1]} r={6} fill={ISO.soil[2]} opacity={1 - 0.6 * sink(i)} />;
  });
  // the sand filter, cut open: gravel, sand, clear water; drops run down through the sand while it filters
  const fOn = ramp(t, m.saring - 0.2, m.saring + 0.3);
  const fDrops = Array.from({ length: 16 }, (_, i) => {
    const x = IPA.filter[0] + 0.8 + md(i * 1.7, IPA.filter[1] - IPA.filter[0] - 1.6), ph = md(t * 0.8 + i * 0.37, 1), p = P(x, hb + 0.01, 1.95 - ph * 1.55);
    return <circle key={i} cx={p[0]} cy={p[1]} r={5} fill={ISO.water[0]} opacity={fOn * Math.sin(ph * Math.PI)} />;
  });
  const resLevel = 1.0 + 1.4 * ramp(t, m.res - 0.8, m.res + 1.2);
  const klor = doser("drum-klor", -23.5, -2.4, ramp(t, m.klor - 0.1, m.klor + 0.2), t, ISO.cloudWhite);
  const gump = doser("drum-penggumpal", -15.5, -2.6, ramp(t, m.bahan - 0.1, m.bahan + 0.2), t, ISO.brass);
  const things: Thing[] = [
    { id: "intake", a: [IPA.intake[0], -2.5, -0.5], b: [IPA.intake[1], 2.5, 1.7], node: <g>
      <Box a={[IPA.intake[0], -2.5, -0.5]} b={[IPA.intake[1], 2.5, 1.7]} tones={ISO.stone} />
      <polygon points={ptsAttr([P(IPA.intake[0] + 0.4, 2.501, -0.3), P(IPA.intake[1] - 0.4, 2.501, -0.3), P(IPA.intake[1] - 0.4, 2.501, 0.6), P(IPA.intake[0] + 0.4, 2.501, 0.6)])} fill={G1} />
      {[0, 1, 2, 3, 4].map((k) => { const x = IPA.intake[0] + 0.6 + k * 0.45; return <polyline key={k} points={ptsAttr([P(x, 2.502, -0.3), P(x, 2.502, 0.6)])} stroke={ISO.metal[1]} strokeWidth={4} />; })}
    </g> },
    { id: "pipa1", a: [IPA.intake[1], -0.45, 0.55], b: [IPA.bak[0], 0.45, 1.45], node: <PipeX x0={IPA.intake[1]} x1={IPA.bak[0]} y={0} z={1.0} r={0.45} tones={PIPE} /> },
    { id: "bak", a: [IPA.bak[0], -hs, 0], b: [IPA.bak[1], hs, IPA.top], node: <Basin x0={IPA.bak[0]} x1={IPA.bak[1]} h={hs} level={IPA.water} mud={0.55} /> },
    { id: "pipa2", a: [IPA.bak[1], -0.4, 0.8], b: [IPA.flok[0], 0.4, 1.6], node: <PipeX x0={IPA.bak[1]} x1={IPA.flok[0]} y={0} z={1.2} r={0.4} tones={PIPE} /> },
    { id: "flok", a: [IPA.flok[0], -hs, 0], b: [IPA.flok[1], hs, IPA.top], node: <Basin x0={IPA.flok[0]} x1={IPA.flok[1]} h={hs} level={IPA.water} mud={0.45}
      over={<g>{flocs}{[-14.8, -12.6, -10.4, -8.2].map((x, k) => <Box key={x} a={[x - 0.1, k % 2 ? -hs + 1.6 : -hs + w, 0.3]} b={[x + 0.1, k % 2 ? hs - w : hs - 1.6, IPA.top - 0.1]} tones={ISO.stone} />)}</g>} /> },
    { id: "pipa3", a: [IPA.flok[1], -0.4, 0.8], b: [IPA.kolam[0], 0.4, 1.6], node: <PipeX x0={IPA.flok[1]} x1={IPA.kolam[0]} y={0} z={1.2} r={0.4} tones={PIPE} /> },
    { id: "kolam", a: [IPA.kolam[0], -hb, 0], b: [IPA.kolam[1], hb, IPA.top], node: <Basin x0={IPA.kolam[0]} x1={IPA.kolam[1]} h={hb} level={2.2} cut mud={0.35 - 0.27 * ramp(t, m.endap, m.endap + 1.6)}
      over={<g>
        <Box a={[IPA.kolam[0] + w, -hb + w, 0.3]} b={[IPA.kolam[1] - w, hb, sludge]} tones={ISO.soil} />
        {kolamFlocs}
      </g>} /> },
    { id: "pipa4", a: [IPA.kolam[1], -0.4, 1.0], b: [IPA.filter[0], 0.4, 1.8], node: <PipeX x0={IPA.kolam[1]} x1={IPA.filter[0]} y={0} z={1.4} r={0.4} tones={PIPE} /> },
    { id: "filter", a: [IPA.filter[0], -hb, 0], b: [IPA.filter[1], hb, IPA.top], node: <Basin x0={IPA.filter[0]} x1={IPA.filter[1]} h={hb} level={2.0} cut mud={0}
      inner={<g>
        <Box a={[IPA.filter[0] + w, -hb + w, 0.3]} b={[IPA.filter[1] - w, hb, 0.7]} tones={ISO.stone} />
        <Box a={[IPA.filter[0] + w, -hb + w, 0.7]} b={[IPA.filter[1] - w, hb, 1.4]} tones={ISO.sand} />
      </g>}
      over={<g>
        {Array.from({ length: 40 }, (_, i) => { const p = P(IPA.filter[0] + 0.5 + md(i * 0.83, IPA.filter[1] - IPA.filter[0] - 1), hb + 0.01, 0.35 + md(i * 0.29, 0.3)); return <circle key={i} cx={p[0]} cy={p[1]} r={4 + (i % 3) * 2} fill={ISO.stone[2]} />; })}
        {Array.from({ length: 60 }, (_, i) => { const p = P(IPA.filter[0] + 0.5 + md(i * 0.61, IPA.filter[1] - IPA.filter[0] - 1), hb + 0.01, 0.75 + md(i * 0.37, 0.6)); return <circle key={i} cx={p[0]} cy={p[1]} r={2} fill={ISO.sand[2]} />; })}
        {fDrops}
        <Box a={[20.4, -hb + w, 0.3]} b={[20.6, hb, IPA.top]} tones={ISO.stone} />
      </g>} /> },
    { id: "pipa5", a: [IPA.filter[1], -0.4, 0.4], b: [IPA.res[0], 0.4, 1.2], node: <PipeX x0={IPA.filter[1]} x1={IPA.res[0]} y={0} z={0.8} r={0.4} tones={PIPE} /> },
    { id: "reservoir", a: [IPA.res[0], -6, 0], b: [IPA.res[1], 6, 4.2], node: <g>
      <Basin x0={IPA.res[0]} x1={IPA.res[1]} h={6} level={resLevel} cut mud={0} tones={ISO.wall} />
      <Box a={[IPA.res[0], -6, 3.2]} b={[IPA.res[1], 6, 3.5]} tones={ISO.wall} />
      <Box a={[IPA.res[0] + 0.3, -6 + 0.3, 2.4]} b={[IPA.res[0] + w + 0.3, 6, 3.2]} tones={ISO.wall} />
      <Box a={[IPA.res[1] - w, -6 + w, 2.4]} b={[IPA.res[1], 6, 3.2]} tones={ISO.wall} />
      {[[31, -3], [37, 2]].map(([x, y]) => <g key={x}><DrumZ x={x} y={y} z0={3.5} z1={4.0} r={0.18} tones={ISO.metal} /><DrumZ x={x} y={y} z0={4.0} z1={4.2} r={0.4} r1={0.1} tones={ISO.metal} /></g>)}
      <Box a={[34, -1, 3.5]} b={[35.2, 0.2, 3.6]} tones={ISO.metal} />
    </g> },
    { id: "pipa-keluar", a: [IPA.res[1], -0.35, 0.25], b: [47, 0.35, 0.95], node: <PipeX x0={IPA.res[1]} x1={47} y={0} z={0.6} r={0.35} tones={PIPE} /> },
    { id: "kolar", a: [47, -0.7, 0], b: [48, 0.7, 1.2], node: <Box a={[47, -0.7, 0]} b={[48, 0.7, 1.2]} tones={ISO.stone} /> },
    { id: "rumah-pompa", a: [29.6, -16.4, 0], b: [37.4, -10.6, 3.7], node: <g>
      <Box a={[30, -16, 0]} b={[37, -11, 3.4]} tones={ISO.cloudWhite} />
      <Box a={[29.6, -16.4, 3.4]} b={[37.4, -10.6, 3.7]} tones={ISO.stone} />
      <polygon points={ptsAttr([P(32.5, -10.999, 0), P(34, -10.999, 0), P(34, -10.999, 2.3), P(32.5, -10.999, 2.3)])} fill={ISO.metal[2]} />
      {[30.8, 35.2].map((x) => <polygon key={x} points={ptsAttr([P(x, -10.999, 1.5), P(x + 1.2, -10.999, 1.5), P(x + 1.2, -10.999, 2.5), P(x, -10.999, 2.5)])} fill={G2} />)}
    </g> },
    klor.thing, gump.thing,
  ];
  // the river: brown water flowing along y, its ripples moving downstream
  const ripples = Array.from({ length: 26 }, (_, i) => { const x = IPA.river[0] + 1 + md(i * 3.7, 10), y = -60 + md(i * 11.3 + t * 2.4, 120); return <polyline key={i} points={ptsAttr([P(x, y, -0.49), P(x, y + 2.2, -0.49)])} stroke={ISO.soil[0]} strokeWidth={4} opacity={0.7} />; });
  return (
    <g>
      <polygon points={flat(-140, -90, 140, 90, 0)} fill={ISO.grass[0]} />
      <polygon points={flat(IPA.river[0], -90, IPA.river[1], 90, -0.5)} fill={ISO.water[1]} />
      <polygon points={flat(IPA.river[0], -90, IPA.river[1], 90, -0.5)} fill={MUDDY} opacity={0.6} />
      {ripples}
      <polygon points={ptsAttr([P(IPA.river[0], -90, -0.5), P(IPA.river[0], 90, -0.5), P(IPA.river[0], 90, 0), P(IPA.river[0], -90, 0)])} fill={ISO.soil[2]} />
      <polygon points={flat(-30, 7, 48, 9, 0.002)} fill={G4} />
      <polygon points={flat(-140, -90, IPA.river[0], 90, 0.001)} fill={ISO.grass[1]} opacity={0.35} />
      <Ordered things={things} />
      {klor.feed}{gump.feed}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the street
/** One house behind its low front wall: a body, a flat roof with an overhang, its own entrance and two windows on the street side. */
const houseThing = (id: string, x: number, tones: Tones): Thing => {
  const { P, Box } = K.jalan, fy = -10 + 0.001;
  const rect = (x0: number, x1: number, z0: number, z1: number, fill: string) => <polygon points={ptsAttr([P(x0, fy, z0), P(x1, fy, z0), P(x1, fy, z1), P(x0, fy, z1)])} fill={fill} />;
  return { id, a: [x - 3.8, -17.3, 0], b: [x + 3.8, -9.6, 3.8], node: <g>
    <Box a={[x - 3.5, -17, 0]} b={[x + 3.5, -10, 3.4]} tones={tones} />
    <Box a={[x - 3.8, -17.3, 3.4]} b={[x + 3.8, -9.6, 3.6]} tones={ISO.stone} />
    <Box a={[x - 3.8, -17.3, 3.6]} b={[x + 3.8, -17.1, 3.8]} tones={ISO.stone} />
    {rect(x - 0.6, x + 0.6, 0, 2.2, ISO.soil[2])}{rect(x + 0.4, x + 0.5, 1.0, 1.2, ISO.brass[0])}
    {rect(x - 2.9, x - 1.4, 1.1, 2.3, G2)}{rect(x + 1.4, x + 2.9, 1.1, 2.3, G2)}
    {rect(x - 2.2, x - 2.1, 1.1, 2.3, tones[1])}{rect(x + 2.1, x + 2.2, 1.1, 2.3, tones[1])}
  </g> };
};
/** A water meter on its riser in a front yard: a grey box with a round glass dial on top and a needle that turns while water passes (`spin` rad/s). */
const meterThing = (id: string, x: number, t: number, spin: number): Thing => {
  const { P, Box } = K.jalan, y = RISER_Y;
  const a = t * spin, c = P(x, y, 0.451), e = P(x + 0.17 * Math.cos(a), y + 0.17 * Math.sin(a), 0.451);
  return { id, a: [x - 0.3, y - 0.3, 0], b: [x + 0.3, y + 0.3, 0.46], node: <g>
    <Box a={[x - 0.3, y - 0.3, 0]} b={[x + 0.3, y + 0.3, 0.45]} tones={ISO.labPlastic} />
    <polygon points={ptsAttr(Array.from({ length: 32 }, (_, k) => P(x + 0.22 * Math.cos((k / 32) * TAU), y + 0.22 * Math.sin((k / 32) * TAU), 0.451)))} fill={WHITE} />
    <polyline points={ptsAttr([c, e])} stroke={RED} strokeWidth={5} />
  </g> };
};
/** The pipe from a riser into the house (along -y at the given height), water dots running in it while `flow`. */
const houseLine = (id: string, house: string, x: number, y0: number, z: number, t: number, flow: number): Thing => {
  const { P, PipeY } = K.jalan;
  return { id, with: [house], a: [x - 0.08, -10, z - 0.08], b: [x + 0.08, y0, z + 0.08], node: <g>
    <PipeY y0={-10} y1={y0} x={x} z={z} r={0.08} tones={PIPE} />
    {flow > 0 && Array.from({ length: 3 }, (_, k) => { const ph = md(t * 0.9 + k / 3, 1), p = P(x, y0 - ph * (y0 + 10), z + 0.09); return <circle key={k} cx={p[0]} cy={p[1]} r={5} fill={ISO.water[0]} opacity={flow} />; })}
  </g> };
};

const Jalan: React.FC<{ t: number; Pl: Plan; zoom: number }> = ({ t, Pl, zoom }) => {
  const { P, Box, flat, face, DrumZ } = K.jalan, m = Pl.m, Y = ST.CUT, pz = ST.pipeZ, R = ST.pipeR, lk = Pl.leak(t);
  const things: Thing[] = [
    houseThing("rumahA", HOUSE.A, ISO.wall), houseThing("rumahB", HOUSE.B, ISO.cloudWhite), houseThing("rumahC", HOUSE.C, ISO.sand), houseThing("rumahD", HOUSE.D, ISO.floor),
    houseThing("rumahE", -23.5, ISO.cloudWhite), houseThing("rumahF", 21.5, ISO.wall), houseThing("rumahG", -32.5, ISO.sand), houseThing("rumahH", 30.5, ISO.cloudWhite),
  ];
  // the low front walls, with a gate gap in front of each house
  for (const hx of [-32.5, -23.5, HOUSE.A, HOUSE.B, HOUSE.C, HOUSE.D, 21.5, 30.5]) for (const [a, b] of [[hx - 4.5, hx - 0.9], [hx + 0.9, hx + 4.5]]) things.push({ id: `pagar${a}`, a: [a, -6.3, 0], b: [b, -6.0, 0.9], node: <Box a={[a, -6.3, 0]} b={[b, -6.0, 0.9]} tones={ISO.wall} /> });
  // A: a meter that reads wrong (its needle stands still while the water runs); B: your house, a meter that turns; C: a connection with no meter;
  // D: a tapped connection, a hose from a pipe stub that no meter sees
  const mA = HOUSE.A + 1.5, mB = HOUSE.B + 1.5, xC = HOUSE.C + 1.5, xD = HOUSE.D - 1.5;
  things.push(meterThing("meterA", mA, t, 0), houseLine("lineA", "rumahA", mA, RISER_Y - 0.3, 0.25, t, 1));
  things.push(meterThing("meterB", mB, t, 3.2), houseLine("lineB", "rumahB", mB, RISER_Y - 0.3, 0.25, t, 1));
  things.push({ id: "riserC", a: [xC - 0.09, RISER_Y - 0.09, 0], b: [xC + 0.09, RISER_Y + 0.09, 0.34], node: <DrumZ x={xC} y={RISER_Y} z0={0} z1={0.34} r={0.08} tones={PIPE} /> });
  things.push(houseLine("lineC", "rumahC", xC, RISER_Y - 0.09, 0.25, t, 1));
  things.push({ id: "riserD", a: [xD - 0.09, RISER_Y + 0.81, 0], b: [xD + 0.09, RISER_Y + 0.99, 0.5], node: <g>
    <DrumZ x={xD} y={RISER_Y + 0.9} z0={0} z1={0.42} r={0.08} tones={PIPE} />
    <DrumZ x={xD} y={RISER_Y + 0.9} z0={0.36} z1={0.5} r={0.11} tones={ISO.dark} />
  </g> });
  const hose = [P(xD, RISER_Y + 0.9, 0.48), P(xD - 0.6, RISER_Y + 1.0, 0.02), P(xD - 1.2, RISER_Y - 0.6, 0.02), P(xD - 1.0, -10, 0.6)];
  // the main pipe on the cut face: its wall, the water in it, dashes running along +x; past the crack one dash in three is gone (33,9 %)
  const flowPast = Pl.flowPast(t), dashes: React.ReactNode[] = [];
  for (let i = 0; i < 80; i++) {
    const x = ST.x0 + md(i * 1.5 + t * 2.2, ST.x1 - ST.x0);
    if (x > ST.leakX && flowPast < 0.99 && i % 3 === 2) continue;
    dashes.push(<polygon key={i} points={face(Y + 0.002, [[x, pz - 0.06], [x + 0.6, pz - 0.06], [x + 0.6, pz + 0.06], [x, pz + 0.06]])} fill={ISO.water[0]} />);
  }
  // the leak: the crack under the pipe, water spraying into the soil, the wet patch growing; in the tips it reaches the pavement as a puddle
  const lx = ST.leakX, wet = clamp01(lk) * (0.6 + 0.4 * ramp(t, m.bocor, m.angka));
  const rise = ramp(t, m.jadi, m.bocorT + 0.3), pud = ramp(t, m.pipaT - 0.2, m.lapor);
  const spray = lk > 0 ? Array.from({ length: 18 }, (_, i) => {
    const ph = md(t * 1.3 + i / 18, 1), dir = (i % 2 ? 1 : -1) * (0.3 + (i % 5) * 0.25), q = P(lx + dir * ph * 1.2, Y + 0.004, pz - R - ph * 0.9 + ph * ph * 0.3);
    return <circle key={i} cx={q[0]} cy={q[1]} r={6} fill={ISO.water[0]} opacity={lk * (1 - ph)} />;
  }) : null;
  const stubs = [mA, mB, xC, xD].map((x) => <g key={x}>
    <polygon points={face(Y + 0.001, [[x - 0.09, pz + R - 0.02], [x + 0.09, pz + R - 0.02], [x + 0.09, -0.55], [x - 0.09, -0.55]])} fill={PIPE[1]} />
    <polygon points={face(Y + 0.002, [[x - 0.05, pz + R], [x + 0.05, pz + R], [x + 0.05, -0.55], [x - 0.05, -0.55]])} fill={ISO.water[1]} />
  </g>);
  return (
    <g>
      <polygon points={flat(-80, -40, 80, Y, 0)} fill={ISO.grass[0]} />
      <polygon points={flat(-80, -10, 80, -6.3, 0.001)} fill={G4} />
      <polygon points={flat(-80, -6, 80, -4, 0.002)} fill={G3} />
      <polygon points={flat(-80, ST.road[0], 80, ST.road[1], 0.002)} fill={G2} />
      <polygon points={flat(-80, 4, 80, Y, 0.002)} fill={G3} />
      {Array.from({ length: 32 }, (_, k) => -80 + k * 5).map((x) => <polygon key={x} points={flat(x, -0.08, x + 2.5, 0.08, 0.004)} fill={WHITE} />)}
      {[ST.road[0], ST.road[1]].map((y) => <polygon key={y} points={flat(-80, y - 0.12, 80, y, 0.004)} fill={ISO.stone[0]} />)}
      {pud > 0 && <g>
        <polygon points={ptsAttr(Array.from({ length: 40 }, (_, k) => P(lx + 1.4 * pud * Math.cos((k / 40) * TAU), 4.9 + 0.9 * pud * Math.sin((k / 40) * TAU), 0.006)))} fill={ISO.water[1]} opacity={0.9} />
        {Array.from({ length: 5 }, (_, k) => { const ph = md(t * 1.1 + k / 5, 1), q = P(lx - 0.6 + k * 0.3, 4.9 + ((k % 2) - 0.5) * 0.4, 0.01); return <circle key={k} cx={q[0]} cy={q[1]} r={4 + 6 * ph} fill="none" stroke={ISO.water[0]} strokeWidth={2} opacity={pud * (1 - ph)} />; })}
      </g>}
      <Ordered things={things} />
      <polyline points={ptsAttr(hose)} fill="none" stroke={ISO.dark[2]} strokeWidth={8} strokeLinejoin="round" />
      {/* the cut face of the ground in front: soil, the pavement's slab, the main pipe and its branches, the leak */}
      <polygon points={face(Y, [[ST.x0, ST.deep], [ST.x1, ST.deep], [ST.x1, 0], [ST.x0, 0]])} fill={ISO.soil[1]} />
      {[-2.4, -3.6, -4.9].map((z) => <polyline key={z} points={ptsAttr([P(ST.x0, Y + 0.001, z), P(ST.x1, Y + 0.001, z)])} stroke={ISO.soil[2]} strokeWidth={3} opacity={0.6} />)}
      <polygon points={face(Y + 0.001, [[ST.x0, -0.18], [ST.x1, -0.18], [ST.x1, 0], [ST.x0, 0]])} fill={G3} />
      {wet > 0 && <polygon points={ptsAttr(Array.from({ length: 40 }, (_, k) => { const a = (k / 40) * TAU; return P(lx + 1.8 * wet * Math.cos(a), Y + 0.001, pz - 0.7 + (0.9 + 0.6 * rise) * wet * Math.sin(a) + 0.7 * rise * Math.max(0, Math.sin(a))); }))} fill={ISO.soil[2]} />}
      {stubs}
      <polygon points={face(Y + 0.001, [[ST.x0, pz - R], [ST.x1, pz - R], [ST.x1, pz + R], [ST.x0, pz + R]])} fill={PIPE[1]} />
      <polygon points={face(Y + 0.002, [[ST.x0, pz - R + 0.06], [ST.x1, pz - R + 0.06], [ST.x1, pz + R - 0.06], [ST.x0, pz + R - 0.06]])} fill={ISO.water[1]} />
      {dashes}
      {lk > 0 && <polyline points={ptsAttr([P(lx - 0.35, Y + 0.003, pz - R + 0.05), P(lx - 0.15, Y + 0.003, pz - R - 0.02), P(lx, Y + 0.003, pz - R + 0.07), P(lx + 0.2, Y + 0.003, pz - R - 0.01), P(lx + 0.35, Y + 0.003, pz - R + 0.05)])} fill="none" stroke={G1} strokeWidth={6 / Math.max(0.6, zoom)} />}
      {spray}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow; on the hook and fading back in over the last 0.5 s (the loop). */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["", "1 dari 3"], ["ember", ""], ["", "hilang"]], fs = 136;
  return (
    <g opacity={op}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76, y = 190 + i * (fs + 44);
        return <g key={i}><rect x={SAFE.left} y={y} width={w} height={fs + 30} rx={22} fill={BLACK} /><text x={SAFE.left + 38} y={y + fs * 0.95} fontSize={fs} fill={WHITE} style={bold}>{a}<tspan fill={YELLOW}>{k2}</tspan></text></g>;
      })}
    </g>
  );
};
/** Behind the hook (B95: the hero's own material): a water surface seen from above: deep blue, soft ripple rings, light lines on the surface. */
const WaterBackdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={ISO.water[2]} />
    <rect width={W} height={H} fill={G1} opacity={0.18} />
    {[[180, 420, 1.0], [860, 760, 0.8], [300, 1500, 1.2], [880, 1720, 0.7], [620, 1150, 0.9]].map(([x, y, s], i) => <g key={i}>
      {[90, 170, 250].map((r) => <ellipse key={r} cx={x} cy={y} rx={r * s} ry={r * s * 0.5} fill="none" stroke={ISO.water[1]} strokeWidth={6} opacity={0.45} />)}
    </g>)}
    {Array.from({ length: 12 }, (_, i) => <path key={i} d={`M ${-100 + i * 110} ${(i * 263) % H} q 90 -40 180 0 t 180 0`} fill="none" stroke={ISO.water[0]} strokeWidth={5} opacity={0.3} />)}
  </g>
);
/** The number card of "angka" (DESIGN-iso 6: its own white panel): 33,9 % counting up, the year, three buckets of which the third is the lost one. */
const Card: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const m = Pl.m, inK = ramp(t, m.tahun, m.tahun + 0.3) * (1 - ramp(t, m.jernih - 0.6, m.jernih - 0.3));
  if (inK <= 0) return null;
  const v = 33.9 * ramp(t, m.rata, m.persen), lost = ramp(t, m.persen - 0.2, m.persen + 0.3);
  const x0 = 150, y0 = 410, w = 780, h = 360;
  const icon = (x: number, k: number) => {
    const empty = k === 2, fillH = empty ? 110 * (1 - lost) : 110;
    return <g key={k}>
      <polygon points={`${x - 62},${y0 + 110} ${x + 62},${y0 + 110} ${x + 50},${y0 + 250} ${x - 50},${y0 + 250}`} fill={empty && lost > 0.5 ? WHITE : G4} stroke={empty && lost > 0.5 ? RED : G3} strokeWidth={6} />
      <clipPath id={`kartu-ember-${k}`}><polygon points={`${x - 60},${y0 + 112} ${x + 60},${y0 + 112} ${x + 48},${y0 + 248} ${x - 48},${y0 + 248}`} /></clipPath>
      <rect x={x - 70} y={y0 + 250 - fillH * 1.2} width={140} height={fillH * 1.2} fill={ISO.water[1]} clipPath={`url(#kartu-ember-${k})`} />
    </g>;
  };
  return (
    <g opacity={inK} transform={`translate(0 ${(1 - inK) * 30})`}>
      <rect x={x0} y={y0} width={w} height={h} rx={28} fill={WHITE} stroke={G3} strokeWidth={4} />
      <text x={x0 + 44} y={y0 + 150} fontSize={124} fill={BLACK} style={bold}>{v.toFixed(1).replace(".", ",")}%</text>
      <text x={x0 + 48} y={y0 + 222} fontSize={30} fill={G2} style={{ fontFamily: FONT_MONO }}>BOCOR, RATA-RATA</text>
      <text x={x0 + 48} y={y0 + 290} fontSize={64} fill={G1} style={bold} opacity={ramp(t, m.tahun + 0.5, m.tahun + 0.8)}>2023</text>
      {[0, 1, 2].map((k) => icon(x0 + 470 + k * 120, k))}
    </g>
  );
};

/** One place of the strip, clipped to its own span so it never spills into the next place. */
const Place: React.FC<{ at: number; id: string; children: React.ReactNode }> = ({ at, id, children }) => (
  <g transform={`translate(${at} 0)`}>
    <defs><clipPath id={`pl-${id}`}><rect x={540 - SPAN / 2} y={-30000} width={SPAN} height={60000} /></clipPath></defs>
    <g clipPath={`url(#pl-${id})`}>{children}</g>
  </g>
);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = ({ story: s }) => {
  useFonts();
  const t = useCurrentFrame() / FPS;
  const Pl = React.useMemo(() => makePlan(s), [s]);
  const { m } = Pl, cam = Pl.cam(t), sw = Pl.setW(t);
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const top = Pl.tops.find((x) => t >= x.a && t < x.b);
  const bt = t - Pl.beat(beat.id).a;
  const near = (pl: PlaceId) => Math.abs(cam.x - (PLACE[pl] + 540)) < SPAN / 2 + 700 / Math.min(1, cam.zoom);
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + Pl.loopWeight(t) * (t > m.outro ? clamp01((t - (Pl.total - 0.5)) / 0.5) : 0);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const tags: { text: string; at: P2; from: number; to: number; red?: boolean }[] = [
    { text: "Air sungai keruh", at: sc("ipa", [-40, 0, -0.5]), from: m.keruh, to: m.klor - 0.1 },
    { text: "Klor", at: sc("ipa", [-23.5, -2.4, 2.4]), from: m.klor, to: m.bahan - 0.1 },
    { text: "Penggumpal", at: sc("ipa", [-15.5, -2.6, 2.4]), from: m.bahan, to: m.gumpal - 0.1 },
    { text: "Kotoran menggumpal", at: sc("ipa", [-11, 0, 2.0]), from: m.gumpal, to: m.endap - 0.15 },
    { text: "Mengendap di dasar", at: sc("ipa", [5, IPA.halfBig, 0.45]), from: m.endap, to: m.sisanya - 0.1 },
    { text: "Saringan pasir", at: sc("ipa", [20.5, IPA.halfBig, 1.0]), from: m.saring, to: m.pipa - 0.1 },
    { text: "Reservoir", at: sc("ipa", [34, 6, 2.0]), from: m.res, to: m.lalu },
    { text: "Pipa di bawah jalan", at: sc("jalan", [-28, ST.CUT, ST.pipeZ]), from: m.pipaW, to: m.rumahmu - 0.2 },
    { text: "Rumahmu", at: sc("jalan", [HOUSE.B, -10, 2.6]), from: m.rumahmu, to: m.perjalanan - 0.1 },
    { text: "Pipa retak", at: sc("jalan", [ST.leakX, ST.CUT, ST.pipeZ - ST.pipeR]), from: m.bocor, to: m.lagi - 0.1, red: true },
    { text: "Meteran salah baca", at: sc("jalan", [HOUSE.A + 1.5, RISER_Y, 0.45]), from: m.meteran, to: m.tanpa - 0.1 },
    { text: "Tanpa meteran", at: sc("jalan", [HOUSE.C + 1.5, RISER_Y, 0.34]), from: m.tanpa, to: m.liar - 0.1 },
    { text: "Sambungan liar", at: sc("jalan", [HOUSE.D - 1.5, RISER_Y + 0.9, 0.5]), from: m.liarW - 0.1, to: m.angka - 0.1, red: true },
    { text: "Air sudah jernih", at: sc("jalan", [ST.leakX + 0.6, ST.CUT, ST.pipeZ - 0.9]), from: m.jernih, to: m.dibayar - 0.1 },
    { text: "Tak pernah dibayar", at: sc("jalan", [ST.leakX + 0.6, ST.CUT, ST.pipeZ - 0.9]), from: m.dibayar, to: m.tips - 0.1, red: true },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={WALL} />
        {sw < 1 && <g opacity={1 - sw}><WaterBackdrop /></g>}
        <g transform={layerTransform(cam, 1)}>
          {near("rumah") && <Place at={PLACE.rumah} id="rumah"><Rumah t={t} Pl={Pl} sw={sw} /></Place>}
          {near("ipa") && <Place at={PLACE.ipa} id="ipa"><Ipa t={t} Pl={Pl} /></Place>}
          {near("jalan") && <Place at={PLACE.jalan} id="jalan"><Jalan t={t} Pl={Pl} zoom={cam.zoom} /></Place>}
        </g>
        {tags.filter((g) => t >= g.from && t < g.to).map((g) => <NumberLabel key={g.text} text={g.text} x={Math.min(760, Math.max(320, g.at[0]))} y={Math.max(560, Math.min(1300, g.at[1] - 170))} ax={g.at[0]} ay={g.at[1]} fs={44} red={g.red} t={t} start={g.from} end={g.to} />)}
        <Card t={t} Pl={Pl} />
        {t >= m.lapor && t < m.karena && <Pill text="Lapor ke PDAM" x={540} y={640} fs={64} t={t} start={m.lapor} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
