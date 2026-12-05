/* B115: HYPERBOLE, the cartoon exaggeration a line of the story invites ("langsung melesat", "meledak", "terbang ke langit", "kaget setengah mati"), drawn the
   ANIME way (B115 b, ian 2026-12-05: "efek hiperbola terlalu flat, coba research efek anime"): an impact frame (2 to 3 frames of stark black and white), a
   hit-stop (the picture holds on the hit), a camera punch and shake, cel-shaded smoke and dust with ink outlines that grow fast and break up by SHRINKING (anime
   smoke never just fades), a shockwave ring with flying shards, 3D motion lines trailing a flying thing, manga focus lines in ink, and every effect drawn ON
   TWOS (its time held 2 frames, 15 drawings a second) so it snaps like hand-drawn cels. Only on a beat the voice exaggerates (one or two per video, the strongest
   on the turn or the punchline), never as decoration. Pure functions of the scene's seconds `t`, at world points (B85), all made in code (B105).
     { t, fly: 6, dur: 0.9 }  (act.ts)                          a person crouches and is shot up; `back: true` comes down with a squash
     flight([x, y, z], 6, t0, 0.9)                             the same path for a prop: <group position={flight(...)(t)}>...</group>
     SceneDef.shake = [{ t: t0, amp: 0.012, punch: 0.12 }]      camera jitter (share of its distance, at most 12 cm) and a punch toward the target
     SceneDef.hold = [{ t: t0, dur: 0.13 }]                    hit-stop: the picture holds on the hit (the voice and the captions go on)
     <ImpactFrame t={t} at={[t0]}>{scene}</ImpactFrame>        2D, in index.tsx round the scene: inverted, then stark, then a flash (3 frames)
     <Burst p={[x, y, z]} t={t} at={t0} size={1.6} />           a two-layer comic star in ink with spark rays (0.5 s)
     <DustCloud p={[x, 0, z]} t={t} at={t0} size={0.5} />       a ring of cel-shaded dust clouds kicked out along the ground
     <Shockwave p={[x, 0.02, z]} t={t} at={t0} r={2.4} />       a ground ring racing out and shards thrown up
     <Trail path={flight(...)} t={t} from={t0} />               cel smoke clouds left along a flying path
     <Streaks path={flight(...)} t={t} from={t0} to={t1} />     3D ink motion lines trailing a flying thing
     <Twinkle p={[x, y, z]} t={t} at={t0} />                    the "ting" star where something vanished into the sky
     <SpeedLines t={t} from={t0} to={t1} cx={0.5} cy={0.4} />   2D manga focus lines (ink) rushing to a point of the frame, over the scene */
import React, { useMemo } from "react";
import * as THREE from "three";
import { painted } from "./core.ts";
import { twosFrom } from "./hyperMath.ts";
export { flight, heldTime, shakeCam, twos, twosFrom, type Hold, type Shake } from "./hyperMath.ts";

type P3 = [number, number, number];
const clamp01 = (x: number) => (x < 0 ? 0 : x > 1 ? 1 : x);
const rnd = (i: number) => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const backOut = (u: number) => { const c = 2.2; return 1 + (c + 1) * (u - 1) ** 3 + c * (u - 1) ** 2; };
/** an anime cloud's size over its life u: pops up with an overshoot in the first 18 %, holds, then shrinks away (it breaks up, it never fades) */
const puffSize = (u: number) => (u < 0 ? 0 : u < 0.18 ? backOut(u / 0.18) : u < 0.35 ? 1 : u >= 1 ? 0 : (1 - (u - 0.35) / 0.65) ** 1.4);

// ---- cel shading made in code: three flat tones from one fixed light, and an ink outline (a back-face hull). A ShaderMaterial on purpose: the rich look turns
//      MeshToonMaterial into a standard one (pbr.tsx Richify) ----
const INK = "#1c1a2b";
const CEL_VS = "varying vec3 vN; void main() { vN = normalize(normalMatrix * normal); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }";
const CEL_FS = `uniform vec3 uHi; uniform vec3 uBase; uniform vec3 uShade; varying vec3 vN;
  void main() { float d = dot(normalize(vN), normalize(vec3(0.45, 0.75, 0.5))); gl_FragColor = vec4(d > 0.55 ? uHi : d > -0.05 ? uBase : uShade, 1.0);
  #include <colorspace_fragment>
  }`;
