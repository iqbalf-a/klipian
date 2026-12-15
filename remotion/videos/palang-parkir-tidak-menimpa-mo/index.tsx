/* Palang parkir ini nggak turun selama mobilmu di bawahnya: look iso (the textured look, DESIGN-iso 10), voice first (B88). B106: three places on one
   strip, the camera whips between them: the entry gate of a parking building (the entry lane with the arm, its housing and ticket machine, the two loops
   sawn in the asphalt, the exit lane, the sidewalks, the lot and the building's front), the asphalt cut open on the camera's side over one slot of the
   safety loop (the sealed slot, the wire turns at its bottom, the layers under it), and the same gate close on its housing, opened on the detector.
   Yellow is current (DESIGN.md 1): the loops light when a car's metal is over them, the wire pulses in the cut, the rhythm on the detector's screen.
   The hook backdrop is the lane's own asphalt with its sawn loops (B95). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO_VIVID as ISO, NAVY, NumberLabel, Pill, RED, SAFE, SKIN_TONES, TopText, WALL, WHITE, YELLOW,
  darken as darker, lighten as lighter, makeShade, vivid as paint,
  block, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, toneOf, useFonts, visible, type P2, type P3, type Poly, type StoryT, type Tones,
} from "../../src/design/index.ts";
import {
  ARM, ASPH, BUILD_Y, CAR, CAR_GONE, EXIT, HOUSING, LANE, LOOPS, MEDIAN, NEAR_Y, ORIGIN, PIVOT, PLACE, SLOT, SPAN, UNIT, WALK_FAR, XA,
  makePlan, stripAt, type PlaceId,
} from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const bold = { fontFamily: FONT_BOLD, fontWeight: 800 } as const;
const TAU = Math.PI * 2;

// ------------------------------------------------------------------------------------------------------------------------------- the look
// the textured look ian chose on 2026-12-15 (DESIGN-iso 10): vivid tokens, a gradient on every face, a darker line of the face's own colour, a light
// bevel on top faces, soft contact shadows, dark gridded glass
const REDT: Tones = [paint(RED), darker(paint(RED), 0.82), darker(paint(RED), 0.64)];
const WHITET: Tones = [WHITE, ISO.plastic[1], ISO.plastic[2]];
const NAVYT: Tones = [lighter(NAVY, 0.25), NAVY, darker(NAVY, 0.7)];
const SKIN = SKIN_TONES;
/** the people of this video: their own clothes (B70): a polo, a work jacket, a long shirt, a vest over a tee */
const TOPS: string[] = [ISO.organ[1], ISO.leaf[2], ISO.brass[1], ISO.water[2], ISO.sand[1], ISO.grass[1], ISO.stone[1], ISO.soil[1]];
const LEGS: string[] = [NAVY, ISO.stone[2], ISO.dark[1], ISO.soil[2]];
/** the other cars: none blue or green, so the story's two cars stay the only ones of their colour (profile rule 10) */
const CARS: Tones[] = [ISO.plastic, ISO.brass, ISO.dark, ISO.organ, ISO.sand, ISO.metal, ISO.wall];
const ASPHT: Tones = [darker(G3, 0.86), darker(G3, 0.74), darker(G3, 0.6)];
const LineCtx = React.createContext(1);
const lineOf = (fill: string) => darker(fill);
const lineW = (z: number) => 2.4 / z;
let SH: ReturnType<typeof makeShade> | null = null;
const sh = () => SH ??= makeShade([...Object.values(ISO).flat(), ...REDT, ...WHITET, ...NAVYT, ...TOPS, ...LEGS, ...SKIN.flat()]);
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
/** The visible faces of a convex solid given by its faces' corner lists (any order of the faces): outward normals from the solid's centre. */
function solid(faces: readonly (readonly P3[])[], u: number, o: P2): Poly[] {
  const all = faces.flat(), c: P3 = [0, 1, 2].map((i) => all.reduce((s, p) => s + p[i], 0) / all.length) as unknown as P3;
  const out: Poly[] = [];
  for (const f of faces) {
    let n = cross(sub(f[1], f[0]), sub(f[2], f[0]));
    const fc: P3 = [0, 1, 2].map((i) => f.reduce((s, p) => s + p[i], 0) / f.length) as unknown as P3;
    if (dot(n, sub(fc, c)) < 0) n = [-n[0], -n[1], -n[2]];
    if (visible(n)) out.push({ tone: toneOf(n), pts: f.map((p) => isoAt(p, u, o)) });
  }
  return out;
}
/** a box of 8 corners c[i] with i = x bit + 2 y bit + 4 z bit (a slab turned in its own plane) */
const hexa = (c: readonly P3[]) => [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].map((f) => f.map((i) => c[i]));
/** a prism: a convex profile (along, up) pushed across from v0 to v1; `at` maps (along, across, up) into the world */
const prism = (prof: readonly (readonly [number, number])[], v0: number, v1: number, at: (a: number, v: number, z: number) => P3) =>
  [...prof.map((p, i) => { const q = prof[(i + 1) % prof.length]; return [at(p[0], v0, p[1]), at(q[0], v0, q[1]), at(q[0], v1, q[1]), at(p[0], v1, p[1])]; }), prof.map((p) => at(p[0], v0, p[1])), prof.map((p) => at(p[0], v1, p[1]))];

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl], u = UNIT[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], u, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <Polys polys={block(a, b, u, o)} tones={tones} opacity={op} />;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  /** a circle of radius r round c in the plane given by two unit axes */
  const ring = (c: P3, r: number, ax: P3, ay: P3, n = 28) => Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU; return P(c[0] + r * (Math.cos(a) * ax[0] + Math.sin(a) * ay[0]), c[1] + r * (Math.cos(a) * ax[1] + Math.sin(a) * ay[1]), c[2] + r * (Math.cos(a) * ax[2] + Math.sin(a) * ay[2])); });
  return { o, u, P, Box, flat, ring };
};
const K = { gerbang: kit("gerbang"), potong: kit("potong"), kotak: kit("kotak") };
type Kit = (typeof K)["gerbang"];

