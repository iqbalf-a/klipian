/* Separuh anak tangga eskalator selalu jalan pulang di bawah lantai: look iso, voice first (B88). B106: three places on one strip, the camera whips
   between them: a two-floor mall with its escalator cut open along the near side (the steps climbing on the chain loop, the return run under them,
   the sprockets, the motor in the upper pit, the handrail), the same machine close on its two rails and wheels, and very close on the comb plate at the
   top landing. The steps run all video long at about 0.5 m/s, a whole number of steps per video, so the last frame is the first. Yellow is the one
   highlight of each point (the chain, the rails, the comb, the handrail). The hook backdrop is the steps' own grooved aluminium (B95). */
import React from "react";
import { useCurrentFrame } from "remotion";
import {
  BLACK, CaptionLayer, FONT_BOLD, FPS, FRAME, G1, G2, G3, ISO_VIVID as ISO, NAVY, NumberLabel, Pill, RED, SAFE, SKIN_TONES, TopText, WALL, WHITE, YELLOW,
  darken as darker, lighten as lighter, makeShade, vivid as paint,
  block, extrudeXZ, isoAt, isoOrder, layerTransform, ptsAttr, textWidthEstimate, toScreen, useFonts, type P2, type P3, type Poly, type StoryT, type Tones,
} from "../../src/design/index.ts";
import { BOT_C, ESC, LOOP, NSTEP, SP, ORIGIN, PLACE, S, SPAN, TOP_C, TRUSS_END, UNIT, W3, makePlan, stepPose, stripAt, trussOutline, zAt, type PlaceId } from "./plan.ts";
import storyJson from "./story.json";

export const story = storyJson as unknown as StoryT;
const W = FRAME.width, H = FRAME.height;
const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
type Plan = ReturnType<typeof makePlan>;
const bold = { fontFamily: FONT_BOLD, fontWeight: 800 } as const;
const TAU = Math.PI * 2;
const md = (a: number, n: number) => ((a % n) + n) % n;
const { H: EH, R, D, RISE, HALF } = ESC;

// ------------------------------------------------------------------------------------------------------------------------------- the look
// ian 2026-12-15 picked the textured look (DESIGN-iso 10): the vivid tokens (ISO_VIVID: cream floors, orange walls, a navy base), every face a
// light-to-dark gradient, a light bevel on the top faces, a darker line of the face's own colour round it, soft contact shadows, gridded dark shop
// glass, and the atrium backdrop (the back wall up three storeys with a third-floor balcony)
const SKIN = SKIN_TONES;
const SHIRTS: string[] = [paint(RED), ISO.water[1], ISO.leaf[1], ISO.sun[1], ISO.brass[1], ISO.water[2], ISO.organ[0], ISO.grass[2]];
const PANTS: string[] = [ISO.dark[1], ISO.water[2], ISO.stone[2], ISO.soil[2]];
/** the outline of the look, in screen px: the camera's zoom divides it so it stays one width on screen */
const LineCtx = React.createContext(1);
const lineOf = (fill: string) => darker(fill);
const lineW = (z: number) => 2.4 / z;
/** every colour of the video with its face gradient (light at the top-left of the face, the colour, darker at the bottom-right) */
let SH: ReturnType<typeof makeShade> | null = null;
const sh = () => SH ??= makeShade([...Object.values(ISO).flat(), ...REDT, ...SHIRTS, ...PANTS, ...SKIN.flat(), WHITE]);
const fillOf = (c: string) => sh().shade(c);
const Polys: React.FC<{ polys: readonly Poly[]; tones: Tones; opacity?: number }> = ({ polys, tones, opacity }) => {
  const w = React.useContext(LineCtx);
  return <g opacity={opacity}>{polys.map((p, i) => <polygon key={i} points={ptsAttr(p.pts)} fill={fillOf(tones[p.tone])} stroke={p.tone === 0 ? lighter(tones[0], 0.6) : lineOf(tones[p.tone])} strokeWidth={w} strokeLinejoin="round" />)}</g>;
};
const IsoBlock: React.FC<{ a: P3; b: P3; u: number; o: P2; tones: Tones }> = ({ a, b, u, o, tones }) => <Polys polys={block(a, b, u, o)} tones={tones} />;

/** A shopper, standing or walking (a billboard: iso keeps verticals vertical): legs, a body, arms, a head with hair. `walk` swings the legs. */
const Person: React.FC<{ at: P2; u: number; n: number; walk?: number; op?: number; face?: 1 | -1 }> = ({ at, u, n, walk, op = 1, face = 1 }) => {
  const w = React.useContext(LineCtx);
  const shirt = SHIRTS[n % SHIRTS.length], pants = PANTS[(n * 3) % PANTS.length], skin = SKIN[n % 3 === 2 ? 1 : 0][0], hair = n % 4 === 1 ? ISO.brass[2] : G1;
  const [x, y] = at, sw = walk === undefined ? 0 : Math.sin(walk) * 0.12 * u, k = 0.94 + 0.12 * ((n * 7) % 5) / 4;
  const H = (m: number) => y - m * u * k, st = { stroke: lineOf(pants), strokeWidth: w } as const;
  return (
    <g opacity={op}>
      <ellipse cx={x} cy={y} rx={0.26 * u} ry={0.13 * u} fill={BLACK} opacity={0.14} />
      {[-1, 1].map((sd) => <line key={sd} x1={x + sd * 0.08 * u} y1={H(0.82)} x2={x + sd * 0.08 * u + sd * sw} y2={y - 0.03 * u} stroke={pants} strokeWidth={0.15 * u} strokeLinecap="round" />)}
      <rect x={x - 0.21 * u} y={H(1.48)} width={0.42 * u} height={0.72 * u * k} rx={0.13 * u} fill={fillOf(shirt)} stroke={lineOf(shirt)} strokeWidth={w} />
      {[-1, 1].map((sd) => <line key={sd} x1={x + sd * 0.23 * u} y1={H(1.38)} x2={x + sd * 0.25 * u - sd * sw * 0.5} y2={H(0.86)} stroke={darker(shirt, 0.85)} strokeWidth={0.1 * u} strokeLinecap="round" />)}
      <circle cx={x} cy={H(1.66)} r={0.15 * u} fill={fillOf(skin)} stroke={lineOf(skin)} strokeWidth={w} />
      <path d={`M ${x - 0.155 * u} ${H(1.64)} A ${0.155 * u} ${0.155 * u} 0 0 1 ${x + 0.155 * u} ${H(1.64)} L ${x + face * 0.05 * u} ${H(1.72)} Z`} fill={hair} {...st} stroke={lineOf(hair)} />
    </g>
  );
};

