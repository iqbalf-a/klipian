/* B98 the living set (ian 2026-12-04: "perbaiki objek dan background agar terlihat hidup", after RicksClips3000): small parts a video's world.tsx places at FIXED world
   positions (B85), every one a pure function of the voice's seconds `t`. They are not lit and not toonified (basic materials), so they keep their glow on the cartoon set.
     <LightPool p={[x, 0.01, z]} r={1.6} color="#ffd27a" />            a warm pool of light on the floor (rot for a wall), under a lamp or a window; `flicker` for a fire or a tube
     <Glow p={[x, y, z]} r={0.35} color="#fff1b8" t={t} flicker />      a soft halo round a bulb, a screen, a flame
     <Dust box={[[x0, y0, z0], [x1, y1, z1]]} t={t} n={40} />          dust drifting in a light shaft or a room, slow, each mote its own path
     <Steam p={[x, y, z]} t={t} />                                       wisps rising from a pot, a cup, a manhole, swaying and fading
     <Sway t={t} amp={4} period={3}>...</Sway>                           a leaf, a hanging sign, a towel, a lamp on its cord: rocks about its top (degrees) */
import React, { useMemo } from "react";
import * as THREE from "three";
import { painted } from "./core.ts";

type P3 = [number, number, number];
const rnd = (i: number) => { const x = Math.sin(i * 91.7 + 47.3) * 43758.5453; return x - Math.floor(x); };

// one soft round spot, white in the middle to clear at the edge; tinted by the material colour
const useSpot = () => useMemo(() => painted(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, "rgba(255,255,255,1)"); g.addColorStop(0.45, "rgba(255,255,255,0.45)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), []);
/** flicker: a lamp that is alive, never a strobe (two slow waves and a rare dip) */
export const flickerAt = (t: number, seed = 0) => 0.9 + 0.06 * Math.sin(t * 7.3 + seed) + 0.04 * Math.sin(t * 17.1 + seed * 2) - (Math.sin(t * 1.3 + seed) > 0.97 ? 0.25 : 0);

export const LightPool: React.FC<{ p: P3; r: number; color?: string; strength?: number; rot?: P3; stretch?: number; t?: number; flicker?: boolean }> = ({ p, r, color = "#ffd27a", strength = 0.55, rot = [-Math.PI / 2, 0, 0], stretch = 1, t = 0, flicker }) => {
  const map = useSpot();
  return <mesh position={p} rotation={rot} renderOrder={2}><planeGeometry args={[r * 2, r * 2 * stretch]} /><meshBasicMaterial map={map} color={color} transparent opacity={strength * (flicker ? flickerAt(t, p[0]) : 1)} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></mesh>;
};

export const Glow: React.FC<{ p: P3; r: number; color?: string; t?: number; flicker?: boolean; strength?: number }> = ({ p, r, color = "#fff1b8", t = 0, flicker, strength = 0.8 }) => {
  const map = useSpot(), k = flicker ? flickerAt(t, p[1] * 3) : 1;
  return <sprite position={p} scale={[r * 2 * k, r * 2 * k, 1]} renderOrder={3}><spriteMaterial map={map} color={color} transparent opacity={strength * k} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></sprite>;
};

export const Dust: React.FC<{ box: [P3, P3]; t: number; n?: number; size?: number; color?: string }> = ({ box, t, n = 40, size = 0.022, color = "#fff6d8" }) => {
  const map = useSpot(), [a, b] = box;
  return <>{Array.from({ length: n }, (_, i) => {
    const w = (k: number, sp: number) => (rnd(i * 7 + k) + t * sp * (0.5 + rnd(i * 13 + k)) + 0.03 * Math.sin(t * 0.9 + i)) % 1;
    const x = a[0] + (b[0] - a[0]) * w(1, 0.012), y = a[1] + (b[1] - a[1]) * w(2, 0.008), z = a[2] + (b[2] - a[2]) * w(3, 0.01), tw = 0.55 + 0.45 * Math.sin(t * (1.5 + rnd(i)) + i * 2.1);
    return <sprite key={i} position={[x, y, z]} scale={[size * (0.6 + rnd(i * 3)), size * (0.6 + rnd(i * 3)), 1]}><spriteMaterial map={map} color={color} transparent opacity={0.85 * tw} blending={THREE.AdditiveBlending} depthWrite={false} toneMapped={false} /></sprite>;
  })}</>;
};

export const Steam: React.FC<{ p: P3; t: number; n?: number; h?: number; w?: number; color?: string }> = ({ p, t, n = 7, h = 0.9, w = 0.18, color = "#ffffff" }) => {
  const map = useSpot(), life = 2.6;
  return <>{Array.from({ length: n }, (_, i) => {
    const u = ((t + (i * life) / n) % life) / life, x = p[0] + Math.sin(u * 5 + i * 1.7) * w * u, y = p[1] + u * h, s = 0.12 + 0.3 * u;
    return <sprite key={i} position={[x, y, p[2] + 0.04 * Math.cos(i * 2.3)]} scale={[s, s, 1]}><spriteMaterial map={map} color={color} transparent opacity={0.55 * Math.sin(Math.PI * u) ** 1.5} depthWrite={false} /></sprite>;
  })}</>;
};

/** rocks its children about the group's origin (put the origin at the hanging point or the stem's foot) */
export const Sway: React.FC<{ t: number; amp?: number; period?: number; axis?: "x" | "z"; phase?: number; children: React.ReactNode; p?: P3 }> = ({ t, amp = 4, period = 3, axis = "z", phase = 0, children, p = [0, 0, 0] }) => {
  const a = ((amp * Math.PI) / 180) * (Math.sin((t / period) * Math.PI * 2 + phase) + 0.3 * Math.sin((t / period) * Math.PI * 4.7 + phase * 2));
  return <group position={p} rotation={axis === "z" ? [0, 0, a] : [a, 0, 0]}>{children}</group>;
};
