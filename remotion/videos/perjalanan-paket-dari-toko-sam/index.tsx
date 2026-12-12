/* Bagian termahal perjalanan paketmu ada di kilometer terakhir: look iso, voice first (B88). B106: four places on one strip, the camera whips between them:
   a small online shop (the viewer's yellow parcel on the packing bench, the label printer, the scanner, the stock rack), a sorting floor with its roof off
   (forty small robots in rows, chutes in the floor), the road between two big warehouses (a box truck with its roof cut off to show the load), and the
   city hub beside a street of houses that a courier motorbike works door to door. The viewer's parcel is the one yellow thing among grey ones (intip Iso
   rule 10). The hook backdrop is corrugated board (B95, the hero's material); the set comes in as the camera pulls back and goes out again in the
   loop-back, so the last frame is the first. Everything is a pure function of the frame (plan.ts). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO, IsoBlock, Motes, NumberLabel, Pill, Polys, RED, SAFE, SKIN_A, SKIN_B, STEAM, TopText, WALL, WHITE, YELLOW,
  cylinder, extrudeXZ, isoAt, isoOrder, layerTransform, planeXZ, planeYZ, ptsAttr, textWidthEstimate, toScreen, useFonts, type P2, type P3, type StoryT, type Tones,
} from "../../src/design/index.ts";
import {
  CHUTE, CRATE, FRONT_Y, HERO_TOKO, HOUSES, MY_ROW, ORIGIN, PARCEL, PLACE, ROBOT, ROWS, SPAN, U, WRAP, makePlan, ramp, stepParcel, stripAt, type PlaceId,
} from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const MINE: Tones = ISO.sun;                       // the viewer's parcel: the one yellow box (the highlight colour)
const GREY: Tones = ISO.labPlastic;                // everybody else's parcels
const bold = { fontFamily: '"Outfit", sans-serif', fontWeight: 800 } as const;

/** The objects of a place in their paint order (B106 g, B127): each with the world box that holds all of it, sorted by isoOrder, never by hand. */
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const Ordered: React.FC<{ things: Thing[] }> = ({ things }) => <>{isoOrder(things).map((x) => <React.Fragment key={x.id}>{x.node}</React.Fragment>)}</>;
const add3 = (p: P3, d: P3): P3 => [p[0] + d[0], p[1] + d[1], p[2] + d[2]];
const PB: P3 = [PARCEL.w, PARCEL.d, PARCEL.h];

/** The drawing helpers of one place (its own iso origin). */
const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], U, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={U} o={o} tones={tones} /></g>;
  /** a flat quad on a level (z) plane */
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  /** a wheel or drum lying along y (its faces look +y): centre (x, y0..y1, z), radius r */
  const DrumY: React.FC<{ x: number; y0: number; y1: number; z: number; r: number; tones: Tones }> = ({ x, y0, y1, z, r, tones }) =>
    <Polys polys={cylinder([x, y0, z], [x, y1, z], r, r, [1, 0, 0], [0, 0, 1], U, o)} tones={tones} />;
  const DrumZ: React.FC<{ x: number; y: number; z0: number; z1: number; r: number; tones: Tones; r1?: number }> = ({ x, y, z0, z1, r, tones, r1 }) =>
    <Polys polys={cylinder([x, y, z0], [x, y, z1], r, r1 ?? r, [1, 0, 0], [0, 1, 0], U, o)} tones={tones} />;
  return { o, P, Box, flat, DrumY, DrumZ };
};
const K = { toko: kit("toko"), sortir: kit("sortir"), jalan: kit("jalan"), kota: kit("kota") };

// ------------------------------------------------------------------------------------------------------------------------------------- the parcel
/** One parcel at p (its min corner): the box, the flaps' seam and the tape over it, the tape down the right face, "this side up" arrows on the left face; the
    viewer's (yellow) one also carries the shipping label with its barcode and address lines. `flash` whitens the label (pressed on), `scanK` draws the laser. */
const Parcel: React.FC<{ pl: PlaceId; p: P3; tones: Tones; mine?: boolean; flash?: number; scanK?: number }> = ({ pl, p, tones, mine, flash = 0, scanK = 0 }) => {
  const { o, P, Box, flat } = K[pl];
  const [x, y, z] = p, { w, d, h } = PARCEL, zt = z + h, ym = y + d / 2;
  const lx0 = x + 0.05, lx1 = x + 0.27, ly0 = ym + 0.035, ly1 = y + d - 0.02;       // the label: between the tape and the near edge
  const bars = [0, 0.012, 0.02, 0.034, 0.041, 0.055, 0.062, 0.07, 0.086, 0.094, 0.108, 0.12, 0.127, 0.141, 0.15, 0.163, 0.17];
  return (
    <g>
      <Box a={p} b={add3(p, PB)} tones={tones} />
      {/* the flaps' seam, the tape over it and its edges on the top */}
      <polygon points={flat(x, ym - 0.03, x + w, ym + 0.03, zt)} fill={WHITE} opacity={0.35} />
      <polyline points={ptsAttr([P(x, ym, zt), P(x + w, ym, zt)])} stroke={tones[2]} strokeWidth={0.9} opacity={0.5} fill="none" />
      {/* the tape running down the right face (x = x + w) and the board's flutes on its edge */}
      <g transform={planeYZ(x + w, U, o)}>
        <rect x={ym - 0.03} y={z + h - 0.07} width={0.06} height={0.07} fill={WHITE} opacity={0.3} />
        {[0.02, 0.05, 0.08, 0.11, 0.14].map((k) => <line key={k} x1={y + 0.01} y1={z + k} x2={y + d - 0.01} y2={z + k} stroke={tones[1]} strokeWidth={0.003} opacity={0.35} />)}
      </g>
      {/* "this side up": two arrows and a frame on the left face (y = y + d) */}
      <g transform={planeXZ(y + d, U, o)}>
        <rect x={x + 0.2} y={z + 0.04} width={0.1} height={0.1} rx={0.008} fill="none" stroke={tones[2]} strokeWidth={0.006} opacity={0.8} />
        {[0.225, 0.265].map((ax) => <path key={ax} d={`M ${ax - 0.014} ${z + 0.1} L ${ax} ${z + 0.125} L ${ax + 0.014} ${z + 0.1} M ${ax} ${z + 0.122} L ${ax} ${z + 0.06}`} stroke={tones[2]} strokeWidth={0.007} fill="none" opacity={0.8} />)}
        <line x1={x + 0.04} y1={z + h - 0.03} x2={x + 0.16} y2={z + h - 0.03} stroke={tones[2]} strokeWidth={0.004} opacity={0.5} />
      </g>
      {mine ? (
        <g>
          <polygon points={flat(lx0, ly0, lx1, ly1, zt)} fill={WHITE} />
          {bars.map((b, i) => <polygon key={i} points={flat(lx0 + 0.02 + b, ly0 + 0.012, lx0 + 0.02 + b + (i % 3 === 0 ? 0.006 : 0.003), ly0 + 0.045, zt)} fill={BLACK} />)}
          {[0.058, 0.07, 0.082].map((dy, i) => <polygon key={dy} points={flat(lx0 + 0.02, ly0 + dy, lx0 + 0.02 + [0.15, 0.12, 0.17][i], ly0 + dy + 0.005, zt)} fill={G3} />)}
          <polygon points={flat(lx1 - 0.045, ly0 + 0.012, lx1 - 0.012, ly0 + 0.045, zt)} fill="none" stroke={BLACK} strokeWidth={0.8} />
          {flash > 0 && <polygon points={flat(lx0, ly0, lx1, ly1, zt)} fill={WHITE} opacity={flash} />}
          {scanK > 0 && <polyline points={ptsAttr([P(lx0 + 0.005, ly0 + 0.028, zt), P(lx1 - 0.06, ly0 + 0.028, zt)])} stroke={RED} strokeWidth={1.6} opacity={scanK} />}
        </g>
      ) : (
        <polygon points={flat(x + 0.06, ym + 0.04, x + 0.2, y + d - 0.03, zt)} fill={G4} opacity={0.9} />
      )}
    </g>
  );
};
const parcelThing = (pl: PlaceId, id: string, p: P3, tones: Tones, extra: Partial<Thing> = {}, props: { mine?: boolean; flash?: number; scanK?: number } = {}): Thing =>
  ({ id, a: p, b: add3(p, PB), node: <Parcel pl={pl} p={p} tones={tones} {...props} />, ...extra });

