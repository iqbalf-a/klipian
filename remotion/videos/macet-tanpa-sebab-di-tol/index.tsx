/* Satu injakan rem bikin macet berjalan mundur 20 km per jam: look iso, voice first (B88). B106: three places on one strip, the camera whips between them:
   a three-lane toll road where the viewer's yellow car stands with its brake on and the cars behind stop one by one (the brake lights run back towards the
   camera), the 230 m test ring of Sugiyama et al. (2008) with its 22 cars (one small brake grows into a jam that runs backwards), and a second toll stretch
   with sign gantries where the viewer's car keeps a 3 s gap and brakes gently. The viewer's car is the one yellow thing (intip Iso rule 10), brake lights the
   one red. The hook backdrop is the yellow car paint (B95, the hero's material); the set comes in as the camera pulls back and goes out in the loop-back. */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FPS, FRAME, G1, G2, G3, ISO, IsoBlock, NumberLabel, Pill, Polys, RED, SAFE, TopText, WALL, WHITE, YELLOW,
  cylinder, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, turnedAt, turnedBox, useFonts, visible, type P2, type P3, type StoryT, type Tones,
} from "../../src/design/index.ts";
import { CAR, LANES, MY_LANE, ORIGIN, PLACE, RCAR, RING, ROAD, SPAN, U, cluster, makePlan, ramp, ringAt, ringCar, stripAt, type PlaceId } from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const MINE: Tones = ISO.sun;                                              // the viewer's car: the one yellow thing
const OTHERS: Tones[] = [ISO.cloudWhite, ISO.stone, ISO.labPlastic, ISO.cloudGrey, ISO.metal, ISO.dark, ISO.plastic];
const bold = { fontFamily: '"Outfit", sans-serif', fontWeight: 800 } as const;

/** The objects of a place in their paint order (B106 g, B127): each with the world box that holds all of it, sorted by isoOrder, never by hand. */
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const Ordered: React.FC<{ things: Thing[] }> = ({ things }) => <>{isoOrder(things).map((x) => <React.Fragment key={x.id}>{x.node}</React.Fragment>)}</>;

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], U, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={U} o={o} tones={tones} /></g>;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  const DrumZ: React.FC<{ x: number; y: number; z0: number; z1: number; r: number; tones: Tones; r1?: number }> = ({ x, y, z0, z1, r, tones, r1 }) =>
    <Polys polys={cylinder([x, y, z0], [x, y, z1], r, r1 ?? r, [1, 0, 0], [0, 1, 0], U, o)} tones={tones} />;
  return { o, P, Box, flat, DrumZ };
};
const K = { tol: kit("tol"), lintasan: kit("lintasan"), tolB: kit("tolB") };

// ------------------------------------------------------------------------------------------------------------------------------------- the car
type Dims = { l: number; w: number; h: number };
/** One car at c (the middle of its footprint), heading th: a soft shadow, four tyres, the body, the glasshouse (roof in the body colour), the number plate,
    the tail lights on the rear face (red, glowing while it brakes: `brake` 0..1, `pulse` a stronger flash) and the headlights on the front face. */
