/* Mesin sortir bandara menemukan kopermu cuma dengan menghitung jarak: look iso (the textured look, DESIGN-iso 10), voice first (B88). B106: three places
   on one strip, the camera whips between them: the check-in hall (a row of counters, the weighing belts into the wall, the queue), behind the wall the
   scanner tunnel over the collector belt (cut open on the camera's side, its readers above, on both sides and under a gap in the belt), and the sorter
   hall (the run of tilting trays, the induction belt, the drive's counted wheel, the chutes down to the baggage dollies, the desk where a person reads
   the labels the tunnel could not). The viewer's suitcase is the one pink thing among grey ones (profile rule 10); yellow is the readers' light and the
   count. The hook backdrop is the suitcase's own ribbed shell (B95). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FONT_MONO, FPS, FRAME, G1, G2, G3, G4, ISO_VIVID as ISO, NAVY, NumberLabel, Pill, SAFE, SKIN_TONES, TopText, WALL, WHITE, YELLOW,
  darken as darker, lighten as lighter, makeShade,
  block, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, toneOf, useFonts, visible, type P2, type P3, type Poly, type StoryT, type Tones,
} from "../../src/design/index.ts";
import {
  ARCH, BAG, BELT, CHUTE, COUNTER_GAP, DESK, DOLLY, INDUCT, MES_Y, ORIGIN, PAX, PLACE, RUN, SCALE, SPAN, TRAY, TUNNEL_WALL_X, TZ, UNIT, WALL_Y,
  N_TRAY, makePlan, stripAt, type PlaceId,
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
// the textured look (DESIGN-iso 10): vivid tokens, a gradient on every face, a darker line of the face's own colour, a light bevel on top faces,
// soft contact shadows, dark gridded glass
const NAVYT: Tones = [lighter(NAVY, 0.25), NAVY, darker(NAVY, 0.7)];
const WHITET: Tones = [WHITE, ISO.plastic[1], ISO.plastic[2]];
const HERO: Tones = ISO.brain;                                     // the viewer's suitcase: the one pink thing
const GREYS: Tones[] = [ISO.stone, ISO.dark, ISO.metal, NAVYT, ISO.soil, ISO.plastic, ISO.sand];
const TRAYT: Tones = [lighter(ISO.water[2], 0.2), ISO.water[2], darker(ISO.water[2], 0.7)];
const SKIN = SKIN_TONES;
/** the people of this video: their own clothes (B70): blazers, polo shirts, a knit vest, high-visibility vests over work shirts */
const TOPS: string[] = [ISO.leaf[1], ISO.sand[2], ISO.water[1], ISO.soil[1], ISO.organ[2], ISO.grass[2], ISO.stone[0], ISO.brass[2]];
const LEGS: string[] = [ISO.dark[1], NAVY, ISO.soil[2], ISO.stone[2]];
const VEST = ISO.organ[1];
const LineCtx = React.createContext(1);
const lineOf = (fill: string) => darker(fill);
const lineW = (z: number) => 2.4 / z;
let SH: ReturnType<typeof makeShade> | null = null;
const sh = () => SH ??= makeShade([...Object.values(ISO).flat(), ...NAVYT, ...WHITET, ...TRAYT, ...TOPS, ...LEGS, ...SKIN.flat(), VEST]);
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
/** The visible faces of a convex solid given by its faces' corner lists: outward normals from the solid's centre. */
function solid(faces: readonly (readonly P3[])[], u: number, o: P2): Poly[] {
  const c = mean(faces.flat()), out: Poly[] = [];
  for (const f of faces) {
    let n = cross(sub(f[1], f[0]), sub(f[2], f[0]));
    if (dot(n, sub(mean(f), c)) < 0) n = [-n[0], -n[1], -n[2]];
    if (visible(n)) out.push({ tone: toneOf(n), pts: f.map((p) => isoAt(p, u, o)) });
  }
  return out;
}
/** a prism: a convex profile (along, up) pushed across from v0 to v1; `at` maps (along, across, up) into the world */
const prism = (prof: readonly (readonly [number, number])[], v0: number, v1: number, at: (a: number, v: number, z: number) => P3) =>
  [...prof.map((p, i) => { const q = prof[(i + 1) % prof.length]; return [at(p[0], v0, p[1]), at(q[0], v0, q[1]), at(q[0], v1, q[1]), at(p[0], v1, p[1])]; }), prof.map((p) => at(p[0], v0, p[1])), prof.map((p) => at(p[0], v1, p[1]))];
/** turn a point about the x axis through (y, z) = (cy, cz) by `a` (positive: the +y side goes down) */
const rotX = (p: P3, a: number, cy: number, cz: number): P3 => { const dy = p[1] - cy, dz = p[2] - cz, c = Math.cos(a), s = Math.sin(a); return [p[0], cy + dy * c + dz * s, cz - dy * s + dz * c]; };
const box8 = (a: P3, b: P3, f: (p: P3) => P3) => {
  const c: P3[] = []; for (const z of [a[2], b[2]]) for (const y of [a[1], b[1]]) for (const x of [a[0], b[0]]) c.push(f([x, y, z]));
  return [[0, 1, 3, 2], [4, 5, 7, 6], [0, 1, 5, 4], [2, 3, 7, 6], [0, 2, 6, 4], [1, 3, 7, 5]].map((q) => q.map((i) => c[i]));
};

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl], u = UNIT[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], u, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <Polys polys={block(a, b, u, o)} tones={tones} opacity={op} />;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  /** a circle of radius r round c in the plane given by two unit axes */
  const ring = (c: P3, r: number, ax: P3, ay: P3, n = 24) => Array.from({ length: n }, (_, k) => { const a = (k / n) * TAU; return P(c[0] + r * (Math.cos(a) * ax[0] + Math.sin(a) * ay[0]), c[1] + r * (Math.cos(a) * ax[1] + Math.sin(a) * ay[1]), c[2] + r * (Math.cos(a) * ax[2] + Math.sin(a) * ay[2])); });
  return { o, u, P, Box, flat, ring };
};
const K = { konter: kit("konter"), pindai: kit("pindai"), sortir: kit("sortir") };
type Kit = (typeof K)["konter"];
const seg = (k: Kit, a: P3, b: P3, c: string, sw: number, op = 1) => <line x1={k.P(...a)[0]} y1={k.P(...a)[1]} x2={k.P(...b)[0]} y2={k.P(...b)[1]} stroke={c} strokeWidth={sw} opacity={op} strokeLinecap="round" />;

