/* Di kota ini, semua orang tunduk ke raksasa, kecuali aku (look blocky, Soft 3D; pure fiction, profiles/blok-town.md rule 24): five giants rule a city that lies flat for them; one man with an
   ice pop does not, and lightning comes out from under his shoe. Fiction, no facts (B148). The moments, the staging and the shots are in cast.ts, the giants in giants.ts, the city and the
   sky in world.ts, the people in people.ts; the peaks are the table of TREATMENT.md (B198: more of them and thicker than before, ian 2026-12-27). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import { impactOffset } from "../../src/blocky/camera.ts";
import { hash } from "../../src/blocky/lowpoly.ts";
import { OutdoorLens } from "../../src/blocky/outdoor.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { AngerMark, Aura, Beam, Burst, CubeDebris, DustCloud, Explosion, Gloom, ImpactFrame, Lightning, Rays, ScreenFlash, Shockwave, Slash, SpeedLines, Streaks, Sweat, Trail, Twinkle } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { BLOCK_DOWN, block, camAt, clock, giantOf, LOOP_AT, shotAt, SHARD, sky, T, TOTAL, TOWER, WAIT, Z2, type Piece } from "./cast.ts";
import { hammer, HIT, hornAt, mouthOf } from "./giants.ts";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildWorld, EYE } from "./world.ts";

export const story = storyJson as unknown as StoryT;
type P3 = [number, number, number];
/** studs of the set to the metres of the effects' group */
const m = (p: P3): P3 => [p[0] / 2, p[1] / 2, p[2] / 2];
const BLUE = ["#5fc8ff", "#2f7bff", "#b8ecff"], GOLD = ["#ffd24a", "#ff9a1f", "#fff2b0"], EVIL = ["#ff3a24", "#8a0f1c", "#ff8a3a"], VIOLET = ["#c070ff", "#7a2fd8", "#f0c8ff"];

/** the peaks: [second, studs of shake, degrees of lens punch] (TREATMENT.md) */
const PEAKS: [number, number, number][] = [[T.tunduk + 0.12, 0.5, 5], [T.bunyi, 0.25, 4], [T.nempel, 0.5, 5], [T.cukur + 0.2, 0.12, 3], [T.nikah + 0.2, 0.12, 3], [T.bengkok + 0.15, 0.25, 4], [T.terompet2 + 0.2, 0.3, 4], [T.tunduk1 + 0.05, 0.5, 6], [T.duar1, 0.5, 8], [T.duar2, 0.7, 9], [HIT, 0.8, 9], [T.pecah + 0.05, 0.4, 5], [T.tangkap, 0.7, 8], [BLOCK_DOWN, 0.25, 3], [T.api, 0.5, 7], [T.TUNDUK, 0.35, 8], [T.bum, 2.0, 7], [T.jatuh, 0.4, 4], [T.menaraN + 0.12, 0.6, 5], [T.gunungN + 0.1, 1.4, 5], [T.retak, 0.7, 8], [T.adaMata, 0.5, 7], [T.berhenti, 0.5, 5], [T.melotot, 0.6, 9], [T.terbang + 0.05, 0.4, 5], [T.sepatu, 0.35, 5], [T.sepatu + 0.16, 0.3, 4], [T.sarung, 0.35, 5], [T.sarung + 0.14, 0.3, 4], [T.helm + 0.05, 0.45, 6], [T.pasang, 0.35, 7], [T.nutup + 0.3, 1.6, 5], [T.duar3, 2.2, 10], [T.naik, 0.5, 5], [T.TUNDUK2, 0.4, 9], [T.runtuh, 2.4, 7], [T.lutut, 3.4, 8], [T.nunduk + 0.4, 0.5, 5], [T.tundukA + 0.3, 0.4, 4], [T.duar4, 0.16, 7]];
const kick = (t: number) => PEAKS.reduce((s, [a, amp, f]) => { const u = (t - a) / 0.5; return u < 0 || u >= 1 ? s : { y: s.y + impactOffset(t - a, 0.5, amp), fov: s.fov + f * (1 - u) ** 3 }; }, { y: 0, fov: 0 });
const SHAKES: [number, number, number][] = [[T.bunyi, T.satuKota, 0.05], [T.api, T.nggakApa - 0.2, 0.09], [T.kesal, T.akuCuma, 0.012], [T.menara, T.menaraN + 0.4, 0.1], [T.gunung, T.gunungN + 0.5, 0.35], [T.retak, T.balik + 0.6, 0.06], [T.gemetar6 - 0.2, T.terbang, 0.05], [T.tangan, T.jari, 0.05], [T.terusL, T.duar3, 0.025], [T.duar3, T.depan - 0.2, 0.16], [T.runtuh, T.makhluk - 0.2, 0.3], [T.makhluk, T.lutut, 0.35]];
const tremble = (t: number) => SHAKES.reduce((s, [a, b, k]) => (t > a && t < b ? Math.max(s, k) : s), 0);

