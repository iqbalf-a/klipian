/* Tas Aneh, Yang Jatuh dari Langit episode 1 (look blocky, Soft 3D; fiction, docs/blok-town-tas-merah.md): the bag nobody can lift, and the afternoon I took it because I needed something
   to put my cilok in. Moments, staging and shots are in cast.ts, the square in world.ts, the people in people.ts; the peaks are the table of TREATMENT.md (B198). The lift has no effect. */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BlockCaptions } from "../../src/blocky/BlockText.tsx";
import { impactOffset } from "../../src/blocky/camera.ts";
import { hash } from "../../src/blocky/lowpoly.ts";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { Aura, CubeDebris, DustCloud as Puffs, Lightning, Shockwave, SpeedLines } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { camAt, clock, DUSK0, LOOP_AT, on, placeOf, R, shotAt, T, tilt } from "./cast.ts";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import { Trailer } from "./Trailer.tsx";
import WORDS from "./words.json";
import { buildWorld } from "./world.ts";

export const story = storyJson as unknown as StoryT;
type P3 = [number, number, number];
/** studs of the set to the metres of the effects' group */
const m = (p: P3): P3 => [p[0] / 2, p[1] / 2, p[2] / 2];
const JADE = ["#2fe08a", "#12a05c", "#ffe27a"];

/** the peaks: [second, studs of jolt, degrees of lens punch] (TREATMENT.md) */
const PEAKS: [number, number, number][] = [[T.putus, 0.55, 4], [T.aura + 0.5, 0.5, 7], [T.tanah, 0.45, 5], [T.satu - 0.1, 1.1, 5]];
const kick = (t: number) => PEAKS.reduce((s, [a, amp, f]) => { const u = (t - a) / 0.5; return u < 0 || u >= 1 ? s : { y: s.y + impactOffset(t - a, 0.5, amp), fov: s.fov + f * (1 - u) ** 3 }; }, { y: 0, fov: 0 });
const SHAKES: [number, number, number][] = [[T.narikD - 0.3, T.putus, 0.02], [T.putus, T.putus + 0.5, 0.06], [T.dia, T.aura + 0.5, 0.012], [T.aura + 0.5, T.tanah, 0.045], [T.tanah, T.satu - 0.1, 0.05], [T.satu - 0.1, T.miring + 0.9, 0.16], [T.narik - 0.2, LOOP_AT, 0.03]];
const tremble = (t: number) => SHAKES.reduce((s, [a, b, k]) => (t > a && t < b ? Math.max(s, k * Math.min(1, (b - t) / 0.3)) : s), 0);

const add = (color: string, opacity: number) => <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} fog={false} />;
/** the clouds of a hit, but never one that swallows the lens: they shrink as the ring they fly out to comes near it */
const DustCloud: React.FC<React.ComponentProps<typeof Puffs>> = (q) => { const c = m(camAt(q.t).pos), size = q.size ?? 0.5, near = Math.hypot(c[0] - q.p[0], c[1] - q.p[1], c[2] - q.p[2]) - 1.15 * (q.spread ?? 1.4), k = Math.min(1, near / (size * 6)); return k < 0.08 ? null : <Puffs {...q} size={size * k} />; };
/** heavy light: bars that fall (or climb) round a point */
const Bars: React.FC<{ t: number; from: number; to: number; at: P3; w: number; h: number; color: string; n?: number; th?: number; up?: boolean }> = ({ t, from, to, at, w, h, color, n = 60, th = 0.07, up }) => {
  if (t < from || t > to) return null; const fade = Math.min(1, (t - from) / 0.08, (to - t) / 0.25);
  return <>{Array.from({ length: n }, (_, k) => { const u = ((t - from) * (2.2 + 1.6 * hash(k, 1, 3)) + hash(k, 2, 3)) % 1, y = (up ? u : 1 - u) * h, l = h * (0.12 + 0.16 * hash(k, 5, 3)); return <mesh key={k} position={[at[0] + (hash(k, 3, 3) - 0.5) * w, at[1] + y, at[2] + (hash(k, 4, 3) - 0.5) * w]} renderOrder={5}><boxGeometry args={[th * (0.5 + hash(k, 6, 3)), l, th]} />{add(color, 0.75 * fade * Math.sin(Math.PI * u))}</mesh>; })}</>;
};
/** the wall of air that runs over the city: [when, how long, radius, height, colour] */
const Wall: React.FC<{ t: number; at: number; life: number; r: number; h: number; color: string; p?: P3 }> = ({ t, at, life, r, h, color, p = [0, 0, 0] }) => { const u = (t - at) / life; if (u <= 0 || u >= 1) return null; const q = r * (1 - (1 - u) ** 2.4) + 0.5, c = m(camAt(t).pos), clear = Math.min(1, Math.abs(q - Math.hypot(c[0] - p[0], c[2] - p[2])) / 3); /* it thins out while it runs through the lens */ return <group position={p}>{[1, 0.94, 0.86].map((s, i) => <mesh key={i} scale={[q * s, h * (0.4 + 0.6 * u) * (1 - 0.25 * i), q * s]} position={[0, h * 0.2 * (1 - 0.25 * i), 0]} renderOrder={5}><cylinderGeometry args={[1, 0.98, 0.5, 80, 1, true]} />{add(color, 0.34 * clear * (1 - u) ** 1.2)}</mesh>)}</group>; };