// ------------------------------------------------------------------------------------------------------------------------------- the car
// An MPV of this video: a low body with a short sloping nose, a tall glasshouse with an upright tail and roof rails; glass, wheels and lights on the
// faces the camera sees. Along its heading `hd` (+1: towards +x or +y), centre (cx, cy).
const L2 = CAR.L / 2, W2 = CAR.W / 2;
const BODY: [number, number][] = [[-L2, 0.3], [L2 - 0.06, 0.3], [L2, 0.46], [L2, 0.76], [L2 - 0.7, 0.9], [-L2 + 0.2, 0.95], [-L2, 0.84], [-L2, 0.42]];
const CABIN: [number, number][] = [[L2 - 0.85, 0.92], [L2 - 1.7, 1.5], [-L2 + 0.36, 1.53], [-L2 + 0.2, 0.95]];
const Car: React.FC<{ k: Kit; cx: number; cy: number; axis: "x" | "y"; hd: 1 | -1; tones: Tones; op?: number; glass?: number }> = ({ k, cx, cy, axis, hd, tones, op = 1, glass = 1 }) => {
  const w = React.useContext(LineCtx);
  const at = (a: number, v: number, z: number): P3 => axis === "x" ? [cx + hd * a, cy + v, z] : [cx + v, cy + hd * a, z];
  const body = solid(prism(BODY, -W2, W2, at), k.u, k.o), cabin = solid(prism(CABIN, -W2 + 0.08, W2 - 0.08, at), k.u, k.o);
  // the side the camera sees: +y for a car along x, +x for a car along y (both face the viewer)
  const side = W2, sv = side + 0.002;
  const win = (v: number): P2[] => [[L2 - 0.92, 0.98], [L2 - 1.66, 1.45], [-L2 + 0.42, 1.47], [-L2 + 0.28, 0.99]].map(([a, z]) => k.P(...at(a, v, z)));
  const pillar = (a: number, v: number) => [k.P(...at(a, v, 0.98)), k.P(...at(a + 0.02, v, 1.47))];
  const axleA = L2 - 0.82, axleB = -L2 + 0.78;
  const along: P3 = axis === "x" ? [1, 0, 0] : [0, 1, 0];
  // the nose shows when it faces the viewer (heading +x or +y); else the tail
  const showNose = hd === 1, endA = showNose ? L2 + 0.002 : -L2 - 0.002;
  const beam = (v: number) => [k.P(...at(endA, v - 0.18, 0.58)), k.P(...at(endA, v + 0.18, 0.58)), k.P(...at(endA, v + 0.18, 0.7)), k.P(...at(endA, v - 0.18, 0.7))];
  return (
    <g opacity={op}>
      <polygon points={ptsAttr([k.P(...at(-L2 - 0.1, -W2 + 0.1, 0)), k.P(...at(L2 + 0.1, -W2 + 0.1, 0)), k.P(...at(L2 + 0.25, W2 + 0.3, 0)), k.P(...at(-L2 + 0.05, W2 + 0.3, 0))])} fill={BLACK} opacity={0.25} filter="url(#lembut)" />
      {[axleA, axleB].map((a) => <polygon key={`f${a}`} points={ptsAttr(k.ring(at(a, -side + 0.05, 0.32), 0.32, along, [0, 0, 1]))} fill={G1} />)}
      <Polys polys={body} tones={tones} />
      <Polys polys={cabin} tones={tones} />
      <g opacity={glass}>
        <polygon points={ptsAttr(win(sv - 0.08))} fill={fillOf(NAVYT[1])} stroke={lineOf(NAVY)} strokeWidth={w} />
        {[-0.15, -1.0].map((a) => { const [p, q] = pillar(a, sv - 0.08); return <line key={a} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={tones[1]} strokeWidth={4 * w} />; })}
        <line x1={k.P(...at(L2 - 1.2, sv - 0.08, 1.05))[0]} y1={k.P(...at(L2 - 1.2, sv - 0.08, 1.05))[1]} x2={k.P(...at(L2 - 1.5, sv - 0.08, 1.38))[0]} y2={k.P(...at(L2 - 1.5, sv - 0.08, 1.38))[1]} stroke={WHITE} strokeWidth={3 * w} opacity={0.35} />
      </g>
      {[-W2 + 0.18, W2 - 0.18].map((v) => { const p = k.P(...at(-L2 + 0.5, v, 1.56)), q = k.P(...at(L2 - 1.8, v, 1.56)); return <line key={v} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={G2} strokeWidth={4 * w} strokeLinecap="round" />; })}
      {[-W2 + 0.32, W2 - 0.32].map((v) => <polygon key={v} points={ptsAttr(beam(v))} fill={showNose ? WHITE : REDT[0]} stroke={G2} strokeWidth={w} />)}
      {[axleA, axleB].map((a) => (
        <g key={a}>
          <polygon points={ptsAttr(k.ring(at(a, sv, 0.32), 0.32, along, [0, 0, 1]))} fill={G1} stroke={BLACK} strokeWidth={w} />
          <polygon points={ptsAttr(k.ring(at(a, sv + 0.01, 0.32), 0.17, along, [0, 0, 1], 16))} fill={fillOf(ISO.metal[1])} stroke={G2} strokeWidth={w} />
        </g>
      ))}
    </g>
  );
};
const carBox = (cx: number, cy: number, axis: "x" | "y"): { a: P3; b: P3 } => axis === "x"
  ? { a: [cx - L2, cy - W2, 0], b: [cx + L2, cy + W2, CAR.H] } : { a: [cx - W2, cy - L2, 0], b: [cx + W2, cy + L2, CAR.H] };