const Car: React.FC<{ pl: PlaceId; c: P3; th: number; d: Dims; tones: Tones; brake: number; pulse?: number }> = ({ pl, c, th, d, tones, brake, pulse = 0 }) => {
  const { o } = K[pl], { l, w, h } = d, L = l / 2, Wd = w / 2;
  const at = (x: number, y: number, z: number) => isoAt(turnedAt(c, th, [x, y, z]), U, o);
  const quad = (pts: [number, number, number][]) => ptsAttr(pts.map(([x, y, z]) => at(x, y, z)));
  const fwd: P3 = [Math.cos(th), Math.sin(th), 0], back: P3 = [-fwd[0], -fwd[1], 0];
  const tyre = (x: number, side: number) => <Polys key={`${x}${side}`} polys={turnedBox(c, th, [x - 0.31, side > 0 ? Wd - 0.27 : -Wd + 0.02, 0], [x + 0.31, side > 0 ? Wd - 0.02 : -Wd + 0.27, 0.6], U, o)} tones={ISO.dark} />;
  const ax = L - 0.85;
  const glass: Tones = [tones[0], G2, G1];
  const tail = (y0: number, y1: number) => quad([[-L - 0.001, y0, 0.66], [-L - 0.001, y1, 0.66], [-L - 0.001, y1, 0.86], [-L - 0.001, y0, 0.86]]);
  const glow = clamp01(brake + pulse);
  return (
    <g>
      <polygon points={quad([[-L - 0.2, -Wd - 0.15, 0.005], [L + 0.2, -Wd - 0.15, 0.005], [L + 0.2, Wd + 0.15, 0.005], [-L - 0.2, Wd + 0.15, 0.005]])} fill={G1} opacity={0.22} />
      {tyre(-ax, -1)}{tyre(ax, -1)}{tyre(-ax, 1)}{tyre(ax, 1)}
      <Polys polys={turnedBox(c, th, [-L, -Wd, 0.22], [L, Wd, 0.9], U, o)} tones={tones} />
      <Polys polys={turnedBox(c, th, [-L + 0.7, -Wd + 0.1, 0.9], [L - 1.2, Wd - 0.1, h], U, o)} tones={glass} />
      <polygon points={quad([[-L + 0.7, -Wd + 0.1, h + 0.001], [L - 1.2, -Wd + 0.1, h + 0.001], [L - 1.2, Wd - 0.1, h + 0.001], [-L + 0.7, Wd - 0.1, h + 0.001]])} fill={tones[0]} />
      {visible(back) && <g>
        <polygon points={quad([[-L - 0.001, -0.25, 0.42], [-L - 0.001, 0.25, 0.42], [-L - 0.001, 0.25, 0.54], [-L - 0.001, -0.25, 0.54]])} fill={WHITE} />
        {[[Wd - 0.42, Wd - 0.08], [-Wd + 0.08, -Wd + 0.42]].map(([y0, y1]) => <g key={y0}>
          <polygon points={tail(y0, y1)} fill={G1} />
          <polygon points={tail(y0, y1)} fill={RED} opacity={0.35 + 0.65 * glow} />
          {glow > 0.05 && <polygon points={quad([[-L - 0.01, y0 - 0.25, 0.5], [-L - 0.01, y1 + 0.25, 0.5], [-L - 0.01, y1 + 0.25, 1.05], [-L - 0.01, y0 - 0.25, 1.05]])} fill={RED} opacity={0.28 * glow} />}
        </g>)}
      </g>}
      {visible(fwd) && [[Wd - 0.4, Wd - 0.1], [-Wd + 0.1, -Wd + 0.4]].map(([y0, y1]) => <polygon key={y0} points={quad([[L + 0.001, y0, 0.66], [L + 0.001, y1, 0.66], [L + 0.001, y1, 0.8], [L + 0.001, y0, 0.8]])} fill={WHITE} />)}
    </g>
  );
};
/** A car as a thing of its place: its world box is the box round its turned footprint. */
const carThing = (pl: PlaceId, id: string, c: P3, th: number, d: Dims, tones: Tones, brake: number, extra: Partial<Thing> = {}, pulse = 0): Thing => {
  const cs = Math.abs(Math.cos(th)), sn = Math.abs(Math.sin(th)), ex = (d.l * cs + d.w * sn) / 2, ey = (d.l * sn + d.w * cs) / 2;
  return { id, a: [c[0] - ex, c[1] - ey, 0], b: [c[0] + ex, c[1] + ey, d.h], node: <Car pl={pl} c={c} th={th} d={d} tones={tones} brake={brake} pulse={pulse} />, ...extra };
};
const UP = -Math.PI / 2, DOWN = Math.PI / 2;                              // driving towards -y (our side) and +y (the other carriageway)