const Effects: React.FC<{ t: number }> = ({ t }) => {
  const within = (a: number, b: number) => t >= a && t <= b, j = placeOf("jarot", t), cam = camAt(t).pos, far = Math.hypot(cam[0] - j.p[0], cam[2] - j.p[2]), jp = m([j.p[0] - 2.6 * (cam[0] - j.p[0]) / far, j.p[1], j.p[2] - 2.6 * (cam[2] - j.p[2]) / far]), big = t > T.aura + 0.5, a = tilt(t), rim = (k: number): P3 => { const q = Math.PI * (0.62 + 0.76 * (k / 9)); return [Math.cos(q) * (R + 0.4) / 2, 0.15, Math.sin(q) * (R + 0.4) / 2]; };
  return (
    <>
      {/* the cable of the crane gives: dust under the hook and round the feet of the lorry */}
      <DustCloud p={[1, 0.05, 0.1]} t={t} at={T.putus + 0.4} size={0.16} n={6} spread={0.7} color="#c9b596" shade="#83705c" life={0.9} />{[0, 1, 2].map((k) => <DustCloud key={"l" + k} p={[4.2 + 1.2 * k, 0.05, -1.4 - 1.4 * k]} t={t} at={T.putus + 0.16 + 0.05 * k} size={0.5} n={7} spread={2} color="#c9b596" shade="#83705c" life={1} />)}
      {/* Bang Jarot gathers it, then lets all of it out */}
      {within(T.dia - 0.1, T.tasnya - 0.1) && <Aura p={jp} t={t + 3} from={0} to={T.tasnya - 0.1 + 3} colors={JADE} h={big ? 7.5 : 3.4} r={big ? 2.7 : 1.1} n={big ? 15 : 13} />}
      {within(T.aura + 0.5, T.miring + 1.5) && <><Bars t={t} from={T.aura + 0.5} to={T.miring + 1.5} at={jp} w={11} h={16} color="#3fdc8e" n={40} up />{[0, 1, 2, 3, 4, 5].map((k) => <Lightning key={k} a={[jp[0], jp[1] + 0.9, jp[2]]} b={[jp[0] + 6.5 * Math.sin(k * 1.05), jp[1] + 0.2 + 4 * hash(k, 1, 2), jp[2] - 1 + 6 * Math.cos(k * 1.05)]} t={t + k * 0.03} from={T.aura + 0.5} to={T.satu} color="#8affc4" w={0.09} branches={2} />)}</>}
      <Wall t={t} at={T.aura + 0.5} life={1.3} r={22} h={5} color="#9affc8" /><Shockwave p={[0, 0.06, 0]} t={t} at={T.aura + 0.5} r={11} shards={14} color="#d8ffe8" />
      {Array.from({ length: 9 }, (_, k) => <DustCloud key={"a" + k} p={[Math.sin(k * 0.7) * 7, 0.1, Math.cos(k * 0.7) * 7]} t={t} at={T.aura + 0.52} size={0.6} n={7} spread={3.4} color="#c9b596" shade="#83705c" life={1.1} />)}
      {/* the ground */}
      {within(T.tanah - 0.05, T.satu + 0.6) && <><CubeDebris p={[0, 0.1, 0]} t={t} at={T.tanah} n={34} size={0.34} speed={6} colors={["#c0b09a", "#a8937c", "#6d5444"]} />{[0, 1, 2, 3, 4].map((k) => <CubeDebris key={k} p={[Math.sin(k * 1.26) * 6, 0.1, Math.cos(k * 1.26) * 6]} t={t} at={T.tanah + 0.35 + 0.06 * k} n={9} size={0.26} speed={4.6} colors={["#c0b09a", "#a8937c"]} />)}</>}
      {Array.from({ length: 9 }, (_, k) => <DustCloud key={"c" + k} p={[Math.sin(k * 0.7 + 0.3) * 8, 0.1, Math.cos(k * 0.7 + 0.3) * 8]} t={t} at={T.tanah + 0.3 + 0.04 * k} size={0.5} n={6} spread={2.2} color="#c9b596" shade="#83705c" life={0.9} />)}
      {/* the whole square comes out of the ground */}
      {within(T.satu - 0.15, T.tasnya + 1.5) && <>{[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((k) => <React.Fragment key={k}><DustCloud p={rim(k)} t={t} at={T.satu - 0.08 + 0.05 * k} size={1.3} n={8} spread={4.6} color="#b89c7c" shade="#6f5a49" life={1.7} /><DustCloud p={rim(k)} t={t} at={T.satu + 0.9 + 0.07 * k} size={1} n={7} spread={4} color="#b89c7c" shade="#6f5a49" life={1.6} /></React.Fragment>)}
        {[1, 3, 5, 7].map((k) => { const p = rim(k); return <CubeDebris key={"d" + k} p={[p[0], p[1] + 1, p[2]]} t={t} at={T.satu + 0.1 * k} n={12} size={0.7} speed={5.5} colors={["#6d5444", "#523d33", "#8c7461"]} />; })}
        {Array.from({ length: 26 }, (_, k) => { const u = t - T.satu - 0.3 - 1.9 * hash(k, 1, 77), q = Math.PI * (0.6 + 0.8 * hash(k, 2, 77)), y = on(Math.cos(q) * (R - 1), 0, t)[1] - 2 - 4.9 * u * u * 2; return u > 0 && y > -2 && a > 0 ? <mesh key={"r" + k} position={m([Math.cos(q) * (R + 0.4 + u), y, Math.sin(q) * (R - 1)])} rotation={[k + u * 4, u * 3, k]} scale={0.14 + 0.34 * hash(k, 3, 77)} castShadow><icosahedronGeometry args={[1, 0]} /><meshStandardMaterial color={k % 2 ? "#6d5444" : "#8c7461"} roughness={0.95} /></mesh> : null; })}</>}
    </>
  );
};

const BLOOM: [number, number, number] = [0.42, 0.5, 1.3];
const Stage: React.FC<{ t: number }> = ({ t: t0 }) => {
  const { gl, scene, camera } = useThree(), t = clock(t0);
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); world.soft.push(...cast.soft); return { world, cast }; }, [gl]);
  const c = camAt(t0), s = shotAt(t0), env = set.world.env(t0);
  // the lens is set while rendering, not after: the auras turn to the lens, and one frame late they stand in front of the person at every cut
  { const k = kick(t), j = tremble(t), jx = j * Math.sin(t * 61), jy = j * Math.sin(t * 47 + 1) + k.y; camera.position.set(c.pos[0] + jx, Math.max(0.35, c.pos[1] + jy), c.pos[2]); camera.lookAt(c.look[0] + jx, c.look[1] + jy, c.look[2]); (camera as THREE.PerspectiveCamera).fov = c.fov + k.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
  useLayoutEffect(() => {
    set.world.update(t0, camera); set.cast.update(t0, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power;
  });
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2} ref={(g) => { if (g && !set.world.soft.includes(g)) set.world.soft.push(g); }}><Effects t={t} /></group>
      <OutdoorLens focus={() => Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={s.r > 36 ? 0.15 : 0.9} ao={0.85} hide={set.world.soft} bloom={BLOOM} />
    </>
  );
};