// ------------------------------------------------------------------------------------------------------------------------------- the suitcase
// A hard-shell suitcase: a box with cut corners, three ribs along its shell, a side grip, two spinner wheels at one end, and its label (a white strip
// with the barcode). Lying on its back (`up` false: length along x, thickness along z), or standing on its wheels (`up` true: length up, shell to +x).
const CH = 0.05;
const BAG_PROF: [number, number][] = [[-BAG.L / 2 + CH, -BAG.W / 2], [BAG.L / 2 - CH, -BAG.W / 2], [BAG.L / 2, -BAG.W / 2 + CH], [BAG.L / 2, BAG.W / 2 - CH], [BAG.L / 2 - CH, BAG.W / 2], [-BAG.L / 2 + CH, BAG.W / 2], [-BAG.L / 2, BAG.W / 2 - CH], [-BAG.L / 2, -BAG.W / 2 + CH]];
type BagPose = { at: P3; up?: boolean; tilt?: number; slope?: number };
/** local (x along the length, y across, z up from the back shell) to the world */
const bagMap = (pose: BagPose) => (p: P3): P3 => {
  const [ax, ay, az] = pose.at;
  let w: P3 = pose.up ? [ax + (p[2] - BAG.H / 2), ay + p[1], az + p[0] + BAG.L / 2] : [ax + p[0], ay + p[1], az + p[2]];
  if (pose.slope) w = rotX(w, pose.slope, ay, az);
  if (pose.tilt) w = rotX(w, pose.tilt, 0, TZ);
  return w;
};
const Suitcase: React.FC<{ k: Kit; pose: BagPose; tones: Tones; tag?: number; op?: number; tagOut?: boolean }> = ({ k, pose, tones, tag = 1, op = 1, tagOut }) => {
  const w = React.useContext(LineCtx), f = bagMap(pose);
  const faces = prism(BAG_PROF, 0, BAG.H, (a, v, z) => f([a, z, v]));
  const n = (p: P3, q: P3, r: P3) => cross(sub(f(q), f(p)), sub(f(r), f(p)));
  const topSeen = visible(n([0, 0, BAG.H], [1, 0, BAG.H], [0, 1, BAG.H]));
  const sideSeen = visible(n([0, BAG.W / 2, 0], [0, BAG.W / 2, 1], [1, BAG.W / 2, 0]));
  const L = (a: P3, b: P3, c: string, sw: number, o = 1) => { const p = k.P(...f(a)), q = k.P(...f(b)); return <line x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} stroke={c} strokeWidth={sw} opacity={o} strokeLinecap="round" />; };
  const poly = (ps: P3[], fill: string, stroke?: string) => <polygon points={ptsAttr(ps.map((p) => k.P(...f(p))))} fill={fill} stroke={stroke} strokeWidth={w} />;
  const tx0 = BAG.L / 2 - 0.25, tx1 = BAG.L / 2 - 0.08;
  return (
    <g opacity={op}>
      {[-1, 1].map((s) => <ellipse key={s} cx={k.P(...f([-BAG.L / 2 - 0.015, s * (BAG.W / 2 - 0.06), 0.06]))[0]} cy={k.P(...f([-BAG.L / 2 - 0.015, s * (BAG.W / 2 - 0.06), 0.06]))[1]} rx={0.04 * k.u} ry={0.04 * k.u} fill={G1} />)}
      <Polys polys={solid(faces, k.u, k.o)} tones={tones} />
      {topSeen && [-0.13, 0, 0.13].map((y) => <React.Fragment key={y}>{L([-BAG.L / 2 + 0.07, y, BAG.H + 0.001], [BAG.L / 2 - 0.3, y, BAG.H + 0.001], lighter(tones[0], 0.5), 0.018 * k.u, 0.8)}</React.Fragment>)}
      {sideSeen && <g>
        {L([-0.32, BAG.W / 2 + 0.001, BAG.H * 0.5], [0.32, BAG.W / 2 + 0.001, BAG.H * 0.5], darker(tones[1], 0.6), 0.012 * k.u)}
        {L([-0.1, BAG.W / 2 + 0.03, BAG.H * 0.62], [0.1, BAG.W / 2 + 0.03, BAG.H * 0.62], G1, 0.03 * k.u)}
      </g>}
      {tag > 0.01 && !tagOut && topSeen && <g opacity={tag}>
        {poly([[tx0, -0.07, BAG.H + 0.003], [tx1, -0.07, BAG.H + 0.003], [tx1, 0.08, BAG.H + 0.003], [tx0, 0.08, BAG.H + 0.003]], WHITE, G3)}
        {Array.from({ length: 9 }, (_, i) => L([tx0 + 0.02 + i * 0.016, -0.05, BAG.H + 0.004], [tx0 + 0.02 + i * 0.016, 0.03, BAG.H + 0.004], G1, (i % 3 ? 0.004 : 0.008) * k.u))}
      </g>}
    </g>
  );
};
const bagBox = (pose: BagPose): { a: P3; b: P3 } => {
  const f = bagMap(pose), ps = box8([-BAG.L / 2 - 0.03, -BAG.W / 2, 0], [BAG.L / 2, BAG.W / 2 + 0.05, BAG.H], f).flat();
  return { a: [0, 1, 2].map((i) => Math.min(...ps.map((p) => p[i]))) as unknown as P3, b: [0, 1, 2].map((i) => Math.max(...ps.map((p) => p[i]))) as unknown as P3 };
};

// ------------------------------------------------------------------------------------------------------------------------------- people
/** A person of this video (a billboard: iso keeps verticals vertical): trousers and shoes, a top with sleeves, a neck, an oval head with ears and their
    own hair (a crop, a side part, a bun or a hijab); extras by role: a lanyard with a badge (the counter staff), a backpack (the viewer), a hi-vis vest
    with a silver band (the sorter crew). `walk` swings the legs and arms. */
type Role = "staf" | "penumpang" | "kru" | "biasa";
const Person: React.FC<{ k: Kit; at: P3; n: number; role?: Role; walk?: number; op?: number; face?: 1 | -1; hijab?: boolean; arms?: "down" | "type" | "lift" }> = ({ k, at, n, role = "biasa", walk, op = 1, face = 1, hijab, arms = "down" }) => {
  const w = React.useContext(LineCtx), u = k.u, [x, y] = k.P(...at);
  const s = 0.94 + 0.12 * (((n * 7) % 5) / 4), U = u * s;
  const top = role === "kru" ? TOPS[(n * 3) % TOPS.length] : TOPS[n % TOPS.length], leg = LEGS[(n * 5 + 2) % LEGS.length];
  const skin = SKIN[n % 2][(n * 3) % 2], hair = [G1, ISO.soil[2], darker(ISO.soil[2], 0.6)][n % 3];
  const sw = walk === undefined ? 0 : Math.sin(walk) * 0.1 * U;
  const Y = (m: number) => y - m * U;
  const armEnd = (sd: number): P2 => arms === "type" ? [x + face * 0.2 * U + sd * 0.06 * U, Y(1.0)] : arms === "lift" ? [x + sd * 0.2 * U, Y(1.5)] : [x + sd * 0.25 * U - sd * sw * 0.6, Y(0.86)];
  return (
    <g opacity={op}>
      <ellipse cx={x} cy={y} rx={0.26 * u} ry={0.12 * u} fill={BLACK} opacity={0.16} />
      {role === "penumpang" && <rect x={x - face * 0.26 * U - 0.13 * U} y={Y(1.42)} width={0.26 * U} height={0.4 * U} rx={0.06 * U} fill={fillOf(ISO.grass[1])} stroke={lineOf(ISO.grass[1])} strokeWidth={w} />}
      {[-1, 1].map((sd) => <rect key={sd} x={x + sd * 0.09 * U - 0.065 * U + sd * sw} y={Y(0.82)} width={0.13 * U} height={0.78 * U} rx={0.05 * U} fill={leg} />)}
      {[-1, 1].map((sd) => <rect key={`s${sd}`} x={x + sd * 0.09 * U - 0.07 * U + sd * sw + face * 0.03 * U} y={y - 0.07 * U} width={0.15 * U} height={0.07 * U} rx={0.03 * U} fill={G1} />)}
      <path d={`M ${x - 0.21 * U} ${Y(0.78)} L ${x - 0.24 * U} ${Y(1.38)} Q ${x - 0.2 * U} ${Y(1.46)} ${x} ${Y(1.47)} Q ${x + 0.2 * U} ${Y(1.46)} ${x + 0.24 * U} ${Y(1.38)} L ${x + 0.21 * U} ${Y(0.78)} Z`} fill={fillOf(top)} stroke={lineOf(top)} strokeWidth={w} />
      {role === "kru" && <g>
        <path d={`M ${x - 0.2 * U} ${Y(0.8)} L ${x - 0.22 * U} ${Y(1.36)} L ${x - 0.08 * U} ${Y(1.44)} L ${x - 0.06 * U} ${Y(0.8)} Z M ${x + 0.2 * U} ${Y(0.8)} L ${x + 0.22 * U} ${Y(1.36)} L ${x + 0.08 * U} ${Y(1.44)} L ${x + 0.06 * U} ${Y(0.8)} Z`} fill={fillOf(VEST)} stroke={lineOf(VEST)} strokeWidth={w} />
        <rect x={x - 0.21 * U} y={Y(1.0)} width={0.42 * U} height={0.05 * U} fill={G4} />
      </g>}
      {role === "staf" && <g>
        <path d={`M ${x - 0.07 * U} ${Y(1.45)} L ${x} ${Y(1.12)} L ${x + 0.07 * U} ${Y(1.45)}`} fill="none" stroke={ISO.water[2]} strokeWidth={0.025 * U} />
        <rect x={x - 0.05 * U} y={Y(1.13)} width={0.1 * U} height={0.13 * U} rx={0.015 * U} fill={WHITE} stroke={G3} strokeWidth={w} />
      </g>}
      {role === "penumpang" && [-1, 1].map((sd) => <line key={`b${sd}`} x1={x + sd * 0.12 * U} y1={Y(1.44)} x2={x + sd * 0.14 * U} y2={Y(1.06)} stroke={darker(ISO.grass[1], 0.6)} strokeWidth={0.04 * U} />)}
      {[-1, 1].map((sd) => { const e = armEnd(sd); return <g key={`a${sd}`}>
        <line x1={x + sd * 0.23 * U} y1={Y(1.36)} x2={e[0]} y2={e[1]} stroke={darker(top, 0.82)} strokeWidth={0.1 * U} strokeLinecap="round" />
        <circle cx={e[0]} cy={e[1]} r={0.05 * U} fill={skin} />
      </g>; })}
      <rect x={x - 0.045 * U} y={Y(1.56)} width={0.09 * U} height={0.12 * U} fill={darker(skin, 0.85)} />
      {hijab
        ? <path d={`M ${x - 0.17 * U} ${Y(1.42)} Q ${x - 0.2 * U} ${Y(1.86)} ${x} ${Y(1.86)} Q ${x + 0.2 * U} ${Y(1.86)} ${x + 0.17 * U} ${Y(1.42)} Q ${x} ${Y(1.36)} ${x - 0.17 * U} ${Y(1.42)} Z`} fill={fillOf(ISO.water[1])} stroke={lineOf(ISO.water[1])} strokeWidth={w} />
        : [-1, 1].map((sd) => <ellipse key={`e${sd}`} cx={x + sd * 0.13 * U} cy={Y(1.64)} rx={0.03 * U} ry={0.045 * U} fill={darker(skin, 0.9)} />)}
      <ellipse cx={x} cy={Y(1.66)} rx={0.125 * U} ry={0.15 * U} fill={fillOf(skin)} stroke={lineOf(skin)} strokeWidth={w} />
      {!hijab && (n % 4 === 0
        ? <path d={`M ${x - 0.13 * U} ${Y(1.66)} Q ${x - 0.13 * U} ${Y(1.83)} ${x} ${Y(1.83)} Q ${x + 0.13 * U} ${Y(1.83)} ${x + 0.13 * U} ${Y(1.66)} Q ${x} ${Y(1.74)} ${x - 0.13 * U} ${Y(1.66)} Z`} fill={hair} />
        : n % 4 === 1
          ? <path d={`M ${x - 0.13 * U} ${Y(1.62)} Q ${x - 0.14 * U} ${Y(1.84)} ${x + 0.02 * U} ${Y(1.83)} Q ${x + 0.15 * U} ${Y(1.8)} ${x + 0.13 * U} ${Y(1.68)} L ${x - 0.02 * U} ${Y(1.74)} Z`} fill={hair} />
          : n % 4 === 2
            ? <g><path d={`M ${x - 0.13 * U} ${Y(1.64)} Q ${x} ${Y(1.86)} ${x + 0.13 * U} ${Y(1.64)} Q ${x} ${Y(1.74)} ${x - 0.13 * U} ${Y(1.64)} Z`} fill={hair} /><circle cx={x - face * 0.08 * U} cy={Y(1.86)} r={0.06 * U} fill={hair} /></g>
            : <path d={`M ${x - 0.135 * U} ${Y(1.6)} L ${x - 0.12 * U} ${Y(1.8)} Q ${x} ${Y(1.87)} ${x + 0.12 * U} ${Y(1.8)} L ${x + 0.135 * U} ${Y(1.6)} L ${x + 0.1 * U} ${Y(1.72)} L ${x - 0.1 * U} ${Y(1.72)} Z`} fill={hair} />)}
      {hijab && <ellipse cx={x} cy={Y(1.64)} rx={0.1 * U} ry={0.12 * U} fill={fillOf(skin)} />}
      {[-1, 1].map((sd) => <circle key={`i${sd}`} cx={x + sd * 0.045 * U + face * 0.02 * U} cy={Y(1.66)} r={0.014 * U} fill={G1} />)}
    </g>
  );
};
const personBox = (x: number, y: number, z = 0): { a: P3; b: P3 } => ({ a: [x - 0.25, y - 0.25, z], b: [x + 0.25, y + 0.25, z + 1.8] });