// ------------------------------------------------------------------------------------------------------------------------------- people
/** A person (a billboard: iso keeps verticals vertical): shoes, legs, a top with a collar, arms, a head with hair or a cap. `walk` swings the legs. */
const Person: React.FC<{ k: Kit; at: P3; n: number; walk?: number; op?: number; face?: 1 | -1; cap?: boolean }> = ({ k, at, n, walk, op = 1, face = 1, cap }) => {
  const w = React.useContext(LineCtx), u = k.u, [x, y] = k.P(...at);
  const top = TOPS[n % TOPS.length], leg = LEGS[(n * 3 + 1) % LEGS.length], skin = SKIN[n % 3 === 1 ? 1 : 0][0], hair = n % 3 === 2 ? ISO.soil[2] : G1;
  const sw = walk === undefined ? 0 : Math.sin(walk) * 0.12 * u, s = 0.95 + 0.1 * (((n * 5) % 4) / 3);
  const Y = (m: number) => y - m * u * s;
  return (
    <g opacity={op}>
      <ellipse cx={x} cy={y} rx={0.25 * u} ry={0.12 * u} fill={BLACK} opacity={0.16} />
      {[-1, 1].map((sd) => <line key={sd} x1={x + sd * 0.08 * u} y1={Y(0.84)} x2={x + sd * 0.08 * u + sd * sw} y2={y - 0.05 * u} stroke={leg} strokeWidth={0.15 * u} strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <ellipse key={`s${sd}`} cx={x + sd * 0.08 * u + sd * sw + face * 0.03 * u} cy={y - 0.03 * u} rx={0.09 * u} ry={0.045 * u} fill={G1} />)}
      <path d={`M ${x - 0.2 * u} ${Y(0.8)} L ${x - 0.22 * u} ${Y(1.4)} Q ${x} ${Y(1.5)} ${x + 0.22 * u} ${Y(1.4)} L ${x + 0.2 * u} ${Y(0.8)} Z`} fill={fillOf(top)} stroke={lineOf(top)} strokeWidth={w} />
      <path d={`M ${x - 0.08 * u} ${Y(1.46)} L ${x} ${Y(1.34)} L ${x + 0.08 * u} ${Y(1.46)}`} fill="none" stroke={lighter(top, 0.5)} strokeWidth={0.03 * u} />
      {[-1, 1].map((sd) => <line key={`a${sd}`} x1={x + sd * 0.23 * u} y1={Y(1.36)} x2={x + sd * 0.26 * u - sd * sw * 0.5} y2={Y(0.88)} stroke={darker(top, 0.85)} strokeWidth={0.1 * u} strokeLinecap="round" />)}
      {[-1, 1].map((sd) => <circle key={`h${sd}`} cx={x + sd * 0.26 * u - sd * sw * 0.5} cy={Y(0.86)} r={0.05 * u} fill={skin} />)}
      <circle cx={x} cy={Y(1.64)} r={0.15 * u} fill={fillOf(skin)} stroke={lineOf(skin)} strokeWidth={w} />
      {cap
        ? <path d={`M ${x - 0.16 * u} ${Y(1.68)} A ${0.16 * u} ${0.14 * u} 0 0 1 ${x + 0.16 * u} ${Y(1.68)} L ${x + face * 0.27 * u} ${Y(1.66)} Z`} fill={NAVY} stroke={darker(NAVY)} strokeWidth={w} />
        : <path d={`M ${x - 0.155 * u} ${Y(1.62)} A ${0.155 * u} ${0.155 * u} 0 0 1 ${x + 0.155 * u} ${Y(1.62)} L ${x + face * 0.04 * u} ${Y(1.7)} Z`} fill={hair} stroke={lineOf(hair)} strokeWidth={w} />}
    </g>
  );
};
/** a person's box: PERSON_R round the feet (B127); over the median's kerb it starts on the kerb's top */
const personBox = (x: number, y: number, z: number): { a: P3; b: P3 } => { const z0 = y - 0.25 < MEDIAN.y1 && y + 0.25 > MEDIAN.y0 ? 0.15 : z; return { a: [x - 0.25, y - 0.25, z0], b: [x + 0.25, y + 0.25, z0 + 1.75] }; };

// ------------------------------------------------------------------------------------------------------------------------------- the gate
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const Ordered: React.FC<{ things: Thing[]; k: Kit }> = ({ things, k }) => <>{isoOrder(things).map((x) => {
  // the contact shadow: the footprint, pushed toward the lower right and blurred, under what stands on the ground or the pavement
  const z = x.a[2], shade = (Math.abs(z) < 0.01 || Math.abs(z - 0.15) < 0.01) && !/orang|jalan|mobil|lantai|trotoar|median|gedung|aspal/.test(x.id);
  return <React.Fragment key={x.id}>
    {shade && <polygon points={k.flat(x.a[0] + 0.15, x.a[1] + 0.05, x.b[0] + 0.3, x.b[1] + 0.2, z + 0.002)} fill={BLACK} opacity={0.22} filter="url(#lembut)" />}
    {x.node}
  </React.Fragment>;
})}</>;

/** the arm in its own vertical plane at x PIVOT[0]: red and white bands, turned up by `up` (0 down along -y, 1 straight up) */
const Arm: React.FC<{ k: Kit; up: number }> = ({ k, up }) => {
  const th = (up * Math.PI) / 2, d: P3 = [0, -Math.cos(th), Math.sin(th)], h: P3 = [0, Math.sin(th), Math.cos(th)];
  const pt = (l: number, hh: number, xx: number): P3 => [PIVOT[0] + xx, PIVOT[1] + l * d[1] + hh * h[1], PIVOT[2] + l * d[2] + hh * h[2]];
  const N = 9, bands = Array.from({ length: N }, (_, i) => {
    const l0 = (ARM.L * i) / N, l1 = (ARM.L * (i + 1)) / N, c: P3[] = [];
    for (const zb of [0, 1]) for (const yb of [0, 1]) for (const xb of [0, 1]) c.push(pt(xb ? l1 : l0, (zb ? 1 : -1) * ARM.H / 2, (yb ? 1 : -1) * ARM.T / 2));
    return { i, c, depth: dot(pt((l0 + l1) / 2, 0, 0), [1, 1, 1]) };
  }).sort((a, b) => a.depth - b.depth);
  return (
    <g>
      {bands.map((b) => <Polys key={b.i} polys={solid(hexa(b.c), k.u, k.o)} tones={b.i % 2 ? WHITET : REDT} />)}
      <polygon points={ptsAttr(k.ring([PIVOT[0] + 0.045, PIVOT[1], PIVOT[2]], 0.09, [0, 1, 0], [0, 0, 1], 20))} fill={fillOf(ISO.metal[1])} stroke={G2} strokeWidth={React.useContext(LineCtx)} />
    </g>
  );
};
const armBox = (up: number): { a: P3; b: P3 } => {
  const th = (up * Math.PI) / 2, ys = [PIVOT[1] - 0.1, PIVOT[1] + 0.1, PIVOT[1] - ARM.L * Math.cos(th)], zs = [PIVOT[2] - 0.1, PIVOT[2] + 0.1, PIVOT[2] + ARM.L * Math.sin(th)];
  return { a: [PIVOT[0] - ARM.T / 2, Math.min(...ys) - 0.02, Math.min(...zs)], b: [PIVOT[0] + 0.1, Math.max(...ys), Math.max(...zs) + 0.05] };
};

/** the housing: a navy plinth, a cream cabinet with a navy cap; opened (place kotak) on its near side: the gearbox, the spring, the shaft to the hub
    and the detector module with its screen on the far wall */