/** the frames that go stark: first black and white turned over, then stark, then a flash (three frames, on the hits only) */
const STARK = [T.duar1, T.duar2, HIT, T.tangkap, T.TUNDUK, T.melotot, T.pasang, T.duar3, T.TUNDUK2, T.lutut, T.duar4];

// ---- this video's own effects ----
const add = (color: string, opacity: number) => <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} fog={false} />;
/** sound you can see: thick rings that leave p along d, one after another */
const Rings: React.FC<{ p: P3; d: P3; t: number; from: number; to: number; r: number; len: number; color?: string; n?: number }> = ({ p, d, t, from, to, r, len, color = "#ffd9a0", n = 5 }) => {
  if (t < from || t > to + 0.5) return null;
  const D = new THREE.Vector3(...d).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D);
  return <>{Array.from({ length: n }, (_, k) => { const u = (t - from) * 1.5 - k / n, w = u - Math.floor(u); if (u < 0 || t - w / 1.5 > to) return null; return <mesh key={k} position={[p[0] + D.x * len * w, p[1] + D.y * len * w, p[2] + D.z * len * w]} quaternion={q} scale={r * (0.25 + 1.2 * w)} renderOrder={5}><torusGeometry args={[1, 0.075 * (1.15 - w), 10, 48]} />{add(color, 0.95 * (1 - w))}</mesh>; })}</>;
};
/** the weight of a word: bright bars that rain straight down over the whole street */
const Weight: React.FC<{ t: number; from: number; to: number; at: P3; w: number; h: number; color: string; n?: number; th?: number; up?: boolean }> = ({ t, from, to, at, w, h, color, n = 60, th = 0.07, up }) => {
  if (t < from || t > to) return null;
  const fade = Math.min(1, (t - from) / 0.08, (to - t) / 0.25);
  return <>{Array.from({ length: n }, (_, k) => { const u = ((t - from) * (2.4 + 1.6 * hash(k, 1, 3)) + hash(k, 2, 3)) % 1, y = (up ? u : 1 - u) * h, l = h * (0.12 + 0.16 * hash(k, 5, 3)); return <mesh key={k} position={[at[0] + (hash(k, 3, 3) - 0.5) * w, at[1] + y, at[2] + (hash(k, 4, 3) - 0.5) * w]} renderOrder={5}><boxGeometry args={[th * (0.5 + hash(k, 6, 3)), l, th]} />{add(color, 0.8 * fade * Math.sin(Math.PI * u))}</mesh>; })}</>;
};
/** stones that lose their weight round him */
const Lift: React.FC<{ t: number; from: number; to: number; at: P3; r: number; n?: number; color?: string }> = ({ t, from, to, at, r, n = 26, color = "#77777f" }) => t < from || t > to ? null : <>{Array.from({ length: n }, (_, k) => { const a = k * 2.4, q = r * (0.35 + 0.65 * hash(k, 1, 4)), u = Math.max(0, t - from - 0.35 * hash(k, 2, 4)), s = (0.08 + 0.2 * hash(k, 3, 4) ** 2) * Math.min(1, u * 5); return <mesh key={k} position={[at[0] + Math.cos(a) * q, at[1] + 1.3 * u * (0.5 + hash(k, 4, 4)), at[2] + Math.sin(a) * q]} rotation={[u * 3 + k, u * 2, k]} scale={s} castShadow><boxGeometry args={[1, 0.8, 0.9]} /><meshStandardMaterial color={color} roughness={0.9} emissive="#5fc8ff" emissiveIntensity={0.12} /></mesh>; })}</>;
/** bolts from one foot: along the ground first, then up; `up` for the ones that climb */
const Bolts: React.FC<{ p: P3; t: number; at: number; life: number; n: number; r: number; h: number; w: number; color: string }> = ({ p, t, at, life, n, r, h, w, color }) => t < at || t > at + life ? null : <>{Array.from({ length: n }, (_, k) => { const a = (k / n) * Math.PI * 2 + 0.5 * hash(k, 1, 6), q = r * (0.6 + 0.6 * hash(k, 2, 6)), lo = k % 3 === 0; return <Lightning key={k} a={p} b={[p[0] + Math.cos(a) * q, lo ? 0.15 : h * (0.45 + 0.6 * hash(k, 3, 6)), p[2] + Math.sin(a) * q]} t={t + k * 0.031} from={at} to={at + life * (0.6 + 0.4 * hash(k, 4, 6))} color={color} w={w * (lo ? 0.7 : 1)} branches={3} />; })}</>;

