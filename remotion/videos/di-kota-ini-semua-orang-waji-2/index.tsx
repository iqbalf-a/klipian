/* Di kota ini, semua orang wajib menimbang auranya (look blocky, Soft 3D; pure fiction, profiles/blok-town.md rule 24): a scale as wide as the square says my aura is nothing; it had turned
   nine thousand times, and it was the lid of a monster. Fiction, no facts (B148). The moments, the staging and the shots are in cast.ts, the big things in props.ts, the city in world.ts, the
   people in people.ts; the peaks are the table of TREATMENT.md (B198). */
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
import { AngerMark, Aura, Burst, CubeDebris, DustCloud as Puffs, Explosion, Gloom, ImpactFrame, Lightning, Question, Rays, ScreenFlash, Shockwave, SpeedLines, Streaks, Sweat, Trail, Twinkle } from "../../src/ricks3/hyper.tsx";
import type { StoryT } from "../../src/schema.ts";
import { camAt, clock, CROWD, DIAL, dragonHead, GRILL, headOf, lift, LOOP_AT, MOON, ON, placeOf, PY, SEAT, shotAt, T, TOTAL, whirl, type Who } from "./cast.ts";
import { buildCast } from "./people.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildWorld } from "./world.ts";

export const story = storyJson as unknown as StoryT;
type P3 = [number, number, number];
/** studs of the set to the metres of the effects' group */
const m = (p: P3): P3 => [p[0] / 2, p[1] / 2, p[2] / 2];
const EMBER = ["#ff9a2a", "#ff5a1c", "#ffe0a0"], SEA = ["#3f9aff", "#2f5fff", "#c8f0ff"], JADE = ["#2fe08a", "#12a05c", "#ffe27a"], TEAL = ["#5ff0dc", "#1fa8a0", "#d8fff4"], BLOOD = ["#ff3a24", "#a01018", "#ffb08a"];
const HUES = [EMBER, SEA, JADE, ["#c070ff", "#7a3fe0", "#f0d8ff"], ["#ffd24a", "#ff9a1f", "#fff2b0"], ["#ff7ab0", "#e03a7a", "#ffe0ec"]];

/** the peaks: [second, studs of jolt, degrees of lens punch] (TREATMENT.md) */
const PEAKS: [number, number, number][] = [[T.nimbang, 0.1, 4], [T.truk, 0.3, 6], [T.paus, 0.35, 6], [T.kipas + 0.3, 0.2, 4], [T.naga, 0.25, 4], [T.putar, 0.35, 6], [T.patah, 0.3, 6], [T.nol, 0.15, 5], [T.ketawa, 0.15, 3], [T.jarumM, 0.1, 4], [T.ribu, 0.35, 7], [T.nolB, 0.2, 4], [T.krek, 0.2, 5], [T.ledak, 0.9, 10], [T.tutup, 0.2, 4], [T.monster, 0.35, 8], [T.tanah, 0.5, 5], [T.jebol, 1.3, 9], [T.lebih, 0.6, 4], [T.lompat, 0.3, 5], [T.ngeluar, 0.4, 7], [T.mental1, 1.0, 9], [T.bulan, 0.35, 5], [T.mental2, 0.8, 7], [T.mental3, 0.7, 6], [T.bum, 2.6, 9], [T.amblas, 0.35, 5], [T.belah, 1.0, 8], [T.siapa, 0.25, 4], [T.ngamuk, 0.6, 7], [T.naikG, 0.6, 5], [T.naikJ, 0.6, 5], [T.langit, 2.0, 5], [T.ngintip, 0.3, 4], [T.merah, 0.04, 4], [T.gemetar, 0.25, 4], [T.tidur, 0.06, 6], [T.taruh, 1.6, 5], [T.dariD + 0.12, 0.3, 5], [T.krek2, 0.12, 5]];
const kick = (t: number) => PEAKS.reduce((s, [a, amp, f]) => { const u = (t - a) / 0.5; return u < 0 || u >= 1 ? s : { y: s.y + impactOffset(t - a, 0.5, amp), fov: s.fov + f * (1 - u) ** 3 }; }, { y: 0, fov: 0 });
const SHAKES: [number, number, number][] = [[T.muter, T.terusB, 0.05], [T.krek, T.ledak - 0.55, 0.03], [T.ledak, T.akuN, 0.13], [T.cukup, T.tanah, 0.04], [T.tanah, T.lebih, 0.12], [T.siapa, T.atas + 0.4, 0.07], [T.ngamuk, T.gedungN, 0.16], [T.gedungN, T.langit, 0.1], [T.gemetar0, T.kakak + 0.8, 0.035], [T.kota, T.taruh, 0.2]];
const tremble = (t: number) => SHAKES.reduce((s, [a, b, k]) => (t > a && t < b ? Math.max(s, k) : s), 0);
/** three stark frames, on the hits only */
const STARK = [T.ledak, T.jebol, T.mental1, T.bum, T.belah, T.tidur];