const Housing: React.FC<{ k: Kit; open: boolean; rhythm: number; t: number; lit: number }> = ({ k, open, rhythm, t, lit }) => {
  const [x0, y0, z0] = HOUSING.a, [x1, y1, z1] = HOUSING.b, w = React.useContext(LineCtx);
  if (!open) return (
    <g>
      <k.Box a={[x0, y0, z0]} b={[x1, y1, z1 - 0.08]} tones={WHITET} />
      <k.Box a={[x0 - 0.02, y0 - 0.02, z1 - 0.08]} b={[x1 + 0.02, y1 + 0.02, z1]} tones={NAVYT} />
      <polygon points={k.flat(x0 + 0.05, y1 + 0.001, x1 - 0.05, y1 + 0.001, 0)} fill="none" />
      <polygon points={ptsAttr([k.P(x0 + 0.06, y1 + 0.001, z0 + 0.12), k.P(x1 - 0.06, y1 + 0.001, z0 + 0.12), k.P(x1 - 0.06, y1 + 0.001, z1 - 0.2), k.P(x0 + 0.06, y1 + 0.001, z1 - 0.2)])} fill="none" stroke={G3} strokeWidth={w} />
      <circle cx={k.P(x1 - 0.1, y1 + 0.001, z1 - 0.14)[0]} cy={k.P(x1 - 0.1, y1 + 0.001, z1 - 0.14)[1]} r={0.025 * k.u} fill={lit > 0.5 ? YELLOW : G2} />
    </g>
  );
  // opened: the walls the camera sees into (the far wall y0, the left wall x0, the floor), the near walls left out with a dashed cut line (DESIGN-iso 9)
  const T = 0.02, P = k.P;
  const sy = (yy: number, zz: number): P2 => P(-0.1 + 0.001, yy, zz);
  const scr = { y0: 1.86, y1: 2.04, z0: 0.66, z1: 0.8 };
  const wave = Array.from({ length: 49 }, (_, i) => { const f = i / 48; return sy(scr.y0 + 0.01 + f * (scr.y1 - scr.y0 - 0.02), (scr.z0 + scr.z1) / 2 + 0.045 * Math.sin(TAU * rhythm * f - t * 9)); });
  return (
    <g>
      <k.Box a={[x0, y0, z0]} b={[x1, y0 + T, z1]} tones={WHITET} />
      <k.Box a={[x0, y0 + T, z0]} b={[x0 + T, y1, z1]} tones={WHITET} />
      <k.Box a={[x0 + T, y0 + T, z0]} b={[x1, y1, z0 + T]} tones={NAVYT} />
      <k.Box a={[-0.12, 1.82, z0 + T]} b={[0.1, 2.02, 0.45]} tones={NAVYT} />
      <k.Box a={[0.1, 1.92, 0.95]} b={[x1, 1.98, 1.03]} tones={ISO.metal} />
      <k.Box a={[-0.01, 1.93, 0.45]} b={[0.02, 1.97, 0.97]} tones={ISO.metal} />
      <polyline points={ptsAttr(Array.from({ length: 15 }, (_, i) => P(i % 2 ? 0.06 : -0.06, 2.02, 0.5 + i * 0.03)))} fill="none" stroke={ISO.metal[2]} strokeWidth={5 * w} strokeLinejoin="round" />
      <k.Box a={[x0 + T, 1.83, 0.6]} b={[-0.1, 2.07, 0.85]} tones={ISO.stone} />
      <polygon points={ptsAttr([sy(scr.y0, scr.z0), sy(scr.y1, scr.z0), sy(scr.y1, scr.z1), sy(scr.y0, scr.z1)])} fill={NAVY} stroke={darker(NAVY)} strokeWidth={w} />
      <polyline points={ptsAttr(wave)} fill="none" stroke={YELLOW} strokeWidth={4 * w} strokeLinejoin="round" />
      <circle cx={P(-0.14, 2.04, 0.851)[0]} cy={P(-0.14, 2.04, 0.851)[1]} r={0.012 * k.u} fill={lit > 0.5 ? YELLOW : G2} stroke={G1} strokeWidth={w} />
      {[1.9, 1.96].map((yy, i) => <polyline key={yy} points={ptsAttr([P(-0.12, yy, 0.6), P(-0.12, yy, 0.3 - i * 0.02), P(-0.15, yy + 0.05, 0.25 - i * 0.02), P(-0.15, yy + 0.05, z0 + T)])} fill="none" stroke={i ? ISO.water[1] : REDT[0]} strokeWidth={4 * w} />)}
      <polyline points={ptsAttr([P(x1, y1, z0), P(x1, y1, z1), P(x0, y1, z1), P(x1, y1, z1), P(x1, y0, z1)])} fill="none" stroke={G2} strokeWidth={2 * w} strokeDasharray={`${10 * w} ${8 * w}`} />
      <k.Box a={[x0 - 0.02, y0 - 0.02, z1]} b={[x1 + 0.02, y0 + 0.06, z1 + 0.03]} tones={NAVYT} />
    </g>
  );
};

/** the ticket machine: a navy pedestal, a cream head leaning to the driver with a screen, a slot and a round button */
const Ticket: React.FC<{ k: Kit }> = ({ k }) => {
  const P = k.P, w = React.useContext(LineCtx);
  return (
    <g>
      <k.Box a={[2.05, 1.85, 0.15]} b={[2.35, 2.15, 0.95]} tones={NAVYT} />
      <k.Box a={[1.98, 1.8, 0.95]} b={[2.42, 2.2, 1.45]} tones={WHITET} />
      <polygon points={ptsAttr([P(2.42 + 0.001, 1.86, 1.12), P(2.42 + 0.001, 2.12, 1.12), P(2.42 + 0.001, 2.12, 1.36), P(2.42 + 0.001, 1.86, 1.36)])} fill={NAVY} stroke={G1} strokeWidth={w} />
      <polygon points={ptsAttr(k.ring([2.0, 2.2 + 0.001, 1.25], 0.05, [1, 0, 0], [0, 0, 1], 14))} fill={REDT[0]} stroke={G1} strokeWidth={w} />
      <line x1={P(2.1, 2.2 + 0.001, 1.04)[0]} y1={P(2.1, 2.2 + 0.001, 1.04)[1]} x2={P(2.32, 2.2 + 0.001, 1.04)[0]} y2={P(2.32, 2.2 + 0.001, 1.04)[1]} stroke={G1} strokeWidth={5 * w} />
    </g>
  );
};