const Effects: React.FC<{ t: number }> = ({ t }) => {
  const on = (a: number, b: number) => t >= a && t <= b, gp = (i: number, u = t): P3 => m(giantOf(i, u).p), foot: P3 = [0, 0.05, Z2 / 2], ids = Object.keys(WAIT) as Piece[];
  return (
    <>
      {/* the rule of the giants: red heat round them, dust where the city drops */}
      {on(-1, T.zirah) && [0, 1, 2].map((i) => <Aura key={i} p={gp(i)} t={t + 2} from={0} to={T.zirah + 3} colors={EVIL} h={24} r={6} n={18} />)}
      {on(T.tunduk, T.lima + 1) && [[-3, -3], [3, -4], [-3.4, -8], [3.2, -10], [0, -15], [-5, -18], [5, -20]].map(([x, z], i) => <DustCloud key={i} p={[x, 0.1, z]} t={t} at={T.tunduk + 0.16 + 0.02 * i} size={0.55} n={9} spread={2} life={0.8} />)}
      <Shockwave p={[0, 0.06, -4]} t={t} at={T.tunduk + 0.14} r={9} shards={16} />
      {on(T.zirah - 0.1, T.tiap) && <Aura p={gp(0)} t={t} from={T.zirah - 0.1} to={T.tiap} colors={EVIL} h={23} r={6.5} n={20} />}
      {[-1, 1].map((k) => <Twinkle key={k} p={[k * 0.6, 16.9, -30]} t={t} at={T.mata + 0.04} size={3.4} color="#ff5a3a" />)}
      {on(T.tiap, T.satuKota) && (() => { const g = giantOf(3, t), h = hornAt(g.k, g), d: P3 = [0, -Math.sin(h.rx), Math.cos(h.rx)]; return <Rings p={m([h.p[0], h.p[1] + d[1] * 15.5, h.p[2] + d[2] * 15.5])} d={d} t={t} from={T.bunyi - 0.05} to={T.satuKota} r={4.4} len={16} color="#ffc27a" n={6} />; })()}
      {on(T.nempel - 0.3, T.cukur0) && [0, 1, 2, 3, 4, 5].map((i) => <DustCloud key={i} p={[(i % 2 ? 4.8 : -4.8), 0.1, -3 - i * 2.6]} t={t} at={T.nempel - 0.02 + 0.03 * i} size={0.5} n={9} spread={1.8} life={0.8} />)}
      <DustCloud p={[4.8, 0.12, -6.4]} t={t} at={T.cukur + 0.24} size={0.34} n={10} spread={1.4} life={0.7} />
      <DustCloud p={[0, 0.35, 14.4]} t={t} at={T.nikah + 0.24} size={0.34} n={10} spread={1.4} life={0.7} />
      <Shockwave p={[5.2, 0.12, -26]} t={t} at={T.bengkok + 0.15} r={3.4} /><CubeDebris p={[5.2, 0.3, -26]} t={t} at={T.bengkok + 0.12} n={16} size={0.22} speed={5} />
      {/* the first step */}
      {on(T.terompet2, T.akuLagi) && [0, 1, 2, 3].map((i) => <DustCloud key={i} p={[i % 2 ? 3 : -3, 0.1, -2.6 - i * 1.6]} t={t} at={T.terompet2 + 0.24} size={0.4} n={9} spread={1.5} life={0.7} />)}
      {on(T.pertama, T.kamu) && <Aura p={gp(0)} t={t} from={T.nengok - 0.1} to={T.kamu + 0.2} colors={EVIL} h={24} r={6.5} n={20} />}
      <Rings p={m(mouthOf(0, T.tunduk1))} d={[0, -0.62, 0.8]} t={t} from={T.tunduk1} to={T.tunduk1 + 0.5} r={5} len={15} color="#ff6a4a" n={5} />
      {on(T.duar1 - 0.1, T.selangkah2) && <><Bolts p={[0.1, 0.1, -0.1]} t={t} at={T.duar1} life={1.2} n={11} r={8} h={11} w={0.17} color="#5fc0ff" /><Bolts p={[0.1, 0.1, -0.1]} t={t} at={T.petir} life={2} n={9} r={9} h={14} w={0.2} color="#7fd4ff" /><CubeDebris p={[0.1, 0.1, -0.1]} t={t} at={T.duar1} n={26} size={0.26} speed={6.5} colors={["#5b5d64", "#77797f", "#3f4148"]} /><DustCloud p={[0.1, 0.1, -0.1]} t={t} at={T.duar1 + 0.03} size={0.75} n={14} spread={4} life={1.1} /><Shockwave p={[0.1, 0.07, -0.1]} t={t} at={T.duar1} r={8} shards={18} color="#dff6ff" shard="#6b6d74" /><Burst p={[0.1, 0.2, -0.1]} t={t} at={T.duar1} size={2.6} /></>}
      {on(T.duar2 - 0.1, T.dia + 0.6) && <><Bolts p={[-0.1, 0.1, -1.2]} t={t} at={T.duar2} life={1.5} n={13} r={11} h={17} w={0.24} color="#5fc0ff" /><CubeDebris p={[-0.1, 0.1, -1.2]} t={t} at={T.duar2} n={32} size={0.34} speed={8} colors={["#5b5d64", "#77797f", "#3f4148"]} /><DustCloud p={[-0.1, 0.1, -1.2]} t={t} at={T.duar2 + 0.03} size={0.95} n={14} spread={5} life={1.1} /><Shockwave p={[-0.1, 0.07, -1.2]} t={t} at={T.duar2} r={11} shards={20} color="#dff6ff" shard="#6b6d74" /></>}
      {/* the hammer and the building */}
      {on(T.palu, T.yang) && <><Slash p={[0, 14, -7]} t={t} at={HIT - 0.16} r={13} angle={1.5} color="#ff5a3a" dur={0.5} /><Streaks path={(u) => m(hammer(u).head)} t={t} from={HIT - 0.26} to={HIT + 0.1} n={16} len={7} r={1.8} color="#ffffff" /><Burst p={[0, 2.3, -1.6]} t={t} at={HIT} size={3} /><Shockwave p={[0, 0.07, -1.1]} t={t} at={HIT} r={12} shards={20} /><DustCloud p={[0, 0.1, -1.1]} t={t} at={HIT + 0.02} size={1.0} n={14} spread={5} life={1.0} /><CubeDebris p={[0, 0.2, -1.1]} t={t} at={HIT} n={22} size={0.3} speed={7} colors={["#5b5d64", "#77797f", "#a3222a"]} /></>}
      <Explosion p={[0, 1.6, -1.2]} t={t} at={T.yang + 0.1} size={1.7} ring="#ff5a3a" />
      <Sweat p={[2.1, 17.6, -11]} t={t} from={T.palunya + 0.2} to={T.kedua - 0.15} size={1.3} />
      {on(T.lempar, T.taruh) && <><Streaks path={(u) => m(block(u).p)} t={t} from={T.lempar} to={T.tangkap} n={22} len={9} r={3.2} color="#ffffff" /><DustCloud p={foot} t={t} at={T.tangkap} size={0.9} n={16} spread={5} life={0.5} /><Shockwave p={[0, 0.07, Z2 / 2]} t={t} at={T.tangkap} r={13} shards={22} /><CubeDebris p={foot} t={t} at={T.tangkap} n={26} size={0.32} speed={7} colors={["#5b5d64", "#77797f", "#d9cdb6"]} /><Bolts p={foot} t={t} at={T.tangkap} life={0.6} n={7} r={7} h={3} w={0.13} color="#7fd4ff" /></>}
      <DustCloud p={[-8.8, 0.15, 7]} t={t} at={BLOCK_DOWN} size={0.7} n={14} spread={3.4} life={0.9} />
      {/* fire, then the ice pop */}
      {on(T.api, T.nggakApa) && <><Rays p={m(mouthOf(2, t))} t={t} from={T.api} to={T.nggakApa} n={16} len={16} colors={["#ffb03a", "#ff6a1a", "#ff8a2a"]} opacity={0.35} fan={Math.PI * 2} /><Shockwave p={[0, 0.07, -2]} t={t} at={T.api + 0.22} r={11} color="#ffd070" shard="#ff8a2a" /></>}
      {on(T.nggakApa - 0.4, T.tapi) && [[-4, 1], [4, 1.5], [-2, 2.5], [2.4, 2.6], [0, 4]].map(([x, z], i) => <DustCloud key={i} p={[x, 0.2, z]} t={t} at={T.nggakApa - 0.34 + 0.05 * i} size={0.95} n={8} spread={1.8} color="#6a6470" shade="#3a3642" life={1.5} />)}
      <Gloom p={[0, 2.0, Z2 / 2]} t={t} from={T.leleh} to={T.nah - 0.12} size={0.55} />
      {on(T.sekarang, T.TUNDUK) && <><Aura p={foot} t={t} from={T.sekarang} to={T.TUNDUK + 0.4} colors={BLUE} h={3.6} r={1.15} n={20} /><Lift t={t} from={T.sekarang} to={T.TUNDUK} at={foot} r={3.4} /><AngerMark p={[0.48, 1.95, Z2 / 2 - 0.35]} t={t} from={T.kesal} to={T.kata} size={0.42} /><Bolts p={foot} t={t} at={T.kesal} life={3} n={6} r={2.6} h={3} w={0.045} color="#7fd4ff" /></>}
      {/* the word */}
      {on(T.TUNDUK, T.jatuh + 1.6) && <><Rays p={[0, 1.6, Z2 / 2]} t={t} from={T.TUNDUK} to={T.bum + 0.2} n={26} len={26} colors={BLUE} opacity={0.85} fan={Math.PI * 1.2} /><Weight t={t} from={T.TUNDUK + 0.02} to={T.jatuh} at={[0, 0, -9]} w={64} h={34} color="#bfeaff" n={110} th={0.22} /><Aura p={foot} t={t} from={T.TUNDUK} to={T.besar} colors={BLUE} h={5} r={1.6} n={22} /></>}
      {on(T.bum - 0.1, T.menara) && [0, 1, 2, 3, 4].map((i) => { const p = gp(i, T.bum), at = T.bum - 0.02 + 0.02 * i; return <React.Fragment key={i}><DustCloud p={[p[0], 0.15, p[2]]} t={t} at={at} size={2.3} n={14} spread={9} life={1.3} /><Shockwave p={[p[0], 0.1, p[2]]} t={t} at={at} r={13} shards={18} /><CubeDebris p={[p[0], 0.3, p[2]]} t={t} at={at} n={22} size={0.85} speed={12} colors={["#5b5d64", "#8a8c92", "#b9b2a4"]} /></React.Fragment>; })}
      {on(T.menara, T.gunung) && [0, 1, 2].map((i) => <DustCloud key={i} p={[TOWER[0] / 2 - 4 + i * 4, 0.3, TOWER[2] / 2 + 6]} t={t} at={T.menaraN + 0.08 * i} size={3} n={12} spread={9} life={1.4} />)}
      {on(T.gunung, T.besar) && [-1, 0, 1].map((i) => <DustCloud key={i} p={[-10 + i * 34, 1, -150]} t={t} at={T.gunungN - 0.1 + 0.1 * Math.abs(i)} size={11} n={14} spread={30} life={1.6} />)}
      {on(T.besar - 0.1, T.terus) && [-1, 1].map((k) => <Sweat key={k} p={[k * 1.9, 10.6, -7]} t={t + k * 0.1} from={T.besar - 0.1} to={T.keAtas - 0.1} size={1.5} />)}
      {/* the sky */}
      {on(T.retak - 0.1, T.satuMata) && [0, 1, 2, 3, 4, 5].map((k) => <Lightning key={k} a={[(k - 2.5) * 5, 74 - 4 * (k % 2), -112]} b={[(k - 2.5) * 34, 38 + 26 * hash(k, 1, 9), -112]} t={t + 0.05 * k} from={T.retak} to={T.retak + 1.5} color="#c9a0ff" w={0.85} branches={3} />)}
      {on(T.adaMata - 0.1, T.dulu) && <Rays p={m(EYE)} t={t} from={T.adaMata} to={T.dulu} n={30} len={150} colors={VIOLET} opacity={0.6} fan={Math.PI * 2} />}
      <Shockwave p={[0, 0.17, Z2 / 2]} t={t} at={T.berhenti} r={4.5} color="#e0a0ff" shards={8} />
      {/* the suit comes */}
      {on(T.terbang - 0.1, T.sepatu) && <><DustCloud p={[0, 0.2, -50]} t={t} at={T.terbang} size={2.2} n={14} spread={8} life={1.1} />{ids.map((id, i) => <Streaks key={id} path={(u) => { const k = Math.min(1, Math.max(0, (u - WAIT[id].t + 0.62) / 0.62)) ** 2, w = WAIT[id].p; return [(w[0] * k) / 2, 9 + 5 * k, (-105 + (w[2] + 105) * k) / 2]; }} t={t} from={T.terbang + 0.2} to={WAIT[id].t} n={8} len={8} r={1.2 + 0.1 * i} color="#8fdcff" />)}</>}
      {on(T.sepatu - 0.2, T.kecil + 0.4) && ids.map((id) => <React.Fragment key={id}><Burst p={[WAIT[id].p[0] / 2, WAIT[id].p[1] / 2, WAIT[id].p[2] / 2 - 2.2]} t={t} at={WAIT[id].t} size={3.6} /><Bolts p={[WAIT[id].p[0] / 2, 0.1, WAIT[id].p[2] / 2]} t={t} at={WAIT[id].t} life={0.45} n={5} r={5} h={9} w={0.12} color="#7fd4ff" /><DustCloud p={[WAIT[id].p[0] / 2, 0.1, WAIT[id].p[2] / 2]} t={t} at={WAIT[id].t} size={0.7} n={10} spread={3} life={0.7} /></React.Fragment>)}
      {on(T.pasang - 0.6, T.oh) && <><Beam from={[0, 0, Z2 / 2]} to={[0, 90, Z2 / 2]} t={t} charge={T.pasang - 0.5} fire={T.pasang - 0.06} end={T.pasang + 0.4} color="#5fc8ff" width={0.4} /><Bolts p={foot} t={t} at={T.pasang} life={0.7} n={10} r={6} h={6} w={0.12} color="#8fdcff" /><DustCloud p={foot} t={t} at={T.pasang} size={0.6} n={12} spread={3.2} life={0.8} /></>}
      <Twinkle p={[0.5, 1.9, Z2 / 2 - 0.5]} t={t} at={T.pas + 0.12} size={1.1} color="#bfeaff" />
      {on(T.keenam - 0.2, T.akuItu) && (() => { const path = (u: number): P3 => { const q = Math.min(1, Math.max(0, (u - T.keenam + 0.14) / (T.akuItu - T.keenam))) ** 2; return [0, 62 - 60 * q, -60 + 53 * q]; }; return <><Trail path={path} t={t} from={T.keenam} to={T.akuItu} life={0.9} size={2.4} color="#8fb8ff" shade="#4a4aa0" /><Streaks path={path} t={t} from={T.keenam - 0.1} to={T.akuItu} n={18} len={14} r={3} color="#d8f0ff" /></>; })()}
      {on(T.pantes, T.tangan) && <Bolts p={foot} t={t} at={T.adaPetir - 0.1} life={0.9} n={8} r={3} h={2.6} w={0.05} color="#7fd4ff" />}
      {/* the finger, the jump */}
      {on(T.tangan - 0.1, T.buang) && <><Weight t={t} from={T.tangan} to={T.jari} at={[0, 4, -30]} w={46} h={34} color="#c9a0ff" n={60} th={0.16} />{Array.from({ length: 9 }, (_, i) => <DustCloud key={i} p={[Math.cos(i * 0.7) * 30, 0.4, -49 + Math.sin(i * 0.7) * 30]} t={t} at={T.nutup + 0.24} size={3.2} n={9} spread={12} life={1.3} />)}</>}
      {on(T.terusL, T.duar3) && <><Aura p={foot} t={t} from={T.terusL} to={T.kali + 0.3} colors={GOLD} h={4.4} r={1.3} n={22} /><Lift t={t} from={T.terusL} to={T.duar3} at={foot} r={4} n={34} /><Bolts p={foot} t={t} at={T.terusL} life={1.3} n={9} r={3.4} h={3.4} w={0.07} color="#ffc64a" /></>}
      {on(T.duar3 - 0.1, T.depan) && <><Beam from={[0, 0, Z2 / 2]} to={[0, 170, -40]} t={t} charge={T.terusL} fire={T.duar3} end={T.depan - 0.25} color="#ffb52a" width={1.9} />{Array.from({ length: 9 }, (_, k) => <Lightning key={k} a={[0, 0.2, Z2 / 2]} b={[(k - 4) * 13, 84 + 22 * hash(k, 1, 8), -34 - 16 * hash(k, 2, 8)]} t={t + 0.043 * k} from={T.duar3} to={T.depan - 0.1} color="#ffc64a" w={t > T.kali + 0.3 ? 0.2 : 0.45} branches={4} />)}{t < T.kali + 0.3 && <Explosion p={foot} t={t} at={T.duar3} size={7} ring="#ffc64a" />}<DustCloud p={foot} t={t} at={T.duar3 + 0.03} size={3.4} n={18} spread={15} life={1.5} /><CubeDebris p={foot} t={t} at={T.duar3} n={42} size={1.0} speed={15} colors={["#5b5d64", "#8a8c92", "#b9b2a4"]} /><Shockwave p={[0, 0.1, Z2 / 2]} t={t} at={T.duar3} r={30} shards={26} color="#ffe6a0" /><Weight t={t} from={T.kali - 0.1} to={T.depan} at={[0, 0, -8]} w={44} h={48} color="#ffb84a" n={44} th={0.13} up /></>}
      {/* the word again, and the sky comes down */}
      {on(T.depan - 0.2, T.besok) && !on(T.bilang - 0.12, T.runtuh0 - 0.1) && t < T.dan - 0.12 && <Aura p={m([SHARD[0], SHARD[1] - 0.2, SHARD[2]])} t={t} from={T.depan - 0.2} to={T.besok} colors={GOLD} h={3.2} r={1.0} n={18} />}
      {on(T.TUNDUK2, T.makhluk) && <><Rays p={[0, SHARD[1] / 2 + 1, SHARD[2] / 2 + (t < T.TUNDUK2 + 0.22 ? 3 : -9)]} t={t} from={T.TUNDUK2} to={T.runtuh0 + 0.4} n={22} len={40} colors={GOLD} opacity={0.5} fan={Math.PI * 2} /><Rings p={[0, SHARD[1] / 2 + 0.6, SHARD[2] / 2]} d={[0, 0.05, -1]} t={t} from={T.TUNDUK2} to={T.runtuh0 + 0.5} r={4} len={40} color="#ffd86a" n={6} /></>}
      {on(T.runtuh0, T.makhluk) && <><Weight t={t} from={T.runtuh} to={T.makhluk} at={[0, 0, -60]} w={150} h={110} color="#d8c8ff" n={110} th={0.5} />{[0, 1, 2, 3, 4].map((k) => <Lightning key={k} a={[(k - 2) * 26, 118, -112]} b={[(k - 2) * 40, 6, -100]} t={t + 0.05 * k} from={T.runtuh} to={T.runtuh + 0.9} color="#ffd86a" w={1.0} branches={4} />)}</>}
      {on(T.lutut - 0.2, T.besok) && <>{[-3, -2, -1, 0, 1, 2, 3].map((i) => <DustCloud key={i} p={[i * 38, 2, -188 + 8 * Math.abs(i)]} t={t} at={T.lutut - 0.04 + 0.05 * Math.abs(i)} size={20} n={12} spread={56} color="#ffdcb0" shade="#b86a7a" life={2.2} />)}<Rays p={[0, 120, -290]} t={t} from={T.lutut} to={T.besok} n={34} len={330} colors={["#ffe0a0", "#ffb45a", "#ffffff"]} opacity={0.22} fan={Math.PI * 2} /></>}
      {/* the day after, and the hen */}
      {on(T.limaA, T.sekarang2) && [0, 1, 2].map((i) => { const p = gp(i); return <Sweat key={i} p={[p[0] + 1.9, 15.6, p[2] + 2.6]} t={t + 0.13 * i} from={T.limaA - 0.1} to={T.paling} size={1.5} />; })}
      {on(T.tundukA, T.semuanya + 1) && [0, 1, 2, 3, 4].map((i) => { const p = gp(i, T.semuanya); return <DustCloud key={i} p={[p[0], 0.15, p[2]]} t={t} at={T.tundukA + 0.3} size={1.9} n={12} spread={7} life={1.0} />; })}
      <Rings p={[0, 1.3, 0.6]} d={[-0.62, -0.25, -0.8]} t={t} from={T.tundukAyam} to={T.tundukAyam + 0.45} r={0.8} len={3.4} color="#5fc8ff" n={4} />
      {on(T.duar4 - 0.05, LOOP_AT) && <><Bolts p={[-1.2, 0.08, -0.7]} t={t} at={T.duar4} life={1.1} n={13} r={5.5} h={8} w={0.15} color="#ffc64a" /><CubeDebris p={[-1.2, 0.1, -0.7]} t={t} at={T.duar4} n={22} size={0.2} speed={5.5} colors={["#5b5d64", "#77797f"]} /><DustCloud p={[-1.2, 0.08, -0.7]} t={t} at={T.duar4 + 0.02} size={0.55} n={13} spread={3} life={0.8} /><Burst p={[-1.2, 0.15, -0.7]} t={t} at={T.duar4} size={1.9} /><DustCloud p={[0, 0.08, 2]} t={t} at={T.akuTiarap + 0.22} size={0.4} n={10} spread={1.6} life={0.55} /></>}
      {on(T.duar4, LOOP_AT) && <Aura p={[-1.25, 0.05, -0.75]} t={t} from={T.duar4 + 0.05} to={LOOP_AT} colors={GOLD} h={2.2} r={0.8} n={16} />}
    </>
  );
};

