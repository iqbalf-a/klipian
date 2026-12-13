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
import { useThree } from "@react-three/fiber";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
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
const CAPSULE_LINE = new THREE.CapsuleGeometry(0.5, 1, 4, 10).scale(1, 0.5, 1);   // a stick with round ends, about 1 long at scale 1
const BALL = new THREE.SphereGeometry(1, 22, 16), SHARD = new THREE.SphereGeometry(1, 14, 10).scale(1, 0.7, 0.85);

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
    return <mesh key={i} geometry={CAPSULE_LINE} position={c} quaternion={q} scale={[w, L, w]} renderOrder={4}><meshBasicMaterial color={color} toneMapped={false} /></mesh>;
  })}</>;
};

// ---- painted sprites (made in code, B105) ----
const useSprite = (kind: "star" | "sparks" | "twinkle") => useMemo(() => painted(512, 512, (c) => {
  // smooth shapes (ian: "jangan lancip atau kotak"): the star's points are rounded (a curve through the midpoints), lines have round joins and caps
  const C = 256, poly = (n: number, r0: number, r1: number, jag: number, seed: number) => {
    const pts = Array.from({ length: n * 2 }, (_, i) => { const a = (i / (n * 2)) * Math.PI * 2 - Math.PI / 2, r = i % 2 ? r0 * (1 + jag * (rnd(seed + i) - 0.5)) : r1 * (1 - jag * rnd(seed + i * 3)); return [C + r * Math.cos(a), C + r * Math.sin(a)]; });
    const mid = (i: number) => { const a = pts[i % pts.length], b = pts[(i + 1) % pts.length]; return [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; };
    c.beginPath(); c.moveTo(...(mid(0) as [number, number]));
    for (let i = 1; i <= pts.length; i++) { const q = pts[i % pts.length], m = mid(i); c.quadraticCurveTo(q[0], q[1], m[0], m[1]); }
    c.closePath();
  };
  c.lineJoin = "round"; c.lineCap = "round";
  if (kind === "star") {   // a two-layer comic star: orange in a thick ink line, yellow inside, a white core
    poly(13, 130, 246, 0.35, 1); c.fillStyle = "#ff8a1f"; c.fill(); c.lineWidth = 16; c.strokeStyle = INK; c.stroke();
    poly(13, 92, 178, 0.35, 1); c.fillStyle = "#ffe14d"; c.fill();
    poly(9, 46, 96, 0.3, 4); c.fillStyle = "#ffffff"; c.fill();
  } else if (kind === "sparks") {   // spark rays: long thin wedges with an ink edge, at odd angles
    for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2 + rnd(i) * 0.3, r0 = 120 + 40 * rnd(i + 2), r1 = 196 + 46 * rnd(i + 5), w = 10 + 8 * rnd(i + 9);
      const seg = () => { c.beginPath(); c.moveTo(C + r0 * Math.cos(a), C + r0 * Math.sin(a)); c.lineTo(C + r1 * Math.cos(a), C + r1 * Math.sin(a)); };
      seg(); c.lineWidth = w + 10; c.strokeStyle = INK; c.stroke(); seg(); c.lineWidth = w; c.strokeStyle = "#ffffff"; c.stroke(); }
  } else {   // the twinkle: a four-point flare with long thin rays and a small cross between them
    const ray = (a: number, L: number, w: number) => { for (let k = 0; k < 6; k++) { const f = 1 - k / 6; c.globalAlpha = 0.25 + 0.75 * (k / 6); c.beginPath(); c.moveTo(C, C); c.lineTo(C + L * f * Math.cos(a), C + L * f * Math.sin(a)); c.lineWidth = w * (0.4 + 1.6 * (k / 6)) * 0.6; c.strokeStyle = "#ffffff"; c.stroke(); } c.globalAlpha = 1; };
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

/* ---- B155: the anime marks and the power-up's light, moved here from the jejak video (blocky) so every look can call them. In metres like the rest (a blocky
   scene wraps them in <group scale={2}>); `p` is a point or a function of t (to follow a walker); the marks are sprites (they face the camera), drawn on twos.
     <Hearts p={head} t={t} from={t0} to={t1} />               pink hearts rising and swaying over a head (in love)
     <AngerMark p={head} t={t} from={t0} to={t1} />            the red cross-vein, throbbing (angry)
     <Sweat p={head} t={t} from={t0} to={t1} />                drops sliding off the side of a head (nervous, out of breath)
     <Breath p={mouth} t={t} from={t0} to={t1} dir={[1, 0]} /> panting puffs out of a mouth
     <Question p={head} t={t} from={t0} to={t1} />             a bobbing "?" (lost, confused)
     <Gloom p={head} t={t} from={t0} to={t1} />                blue gloom lines sliding down over a head (stunned, crushed)
     <Aura p={feet} t={t} from={t0} to={t1} colors={[...]} />  flickering cel flames round a person (power-up); a colour list cycles each drawing
     <Rays p={centre} t={t} from={t0} to={t1} />               rays of light fanning out and turning (a burst of light)
     <ColorRing p={ground} t={t} at={t0} color="#ff3b2f" />    a ring of colour racing out along the ground (1.8 s)
     <ScreenFlash t={t} at={t0} />                             2D: a white flash over the whole frame, gone in 0.35 s */
type At = P3 | ((t: number) => P3);
const ptAt = (p: At, t: number): P3 => (typeof p === "function" ? p(t) : p);
const on = (t: number, from: number, to: number) => t >= from && t < to;
const MARK_TEX = new Map<string, THREE.Texture>();
const markTex = (kind: "heart" | "anger" | "sweat" | "question" | "gloom") => {
  let m = MARK_TEX.get(kind);
  if (m) return m;
  m = painted(256, 256, (c) => {
    c.lineJoin = "round"; c.lineCap = "round"; c.strokeStyle = INK; c.lineWidth = 14;
    if (kind === "heart") {
      c.beginPath(); c.moveTo(128, 214); c.bezierCurveTo(-20, 110, 40, 10, 128, 70); c.bezierCurveTo(216, 10, 276, 110, 128, 214); c.closePath();
      c.fillStyle = "#ff5fb8"; c.fill(); c.stroke(); c.fillStyle = "#ffd6ec"; c.beginPath(); c.ellipse(84, 92, 18, 26, -0.6, 0, Math.PI * 2); c.fill();
    } else if (kind === "anger") {   // four bent veins round an empty centre, red in an ink line
      for (let k = 0; k < 4; k++) { c.save(); c.translate(128, 128); c.rotate((k * Math.PI) / 2); c.beginPath(); c.moveTo(28, -78); c.quadraticCurveTo(30, -30, 78, -28);
        c.lineWidth = 44; c.strokeStyle = INK; c.stroke(); c.lineWidth = 26; c.strokeStyle = "#ff2b2b"; c.stroke(); c.restore(); }
    } else if (kind === "sweat") {
      c.beginPath(); c.moveTo(128, 20); c.bezierCurveTo(150, 90, 200, 130, 200, 170); c.arc(128, 170, 72, 0, Math.PI); c.bezierCurveTo(56, 130, 106, 90, 128, 20); c.closePath();
      c.fillStyle = "#7fd4ff"; c.fill(); c.stroke(); c.fillStyle = "#ffffff"; c.beginPath(); c.ellipse(104, 160, 12, 22, 0.3, 0, Math.PI * 2); c.fill();
    } else if (kind === "question") {
      c.font = "900 220px Arial Black, Arial, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 20; c.strokeText("?", 128, 138); c.fillStyle = "#ffe24a"; c.fillText("?", 128, 138);
    } else {   // gloom: six vertical strokes, darker at the top, fading down
      for (let k = 0; k < 6; k++) { const x = 38 + k * 36, g = c.createLinearGradient(0, 20, 0, 236); g.addColorStop(0, "rgba(43,58,138,1)"); g.addColorStop(1, "rgba(43,58,138,0)");
        c.fillStyle = g; c.fillRect(x - 6, 20 + (k % 2) * 30, 12, 200 - (k % 2) * 30); }
    }
  });
  MARK_TEX.set(kind, m);
  return m;
};
const Mark: React.FC<{ kind: Parameters<typeof markTex>[0]; p: P3; s: number; rot?: number; opacity?: number }> = ({ kind, p, s, rot = 0, opacity = 1 }) =>
  s <= 0.001 ? null : <sprite position={p} scale={[s, s, 1]} renderOrder={6}><spriteMaterial map={markTex(kind)} transparent opacity={opacity} depthWrite={false} toneMapped={false} rotation={rot} /></sprite>;

export const Hearts: React.FC<{ p: At; t: number; from: number; to: number; n?: number; size?: number }> = ({ p, t, from, to, n = 5, size = 0.32 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t);
  return <>{Array.from({ length: n }, (_, k) => { const u = (tt * 0.5 + k / n) % 1, a = k * 2.1 + tt * 2;
    return <Mark key={k} kind="heart" p={[c[0] + 0.4 * Math.sin(a), c[1] + 0.15 + u * 1.1, c[2] + 0.3 * Math.cos(a)]} s={size * (0.7 + 0.3 * Math.sin(tt * 8 + k)) * Math.min(1, u * 6) * (1 - u * 0.5)} rot={0.3 * Math.sin(tt * 4 + k)} />; })}</>;
};
export const AngerMark: React.FC<{ p: At; t: number; from: number; to: number; size?: number }> = ({ p, t, from, to, size = 0.36 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from);
  return <Mark kind="anger" p={ptAt(p, t)} s={size * (1 + 0.25 * Math.abs(Math.sin(tt * 10))) * Math.min(1, (tt - from) * 8)} />;
};
export const Sweat: React.FC<{ p: At; t: number; from: number; to: number; n?: number; size?: number }> = ({ p, t, from, to, n = 3, size = 0.16 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t);
  return <>{Array.from({ length: n }, (_, k) => { const u = (tt * 1.2 + k / n) % 1; return <Mark key={k} kind="sweat" p={[c[0] + 0.12 * k, c[1] - u * 0.6, c[2]]} s={size * (1 - u * 0.4)} opacity={u < 0.85 ? 1 : (1 - u) / 0.15} />; })}</>;
};
export const Breath: React.FC<{ p: At; t: number; from: number; to: number; dir?: [number, number]; size?: number }> = ({ p, t, from, to, dir = [1, 0], size = 0.12 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t), mat = cel("#eef4ff", "#a9b8d8");
  return <>{[0, 1, 2, 3].map((k) => { const u = (tt * 1.6 + k / 4) % 1; return <Cloud key={k} c={[c[0] + dir[0] * u * 0.6, c[1] + u * 0.15, c[2] + dir[1] * u * 0.6]} r={size * puffSize(u)} seed={k} mat={mat} />; })}</>;
};
export const Question: React.FC<{ p: At; t: number; from: number; to: number; size?: number }> = ({ p, t, from, to, size = 0.5 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t);
  return <Mark kind="question" p={[c[0], c[1] + 0.08 * Math.sin(tt * 9), c[2]]} s={size * Math.min(1, (tt - from) * 8)} rot={0.15 * Math.sin(tt * 5)} />;
};
export const Gloom: React.FC<{ p: At; t: number; from: number; to: number; size?: number }> = ({ p, t, from, to, size = 0.6 }) => {
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t);
  return <Mark kind="gloom" p={[c[0], c[1] - 0.08 * ((tt * 3) % 1), c[2]]} s={size} />;
};
const AURA_DEFAULT = ["#ff3b2f", "#ffd84a", "#4dff88", "#3b8bff", "#ff5fb8", "#b45cff"];
/** soft light made in code: a flame tongue (opaque white at its root, fading up its tip, soft edges), a ray (a thin wedge, bright at its root, gone at its end,
    soft across), a glow (a round falloff); all white, tinted by the material's colour, drawn additively (the aura's coloured tongues normally, so they keep their colour on a bright scene) */
const LIGHT_TEX = new Map<string, THREE.Texture>();
const lightTex = (kind: "flame" | "ray" | "glow") => {
  let m = LIGHT_TEX.get(kind);
  if (m) return m;
  m = kind === "glow" ? painted(256, 256, (c) => { const g = c.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, "rgba(255,255,255,0.9)"); g.addColorStop(0.35, "rgba(255,255,255,0.4)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 256, 256); })
    : kind === "flame" ? painted(128, 256, (c) => {
      c.shadowColor = "#ffffff"; c.shadowBlur = 18;
      const g = c.createLinearGradient(0, 250, 0, 10); g.addColorStop(0, "rgba(255,255,255,0.95)"); g.addColorStop(0.55, "rgba(255,255,255,0.55)"); g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g; c.beginPath(); c.moveTo(64, 8); c.bezierCurveTo(78, 70, 116, 120, 112, 180); c.bezierCurveTo(110, 232, 84, 248, 64, 248); c.bezierCurveTo(44, 248, 18, 232, 16, 180); c.bezierCurveTo(12, 120, 50, 70, 64, 8); c.fill();
    })
    : painted(64, 512, (c) => {
      for (let x = 0; x < 64; x++) { const w = Math.exp(-(((x - 32) / 11) ** 2)); const g = c.createLinearGradient(0, 512, 0, 0); g.addColorStop(0, `rgba(255,255,255,${w})`); g.addColorStop(0.25, `rgba(255,255,255,${0.7 * w})`); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(x, 0, 1, 512); }
    });
  LIGHT_TEX.set(kind, m);
  return m;
};
const Light: React.FC<{ kind: "flame" | "ray" | "glow"; color: string; opacity: number; add?: boolean }> = ({ kind, color, opacity, add = true }) =>
  <meshBasicMaterial map={lightTex(kind)} color={color} transparent opacity={opacity} blending={add ? THREE.AdditiveBlending : THREE.NormalBlending} depthWrite={false} toneMapped={false} side={THREE.DoubleSide} />;
const PLANE = new THREE.PlaneGeometry(1, 1);

/** an anime aura round a person standing at p (their feet): soft flame tongues licking up round the body's outline and past the head, a body glow behind,
    a white core in each tongue, sparks rising; it faces the camera, flickers on twos, and swells in over 0.2 s; `colors` cycles one step per drawing */
export const Aura: React.FC<{ p: At; t: number; from: number; to: number; colors?: string[]; h?: number; r?: number; n?: number }> = ({ p, t, from, to, colors = AURA_DEFAULT, h = 2.1, r = 0.42, n = 14 }) => {
  const { camera } = useThree();
  if (!on(t, from, to)) return null;
  const tt = twosFrom(t, from), c = ptAt(p, t), d = Math.round(tt * 15), grow = Math.min(1, (t - from) / 0.2) * Math.min(1, (to - t) / 0.25);
  const back = new THREE.Vector3(...c).sub(camera.position).setY(0).normalize().multiplyScalar(0.35);
  return (
    <group position={[c[0] + back.x, c[1], c[2] + back.z]} quaternion={camera.quaternion}>
      <mesh geometry={PLANE} position={[0, h * 0.5, -0.02]} scale={[r * 5 * grow, h * 1.5 * grow, 1]} renderOrder={4}><Light kind="glow" color={colors[d % colors.length]} opacity={0.55} /></mesh>
      {Array.from({ length: n }, (_, k) => {
        const u = k / (n - 1), x = (u - 0.5) * 2 * r * 1.25, edge = 1 - Math.abs(u - 0.5) * 1.2, lick = (tt * 1.7 + rnd(k) ) % 1;
        const H = h * (0.55 + 0.6 * edge) * (0.85 + 0.3 * Math.abs(Math.sin(tt * 11 + k * 1.9))) * grow, W = 0.34 * (0.8 + 0.4 * rnd(k + 3)) * grow, col = colors[(k + d) % colors.length];
        return <group key={k} position={[x + 0.04 * Math.sin(tt * 9 + k), H * 0.5 - 0.05 + lick * 0.08, 0]} rotation={[0, 0, -x * 0.35]}>
          <mesh geometry={PLANE} scale={[W, H, 1]} renderOrder={5}><Light kind="flame" color={col} opacity={0.8} add={false} /></mesh>
          <mesh geometry={PLANE} position={[0, -H * 0.12, 0.01]} scale={[W * 0.45, H * 0.6, 1]} renderOrder={6}><Light kind="flame" color="#ffffff" opacity={0.45} /></mesh>
        </group>;
      })}
      {Array.from({ length: 8 }, (_, k) => { const u = (tt * 0.9 + rnd(k + 11)) % 1, x = (rnd(k + 21) - 0.5) * r * 2.4;
        return <mesh key={`s${k}`} geometry={PLANE} position={[x, 0.2 + u * h * 1.4, 0.02]} scale={0.09 * (1 - u) * grow} renderOrder={6}><Light kind="glow" color={colors[(k + d) % colors.length]} opacity={1} /></mesh>; })}
    </group>
  );
};
/** rays of light fanning out from p toward the camera's plane (they face it): thin soft wedges of differing width and length, bright at the root and gone at
    the end, swaying slowly, a glow at their heart; `fan` is the arc they cover, upward (1.2 pi: none dives into the ground in front, which would cut them in a hard line; 2 pi in the sky); they swell in over 0.15 s and fade over the last 0.6 s */
export const Rays: React.FC<{ p: At; t: number; from: number; to: number; n?: number; len?: number; colors?: string[]; opacity?: number; fan?: number }> = ({ p, t, from, to, n = 18, len = 30, colors = AURA_DEFAULT, opacity = 0.5, fan = Math.PI * 1.2 }) => {
  const { camera } = useThree();
  if (!on(t, from, to)) return null;
  const c = ptAt(p, t), fade = Math.min(clamp01((t - from) / 0.15), clamp01((to - t) / 0.6));
  return (
    <group position={c} quaternion={camera.quaternion}>
      <mesh geometry={PLANE} scale={2.4 * fade} renderOrder={4}><Light kind="glow" color="#fffbe0" opacity={0.8 * fade} /></mesh>
      {Array.from({ length: n }, (_, k) => { const L = len * (0.55 + 0.45 * rnd(k + 5)), w = 0.35 + 0.9 * rnd(k + 9);
        return <group key={k} rotation={[0, 0, fan * ((k + 0.5) / n - 0.5) + 0.12 * rnd(k) + 0.15 * Math.sin(t * 0.5)]}>
          <mesh geometry={PLANE} position={[0, L / 2, 0]} scale={[w, L, 1]} renderOrder={4}><Light kind="ray" color={colors[k % colors.length]} opacity={opacity * fade * (0.6 + 0.4 * Math.sin(t * 3 + k))} /></mesh>
        </group>; })}
    </group>
  );
};
export const ColorRing: React.FC<{ p: P3; t: number; at: number; color?: string; r?: number; life?: number }> = ({ p, t, at, color = "#ffffff", r = 35, life = 1.8 }) => {
  const u = (t - at) / life;
  if (u <= 0 || u >= 1) return null;
  const e = u * u * (3 - 2 * u);
  return <mesh position={p} rotation={[-Math.PI / 2, 0, 0]} scale={1 + r * e} renderOrder={3}><ringGeometry args={[0.85, 1, 48]} /><meshBasicMaterial color={color} transparent opacity={1 - u} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} /></mesh>;
};
export const ScreenFlash: React.FC<{ t: number; at: number; dur?: number; color?: string; peak?: number }> = ({ t, at, dur = 0.35, color = "#ffffff", peak = 0.9 }) =>
  t < at || t >= at + dur ? null : <div style={{ position: "absolute", inset: 0, background: color, opacity: peak * (1 - (t - at) / dur), pointerEvents: "none" }} />;

/* ---- B157: the big anime moments (research: Kanada-style explosions, Yutapon cubes, beam attacks with a white core, hand-drawn lightning, the slash arc).
   Each is phased, cel-shaded in two or three flat tones with ink where it has a body, and drawn on twos. Smooth, never spiky or boxy (ian: "perhalus semua efek
   yang dibuat, jangan lancip atau kotak. kalau perlu gunakan mesh"): round balls, rounded cubes, tubes and capsules, soft light, rounded tips. Only on a beat the voice exaggerates (B115).
     <Explosion p={ground} t={t} at={t0} size={1.5} />          a white flash, a cel fireball bursting up, ink spikes of light, a fire ring, then a smoke column
                                                                 and cap that break up by shrinking (about 1.8 s)
     <CubeDebris p={point} t={t} at={t0} n={14} />             cube chunks thrown out spinning, falling, bouncing once, shrinking away (1.6 s)
     <Beam from={a} to={b} t={t} charge={t0} fire={t1} end={t2} color="#3bd6ff" />
                                                                 charge: lines sucked in to a growing ball; fire: a white core in a coloured shell, its width
                                                                 pulsing, rings running along it, a flare at both ends; end: it thins away (0.15 s)
     <Lightning a={sky} b={ground} t={t} from={t0} to={t1} />   a jagged bolt with branches, redrawn every drawing and missing on some (irregular on/off)
     <Slash p={centre} t={t} at={t0} r={1.2} angle={-0.5} />   a crescent of light swept in two drawings, then thinning away (0.35 s) */
const FIRE = cel("#ffb32e", "#e8481f", "#fff6b0"), SMOKE = cel("#7a7688", "#45424f", "#a8a4b6");
const glowMat = (color: string, opacity: number) => <meshBasicMaterial map={lightTex("glow")} color={color} transparent opacity={opacity} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} />;
export const Explosion: React.FC<{ p: P3; t: number; at: number; size?: number; ring?: string }> = ({ p, t, at, size = 1.5, ring = "#ff8a1f" }) => {
  const { camera } = useThree();
  const tt = twosFrom(t, at), e = tt - at;
  if (e < 0 || e > 1.9) return null;
  const S = size, fire = e < 0.75 ? (e < 0.12 ? backOut(e / 0.12) : 1 - clamp01((e - 0.4) / 0.35)) : 0;
  return (
    <>
      {e < 0.1 && <mesh position={[p[0], p[1] + S * 0.5, p[2]]} quaternion={camera.quaternion} scale={S * 4 * (1 - e * 4)} renderOrder={8}><planeGeometry args={[1, 1]} />{glowMat("#ffffff", 1)}</mesh>}
      {e < 0.35 && <group position={[p[0], p[1] + S * 0.5, p[2]]} quaternion={camera.quaternion}>{Array.from({ length: 10 }, (_, k) => { const L = S * (1.6 + 1.4 * rnd(k + 4)) * (0.6 + e * 2.2);
        return <group key={k} rotation={[0, 0, Math.PI * (k / 10 - 0.5) * 1.2 + 0.2 * rnd(k)]}><mesh position={[0, L / 2, 0]} scale={[S * (0.25 + 0.25 * rnd(k + 8)), L, 1]} renderOrder={7}><planeGeometry args={[1, 1]} /><meshBasicMaterial map={lightTex("ray")} color="#fff2b0" transparent opacity={1 - e / 0.35} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh></group>; })}</group>}
      {fire > 0 && Array.from({ length: 7 }, (_, k) => { const a = k * 2.4, o = k ? 0.45 : 0, up = 0.35 + 0.5 * rnd(k + 2) + e * 0.6;
        return <Cloud key={k} c={[p[0] + o * S * Math.cos(a), p[1] + up * S, p[2] + o * S * Math.sin(a)]} r={S * (k ? 0.32 : 0.45) * fire} seed={k} mat={FIRE} />; })}
      {e < 0.45 && <mesh position={[p[0], p[1] + 0.03, p[2]]} rotation={[-Math.PI / 2, 0, 0]} scale={S * (0.5 + 3.5 * Math.sqrt(e / 0.45))} renderOrder={3}><ringGeometry args={[0.8, 1, 40]} /><meshBasicMaterial color={ring} transparent opacity={1 - e / 0.45} side={THREE.DoubleSide} depthWrite={false} toneMapped={false} /></mesh>}
      {e > 0.3 && Array.from({ length: 9 }, (_, k) => { const u = (e - 0.3 - k * 0.04) / 1.5, col = k < 5, a = k * 1.9;
        const c: P3 = col ? [p[0] + 0.1 * S * Math.sin(a), p[1] + S * (0.3 + k * 0.32 + u * 0.4), p[2] + 0.1 * S * Math.cos(a)] : [p[0] + 0.55 * S * Math.cos(a), p[1] + S * (1.75 + u * 0.5), p[2] + 0.55 * S * Math.sin(a)];
        return <Cloud key={`s${k}`} c={c} r={S * (col ? 0.26 : 0.4) * puffSize(u)} seed={k + 7} mat={SMOKE} />; })}
    </>
  );
};
export const CubeDebris: React.FC<{ p: P3; t: number; at: number; n?: number; size?: number; speed?: number; colors?: string[] }> = ({ p, t, at, n = 14, size = 0.12, speed = 4.5, colors = ["#9a8a76", "#c9b79c", "#6b5e50"] }) => {
  const tt = twosFrom(t, at), e = tt - at;
  if (e < 0 || e > 1.6) return null;
  return <>{Array.from({ length: n }, (_, k) => {
    const a = (k / n) * Math.PI * 2 + rnd(k) * 0.8, v = speed * (0.5 + 0.7 * rnd(k + 3)), vy = speed * (0.6 + 0.8 * rnd(k + 5)), vx = v * Math.cos(a) * 0.6, vz = v * Math.sin(a) * 0.6;
    const land = (2 * vy) / 9.8, tb = Math.min(e, land), y0 = p[1] + vy * tb - 4.9 * tb * tb, after = Math.max(0, e - land), hop = after < land * 0.3 ? vy * 0.3 * after - 4.9 * after * after : 0;
    const s = size * (0.6 + 0.8 * rnd(k + 7)) * (e < 1.2 ? 1 : 1 - (e - 1.2) / 0.4), d = Math.min(e, land * 1.3);
    const c = colors[k % colors.length], mat = cel(c, new THREE.Color(c).multiplyScalar(0.6).getStyle(), new THREE.Color(c).lerp(new THREE.Color("#ffffff"), 0.4).getStyle());
    return <group key={k} position={[p[0] + vx * d, Math.max(s / 2, y0 + Math.max(0, hop)), p[2] + vz * d]} rotation={[e * (6 + 8 * rnd(k)) * (after ? 0.2 : 1), e * 5 * rnd(k + 1), e * 7 * rnd(k + 2) * (after ? 0.2 : 1)]} scale={s}>
      <mesh geometry={RBOX} material={mat} /><mesh geometry={RBOX} material={inkMat()} scale={1.12} />
    </group>;
  })}</>;
};
const UPV = new THREE.Vector3(0, 1, 0), RBOX = new RoundedBoxGeometry(1, 1, 1, 4, 0.22), CAPSULE = new THREE.CapsuleGeometry(0.5, 1, 6, 12), TUBE_SEG = 48;
export const Beam: React.FC<{ from: P3; to: P3; t: number; charge: number; fire: number; end: number; color?: string; width?: number }> = ({ from, to, t, charge, fire, end, color = "#3bd6ff", width = 0.35 }) => {
  const { camera } = useThree();
  if (t < charge || t > end + 0.15) return null;
  const tt = twosFrom(t, charge), A = new THREE.Vector3(...from), B = new THREE.Vector3(...to), dir = B.clone().sub(A), L = dir.length(); dir.normalize();
  const q = new THREE.Quaternion().setFromUnitVectors(UPV, dir), d = Math.round(tt * 15);
  if (t < fire) {   // the charge: a ball growing at `from`, lines sucked into it
    const u = (t - charge) / Math.max(0.01, fire - charge), R = width * (0.4 + 1.2 * u);
    return (
      <>
        <mesh position={from} quaternion={camera.quaternion} scale={R * 6} renderOrder={6}><planeGeometry args={[1, 1]} />{glowMat(color, 0.9)}</mesh>
        <mesh position={from} scale={R} renderOrder={7}><sphereGeometry args={[1, 18, 12]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
        {Array.from({ length: 14 }, (_, k) => { const ph = (tt * 2.2 + rnd(k + d * 0.01)) % 1, dist = width * 8 * (1 - ph) + R, a = rnd(k) * Math.PI * 2, b = (rnd(k + 9) - 0.5) * Math.PI;
          const v = new THREE.Vector3(Math.cos(a) * Math.cos(b), Math.sin(b), Math.sin(a) * Math.cos(b)), len = width * (1.5 + 2 * (1 - ph));
          return <mesh key={k} geometry={CAPSULE} position={A.clone().addScaledVector(v, dist + len / 2).toArray() as P3} quaternion={new THREE.Quaternion().setFromUnitVectors(UPV, v)} scale={[0.05, len / 2, 0.05]} renderOrder={6}><meshBasicMaterial color={color} transparent opacity={0.9} toneMapped={false} /></mesh>; })}
      </>
    );
  }
  const grow = clamp01((t - fire) / 0.12), fade = t > end ? 1 - (t - end) / 0.15 : 1, w = width * fade * (0.85 + 0.15 * Math.sin(d * 2.1) + 0.1 * rnd(d)), Lg = L * grow;
  const mid = A.clone().addScaledVector(dir, Lg / 2).toArray() as P3;
  return (
    <>
      <mesh position={mid} quaternion={q} scale={[w * 1.9, Lg, w * 1.9]} renderOrder={4}><cylinderGeometry args={[1, 1, 1, 20, 1, true]} /><meshBasicMaterial color={color} transparent opacity={0.25} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
      <mesh position={mid} quaternion={q} scale={[w, Lg, w]} renderOrder={5}><cylinderGeometry args={[1, 1, 1, 20, 1, true]} /><meshBasicMaterial color={color} transparent opacity={0.85} depthWrite={false} toneMapped={false} /></mesh>
      <mesh position={mid} quaternion={q} scale={[w * 0.5, Lg, w * 0.5]} renderOrder={6}><cylinderGeometry args={[1, 1, 1, 16]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
      {[[1.9, color, 0.25], [1, color, 0.85], [0.5, "#ffffff", 1]].map(([k, c, o], i) => <mesh key={`tip${i}`} position={A.clone().addScaledVector(dir, Lg).toArray() as P3} scale={w * (k as number)} renderOrder={5 + i}><sphereGeometry args={[1, 20, 14]} /><meshBasicMaterial color={c as string} transparent opacity={o as number} depthWrite={false} toneMapped={false} /></mesh>)}
      {[[1.9, color, 0.25], [1, color, 0.85], [0.5, "#ffffff", 1]].map(([k, c, o], i) => <mesh key={`root${i}`} position={from} scale={w * (k as number)} renderOrder={5 + i}><sphereGeometry args={[1, 20, 14]} /><meshBasicMaterial color={c as string} transparent opacity={o as number} depthWrite={false} toneMapped={false} /></mesh>)}
      {Array.from({ length: 4 }, (_, k) => { const u = ((t - fire) * 3 + k / 4) % 1; if (u * L > Lg) return null;
        return <mesh key={k} position={A.clone().addScaledVector(dir, u * L).toArray() as P3} quaternion={q} scale={w * (1.6 + 0.6 * u)} renderOrder={6}><torusGeometry args={[1, 0.08, 10, 32]} /><meshBasicMaterial color="#ffffff" transparent opacity={0.8 * (1 - u)} toneMapped={false} /></mesh>; })}
      {[A, A.clone().addScaledVector(dir, Lg)].map((P, k) => <mesh key={`f${k}`} position={P.toArray() as P3} quaternion={camera.quaternion} scale={w * (k ? 9 : 6) * (0.9 + 0.2 * rnd(d + k))} renderOrder={7}><planeGeometry args={[1, 1]} />{glowMat(k ? "#ffffff" : color, 0.95)}</mesh>)}
    </>
  );
};
/** a jagged path from a to b by midpoint displacement, seeded */
const jag = (a: THREE.Vector3, b: THREE.Vector3, seed: number, depth: number, amp: number): THREE.Vector3[] => {
  if (depth === 0) return [a, b];
  const m = a.clone().lerp(b, 0.5), off = new THREE.Vector3(rnd(seed) - 0.5, (rnd(seed + 1) - 0.5) * 0.4, rnd(seed + 2) - 0.5).multiplyScalar(a.distanceTo(b) * amp);
  m.add(off);
  return [...jag(a, m, seed * 3 + 1, depth - 1, amp).slice(0, -1), ...jag(m, b, seed * 3 + 2, depth - 1, amp)];
};
export const Lightning: React.FC<{ a: P3; b: P3; t: number; from: number; to: number; color?: string; w?: number; branches?: number }> = ({ a, b, t, from, to, color = "#9fdcff", w = 0.05, branches = 3 }) => {
  const { camera } = useThree();
  if (t < from || t >= to) return null;
  const d = Math.round(twosFrom(t, from) * 15);
  if (d > 0 && rnd(d * 7 + 3) < 0.3) return null;   // irregular on/off: some drawings have no bolt
  const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), main = jag(A, B, d * 13 + 5, 5, 0.32);
  const bolts = [main, ...Array.from({ length: branches }, (_, k) => { const s = main[2 + Math.floor(rnd(d + k * 5) * (main.length - 6))], dir = B.clone().sub(A).normalize().add(new THREE.Vector3(rnd(k + d) - 0.5, -0.2, rnd(k + d + 1) - 0.5)).normalize();
    return jag(s, s.clone().addScaledVector(dir, A.distanceTo(B) * (0.2 + 0.2 * rnd(k + d * 3))), d * 17 + k, 3, 0.35); })];
  return (
    <>
      {bolts.map((pts, bi) => { const curve = new THREE.CatmullRomCurve3(pts, false, "catmullrom", 0.15), ww = w * (bi ? 0.55 : 1);
        return <group key={bi}>
          <mesh renderOrder={5}><tubeGeometry args={[curve, TUBE_SEG, ww * 2.6, 10, false]} /><meshBasicMaterial color={color} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>
          <mesh renderOrder={6}><tubeGeometry args={[curve, TUBE_SEG, ww * 0.6, 8, false]} /><meshBasicMaterial color="#ffffff" toneMapped={false} /></mesh>
        </group>; })}
      <mesh position={b} quaternion={camera.quaternion} scale={1.6} renderOrder={7}><planeGeometry args={[1, 1]} />{glowMat(color, 0.9)}</mesh>
    </>
  );
};
/** a crescent of light with rounded tips: outer arc radius 1 swept over `sweep` (shown up to the share `upTo`), its thickness swelling from `tip` at the ends to
    `th` in the middle, each end closed by a half circle */
const crescent = (th: number, sweep: number, upTo: number, tip = 0.05) => {
  const N = 36, m = Math.max(2, Math.round(N * upTo)), a0 = Math.PI / 2 + sweep / 2, ang = (i: number) => a0 - sweep * (i / N), wid = (i: number) => tip + (th - tip) * Math.sin(Math.PI * (i / N));
  const sh = new THREE.Shape(), P = (r: number, a: number) => [r * Math.cos(a), r * Math.sin(a)] as const;
  sh.moveTo(...P(1, ang(0)));
  for (let i = 1; i <= m; i++) sh.lineTo(...P(1, ang(i)));
  const ae = ang(m), we = wid(m), ce = P(1 - we / 2, ae);
  sh.absarc(ce[0], ce[1], we / 2, ae, ae + Math.PI, true);
  for (let i = m; i >= 0; i--) sh.lineTo(...P(1 - wid(i), ang(i)));
  const as = ang(0), ws = wid(0), cs = P(1 - ws / 2, as);
  sh.absarc(cs[0], cs[1], ws / 2, as + Math.PI, as, true);
  return new THREE.ShapeGeometry(sh, 6);
};
export const Slash: React.FC<{ p: P3; t: number; at: number; r?: number; angle?: number; color?: string; dur?: number }> = ({ p, t, at, r = 1.2, angle = -0.5, color = "#7fd4ff", dur = 0.35 }) => {
  const { camera } = useThree();
  const tt = twosFrom(t, at), e = tt - at;
  const sweep = Math.min(1, e / 0.1), thin = e < 0.1 ? 1 : 1 - (e - 0.1) / (dur - 0.1);
  const g = useMemo(() => ({ halo: crescent(0.46 * Math.max(0.08, thin), Math.PI * 1.1, sweep, 0.12), outer: crescent(0.34 * Math.max(0.08, thin), Math.PI * 1.1, sweep, 0.08), core: crescent(0.18 * Math.max(0.08, thin), Math.PI * 1.1, sweep, 0.05) }), [sweep, thin]);
  if (e < 0 || e >= dur) return null;
  return (
    <group position={p} quaternion={camera.quaternion}>
      <group rotation={[0, 0, angle]} scale={r * (1 + 0.15 * e)}>
        <mesh geometry={g.halo} position={[0, 0, -0.01]} scale={1.04} renderOrder={5}><meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.3} blending={THREE.AdditiveBlending} depthTest={false} depthWrite={false} toneMapped={false} /></mesh>
        <mesh geometry={g.outer} renderOrder={6}><meshBasicMaterial color={color} side={THREE.DoubleSide} transparent opacity={0.9} depthTest={false} depthWrite={false} toneMapped={false} /></mesh>
        <mesh geometry={g.core} position={[0, 0, 0.01]} scale={0.97} renderOrder={7}><meshBasicMaterial color="#ffffff" side={THREE.DoubleSide} transparent depthTest={false} depthWrite={false} toneMapped={false} /></mesh>
      </group>
    </group>
  );
};