// ------------------------------------------------------------------------------------------------------------------------------------- the toll road
const Y0 = -260, Y1 = 260;
/** The toll road's surface: grass, the two carriageways, lane marks, edge lines, the median strip.  */
const RoadBed: React.FC<{ pl: PlaceId }> = ({ pl }) => {
  const { flat } = K[pl], dashes = [];
  for (let y = Y0; y < Y1; y += 12) for (const x of [-1.8, 1.8, -13]) dashes.push(<polygon key={`${x},${y}`} points={flat(x - 0.08, y, x + 0.08, y + 5, 0.004)} fill={WHITE} opacity={0.9} />);
  return (
    <g>
      <polygon points={flat(-60, Y0, 60, Y1, 0)} fill={ISO.grass[0]} />
      <polygon points={flat(ROAD.med1, Y0, ROAD.sh, Y1, 0.002)} fill={G2} />
      <polygon points={flat(ROAD.opp0, Y0, ROAD.med0, Y1, 0.002)} fill={G2} />
      <polygon points={flat(ROAD.med0, Y0, ROAD.med1, Y1, 0.002)} fill={ISO.stone[1]} />
      {[ROAD.x0, ROAD.x1, ROAD.opp0 + 1.2, ROAD.med0 - 1.0].map((x) => <polygon key={x} points={flat(x - 0.1, Y0, x + 0.1, Y1, 0.004)} fill={WHITE} />)}
      {dashes}
    </g>
  );
};
/** The other carriageway's cars, coming towards the camera at 80 km/h, spaced 55 m (never braking). */
const oncoming = (pl: PlaceId, t: number, seed: number): Thing[] => [-15.6, -11.6].flatMap((x, li) => Array.from({ length: 10 }, (_, i) => {
  const y = ((((i * 55 + li * 23 + seed + 22.2 * t) % 550) + 550) % 550) - 275;
  return carThing(pl, `lawan${li}-${i}`, [x, y, 0], DOWN, CAR, OTHERS[(i + li * 3 + seed) % OTHERS.length], 0);
}));
/** The median barrier (one long concrete block) and the guard rail on the near side: posts every 4 m under one rail. */
const barrierThings = (pl: PlaceId): Thing[] => {
  const { Box } = K[pl];
  return [
    { id: "pembatas", a: [-7.35, Y0, 0], b: [-6.85, Y1, 0.85], node: <Box a={[-7.35, Y0, 0]} b={[-6.85, Y1, 0.85]} tones={ISO.wall} /> },
    { id: "rel", a: [8.5, Y0, 0], b: [8.75, Y1, 0.8], node: <g>
      {Array.from({ length: Math.floor((Y1 - Y0) / 4) }, (_, i) => <Box key={i} a={[8.55, Y0 + i * 4, 0]} b={[8.65, Y0 + i * 4 + 0.1, 0.6]} tones={ISO.metal} />)}
      <Box a={[8.5, Y0, 0.5]} b={[8.75, Y1, 0.8]} tones={ISO.metal} />
    </g> },
  ];
};
/** A roadside tree of the first stretch: a trunk and a round crown of three stacked drums, in leaf greens. */
const treeThing = (pl: PlaceId, x: number, y: number, s: number): Thing => {
  const { DrumZ } = K[pl];
  return { id: `pohon${x},${y}`, a: [x - 2.2 * s, y - 2.2 * s, 0], b: [x + 2.2 * s, y + 2.2 * s, 7 * s], node: <g>
    <DrumZ x={x} y={y} z0={0} z1={3 * s} r={0.22 * s} tones={ISO.soil} />
    <DrumZ x={x} y={y} z0={2.6 * s} z1={4.6 * s} r={2.1 * s} r1={2.2 * s} tones={ISO.leaf} />
    <DrumZ x={x} y={y} z0={4.6 * s} z1={6.0 * s} r={2.0 * s} r1={1.4 * s} tones={ISO.leaf} />
    <DrumZ x={x} y={y} z0={6.0 * s} z1={7.0 * s} r={1.4 * s} r1={0.5 * s} tones={ISO.leaf} />
  </g> };
};
/** An overhead sign gantry of the second stretch: two posts beyond the road edges, a truss beam over our three lanes, a green board with a white arrow per lane. */
const gantryThings = (pl: PlaceId, y: number): Thing[] => {
  const { Box } = K[pl];
  return [
    { id: `gantri-kanan${y}`, a: [9.2, y - 0.2, 0], b: [9.6, y + 0.2, 7.0], node: <Box a={[9.2, y - 0.2, 0]} b={[9.6, y + 0.2, 7.0]} tones={ISO.metal} /> },
    { id: `gantri-kiri${y}`, a: [-6.6, y - 0.2, 0], b: [-6.2, y + 0.2, 7.0], node: <Box a={[-6.6, y - 0.2, 0]} b={[-6.2, y + 0.2, 7.0]} tones={ISO.metal} /> },
    { id: `gantri${y}`, a: [-6.6, y - 0.25, 7.0], b: [9.6, y + 0.4, 8.6], node: <g>
      <Box a={[-6.6, y - 0.25, 7.0]} b={[9.6, y + 0.25, 7.6]} tones={ISO.cloudGrey} />
      <Box a={[-5.0, y + 0.25, 7.0]} b={[5.0, y + 0.4, 8.6]} tones={ISO.leaf} />
      {LANES.map((x) => <OnPlaneArrow key={x} pl={pl} x={x} y={y + 0.401} />)}
    </g> },
  ];
};
/** A white lane arrow on the gantry board's front face (y = y): a shaft and a head pointing up. */
const OnPlaneArrow: React.FC<{ pl: PlaceId; x: number; y: number }> = ({ pl, x, y }) => {
  const { P } = K[pl], pts = [[x - 0.12, 7.25], [x + 0.12, 7.25], [x + 0.12, 7.9], [x + 0.4, 7.9], [x, 8.4], [x - 0.4, 7.9], [x - 0.12, 7.9]] as const;
  return <polygon points={ptsAttr(pts.map(([px, z]) => P(px, y, z)))} fill={WHITE} />;
};