const BLOOM: [number, number, number] = [0.5, 0.5, 1.3];
const Stage: React.FC<{ t: number }> = ({ t: t0 }) => {
  const { gl, scene, camera } = useThree(), t = clock(t0);
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]);
  const c = camAt(t0), env = set.world.env(t0), s = shotAt(t0), overlay = sky(t0).on;
  useLayoutEffect(() => {
    const k = kick(t), j = tremble(t), jx = j * Math.sin(t * 61), jy = j * Math.sin(t * 47 + 1) + k.y; camera.position.set(c.pos[0] + jx, Math.max(0.35, c.pos[1] + jy), c.pos[2]); camera.lookAt(c.look[0] + jx, c.look[1] + jy, c.look[2]); (camera as THREE.PerspectiveCamera).fov = c.fov + k.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true);
    set.world.update(t0, camera); set.cast.update(t0, camera); scene.fog = set.world.fog; scene.environment = env.map; scene.environmentIntensity = env.power;
  });
  return (
    <>
      <primitive object={set.world.root} />
      <group scale={2} ref={(g) => { if (g && !set.world.soft.includes(g)) set.world.soft.push(g); }}><Effects t={t} /></group>
      <OutdoorLens focus={() => Math.hypot(...c.pos.map((v, i) => v - c.look[i]))} exposure={env.exposure} blur={s.r > 36 ? 0.15 : 0.9} ao={overlay ? 0 : 0.85} hide={set.world.soft} bloom={BLOOM} />
    </>
  );
};