/** focus lines: [from, for how long, where they run to (x, y), how close they come] */
const LINES: [number, number, number, number, number][] = [[T.putus, 0.4, 0.5, 0.45, 0.26], [T.aura + 0.5, 0.7, 0.5, 0.5, 0.2], [T.tanah, 0.45, 0.5, 0.48, 0.24]];

/** the name of the film, once, in plain letters: [in, full, out, gone] */
const NAME = [T.ketemu + 0.55, T.ketemu + 0.95, T.ketemu + 2.45, T.ketemu + 2.95];
const Title: React.FC<{ t: number }> = ({ t }) => { const [a, b, c, d] = NAME; if (t < a || t > d) return null; const k = Math.min(1, (t - a) / (b - a), (d - t) / (d - c)), ink: React.CSSProperties = { color: "#fff", fontFamily: "Outfit, sans-serif", textAlign: "center", paintOrder: "stroke", WebkitTextStroke: "14px #1b1420", opacity: k }; return <div style={{ position: "absolute", left: 60, right: 60, top: 400, transform: `translateY(${(1 - k) * 18}px)` }}><div style={{ ...ink, fontWeight: 900, fontSize: 138, lineHeight: 1.02 }}>YANG JATUH DARI LANGIT</div><div style={{ ...ink, fontWeight: 700, fontSize: 58, marginTop: 26, WebkitTextStroke: "10px #1b1420" }}>Episode 1: Tas Aneh</div></div>; };

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30, trailer = t < DUSK0 || t >= LOOP_AT, film = { width: 1080, height: 1920, shadows: true, camera: { fov: 46, near: 0.25, far: 1700 }, gl: { antialias: false } } as const;
  return (
    <AbsoluteFill style={{ backgroundColor: "#d8a890" }}>
      {trailer ? <ThreeCanvas key="4" {...film}><Trailer t={t} /></ThreeCanvas> : <ThreeCanvas key="1" {...film}><Stage t={t} /></ThreeCanvas>}
      {LINES.map(([a, d, x, y, i], k) => <SpeedLines key={k} t={t} from={a} to={a + d} cx={x} cy={y} ink={k % 2 === 0} inner={i} n={64} />)}
      <Title t={t} />
      {t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