/** the guard post: a cream cabin on a navy plinth, dark windows all round, a door on its near face and a flat roof with an overhang */
const Post: React.FC<{ k: Kit }> = ({ k }) => {
  const P = k.P, w = React.useContext(LineCtx), x0 = 7.4, x1 = 9.0, y0 = 1.9, y1 = 3.3;
  const glass = (pts: P2[]) => <polygon points={ptsAttr(pts)} fill={fillOf(NAVYT[1])} stroke={lineOf(NAVY)} strokeWidth={w} />;
  return (
    <g>
      <k.Box a={[x0, y0, 0.15]} b={[x1, y1, 0.45]} tones={NAVYT} />
      <k.Box a={[x0, y0, 0.45]} b={[x1, y1, 2.45]} tones={WHITET} />
      {glass([P(x1 + 0.001, y0 + 0.15, 1.15), P(x1 + 0.001, y1 - 0.15, 1.15), P(x1 + 0.001, y1 - 0.15, 2.1), P(x1 + 0.001, y0 + 0.15, 2.1)])}
      {glass([P(x0 + 0.15, y1 + 0.001, 1.15), P(x0 + 0.7, y1 + 0.001, 1.15), P(x0 + 0.7, y1 + 0.001, 2.1), P(x0 + 0.15, y1 + 0.001, 2.1)])}
      <polygon points={ptsAttr([P(x0 + 0.85, y1 + 0.001, 0.45), P(x1 - 0.15, y1 + 0.001, 0.45), P(x1 - 0.15, y1 + 0.001, 2.2), P(x0 + 0.85, y1 + 0.001, 2.2)])} fill={fillOf(ISO.water[2])} stroke={lineOf(ISO.water[2])} strokeWidth={w} />
      <k.Box a={[x0 - 0.25, y0 - 0.25, 2.45]} b={[x1 + 0.25, y1 + 0.25, 2.65]} tones={NAVYT} />
    </g>
  );
};

/** the parking building's front: floors of open decks behind dark glass bands, orange columns, a cream slab edge per floor; it rises out of the frame */
const Building: React.FC<{ k: Kit }> = ({ k }) => {
  const P = k.P, w = React.useContext(LineCtx), y = BUILD_Y + 0.001, cols = Array.from({ length: 21 }, (_, i) => -60 + i * 6);
  return (
    <g>
      <k.Box a={[-60, -30, 0]} b={[60, BUILD_Y, 30]} tones={ISO.wall} />
      {Array.from({ length: 9 }, (_, f) => {
        const z0 = 0.4 + f * 3.2, z1 = z0 + 2.3;
        return <g key={f}>
          <polygon points={ptsAttr([P(-60, y, z0), P(60, y, z0), P(60, y, z1), P(-60, y, z1)])} fill={fillOf(NAVYT[1])} stroke={lineOf(NAVY)} strokeWidth={w} />
          {Array.from({ length: 40 }, (_, i) => { const x = -60 + i * 3 + 1.5; return <line key={i} x1={P(x, y, z0)[0]} y1={P(x, y, z0)[1]} x2={P(x - 1.2, y, z1)[0]} y2={P(x - 1.2, y, z1)[1]} stroke={WHITE} strokeWidth={6 * w} opacity={0.08} />; })}
          <polygon points={ptsAttr([P(-60, y, z1), P(60, y, z1), P(60, y, z1 + 0.25), P(-60, y, z1 + 0.25)])} fill={fillOf(ISO.floor[0])} stroke={lineOf(ISO.floor[1])} strokeWidth={w} />
        </g>;
      })}
      {cols.map((x) => <k.Box key={x} a={[x, BUILD_Y - 0.01, 0]} b={[x + 0.6, BUILD_Y + 0.25, 30]} tones={ISO.wall} />)}
    </g>
  );
};

/** the ground: the lanes' asphalt with the sawn loops, the lane lines and the bays of the lot */
const Ground: React.FC<{ k: Kit; Pl: Plan; t: number }> = ({ k, Pl, t }) => {
  const P = k.P;
  const asph = ASPHT[1];
  const seg = (a: P3, b: P3, c: string, sw: number, op = 1, dash?: string) => <line x1={P(...a)[0]} y1={P(...a)[1]} x2={P(...b)[0]} y2={P(...b)[1]} stroke={c} strokeWidth={sw} opacity={op} strokeDasharray={dash} strokeLinecap="round" />;
  const loop = (lp: { x0: number; x1: number }, lit: number) => {
    const pts = ptsAttr([P(lp.x0, -LOOPS.y, 0), P(lp.x1, -LOOPS.y, 0), P(lp.x1, LOOPS.y, 0), P(lp.x0, LOOPS.y, 0)]);
    return <g>
      <polygon points={pts} fill="none" stroke={G1} strokeWidth={0.05 * k.u} strokeLinejoin="round" />
      {seg([lp.x1, LOOPS.y, 0], [lp.x1, NEAR_Y, 0], G1, 0.05 * k.u)}
      {lit > 0.01 && <polygon points={pts} fill={YELLOW} fillOpacity={0.12 * lit} stroke={YELLOW} strokeWidth={0.045 * k.u} opacity={lit} strokeLinejoin="round" />}
    </g>;
  };
  return (
    <g>
      <polygon points={k.flat(-80, EXIT.y0, 80, LANE.y1, 0)} fill={fillOf(asph)} />
      <polygon points={k.flat(-80, LANE.y1, -5, 6.6, 0)} fill={fillOf(asph)} />
      {Array.from({ length: 160 }, (_, i) => { const x = -40 + ((i * 37) % 80) + ((i * 7) % 10) / 10, yy = EXIT.y0 + ((i * 53) % 67) / 10; return <circle key={i} cx={P(x, yy, 0)[0]} cy={P(x, yy, 0)[1]} r={0.04 * k.u} fill={G2} opacity={0.5} />; })}
      {seg([-80, LANE.y1 - 0.15, 0], [80, LANE.y1 - 0.15, 0], WHITE, 0.08 * k.u, 0.8)}
      {seg([-80, (EXIT.y0 + EXIT.y1) / 2, 0], [80, (EXIT.y0 + EXIT.y1) / 2, 0], WHITE, 0.1 * k.u, 0.7, `${1.5 * k.u} ${1.5 * k.u}`)}
      {[7.5, 12].map((x) => <polygon key={x} points={ptsAttr([P(x, -0.35, 0), P(x - 1.2, 0, 0), P(x, 0.35, 0), P(x - 0.5, 0, 0)])} fill={WHITE} opacity={0.85} />)}
      {Array.from({ length: 13 }, (_, i) => -6.2 - i * 2.8).map((x) => seg([x, 2.0, 0], [x, 6.4, 0], WHITE, 0.08 * k.u, 0.85))}
      {loop(LOOPS.depan, Pl.felt(t, LOOPS.depan))}
      {loop(LOOPS.bawah, Pl.felt(t, LOOPS.bawah))}
    </g>
  );
};