const MATS = new Map<string, THREE.Material>();
const cel = (base: string, shade: string, hi = "#ffffff") => {
  const k = `${base}|${shade}|${hi}`; let m = MATS.get(k);
  if (!m) { m = new THREE.ShaderMaterial({ vertexShader: CEL_VS, fragmentShader: CEL_FS, uniforms: { uHi: { value: new THREE.Color(hi) }, uBase: { value: new THREE.Color(base) }, uShade: { value: new THREE.Color(shade) } } }); MATS.set(k, m); }
  return m;
};
const inkMat = () => { let m = MATS.get("ink"); if (!m) { m = new THREE.MeshBasicMaterial({ color: INK, side: THREE.BackSide }); MATS.set("ink", m); } return m; };
const BALL = new THREE.SphereGeometry(1, 22, 16), SHARD = new THREE.TetrahedronGeometry(1, 0), STICK = new THREE.BoxGeometry(1, 1, 1);

/** one cloud: 4 balls clustered on its upper side, cel-shaded, outlined in ink */
const Cloud: React.FC<{ c: P3; r: number; seed: number; mat: THREE.Material }> = ({ c, r, seed, mat }) => {
  if (r <= 0.002) return null;
  return <>{[0, 1, 2, 3].map((i) => {
    const a = (i / 4) * Math.PI * 2 + seed, q = i ? r * (0.55 + 0.2 * rnd(seed * 9 + i)) : r * 0.8, o = i ? r * 0.55 : 0;
    const p: P3 = [c[0] + o * Math.cos(a), c[1] + (i ? r * 0.25 * rnd(seed + i) : r * 0.1), c[2] + o * Math.sin(a)];
    return <group key={i} position={p}><mesh geometry={BALL} material={mat} scale={q} /><mesh geometry={BALL} material={inkMat()} scale={q * 1.07 + 0.012} /></group>;
  })}</>;
};

/** a ring of dust clouds kicked out along the ground from p (a launch, a landing, a stamp), out and up, broken up by 0.9 s */
export const DustCloud: React.FC<{ p: P3; t: number; at: number; size?: number; n?: number; spread?: number; color?: string; shade?: string; life?: number }> = ({ p, t, at, size = 0.5, n = 7, spread = 1.4, color = "#f4efe6", shade = "#a9a6c4", life = 0.9 }) => {
  const mat = cel(color, shade), u = (twosFrom(t, at) - at) / life;
  if (u < 0 || u >= 1) return null;
  return <>{Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd(i) * 0.6, out = spread * (1 - (1 - u) ** 3) * (0.7 + 0.5 * rnd(i + 5)), r = size * (0.7 + 0.5 * rnd(i + 11)) * puffSize(u - 0.04 * rnd(i + 2));
    return <Cloud key={i} c={[p[0] + out * Math.cos(a), p[1] + r * 0.6 + 0.35 * size * u, p[2] + out * Math.sin(a)]} r={r} seed={i * 1.7} mat={mat} />;
  })}</>;
};

/** cel smoke clouds dropped along a flying path since `from` (one every other drawing, spaced, never a solid column), each popping up and shrinking away over `life` s */
export const Trail: React.FC<{ path: (t: number) => P3; t: number; from: number; to?: number; life?: number; size?: number; color?: string; shade?: string }> = ({ path, t, from, to = Infinity, life = 0.5, size = 0.24, color = "#ffffff", shade = "#b4b8d8" }) => {
  const mat = cel(color, shade), tt = twosFrom(t, from), step = 2 / 15, n = Math.ceil(life / step);
  if (tt < from) return null;
  return <>{Array.from({ length: n }, (_, i) => {
    const k = Math.round((tt - from) / step) - i, at = from + k * step, u = (tt - at) / life;
    if (k < 0 || at > to || u < 0 || u >= 1) return null;
    const pp = path(at), r = size * (0.75 + 0.5 * rnd(k)) * puffSize(u);
    return <Cloud key={i} c={[pp[0] + 0.3 * size * (rnd(k + 7) - 0.5), pp[1] - 0.2 * size * u, pp[2] + 0.3 * size * (rnd(k + 3) - 0.5)]} r={r} seed={k} mat={mat} />;
  })}</>;
};