// ------------------------------------------------------------------------------------------------------------------------------------- the shop
/** The shop corner: the shell (a tiled floor, two walls, an order board and a window), then the stock rack, the packing bench with the parcel, the label
    printer, the scanner on its stand and the tape dispenser, the boxes on the floor; the scan's laser last. All but the parcel fade in with `sw`. */
const Toko: React.FC<{ t: number; Pl: Plan; sw: number }> = ({ t, Pl, sw }) => {
  const { o, P, Box, flat, DrumY } = K.toko;
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const hero: P3 = [HERO_TOKO[0], HERO_TOKO[1], HERO_TOKO[2] + Pl.heroLift(t)];
  const scanK = Pl.scan(t), strip = Pl.labelOut(t);
  const things: Thing[] = [
    // the stock rack: four posts, four boards, grey boxes standing on the boards
    ...[[0.25, 0], [1.91, 0], [0.25, 0.41], [1.91, 0.41]].map(([x, y], i) => ({ id: `tiang${i}`, a: [x, y, 0] as P3, b: [x + 0.04, y + 0.04, 2.0] as P3, node: room(<Box a={[x, y, 0]} b={[x + 0.04, y + 0.04, 2.0]} tones={ISO.metal} />) })),
    ...[0.1, 0.64, 1.18, 1.72].map((z, i) => ({ id: `papan${i}`, a: [0.29, 0, z] as P3, b: [1.91, 0.45, z + 0.03] as P3, node: room(<Box a={[0.29, 0, z]} b={[1.91, 0.45, z + 0.03]} tones={ISO.metal} />) })),
    ...[0.13, 0.67, 1.21, 1.75].flatMap((z, i) => [[0.34, 0.36, 0.3], [0.74, 0.3, 0.24], [1.1, 0.4, 0.34], [1.54, 0.32, 0.2]].filter((_, j) => (i + j) % 4 !== 3).map(([x, w, h], j) => {
      const a: P3 = [x, 0.05, z], b: P3 = [x + w, 0.4, z + h];
      return { id: `stok${i}${j}`, a, b, node: room(<Box a={a} b={b} tones={GREY} />) };
    })),
    // the packing bench: four legs, a lower board with a roll of bubble wrap, the top
    ...[[1.03, 1.33], [2.51, 1.33], [1.03, 2.01], [2.51, 2.01]].map(([x, y], i) => ({ id: `kaki${i}`, a: [x, y, 0] as P3, b: [x + 0.06, y + 0.06, 0.86] as P3, node: room(<Box a={[x, y, 0]} b={[x + 0.06, y + 0.06, 0.86]} tones={ISO.dark} />) })),
    { id: "rak-bawah", a: [1.09, 1.33, 0.25], b: [2.51, 2.07, 0.28], node: room(<Box a={[1.09, 1.33, 0.25]} b={[2.51, 2.07, 0.28]} tones={ISO.brass} />) },
    { id: "bubble", a: [1.2, 1.45, 0.28], b: [2.2, 1.85, 0.68], node: room(<g><DrumY x={1.4} y0={1.45} y1={1.85} z={0.48} r={0.2} tones={ISO.cloudWhite} /><Box a={[1.62, 1.5, 0.28]} b={[2.2, 1.8, 0.34]} tones={ISO.brass} /></g>) },
    { id: "meja", a: [1.0, 1.3, 0.86], b: [2.6, 2.1, 0.9], node: room(<Box a={[1.0, 1.3, 0.86]} b={[2.6, 2.1, 0.9]} tones={ISO.brass} />) },
    parcelThing("toko", "paket", hero, MINE, {}, { mine: true, flash: Pl.labelPop(t) * 0.8, scanK }),
    // the label printer: a body, its paper slot, and the printed label sliding out on "resi"
    { id: "printer", a: [2.05, 1.42, 0.9], b: [2.4, 1.82, 1.06], node: room(<g>
      <Box a={[2.05, 1.42, 0.9]} b={[2.4, 1.7, 1.06]} tones={ISO.dark} />
      <polygon points={flat(2.12, 1.48, 2.33, 1.6, 1.06)} fill={G1} />
      <g transform={planeXZ(1.7, U, o)}><rect x={2.12} y={0.99} width={0.21} height={0.012} fill={G1} /><circle cx={2.36} cy={1.02} r={0.01} fill={STEAM} /></g>
      {strip > 0.01 && <Box a={[2.13, 1.7, 0.99]} b={[2.32, 1.7 + 0.11 * strip, 1.0]} tones={ISO.cloudWhite} />}
    </g>) },
    { id: "scanner", a: [1.1, 1.42, 0.9], b: [1.28, 1.58, 1.18], node: room(<g>
      <Box a={[1.1, 1.42, 0.9]} b={[1.28, 1.58, 0.93]} tones={ISO.dark} />
      <Box a={[1.17, 1.47, 0.93]} b={[1.21, 1.51, 1.06]} tones={ISO.dark} />
      <Box a={[1.13, 1.44, 1.06]} b={[1.28, 1.56, 1.18]} tones={ISO.labPlastic} />
      <g transform={planeYZ(1.28, U, o)}><rect x={1.46} y={1.09} width={0.08} height={0.05} fill={scanK > 0 ? RED : G2} /></g>
    </g>) },
    { id: "lakban", a: [2.1, 1.84, 0.9], b: [2.45, 2.04, 1.04], node: room(<g>
      <Box a={[2.1, 1.84, 0.9]} b={[2.45, 2.04, 0.94]} tones={ISO.dark} />
      <DrumY x={2.24} y0={1.88} y1={2.0} z={0.99} r={0.05} tones={ISO.brass} />
    </g>) },
    { id: "tumpuk", a: [2.75, 0.3, 0], b: [3.2, 0.75, 0.92], node: room(<g>
      <Box a={[2.75, 0.3, 0]} b={[3.2, 0.75, 0.4]} tones={GREY} /><Box a={[2.78, 0.33, 0.4]} b={[3.17, 0.72, 0.72]} tones={GREY} /><Box a={[2.85, 0.38, 0.72]} b={[3.12, 0.66, 0.92]} tones={GREY} />
    </g>) },
  ];
  const tiles = [];
  for (let k = 0.4; k < 3.2; k += 0.4) tiles.push(<polyline key={`a${k}`} points={ptsAttr([P(k, 0, 0), P(k, 3.2, 0)])} stroke={ISO.floor[1]} strokeWidth={1} />, <polyline key={`b${k}`} points={ptsAttr([P(0, k, 0), P(3.4, k, 0)])} stroke={ISO.floor[1]} strokeWidth={1} />);
  return (
    <g>
      {room(<g>
        <Box a={[-0.12, -0.12, -0.1]} b={[3.4, 3.2, 0]} tones={ISO.floor} />
        {tiles}
        <Box a={[0, -0.12, 0]} b={[3.4, 0, 2.7]} tones={ISO.wall} />
        <Box a={[-0.12, -0.12, 0]} b={[0, 3.2, 2.7]} tones={ISO.wall} />
        {/* the order board on the back wall: pinned slips; the window on the side wall with its bars */}
        <g transform={planeXZ(0, U, o)}>
          <rect x={2.15} y={1.3} width={1.0} height={0.75} rx={0.02} fill={ISO.brass[0]} stroke={ISO.brass[2]} strokeWidth={0.02} />
          {[[2.22, 1.8], [2.48, 1.84], [2.75, 1.78], [2.95, 1.82], [2.25, 1.45], [2.55, 1.5], [2.85, 1.42]].map(([x, z], i) => <g key={i}><rect x={x} y={z} width={0.18} height={0.16} fill={WHITE} /><circle cx={x + 0.09} cy={z + 0.14} r={0.012} fill={RED} /></g>)}
        </g>
        <g transform={planeYZ(0, U, o)}>
          <rect x={0.9} y={1.0} width={1.2} height={1.1} fill={STEAM} stroke={ISO.wall[2]} strokeWidth={0.05} />
          <line x1={1.5} y1={1.0} x2={1.5} y2={2.1} stroke={ISO.wall[2]} strokeWidth={0.04} />
          <line x1={0.9} y1={1.55} x2={2.1} y2={1.55} stroke={ISO.wall[2]} strokeWidth={0.04} />
        </g>
      </g>)}
      <Ordered things={things} />
      {scanK > 0 && <polyline points={ptsAttr([P(1.28, 1.5, 1.12), P(hero[0] + 0.12, hero[1] + 0.2, hero[2] + PARCEL.h)])} stroke={RED} strokeWidth={2} opacity={scanK * 0.8} />}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the sorting floor
const CHUTE_X = [-6, -2, 2, 6, 10, 14], CHUTE_Y = [0.2, 2.2, 4.2, 6.2, 8.2];
/** One chute: a square hole in the floor, its far walls going down into the dark, a metal rim. */
const Chute: React.FC<{ x: number; y: number }> = ({ x, y }) => {
  const { P } = K.sortir, r = CHUTE.r, x0 = x - r, x1 = x + r, y0 = y - r, y1 = y + r, D = 0.9, id = `cu${x}_${y}`.replace(/[.-]/g, "m");
  const opening = ptsAttr([P(x0, y0, 0), P(x1, y0, 0), P(x1, y1, 0), P(x0, y1, 0)]);
  return (
    <g>
      <defs><clipPath id={id}><polygon points={opening} /></clipPath></defs>
      <polygon points={opening} fill={G1} />
      <g clipPath={`url(#${id})`}>
        <polygon points={ptsAttr([P(x0, y0, 0), P(x1, y0, 0), P(x1, y0, -D), P(x0, y0, -D)])} fill={ISO.dark[1]} />
        <polygon points={ptsAttr([P(x0, y0, 0), P(x0, y1, 0), P(x0, y1, -D), P(x0, y0, -D)])} fill={ISO.dark[2]} />
      </g>
      <polygon points={opening} fill="none" stroke={ISO.metal[1]} strokeWidth={5} />
    </g>
  );
};
/** A sorting robot centred at (x, y): a dark skirt, a white body with a status light and a stripe, the metal tray on top. */
const Robot: React.FC<{ x: number; y: number; t: number; seed: number }> = ({ x, y, t, seed }) => {
  const { o, Box } = K.sortir, l = ROBOT.l / 2, w = ROBOT.w / 2, blink = Math.floor(t * 2 + seed) % 2 === 0;
  return (
    <g>
      <Box a={[x - l + 0.02, y - w + 0.02, 0]} b={[x + l - 0.02, y + w - 0.02, 0.04]} tones={ISO.dark} />
      <Box a={[x - l, y - w, 0.04]} b={[x + l, y + w, ROBOT.h]} tones={ISO.plastic} />
      <g transform={planeXZ(y + w, U, o)}><rect x={x - l + 0.05} y={0.1} width={ROBOT.l - 0.1} height={0.035} fill={G2} /><circle cx={x + l - 0.08} cy={0.18} r={0.022} fill={blink ? STEAM : G3} /></g>
      <Box a={[x - l, y - w, ROBOT.h]} b={[x + l, y + w, ROBOT.h + ROBOT.tray]} tones={ISO.metal} />
    </g>
  );
};
const Sortir: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const { P, Box, flat } = K.sortir;
  const top = ROBOT.h + ROBOT.tray, things: Thing[] = [];
  ROWS.forEach((ry, row) => {
    if (ry === MY_ROW) return;
    for (let i = 0; i < WRAP.n; i++) {
      const x = Pl.otherRobotX(row, i, t), carry = (i + row) % 3 !== 2;
      things.push({ id: `r${row}-${i}`, a: [x - 0.3, ry - 0.25, 0], b: [x + 0.3, ry + 0.25, carry ? top + PARCEL.h : top], node: <g>
        <Robot x={x} y={ry} t={t} seed={i + row} />{carry && <Parcel pl="sortir" p={[x - 0.17, ry - 0.13, top]} tones={GREY} />}
      </g> });
    }
  });
  const rx = Pl.myRobotX(t);
  things.push({ id: "robotku", a: [rx - 0.3, MY_ROW - 0.25, 0], b: [rx + 0.3, MY_ROW + 0.25, top], node: <Robot x={rx} y={MY_ROW} t={t} seed={3} /> });
  // the viewer's parcel: drawn whole while above the floor; below it, in two pieces (B106 round 6 rule 1): the part above the floor, and all of it clipped to the hole
  const pp = Pl.sortParcel(t), sunk = pp[2] < 0;
  const hole = ptsAttr([P(CHUTE.x - CHUTE.r, CHUTE.y - CHUTE.r, 0), P(CHUTE.x + CHUTE.r, CHUTE.y - CHUTE.r, 0), P(CHUTE.x + CHUTE.r, CHUTE.y + CHUTE.r, 0), P(CHUTE.x - CHUTE.r, CHUTE.y + CHUTE.r, 0)]);
  if (pp[2] + PARCEL.h > -0.85) things.push({ id: "paketku", a: pp, b: add3(pp, PB), node: sunk ? (
    <g>
      <defs><clipPath id="lubang"><polygon points={hole} /></clipPath></defs>
      <g clipPath="url(#lubang)"><Parcel pl="sortir" p={pp} tones={MINE} mine /></g>
      {pp[2] + PARCEL.h > 0 && <Box a={[pp[0], pp[1], 0]} b={add3(pp, PB)} tones={MINE} />}
    </g>
  ) : <Parcel pl="sortir" p={pp} tones={MINE} mine /> });
  const marks = [];
  for (let x = -9; x <= 19; x += 1) for (let y = -2; y <= 10; y += 1) {
    if (CHUTE_X.some((cx) => Math.abs(cx - x) < 0.6) && CHUTE_Y.some((cy) => Math.abs(cy - y) < 0.6)) continue;
    marks.push(<polygon key={`${x},${y}`} points={flat(x - 0.06, y - 0.06, x + 0.06, y + 0.06, 0)} fill={ISO.floor[2]} />);
  }
  const lines = [];
  for (let x = -9.5; x <= 19.5; x += 2) lines.push(<polyline key={`x${x}`} points={ptsAttr([P(x, -3, 0), P(x, 11, 0)])} stroke={ISO.floor[1]} strokeWidth={2} />);
  for (let y = -3; y <= 11; y += 2) lines.push(<polyline key={`y${y}`} points={ptsAttr([P(-9.5, y, 0), P(19.5, y, 0)])} stroke={ISO.floor[1]} strokeWidth={2} />);
  return (
    <g>
      <Box a={[-9.5, -3, -0.15]} b={[19.5, 11, 0]} tones={ISO.floor} />
      {lines}{marks}
      {CHUTE_X.flatMap((x) => CHUTE_Y.map((y) => <Chute key={`${x},${y}`} x={x} y={y} />))}
      <Ordered things={things} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the road
/** A big warehouse: the hall, a roof cap with ridges, three roll-up doors and a strip of high windows on its front (y = 0), a loading platform before it. */
const Gudang: React.FC<{ x0: number; x1: number }> = ({ x0, x1 }) => {
  const { o, Box } = K.jalan, len = x1 - x0;
  return (
    <g>
      <Box a={[x0, -12, 0]} b={[x1, 0, 7]} tones={ISO.wall} />
      <Box a={[x0 - 0.3, -12.3, 7]} b={[x1 + 0.3, 0.3, 7.3]} tones={ISO.metal} />
      <g transform={planeXZ(0, U, o)}>
        {[0.1, 0.4, 0.7].map((f) => { const dx = x0 + len * f + 0.4; return <g key={f}><rect x={dx} y={1.0} width={3} height={3.4} fill={G3} />{[1.4, 1.8, 2.2, 2.6, 3.0, 3.4, 3.8].map((z) => <line key={z} x1={dx} y1={z} x2={dx + 3} y2={z} stroke={G2} strokeWidth={0.05} />)}</g>; })}
        {Array.from({ length: Math.floor(len / 1.4) }, (_, i) => <rect key={i} x={x0 + 0.5 + i * 1.4} y={5.4} width={1.0} height={0.8} fill={STEAM} />)}
      </g>
      <g transform={planeYZ(x1, U, o)}>{[-10, -7, -4].map((y) => <rect key={y} x={y} y={5.4} width={2} height={0.8} fill={STEAM} />)}</g>
    </g>
  );
};
/** The box truck with its front at L: wheels (far, then near, their hubs turning), the chassis, the cargo box with its roof cut off (floor, far walls, the
    load of cartons with the viewer's parcel on top, near walls cut low), the cab with its glass, the bumper and lights. Its own parts go through isoOrder. */
const Truk: React.FC<{ L: number; moving: boolean }> = ({ L, moving }) => {
  const { o, Box, DrumY } = K.jalan;
  const spin = (L - 8) / 0.5;
  const wheel = (xc: number, y0: number, near: boolean): Thing => ({ id: `ban${xc}${y0}`, a: [xc - 0.5, y0, 0], b: [xc + 0.5, y0 + 0.3, 1.0], node: <g>
    <DrumY x={xc} y0={y0} y1={y0 + 0.3} z={0.5} r={0.5} tones={ISO.dark} />
    {near && <g transform={planeXZ(y0 + 0.3, U, o)}><circle cx={xc} cy={0.5} r={0.24} fill={ISO.metal[1]} />{[0, 1, 2, 3, 4].map((i) => { const a = spin + (i * Math.PI * 2) / 5; return <circle key={i} cx={xc + 0.14 * Math.cos(a)} cy={0.5 + 0.14 * Math.sin(a)} r={0.03} fill={G1} />; })}</g>}
  </g> });
  const load: Thing[] = [];
  for (let i = 0; i < 8; i++) for (let j = 0; j < 3; j++) {
    const x = L - 7.5 + i * 0.64, y = 5.2 + j * 0.7, n = (i + j * 2) % 3 === 0 ? 1 : 2;
    for (let s = 0; s < n; s++) { const a: P3 = [x, y, 1.1 + s * 0.6], b: P3 = [x + 0.6, y + 0.66, 1.1 + (s + 1) * 0.6]; load.push({ id: `kardus${i}${j}${s}`, a, b, node: <Box a={a} b={b} tones={GREY} /> }); }
  }
  const mine: P3 = [L - 4.8, 6.75, 2.3];                                  // on top of the 2-high stack (i 4, j 2) beside the near wall, which is cut low
  const parts: Thing[] = [
    wheel(L - 1.3, 5.05, false), wheel(L - 5.2, 5.05, false), wheel(L - 6.5, 5.05, false),
    wheel(L - 1.3, 7.15, true), wheel(L - 5.2, 7.15, true), wheel(L - 6.5, 7.15, true),
    { id: "sasis", a: [L - 7.7, 5.4, 0.55], b: [L - 0.2, 7.1, 1.0], node: <Box a={[L - 7.7, 5.4, 0.55]} b={[L - 0.2, 7.1, 1.0]} tones={ISO.dark} /> },
    { id: "lantai", a: [L - 7.7, 5.0, 1.0], b: [L - 2.1, 7.5, 1.1], node: <Box a={[L - 7.7, 5.0, 1.0]} b={[L - 2.1, 7.5, 1.1]} tones={ISO.metal} /> },
    { id: "dinding-y", a: [L - 7.7, 5.0, 1.1], b: [L - 2.1, 5.1, 3.6], node: <Box a={[L - 7.7, 5.0, 1.1]} b={[L - 2.1, 5.1, 3.6]} tones={ISO.plastic} /> },
    { id: "dinding-x", a: [L - 7.7, 5.1, 1.1], b: [L - 7.6, 7.5, 3.6], node: <Box a={[L - 7.7, 5.1, 1.1]} b={[L - 7.6, 7.5, 3.6]} tones={ISO.plastic} /> },
    ...load,
    { id: "paketku", a: mine, b: add3(mine, PB), node: <Parcel pl="jalan" p={mine} tones={MINE} mine /> },
    { id: "dinding-depan", a: [L - 2.2, 5.1, 1.1], b: [L - 2.1, 7.4, 2.0], node: <Box a={[L - 2.2, 5.1, 1.1]} b={[L - 2.1, 7.4, 2.0]} tones={ISO.plastic} /> },
    { id: "dinding-dekat", a: [L - 7.6, 7.4, 1.1], b: [L - 2.1, 7.5, 2.0], node: <Box a={[L - 7.6, 7.4, 1.1]} b={[L - 2.1, 7.5, 2.0]} tones={ISO.plastic} /> },
    { id: "kabin", a: [L - 2.0, 5.0, 1.0], b: [L, 7.5, 3.0], node: <g>
      <Box a={[L - 2.0, 5.0, 1.0]} b={[L, 7.5, 3.0]} tones={ISO.plastic} />
      <g transform={planeYZ(L, U, o)}><rect x={5.2} y={2.0} width={2.1} height={0.8} rx={0.06} fill={STEAM} /><rect x={5.3} y={1.15} width={0.3} height={0.18} fill={WHITE} /><rect x={6.9} y={1.15} width={0.3} height={0.18} fill={WHITE} /><rect x={5.8} y={1.2} width={0.9} height={0.08} fill={G2} /></g>
      <g transform={planeXZ(7.5, U, o)}><rect x={L - 1.2} y={2.0} width={0.9} height={0.75} rx={0.05} fill={STEAM} /><line x1={L - 1.4} y1={1.1} x2={L - 1.4} y2={2.8} stroke={G3} strokeWidth={0.03} /><rect x={L - 1.1} y={1.6} width={0.25} height={0.06} fill={G2} /></g>
    </g> },
    { id: "bemper", a: [L - 0.05, 5.0, 0.6], b: [L + 0.1, 7.5, 1.0], node: <Box a={[L - 0.05, 5.0, 0.6]} b={[L + 0.1, 7.5, 1.0]} tones={ISO.dark} /> },
  ];
  return (
    <g>
      {moving && [0, 1, 2].map((i) => { const { P } = K.jalan; return <polyline key={i} points={ptsAttr([P(L - 8.2 - i * 0.5, 5.6 + i * 0.7, 0.3 + i * 0.2), P(L - 9.6 - i * 0.6, 5.6 + i * 0.7, 0.3 + i * 0.2)])} stroke={G3} strokeWidth={8} strokeLinecap="round" opacity={0.6} />; })}
      <Ordered things={parts} />
    </g>
  );
};
const Jalan: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const { P, Box, flat, DrumZ } = K.jalan, L = Pl.truckL(t);
  const poles = [-6, 2, 10, 18, 26, 34, 42];
  const things: Thing[] = [
    { id: "gudang-a", a: [-4.3, -12.3, 0], b: [10.3, 0.3, 7.3], node: <Gudang x0={-4} x1={10} /> },
    { id: "gudang-b", a: [23.7, -12.3, 0], b: [38.3, 0.3, 7.3], node: <Gudang x0={24} x1={38} /> },
    { id: "dok-a", a: [-4, 0.3, 0], b: [10, 1.3, 1.0], node: <Box a={[-4, 0.3, 0]} b={[10, 1.3, 1.0]} tones={ISO.stone} /> },
    { id: "dok-b", a: [24, 0.3, 0], b: [38, 1.3, 1.0], node: <Box a={[24, 0.3, 0]} b={[38, 1.3, 1.0]} tones={ISO.stone} /> },
    { id: "kontainer1", a: [13, -9, 0], b: [19, -6.6, 2.6], node: <Box a={[13, -9, 0]} b={[19, -6.6, 2.6]} tones={ISO.stone} /> },
    { id: "kontainer2", a: [13.4, -9, 2.6], b: [19.4, -6.6, 5.2], node: <Box a={[13.4, -9, 2.6]} b={[19.4, -6.6, 5.2]} tones={ISO.labPlastic} /> },
    { id: "kontainer3", a: [14, -5.6, 0], b: [20, -3.2, 2.6], node: <Box a={[14, -5.6, 0]} b={[20, -3.2, 2.6]} tones={ISO.brass} /> },
    ...poles.map((x) => ({ id: `tiang${x}`, a: [x - 0.12, 11.2, 0] as P3, b: [x + 0.12, 11.44, 8] as P3, node: <g><DrumZ x={x} y={11.32} z0={0} z1={8} r={0.12} tones={ISO.stone} /><Box a={[x - 0.1, 10.9, 7.4]} b={[x + 0.1, 11.8, 7.5]} tones={ISO.dark} /></g> })),
    { id: "truk", a: [L - 7.7, 5.0, 0], b: [L + 0.1, 7.5, 3.6], node: <Truk L={L} moving={Math.abs(Pl.truckL(t + 0.05) - L) > 0.01} /> },
  ];
  const dashes = [];
  for (let x = -12; x < 48; x += 3) dashes.push(<polygon key={x} points={flat(x, 4.45, x + 1.6, 4.6, 0)} fill={WHITE} />);
  return (
    <g>
      <Box a={[-16, -16, -0.3]} b={[52, 16, 0]} tones={ISO.floor} />
      <polygon points={flat(-16, 12.5, 52, 16, 0)} fill={ISO.grass[0]} />
      <polygon points={flat(-16, 2.0, 52, 10.0, 0)} fill={G2} />
      <polygon points={flat(-16, 1.75, 52, 2.0, 0)} fill={G3} /><polygon points={flat(-16, 10.0, 52, 10.25, 0)} fill={G3} />
      {dashes}
      {poles.slice(0, -1).map((x, i) => <polyline key={x} points={ptsAttr([P(x, 11.32, 7.6), P((x + poles[i + 1]) / 2, 11.32, 7.0), P(poles[i + 1], 11.32, 7.6)])} stroke={G1} strokeWidth={4} fill="none" />)}
      <Ordered things={things} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- the city
/** The courier's motorbike at bx (its wheels at bx - 0.75 and bx + 0.65), the courier seated, and the crate on the rear rack with what it still carries.
    Every part is a box of its own in isoOrder (no two share volume, B127). */
const Motor: React.FC<{ bx: number; t: number; Pl: Plan }> = ({ bx, t, Pl }) => {
  const { o, Box, DrumY } = K.kota;
  const b = (id: string, a: P3, c: P3, tones: Tones, extra?: React.ReactNode): Thing => ({ id, a: [bx + a[0], a[1], a[2]], b: [bx + c[0], c[1], c[2]], node: <g><Box a={[bx + a[0], a[1], a[2]]} b={[bx + c[0], c[1], c[2]]} tones={tones} />{extra}</g> });
  const roda = (id: string, xc: number): Thing => ({ id, a: [bx + xc - 0.3, 3.02, 0], b: [bx + xc + 0.3, 3.18, 0.6], node: <g>
    <DrumY x={bx + xc} y0={3.02} y1={3.18} z={0.3} r={0.3} tones={ISO.dark} />
    <g transform={planeXZ(3.18, U, o)}><circle cx={bx + xc} cy={0.3} r={0.12} fill={ISO.metal[1]} /><line x1={bx + xc} y1={0.3} x2={bx + xc + (xc > 0 ? -0.12 : 0.1)} y2={0.6} stroke={ISO.metal[2]} strokeWidth={0.04} /></g>
  </g> });
  const crate = (id: string, a: P3, c: P3) => b(id, a, c, ISO.dark);
  const inCrate: Thing[] = Pl.crateGrey.filter((g) => t < Pl.drops[g.stop].t0).map((g) => parcelThing("kota", `kardus${g.stop}`, Pl.cellAt(bx, g.c), GREY));
  if (t >= Pl.m.kurirW + 0.5 && t < Pl.myDrop.t0) inCrate.push(parcelThing("kota", "paketku-motor", Pl.cellAt(bx, [1, 1, 0]), MINE, {}, { mine: true }));
  const parts: Thing[] = [
    roda("roda-belakang", -0.75), roda("roda-depan", 0.65),
    b("mesin", [-0.45, 2.95, 0.3], [0.25, 3.25, 0.6], ISO.dark),
    b("rak", [-1.0, 3.0, 0.6], [-0.33, 3.2, 0.85], ISO.metal),
    b("panel", [-0.33, 2.95, 0.6], [0.1, 3.25, 0.75], ISO.plastic),
    b("jok", [-0.33, 2.93, 0.75], [0.1, 3.27, 0.86], ISO.dark),
    b("tameng", [0.25, 2.92, 0.6], [0.45, 3.28, 1.05], ISO.plastic),
    b("lampu", [0.45, 3.0, 0.95], [0.52, 3.2, 1.08], ISO.cloudWhite),
    b("setang", [0.4, 2.75, 1.1], [0.48, 3.45, 1.16], ISO.metal),
    crate("peti-lantai", [CRATE.x0, CRATE.y0, CRATE.z0], [CRATE.x1, CRATE.y1, CRATE.floor]),
    crate("peti-y", [CRATE.x0, CRATE.y0, CRATE.floor], [CRATE.x1, CRATE.y0 + 0.03, CRATE.z1]),
    crate("peti-x", [CRATE.x0, CRATE.y0 + 0.03, CRATE.floor], [CRATE.x0 + 0.03, CRATE.y1, CRATE.z1]),
    ...inCrate,
    crate("peti-dekat", [CRATE.x0 + 0.03, CRATE.y1 - 0.03, CRATE.floor], [CRATE.x1, CRATE.y1, CRATE.z1]),
    crate("peti-depan", [CRATE.x1 - 0.03, CRATE.y0 + 0.03, CRATE.floor], [CRATE.x1, CRATE.y1 - 0.03, CRATE.z1]),
    // the courier: grey jacket with a white reflective band, dark trousers, a sand helmet with a dark visor, brown skin
    b("badan", [-0.3, 2.95, 0.86], [-0.02, 3.25, 1.5], ISO.stone, <g transform={planeXZ(3.25, U, o)}><rect x={bx - 0.3} y={1.18} width={0.28} height={0.05} fill={WHITE} /></g>),
    b("paha-jauh", [-0.02, 2.92, 0.86], [0.25, 3.07, 1.0], ISO.dark), b("paha-dekat", [-0.02, 3.13, 0.86], [0.25, 3.28, 1.0], ISO.dark),
    b("betis-jauh", [0.13, 2.8, 0.45], [0.25, 2.92, 0.86], ISO.dark), b("betis-dekat", [0.13, 3.28, 0.45], [0.25, 3.4, 0.86], ISO.dark),
    b("kaki-jauh", [0.13, 2.8, 0.38], [0.33, 2.92, 0.45], ISO.dark), b("kaki-dekat", [0.13, 3.28, 0.38], [0.33, 3.4, 0.45], ISO.dark),
    b("lengan-jauh", [-0.1, 2.83, 1.2], [0.4, 2.95, 1.36], ISO.stone), b("lengan-dekat", [-0.1, 3.25, 1.2], [0.4, 3.37, 1.36], ISO.stone),
    b("kepala", [-0.28, 2.98, 1.5], [-0.04, 3.22, 1.62], [SKIN_A, SKIN_A, SKIN_B] as Tones),
    b("helm", [-0.3, 2.96, 1.62], [-0.02, 3.24, 1.85], ISO.sand, <g transform={planeYZ(bx - 0.02, U, o)}><rect x={2.98} y={1.64} width={0.24} height={0.07} fill={G1} /></g>),
  ];
  return <Ordered things={parts} />;
};
/** A house of the street at Hx: the walls, a gable roof, the front with its entrance and two windows; the step before it is its own thing. */
const Rumah: React.FC<{ hx: number; wall: Tones; roof: Tones }> = ({ hx, wall, roof }) => {
  const { o, Box } = K.kota;
  return (
    <g>
      <Box a={[hx - 2.6, -6.8, 0]} b={[hx + 2.6, FRONT_Y, 2.9]} tones={wall} />
      <Polys polys={extrudeXZ([[hx - 2.9, 2.85], [hx + 2.9, 2.85], [hx, 4.8]], -7.1, FRONT_Y, U, o)} tones={roof} />
      <g transform={planeXZ(FRONT_Y, U, o)}>
        <rect x={hx - 0.45} y={0.15} width={0.9} height={2.1} fill={ISO.brass[1]} /><circle cx={hx + 0.3} cy={1.1} r={0.04} fill={G1} />
        {[hx - 2.1, hx + 1.0].map((x) => <g key={x}><rect x={x} y={1.0} width={1.1} height={1.2} fill={STEAM} stroke={wall[2]} strokeWidth={0.06} /><line x1={x + 0.55} y1={1.0} x2={x + 0.55} y2={2.2} stroke={wall[2]} strokeWidth={0.05} /></g>)}
        <rect x={hx - 2.6} y={0} width={5.2} height={0.3} fill={wall[2]} opacity={0.5} />
      </g>
    </g>
  );
};
const HOUSE_LOOK: [Tones, Tones][] = [[ISO.plastic, ISO.stone], [ISO.wall, ISO.dark], [ISO.labPlastic, ISO.brass], [ISO.cloudWhite, ISO.dark], [ISO.plastic, ISO.brass]];
const Kota: React.FC<{ t: number; Pl: Plan; sw: number; zoom: number }> = ({ t, Pl, sw, zoom }) => {
  const { o, P, Box, flat } = K.kota, m = Pl.m;
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const bx = Pl.bikeX(t);
  const beltK = ramp(t, m.kurir + 0.3, m.dibagi);                       // the belt moves exactly like the viewer's parcel on it (plan.ts cityParcel)
  const things: Thing[] = [
    // the hub: the conveyor on its legs, three zone piles (a pallet and four cartons), the grey parcels on the belt
    { id: "konveyor", a: [1.0, -5.4, 0.05], b: [10, -4.8, 0.8], node: room(<g>
      {[1.3, 4.3, 7.3, 9.6].flatMap((x) => [<Box key={`${x}a`} a={[x, -5.36, 0.05]} b={[x + 0.08, -5.28, 0.7]} tones={ISO.dark} />, <Box key={`${x}b`} a={[x, -4.92, 0.05]} b={[x + 0.08, -4.84, 0.7]} tones={ISO.dark} />])}
      <Box a={[1.0, -5.4, 0.7]} b={[10, -4.8, 0.8]} tones={ISO.metal} />
      <polygon points={flat(1.05, -5.33, 9.95, -4.87, 0.8)} fill={G2} />
      {Array.from({ length: 30 }, (_, i) => { const x = 1.1 + ((i * 0.3 + beltK * 5.05) % 8.8); return <polyline key={i} points={ptsAttr([P(x, -5.33, 0.8), P(x, -4.87, 0.8)])} stroke={G1} strokeWidth={2} />; })}
    </g>) },
    ...[[2.0, "A"], [6.0, "B"], [9.6, "C"]].flatMap(([x0, z]) => {
      const x = x0 as number, out: Thing[] = [{ id: `palet${z}`, a: [x, -2.6, 0.05], b: [x + 1.4, -1.2, 0.19], node: room(<Box a={[x, -2.6, 0.05]} b={[x + 1.4, -1.2, 0.19]} tones={ISO.brass} />) }];
      [[0.06, -2.55], [0.72, -2.55], [0.06, -1.88], [0.72, -1.88]].forEach(([dx, y], i) => out.push({ id: `tumpuk${z}${i}`, a: [x + dx, y, 0.19], b: [x + dx + 0.62, y + 0.62, 0.5], node: room(<Box a={[x + dx, y, 0.19]} b={[x + dx + 0.62, y + 0.62, 0.5]} tones={GREY} />) }));
      return out;
    }),
    ...[1.2, 2.4].map((d, i) => { const p: P3 = [1.5 + 5.05 * beltK + d, -5.23, 0.8]; return parcelThing("kota", `sabuk${i}`, p, GREY, { with: ["konveyor"] }); }).map((x) => ({ ...x, node: room(x.node) })),
    // the street: the houses, their steps, the fence of the empty plot, the kilometre post before the last house
    ...HOUSES.flatMap((hx, k) => [
      { id: `rumah${k}`, a: [hx - 2.9, -7.1, 0] as P3, b: [hx + 2.9, FRONT_Y, 4.8] as P3, node: room(<Rumah hx={hx} wall={HOUSE_LOOK[k][0]} roof={HOUSE_LOOK[k][1]} />) },
      { id: `undak${k}`, a: [hx - 0.6, FRONT_Y, 0] as P3, b: [hx + 0.6, -0.3, 0.15] as P3, node: room(<Box a={[hx - 0.6, FRONT_Y, 0]} b={[hx + 0.6, -0.3, 0.15]} tones={ISO.stone} />) },
    ]),
    { id: "pagar", a: [40.5, -1.2, 0], b: [51.5, -1.0, 0.9], node: room(<g>
      {Array.from({ length: 12 }, (_, i) => <Box key={i} a={[40.5 + i * 0.98, -1.2, 0]} b={[40.62 + i * 0.98, -1.08, 0.9]} tones={ISO.wall} />)}
      <Box a={[40.5, -1.08, 0.55]} b={[51.5, -1.0, 0.65]} tones={ISO.wall} />
    </g>) },
    { id: "patok", a: [52.6, 0.3, 0], b: [52.9, 0.6, 0.75], node: room(<g>
      <Box a={[52.6, 0.3, 0]} b={[52.9, 0.6, 0.6]} tones={ISO.cloudWhite} />
      <Box a={[52.6, 0.3, 0.6]} b={[52.9, 0.6, 0.75]} tones={[RED, RED, RED]} />
    </g>) },
    { id: "motor", a: [bx - 1.2, 2.7, 0], b: [bx + 0.95, 3.5, 1.95], node: room(<Motor bx={bx} t={t} Pl={Pl} />) },
  ];
  // the grey parcels tossed onto the doorsteps, and the viewer's own (on the belt, to pile B, to the crate, to its doorstep)
  Pl.crateGrey.forEach((g) => {
    const d = Pl.drops[g.stop];
    if (t < d.t0) return;
    const p = t < d.t1 ? (() => { const a = Pl.cellAt(Pl.stopX[g.stop], g.c), s = stepParcel(g.stop), k = clamp01((t - d.t0) / (d.t1 - d.t0)); return [a[0] + (s[0] - a[0]) * k, a[1] + (s[1] - a[1]) * k, a[2] + (s[2] - a[2]) * k + 2.4 * k * (1 - k)] as P3; })() : stepParcel(g.stop);
    const th = parcelThing("kota", `antar${g.stop}`, p, GREY, { with: ["motor", `undak${g.stop}`] });
    things.push({ ...th, node: room(th.node) });
  });
  const mine = Pl.cityParcel(t);
  if (mine) things.push(parcelThing("kota", "paketku", mine, MINE, { with: ["motor", "undak4", "konveyor", "tumpukB0", "tumpukB1", "tumpukB2", "tumpukB3"] }, { mine: true }));
  // the route on "rutenya": a dashed line along the lane from the hub to the last house, the stops numbered in street order
  const routeK = clamp01((t - m.rute) / 1.2) * (1 - clamp01((t - m.akhir - 0.4) / 0.5));
  const routeEnd = 7.5 + (HOUSES[4] + 0.7 - 7.5) * clamp01((t - m.rute) / 1.2);
  return (
    <g>
      {room(<g>
        <Box a={[-3, -10, -0.3]} b={[62, 12, 0]} tones={ISO.floor} />
        <polygon points={flat(-3, 1.0, 62, 6.0, 0)} fill={G2} />
        {Array.from({ length: 20 }, (_, i) => <polygon key={i} points={flat(-2 + i * 3.3, 3.48, -0.6 + i * 3.3, 3.58, 0)} fill={WHITE} opacity={0.8} />)}
        <polygon points={flat(-3, 0.0, 62, 1.0, 0.0)} fill={G3} />
        <polygon points={flat(12.2, -1.0, 62, 0, 0)} fill={ISO.grass[0]} />
        <polygon points={flat(-3, 6.0, 62, 12, 0)} fill={ISO.grass[1]} />
        {/* the hub: its floor, two full back walls, the near walls cut low (the roof is off), the zone marks on the floor */}
        <Box a={[0, -8, 0]} b={[12, 0, 0.05]} tones={ISO.floor} />
        <Box a={[-0.2, -8.2, 0]} b={[12, -8, 3.5]} tones={ISO.wall} />
        <Box a={[-0.2, -8, 0]} b={[0, 0, 3.5]} tones={ISO.wall} />
        {[2.0, 6.0, 9.6].map((x) => <polygon key={x} points={flat(x - 0.15, -2.75, x + 1.55, -1.05, 0.05)} fill="none" stroke={WHITE} strokeWidth={5} strokeDasharray="14 10" />)}
        <g transform={planeXZ(-8, U, o)}>{[1, 4, 7, 10].map((x) => <rect key={x} x={x} y={1.5} width={1.4} height={1.2} fill={STEAM} />)}</g>
      </g>)}
      <Ordered things={[
        ...things,
        { id: "kerb-y", a: [0, -0.2, 0.05], b: [11.8, 0, 0.4], node: room(<Box a={[0, -0.2, 0.05]} b={[11.8, 0, 0.4]} tones={ISO.wall} />) },
        { id: "kerb-x", a: [11.8, -8, 0.05], b: [12.0, 0, 0.4], node: room(<Box a={[11.8, -8, 0.05]} b={[12.0, 0, 0.4]} tones={ISO.wall} />) },
      ]} />
      {routeK > 0 && <g opacity={routeK}>
        <polyline points={ptsAttr([P(7.5, 3.1, 0.02), P(routeEnd, 3.1, 0.02)])} stroke={YELLOW} strokeWidth={9 / zoom} strokeDasharray={`${18 / zoom} ${14 / zoom}`} strokeLinecap="round" fill="none" />
        {HOUSES.map((hx, k) => { const q = P(hx, -3.5, 6.2), on = clamp01((t - m.rute - 0.25 * k) / 0.2); return on > 0 && <g key={hx} transform={`translate(${q[0]} ${q[1]}) scale(${(on * 0.42) / zoom})`}>
          <circle r={110} fill={k === 4 ? YELLOW : BLACK} /><text y={40} fontSize={120} textAnchor="middle" fill={k === 4 ? BLACK : WHITE} style={bold}>{k + 1}</text>
        </g>; })}
      </g>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow; on the hook and fading back in over the last 0.5 s (the loop). */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["", "Termahal"], ["di jarak", ""], ["", "terpendek"]], fs = 130;
  return (
    <g opacity={op}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76, y = 190 + i * (fs + 44);
        return <g key={i}><rect x={SAFE.left} y={y} width={w} height={fs + 30} rx={22} fill={BLACK} /><text x={SAFE.left + 38} y={y + fs * 0.95} fontSize={fs} fill={WHITE} style={bold}>{a}<tspan fill={YELLOW}>{k2}</tspan></text></g>;
      })}
    </g>
  );
};
/** The corrugated board behind the hook (B95: the hero's material, in its warm family): flutes, a tape strip and a torn edge, never plain. */
const BoardBackdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={ISO.brass[2]} />
    {Array.from({ length: 31 }, (_, i) => <rect key={i} x={i * 36 - 4} y={0} width={16} height={H} fill={ISO.brass[1]} opacity={0.45} />)}
    <rect x={0} y={1560} width={W} height={70} fill={ISO.brass[0]} opacity={0.35} />
    <path d={`M 0 1700 ${Array.from({ length: 28 }, (_, i) => `L ${i * 40 + 20} ${1700 + ((i * 37) % 23) - 11}`).join(" ")} L ${W} 1700 L ${W} ${H} L 0 ${H} Z`} fill={ISO.brass[0]} opacity={0.5} />
  </g>
);
/** The status card: what the viewer's app says (a small yellow parcel icon, a dot, two to four words). */
const StatusCard: React.FC<{ text: string; op: number; since: number }> = ({ text, op, since }) => {
  if (op <= 0.01) return null;
  const fs = 46, w = textWidthEstimate(text, fs) + 170, x0 = 540 - w / 2, y0 = 1372, k = clamp01(since / 0.25);
  return (
    <g opacity={op}>
      <rect x={x0} y={y0} width={w} height={96} rx={48} fill={WHITE} stroke={G3} strokeWidth={3} />
      <g transform={`translate(${x0 + 62} ${y0 + 48})`}>
        <polygon points="0,-26 24,-13 0,0 -24,-13" fill={ISO.sun[0]} /><polygon points="-24,-13 0,0 0,26 -24,13" fill={ISO.sun[1]} /><polygon points="24,-13 0,0 0,26 24,13" fill={ISO.sun[2]} />
      </g>
      <text x={x0 + 112} y={y0 + 64} fontSize={fs} fill={BLACK} opacity={k} style={bold}>{text}</text>
    </g>
  );
};
const rp = (v: number) => `Rp${v >= 1000 ? `${Math.floor(v / 1000)}.${String(v % 1000).padStart(3, "0")}` : v}`;
/** The turn: the price card, rupiah per parcel. Row 1 the truck (800 km, grey bar), row 2 the courier (a few km, yellow bar); bar lengths are to scale (Rp2.500 = full). */
const CostBar: React.FC<{ op: number; truck: number; kurir: number }> = ({ op, truck, kurir }) => {
  if (op <= 0.01) return null;
  // under the truck while it drives; high in the frame once the courier rides, so the motorbike below stays seen
  const y1 = kurir >= 0 ? 500 : 1240, x0 = 110, x1 = 970, h = 84, rows: [string, number, string, number][] = [["TRUK · 800 KM", truck, G3, y1]];
  if (kurir >= 0) rows.push(["KURIR · BEBERAPA KM", kurir, YELLOW, y1 + 180]);
  const top = y1 - 80, bottom = y1 + (kurir >= 0 ? 180 : 0) + h + 34;
  return (
    <g opacity={op} transform={`translate(0 ${(1 - op) * 30})`}>
      <rect x={x0 - 40} y={top} width={x1 - x0 + 80} height={bottom - top} rx={36} fill={WHITE} stroke={G3} strokeWidth={3} />
      <text x={x1} y={y1 - 22} fontSize={30} textAnchor="end" fill={G2} letterSpacing={2} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>PERKIRAAN</text>
      {rows.map(([label, v, fill, y0]) => (
        <g key={label}>
          <text x={x0} y={y0 - 22} fontSize={34} fill={BLACK} letterSpacing={3} style={{ fontFamily: `"${FONT_MONO}", monospace` }}>{label}</text>
          <rect x={x0} y={y0} width={x1 - x0} height={h} rx={20} fill={G4} />
          {v > 0 && <rect x={x0} y={y0} width={((x1 - x0) * v) / 2500} height={h} rx={20} fill={fill} />}
          <text x={x0 + 26} y={y0 + 60} fontSize={50} fill={BLACK} style={bold}>{v > 0 ? `${rp(v)} / paket` : ""}</text>
        </g>
      ))}
    </g>
  );
};

/** One place of the strip, clipped to its own span so its walls never spill into the next place. */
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
  const tt = (t * 60) / Pl.total;                                           // ambient motion keeps whole cycles from the first frame to the last (B29)
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const top = Pl.tops.find((x) => x.id !== "hook" && t >= x.a && t < x.b);
  const bt = t - Pl.beat(beat.id).a;
  const near = (pl: PlaceId) => Math.abs(cam.x - (PLACE[pl] + 540)) < SPAN / 2 + 700 / Math.min(1, cam.zoom);
  const speed = Math.abs(Pl.cam(t + 1 / FPS).x - cam.x) * cam.zoom;      // px per frame on screen: the whip's streaks
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + Pl.loopWeight(t) * (t > m.outro ? clamp01((t - (Pl.total - 0.5)) / 0.5) : 0);
  const st = Pl.statusAt(t);
  const tagAt = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const tags: { text: string; at: P2; from: number; to: number }[] = [
    { text: "Ribuan paket", at: tagAt("jalan", [Pl.truckL(t) - 4.6, 6.2, 2.4]), from: m.banyak, to: m.ongkos - 0.1 },
    { text: "Sewa ± Rp8 juta", at: tagAt("jalan", [Pl.truckL(t) - 4.6, 6.2, 2.4]), from: m.ongkos, to: m.kurir - 0.2 },
    { text: "Resi", at: tagAt("toko", [HERO_TOKO[0] + 0.16, HERO_TOKO[1] + 0.2, HERO_TOKO[2] + PARCEL.h]), from: m.resi, to: m.status - 0.1 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        <rect width={W} height={H} fill={WALL} />
        {sw < 1 && <g opacity={1 - sw}><BoardBackdrop /></g>}
        <g transform={layerTransform(cam, 1)}>
          {near("toko") && <Place at={PLACE.toko} id="toko"><Toko t={t} Pl={Pl} sw={sw} /></Place>}
          {near("sortir") && <Place at={PLACE.sortir} id="sortir"><Sortir t={t} Pl={Pl} /></Place>}
          {near("jalan") && <Place at={PLACE.jalan} id="jalan"><Jalan t={t} Pl={Pl} /></Place>}
          {near("kota") && <Place at={PLACE.kota} id="kota"><Kota t={t} Pl={Pl} sw={sw} zoom={cam.zoom} /></Place>}
        </g>
        {speed > 30 && <g opacity={clamp01((speed - 30) / 60) * 0.6}>{Array.from({ length: 9 }, (_, i) => <rect key={i} x={0} y={200 + i * 190 + (i % 3) * 40} width={W} height={6 + (i % 2) * 6} fill={WHITE} />)}</g>}
        {cam.zoom < 1.5 && <g opacity={sw * 0.5}><Motes t={tt} color={WHITE} opacity={0.5} n={12} /></g>}
        {tags.filter((g) => t >= g.from && t < g.to).map((g) => <NumberLabel key={g.text} text={g.text} x={Math.min(760, Math.max(320, g.at[0]))} y={Math.max(560, g.at[1] - 160)} ax={g.at[0]} ay={g.at[1]} fs={44} t={t} start={g.from} end={g.to} />)}
        {t >= m.empat && t < m.ribu - 0.1 && <Pill text="40 robot" x={540} y={1250} fs={64} t={t} start={m.empat} />}
        {st && <StatusCard key={st.text} text={st.text} op={clamp01(Pl.statusOn(t))} since={t - st.from} />}
        <CostBar op={Pl.barOn(t)} truck={Pl.truckRp(t)} kurir={Pl.kurirRp(t)} />
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