/** every object of the gate in its paint order (B106 g, B127), at the place's unit; `sw` fades the set in and out round the hook */
const gateThings = (pl: PlaceId, t: number, Pl: Plan, sw: number): Thing[] => {
  const k = K[pl], open = pl === "kotak";
  const up = Pl.arm(t), litAny = Math.max(Pl.felt(t, LOOPS.depan), Pl.felt(t, LOOPS.bawah));
  const set = (id: string, a: P3, b: P3, node: React.ReactNode, w?: readonly string[]): Thing => ({ id, a, b, node: <g opacity={sw}>{node}</g>, with: w });
  const things: Thing[] = [
    set("median", [-80, MEDIAN.y0, 0], [80, MEDIAN.y1, 0.15], <k.Box a={[-80, MEDIAN.y0, 0]} b={[80, MEDIAN.y1, 0.15]} tones={ISO.floor} />),
    set("trotoar-jauh", [-80, WALK_FAR.y0, 0], [80, WALK_FAR.y1, 0.15], <k.Box a={[-80, WALK_FAR.y0, 0]} b={[80, WALK_FAR.y1, 0.15]} tones={ISO.floor} />),
    set("trotoar-a", [-5, NEAR_Y, 0], [80, 30, 0.15], <k.Box a={[-5, NEAR_Y, 0]} b={[80, 30, 0.15]} tones={ISO.floor} />),
    set("trotoar-b", [-80, 6.6, 0], [-5, 30, 0.15], <k.Box a={[-80, 6.6, 0]} b={[-5, 30, 0.15]} tones={ISO.floor} />),
    set("gedung", [-60, -30, 0], [60, BUILD_Y, 30], <Building k={k} />),
    set("pos", [7.15, 1.65, 0.15], [9.25, 3.55, 2.65], <Post k={k} />),
    set("tiket", [1.98, 1.8, 0.15], [2.42, 2.2, 1.45], <Ticket k={k} />),
    set("tiang-p", [16.4, 2.2, 0.15], [16.95, 2.35, 2.6], <g>
      <k.Box a={[16.6, 2.22, 0.15]} b={[16.68, 2.3, 2.0]} tones={ISO.metal} />
      <k.Box a={[16.4, 2.3, 1.9]} b={[16.95, 2.35, 2.6]} tones={ISO.water} />
      <text transform={`matrix(0.866,0.5,0,1,${k.P(16.5, 2.351, 2.03)[0]},${k.P(16.5, 2.351, 2.03)[1]})`} fontSize={0.6 * k.u} fill={WHITE} style={bold}>P</text>
    </g>),
    ...[10.0, 11.4, 12.8, 14.2].map((x, i) => set(`patok${i}`, [x, 1.95, 0.15], [x + 0.18, 2.13, 0.95], <g><k.Box a={[x, 1.95, 0.15]} b={[x + 0.18, 2.13, 0.95]} tones={ISO.stone} /><k.Box a={[x - 0.005, 1.945, 0.7]} b={[x + 0.185, 2.135, 0.78]} tones={REDT} /></g>)),
    { id: "rumah-palang", a: [HOUSING.a[0], HOUSING.a[1], 0.15], b: HOUSING.b, node: <Housing k={k} open={open} rhythm={3 + 1.2 * Pl.felt(t, LOOPS.depan)} t={t} lit={litAny} /> },
    { id: "palang", ...armBox(up), node: <Arm k={k} up={up} /> },
  ];
  // the lot's parked cars, nose to the pavement
  for (let i = 0; i < 12; i++) { const x = -7.6 - i * 2.8, b = carBox(x, 4.1, "y"); things.push(set(`mobil-parkir${i}`, b.a, b.b, <Car k={k} cx={x} cy={4.1} axis="y" hd={1} tones={CARS[(i * 3 + 1) % CARS.length]} />)); }
  // the exit lane: four cars rolling out towards the viewer
  for (let i = 0; i < 4; i++) { const x = Pl.exitCar(i, t), b = carBox(x, -3.6, "x"); things.push(set(`mobil-keluar${i}`, b.a, b.b, <Car k={k} cx={x} cy={-3.6} axis="x" hd={1} tones={CARS[(i * 2) % CARS.length]} />)); }
  // the two cars of the story: the viewer's blue car and the green car
  const c = Pl.carC(t), g = Pl.carB(t);
  if (c !== null && c > -CAR_GONE) { const b = carBox(c, 0, "x"); things.push({ id: "mobil-biru", ...b, node: <Car k={k} cx={c} cy={0} axis="x" hd={-1} tones={ISO.water} /> }); }
  if (g !== null) { const b = carBox(g, 0, "x"), xr = Pl.xray(t); things.push({ id: "mobil-hijau", ...b, node: <g opacity={sw}><Car k={k} cx={g} cy={0} axis="x" hd={-1} tones={ISO.leaf} op={1 - 0.7 * xr} glass={1 - xr} /></g> }); }
  // the people: walkers on both pavements, the guard at the post, two talking, the person on the median
  [[-5.75, 1, -30], [-5.75, 1, -10], [-5.75, 1, 10], [-6.45, -1, -25], [-6.45, -1, -5], [-6.45, -1, 15], [8.0, -1, -20], [8.0, -1, 0], [8.0, -1, 20], [8.8, 1, -28], [8.8, 1, -8], [8.8, 1, 12]]
    .forEach(([y, dir, x0], i) => { const x = Pl.walker(x0, dir as 1 | -1, t), z = 0.15; things.push(set(`jalan${i}`, personBox(x, y, z).a, personBox(x, y, z).b, <Person k={k} at={[x, y, z]} n={i + 2} walk={(t * TAU * Math.round(1.1 * Pl.total)) / Pl.total + i} face={dir as 1 | -1} />)); });
  things.push(set("orang-satpam", personBox(8.2, 3.85, 0.15).a, personBox(8.2, 3.85, 0.15).b, <Person k={k} at={[8.2, 3.85, 0.15]} n={3} cap face={-1} />));
  things.push(set("orang-ngobrol1", personBox(12.0, 4.45, 0.15).a, personBox(12.0, 4.45, 0.15).b, <Person k={k} at={[12.0, 4.45, 0.15]} n={6} face={1} />));
  things.push(set("orang-ngobrol2", personBox(12.75, 4.0, 0.15).a, personBox(12.75, 4.0, 0.15).b, <Person k={k} at={[12.75, 4.0, 0.15]} n={9} face={-1} />));
  const pd = Pl.ped(t), pz = pd.p[1] < MEDIAN.y1 ? 0.15 : 0;
  things.push(set("orang-median", personBox(pd.p[0], pd.p[1], pz).a, personBox(pd.p[0], pd.p[1], pz).b, <Person k={k} at={[pd.p[0], pd.p[1], pz]} n={4} walk={pd.walk} face={pd.face} />));
  return things;
};