const add = (color: string, opacity: number) => <meshBasicMaterial color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} side={THREE.DoubleSide} toneMapped={false} fog={false} />;
/** the clouds of a hit, but never one that swallows the lens: they shrink as the ring they fly out to comes near it */
const DustCloud: React.FC<React.ComponentProps<typeof Puffs>> = (q) => { const c = m(camAt(q.t).pos), size = q.size ?? 0.5, near = Math.hypot(c[0] - q.p[0], c[1] - q.p[1], c[2] - q.p[2]) - 1.15 * (q.spread ?? 1.4), k = Math.min(1, near / (size * 6)); return k < 0.08 ? null : <Puffs {...q} size={size * k} />; };
/** sound you can see: thick rings that leave p along d */
const Rings: React.FC<{ p: P3; d: P3; t: number; from: number; to: number; r: number; len: number; color?: string; n?: number }> = ({ p, d, t, from, to, r, len, color = "#ffd9a0", n = 5 }) => {
  if (t < from || t > to + 0.5) return null; const D = new THREE.Vector3(...d).normalize(), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 0, 1), D);
  return <>{Array.from({ length: n }, (_, k) => { const u = (t - from) * 1.5 - k / n, w = u - Math.floor(u); if (u < 0 || t - w / 1.5 > to) return null; return <mesh key={k} position={[p[0] + D.x * len * w, p[1] + D.y * len * w, p[2] + D.z * len * w]} quaternion={q} scale={r * (0.25 + 1.2 * w)} renderOrder={5}><torusGeometry args={[1, 0.075 * (1.15 - w), 10, 48]} />{add(color, 0.9 * (1 - w))}</mesh>; })}</>;
};
/** heavy light: bars that fall (or climb) round a point */
const Bars: React.FC<{ t: number; from: number; to: number; at: P3; w: number; h: number; color: string; n?: number; th?: number; up?: boolean }> = ({ t, from, to, at, w, h, color, n = 60, th = 0.07, up }) => {
  if (t < from || t > to) return null; const fade = Math.min(1, (t - from) / 0.08, (to - t) / 0.25);
  return <>{Array.from({ length: n }, (_, k) => { const u = ((t - from) * (2.2 + 1.6 * hash(k, 1, 3)) + hash(k, 2, 3)) % 1, y = (up ? u : 1 - u) * h, l = h * (0.12 + 0.16 * hash(k, 5, 3)); return <mesh key={k} position={[at[0] + (hash(k, 3, 3) - 0.5) * w, at[1] + y, at[2] + (hash(k, 4, 3) - 0.5) * w]} renderOrder={5}><boxGeometry args={[th * (0.5 + hash(k, 6, 3)), l, th]} />{add(color, 0.75 * fade * Math.sin(Math.PI * u))}</mesh>; })}</>;
};
/** the wall of air that runs over the city: [when, how long, radius, height, colour] */
const Wall: React.FC<{ t: number; at: number; life: number; r: number; h: number; color: string; p?: P3 }> = ({ t, at, life, r, h, color, p = [0, 0, 0] }) => { const u = (t - at) / life; if (u <= 0 || u >= 1) return null; const q = r * (1 - (1 - u) ** 2.4) + 0.5; return <group position={p}>{[1, 0.94, 0.86].map((s, i) => <mesh key={i} scale={[q * s, h * (0.4 + 0.6 * u) * (1 - 0.25 * i), q * s]} position={[0, h * 0.2 * (1 - 0.25 * i), 0]} renderOrder={5}><cylinderGeometry args={[1, 0.98, 0.5, 80, 1, true]} />{add(color, 0.34 * (1 - u) ** 1.2)}</mesh>)}</group>; };
/** steam from the bag of cilok */
const Steam: React.FC<{ p: P3; t: number }> = ({ p, t }) => <>{[0, 1, 2, 3, 4].map((k) => { const u = (t * 0.62 + k / 5) % 1; return <mesh key={k} position={[p[0] + 0.05 * Math.sin(t * 3 + k * 2) + 0.03 * (k - 2), p[1] + 0.62 * u, p[2]]} scale={0.045 + 0.1 * u}><sphereGeometry args={[1, 12, 9]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.34 * Math.sin(Math.PI * u)} depthWrite={false} /></mesh>; })}</>;