/** The first stretch (the hook): the queue in three lanes, the viewer's car standing in the middle one with its brake on. */
const Tol: React.FC<{ t: number; Pl: Plan; sw: number }> = ({ t, Pl, sw }) => {
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const things: Thing[] = [...barrierThings("tol"), ...oncoming("tol", t, 7)].map((x) => ({ ...x, node: room(x.node) }));
  const md = (a: number, n: number) => ((a % n) + n) % n;
  for (let y = -240; y < 250; y += 11) { const th = treeThing("tol", 12.5 + md(y * 7, 5), y, 0.9 + md(y * 13, 3) * 0.1); things.push({ ...th, node: room(th.node) }); }
  for (let y = -236; y < 250; y += 13) { const th = treeThing("tol", -23 - md(y * 5, 4), y, 1.0); things.push({ ...th, node: room(th.node) }); }
  LANES.forEach((x, lane) => {
    for (let j = -4; j <= 16; j++) {
      const c = Pl.hookCar(lane, j, t), mine = lane === 1 && j === 0;
      if (c.y < Y0 + 5 || c.y > Y1 - 5) continue;
      const pulse = mine ? 0.8 * Math.sin(Math.PI * clamp01((t - Pl.m.remW) / 0.6)) : 0;
      const th = carThing("tol", mine ? "mobilku" : `mobil${lane}-${j}`, [x, c.y, 0], UP, CAR, mine ? MINE : OTHERS[(j * 3 + lane * 5 + 70) % OTHERS.length], c.brake, {}, pulse);
      things.push(mine ? th : { ...th, node: room(th.node) });
    }
  });
  return <g>{room(<RoadBed pl="tol" />)}<Ordered things={things} /></g>;
};