/** a ground ring racing out from p (white with an ink rim) and shards thrown up and out, falling back (0.5 s) */
export const Shockwave: React.FC<{ p: P3; t: number; at: number; r?: number; shards?: number; color?: string; shard?: string }> = ({ p, t, at, r = 2.4, shards = 9, color = "#ffffff", shard = "#c9b79c" }) => {
  const u = (twosFrom(t, at) - at) / 0.5, rock = cel(shard, "#7d6c58", "#efe3cf");
  if (u < 0 || u >= 1) return null;
  const R = r * (1 - (1 - u) ** 3), w = 0.22 * (1 - u) + 0.02;
  return (
    <group position={p}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={4}><ringGeometry args={[Math.max(0.01, R - w), R, 64]} /><meshBasicMaterial color={color} depthWrite={false} polygonOffset polygonOffsetFactor={-3} toneMapped={false} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} renderOrder={3}><ringGeometry args={[R, R + 0.035, 64]} /><meshBasicMaterial color={INK} depthWrite={false} polygonOffset polygonOffsetFactor={-3} /></mesh>
      {Array.from({ length: shards }, (_, i) => {
        const a = (i / shards) * Math.PI * 2 + rnd(i * 3), v = 2.2 + 1.6 * rnd(i), vy = 2.6 + 2 * rnd(i + 4), s = 0.07 + 0.06 * rnd(i + 8), tt = u * 0.5, y = Math.max(0, vy * tt - 4.9 * tt * tt * 2.2);
        return <group key={i} position={[Math.cos(a) * v * tt, y, Math.sin(a) * v * tt]} rotation={[tt * 9 + i, tt * 7, 0]}><mesh geometry={SHARD} material={rock} scale={s} /><mesh geometry={SHARD} material={inkMat()} scale={s * 1.15 + 0.008} /></group>;
      })}
    </group>
  );
};

/** 3D ink motion lines trailing a flying thing: thin sticks along its path's direction, round it, behind it, their lengths redrawn on every drawing */
export const Streaks: React.FC<{ path: (t: number) => P3; t: number; from: number; to: number; n?: number; len?: number; r?: number; color?: string }> = ({ path, t, from, to, n = 12, len = 1.8, r = 0.45, color = INK }) => {
  const tt = twosFrom(t, from);
  if (tt < from || tt > to) return null;
  const p = new THREE.Vector3(...path(tt)), v = p.clone().sub(new THREE.Vector3(...path(tt - 0.03)));
  if (v.lengthSq() < 1e-8) return null;
  v.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), v), a = new THREE.Vector3(1, 0, 0).applyQuaternion(q), b = new THREE.Vector3(0, 0, 1).applyQuaternion(q), seed = Math.round(tt * 15);
  const fade = Math.min(clamp01((tt - from) / 0.1), clamp01((to - tt) / 0.1));
  return <>{Array.from({ length: n }, (_, i) => {
    const th = (i / n) * Math.PI * 2 + rnd(seed * 13 + i) * 0.5, rho = r * (0.6 + 0.7 * rnd(seed * 7 + i)), L = len * (0.4 + 0.8 * rnd(seed * 3 + i)) * fade, back = 0.2 + 0.6 * rnd(seed + i * 5);
    const c = p.clone().addScaledVector(a, Math.cos(th) * rho).addScaledVector(b, Math.sin(th) * rho).addScaledVector(v, -(L / 2 + back));
    const w = 0.012 + 0.02 * rnd(i * 17);
    return <mesh key={i} geometry={STICK} position={c} quaternion={q} scale={[w, L, w]} renderOrder={4}><meshBasicMaterial color={color} toneMapped={false} /></mesh>;
  })}</>;
};