/** The objects of a place in their paint order (B106 g, B127): each with the world box that holds all of it, sorted by isoOrder, never by hand. */
type Thing = { id: string; a: P3; b: P3; node: React.ReactNode; with?: readonly string[] };
const FLOORS = [0, ESC.H, 9];
const Ordered: React.FC<{ things: Thing[]; pl?: PlaceId }> = ({ things, pl }) => <>{isoOrder(things).map((x) => {
  // the contact shadow: the thing's footprint, pushed toward the lower right and blurred, under what stands on a floor
  const z = x.a[2], shade = pl && FLOORS.some((f) => Math.abs(z - f) < 0.01) && !/diri|jalan|orang/.test(x.id);
  return <React.Fragment key={x.id}>
    {shade && <polygon points={K[pl].flat(x.a[0] + 0.3, x.a[1] + 0.05, x.b[0] + 0.45, x.b[1] + 0.2, z + 0.002)} fill={BLACK} opacity={0.22} filter="url(#lembut)" />}
    {x.node}
  </React.Fragment>;
})}</>;

const kit = (pl: PlaceId) => {
  const o = ORIGIN[pl], u = UNIT[pl];
  const P = (x: number, y: number, z: number): P2 => isoAt([x, y, z], u, o);
  /** a point of the escalator's own frame: s along the run, y across, z up */
  const E = (s: number, y: number, z: number): P2 => isoAt(W3(s, y, z), u, o);
  const Box: React.FC<{ a: P3; b: P3; tones: Tones; op?: number }> = ({ a, b, tones, op }) => <g opacity={op}><IsoBlock a={a} b={b} u={u} o={o} tones={tones} /></g>;
  const flat = (x0: number, y0: number, x1: number, y1: number, z: number) => ptsAttr([P(x0, y0, z), P(x1, y0, z), P(x1, y1, z), P(x0, y1, z)]);
  /** a polygon of (s, z) points in the plane y */
  const side = (pts: readonly (readonly [number, number])[], y: number) => ptsAttr(pts.map(([s, z]) => E(s, y, z)));
  /** a circle of radius r round (s, z) in the plane y */
  const ring = (s: number, z: number, r: number, y: number, n = 32) => Array.from({ length: n }, (_, k) => E(s + r * Math.cos((k / n) * TAU), y, z + r * Math.sin((k / n) * TAU)));
  return { o, u, P, E, Box, flat, side, ring };
};
const K = { mal: kit("mal"), rel: kit("rel"), sisir: kit("sisir") };

// a step's side profile in its own frame (u forward along the run, w up from the tread): the tread, the riser at the back, the frame under it
const PROF: [number, number][] = [[0, 0], [-D, 0], [-D, -RISE], [-0.08, -RISE], [0, -0.06]];
const WHEEL_F = [-0.07, -0.17] as const, WHEEL_R = [-0.33, -0.17] as const, WR = 0.055;
const at = (p: { s: number; z: number; ang: number }, a: number, w: number): [number, number] => [p.s + a * Math.cos(p.ang) + w * Math.sin(p.ang), p.z - a * Math.sin(p.ang) + w * Math.cos(p.ang)];
const TRUSS = trussOutline();
/** the floor of the machine pit under the top landing: the truss's bottom past the top sprocket */
const PIT_Z = ESC.H - 2 * ESC.R - 0.75;

// ------------------------------------------------------------------------------------------------------------------------------- the escalator
/** The escalator cut open along its near side. lod 0: the whole machine; 1: with its wheels and rails; 2: with the cleats of the treads and the comb.
    Its parts are painted far to near by hand inside its own box (they all share the truss's width): the far skirt panel and its lattice, the glass
    and the handrail, the steps (sorted by x + z, the return run under the visible one), the rails and wheels, the chain, the near sprockets, the
    motor in the upper pit, the landing plates, the comb. */