/** The second stretch: the same kind of queue (the real toll road), sign gantries; then the viewer's car 3 s behind a car, both braking gently. */
const TolB: React.FC<{ t: number; Pl: Plan; sw: number }> = ({ t, Pl, sw }) => {
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const { Box } = K.tolB;
  const things: Thing[] = [...barrierThings("tolB"), ...oncoming("tolB", t, 31)];
  for (const y of [-150, -20, 110, 240]) things.push(...gantryThings("tolB", y));
  // the noise wall beyond the guard rail: concrete panels
  things.push({ id: "dinding", a: [10.5, Y0, 0], b: [10.9, Y1, 3.2], node: <g>
    <Box a={[10.5, Y0, 0]} b={[10.9, Y1, 3.2]} tones={ISO.stone} />
  </g> });
  LANES.forEach((x, lane) => {
    for (let j = -3; j <= (lane === 1 ? 9 : 12); j++) {
      const c = Pl.realCar(lane, j, t);
      if (c.y < Y0 + 5 || c.y > Y1 - 5) continue;
      things.push(carThing("tolB", `antre${lane}-${j}`, [x, c.y, 0], UP, CAR, OTHERS[(j * 5 + lane * 3 + 40) % OTHERS.length], c.brake));
    }
  });
  const ah = Pl.aheadAt(t), me = Pl.mineAt(t);
  things.push(carThing("tolB", "depan", [MY_LANE, ah.y, 0], UP, CAR, ISO.cloudWhite, ah.brake));
  const mine = carThing("tolB", "mobilku", [MY_LANE, me.y, 0], UP, CAR, MINE, me.brake);
  return <g>{room(<RoadBed pl="tolB" />)}<Ordered things={[...things.map((x) => ({ ...x, node: room(x.node) })), mine]} /></g>;
};

// ------------------------------------------------------------------------------------------------------------------------------------- the ring
const ringPts = (pl: PlaceId, r: number, n = 120) => Array.from({ length: n }, (_, k) => K[pl].P(r * Math.cos((k / n) * 2 * Math.PI), r * Math.sin((k / n) * 2 * Math.PI), 0.004));
/** The test ring on a big asphalt yard: the ring road, its white edge lines, the 360-degree camera on its pole in the middle, school blocks behind the yard,
    and the 22 cars, each where the model has it (brake lights from its own deceleration). */