// ------------------------------------------------------------------------------------------------------------------------------- ordering
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const Ordered: React.FC<{ things: Thing[]; k: Kit; sw?: number }> = ({ things, k, sw = 1 }) => <>{isoOrder(things).map((x) => {
  // the contact shadow: the footprint, pushed toward the lower right and blurred, under what stands on the floor
  const shade = Math.abs(x.a[2]) < 0.01 && !/orang|jalan|lantai|dinding|lajur|rangka/.test(x.id);
  return <React.Fragment key={x.id}>
    {shade && <polygon points={k.flat(x.a[0] + 0.12, x.a[1] + 0.04, x.b[0] + 0.25, x.b[1] + 0.18, 0.002)} fill={BLACK} opacity={0.2 * sw} filter="url(#lembut)" />}
    {x.node}
  </React.Fragment>;
})}</>;
const fade = (sw: number, node: React.ReactNode) => sw >= 0.999 ? node : <g opacity={sw}>{node}</g>;

// ------------------------------------------------------------------------------------------------------------------------------- place 1: the check-in hall
const Konter: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.konter, P = k.P, w = React.useContext(LineCtx), m = Pl.m;
  const things: Thing[] = [];
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  // the wall behind the counters, its openings with rubber flaps, the counter numbers over each
  add("dinding", [-14, WALL_Y - 0.25, 0], [16, WALL_Y, 3.6], <g>
    <k.Box a={[-14, WALL_Y - 0.25, 0]} b={[16, WALL_Y, 3.6]} tones={ISO.wall} />
    <polygon points={ptsAttr([P(-14, WALL_Y + 0.001, 2.5), P(16, WALL_Y + 0.001, 2.5), P(16, WALL_Y + 0.001, 3.0), P(-14, WALL_Y + 0.001, 3.0)])} fill={fillOf(NAVYT[1])} />
    {[-2, -1, 0, 1, 2, 3].map((c) => { const ox = c * COUNTER_GAP; return <g key={c}>
      <polygon points={ptsAttr([P(ox + SCALE.x0, WALL_Y + 0.002, 0.25), P(ox + SCALE.x1, WALL_Y + 0.002, 0.25), P(ox + SCALE.x1, WALL_Y + 0.002, 1.05), P(ox + SCALE.x0, WALL_Y + 0.002, 1.05)])} fill={G1} />
      {Array.from({ length: 6 }, (_, i) => { const x0 = ox + SCALE.x0 + 0.02 + i * 0.13; return <polygon key={i} points={ptsAttr([P(x0, WALL_Y + 0.004, SCALE.z + 0.05), P(x0 + 0.115, WALL_Y + 0.004, SCALE.z + 0.05), P(x0 + 0.115, WALL_Y + 0.004, 1.03), P(x0, WALL_Y + 0.004, 1.03)])} fill={G2} opacity={0.85} />; })}
      <text transform={`matrix(0.866,0.5,0,1,${P(ox + 0.1, WALL_Y + 0.003, 2.6)[0]},${P(ox + 0.1, WALL_Y + 0.003, 2.6)[1]})`} fontSize={0.34 * k.u} fill={WHITE} style={bold}>{12 + c}</text>
    </g>; })}
  </g>);
  // the counters: the agent's desk with its screen and label printer, the weighing belt, the agent behind
  [-2, -1, 0, 1, 2, 3].forEach((c) => {
    const ox = c * COUNTER_GAP;
    add(`meja${c}`, [ox - 1.3, DESK.y0, 0], [ox + 0.45, DESK.y1, DESK.z + 0.45], <g>
      <k.Box a={[ox - 1.3, DESK.y0, 0]} b={[ox + 0.45, DESK.y1, DESK.z]} tones={WHITET} />
      <polygon points={ptsAttr([P(ox - 1.25, DESK.y1 + 0.001, 0.12), P(ox + 0.4, DESK.y1 + 0.001, 0.12), P(ox + 0.4, DESK.y1 + 0.001, 0.75), P(ox - 1.25, DESK.y1 + 0.001, 0.75)])} fill={fillOf(ISO.water[2])} />
      <k.Box a={[ox - 0.9, DESK.y0 + 0.1, DESK.z]} b={[ox - 0.86, DESK.y0 + 0.45, DESK.z + 0.38]} tones={NAVYT} />
      <k.Box a={[ox + 0.05, DESK.y0 + 0.15, DESK.z]} b={[ox + 0.4, DESK.y0 + 0.45, DESK.z + 0.18]} tones={ISO.stone} />
    </g>);
    add(`timbangan${c}`, [ox + SCALE.x0, SCALE.y0, 0], [ox + SCALE.x1, SCALE.y1, SCALE.z], <g>
      <k.Box a={[ox + SCALE.x0, SCALE.y0, 0]} b={[ox + SCALE.x1, SCALE.y1, SCALE.z]} tones={ISO.metal} />
      <polygon points={k.flat(ox + SCALE.x0 + 0.05, SCALE.y0, ox + SCALE.x1 - 0.05, SCALE.y1 - 0.05, SCALE.z + 0.001)} fill={G1} />
      {Array.from({ length: 12 }, (_, i) => { const yy = SCALE.y0 + ((i * 0.3 + (c === 0 && t > m.urut ? (t - m.urut) * 0.9 : 0)) % 3.3); return <React.Fragment key={i}>{seg(k, [ox + SCALE.x0 + 0.05, yy, SCALE.z + 0.002], [ox + SCALE.x1 - 0.05, yy, SCALE.z + 0.002], G2, 0.012 * k.u)}</React.Fragment>; })}
    </g>);
    add(`orang-staf${c}`, personBox(ox - 0.45, -1.55).a, personBox(ox - 0.45, -1.55).b, <Person k={k} at={[ox - 0.45, -1.55, 0]} n={c + 11} role="staf" hijab={c === 0 || c === 2} arms={c === 0 && t > m.labelW - 0.3 && t < m.bergaris + 0.6 ? "type" : "down"} />);
    if (c !== 0) {
      add(`orang-pax${c}`, personBox(ox + 1.75, 1.25).a, personBox(ox + 1.75, 1.25).b, <Person k={k} at={[ox + 1.75, 1.25, 0]} n={c + 3} face={-1} />);
      const pb = { at: [ox + 0.85, BAG_SCALE, SCALE.z] as P3, up: true };
      add(`koper-pax${c}`, bagBox(pb).a, bagBox(pb).b, <Suitcase k={k} pose={pb} tones={GREYS[(c + 7) % GREYS.length]} />, [`timbangan${c}`]);
    }
  });
  // the viewer and their suitcase
  add("orang-kamu", personBox(PAX[0], PAX[1]).a, personBox(PAX[0], PAX[1]).b, <Person k={k} at={[PAX[0], PAX[1], 0]} n={1} role="penumpang" face={-1} arms={t > m.kopermuL - 0.3 && t < m.kopermuL + 0.6 ? "lift" : "down"} />);
  const kb = Pl.konterBag(t);
  if (kb.at[1] > WALL_Y + 0.05) {
    const pose = { at: kb.at, up: true };
    add("koper-kamu", bagBox(pose).a, bagBox(pose).b, <g>
      <Suitcase k={k} pose={pose} tones={HERO} tagOut />
      {kb.tag > 0.01 && <g opacity={kb.tag}>
        {seg(k, [kb.at[0], kb.at[1] + BAG.W / 2, kb.at[2] + BAG.L - 0.02], [kb.at[0] - 0.02, kb.at[1] + BAG.W / 2 + 0.01, kb.at[2] + BAG.L - 0.12], G2, 0.012 * k.u)}
        <polygon points={ptsAttr([P(kb.at[0] - 0.09, kb.at[1] + BAG.W / 2 + 0.012, kb.at[2] + BAG.L - 0.12), P(kb.at[0] + 0.05, kb.at[1] + BAG.W / 2 + 0.012, kb.at[2] + BAG.L - 0.12), P(kb.at[0] + 0.05, kb.at[1] + BAG.W / 2 + 0.012, kb.at[2] + BAG.L - 0.42), P(kb.at[0] - 0.09, kb.at[1] + BAG.W / 2 + 0.012, kb.at[2] + BAG.L - 0.42)])} fill={WHITE} stroke={G3} strokeWidth={w} />
        {Array.from({ length: 7 }, (_, i) => seg(k, [kb.at[0] - 0.07 + i * 0.018, kb.at[1] + BAG.W / 2 + 0.013, kb.at[2] + BAG.L - 0.2], [kb.at[0] - 0.07 + i * 0.018, kb.at[1] + BAG.W / 2 + 0.013, kb.at[2] + BAG.L - 0.34], G1, (i % 2 ? 0.006 : 0.012) * k.u))}
      </g>}
    </g>, kb.on === "floor" ? [] : ["timbangan0", "dinding"]);   // the belt carries it through the flaps in the wall
  }
  // the printed label sliding out of the printer on "label"
  const pr = clamp01((t - m.labelW) / 0.5) * (t < m.bergaris + 0.1 ? 1 : 0);
  // the queue behind a floor line, a passenger with a trolley, walkers across the hall, the departures screen, the columns
  [[-4.3, 3.4], [-3.2, 3.4], [-2.1, 3.4], [-1.0, 3.4], [5.0, 3.6], [6.1, 3.6]].forEach(([x, y], i) => {
    add(`orang-antre${i}`, personBox(x, y).a, personBox(x, y).b, <Person k={k} at={[x, y, 0]} n={i + 20} face={i % 2 ? 1 : -1} />);
    const pb = { at: [x + 0.42, y - 0.05, 0] as P3, up: true };
    if (i % 2 === 0) add(`koper-antre${i}`, bagBox(pb).a, bagBox(pb).b, <Suitcase k={k} pose={pb} tones={GREYS[i % GREYS.length]} />);
  });
  [[5.6, 1, -12], [5.6, 1, 6], [6.6, -1, -4], [6.6, -1, 14], [7.6, 1, 2]].forEach(([y, dir, x0], i) => {
    const x = Pl.walker(x0, dir as 1 | -1, t, 16);
    add(`jalan${i}`, personBox(x, y).a, personBox(x, y).b, <Person k={k} at={[x, y, 0]} n={i + 30} walk={(t * TAU * Math.round(1.2 * Pl.total)) / Pl.total + i} face={dir as 1 | -1} />);
    if (i === 1) { const tx = x + (dir as number) * 0.75; add("troli", [tx - 0.35, y - 0.3, 0], [tx + 0.35, y + 0.3, 1.0], <g>
      <k.Box a={[tx - 0.35, y - 0.3, 0.15]} b={[tx + 0.35, y + 0.3, 0.2]} tones={ISO.metal} />
      <k.Box a={[tx - 0.3, y - 0.25, 0.2]} b={[tx + 0.3, y + 0.25, 0.48]} tones={GREYS[2]} />
      <k.Box a={[tx - 0.26, y - 0.22, 0.48]} b={[tx + 0.2, y + 0.18, 0.72]} tones={GREYS[0]} />
      {[-1, 1].map((sd) => <React.Fragment key={sd}>{seg(k, [tx - 0.35, y + sd * 0.28, 0.2], [tx - 0.35, y + sd * 0.28, 1.0], ISO.metal[2], 0.03 * k.u)}</React.Fragment>)}
    </g>); }
  });
  add("layar", [-7.2, 1.8, 0], [-5.6, 2.0, 2.6], <g>
    <k.Box a={[-6.5, 1.85, 0]} b={[-6.3, 1.95, 1.4]} tones={ISO.metal} />
    <k.Box a={[-7.2, 1.8, 1.4]} b={[-5.6, 2.0, 2.6]} tones={NAVYT} />
    {Array.from({ length: 6 }, (_, i) => seg(k, [-7.05, 2.001, 2.45 - i * 0.17], [-6.0 + (i % 3) * 0.12, 2.001, 2.45 - i * 0.17], i === 2 ? G4 : G3, 0.05 * k.u, 0.8))}
  </g>);
  [[-9.5, 4.2], [9.8, 4.6]].forEach(([x, y], i) => add(`tiang${i}`, [x, y, 0], [x + 0.7, y + 0.7, 4.5], <k.Box a={[x, y, 0]} b={[x + 0.7, y + 0.7, 4.5]} tones={ISO.wall} />));
  return (
    <g>
      <polygon points={k.flat(-30, WALL_Y, 30, 30, 0)} fill={fillOf(ISO.floor[1])} />
      {Array.from({ length: 30 }, (_, i) => <React.Fragment key={i}>{seg(k, [-14 + i * 1.2, WALL_Y, 0.001], [-14 + i * 1.2, 30, 0.001], ISO.floor[2], 0.02 * k.u, 0.35)}{seg(k, [-30, WALL_Y + i * 1.2, 0.001], [30, WALL_Y + i * 1.2, 0.001], ISO.floor[2], 0.02 * k.u, 0.35)}</React.Fragment>)}
      {seg(k, [-4.2, 2.7, 0.002], [0.4, 2.7, 0.002], WHITE, 0.06 * k.u, 0.8)}
      <Ordered things={things} k={k} />
      {pr > 0 && <polygon points={ptsAttr([P(0.2, DESK.y0 + 0.3, DESK.z + 0.18), P(0.3, DESK.y0 + 0.3, DESK.z + 0.18), P(0.3, DESK.y0 + 0.3 + 0.35 * pr, DESK.z + 0.19), P(0.2, DESK.y0 + 0.3 + 0.35 * pr, DESK.z + 0.19)])} fill={WHITE} stroke={G3} strokeWidth={w} />}
    </g>
  );
};
const BAG_SCALE = -0.05;