const HOOK: [string, boolean?][][] = [[["CUMA"], ["AKU"]], [["YANG"], ["BERDIRI", true]]];
const hookAlpha = (t: number) => (t < T.zirah - 0.34 ? 1 : t < T.zirah - 0.14 ? (T.zirah - 0.14 - t) / 0.2 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.45) : 0);
/** focus lines: [from, for how long, where they run to (x, y), how close they come] */
const LINES: [number, number, number, number, number][] = [[T.tunduk + 0.08, 0.45, 0.5, 0.45, 0.24], [T.bunyi, 0.7, 0.42, 0.4, 0.2], [T.tunduk1, 0.6, 0.5, 0.42, 0.18], [T.duar1, 0.5, 0.5, 0.6, 0.16], [T.duar2, 0.7, 0.5, 0.5, 0.15], [HIT - 0.24, 0.62, 0.5, 0.5, 0.14], [T.lempar + 0.22, T.tangkap - T.lempar + 0.2, 0.5, 0.45, 0.15], [T.api, 0.5, 0.5, 0.5, 0.19], [T.TUNDUK, 0.62, 0.5, 0.42, 0.15], [T.retak, 0.7, 0.5, 0.3, 0.15], [T.adaMata, 0.6, 0.5, 0.33, 0.17], [T.melotot, 0.75, 0.5, 0.45, 0.15], [T.terbang + 0.2, 0.9, 0.5, 0.45, 0.16], [T.helm - 0.05, 0.5, 0.5, 0.4, 0.17], [T.pasang - 0.05, 0.45, 0.5, 0.5, 0.17], [T.keenam, 1.5, 0.5, 0.45, 0.2], [T.tangan, 0.9, 0.5, 0.35, 0.18], [T.lompat, T.duar3 - T.lompat, 0.5, 0.5, 0.17], [T.duar3, 0.7, 0.5, 0.55, 0.16], [T.TUNDUK2, 0.8, 0.5, 0.5, 0.14], [T.lutut, 0.8, 0.5, 0.45, 0.18], [T.tundukAyam, 0.45, 0.42, 0.5, 0.19], [T.duar4, 0.4, 0.5, 0.55, 0.16]];
const FLASH: [number, number, string, number][] = [[T.duar1 + 0.1, 0.3, "#bfe8ff", 0.6], [T.duar2 + 0.1, 0.34, "#bfe8ff", 0.7], [HIT + 0.1, 0.25, "#ffffff", 0.6], [T.api, 0.3, "#ff9a3a", 0.6], [T.TUNDUK + 0.1, 0.4, "#c8ecff", 0.5], [T.retak, 0.35, "#e0c8ff", 0.8], [T.adaMata, 0.3, "#c070ff", 0.5], [T.pasang + 0.1, 0.4, "#c8f0ff", 0.85], [T.duar3 + 0.1, 0.5, "#ffe6a0", 0.9], [T.TUNDUK2 + 0.1, 0.12, "#ffe6a0", 0.5], [T.runtuh, 0.4, "#ffffff", 0.7], [T.lutut + 0.1, 0.3, "#ffd890", 0.5], [T.duar4 + 0.1, 0.25, "#ffe6a0", 0.6]];

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fc4e0" }}>
      <ImpactFrame t={t} at={STARK}>
        <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 46, near: 0.25, far: 1700 }} gl={{ antialias: false }}><Stage t={t} /></ThreeCanvas>
        {LINES.map(([a, d, x, y, i], k) => <SpeedLines key={k} t={t} from={a} to={a + d} cx={x} cy={y} ink={k % 2 === 0} inner={i} n={64} />)}
      </ImpactFrame>
      {FLASH.map(([a, d, c, p], k) => <ScreenFlash key={k} t={t} at={a} dur={d} color={c} peak={p} />)}
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="DUAR!" t={t} a={T.duar1 + 0.1} b={T.petir - 0.1} size={190} top={250} color="#1d78d8" />
      <BlockTag text="DUAR!" t={t} a={T.duar2 + 0.1} b={T.dia - 0.15} size={220} top={250} color="#1d78d8" />
      <BlockTag text="BUM!" t={t} a={T.bum + 0.05} b={T.lima2 - 0.02} size={230} top={250} color="#e8322a" />
      <BlockTag text="DUAR!" t={t} a={T.duar3 + 0.1} b={T.kali - 0.05} size={230} top={250} color="#e8a010" />
      <BlockTag text="DUAR!" t={t} a={T.duar4 + 0.08} b={T.akuTiarap - 0.05} size={150} top={250} color="#e8a010" />
      {t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