const Lintasan: React.FC<{ t: number; Pl: Plan; zoom: number }> = ({ t, Pl, zoom }) => {
  const { P, Box, flat, DrumZ } = K.lintasan, st = Pl.simAt(t), m = Pl.m;
  const outer = ringPts("lintasan", RING.r + RING.half), inner = ringPts("lintasan", RING.r - RING.half);
  const things: Thing[] = [
    { id: "tiang", a: [-0.3, -0.3, 0], b: [0.3, 0.3, 9.4], node: <g>
      <DrumZ x={0} y={0} z0={0} z1={8.6} r={0.12} tones={ISO.metal} />
      <DrumZ x={0} y={0} z0={8.6} z1={9.0} r={0.3} tones={ISO.dark} />
      <DrumZ x={0} y={0} z0={9.0} z1={9.4} r={0.22} r1={0.05} tones={ISO.cloudGrey} />
    </g> },
    ...[[-46, -72, -6, -60, 11], [2, -74, 40, -62, 14], [58, -40, 70, 20, 9]].map(([x0, y0, x1, y1, z], i) => ({ id: `gedung${i}`, a: [x0, y0, 0] as P3, b: [x1, y1, z] as P3, node: <g>
      <Box a={[x0, y0, 0]} b={[x1, y1, z]} tones={i === 1 ? ISO.wall : ISO.cloudWhite} />
      <Box a={[x0 - 0.4, y0 - 0.4, z]} b={[x1 + 0.4, y1 + 0.4, z + 0.6]} tones={ISO.brass} />
    </g> })),
  ];
  const ids = Array.from({ length: RING.n }, (_, i) => i);
  ids.forEach((i) => {
    const c = ringCar(st, i), q = ringAt(c.s);
    const prev = `r${(i + RING.n - 1) % RING.n}`, next = `r${(i + 1) % RING.n}`;
    things.push(carThing("lintasan", `r${i}`, q.p, q.th, RCAR, OTHERS[(i * 3) % OTHERS.length], c.brake, { with: [prev, next] }));
  });
  // "dua ratus tiga puluh meter": a white line runs once round the ring
  const runK = clamp01((t - m.meter) / 1.2) * (1 - ramp(t, m.lancar - 0.6, m.lancar));
  const run = ringPts("lintasan", RING.r + RING.half + 1.2, 120).slice(0, Math.round(120 * runK) + 1);
  // "kosong": the empty road ahead of the cluster, marked by a dashed band
  const emptyK = ramp(t, m.kosong, m.kosong + 0.3) * (1 - ramp(t, m.tiap - 0.3, m.tiap));
  const cl = cluster(st);
  const emptyPts = Array.from({ length: 16 }, (_, k) => ringAt(cl.front + 10 + k * 1.6, 0)).map((q) => P(q.p[0], q.p[1], 0.01));
  // "mundur": an arrow along the outside of the ring pointing back from the cluster
  const backK = ramp(t, m.gelombang, m.gelombang + 0.4) * (1 - ramp(t, m.sama, m.sama + 0.3));
  const arrow = Array.from({ length: 12 }, (_, k) => ringAt(cl.mid + 4 - k * 1.5, RING.half + 2.2)).map((q) => P(q.p[0], q.p[1], 0.02));
  const tip = arrow[arrow.length - 1], pre = arrow[arrow.length - 3];
  const ang = Math.atan2(tip[1] - pre[1], tip[0] - pre[0]), hs = 34 / zoom;
  return (
    <g>
      <polygon points={flat(-140, -140, 140, 140, 0)} fill={ISO.grass[0]} />
      <polygon points={flat(-80, -80, 80, 80, 0.001)} fill={G3} />
      <path d={`M ${outer.map((p) => p.join(" ")).join(" L ")} Z M ${inner.map((p) => p.join(" ")).join(" L ")} Z`} fillRule="evenodd" fill={G2} />
      <polygon points={ptsAttr(ringPts("lintasan", RING.r + RING.half - 0.3))} fill="none" stroke={WHITE} strokeWidth={0.18 * U} />
      <polygon points={ptsAttr(ringPts("lintasan", RING.r - RING.half + 0.3))} fill="none" stroke={WHITE} strokeWidth={0.18 * U} />
      {emptyK > 0 && <polyline points={ptsAttr(emptyPts)} fill="none" stroke={WHITE} strokeWidth={2.4 * U} strokeDasharray={`${0.6 * U} ${0.4 * U}`} opacity={0.55 * emptyK} />}
      <Ordered things={things} />
      {runK > 0 && <polyline points={ptsAttr(run)} fill="none" stroke={WHITE} strokeWidth={8 / zoom} strokeLinecap="round" />}
      {backK > 0 && <g opacity={backK}>
        <polyline points={ptsAttr(arrow)} fill="none" stroke={RED} strokeWidth={12 / zoom} strokeLinecap="round" />
        <polygon points={`${tip[0] + Math.cos(ang) * hs},${tip[1] + Math.sin(ang) * hs} ${tip[0] + Math.cos(ang + 2.4) * hs},${tip[1] + Math.sin(ang + 2.4) * hs} ${tip[0] + Math.cos(ang - 2.4) * hs},${tip[1] + Math.sin(ang - 2.4) * hs}`} fill={RED} />
      </g>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow; on the hook and fading back in over the last 0.5 s (the loop). */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["Macetnya", ""], ["jalan ", "mundur"], ["", "20 km/jam"]], fs = 128;
  return (
    <g opacity={op}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76, y = 190 + i * (fs + 44);
        return <g key={i}><rect x={SAFE.left} y={y} width={w} height={fs + 30} rx={22} fill={BLACK} /><text x={SAFE.left + 38} y={y + fs * 0.95} fontSize={fs} fill={WHITE} style={bold}>{a}<tspan fill={YELLOW}>{k2}</tspan></text></g>;
      })}
    </g>
  );
};
/** Behind the hook (B95: the hero's own material, its colour family): the yellow car paint, deep and glossy: long soft reflections, metal flake, a panel seam. */
const PaintBackdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={ISO.sun[2]} />
    <rect width={W} height={H} fill={G1} opacity={0.28} />
    {[[-300, 260], [120, 150], [520, 330]].map(([x, w], i) => <polygon key={i} points={`${x},0 ${x + w},0 ${x + w + 900},${H} ${x + 900},${H}`} fill={ISO.sun[1]} opacity={0.18 + 0.06 * i} />)}
    {Array.from({ length: 140 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 383) % H} r={2 + (i % 3)} fill={ISO.sun[0]} opacity={0.22} />)}
    <path d={`M 0 1640 C 300 1600 700 1690 ${W} 1630`} stroke={G1} strokeWidth={5} fill="none" opacity={0.35} />
  </g>
);
/** A bracket on the road between two cars (the 3 s gap): a white line on the lane with an end tick at each car. */
const Gap: React.FC<{ a: P2; b: P2; op: number; zoom: number }> = ({ a, b, op, zoom }) => op <= 0.01 ? null : (
  <g opacity={op}><polyline points={ptsAttr([a, b])} stroke={WHITE} strokeWidth={9 / zoom} strokeDasharray={`${22 / zoom} ${12 / zoom}`} />
    {[a, b].map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={12 / zoom} fill={WHITE} />)}</g>
);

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
  const speed = Math.abs(Pl.cam(t + 1 / FPS).x - cam.x) * cam.zoom;
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + Pl.loopWeight(t) * (t > m.outro ? clamp01((t - (Pl.total - 0.5)) / 0.5) : 0);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const st = Pl.simAt(t), cl = cluster(st);
  const ringPt = (sArc: number, z = 1.6): P2 => { const q = ringAt(sArc); return sc("lintasan", [q.p[0], q.p[1], z]); };
  // the wave front of the hook: the last car of the middle lane that has its brake on
  const front = (() => { let j = 0; while (j < 16 && Pl.hookCar(1, j + 1, t).brake > 0) j++; return Pl.hookCar(1, j, t); })();
  const realFront = (() => { let j = 0; while (j < 9 && Pl.realCar(1, j + 1, t).brake > 0) j++; return Pl.realCar(1, j, t); })();
  const leaver = (() => {                                                // the free car just ahead of the jam: it is the one leaving it
    let best = -1, bd = 1e9;
    for (let i = 0; i < RING.n; i++) { const c = ringCar(st, i); if (c.v < 3) continue; const d = ((((c.s - cl.front) % RING.len) + RING.len) % RING.len); if (d < bd) { bd = d; best = i; } }
    return best < 0 ? cl.front + 10 : ringCar(st, best).s;
  })();
  const chainAt = (i: number) => ringPt(ringCar(st, i).s);
  const me = Pl.mineAt(t), ah = Pl.aheadAt(t);
  const tags: { text: string; at: P2; from: number; to: number; red?: boolean }[] = [
    { text: "Gelombang rem", at: sc("tol", [MY_LANE, front.y, 1.5]), from: m.mundurH, to: m.duaH - 0.05, red: true },
    { text: "Mundur 20 km/jam", at: sc("tol", [MY_LANE, front.y, 1.5]), from: m.duaH, to: m.uji - 0.2, red: true },
    { text: "Keliling 230 m", at: sc("lintasan", [RING.r * 0.7, RING.r * 0.7, 0]), from: m.meter, to: m.lancar - 0.2 },
    { text: "Rem sedikit", at: chainAt(Pl.CHAIN[0]), from: m.ngerem1, to: m.ngerem2 - 0.1, red: true },
    { text: "Rem lebih dalam", at: chainAt(Pl.CHAIN[1]), from: m.ngerem2, to: m.lagi - 0.1, red: true },
    { text: "Lebih dalam lagi", at: chainAt(Pl.CHAIN[2]), from: m.lagi, to: m.menit - 0.1, red: true },
    { text: "5 mobil berhenti", at: ringPt(cl.mid), from: m.lima, to: m.kosong - 0.1, red: true },
    { text: "Jalan kosong", at: ringPt(cl.front + 22, 0.2), from: m.kosong, to: m.tiap - 0.2 },
    { text: "Keluar 40 km/jam", at: ringPt(leaver), from: m.empat, to: m.gelombang - 0.1 },
    { text: "Macet mundur 20 km/jam", at: ringPt(cl.mid), from: m.duaM, to: m.sama - 0.1, red: true },
    { text: "Tol sungguhan: ±20 km/jam", at: sc("tolB", [MY_LANE, realFront.y, 1.5]), from: m.sama + 0.5, to: m.jarak - 0.2, red: true },
  ];
  const gapOp = ramp(t, m.tigaJ - 0.2, m.tigaJ + 0.1) * (1 - ramp(t, m.biar + 0.6, m.biar + 1.0));
  const gapA = sc("tolB", [MY_LANE, me.y - CAR.l / 2, 0.05]), gapB = sc("tolB", [MY_LANE, ah.y + CAR.l / 2, 0.05]);
  const flash = t >= m.menit - 0.1 && t < m.menit + 0.35 ? 1 - Math.abs(t - m.menit - 0.1) / 0.25 : 0;
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={WALL} />
        {sw < 1 && <g opacity={1 - sw}><PaintBackdrop /></g>}
        <g transform={layerTransform(cam, 1)}>
          {near("tol") && <Place at={PLACE.tol} id="tol"><Tol t={t} Pl={Pl} sw={sw} /></Place>}
          {near("lintasan") && <Place at={PLACE.lintasan} id="lintasan"><Lintasan t={t} Pl={Pl} zoom={cam.zoom} /></Place>}
          {near("tolB") && <Place at={PLACE.tolB} id="tolB"><TolB t={t} Pl={Pl} sw={sw} /></Place>}
          {near("tolB") && <Gap a={stripAt("tolB", [MY_LANE, me.y - CAR.l / 2, 0.05])} b={stripAt("tolB", [MY_LANE, ah.y + CAR.l / 2, 0.05])} op={gapOp} zoom={cam.zoom} />}
        </g>
        {speed > 30 && <g opacity={clamp01((speed - 30) / 60) * 0.6}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={200 + i * 190 + (i % 3) * 40} width={W} height={6 + (i % 2) * 6} fill={WHITE} />)}</g>}
        {flash > 0 && <rect width={W} height={H} fill={WHITE} opacity={flash * 0.85} />}
        {tags.filter((g) => t >= g.from && t < g.to).map((g) => <NumberLabel key={g.text} text={g.text} x={Math.min(760, Math.max(320, g.at[0]))} y={Math.max(560, Math.min(1300, g.at[1] - 170))} ax={g.at[0]} ay={g.at[1]} fs={44} red={g.red} t={t} start={g.from} end={g.to} />)}
        {gapOp > 0.01 && <NumberLabel text="3 detik" x={Math.min(760, Math.max(320, (gapA[0] + gapB[0]) / 2))} y={Math.max(560, (gapA[1] + gapB[1]) / 2 - 190)} ax={(gapA[0] + gapB[0]) / 2} ay={(gapA[1] + gapB[1]) / 2} fs={52} t={t} start={m.tigaJ} end={m.biar + 0.9} />}
        {t >= m.duaU && t < m.bundar && <Pill text="22 mobil" x={540} y={1250} fs={64} t={t} start={m.duaU} />}
        {t >= m.menit && t < m.lima - 0.1 && <Pill text="+3 menit" x={540} y={1250} fs={64} t={t} start={m.menit} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