const Effects: React.FC<{ t: number }> = ({ t }) => {
  const on = (a: number, b: number) => t >= a && t <= b, on0: P3 = m(ON), hero = placeOf("hero", t), hp = m(hero.p), jar = placeOf("jarot", t), jp = m(jar.p), jb = ((c: P3): P3 => { const x = jp[0] - c[0], z = jp[2] - c[2], l = Math.hypot(x, z) || 1; return [jp[0] + (1.3 * x) / l, jp[1], jp[2] + (1.3 * z) / l]; })(m(camAt(t).pos)), dial = m([DIAL[0], DIAL[1], DIAL[2] + 2]), seat = m(SEAT(t)), up = lift(t) / 2, open = t < T.pas - 0.1 || t > T.jalanP;
  return (
    <>
      {/* everybody's aura but mine */}
      {(open || on(T.pulang0, T.krek)) && CROWD.map((w: Who, i) => { const p = placeOf(w, t), c = camAt(t).pos; return p.visible && Math.hypot(p.p[0] - c[0], 2 - c[1], p.p[2] - c[2]) > 6.4 && (Math.hypot(p.p[0], p.p[2] - ON[2]) > 0.1 || t > T.nimbang - 0.4) ? <Aura key={w} p={m(p.p)} t={t + 9 + i} from={0} to={999} colors={HUES[i % 6]} h={2.1 + 0.5 * (i % 3)} r={0.5} n={10} /> : null; })}
      {on(T.nimbang - 0.5, T.pas) && <Aura p={on0} t={t + 3} from={0} to={T.pas + 3} colors={EMBER} h={3.4} r={0.9} n={18} />}<Shockwave p={[on0[0], PY / 2 + 0.05, on0[2]]} t={t} at={T.nimbang} r={3.6} color="#ffd9a0" />
      {/* the parking man, the motorbikes */}
      {on(T.parkir - 0.1, T.dia - 0.12) && <Aura p={on0} t={t + 2} from={0} to={T.dia + 2} colors={EMBER} h={t > T.auraP ? 5.4 : 2.8} r={t > T.auraP ? 1.5 : 0.8} n={20} />}
      <Shockwave p={[on0[0], PY / 2 + 0.05, on0[2]]} t={t} at={T.truk} r={8} shards={12} color="#ffc070" /><DustCloud p={[on0[0], PY / 2, on0[2]]} t={t} at={T.truk} size={0.6} n={12} spread={5} life={0.9} />{on(T.truk, T.dia) && <Bars t={t} from={T.truk} to={T.dia} at={on0} w={6} h={9} color="#ffb060" n={14} />}
      {on(T.dia - 0.12, T.sate - 0.12) && <Aura p={[0, 0, 25]} t={t + 2} from={0} to={T.sate + 2} colors={EMBER} h={3.2} r={0.95} n={18} />}{[-1, 1].map((s) => <DustCloud key={s} p={[s * 2.6, 0.05, 23]} t={t} at={T.motor + 0.15} size={0.36} n={10} spread={2} life={0.9} />)}<Shockwave p={[0, 0.1, 25]} t={t} at={T.motor} r={5} color="#ffd9a0" />
      {/* the satay man */}
      {on(T.sate - 0.12, T.sekali - 0.12) && <Aura p={on0} t={t + 2} from={0} to={T.sekali + 2} colors={SEA} h={t > T.paus - 0.3 ? 4.8 : 2.8} r={t > T.paus - 0.3 ? 1.4 : 0.8} n={20} />}<Shockwave p={[on0[0], PY / 2 + 0.05, on0[2]]} t={t} at={T.paus} r={9} shards={14} color="#a8dcff" shard="#5f9ad0" />{on(T.paus, T.sekali) && <Bars t={t} from={T.paus} to={T.sekali - 0.1} at={on0} w={7} h={10} color="#8fccff" n={16} />}
      <Burst p={m([GRILL[0] + 0.8, 3.2, GRILL[2]])} t={t} at={T.kipas + 0.26} size={1.6} />{on(T.kipas + 0.3, T.paling) && <Streaks path={(u) => m(dragonHead(u))} t={t} from={T.kipas + 0.35} to={T.paling} n={12} len={3} r={1.3} color="#ffffff" />}
      {/* Bang Jarot */}
      {on(T.paling - 0.12, T.kalau - 0.12) && <Aura p={on0} t={t + 3} from={0} to={T.kalau + 3} colors={JADE} h={t > T.jarumJ ? 7.5 : 4.2} r={t > T.jarumJ ? 1.9 : 1.15} n={24} />}<Twinkle p={m([1.1, 4.6, 3.6])} t={t} at={T.jarot + 0.2} size={1} color="#e8ffd0" />
      {on(T.jarumJ, T.belum) && <><Bars t={t} from={T.jarumJ} to={T.satuP} at={on0} w={9} h={16} color="#6affb0" n={60} up />{[0, 1, 2, 3, 4, 5].map((k) => <Lightning key={k} a={[0, 0.8, 1.5]} b={[8 * Math.sin(k), 2 + 5 * hash(k, 1, 2), 1.5 + 8 * Math.cos(k)]} t={t + k * 0.03} from={T.setengah} to={T.satuP} color="#7affb8" w={0.1} branches={2} />)}</>}<Shockwave p={[0, PY / 2 + 0.05, 1.5]} t={t} at={T.putar} r={13} shards={18} color="#c8ffd8" shard="#e8b53a" />
      {/* me: a bench, a zero */}
      <DustCloud p={[-19, 0.1, 17.4]} t={t} at={T.patah} size={0.42} n={11} spread={2.2} life={0.8} /><CubeDebris p={[-19, 0.7, 17.2]} t={t} at={T.patah - 0.04} n={14} size={0.16} speed={3.4} colors={["#b98550", "#8a5f38"]} /><Shockwave p={[-19, 0.12, 17.6]} t={t} at={T.patah} r={3} />
      {on(T.kalau, T.naik) && hero.visible && <Steam p={[hp[0] + 0.25, hp[1] + 1.35, hp[2] + 0.55]} t={t} />}{on(T.cilok - 0.12, T.masalah - 0.2) && <Steam p={[hp[0] + 0.3, hp[1] + 1.2, hp[2] + 0.55]} t={t} />}
      <Question p={m([8.4, 5.6, 5.4])} t={t} from={T.diem + 0.4} to={T.nol - 0.1} size={0.4} /><Rings p={m([7.0, 4.2, 7.8])} d={[-0.15, 0, 1]} t={t} from={T.nol} to={T.ketawa0 - 0.1} r={0.8} len={5} color="#ff9a7a" n={4} />{on(T.ketawa0, T.oh) && <Gloom p={m([0, 5.5, 3])} t={t} from={T.ketawa} to={T.oh - 0.1} size={0.34} />}
      {/* the replay */}
      {whirl(t) > 0.1 && t < T.krek && <><Rays p={dial} t={t} from={T.muter} to={T.balik + 0.2} n={26} len={17} colors={["#ff7a2a", "#ffc24a", "#ff4a1c"]} opacity={0.5} fan={Math.PI * 2} />{[0, 1, 2, 3, 4, 5, 6].map((k) => <Lightning key={k} a={[dial[0] + 8 * Math.sin(k * 0.9), dial[1] + 8 * Math.cos(k * 0.9), dial[2]]} b={[dial[0] + 15 * Math.sin(k * 0.9 + 0.3), dial[1] + 13 * Math.cos(k * 0.9 + 0.3), dial[2] + 2]} t={t + 0.04 * k} from={T.muter + 0.1} to={T.balik} color="#ffb04a" w={0.16} branches={3} />)}</>}
      <Sweat p={m([14.9, 4.4, 34.6])} t={t} from={T.jarumR - 1} to={T.jarumR - 0.12} size={0.22} /><Sweat p={m([15, 4.4, 34.6])} t={t} from={T.nolBe} to={T.krek - 0.1} size={0.24} />
      {/* it blows up; I do not turn round */}
      <Explosion p={dial} t={t} at={T.ledak} size={7} ring="#ffb04a" />{on(T.ledak - 0.05, T.bukanT) && <><Wall t={t} at={T.ledak} life={1.2} r={46} h={9} color="#ffb870" p={[0, 0, -17]} /><Shockwave p={[0, 0.1, -10]} t={t} at={T.ledak} r={26} shards={24} color="#ffe0a0" shard="#c9983f" />{[0, 1, 2, 3, 4, 5].map((k) => <DustCloud key={k} p={[(k - 2.5) * 7, 0.6, -8 + (k % 2) * 4]} t={t} at={T.ledak + 0.1 + 0.04 * k} size={2.2} n={12} spread={8} color="#d8b890" shade="#7a5a48" life={2.6} />)}<Rays p={[dial[0], dial[1] - 6, dial[2] - 3]} t={t} from={T.ledak} to={T.ledak + 1.1} n={26} len={44} colors={["#ffb04a", "#ff7a2a", "#ffe0a0"]} opacity={0.42} fan={Math.PI * 2} /></>}
      {on(T.masalah - 0.3, T.bawah) && [0, 1, 2, 3].map((k) => <DustCloud key={k} p={[(k - 1.5) * 6, 1, -8]} t={t} at={T.masalah - 0.28 + 0.05 * k} size={1.7} n={8} spread={7} color="#a89a90" shade="#6a5f60" life={1.6} />)}
      {/* the lid */}
      {on(T.ituT - 0.1, T.bawah) && Array.from({ length: 12 }, (_, k) => <DustCloud key={k} p={[Math.sin(k * 0.524) * 11.5, 0.25, Math.cos(k * 0.524) * 11.5]} t={t} at={T.ituT + 0.02 + 0.2 * (k % 3)} size={0.42} n={6} spread={1.6} color="#bfe8dc" shade="#5f8f88" life={0.7} />)}
      {on(T.ituT - 0.1, T.jebol) && <Bars t={t} from={T.ituT} to={T.jebol} at={[0, 0.4, 0]} w={20} h={5} color="#5ff0dc" n={36} up />}
      {/* the hand */}
      <Explosion p={[0, 0.6, 0]} t={t} at={T.jebol} size={5} ring="#5ff0dc" />{on(T.tanah - 0.05, T.jarotL) && <><Wall t={t} at={T.jebol} life={1.3} r={52} h={12} color="#a8fff0" /><CubeDebris p={[0, 0.5, 0]} t={t} at={T.jebol} n={46} size={1.0} speed={15} colors={["#c6b79c", "#7b6552", "#3c4650"]} />{Array.from({ length: 10 }, (_, k) => <DustCloud key={k} p={[Math.sin(k * 0.63) * 12, 0.3, Math.cos(k * 0.63) * 12]} t={t} at={T.jebol + 0.03} size={2.6} n={11} spread={9} color="#e0cfb4" shade="#8a7360" life={2} />)}<Rays p={[0, 1, 0]} t={t} from={T.jebol} to={T.keluar + 0.4} n={24} len={40} colors={TEAL} opacity={0.4} fan={Math.PI * 1.1} /></>}
      {/* Bang Jarot, the satay man, the dragon */}
      {on(T.jarotL - 0.15, T.nabrak) && jar.visible && <Aura p={jb} t={t + 2} from={0} to={T.nabrak + 3} colors={JADE} h={t > T.ngeluar ? 6.4 : 3.4} r={t > T.ngeluar ? 2 : 1} n={24} />}<DustCloud p={[4.5, 0.05, 13.5]} t={t} at={T.lompat} size={0.8} n={14} spread={4} life={1} /><Shockwave p={[4.5, 0.1, 13.5]} t={t} at={T.lompat} r={7} shards={14} color="#c8ffd8" />{on(T.lompat, T.mental1) && <Streaks path={(u) => m(placeOf("jarot", u).p)} t={t} from={T.lompat} to={T.mental1} n={18} len={8} r={1.4} color="#b8ffd8" />}
      {on(T.ngeluar - 0.05, T.mental1) && <>{Array.from({ length: 8 }, (_, k) => <Lightning key={k} a={[jb[0], jb[1] + 1, jb[2]]} b={[jp[0] + 9 * Math.sin(k * 0.8), jp[1] + 1 + 7 * Math.cos(k * 1.3), jp[2] + 7 * Math.cos(k * 0.8)]} t={t + 0.03 * k} from={T.ngeluar} to={T.mental1} color="#6affb0" w={0.16} branches={3} />)}<Rays p={[jb[0], jb[1] + 1, jb[2]]} t={t} from={T.ngeluar} to={T.mental1} n={18} len={15} colors={JADE} opacity={0.22} fan={Math.PI * 2} /></>}
      <Explosion p={[2.6, 26.6, 5]} t={t} at={T.mental1} size={3} ring="#ffffff" /><Burst p={[2.6, 26.6, 6]} t={t} at={T.mental1} size={5} />{on(T.mental1, T.bulan) && <Trail path={(u) => m(placeOf("jarot", u).p)} t={t} from={T.mental1} to={T.bulan} life={0.8} size={2.4} color="#d8ffe8" shade="#4fb888" />}<Twinkle p={m([MOON[0] * 0.9, MOON[1] * 0.9, MOON[2] * 0.88])} t={t} at={T.bulan} size={42} color="#fffbe0" />
      {on(T.sateM - 0.1, T.nagaM) && <Aura p={m(placeOf("sate", t).p)} t={t + 2} from={0} to={T.nagaM + 3} colors={SEA} h={3.4} r={1.1} n={18} />}{([T.mental2, T.mental3] as const).map((a, k) => { const p = m(dragonHead(a)); return <React.Fragment key={k}><Burst p={p} t={t} at={a} size={6} /><Explosion p={p} t={t} at={a} size={3} ring={k ? "#ffffff" : "#8fccff"} /></React.Fragment>; })}{on(T.mental3, T.cari) && <Streaks path={(u) => m(dragonHead(u))} t={t} from={T.mental3} to={T.cari} n={26} len={16} r={5} color="#ffffff" />}
      {/* I sit down */}
      <DustCloud p={[0, seat[1], 7.3]} t={t} at={T.duduk + 0.22} size={0.24} n={8} spread={1.2} life={0.6} />
      {on(T.bum - 0.05, T.awan) && <><Wall t={t} at={T.bum} life={2.2} r={150} h={30} color="#ffe6b0" /><Wall t={t} at={T.bum + 0.12} life={1.8} r={100} h={18} color="#ffffff" />{Array.from({ length: 16 }, (_, k) => <DustCloud key={k} p={[Math.sin(k * 0.393) * 15, 0.6, Math.cos(k * 0.393) * 15]} t={t} at={T.bum + 0.02} size={5.2} n={12} spread={24} color="#ecd9b8" shade="#a08468" life={2.3} />)}<CubeDebris p={[0, 1, 4]} t={t} at={T.bum} n={50} size={1.6} speed={22} colors={["#c6b79c", "#7b6552", "#8f867a"]} /><Rays p={[0, 5, 7]} t={t} from={T.bum} to={T.bum + 0.7} n={34} len={90} colors={["#ffe6b0", "#ffc870", "#ffffff"]} opacity={0.34} fan={Math.PI * 1.1} /></>}
      {on(T.amblas0 - 0.1, T.awan) && <>{[0, 1, 2, 3, 4, 5, 6].map((k) => <DustCloud key={k} p={[(k - 3) * 3.2, 0.2, 12.2 - 0.5 * Math.abs(k - 3)]} t={t} at={T.amblas0 + 0.03 * k} size={0.8} n={8} spread={2.6} color="#e0cfb4" shade="#8a7360" life={1.3} />)}<Bars t={t} from={T.amblas0} to={T.awan} at={[0, 0, 7.4]} w={11} h={13} color="#ffe0a0" n={30} /></>}
      {on(T.belah - 0.05, T.satuK) && <><Wall t={t} at={T.belah} life={1.1} r={170} h={8} color="#fff2c8" p={[0, 70, 0]} /><Rays p={[0, 76, 0]} t={t} from={T.belah} to={T.satuK} n={18} len={90} colors={["#fff2c8", "#ffe0a0", "#ffffff"]} opacity={0.2} fan={Math.PI * 2} /></>}
      {/* below, and the anger */}
      <Rings p={[-2.5, -15.5, -1.8]} d={[0, 0.84, 0.54]} t={t} from={T.siapa} to={T.atas + 0.35} r={1.1} len={6} color="#2fa89c" n={3} /><AngerMark p={[0.6, -10.5, -5]} t={t} from={T.ngamuk} to={T.gedungN - 0.1} size={2.2} /><Rings p={[-2.5, -15, -1.8]} d={[0, 0.81, 0.58]} t={t} from={T.ngamuk} to={T.gedungN} r={1.6} len={7} color="#c8582a" n={4} />
      {on(T.gedungN - 0.2, T.akhir) && <>{Array.from({ length: 12 }, (_, k) => <DustCloud key={k} p={[(k % 2 ? 1 : -1) * (13 + 8 * hash(k, 1, 2)), up * 0.4, 12 + k * 3.4]} t={t} at={T.gedungN + 0.12 + 0.11 * k} size={2.2} n={9} spread={7} color="#d8c4a4" shade="#8a7360" life={1.8} />)}{Array.from({ length: 12 }, (_, k) => <DustCloud key={"o" + k} p={[Math.sin(k * 0.524) * 104, 1, 10 + Math.cos(k * 0.524) * 118]} t={t} at={T.satuKo - 0.2} size={6} n={9} spread={30} color="#d8c4a4" shade="#8a7360" life={2.4} />)}<Bars t={t} from={T.gedungN} to={T.akhir} at={[0, -4, 6]} w={190} h={44} color="#d8c0a0" n={70} th={0.5} /></>}
      {/* the one in my bag */}
      <Twinkle p={m([1.35, headOf(t).on ? 4.3 : 4.3, 15.6])} t={t} at={T.merah} size={0.28} color="#ff6a4a" />{on(T.gemetar0 - 0.1, T.turun) && <>{[-1, 1].map((s) => <Sweat key={s} p={[s * 5.4, 6.8, 0.2]} t={t + 0.2 * s} from={T.gemetar0 - 0.3} to={T.dalamT} size={1.5} />)}</>}
      {on(T.tidur - 0.05, T.turun0 + 0.4) && <><Rings p={m([1.32, 4.3, 15.4])} d={[0, 0, 1]} t={t} from={T.tidur} to={T.tidur + 0.8} r={0.35} len={2.2} color="#ff4a2a" n={4} /><Shockwave p={m([1.3, 3.9, 15.2])} t={t} at={T.tidur} r={5} color="#ff8a6a" shards={0} /><Aura p={m([1.32, 3.7, 14.9])} t={t} from={T.tidur} to={T.turun0 + 0.4} colors={BLOOD} h={2.4} r={0.6} n={16} /></>}
      {/* back in its place */}
      {on(T.taruh - 0.3, T.lubang + 0.4) && <>{Array.from({ length: 14 }, (_, k) => <DustCloud key={k} p={[Math.sin(k * 0.449) * 104, 1, 10 + Math.cos(k * 0.449) * 118]} t={t} at={T.taruh - 0.04} size={6.5} n={10} spread={34} color="#e4d4b8" shade="#a08c70" life={1.6} />)}</>}
      {Array.from({ length: 12 }, (_, k) => <DustCloud key={"p" + k} p={[Math.sin(k * 0.524) * 11.4, 0.3, Math.cos(k * 0.524) * 11.4]} t={t} at={T.dariD + 0.12} size={0.75} n={8} spread={2.6} life={0.9} />)}<Shockwave p={[0, 0.8, 0]} t={t} at={T.dariD + 0.12} r={16} shards={0} />
    </>
  );
};