const Escalator: React.FC<{ pl: PlaceId; t: number; Pl: Plan; lod: 0 | 1 | 2; s0: number; s1: number; sw: number }> = ({ pl, t, Pl, lod, s0, s1, sw }) => {
  const { u, o, E, Box, side, ring } = K[pl];
  const px = (mm: number) => Math.max(1.2, mm * u);
  const steps = Array.from({ length: NSTEP }, (_, i) => { const p = stepPose(Pl.stepQ(i, t)); return { i, p, key: -p.s + p.z }; })
    .filter((x) => x.p.s >= s0 - 0.6 && x.p.s <= s1 + 0.6).sort((a, b) => a.key - b.key);
  const cg = Pl.chainGlow(t), rg = Pl.railGlow(t), wg = Pl.wheelGlow(t), hg = Pl.handGlow(t), dg = Pl.driveGlow(t), pulse = Pl.pulse(t);
  const chain = Array.from({ length: Math.ceil(LOOP / 0.08) + 1 }, (_, k) => { const p = stepPose(k * 0.08); return at(p, WHEEL_F[0], WHEEL_F[1]); });
  const railF = Array.from({ length: 70 }, (_, k) => { const s = -0.3 + ((S + 0.25) * k) / 69; return [s + WHEEL_F[0], zAt(s) + WHEEL_F[1] - WR] as const; });
  const railR = Array.from({ length: 70 }, (_, k) => { const s = -0.3 + ((S + 0.25) * k) / 69; return [s + WHEEL_R[0], zAt(s) + WHEEL_R[1] - WR] as const; });
  const hand = Array.from({ length: 60 }, (_, k) => { const s = -0.6 + ((S + 1.2) * k) / 59; return [s, zAt(s) + 0.94] as const; });
  const plateY = lod === 2 ? [-0.62, 0.62] : [-0.62, -0.05];
  // the sprocket and the handrail marks move a whole number of their own spacings in the video, so the last frame is frame 0 (DESIGN-iso 9)
  const run = Pl.V * Pl.total, tooth = TAU / 10;
  const spin = tooth * Math.round(run / (R - 0.17) / tooth) * (t / Pl.total);
  const nMark = Math.round(run / 0.7), markGap = run / nMark;
  const sprocket = (c: { s: number; z: number }, y: number, solid: boolean) => {
    const r = R - 0.17;
    return <g>
      {solid ? <polygon points={ptsAttr(ring(c.s, c.z, r + 0.03, y))} fill={ISO.metal[1]} /> : <polygon points={ptsAttr(ring(c.s, c.z, r + 0.03, y))} fill="none" stroke={ISO.metal[2]} strokeWidth={px(0.035)} />}
      {Array.from({ length: 10 }, (_, k) => { const a = spin + (k / 10) * TAU; return <polyline key={k} points={ptsAttr([E(c.s + (r - 0.04) * Math.cos(a), y, c.z + (r - 0.04) * Math.sin(a)), E(c.s + (r + 0.06) * Math.cos(a), y, c.z + (r + 0.06) * Math.sin(a))])} stroke={ISO.metal[2]} strokeWidth={px(0.03)} />; })}
      <polygon points={ptsAttr(ring(c.s, c.z, 0.07, y, 16))} fill={ISO.dark[1]} />
    </g>;
  };
  return (
    <g>
      {/* the far skirt panel and the truss's lattice */}
      <polygon points={side(TRUSS, -0.62)} fill={fillOf(ISO.metal[2])} />
      {/* the machine pit's floor and end wall (drawn before the steps: the top turn passes over them) */}
      <polygon points={ptsAttr([E(S, -0.62, PIT_Z), E(TRUSS_END, -0.62, PIT_Z), E(TRUSS_END, 0.62, PIT_Z), E(S, 0.62, PIT_Z)])} fill={fillOf(ISO.dark[1])} />
      <polygon points={ptsAttr([E(TRUSS_END, -0.62, PIT_Z), E(TRUSS_END, 0.62, PIT_Z), E(TRUSS_END, 0.62, EH), E(TRUSS_END, -0.62, EH)])} fill={fillOf(ISO.dark[0])} />
      {Array.from({ length: 22 }, (_, k) => { const s = -0.4 + k * 0.62; if (s > TRUSS_END - 0.2) return null; const bot = s <= S ? zAt(s) - 2 * R - 0.43 : EH - 2 * R - 0.73, s2 = s + 0.62, top2 = s2 <= S ? zAt(s2) + 0.1 : EH;
        return <polyline key={k} points={ptsAttr([E(s, -0.615, bot), E(Math.min(s2, TRUSS_END), -0.615, top2)])} stroke={ISO.dark[0]} strokeWidth={px(0.05)} />; })}
      {sprocket(TOP_C, -0.56, true)}{sprocket(BOT_C, -0.56, true)}
      {/* the far balustrade: glass, the handrail on it (its joints run with the steps), the handrail's drive from the top sprocket */}
      <polygon points={side([...hand.map(([s, z]) => [s, z - 0.06] as const), ...[...hand].reverse().map(([s, z]) => [s, z - 0.8] as const)], -0.58)} fill={WHITE} opacity={0.3} stroke={G3} strokeWidth={px(0.01)} />
      <polyline points={side([[S, TOP_C.z], [S + 0.6, EH + 0.94]], -0.56)} stroke={dg > 0 ? YELLOW : ISO.dark[2]} strokeWidth={px(0.03 + 0.03 * dg)} />
      {hg > 0 && <polyline points={side(hand, -0.58)} fill="none" stroke={YELLOW} strokeWidth={px(0.16)} strokeLinecap="round" opacity={hg} />}
      <polyline points={side(hand, -0.58)} fill="none" stroke={ISO.dark[1]} strokeWidth={px(0.08)} strokeLinecap="round" />
      {Array.from({ length: nMark }, (_, k) => { const s = -0.6 + md(k * markGap + Pl.V * t, run); if (s > S + 0.6) return null; return <polyline key={k} points={ptsAttr([E(s, -0.58, zAt(s) + 0.92), E(s + 0.06, -0.58, zAt(s + 0.06) + 0.96)])} stroke={ISO.dark[0]} strokeWidth={px(0.03)} />; })}
      {/* the steps, far to near */}
      {steps.map(({ i, p }) => {
        const out = PROF.map(([a, w]) => { const [s, z] = at(p, a, w); return [-s, z] as P2; });
        return <g key={i}>
          <Polys polys={extrudeXZ(out, -HALF, HALF, u, o)} tones={ISO.metal} />
          {lod === 2 && p.run === "up" && Array.from({ length: 33 }, (_, k) => { const y = -HALF + 0.015 + k * 0.03, [sa, za] = at(p, -0.01, 0.001), [sb, zb] = at(p, -D + 0.01, 0.001); return <polyline key={k} points={ptsAttr([E(sa, y, za), E(sb, y, zb)])} stroke={ISO.metal[2]} strokeWidth={px(0.008)} />; })}
        </g>;
      })}
      {/* the riders (the mall only): four people walk on at the bottom, stand on a step to the top and walk off on the upper floor; spaced and
          paced so each moves a whole number of gaps in the video (DESIGN-iso 9), off the steps they fade with the floor in the hook */}
      {lod === 0 && (() => {
        const gap = run / 4, LP = run, L0 = 3, off = md(Pl.V * t, SP);   // one whole lap in the video: each rider is back on its own spot (the loop)
        return Array.from({ length: 4 }, (_, k) => {
          const q = md(k * gap + Pl.V * t, LP);
          let s = 0, z = 0, walking = true, d = 0;
          if (q < L0) { s = q - L0; d = L0 - q; }
          else if (q < L0 + S) {
            const sr = q - L0, front = off + Math.round((sr + 0.2 - off) / SP) * SP, e = clamp01(Math.min(sr, S - sr) / 0.4);
            s = sr + (front - 0.2 - sr) * e; z = zAt(front) * e + zAt(sr) * (1 - e); walking = false;
          } else { s = q - L0; z = EH; d = q - L0 - S; }
          const op = clamp01(q / 0.6) * clamp01((LP - q) / 0.6) * (walking ? Math.max(sw, 1 - d / 0.8) : 1);
          return { k, s, node: <Person key={k} at={E(s, k % 2 ? -0.14 : -0.4, z)} u={u} n={k + 11} walk={walking ? q * 7 : undefined} op={op} face={-1} /> };
        }).sort((a, b) => b.s - a.s).map((r) => r.node);
      })()}
      {/* the two rails (front wheels inside, back wheels outside): far apart on the slope, together at the landings */}
      {(lod >= 1 || rg > 0) && <g>
        {rg > 0 && [railF, railR].map((r, k) => <polyline key={k} points={side(r, k ? 0.58 : 0.53)} fill="none" stroke={YELLOW} strokeWidth={px(0.07)} opacity={rg} />)}
        <polyline points={side(railF, 0.53)} fill="none" stroke={ISO.metal[2]} strokeWidth={px(0.03)} />
        <polyline points={side(railR, 0.58)} fill="none" stroke={ISO.dark[2]} strokeWidth={px(0.03)} />
      </g>}
      {lod >= 1 && steps.map(({ i, p }) => <g key={i}>
        {([[WHEEL_F, 0.53], [WHEEL_R, 0.58]] as const).map(([wh, y], k) => { const [s, z] = at(p, wh[0], wh[1]); return <g key={k}>
          <polygon points={ptsAttr(ring(s, z, WR, y, 20))} fill={ISO.dark[1]} stroke={wg > 0 ? YELLOW : "none"} strokeWidth={px(0.025) * wg} />
          <polygon points={ptsAttr(ring(s, z, WR * 0.4, y + 0.001, 12))} fill={ISO.metal[0]} />
        </g>; })}
      </g>)}
      {/* the chain loop through every step's front wheel, lit on "satu lingkaran"; the mark that runs round it on "masuk ke bawah lantai" */}
      {cg > 0 && <polyline points={side(chain, 0.55)} fill="none" stroke={YELLOW} strokeWidth={px(0.09)} opacity={cg} strokeLinejoin="round" />}
      <polyline points={side(chain, 0.55)} fill="none" stroke={ISO.dark[2]} strokeWidth={px(0.025)} strokeLinejoin="round" />
      {pulse.on > 0 && <g opacity={pulse.on}>
        {Array.from({ length: 8 }, (_, k) => { const [s, z] = at(stepPose(pulse.q - k * 0.22), WHEEL_F[0], WHEEL_F[1]); const q = E(s, 0.6, z); return <circle key={k} cx={q[0]} cy={q[1]} r={px(0.15) * (1 - k * 0.09)} fill={YELLOW} opacity={1 - k * 0.12} />; })}
        {(() => { const [s, z] = at(stepPose(pulse.q), WHEEL_F[0], WHEEL_F[1]); const q = E(s, 0.6, z); return <circle cx={q[0]} cy={q[1]} r={px(0.2)} fill="none" stroke={WHITE} strokeWidth={px(0.04)} />; })()}
      </g>}
      {sprocket(TOP_C, 0.6, false)}{sprocket(BOT_C, 0.6, false)}
      {/* the machine pit at the top end, under the landing plate: its floor and its end wall, so the motor stands in a room and not in the air
          (ian 2026-12-15: "objek box hijau dan papan di depan frame?"); the motor on that floor and its drive chain up to the top sprocket */}
      <Box a={W3(S + R + 1.25, -0.45, PIT_Z)} b={W3(S + R + 0.2, 0.35, PIT_Z + 0.75)} tones={ISO.stone} />
      <polyline points={side([[S + R + 0.35, PIT_Z + 0.65], [S, TOP_C.z + 0.1]], 0.4)} stroke={ISO.dark[2]} strokeWidth={px(0.03)} />
      <polyline points={side([[S + R + 0.35, PIT_Z + 0.45], [S, TOP_C.z - 0.1]], 0.4)} stroke={ISO.dark[2]} strokeWidth={px(0.03)} />
      {/* the landing plates (cut back along the near side except in the comb close-up) and the comb */}
      <Box a={[-TRUSS_END, plateY[0], EH - 0.12]} b={[-(S - 0.15), plateY[1], EH]} tones={ISO.metal} />
      <Box a={[-0.15, plateY[0], -0.12]} b={[R + 0.45, plateY[1], 0]} tones={ISO.metal} />
      {lod === 2 && <g>
        <Box a={[-(S - 0.05), -HALF, EH - 0.03]} b={[-(S - 0.15), HALF, EH + 0.01]} tones={ISO.dark} />
        {Array.from({ length: 33 }, (_, k) => { const y = -HALF + 0.03 + k * 0.03; return <polygon key={k} points={ptsAttr([E(S - 0.15, y - 0.009, EH + 0.005), E(S - 0.15, y + 0.009, EH + 0.005), E(S - 0.26, y + 0.006, EH - 0.012), E(S - 0.26, y - 0.006, EH - 0.012)])} fill={ISO.dark[2]} />; })}
      </g>}
      <polygon points={side(TRUSS, 0.62)} fill="none" stroke={G2} strokeWidth={px(0.03)} opacity={0.55} strokeDasharray={`${px(0.2)} ${px(0.12)}`} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- the mall
/** One shopfront on a floor: the wall back, a glass front with mullions, a door, a plain sign band (no name, profile rule 2) and an awning. */
const shopThing = (pl: PlaceId, id: string, x0: number, x1: number, z0: number, band: Tones): Thing => {
  const { P, Box } = K[pl], y = -12.5;
  const face = (a: number, b: number, za: number, zb: number) => ptsAttr([P(a, y + 0.001, za), P(b, y + 0.001, za), P(b, y + 0.001, zb), P(a, y + 0.001, zb)]);
  return { id, a: [x0, -14, z0], b: [x1, y + 0.6, z0 + 3.8], node: <g>
    <Box a={[x0, -14, z0]} b={[x1, y, z0 + 3.8]} tones={ISO.wall} />
    <polygon points={face(x0 + 0.4, x1 - 0.4, z0 + 0.1, z0 + 2.6)} fill={G2} />
    {<g>
      <polygon points={face(x0 + 0.5, x1 - 0.5, z0 + 0.2, z0 + 2.5)} fill={NAVY} />
      <polygon points={face(x0 + 0.5, x1 - 0.5, z0 + 1.35, z0 + 1.43)} fill={G3} />
      {Array.from({ length: Math.floor((x1 - x0 - 1) / 1.6) }, (_, k) => <polygon key={k} points={ptsAttr([P(x0 + 0.9 + k * 1.6, y + 0.002, z0 + 0.3), P(x0 + 1.3 + k * 1.6, y + 0.002, z0 + 0.3), P(x0 + 1.9 + k * 1.6, y + 0.002, z0 + 2.4), P(x0 + 1.5 + k * 1.6, y + 0.002, z0 + 2.4)])} fill={WHITE} opacity={0.14} />)}
    </g>}
    {Array.from({ length: Math.floor((x1 - x0 - 1) / 1.6) }, (_, k) => <polygon key={k} points={face(x0 + 1.5 + k * 1.6, x0 + 1.58 + k * 1.6, z0 + 0.2, z0 + 2.5)} fill={G3} />)}
    <polygon points={face((x0 + x1) / 2 - 0.6, (x0 + x1) / 2 + 0.6, z0 + 0.1, z0 + 2.3)} fill={G1} opacity={0.55} />
    <Box a={[x0 + 0.2, y, z0 + 2.9]} b={[x1 - 0.2, y + 0.15, z0 + 3.5]} tones={band} />
    <Box a={[x0 + 0.3, y, z0 + 2.65]} b={[x1 - 0.3, y + 0.6, z0 + 2.75]} tones={band} />
  </g> };
};

// ian 2026-12-15 "masih ada kosong di belakangnya": the atrium backdrop (the back wall up three storeys, a third-floor balcony on columns)
const Z3 = 9;
/** the far things of the backdrop, painted before the mall (they are behind all of it): the foundation under the cut floor, the walls, the city */
const BackFar: React.FC<{ pl: PlaceId }> = ({ pl }) => {
  const { P, Box } = K[pl];
  const wall = (x0: number, x1: number, z0: number, z1: number, y: number) => ptsAttr([P(x0, y, z0), P(x1, y, z0), P(x1, y, z1), P(x0, y, z1)]);
  return (
    <g>
      <Box a={[-40, -14, -30]} b={[30, 0.62, -1.6]} tones={ISO.stone} />
      {<g>
        <polygon points={wall(-40, 30, 0, 17, -14)} fill={ISO.wall[1]} />
        {[-30, -14, 2, 18].map((x) => <polygon key={x} points={wall(x, x + 0.8, 0, 17, -13.99)} fill={ISO.wall[2]} />)}
        <polygon points={wall(-40, 30, 13.2, 17, -13.98)} fill={ISO.water[0]} opacity={0.55} />
        {Array.from({ length: 22 }, (_, k) => -40 + k * 3.3).map((x) => <polygon key={x} points={wall(x, x + 0.12, 13.2, 17, -13.97)} fill={ISO.wall[2]} />)}
      </g>}
    </g>
  );
};
/** the backdrop's own objects that stand among the mall's (atrium: the third-floor balcony, its columns, its shops and people) */
const backThings = (pl: PlaceId): Thing[] => {
  const { P, Box, u } = K[pl], out: Thing[] = [];
  out.push({ id: "bg-balkon", a: [-40, -14, Z3 - 0.6], b: [30, -9, Z3], node: <Box a={[-40, -14, Z3 - 0.6]} b={[30, -9, Z3]} tones={ISO.floor} /> });
  out.push({ id: "bg-kaca3", a: [-40, -9.15, Z3], b: [30, -9.05, Z3 + 1], node: <polygon points={ptsAttr([P(-40, -9.1, Z3), P(30, -9.1, Z3), P(30, -9.1, Z3 + 1), P(-40, -9.1, Z3 + 1)])} fill={WHITE} opacity={0.3} stroke={G3} strokeWidth={2} /> });
  [2, 18, 28].forEach((x) => out.push({ id: `bg-tiang${x}`, a: [x - 0.3, -10.7, 0], b: [x + 0.3, -10.1, Z3 - 0.6], node: <Box a={[x - 0.3, -10.7, 0]} b={[x + 0.3, -10.1, Z3 - 0.6]} tones={ISO.cloudWhite} /> }));
  [-20, -32].forEach((x) => out.push({ id: `bg-tiangA${x}`, a: [x - 0.3, -9.6, EH], b: [x + 0.3, -9.0, Z3 - 0.6], node: <Box a={[x - 0.3, -9.6, EH]} b={[x + 0.3, -9.0, Z3 - 0.6]} tones={ISO.cloudWhite} /> }));
  ([[-38, -28, ISO.water], [-26, -16, REDT], [-12, -2, ISO.sun], [0, 10, ISO.leaf], [12, 22, ISO.brass]] as const).forEach(([x0, x1, tn], i) => out.push(shopThing(pl, `bg-toko${i}`, x0, x1, Z3, tn)));
  [[-33, -10.2], [-21, -10.6], [-7, -10.3], [4.5, -10.4], [15, -10.2], [-15, -10.5], [8, -10.7]].forEach(([x, y], i) => out.push({ id: `bg-orang${i}`, a: [x - 0.25, y - 0.25, Z3 + 0.001], b: [x + 0.25, y + 0.25, Z3 + 1.8], node: <Person at={P(x, y, Z3)} u={u} n={30 + i} /> }));
  return out;
};
const REDT: Tones = [paint(RED), darker(paint(RED), 0.82), darker(paint(RED), 0.64)];
/** What makes the mall busy (ian 2026-12-15, "jangan terlalu sepi"): shoppers at the windows, people walking across both floors (a whole number of
    their gaps in the video, so the loop closes), planters, benches and a kiosk. */
const lifeThings = (pl: PlaceId, t: number, Pl: Plan): Thing[] => {
  const { u, P, Box } = K[pl], xE = -TRUSS_END, run = Pl.V * Pl.total, out: Thing[] = [];
  const person = (id: string, x: number, y: number, z: number, n: number, walk?: number, op = 1, face: 1 | -1 = 1) =>
    out.push({ id, a: [x - 0.25, y - 0.25, z + 0.001], b: [x + 0.25, y + 0.25, z + 1.8], node: <Person at={P(x, y, z)} u={u} n={n} walk={walk} op={op} face={face} /> });
  [[3.5, -11.2, 0], [6.2, -11.0, 0], [10.5, -11.3, 0], [13.2, -10.9, 0], [15.5, -4.6, 0], [xE - 3.5, -11.1, EH], [xE - 8, -11.3, EH], [xE - 13, -10.9, EH], [xE - 17, -4, EH],
   [2.4, -1.6, 0], [3.1, -2.2, 0], [4.6, -1.4, 0], [9.2, -1.8, 0], [10, -2.3, 0], [14, -1.5, 0], [19, -2.4, 0], [8.4, -5.2, 0],
   [xE - 1.2, -0.35, EH], [xE - 4.4, -0.35, EH], [xE - 5.1, -0.4, EH], [xE - 9, -0.35, EH], [xE - 12.6, -0.4, EH], [xE - 6.5, -4.5, EH]]
    .forEach(([x, y, z], i) => person(`diri${i}`, x, y, z, i));
  // walkers: two lanes on the lower floor (both ways) and one on the upper floor, two people a lane, each crossing `run` metres in the video
  ([[22, -6.3, 0, -1], [0.6, -8.2, 0, 1], [24, -9.6, 0, -1], [xE - 1.5, -6.2, EH, -1], [xE - 22, -8, EH, 1]] as const).forEach(([x0, y, z, dir], li) => [0, 0.5].forEach((ph, j) => {
    const d = md(Pl.V * t + (ph + li * 0.21) * run, run), x = x0 + dir * d;
    person(`jalan${li}${j}`, x, y, z, 20 + li * 2 + j, d * 7, clamp01(d / 0.8) * clamp01((run - d) / 0.8), dir === 1 ? 1 : -1);
  }));
  // B42: not the plant pots and seats of the recent towns: drink vending machines and queue posts with a belt
  const vend = (id: string, x: number, y: number, z: number, tn: Tones) => out.push({ id, a: [x - 0.45, y - 0.4, z], b: [x + 0.45, y + 0.4, z + 1.9], node: <g>
    <Box a={[x - 0.45, y - 0.4, z]} b={[x + 0.45, y + 0.4, z + 1.9]} tones={tn} />
    <polygon points={ptsAttr([P(x - 0.3, y + 0.401, z + 0.9), P(x + 0.15, y + 0.401, z + 0.9), P(x + 0.15, y + 0.401, z + 1.75), P(x - 0.3, y + 0.401, z + 1.75)])} fill={NAVY} />
    {[0, 1, 2].map((r) => <polygon key={r} points={ptsAttr([P(x - 0.26, y + 0.402, z + 1.0 + r * 0.25), P(x + 0.11, y + 0.402, z + 1.0 + r * 0.25), P(x + 0.11, y + 0.402, z + 1.12 + r * 0.25), P(x - 0.26, y + 0.402, z + 1.12 + r * 0.25)])} fill={[ISO.sun[1], RED, ISO.leaf[1]][r]} />)}
    <polygon points={ptsAttr([P(x - 0.3, y + 0.401, z + 0.25), P(x + 0.3, y + 0.401, z + 0.25), P(x + 0.3, y + 0.401, z + 0.5), P(x - 0.3, y + 0.401, z + 0.5)])} fill={G1} />
  </g> });
  vend("mesin1", 2.4, -3.6, 0, REDT); vend("mesin2", 3.4, -3.6, 0, ISO.water); vend("mesin3", xE - 2.4, -3.4, EH, ISO.sun);
  const queue = (id: string, x0: number, x1: number, y: number, z: number) => out.push({ id, a: [x0 - 0.12, y - 0.12, z], b: [x1 + 0.12, y + 0.12, z + 1.0], node: <g>
    {(() => { const a2 = P(x0, y, z + 0.9), b2 = P(x1, y, z + 0.9), m2 = P((x0 + x1) / 2, y, z + 0.8); return <path d={`M ${a2[0]} ${a2[1]} Q ${m2[0]} ${m2[1] + 0.12 * u} ${b2[0]} ${b2[1]}`} fill="none" stroke={RED} strokeWidth={0.06 * u} />; })()}
    {[x0, x1].map((x) => <Box key={x} a={[x - 0.05, y - 0.05, z]} b={[x + 0.05, y + 0.05, z + 0.95]} tones={ISO.metal} />)}
  </g> });
  queue("antre1", 16.5, 18.5, -3.4, 0); queue("antre2", xE - 26, xE - 24, -7, EH);
  out.push({ id: "kios", a: [5.5, -4.2, 0], b: [7.5, -3.0, 2.3], node: <g>
    <Box a={[5.5, -4.2, 0]} b={[7.5, -3.0, 1.0]} tones={ISO.water} />
    <Box a={[5.45, -4.25, 1.0]} b={[7.55, -2.95, 1.1]} tones={ISO.cloudWhite} />
    {[5.55, 7.35].map((x) => <Box key={x} a={[x, -4.1, 1.1]} b={[x + 0.1, -4.0, 2.1]} tones={ISO.dark} />)}
    <Box a={[5.4, -4.3, 2.1]} b={[7.6, -2.9, 2.3]} tones={REDT} />
  </g> });
  return out;
};

const Mall: React.FC<{ pl: PlaceId; t: number; Pl: Plan; sw: number; lod: 0 | 1 | 2; s0: number; s1: number }> = ({ pl, t, Pl, sw, lod, s0, s1 }) => {
  const { P, Box, flat } = K[pl];
  const room = (node: React.ReactNode) => <g opacity={sw}>{node}</g>;
  const xE = -TRUSS_END, pitA = -4.4, pitB = 1.0;
  const things = ([
    { id: "eskalator", a: [xE, -0.65, -1.45], b: [0.95, 0.62, EH + 1.05], node: <Escalator pl={pl} t={t} Pl={Pl} lod={lod} s0={s0} s1={s1} sw={sw} /> },
    { id: "lantai-atas", a: [xE - 26, -14, EH - 0.6], b: [xE, 0.62, EH], node: room(<g>
      <Box a={[xE - 26, -14, EH - 0.6]} b={[xE, 0.62, EH]} tones={ISO.floor} />
      {Array.from({ length: 16 * 9 }, (_, k) => [xE - 26 + (k % 16) * 1.6, -14 + Math.floor(k / 16) * 1.6] as const)
        .filter(([, y], k) => (k % 16 + Math.floor(k / 16)) % 2 === 0 && y + 1.6 <= 0.62)
        .map(([x, y]) => <polygon key={`${x},${y}`} points={flat(x, y, x + 1.6, y + 1.6, EH + 0.0005)} fill={ISO.floor[2]} opacity={0.35} />)}
      {Array.from({ length: 16 }, (_, k) => xE - 26 + k * 1.6).map((x) => <polyline key={x} points={ptsAttr([P(x, -14, EH + 0.001), P(x, 0.62, EH + 0.001)])} stroke={ISO.floor[1]} strokeWidth={2} />)}
    </g>) },
    // the upper floor runs on beside the top landing (the far side of the escalator), so the landing plate is flush with a floor and the drive
    // sits in a pit under it, not in the air (ian 2026-12-15: "objek box hijau dan papan di depan frame?")
    { id: "lantai-ujung", a: [xE, -14, EH - 0.6], b: [-(S - 1.0), -0.65, EH], node: room(<Box a={[xE, -14, EH - 0.6]} b={[-(S - 1.0), -0.65, EH]} tones={ISO.floor} />) },
    { id: "pagar-kaca", a: [xE - 26, 0.2, EH], b: [xE, 0.3, EH + 1.0], node: room(<polygon points={ptsAttr([P(xE - 26, 0.25, EH), P(xE, 0.25, EH), P(xE, 0.25, EH + 1.0), P(xE - 26, 0.25, EH + 1.0)])} fill={WHITE} opacity={0.28} stroke={G3} strokeWidth={2} />) },
    ...[-4, -10].map((y) => ({ id: `tiang${y}`, a: [xE - 6.3, y - 0.3, 0] as P3, b: [xE - 5.7, y + 0.3, EH - 0.6] as P3, node: room(<Box a={[xE - 6.3, y - 0.3, 0]} b={[xE - 5.7, y + 0.3, EH - 0.6]} tones={ISO.cloudWhite} />) })),
    shopThing(pl, "toko1", -6, 1.5, 0, REDT), shopThing(pl, "toko2", 1.5, 9, 0, ISO.water), shopThing(pl, "toko3", 9, 16, 0, ISO.sun),
    shopThing(pl, "toko4", xE - 20, xE - 12, EH, ISO.leaf), shopThing(pl, "toko5", xE - 12, xE - 4, EH, ISO.brass),
    ...(lod === 0 ? lifeThings(pl, t, Pl) : []),
    ...backThings(pl),
  ] as Thing[]).map((x) => (/^(toko|diri|jalan|mesin|antre|kios|bg-)/.test(x.id) ? { ...x, node: room(x.node) } : x));
  return (
    <g>
      {room(<BackFar pl={pl} />)}
      {room(<g>
        <polygon points={flat(-40, -14, 30, -14, 0)} fill={ISO.floor[0]} />
        {/* the lower floor round the pit, its slab cut along the near side, the pit's far wall */}
        <polygon points={flat(pitB, -14, 30, 0.62, 0)} fill={ISO.floor[0]} />
        <polygon points={flat(-40, -14, pitA, 0.62, 0)} fill={ISO.floor[0]} />
        <polygon points={flat(pitA, -14, pitB, -0.65, 0)} fill={ISO.floor[0]} />
        {Array.from({ length: 44 * 10 }, (_, k) => [-40 + (k % 44) * 1.6, -14 + Math.floor(k / 44) * 1.6] as const)
          .filter(([x, y], k) => (k % 44 + Math.floor(k / 44)) % 2 === 0 && y + 1.6 <= 0.62 && !(x + 1.6 > pitA && x < pitB && y + 1.6 > -0.65))
          .map(([x, y]) => <polygon key={`${x},${y}`} points={flat(x, y, x + 1.6, y + 1.6, 0.0005)} fill={ISO.floor[2]} opacity={0.35} />)}
        {Array.from({ length: 44 }, (_, k) => -40 + k * 1.6).map((x) => <polyline key={x} points={ptsAttr([P(x, -14, 0.001), P(x, 0.62, 0.001)])} stroke={ISO.floor[1]} strokeWidth={2} />)}
        {Array.from({ length: 10 }, (_, k) => -14 + k * 1.6).map((y) => <polyline key={y} points={ptsAttr([P(-40, y, 0.001), P(30, y, 0.001)])} stroke={ISO.floor[1]} strokeWidth={2} />)}
        <polygon points={ptsAttr([P(pitA, -0.65, -1.6), P(pitB, -0.65, -1.6), P(pitB, -0.65, 0), P(pitA, -0.65, 0)])} fill={ISO.stone[2]} />
        <polygon points={flat(pitA, -0.65, pitB, 0.62, -1.6)} fill={ISO.stone[1]} />
        <polygon points={ptsAttr([P(-40, 0.62, -1.6), P(pitA, 0.62, -1.6), P(pitA, 0.62, 0), P(-40, 0.62, 0)])} fill={ISO.stone[1]} />
        <polygon points={ptsAttr([P(pitB, 0.62, -1.6), P(30, 0.62, -1.6), P(30, 0.62, 0), P(pitB, 0.62, 0)])} fill={ISO.stone[1]} />
        <polygon points={ptsAttr([P(pitA, -0.65, -1.6), P(pitA, 0.62, -1.6), P(pitA, 0.62, 0), P(pitA, -0.65, 0)])} fill={ISO.stone[2]} />
      </g>)}
      <Ordered things={things} pl={pl} />
    </g>
  );
};

// ------------------------------------------------------------------------------------------------------------------------------- overlays
/** The hook text (B41, B44): three lines in black boxes, the key words yellow, sized to stay inside SAFE; on the hook and back over the last 0.5 s. */
const HookText: React.FC<{ op: number }> = ({ op }) => {
  if (op <= 0) return null;
  const lines: [string, string][] = [["", "Separuh"], ["tangga di", ""], ["", "bawah lantai"]];
  const fs = Math.min(136, ...lines.map(([a, k2]) => (136 * (SAFE.right - SAFE.left - 90)) / textWidthEstimate(a + k2, 136)));
  return (
    <g opacity={op}>
      {lines.map(([a, k2], i) => {
        const w = textWidthEstimate(a + k2, fs) + 76, y = 190 + i * (fs + 44);
        return <g key={i}><rect x={SAFE.left} y={y} width={w} height={fs + 30} rx={22} fill={BLACK} /><text x={SAFE.left + 38} y={y + fs * 0.95} fontSize={fs} fill={WHITE} style={bold}>{a}<tspan fill={YELLOW}>{k2}</tspan></text></g>;
      })}
    </g>
  );
};
/** Behind the hook (B95: the hero's own material): the grooved aluminium of a step's tread, seen at the iso angle, with a soft sheen. */
const TreadBackdrop: React.FC = () => (
  <g>
    <rect width={W} height={H} fill={ISO.metal[2]} />
    <rect width={W} height={H} fill={G1} opacity={0.22} />
    {Array.from({ length: 90 }, (_, k) => { const c = -1200 + k * 34; return <polyline key={k} points={`${c},0 ${c + H * 1.732},${H}`} stroke={ISO.metal[1]} strokeWidth={9} opacity={0.5} />; })}
    {[[220, 520], [820, 1500]].map(([x, y], i) => <ellipse key={i} cx={x} cy={y} rx={520} ry={180} fill={WHITE} opacity={0.06} transform={`rotate(30 ${x} ${y})`} />)}
  </g>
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
  // the last frame is total - 1/FPS: the loop-back fade ends there so the last frame is frame 0
  const last = Pl.total - 0.06;
  const hookOp = (1 - clamp01((t - Pl.revealEnd + 0.4) / 0.4)) + (t > m.outro ? clamp01((t - (last - 0.5)) / 0.5) : 0);
  const sc = (pl: PlaceId, p: P3): P2 => toScreen(cam, stripAt(pl, p));
  const wheelAt = (s0: number, wh: readonly [number, number], y: number): P2 => sc("rel", W3(s0 + wh[0], y, zAt(s0) + wh[1]));
  const sp = (pl: PlaceId, s0: number, y: number, dz: number) => sc(pl, W3(s0, y, zAt(Math.min(s0, S)) + dz));
  const tags: { text: string; at: P2; from: number; to: number }[] = [
    { text: "Rantai", at: sp("mal", 5.5, 0.55, -0.17), from: m.dirantai, to: m.ujung - 0.1 },
    { text: "Motor", at: sc("mal", W3(S + R + 0.7, 0.35, PIT_Z + 0.75)), from: m.motor, to: m.anak - 0.1 },
    { text: "Roda gigi", at: sc("mal", W3(TOP_C.s, 0.6, TOP_C.z)), from: m.roda, to: m.anak - 0.1 },
    { text: "Jalur pulang", at: sc("mal", W3(6, 0.6, zAt(6) - 2 * R)), from: m.turun, to: m.rata - 0.1 },
    { text: "Dua roda", at: wheelAt(S - 3.0, [-0.2, -0.17], 0.58), from: m.roda2, to: m.rel - 0.1 },
    { text: "Dua rel", at: wheelAt(S - 3.6, [-0.2, -0.24], 0.58), from: m.rel, to: m.jauh - 0.1 },
    { text: "Berjauhan", at: wheelAt(S - 3.4, [-0.2, -0.2], 0.58), from: m.jauh, to: m.rapat - 0.1 },
    { text: "Merapat", at: wheelAt(S - 0.6, [-0.2, -0.22], 0.58), from: m.rapat, to: m.sisir - 0.1 },
    { text: "Sisir", at: sc("sisir", W3(S - 0.2, 0.2, EH)), from: m.sisirW, to: m.alur - 0.1 },
    { text: "Alur", at: sc("sisir", W3(S - 0.45, 0.25, zAt(S - 0.45))), from: m.alur, to: m.celah - 0.1 },
    { text: "Celah kecil", at: sc("sisir", W3(S - 0.2, 0.35, EH - 0.005)), from: m.celah, to: m.pegangan - 0.1 },
    { text: "Pegangan tangan", at: sp("mal", S - 3.2, -0.58, 0.94), from: m.pegangan + 0.1, to: m.sama - 0.2 },
    { text: "Roda gigi sama", at: sc("mal", W3(S + 0.3, -0.56, (TOP_C.z + EH + 0.94) / 2)), from: m.sama - 0.1, to: m.seiring - 0.1 },
  ];
  // "seiring": one mark on the handrail and one on a step, moving together
  const mk = (() => { const s0 = 4.5 + Pl.V * (t - m.seiring); return { a: sp("mal", s0, -0.58, 0.94), b: sp("mal", s0, 0, 0.01) }; })();
  const markOn = t >= m.seiring - 0.1 && t < m.jadi;
  return (
    <div style={{ position: "absolute", inset: 0, width: W, height: H }}>
      <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: "absolute", inset: 0 }}>
        {React.createElement(sh().ShadeDefs)}
        <rect width={W} height={H} fill={ISO.wall[2]} />
        <rect width={W} height={H} fill={WALL} opacity={1 - sw} />
        {sw < 1 && <g opacity={1 - sw}><TreadBackdrop /></g>}
        <LineCtx.Provider value={lineW(cam.zoom)}><g transform={layerTransform(cam, 1)}>
          {near("mal") && <Place at={PLACE.mal} id="mal"><Mall pl="mal" t={t} Pl={Pl} sw={sw} lod={0} s0={-1} s1={S + 2} /></Place>}
          {near("rel") && <Place at={PLACE.rel} id="rel"><Mall pl="rel" t={t} Pl={Pl} sw={1} lod={1} s0={S - 7} s1={S + 2} /></Place>}
          {near("sisir") && <Place at={PLACE.sisir} id="sisir"><Mall pl="sisir" t={t} Pl={Pl} sw={1} lod={2} s0={S - 2} s1={S + 1} /></Place>}
        </g></LineCtx.Provider>
        {markOn && <g>{[mk.a, mk.b].map((q, i) => <circle key={i} cx={q[0]} cy={q[1]} r={16} fill={YELLOW} stroke={BLACK} strokeWidth={4} />)}</g>}
        {tags.filter((g) => t >= g.from && t < g.to).map((g) => <NumberLabel key={g.text} text={g.text} x={Math.min(760, Math.max(320, g.at[0]))} y={Math.max(560, Math.min(1300, g.at[1] - 170))} ax={g.at[0]} ay={g.at[1]} fs={44} t={t} start={g.from} end={g.to} />)}
        {t >= m.setengah && t < m.jadi && <Pill text="±0,5 m/detik" x={540} y={640} fs={64} t={t} start={m.setengah} />}
        {top && <TopText key={top.id} kicker={top.kicker || undefined} headline={top.headline} t={t - top.a} />}
        <HookText op={clamp01(hookOp)} />
        {beat.kind !== "outro" && beat.kind !== "hook" && <CaptionLayer beat={beat} t={bt} />}
      </svg>
    </div>
  );
};