// ---- painted sprites (made in code, B105) ----
const useSprite = (kind: "star" | "sparks" | "twinkle") => useMemo(() => painted(512, 512, (c) => {
  const C = 256, poly = (n: number, r0: number, r1: number, jag: number, seed: number) => { c.beginPath(); for (let i = 0; i < n * 2; i++) { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r0 * (1 + jag * (rnd(seed + i) - 0.5)) : r1 * (1 - jag * rnd(seed + i * 3)); c.lineTo(C + r * Math.cos(a), C + r * Math.sin(a)); } c.closePath(); };
  c.lineJoin = "miter";
  if (kind === "star") {   // a two-layer comic star: orange in a thick ink line, yellow inside, a white core
    poly(13, 130, 246, 0.35, 1); c.fillStyle = "#ff8a1f"; c.fill(); c.lineWidth = 16; c.strokeStyle = INK; c.stroke();
    poly(13, 92, 178, 0.35, 1); c.fillStyle = "#ffe14d"; c.fill();
    poly(9, 46, 96, 0.3, 4); c.fillStyle = "#ffffff"; c.fill();
  } else if (kind === "sparks") {   // spark rays: long thin wedges with an ink edge, at odd angles
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + rnd(i) * 0.3, r0 = 120 + 40 * rnd(i + 2), r1 = 200 + 52 * rnd(i + 5), w = 0.035 + 0.03 * rnd(i + 9);
      c.beginPath(); c.moveTo(C + r0 * Math.cos(a - w), C + r0 * Math.sin(a - w)); c.lineTo(C + r1 * Math.cos(a), C + r1 * Math.sin(a)); c.lineTo(C + r0 * Math.cos(a + w), C + r0 * Math.sin(a + w)); c.closePath();
      c.fillStyle = "#ffffff"; c.fill(); c.lineWidth = 6; c.strokeStyle = INK; c.stroke(); }
  } else {   // the twinkle: a four-point flare with long thin rays and a small cross between them
    const ray = (a: number, L: number, w: number) => { c.beginPath(); c.moveTo(C, C); for (let k = -1; k <= 1; k += 2) c.lineTo(C + w * Math.cos(a + (k * Math.PI) / 2), C + w * Math.sin(a + (k * Math.PI) / 2)); c.lineTo(C + L * Math.cos(a), C + L * Math.sin(a)); c.closePath(); c.fill(); };
    c.fillStyle = "#ffffff"; for (let i = 0; i < 4; i++) { ray((i * Math.PI) / 2, 250, 16); ray((i * Math.PI) / 2 + Math.PI / 4, 120, 9); }
    const g = c.createRadialGradient(C, C, 0, C, C, 60); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 512, 512);
  }
}), [kind]);

/** a comic impact: the star is there at once at full size (drawing 1), grows a little and turns (drawing 2), then shrinks away jittering while the spark rays fly out (0.5 s) */
export const Burst: React.FC<{ p: P3; t: number; at: number; size?: number }> = ({ p, t, at, size = 1.4 }) => {
  const star = useSprite("star"), sparks = useSprite("sparks"), tt = twosFrom(t, at), u = (tt - at) / 0.5, k = Math.round((tt - at) * 15);
  if (u < 0 || u >= 1) return null;
  const s = size * (k === 0 ? 1 : k === 1 ? 1.12 : 1.12 * (1 - (u - 0.13) / 0.87) ** 1.3), sp = size * (1.2 + 1.4 * u), rot = k * 0.35 + (k % 2) * 0.12;
  return (
    <>
      <sprite position={p} scale={[sp, sp, 1]} renderOrder={6}><spriteMaterial map={sparks} transparent opacity={u < 0.6 ? 1 : 1 - (u - 0.6) / 0.4} depthWrite={false} depthTest={false} toneMapped={false} rotation={-rot * 0.5} /></sprite>
      <sprite position={p} scale={[s, s, 1]} renderOrder={7}><spriteMaterial map={star} transparent depthWrite={false} depthTest={false} toneMapped={false} rotation={rot} /></sprite>
    </>
  );
};