// ------------------------------------------------------------------------------------------------------------------------------- place 2: the scanner tunnel
const Pindai: React.FC<{ t: number; Pl: Plan }> = ({ t, Pl }) => {
  const k = K.pindai, P = k.P, w = React.useContext(LineCtx);
  const things: Thing[] = [];
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  const G = 0.12, bz = BELT.z;
  add("dinding-ujung", [TUNNEL_WALL_X - 0.2, -3, 0], [TUNNEL_WALL_X, 3, 3.2], <g>
    <k.Box a={[TUNNEL_WALL_X - 0.2, -3, 0]} b={[TUNNEL_WALL_X, 3, 3.2]} tones={ISO.wall} />
    <polygon points={ptsAttr([P(TUNNEL_WALL_X + 0.001, -0.55, bz), P(TUNNEL_WALL_X + 0.001, 0.55, bz), P(TUNNEL_WALL_X + 0.001, 0.55, 1.5), P(TUNNEL_WALL_X + 0.001, -0.55, 1.5)])} fill={G1} />
    {Array.from({ length: 8 }, (_, i) => { const y0 = -0.53 + i * 0.135; return <polygon key={i} points={ptsAttr([P(TUNNEL_WALL_X + 0.003, y0, bz + 0.3), P(TUNNEL_WALL_X + 0.003, y0 + 0.12, bz + 0.3), P(TUNNEL_WALL_X + 0.003, y0 + 0.12, 1.48), P(TUNNEL_WALL_X + 0.003, y0, 1.48)])} fill={G2} opacity={0.85} />; })}
  </g>);
  add("dinding-belakang", [TUNNEL_WALL_X, -3.2, 0], [12, -3, 3.2], <g>
    <k.Box a={[TUNNEL_WALL_X, -3.2, 0]} b={[12, -3, 3.2]} tones={ISO.wall} />
    {[2.5, 2.75].map((z, i) => seg(k, [TUNNEL_WALL_X, -2.95, z], [12, -2.95, z], i ? ISO.metal[1] : ISO.water[2], 0.08 * k.u))}
  </g>);
  add("ban-a", [TUNNEL_WALL_X, BELT.y0, 0], [-G, BELT.y1, bz], <g><k.Box a={[TUNNEL_WALL_X, BELT.y0, 0]} b={[-G, BELT.y1, bz]} tones={ISO.metal} /><polygon points={k.flat(TUNNEL_WALL_X, BELT.y0 + 0.04, -G, BELT.y1 - 0.04, bz + 0.001)} fill={G1} /></g>);
  add("ban-b", [G, BELT.y0, 0], [12, BELT.y1, bz], <g><k.Box a={[G, BELT.y0, 0]} b={[12, BELT.y1, bz]} tones={ISO.metal} /><polygon points={k.flat(G, BELT.y0 + 0.04, 12, BELT.y1 - 0.04, bz + 0.001)} fill={G1} /></g>);
  // the arch: two posts, a beam, the far cover; the readers (top, far side, near side, under the gap)
  add("tiang-jauh", [ARCH.x0, ARCH.y0, 0], [ARCH.x1, ARCH.y0 + ARCH.post, ARCH.z - 0.14], <k.Box a={[ARCH.x0, ARCH.y0, 0]} b={[ARCH.x1, ARCH.y0 + ARCH.post, ARCH.z - 0.14]} tones={WHITET} />);
  add("tiang-dekat", [ARCH.x0, ARCH.y1 - ARCH.post, 0], [ARCH.x1, ARCH.y1, ARCH.z - 0.14], <g>
    <k.Box a={[ARCH.x0, ARCH.y1 - ARCH.post, 0]} b={[ARCH.x1, ARCH.y1, ARCH.z - 0.14]} tones={WHITET} />
    <polyline points={ptsAttr([P(ARCH.x0, ARCH.y1, ARCH.z - 0.14), P(ARCH.x1, ARCH.y1, ARCH.z - 0.14)])} fill="none" stroke={G2} strokeWidth={2 * w} strokeDasharray={`${10 * w} ${8 * w}`} />
  </g>);
  add("balok", [ARCH.x0, ARCH.y0, ARCH.z - 0.14], [ARCH.x1, ARCH.y1, ARCH.z], <k.Box a={[ARCH.x0, ARCH.y0, ARCH.z - 0.14]} b={[ARCH.x1, ARCH.y1, ARCH.z]} tones={WHITET} />);
  const readers: { id: string; a: P3; b: P3; eye: P3 }[] = [
    { id: "baca-atas", a: [-0.14, -0.14, ARCH.z - 0.3], b: [0.14, 0.14, ARCH.z - 0.14], eye: [0, 0, ARCH.z - 0.3] },
    { id: "baca-jauh", a: [-0.12, ARCH.y0 + ARCH.post, 1.0], b: [0.12, ARCH.y0 + ARCH.post + 0.12, 1.3], eye: [0, ARCH.y0 + ARCH.post + 0.12, 1.15] },
    { id: "baca-dekat", a: [-0.12, ARCH.y1 - ARCH.post - 0.12, 1.0], b: [0.12, ARCH.y1 - ARCH.post, 1.3], eye: [0, ARCH.y1 - ARCH.post - 0.12, 1.15] },
    { id: "baca-bawah", a: [-0.1, -0.15, 0.22], b: [0.1, 0.15, 0.42], eye: [0, 0, 0.42] },
  ];
  readers.forEach((r) => add(r.id, r.a, r.b, <g><k.Box a={r.a} b={r.b} tones={NAVYT} /><circle cx={P(...r.eye)[0]} cy={P(...r.eye)[1]} r={0.03 * k.u} fill={Pl.scan(t) > 0.05 ? YELLOW : G2} stroke={G1} strokeWidth={w} /></g>));
  // the bags on the belt: the viewer's and grey ones before and after it
  for (let i = -3; i <= 3; i++) {
    const x = Pl.pindaiX(t) + i * 1.35;
    if (x < TUNNEL_WALL_X + 0.2 || x > 11) continue;
    const pose = { at: [x, i === 0 ? 0.02 : (i % 2) * 0.08, bz] as P3 };
    add(`koper${i}`, bagBox(pose).a, bagBox(pose).b, <Suitcase k={k} pose={pose} tones={i === 0 ? HERO : GREYS[(i + 10) % GREYS.length]} />, ["dinding-ujung"]);   // it comes through the flaps in the wall
  }
  // the technician at the screen console, and a colleague walking past
  add("konsol", [2.4, -2.9, 0], [3.4, -2.4, 1.5], <g>
    <k.Box a={[2.4, -2.9, 0]} b={[3.4, -2.4, 1.0]} tones={NAVYT} />
    <k.Box a={[2.5, -2.85, 1.0]} b={[3.3, -2.8, 1.5]} tones={NAVYT} />
    <polygon points={ptsAttr([P(2.55, -2.799, 1.05), P(3.25, -2.799, 1.05), P(3.25, -2.799, 1.45), P(2.55, -2.799, 1.45)])} fill={fillOf(ISO.water[1])} />
  </g>);
  add("orang-teknisi", personBox(2.9, -1.9).a, personBox(2.9, -1.9).b, <Person k={k} at={[2.9, -1.9, 0]} n={41} role="kru" face={-1} arms="type" />);
  // a colleague walking past, between the end wall and the far end of the room, fading in and out at the two ends of the walk
  const wx = 5 + Pl.walker(0, 1, t, 7), wop = clamp01((wx + 2) / 0.8) * clamp01((12 - wx) / 0.8);
  add("jalan-p", personBox(wx, 1.6).a, personBox(wx, 1.6).b, <Person k={k} at={[wx, 1.6, 0]} n={42} role="kru" op={wop} walk={(t * TAU * Math.round(1.1 * Pl.total)) / Pl.total} />);
  // the readers' light on the bag in the arch (yellow is the reading light): a fan from each reader's eye to the bag's faces
  const sc = Pl.scan(t), hx = Pl.pindaiX(t);
  const fan = (eye: P3, ps: P3[]) => <polygon points={ptsAttr([P(...eye), ...ps.map((p) => P(...p))])} fill={YELLOW} opacity={0.4 * sc} stroke={YELLOW} strokeWidth={2 * w} strokeOpacity={0.8 * sc} />;
  const top = bz + BAG.H;
  return (
    <g>
      <polygon points={k.flat(TUNNEL_WALL_X, -3, 30, 30, 0)} fill={G4} />
      {Array.from({ length: 12 }, (_, i) => seg(k, [TUNNEL_WALL_X + i * 1.5, -3, 0.001], [TUNNEL_WALL_X + i * 1.5, 30, 0.001], G3, 0.008 * k.u, 0.6))}
      {seg(k, [TUNNEL_WALL_X, 1.25, 0.002], [12, 1.25, 0.002], WHITE, 0.03 * k.u, 0.7)}
      <Ordered things={things} k={k} />
      {sc > 0.01 && <g>
        {fan(readers[0].eye, [[hx - 0.35, -0.23, top], [hx + 0.35, -0.23, top], [hx + 0.35, 0.23, top]])}
        {fan(readers[2].eye, [[hx - 0.35, 0.25, bz], [hx + 0.35, 0.25, bz], [hx + 0.35, 0.25, top]])}
        {fan(readers[3].eye, [[hx - 0.2, -0.2, bz], [hx + 0.2, 0.2, bz]])}
      </g>}
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- place 3: the sorter hall
/** a tray of the sorter: a shallow blue dish on its carriage, tilted by `tilt` about the run's axis */
const Tray: React.FC<{ k: Kit; x: number; tilt: number }> = ({ k, x, tilt }) => {
  const f = (p: P3) => rotX(p, tilt, 0, TZ);
  const L2 = TRAY.L / 2, W2 = TRAY.W / 2;
  const w = React.useContext(LineCtx);
  return <g>
    <k.Box a={[x - 0.3, -0.25, TZ - 0.1]} b={[x + 0.3, 0.25, TZ]} tones={ISO.dark} />
    <Polys polys={solid(box8([x - L2, -W2, TZ], [x + L2, W2, TZ + TRAY.T], f), k.u, k.o)} tones={TRAYT} />
    <polygon points={ptsAttr([[x - L2 + 0.08, -W2 + 0.08], [x + L2 - 0.08, -W2 + 0.08], [x + L2 - 0.08, W2 - 0.08], [x - L2 + 0.08, W2 - 0.08]].map(([a, b]) => k.P(...f([a, b, TZ + TRAY.T + 0.001]))))} fill={darker(TRAYT[0], 0.92)} stroke={lighter(TRAYT[0], 0.4)} strokeWidth={w} />
  </g>;
};
const trayBox = (x: number, tilt: number): { a: P3; b: P3 } => {
  const ps = box8([x - TRAY.L / 2, -TRAY.W / 2, TZ - 0.1], [x + TRAY.L / 2, TRAY.W / 2, TZ + TRAY.T], (p) => rotX(p, tilt, 0, TZ)).flat();
  return { a: [x - TRAY.L / 2, Math.min(...ps.map((p) => p[1])), Math.min(TZ - 0.1, ...ps.map((p) => p[2]))], b: [x + TRAY.L / 2, Math.max(...ps.map((p) => p[1])), Math.max(...ps.map((p) => p[2]))] };
};
const ALL_TRAYS = Array.from({ length: N_TRAY }, (_, i) => `nampan${i}`);
const TRAY_WITH = ["rangka", "luncur-meja", ...Array.from({ length: 12 }, (_, q) => `luncur${q + 1}`)];
/** which trays carry a grey bag (the viewer's and the unread one are drawn on their own) */
const greyOn = (i: number, J: number, R: number) => i !== J && i !== R && (i * 37) % 7 < 3;

const Sortir: React.FC<{ t: number; Pl: Plan; sw: number }> = ({ t, Pl, sw }) => {
  const k = K.sortir, P = k.P, w = React.useContext(LineCtx), m = Pl.m;
  const things: Thing[] = [];
  const cam = Pl.cam(t), cx = ((cam.x - PLACE.sortir - ORIGIN.sortir[0]) / (UNIT.sortir * 0.866) + (cam.y - ORIGIN.sortir[1]) / (UNIT.sortir * 0.5)) / 2;
  const span = 12 + 18 / cam.zoom, near = (x: number) => Math.abs(x - cx) < span;
  const add = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node: fade(sw, node), with: wi });
  const hero = (id: string, a: P3, b: P3, node: React.ReactNode, wi?: readonly string[]) => things.push({ id, a, b, node, with: wi });
  // the run's frame, its legs every 3 m
  add("rangka", [-RUN, -TRAY.W / 2, TZ - 0.42], [RUN, TRAY.W / 2, TZ - 0.1], <g>
    <k.Box a={[-RUN, -TRAY.W / 2, TZ - 0.42]} b={[RUN, TRAY.W / 2, TZ - 0.1]} tones={ISO.metal} />
  </g>);
  for (let x = Math.ceil((cx - span) / 3) * 3; x < cx + span; x += 3) if (Math.abs(x) < RUN) add(`kaki${x}`, [x - 0.08, -0.4, 0], [x + 0.08, 0.4, TZ - 0.42], <k.Box a={[x - 0.08, -0.4, 0]} b={[x + 0.08, 0.4, TZ - 0.42]} tones={ISO.metal} />);
  // the side chute to the desk where a person keys in the labels the tunnel could not read
  const XM = Pl.XM;
  add("luncur-meja", [XM - 0.7, MES_Y + 0.9, 0], [XM + 0.7, -TRAY.W / 2, TZ - 0.1], <g>
    <Polys polys={solid(prism([[-TRAY.W / 2, TZ - 0.1], [MES_Y + 0.9, 0.78], [MES_Y + 0.9, 0.7], [-TRAY.W / 2, TZ - 0.18]], XM - 0.7, XM + 0.7, (a, v, z) => [v, a, z]), k.u, k.o)} tones={ISO.metal} />
  </g>);
  // the unread bag once it leaves its tray: on the far side, so it is added before the trays and the trays passing in front of it cover it; it lists
  // every tray (which tray passes depends on the voice's timing, so the render's own timing may differ from the stills: DESIGN-iso 12)
  const nr = Pl.noRead(t);
  if (nr && !nr.tray && near(nr.at[0])) {
    const pose = { at: nr.at, slope: -0.35 };
    add("koper-gagal", bagBox(pose).a, bagBox(pose).b, <Suitcase k={k} pose={pose} tones={ISO.sand} tag={0} />, ["luncur-meja", "rangka", "meja-kode", ...ALL_TRAYS]);
  }
  // the trays and their bags
  for (let i = 0; i < N_TRAY; i++) {
    const x = Pl.trayX(i, t);
    if (!near(x)) continue;
    const tilt = Pl.trayTilt(t, i), tb = trayBox(x, tilt), isHero = i === Pl.J;
    (isHero ? hero : add)(`nampan${i}`, tb.a, tb.b, <Tray k={k} x={x} tilt={tilt} />, TRAY_WITH);   // a tilted tray pours over a chute's lip
    if (greyOn(i, Pl.J, Pl.R)) { const pose = { at: [x + ((i * 13) % 5 - 2) * 0.05, ((i * 7) % 3 - 1) * 0.08, TZ + TRAY.T] as P3 }; add(`koper${i}`, bagBox(pose).a, bagBox(pose).b, <Suitcase k={k} pose={pose} tones={GREYS[i % GREYS.length]} />, [`nampan${i}`]); }
  }
  // the chutes down to the dollies, their numbers; a few dollies already hold bags; crew at two of them
  for (let n = 1; n <= 12; n++) {
    const x = Pl.chuteX(n);
    if (!near(x) || Math.abs(x) > RUN - 1) continue;
    const lit = n === 7 ? clamp01((t - m.pas) / 0.2) * (t < m.hasil ? 1 : 0) : 0;
    const prof: [number, number][] = [[CHUTE.y0, CHUTE.zTop], [CHUTE.y1, CHUTE.zEnd], [CHUTE.y1, CHUTE.zEnd - 0.08], [CHUTE.y0, CHUTE.zTop - 0.08]];
    const wall: [number, number][] = [[CHUTE.y0, CHUTE.zTop + 0.14], [CHUTE.y1, CHUTE.zEnd + 0.14], [CHUTE.y1, CHUTE.zEnd], [CHUTE.y0, CHUTE.zTop]];
    add(`luncur${n}`, [x - CHUTE.w / 2, CHUTE.y0, 0], [x + CHUTE.w / 2, CHUTE.y1, CHUTE.zTop + 0.14], <g>
      {[CHUTE.y0 + 0.5, CHUTE.y1 - 0.3].map((yy) => <k.Box key={yy} a={[x - 0.05, yy - 0.05, 0]} b={[x + 0.05, yy + 0.05, CHUTE.zEnd + (CHUTE.zTop - CHUTE.zEnd) * (1 - (yy - CHUTE.y0) / (CHUTE.y1 - CHUTE.y0)) - 0.1]} tones={ISO.metal} />)}
      <Polys polys={solid(prism(prof, x - CHUTE.w / 2, x + CHUTE.w / 2, (a, v, z) => [v, a, z]), k.u, k.o)} tones={ISO.metal} />
      {[-1, 1].map((sd) => <Polys key={sd} polys={solid(prism(wall, x + sd * CHUTE.w / 2 - (sd > 0 ? 0.04 : 0), x + sd * CHUTE.w / 2 + (sd > 0 ? 0 : 0.04), (a, v, z) => [v, a, z]), k.u, k.o)} tones={ISO.metal} />)}
    </g>);
    add(`papan${n}`, [x - 0.3, 0.6, 1.5], [x + 0.3, 0.64, 1.95], <g>
      <k.Box a={[x - 0.3, 0.6, 1.5]} b={[x + 0.3, 0.64, 1.95]} tones={lit > 0.5 ? [YELLOW, YELLOW, YELLOW] : NAVYT} />
      <text transform={`matrix(0.866,0.5,0,1,${P(x - 0.09, 0.641, 1.6)[0]},${P(x - 0.09, 0.641, 1.6)[1]})`} fontSize={0.36 * k.u} fill={lit > 0.5 ? G1 : WHITE} style={bold}>{n}</text>
    </g>);
    add(`troli${n}`, [x - DOLLY.w / 2, DOLLY.y0, 0], [x + DOLLY.w / 2, DOLLY.y1, 1.2], <g>
      {[[DOLLY.y0 + 0.2, -1], [DOLLY.y1 - 0.2, -1], [DOLLY.y0 + 0.2, 1], [DOLLY.y1 - 0.2, 1]].map(([yy, sd], q) => <ellipse key={q} cx={P(x + sd * (DOLLY.w / 2 - 0.15), yy, 0.12)[0]} cy={P(x + sd * (DOLLY.w / 2 - 0.15), yy, 0.12)[1]} rx={0.1 * k.u} ry={0.1 * k.u} fill={G1} />)}
      <k.Box a={[x - DOLLY.w / 2, DOLLY.y0, 0.24]} b={[x + DOLLY.w / 2, DOLLY.y1, DOLLY.z]} tones={NAVYT} />
      <k.Box a={[x - DOLLY.w / 2, DOLLY.y1 - 0.06, DOLLY.z]} b={[x + DOLLY.w / 2, DOLLY.y1, 1.2]} tones={ISO.metal} />
      {(n * 5) % 3 !== 0 && [0, 1].map((q) => { const pose = { at: [x - 0.25 + q * 0.06, DOLLY.y1 - 0.45 - q * 0.02, DOLLY.z + q * BAG.H] as P3 }; return <Suitcase key={q} k={k} pose={pose} tones={GREYS[(n + q * 3) % GREYS.length]} />; })}
    </g>);
  }
  [[6, 6.0], [8, 6.1]].forEach(([n, y], i) => { const x = Pl.chuteX(n) + 0.4; if (near(x)) add(`orang-kru${i}`, personBox(x, y).a, personBox(x, y).b, <Person k={k} at={[x, y, 0]} n={50 + i} role="kru" face={-1} arms={i ? "lift" : "down"} />); });
  // the induction belt from the far side, and the drive unit with its counted wheel and its count
  const XI = Pl.XIr;
  add("induksi", [XI - INDUCT.w / 2, INDUCT.y0, 0], [XI + INDUCT.w / 2, INDUCT.y1, TZ + 0.04], <g>
    {[-6, -4, -2].map((yy) => <k.Box key={yy} a={[XI - 0.35, yy - 0.06, 0]} b={[XI + 0.35, yy + 0.06, TZ - 0.12]} tones={ISO.metal} />)}
    <k.Box a={[XI - INDUCT.w / 2, INDUCT.y0, TZ - 0.12]} b={[XI + INDUCT.w / 2, INDUCT.y1, TZ + 0.04]} tones={ISO.metal} />
    <polygon points={k.flat(XI - INDUCT.w / 2 + 0.06, INDUCT.y0, XI + INDUCT.w / 2 - 0.06, INDUCT.y1, TZ + 0.041)} fill={G1} />
  </g>);
  // the drive unit stands on the near side between two chutes, its counted wheel on the face the camera sees
  const XD = Pl.XD, ang = (Pl.turns(t) / 0.5) * TAU, wc: P3 = [XD, 1.52, 0.6];
  add("penggerak", [XD - 0.7, TRAY.W / 2, 0], [XD + 0.7, 1.5, 1.2], <g>
    <k.Box a={[XD - 0.7, TRAY.W / 2, 0]} b={[XD + 0.7, 1.5, 0.98]} tones={NAVYT} />
    <polygon points={ptsAttr(k.ring(wc, 0.45, [1, 0, 0], [0, 0, 1], 32))} fill={fillOf(ISO.metal[1])} stroke={G1} strokeWidth={w} />
    {[0, 1, 2, 3, 4].map((q) => { const a = ang + (q * TAU) / 5; return <React.Fragment key={q}>{seg(k, wc, [wc[0] + 0.42 * Math.cos(a), wc[1], wc[2] + 0.42 * Math.sin(a)], G1, 0.04 * k.u)}</React.Fragment>; })}
    <polygon points={ptsAttr(k.ring([wc[0], wc[1] + 0.01, wc[2]], 0.08, [1, 0, 0], [0, 0, 1], 16))} fill={YELLOW} stroke={G1} strokeWidth={w} />
    <k.Box a={[XD - 0.5, 1.2, 0.98]} b={[XD + 0.5, 1.35, 1.2]} tones={NAVYT} />
    <polygon points={ptsAttr([P(XD - 0.45, 1.351, 1.0), P(XD + 0.45, 1.351, 1.0), P(XD + 0.45, 1.351, 1.18), P(XD - 0.45, 1.351, 1.18)])} fill={G1} />
    <text transform={`matrix(0.866,0.5,0,1,${P(XD - 0.4, 1.352, 1.04)[0]},${P(XD - 0.4, 1.352, 1.04)[1]})`} fontSize={0.15 * k.u} fill={YELLOW} style={mono}>{String(Math.floor(Pl.turns(t) * 10) % 100000).padStart(5, "0")}</text>
  </g>);
  add("meja-kode", [XM - 1.0, MES_Y - 0.6, 0], [XM + 1.0, MES_Y + 0.6, 1.35], <g>
    <k.Box a={[XM - 1.0, MES_Y - 0.6, 0]} b={[XM + 1.0, MES_Y + 0.6, 0.78]} tones={ISO.metal} />
    <k.Box a={[XM + 0.3, MES_Y - 0.5, 0.78]} b={[XM + 0.36, MES_Y - 0.05, 1.35]} tones={NAVYT} />
    <polygon points={ptsAttr([P(XM + 0.361, MES_Y - 0.47, 0.84), P(XM + 0.361, MES_Y - 0.08, 0.84), P(XM + 0.361, MES_Y - 0.08, 1.3), P(XM + 0.361, MES_Y - 0.47, 1.3)])} fill={fillOf(ISO.water[1])} />
  </g>);
  add("orang-petugas", personBox(XM + 1.3, MES_Y - 0.2).a, personBox(XM + 1.3, MES_Y - 0.2).b, <Person k={k} at={[XM + 1.3, MES_Y - 0.2, 0]} n={53} role="kru" face={-1} arms={t > m.petugas - 0.3 ? "type" : "down"} hijab />);
  // the two bags that leave the run, added after the chutes they slide down (they list them in `with`, so the list order paints them on top)
  if (nr && nr.tray && near(nr.at[0])) {
    const pose = { at: nr.at, tilt: Pl.trayTilt(t, Pl.R) };
    add("koper-gagal", bagBox(pose).a, bagBox(pose).b, <Suitcase k={k} pose={pose} tones={ISO.sand} tag={0} />, ["rangka", "luncur-meja", ...ALL_TRAYS]);
  }
  const b = Pl.bag(t);
  if (b.seen && near(b.at[0])) {
    const pose = b.tray ? { at: b.at, tilt: b.tilt } : { at: b.at, slope: b.slope };
    hero("koper-kamu", bagBox(pose).a, bagBox(pose).b, <Suitcase k={k} pose={pose} tones={HERO} />, ["luncur7", "troli7", "induksi", "rangka", "papan7", "penggerak", ...ALL_TRAYS]);
  }
  // a technician walking the far walkway; the back wall with its high glass band and columns
  [[-7.4, 1, -20], [-7.4, -1, 10], [7.2, 1, 0]].forEach(([y, dir, x0], i) => { const x = Pl.walker(x0, dir as 1 | -1, t, 40); if (near(x)) add(`jalan${i}`, personBox(x, y).a, personBox(x, y).b, <Person k={k} at={[x, y, 0]} n={60 + i} role="kru" walk={(t * TAU * Math.round(1.1 * Pl.total)) / Pl.total + i} face={dir as 1 | -1} />); });
  add("dinding", [-RUN, -10.2, 0], [RUN, -10, 9], <g>
    <k.Box a={[-RUN, -10.2, 0]} b={[RUN, -10, 9]} tones={ISO.wall} />
    <polygon points={ptsAttr([P(-RUN, -9.999, 5.2), P(RUN, -9.999, 5.2), P(RUN, -9.999, 7.6), P(-RUN, -9.999, 7.6)])} fill={fillOf(NAVYT[1])} />
    {Array.from({ length: 40 }, (_, i) => seg(k, [-RUN + i * 3, -9.998, 5.2], [-RUN + i * 3, -9.998, 7.6], ISO.wall[0], 0.12 * k.u, 0.9))}
  </g>);
  return (
    <g>
      <g opacity={sw}>
        <polygon points={k.flat(-RUN - 30, -10, RUN + 30, 40, 0)} fill={G4} />
        {seg(k, [-RUN, -6.9, 0.002], [RUN, -6.9, 0.002], WHITE, 0.06 * k.u, 0.6)}
        {seg(k, [-RUN, -7.9, 0.002], [RUN, -7.9, 0.002], WHITE, 0.06 * k.u, 0.6)}
        {seg(k, [-RUN, 6.9, 0.002], [RUN, 6.9, 0.002], WHITE, 0.06 * k.u, 0.6)}
      </g>
      <Ordered things={things} k={k} sw={sw} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow, inside SAFE; on the hook and back over the last 0.5 s. */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["Cuma", ""], ["", "menghitung"], ["", "jarak"]];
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
/** Behind the hook (B95: the hero's own material): the suitcase's pink shell, its ribs running at the iso angle, low contrast. The ribs slide
    against the ride (the tray moves while the camera rides it), a whole number of 120 px periods over the video so the loop still meets frame 0. */
const ShellBackdrop: React.FC<{ t: number; total: number }> = ({ t, total }) => (
  <g>
    <rect width={W} height={H} fill={darker(HERO[2], 0.62)} />
    {Array.from({ length: 27 }, (_, i) => { const x = -1200 + i * 120 - (((t * Math.round(1.6 * total)) / total) * 120) % 120; return <line key={i} x1={x} y1={0} x2={x + 1100} y2={H * 1.0} stroke={darker(HERO[1], 0.75)} strokeWidth={34} opacity={0.28} />; })}
  </g>
);
/** the label card (place konter): the barcode and its ten digits, the airline code and the serial marked on their words */
const TagCard: React.FC<{ op: number; t: number; Pl: Plan }> = ({ op, t, Pl }) => {
  if (op <= 0.01) return null;
  const x = 110, y = 470, w = 860, h = 360, m = Pl.m;
  const hiK = clamp01((t - m.kode) / 0.25) * (t < m.urut - 0.3 ? 1 : 0), hiU = clamp01((t - m.urut) / 0.25);
  const digits = ["0", "123", "456789"], cw = 62, gx = [x + 150, x + 150 + cw * 1.5, x + 150 + cw * 5.1];
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={26} fill={WHITE} stroke={G3} strokeWidth={4} />
      {Array.from({ length: 44 }, (_, i) => <rect key={i} x={x + 120 + i * 14.5} y={y + 40} width={(i * 7) % 3 === 0 ? 9 : 4} height={130} fill={G1} />)}
      {digits.map((d, i) => <text key={i} x={gx[i]} y={y + 250} fontSize={86} fill={G1} style={{ ...mono, letterSpacing: 6 }}>{d}</text>)}
      <rect x={gx[1] - 8} y={y + 180} width={cw * 3 + 22} height={92} rx={12} fill="none" stroke={YELLOW} strokeWidth={8} opacity={hiK} />
      <rect x={gx[2] - 8} y={y + 180} width={cw * 6 + 26} height={92} rx={12} fill="none" stroke={YELLOW} strokeWidth={8} opacity={hiU} />
      <text x={gx[1] - 4} y={y + 320} fontSize={34} fill={G1} style={bold} opacity={hiK}>kode maskapai</text>
      <text x={gx[2] + 40} y={y + 320} fontSize={34} fill={G1} style={bold} opacity={hiU}>nomor urut</text>
    </g>
  );
};
/** the memory card (the signature): the run drawn as a line with its chutes, the viewer's bag a dot that moves with the count, the target count */
const MemCard: React.FC<{ op: number; t: number; Pl: Plan }> = ({ op, t, Pl }) => {
  if (op <= 0.01) return null;
  const x = 90, y = 440, w = 900, h = 290, c = Pl.count(t), k0 = clamp01(c / Pl.target), hit = c >= Pl.target - 0.01;
  const lx0 = x + 60, lx1 = x + w - 60, ly = y + 200;
  const fmt = (v: number) => v.toFixed(1).replace(".", ",");
  return (
    <g opacity={op}>
      <rect x={x} y={y} width={w} height={h} rx={26} fill={WHITE} stroke={G3} strokeWidth={4} />
      <text x={x + 40} y={y + 70} fontSize={32} fill={G2} style={mono}>HITUNGAN</text>
      <text x={x + 40} y={y + 132} fontSize={64} fill={G1} style={{ ...mono, fontWeight: 700 }}>{fmt(c)} m</text>
      <text x={x + w - 40} y={y + 70} fontSize={32} fill={G2} style={mono} textAnchor="end">JALUR 7</text>
      <text x={x + w - 40} y={y + 132} fontSize={64} fill={hit ? G1 : G2} style={{ ...mono, fontWeight: 700 }} textAnchor="end">{fmt(Pl.target)} m</text>
      <line x1={lx0} y1={ly} x2={lx1} y2={ly} stroke={G3} strokeWidth={10} strokeLinecap="round" />
      {[0, 0.25, 0.5, 0.75, 1].map((q, i) => <line key={i} x1={lx0 + q * (lx1 - lx0)} y1={ly - 22} x2={lx0 + q * (lx1 - lx0)} y2={ly + 22} stroke={q === 1 ? (hit ? YELLOW : G2) : G3} strokeWidth={q === 1 ? 10 : 5} />)}
      <line x1={lx0} y1={ly} x2={lx0 + k0 * (lx1 - lx0)} y2={ly} stroke={YELLOW} strokeWidth={10} strokeLinecap="round" />
      <rect x={lx0 + k0 * (lx1 - lx0) - 24} y={ly - 34} width={48} height={34} rx={8} fill={fillOf(HERO[1])} stroke={lineOf(HERO[1])} strokeWidth={3} />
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
  const { m } = Pl, cam = Pl.cam(t), sw = Pl.setW(t);
  const beat = s.beats.find((b) => t >= Pl.beat(b.id).a && t < Pl.beat(b.id).b) ?? s.beats[s.beats.length - 1];
  const top = Pl.tops.find((x) => t >= x.a && t < x.b);
  const bt = t - Pl.beat(beat.id).a;
  const near = (pl: PlaceId) => Math.abs(cam.x - (PLACE[pl] + 540)) < SPAN / 2 + 700 / Math.min(1, cam.zoom);
  // the last frame is total - 1/FPS: the loop-back fade ends there so the last frame is frame 0
  const last = Pl.total - 0.06;
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + (t > m.outro ? clamp01((t - (last - 0.5)) / 0.5) : 0);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const b = Pl.bag(t), nr = Pl.noRead(t);
  const tags: { text: string; at: P2; from: number; to: number }[] = [
    { text: "Timbangan", at: sc("konter", [0.85, 0.3, SCALE.z]), from: m.kopermuL + 0.3, to: m.labelW - 0.1 },
    { text: "Label bergaris", at: sc("konter", [0.85, BAG_SCALE + BAG.W / 2, SCALE.z + BAG.L - 0.25]), from: m.bergaris, to: m.sepuluh - 0.3 },
    { text: "Dinding", at: sc("konter", [0.85, WALL_Y, 1.2]), from: m.urut + 0.9, to: m.balik + 0.2 },
    { text: "Terowongan pemindai", at: sc("pindai", [0, ARCH.y0, ARCH.z]), from: m.terowongan, to: m.kamera - 0.1 },
    { text: "Kamera bawah", at: sc("pindai", [0, 0, 0.42]), from: m.terselip, to: m.sistem - 0.1 },
    { text: "Induksi", at: sc("sortir", [Pl.XIr, -3, TZ]), from: m.kopermuH, to: m.mesin - 0.2 },
    { text: "Nampan", at: sc("sortir", [Pl.XIr + 0.4, 0.3, TZ + 0.1]), from: m.nampan, to: m.mesin - 0.2 },
    { text: "Roda dihitung", at: sc("sortir", [Pl.XD, 1.52, 0.6]), from: m.putaran, to: m.tiap + 0.3 },
    { text: "Jalur 7", at: sc("sortir", [Pl.chuteX(7), 0.64, 1.95]), from: m.pesawatmu, to: m.meluncur },
    { text: "Gagal terbaca", at: sc("sortir", nr ? [nr.at[0], nr.at[1], nr.at[2] + BAG.H] : [0, 0, 0]), from: m.gagal, to: m.dibelokkan + 0.6 },
    { text: "Petugas", at: sc("sortir", [Pl.XM + 1.3, MES_Y - 0.2, 1.8]), from: m.petugas, to: m.sisanya },
  ];
  // the hook's distance chip: the tray's travel on the loop clock (the same at frame 0 and the last frame)
  const dist = (Pl.V * t + 38.4) % 120;
  const chip = sc("sortir", [Pl.jx(t), 0, TZ + TRAY.T + BAG.H + 0.15]);
  const chipOp = 1 - clamp01((t - m.ia) / 0.4) + (t > m.semuanya + 0.6 ? clamp01((t - m.semuanya - 0.6) / 0.4) : 0);
  void b;
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {React.createElement(sh().ShadeDefs)}
        <rect width={W} height={H} fill={ISO.wall[2]} />
        <rect width={W} height={H} fill={WALL} opacity={1 - sw} />
        {sw < 1 && <g opacity={1 - sw}><ShellBackdrop t={t} total={Pl.total} /></g>}
        <LineCtx.Provider value={lineW(cam.zoom)}><g transform={layerTransform(cam, 1)}>
          {near("konter") && <Place at={PLACE.konter} id="konter"><Konter t={t} Pl={Pl} /></Place>}
          {near("pindai") && <Place at={PLACE.pindai} id="pindai"><Pindai t={t} Pl={Pl} /></Place>}
          {near("sortir") && <Place at={PLACE.sortir} id="sortir"><Sortir t={t} Pl={Pl} sw={sw} /></Place>}
        </g></LineCtx.Provider>
        {chipOp > 0.01 && <g opacity={clamp01(chipOp)}>
          <rect x={chip[0] - 150} y={chip[1] - 96} width={300} height={78} rx={18} fill={BLACK} />
          <text x={chip[0]} y={chip[1] - 41} fontSize={44} fill={YELLOW} style={{ ...mono, fontWeight: 700 }} textAnchor="middle">{dist.toFixed(1).replace(".", ",")} m</text>
        </g>}
        {tags.filter((x) => t >= x.from && t < x.to).map((x) => <NumberLabel key={x.text} text={x.text} x={Math.min(760, Math.max(320, x.at[0]))} y={Math.max(560, Math.min(1300, x.at[1] - 170))} ax={x.at[0]} ay={x.at[1]} fs={44} t={t} start={x.from} end={x.to} />)}
        <TagCard op={Pl.tagCard(t)} t={t} Pl={Pl} />
        <MemCard op={Pl.memCard(t)} t={t} Pl={Pl} />
        {t >= m.terbaca && t < m.sistem && <Pill text="Terbaca!" x={540} y={1340} fs={64} t={t} start={m.terbaca} />}
        {t >= m.pesawat - 0.3 && t < m.hitung && <Pill text="Jalur 7" x={540} y={1340} fs={64} t={t} start={m.pesawat - 0.3} />}
        {t >= m.tiga && t < m.saat && <Pill text="3 m/detik" x={540} y={1360} fs={64} t={t} start={m.tiga} />}
        {t >= m.dua && t < m.semuanya - 0.1 && <Pill text="12–15 ribu koper/hari" x={540} y={760} fs={64} t={t} start={m.dua} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