const Gate: React.FC<{ pl: PlaceId; t: number; Pl: Plan; sw: number }> = ({ pl, t, Pl, sw }) => {
  const k = K[pl], g = Pl.carB(t), rings = Pl.rings(t);
  return (
    <g>
      <g opacity={sw}><Ground k={k} Pl={Pl} t={t} /></g>
      {/* the hook (the ground still hidden): the safety loop under the car pulses yellow, turn after turn of wire drawn outward (B25: motion from frame 0) */}
      {pl === "gerbang" && sw < 1 && <g opacity={1 - sw}>{[0, 1, 2, 3].map((i) => {
        const g2 = 0.12 * i, pulse = 0.5 + 0.5 * Math.sin((t * TAU * Math.round(0.75 * Pl.total)) / Pl.total - i * 0.9), lp = LOOPS.bawah;
        return <polygon key={i} points={k.flat(lp.x0 - g2, -LOOPS.y - g2, lp.x1 + g2, LOOPS.y + g2, 0)} fill="none" stroke={YELLOW} strokeWidth={0.06 * k.u} strokeLinejoin="round" opacity={0.35 + 0.65 * pulse} />;
      })}</g>}
      <Ordered things={gateThings(pl, t, Pl, sw)} k={k} />
      {g !== null && rings > 0.01 && pl === "gerbang" && <g opacity={rings}>
        {[0, 1, 2].map((i) => { const r = 0.3 + 0.25 * i + 0.12 * Math.sin(t * 5 - i); return <polygon key={i} points={ptsAttr(k.ring([g, 0, 0.32], r, [1, 0, 0], [0, 1, 0], 32))} fill="none" stroke={YELLOW} strokeWidth={0.05 * k.u} />; })}
        {[-1, 1].map((sd) => <path key={sd} d={`M ${k.P(g + sd * 1.0, 0.6, 0.35)[0]} ${k.P(g + sd * 1.0, 0.6, 0.35)[1]} A ${0.2 * k.u} ${0.12 * k.u} 0 1 ${sd > 0 ? 1 : 0} ${k.P(g + sd * 0.7, 0.85, 0.32)[0]} ${k.P(g + sd * 0.7, 0.85, 0.32)[1]}`} fill="none" stroke={YELLOW} strokeWidth={0.04 * k.u} />)}
      </g>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- the cut asphalt
/** The lane cut open along y = SLOT.cut (the camera's side): asphalt, the gravel base, the soil, and the slot of the safety loop's end with its sealant
    and the wire turns at its bottom; the current pulses in the wire and runs along the slot, one way then the other (alternating). */
const Cut: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.potong, P = k.P, w = React.useContext(LineCtx);
  // a hand-sized chunk (24 x 30 cm, 22 cm deep: asphalt over the gravel base) so it reads as one block, not a wall (DESIGN-iso: a cut shows its whole)
  const X = SLOT.x, hw = SLOT.w / 2, x0 = X - 0.12, x1 = X + 0.12, yb = SLOT.cut - 0.3, yc = SLOT.cut, zb = -ASPH - 0.15;
  const cur = Pl.current(t), ph = Math.sin(t * TAU * 1.5), wires = [0, 1, 2].map((i) => -SLOT.d + 0.0022 + i * 0.0042);
  const slotTop = (xx: number, yy0: number, yy1: number) => ptsAttr([P(xx - hw, yy0, 0), P(xx + hw, yy0, 0), P(xx + hw, yy1, 0), P(xx - hw, yy1, 0)]);
  return (
    <g>
      <k.Box a={[x0, yb, zb]} b={[x1, yc, -ASPH]} tones={ISO.sand} />
      {Array.from({ length: 140 }, (_, i) => { const xx = x0 + 0.005 + ((i * 41) % 230) / 1000, zz = -ASPH - 0.01 - ((i * 13) % 13) / 100; return <ellipse key={i} cx={P(xx, yc + 0.001, zz)[0]} cy={P(xx, yc + 0.001, zz)[1]} rx={0.01 * k.u} ry={0.007 * k.u} fill={ISO.sand[2]} />; })}
      {Array.from({ length: 120 }, (_, i) => { const xx = x0 + 0.004 + ((i * 29) % 232) / 1000, zz = -0.004 - ((i * 17) % 62) / 1000; if (Math.abs(xx - X) < hw + 0.003) return null; return <circle key={i} cx={P(xx, yc + 0.001, zz)[0]} cy={P(xx, yc + 0.001, zz)[1]} r={0.0018 * k.u} fill={ISO.metal[2]} opacity={0.6} />; })}
      <k.Box a={[x0, yb, -ASPH]} b={[X - hw, yc, 0]} tones={ASPHT} />
      <k.Box a={[X - hw, yb, -ASPH]} b={[X + hw, yc, -SLOT.d]} tones={ASPHT} />
      <k.Box a={[X + hw, yb, -ASPH]} b={[x1, yc, 0]} tones={ASPHT} />
      <polygon points={ptsAttr([P(X - hw, yc, -SLOT.d), P(X + hw, yc, -SLOT.d), P(X + hw, yc, 0), P(X - hw, yc, 0)])} fill={G1} />
      <k.Box a={[X - hw, yb, -0.012]} b={[X + hw, yc, 0]} tones={[G2, G1, BLACK]} />
      {wires.map((z, i) => <g key={i}>
        <circle cx={P(X, yc + 0.0005, z)[0]} cy={P(X, yc + 0.0005, z)[1]} r={0.0021 * k.u} fill={fillOf(ISO.water[1])} stroke={G1} strokeWidth={w} />
        <circle cx={P(X, yc + 0.0006, z)[0]} cy={P(X, yc + 0.0006, z)[1]} r={0.0011 * k.u} fill={cur > 0.01 ? YELLOW : ISO.brass[1]} opacity={cur > 0.01 ? 0.4 + 0.6 * Math.abs(ph) : 1} />
      </g>)}
      {cur > 0.01 && <g opacity={cur}>
        <polygon points={slotTop(X, yb, yc)} fill={YELLOW} opacity={0.35 + 0.3 * Math.abs(ph)} />
        {[0, 1, 2].map((i) => { const yy = yc - 0.06 - i * 0.09, d = ph >= 0 ? -1 : 1, a = P(X, yy, 0.002), b = P(X, yy + d * 0.04, 0.002); return <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} stroke={YELLOW} strokeWidth={0.012 * k.u} strokeLinecap="round" markerEnd="url(#panah)" />; })}
      </g>}
      {/* the depth bracket: 4 to 5 cm from the top to the slot's bottom */}
      <g opacity={clamp01((t - Pl.m.sedalam) / 0.3) * (t < Pl.m.irama ? 1 : 0)}>
        {[0, -SLOT.d].map((z) => <line key={z} x1={P(X + 0.03, yc, z)[0]} y1={P(X + 0.03, yc, z)[1]} x2={P(X + 0.06, yc, z)[0]} y2={P(X + 0.06, yc, z)[1]} stroke={YELLOW} strokeWidth={5 * w} />)}
        <line x1={P(X + 0.045, yc, 0)[0]} y1={P(X + 0.045, yc, 0)[1]} x2={P(X + 0.045, yc, -SLOT.d)[0]} y2={P(X + 0.045, yc, -SLOT.d)[1]} stroke={YELLOW} strokeWidth={5 * w} />
      </g>
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow, inside SAFE; on the hook and back over the last 0.5 s. */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["Penjaganya", ""], ["", "segulung"], ["", "kawat"]];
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
/** Behind the hook (B95: the lane's own material): dark asphalt grain with the sawn loop lines, at the iso angle. */
const AsphaltBackdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={ISO.dark[1]} />
    {Array.from({ length: 420 }, (_, i) => <circle key={i} cx={(i * 211) % W} cy={(i * 389) % H} r={3 + (i % 4)} fill={i % 3 ? G2 : G3} opacity={0.35} />)}
    {[[200, 1500, 340], [760, 520, 300]].map(([x, y, s], i) => <polygon key={i} points={ptsAttr([[x, y - s * 0.5], [x + s * 0.866, y], [x, y + s * 0.5], [x - s * 0.866, y]])} fill="none" stroke={G1} strokeWidth={14} opacity={0.8} />)}
  </g>
);
/** the info card of "iramanya bergeser" (DESIGN-iso 6: on its own white panel): the rhythm with no car, then with the car's metal over the loop */
const WaveCard: React.FC<{ op: number; t: number }> = ({ op, t }) => {
  if (op <= 0.01) return null;
  const x = 120, y = 440, w = 840, h = 300;
  const wave = (cy: number, n: number, c: string) => <polyline points={Array.from({ length: 121 }, (_, i) => `${x + 300 + (i / 120) * 500},${cy + 38 * Math.sin(TAU * n * (i / 120) - t * 7)}`).join(" ")} fill="none" stroke={c} strokeWidth={8} strokeLinejoin="round" />;
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={26} fill={WHITE} stroke={G3} strokeWidth={4} />
      <text x={x + 34} y={y + 108} fontSize={32} fill={G1} style={{ fontFamily: FONT_MONO }}>TANPA MOBIL</text>
      <text x={x + 34} y={y + 238} fontSize={32} fill={G1} style={{ fontFamily: FONT_MONO }}>ADA MOBIL</text>
      {wave(y + 96, 4, G3)}
      {wave(y + 226, 5.2, YELLOW)}
      <line x1={x + 300} y1={y + 226} x2={x + 800} y2={y + 226} stroke={G4} strokeWidth={3} />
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
  // the last frame is total - 1/FPS: the loop-back fade ends there so the last frame is frame 0
  const last = Pl.total - 0.06;
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + (t > m.outro ? clamp01((t - (last - 0.5)) / 0.5) : 0);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const g = Pl.carB(t) ?? XA;
  const tags: { text: string; at: P2; from: number; to: number }[] = [
    { text: "Garis potongan", at: sc("gerbang", [LOOPS.depan.x0, LOOPS.y, 0]), from: m.garis, to: m.alurW - 0.1 },
    { text: "Alur 4–5 cm", at: sc("potong", [SLOT.x + 0.05, SLOT.cut, -SLOT.d / 2]), from: m.sedalam, to: m.kawatnya - 0.1 },
    { text: "Kawat", at: sc("potong", [SLOT.x, SLOT.cut, -SLOT.d + 0.006]), from: m.kawatnya, to: m.irama },
    { text: "Listrik bolak-balik", at: sc("potong", [SLOT.x, SLOT.cut - 0.2, 0]), from: m.bolak, to: m.kotakI - 0.1 },
    { text: "Kotak detektor", at: sc("kotak", [-0.12, 1.95, 0.86]), from: m.kotakI + 0.4, to: m.iramaW - 0.1 },
    { text: "Irama", at: sc("kotak", [-0.1, 1.95, 0.73]), from: m.iramaW, to: m.logam },
    { text: "Arus pusar", at: sc("gerbang", [g + 0.3, 0.7, 0.32]), from: m.arus, to: m.geser - 0.1 },
    { text: "Kumparan kedua", at: sc("gerbang", [LOOPS.bawah.x0 + 0.3, LOOPS.y, 0]), from: m.kedua, to: m.selama - 0.1 },
    { text: "Ditahan naik", at: sc("gerbang", [PIVOT[0], PIVOT[1], PIVOT[2] + 2.6]), from: m.ditahan, to: m.bemper - 0.1 },
    { text: "Bemper belakang", at: sc("gerbang", [(Pl.carB(t) ?? 0) + CAR.L / 2, 0.86, 0.5]), from: m.bemper, to: m.turun - 0.1 },
    { text: "Tidak terasa", at: sc("gerbang", [Pl.ped(t).p[0], Pl.ped(t).p[1], 0.1]), from: m.bukan, to: m.jadi - 0.1 },
  ];
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {React.createElement(sh().ShadeDefs)}
        <defs><marker id="panah" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="2.4" markerHeight="2.4" orient="auto"><path d="M 0 0 L 10 5 L 0 10 z" fill={YELLOW} /></marker></defs>
        <rect width={W} height={H} fill={ISO.wall[2]} />
        <rect width={W} height={H} fill={WALL} opacity={1 - sw} />
        {sw < 1 && <g opacity={1 - sw}><AsphaltBackdrop /></g>}
        <LineCtx.Provider value={lineW(cam.zoom)}><g transform={layerTransform(cam, 1)}>
          {near("gerbang") && <Place at={PLACE.gerbang} id="gerbang"><Gate pl="gerbang" t={t} Pl={Pl} sw={sw} /></Place>}
          {near("potong") && <Place at={PLACE.potong} id="potong"><Cut t={t} Pl={Pl} /></Place>}
          {near("kotak") && <Place at={PLACE.kotak} id="kotak"><Gate pl="kotak" t={t} Pl={Pl} sw={1} /></Place>}
        </g></LineCtx.Provider>
        {tags.filter((x) => t >= x.from && t < x.to).map((x) => <NumberLabel key={x.text} text={x.text} x={Math.min(760, Math.max(320, x.at[0]))} y={Math.max(560, Math.min(1300, x.at[1] - 170))} ax={x.at[0]} ay={x.at[1]} fs={44} t={t} start={x.from} end={x.to} />)}
        <WaveCard op={Pl.card(t)} t={t} />
        {t >= m.ada && t < m.tahan && <Pill text="Ada mobil!" x={540} y={760} fs={64} t={t} start={m.ada} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