/** the "ting" where something vanished into the sky: a four-point flare that pops, turns a step per drawing and shrinks away (0.5 s) */
export const Twinkle: React.FC<{ p: P3; t: number; at: number; size?: number; color?: string }> = ({ p, t, at, size = 1.1, color = "#fffbe0" }) => {
  const tw = useSprite("twinkle"), tt = twosFrom(t, at), u = (tt - at) / 0.5, k = Math.round((tt - at) * 15);
  if (u < 0 || u >= 1) return null;
  const s = size * (k === 0 ? 0.6 : k === 1 ? 1.15 : (1 - (u - 0.13) / 0.87) ** 0.8);
  return <sprite position={p} scale={[s, s, 1]} renderOrder={6}><spriteMaterial map={tw} color={color} transparent depthWrite={false} depthTest={false} toneMapped={false} rotation={k * 0.26} /></sprite>;
};

/** 2D manga focus lines rushing from the frame's edges toward (cx, cy) (shares of the frame), ink on the picture (`ink`, default) or white; redrawn on twos */
export const SpeedLines: React.FC<{ t: number; from: number; to: number; cx?: number; cy?: number; n?: number; ink?: boolean; inner?: number; width?: number; height?: number }> = ({ t, from, to, cx = 0.5, cy = 0.5, n = 70, ink = true, inner = 0.3, width = 1080, height = 1920 }) => {
  if (t < from || t > to) return null;
  const o = Math.min(clamp01((t - from) / 0.07), clamp01((to - t) / 0.1)), seed = Math.round(twosFrom(t, from) * 15), X = cx * width, Y = cy * height, R = Math.hypot(width, height);
  return (
    <svg width={width} height={height} viewBox={`0 0 ${width} ${height}`} style={{ position: "absolute", inset: 0, opacity: o, pointerEvents: "none" }}>
      {Array.from({ length: n }, (_, i) => {
        const a = ((i + rnd(seed * 31 + i) * 0.9) / n) * Math.PI * 2, r0 = R * (inner + 0.25 * rnd(seed * 17 + i) ** 2), w = 2 + 12 * rnd(seed * 7 + i) ** 2, dx = Math.cos(a), dy = Math.sin(a), px = -dy * w, py = dx * w;
        return <polygon key={i} points={`${X + dx * r0},${Y + dy * r0} ${X + dx * R + px},${Y + dy * R + py} ${X + dx * R - px},${Y + dy * R - py}`} fill={ink ? INK : "#ffffff"} fillOpacity={0.75 + 0.25 * rnd(seed + i)} />;
      })}
    </svg>
  );
};

/** 2D, round the scene in index.tsx: the anime impact frame on each time in `at`: drawing 1 inverted and stark (light shapes on black), drawing 2 stark black on
    white, drawing 3 a bright flash, then the picture again (3 frames at 30 fps); `tint` colours the stark frames (a red hit) */
export const ImpactFrame: React.FC<{ t: number; at: number[]; fps?: number; tint?: string; children: React.ReactNode }> = ({ t, at, fps = 30, tint, children }) => {
  const k = at.map((a) => Math.floor((t - a) * fps + 1e-6)).find((f) => f >= 0 && f < 3) ?? -1;
  const stark = "grayscale(1) contrast(14)", filter = k === 0 ? `${stark} invert(1)` : k === 1 ? stark : k === 2 ? "brightness(1.45) saturate(1.4)" : "none";
  return (
    <div style={{ position: "absolute", inset: 0, filter }}>
      {children}
      {tint && (k === 0 || k === 1) && <div style={{ position: "absolute", inset: 0, background: tint, mixBlendMode: "multiply" }} />}
    </div>
  );
};