const BLOOM: [number, number, number] = [0.5, 0.5, 1.3];
const Stage: React.FC<{ t: number }> = ({ t: t0 }) => {
  const { gl, scene, camera } = useThree(), t = clock(t0);
  const set = useMemo(() => { const world = buildWorld(gl), cast = buildCast(); world.root.add(cast.g); return { world, cast }; }, [gl]);
  const c = camAt(t0), env = set.world.env(t0), s = shotAt(t0);
  // the lens is set while rendering, not after: the auras and rays turn to the lens, and one frame late they stand in front of the person at every cut
  { const k = kick(t), j = tremble(t), jx = j * Math.sin(t * 61), jy = j * Math.sin(t * 47 + 1) + k.y, floor = c.pos[1] > 0 ? 0.35 : -90; camera.position.set(c.pos[0] + jx, Math.max(floor, c.pos[1] + jy), c.pos[2]); camera.lookAt(c.look[0] + jx, c.look[1] + jy, c.look[2]); (camera as THREE.PerspectiveCamera).fov = c.fov + k.fov; camera.updateProjectionMatrix(); camera.updateMatrixWorld(true); }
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

const HOOK: [string, boolean?][][] = [[["AURAKU"]], [["NOL", true]]];
const hookAlpha = (t: number) => (t < T.wajib - 0.34 ? 1 : t < T.wajib - 0.14 ? (T.wajib - 0.14 - t) / 0.2 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.45) : 0);
/** focus lines: [from, for how long, where they run to (x, y), how close they come] */
const LINES: [number, number, number, number, number][] = [[T.truk, 0.45, 0.5, 0.45, 0.22], [T.paus, 0.5, 0.5, 0.42, 0.2], [T.putar, 0.5, 0.5, 0.42, 0.18], [T.nol, 0.5, 0.5, 0.45, 0.24], [T.ribu, 0.9, 0.5, 0.45, 0.17], [T.ledak, 0.55, 0.5, 0.4, 0.16], [T.monster, 0.6, 0.5, 0.45, 0.17], [T.jebol, 0.55, 0.5, 0.5, 0.16], [T.lompat, 0.7, 0.5, 0.4, 0.17], [T.ngeluar, 0.8, 0.5, 0.45, 0.18], [T.mental1 - 0.06, 0.6, 0.5, 0.45, 0.14], [T.nabrak, 0.4, 0.5, 0.4, 0.2], [T.mental2, 0.45, 0.5, 0.45, 0.17], [T.mental3, 0.5, 0.5, 0.45, 0.16], [T.bum, 0.6, 0.5, 0.5, 0.15], [T.belah, 0.5, 0.5, 0.35, 0.17], [T.ngamuk, 0.7, 0.5, 0.45, 0.17], [T.kakak, 0.5, 0.5, 0.45, 0.2], [T.tidur, 0.7, 0.5, 0.45, 0.16]];
const FLASH: [number, number, string, number][] = [[T.ledak + 0.1, 0.4, "#ffc070", 0.7], [T.jebol + 0.1, 0.35, "#b8fff0", 0.6], [T.mental1 + 0.1, 0.25, "#ffffff", 0.6], [T.bulan, 0.2, "#fffbe0", 0.5], [T.bum + 0.1, 0.45, "#fff0d0", 0.6], [T.belah + 0.1, 0.4, "#fff2c8", 0.6], [T.tidur + 0.1, 0.4, "#ff5a3a", 0.5]];

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / 30;
  return (
    <AbsoluteFill style={{ backgroundColor: "#9fc4e0" }}>
      <ImpactFrame t={t} at={STARK}>
        <ThreeCanvas width={1080} height={1920} shadows camera={{ fov: 46, near: 0.25, far: 1700 }} gl={{ antialias: false }}><Stage t={t} /></ThreeCanvas>
        {LINES.map(([a, d, x, y, i], k) => <SpeedLines key={k} t={t} from={a} to={a + d} cx={x} cy={y} ink={k % 2 === 0} inner={i} n={64} />)}
      </ImpactFrame>
      {FLASH.map(([a, d, c, p], k) => <ScreenFlash key={k} t={t} at={a} dur={d} color={c} peak={p} />)}
      <BlockTitle rows={HOOK} t={t + 5} alpha={hookAlpha(t)} />
      <BlockTag text="NOL!" t={t} a={T.nol + 0.04} b={T.ketawa0 - 0.12} size={210} top={250} color="#e8322a" />
      <BlockTag text="9.000×" t={t} a={T.ribu + 0.1} b={T.balik - 0.12} size={190} top={250} color="#e8701a" />
      <BlockTag text="BUM!" t={t} a={T.bum + 0.1} b={T.amblas0 - 0.12} size={230} top={250} color="#1f8a84" />
      <BlockTag text="TIDUR." t={t} a={T.tidur + 0.08} b={T.turun0 - 0.14} size={190} top={250} color="#b01818" />
      {t < LOOP_AT && <BlockCaptions t={t} words={WORDS as CapWord[]} />}
    </AbsoluteFill>
  );
};
