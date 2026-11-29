/* Kucing Warung yang Selalu Mendarat di Kakinya Mbak Dewi (look ricks, B46 + B47 dongeng): a made-up story carried by one true fact. Mochi, the striped cat of Mbak Dewi's warung, sleeps on a one-metre
   shelf and falls off it nearly every day, and lands on all four feet. Bang Jaka, the parking attendant, says it is luck, films the falls on his phone, and in slow motion the cat's front half turns first
   and the back half follows (Yamaguchi University: the chest spine twists about three times easier than the loin, the front rotates first and the rear follows 72 to 94 ms later; the inner ear tells up from
   down). The picture follows the voice (words.json from faster-whisper): one shot per sentence, one caption word at a time, pills on their word (B45), mouths move only on the three quoted lines (B46 n),
   the last shot is the hook's own framing, Mochi falls once more and lands at Mbak Dewi's feet, and the cut after it returns to the first shot (the loop). The cat is drawn in 3D from two halves that roll about
   the body axis on their own clocks (the sourced twist); the signature moment is the slow-motion replay on Jaka's phone (B71). The set is the video's own: a warung kelontong with a teal-and-cream wall, a
   tin roof on wooden posts, a tiled counter, a wooden shelf of cardboard boxes, hanging snack strips, a gas cylinder, a rice sack, a calendar, a pink-sign banner, a red plastic stool and a plastic crate, and a street
   with a cart, chickens, banana plants, far houses and a passing cyclist. */
import React, { useMemo } from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { FRAME, FONT_BOLD } from "../../src/tokens.ts";
import { CAST, RicksCamera, RicksPost, StickHero, Pills, WordCaption, camAt, painted, readWords, rnd, stepAt, V, type Cam, type Expr, type Outfit, type Pill, type Shot, type Ease } from "../../src/ricks/kit.tsx";
import { handOffset, poseAt, reach, type Pose } from "../../src/ricks/rig.ts";
import { choreoAt, locomote, type Choreo } from "../../src/ricks/choreo.ts";
import { whipStyle, BurstFx, type Whip, type Burst } from "../../src/ricks/transitions.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";

export const story = storyJson as unknown as StoryT;
const FPS = 30;
export const TOTAL = 84.12;
const LOOP_AT = 83.6;   // after the last spoken word has ended (83.42) and 1.2 s after the cat has landed; from here the picture holds the first moment (the loop)
const lerp = (a: number, b: number, k: number) => a + (b - a) * k;
const prog = (t: number, a: number, b: number) => Math.min(1, Math.max(0, (t - a) / (b - a)));
const sm = (u: number) => { const k = Math.min(1, Math.max(0, u)); return k * k * (3 - 2 * k); };
type Beat = ["hop", number, number, number];
const beatsAt = (beats: Beat[], t: number) => {
  let hop = 0;
  for (const [, a, b, v] of beats) if (t >= a && t < b) hop += Math.sin(((t - a) / (b - a)) * Math.PI) * v;
  return hop;
};
type Track = { ch?: Choreo; dir?: number; flip?: boolean; a: number; b: number; pos: (t: number) => [number, number]; faces: [number, Expr, string][]; beats?: Beat[]; h?: number };
const stay = (x: number, z: number) => (): [number, number] => [x, z];
const SPEED = { walk: 1.1, jog: 2.6 };   // B64
const go = (a: number, b: number, x0: number, z0: number, x1: number, z1: number) => (t: number): [number, number] => { const k = prog(t, a, b); return [lerp(x0, x1, k), lerp(z0, z1, k)]; };
const withGait = (tr: Track, kind: "walk" | "jog", lead = 0): Track => {
  const [px, pz] = tr.pos(tr.a), [qx, qz] = tr.pos(tr.b), v = Math.hypot(qx - px, qz - pz) / (tr.b - tr.a);
  if (v > SPEED[kind]) throw new Error(`B64: a ${kind} of ${v.toFixed(2)} m/s (${tr.a}-${tr.b}) is faster than the gait allows (${SPEED[kind]} m/s)`);
  const dir = Math.sign(tr.pos(tr.b - 0.01)[0] - tr.pos(tr.a)[0]) || 1;
  return { ...tr, flip: dir < 0, dir, ch: locomote((t) => dir * tr.pos(t)[0], tr.a, tr.b, kind, lead) };
};
const A8 = (lSh: number, lEl: number, rSh: number, rEl: number, x: Partial<Pose> = {}): Pose => ({ lSh, lEl, rSh, rEl, lHip: -8, lKn: 0, rHip: 8, rKn: 0, ...x });
const SIT = { lHip: 88, lKn: 88, rHip: 88, rKn: 88 };   // thighs level, shins straight down: the figure sits on a low stool
const speck = (c: CanvasRenderingContext2D, w: number, h: number, n: number, cols: string[], size = 3, seed = 0) => {
  for (let i = 0; i < n; i++) { c.fillStyle = cols[i % cols.length]; c.fillRect(rnd(i * 3 + seed) * w, rnd(i * 7 + seed) * h, 1 + rnd(i * 5 + seed) * size, 1 + rnd(i * 11 + seed) * size); }
};

// ---------- small three pieces --------------------------------------------------------------------------------------------------------------------
type RBoxP = { size: [number, number, number]; pos: [number, number, number]; rot?: [number, number, number]; color?: string; map?: THREE.Texture; tile?: number; r?: number; rough?: number; metal?: number; emissive?: string; ei?: number; opacity?: number; fit?: boolean };
const RBox: React.FC<RBoxP> = ({ size, pos, rot, color = "#ffffff", map, tile = 1, r = 0.02, rough = 0.8, metal = 0, emissive, ei = 1, opacity = 1, fit }) => {
  const g = useMemo(() => new RoundedBoxGeometry(size[0], size[1], size[2], 3, Math.min(r, size[0] / 2.2, size[1] / 2.2, size[2] / 2.2)), [size[0], size[1], size[2], r]);   // eslint-disable-line react-hooks/exhaustive-deps
  const m = useMemo(() => { if (!map) return undefined; const t = map.clone(); t.needsUpdate = true; if (fit) t.repeat.set(1, 1); else t.repeat.set(Math.max(0.2, Math.max(size[0], size[2]) / tile), Math.max(0.2, size[1] / tile)); return t; }, [map, size[0], size[1], size[2], tile, fit]);   // eslint-disable-line react-hooks/exhaustive-deps
  return <mesh geometry={g} position={pos} rotation={rot}><meshStandardMaterial map={m} color={color} roughness={rough} metalness={metal} emissive={emissive ?? "#000"} emissiveIntensity={emissive ? ei : 0} transparent={opacity < 1} opacity={opacity} /></mesh>;
};
const Cyl: React.FC<{ r: number; r2?: number; h: number; pos: [number, number, number]; rot?: [number, number, number]; color?: string; map?: THREE.Texture; seg?: number; metal?: number; rough?: number }> = ({ r, r2, h, pos, rot, color = "#fff", map, seg = 20, metal = 0, rough = 0.6 }) => (
  <mesh position={pos} rotation={rot}><cylinderGeometry args={[r2 ?? r, r, h, seg]} /><meshStandardMaterial map={map} color={color} metalness={metal} roughness={rough} /></mesh>
);
const Ball: React.FC<{ r: number; pos: [number, number, number]; color: string; sc?: [number, number, number]; emissive?: string; rough?: number }> = ({ r, pos, color, sc, emissive, rough = 0.85 }) => (
  <mesh position={pos} scale={sc}><sphereGeometry args={[r, 16, 12]} /><meshStandardMaterial color={color} roughness={rough} emissive={emissive ?? "#000"} emissiveIntensity={emissive ? 1.3 : 0} /></mesh>
);
const Sun: React.FC<{ cam: { look: THREE.Vector3 } }> = ({ cam }) => {
  const target = useMemo(() => new THREE.Object3D(), []);
  const light = React.useRef<THREE.DirectionalLight>(null);
  const scene = useThree((s: { scene: THREE.Scene }) => s.scene);
  React.useLayoutEffect(() => {
    target.position.copy(cam.look); target.updateMatrixWorld();
    light.current!.position.set(cam.look.x + 7, 3.4, cam.look.z + 4.5);
    scene.traverse((o: THREE.Object3D) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh || m.layers.isEnabled(CAST)) return;
      const mat = m.material as THREE.Material;
      m.receiveShadow = !mat.transparent;
      m.castShadow = !(m as unknown as THREE.InstancedMesh).isInstancedMesh && !mat.transparent && !(mat as THREE.MeshBasicMaterial).isMeshBasicMaterial && !(mat as THREE.Material & { alphaTest: number }).alphaTest;
    });
  });
  return (
    <>
      <directionalLight ref={light} target={target} intensity={2.6} color="#ffab62" castShadow shadow-mapSize={[2048, 2048]} shadow-camera-left={-6} shadow-camera-right={6} shadow-camera-top={6} shadow-camera-bottom={-6} shadow-camera-near={0.5} shadow-camera-far={34} shadow-bias={-0.0008} />
      <primitive object={target} />
    </>
  );
};

// ---------- the layout (metres; x right, y up, z toward the camera) ------------------------------------------------------------------------------------------------------
const RAK = { x: -2.6, z: -0.85, top: 1.0 };                 // the one-metre shelf against the left wall; Mochi sleeps on top
const DEWI = { x: -1.4, z: -0.8 };
const LAND = { x: -1.62, z: -0.38 };                         // Mochi lands here, in front of Mbak Dewi's feet
const STOOL = { x: 0.15, z: 1.2 }, CRATE = { x: -0.62, z: 1.2 };
const PHONE = V(-0.44, 0.54, 1.2);                           // the phone on its stand, its back camera aimed at the shelf and the landing spot
const C = (px: number, py: number, pz: number, lx: number, ly: number, lz: number): Cam => ({ pos: V(px, py, pz), look: V(lx, ly, lz) });
const HOOK = C(-1.9, 1.3, 4.4, -1.9, 0.95, -0.6);
const K = (from: number, ax: number, ay: number, az: number, lx: number, ly: number, lz: number, dx: number, dy: number, dz: number, dlx = 0, dly = 0, dlz = 0, ez: Ease = "inout"): Shot => ({ from, ez, a: C(ax, ay, az, lx, ly, lz), b: C(ax + dx, ay + dy, az + dz, lx + dlx, ly + dly, lz + dlz) });
const POV = [-0.46, 0.66, 1.1, -1.75, 0.5, -0.6] as const;   // what the phone sees
const SHOTS: Shot[] = [
  K(0, -1.9, 1.3, 4.4, -1.9, 0.95, -0.6, 0, 0, 0),                                                          // LOCKED: the hook (and the last shot): the shelf, the cat, Mbak Dewi
  K(5.3, -1.5, 1.25, 2.6, -2.4, 1.15, -0.8, -0.35, -0.05, -0.55, 0, 0, 0, "out"),                           // PUSH-IN: Mochi asleep on the shelf
  K(9.05, 0.8, 1.5, 11.5, 0.2, 1.2, -1.0, 0, 0, 0),                                                          // LOCKED: the whole warung from the street
  K(11.0, -1.0, 0.4, 2.9, -1.7, 0.6, -0.5, 0, 0, 0),                                                        // LOCKED: low, the paws on the floor
  K(13.44, 0.6, 1.35, 5.8, 0.15, 1.0, 1.2, 0, 0, -0.7, 0, 0, 0, "out"),                                       // PUSH-IN: Bang Jaka on his stool
  K(16.86, 0.5, 1.35, 5.6, 0.15, 1.05, 1.2, 0, 0, 0, 0, 0, 0),                                               // LOCKED: Jaka says it is luck
  K(19.8, -1.0, 1.35, 4.4, -1.4, 1.2, -0.8, 0, 0, 0, 0, 0, 0),                                               // LOCKED: Mbak Dewi wipes a glass
  K(22.78, 1.4, 1.2, 5.2, -0.2, 0.85, 1.2, 0, 0, 0, 0, 0, 0),                                               // LOCKED: Jaka sets up the phone
  K(25.54, ...POV, 0, 0, 0, 0, 0, 0),                                                                       // LOCKED: the phone's view (five days)
  K(31.74, 0.7, 1.35, 5.5, 0.15, 1.05, 1.2, 0, 0, 0, 0, 0, 0),                                                 // LOCKED: Jaka scratches his head
  K(33.94, 0.55, 1.05, 2.3, -0.2, 0.85, 1.2, 0, 0, -0.35, 0, 0, 0, "inout"),                                // PUSH-IN: the replay on the phone
  K(35.86, 0.7, 1.35, 5.4, 0.15, 1.05, 1.2, 0, 0, 0, 0, 0, 0),                                                // LOCKED: not like a stone
  K(37.74, 0.2, 1.0, 1.7, -0.45, 0.6, 1.2, 0, 0, 0, 0, 0, 0, "snap"),                                       // SWOOP: to the phone screen ("ada yang berputar")
  K(39.76, 0.7, 1.35, 5.4, 0.15, 1.05, 1.2, 0, 0, 0, 0, 0, 0),                                                // LOCKED: Jaka insists it is chance
  K(42.06, -0.8, 1.4, 4.6, -1.4, 1.2, -0.8, 0, 0, 0, 0, 0, 0),                                              // LOCKED: Mbak Dewi: look again
  K(44.36, -1.7, 1.35, 2.6, -2.4, 1.15, -0.85, -0.2, 0, -0.5, 0, 0, 0, "in"),                               // PUSH-IN: the box on the shelf
  K(46.8, -0.9, 1.2, 3.4, -1.9, 0.9, -0.6, -0.5, -0.2, -1.0, -0.1, -0.1, 0, "snap"),                       // SWOOP: to the falling cat
  K(48.04, 0.8, 1.3, 5.4, 0.15, 1.05, 1.2, -0.05, 0, -0.6, 0, 0, 0, "out"),                                  // PUSH-IN: Jaka was filming
  K(50.0, 0.1, 0.8, 1.9, -0.45, 0.55, 1.2, 0, 0, 0, 0, 0, 0),                                               // LOCKED: the phone, aimed
  K(51.94, ...POV, -0.25, 0.04, 0.25, 0.2, 0, -0.1, "inout"),                                               // DRIFT: slow motion on the phone
  K(55.22, -1.3, 0.3, 2.0, -1.7, 0.55, -0.4, 0, 0, 0, 0, 0, 0),                                             // LOCKED: low, four paws turn to the floor
  K(58.06, 0.3, 1.55, 5.6, -0.4, 1.1, -0.2, 0, 0, 0, 0, 0, 0),                                              // LOCKED: the whole warung stares
  K(61.14, -0.3, 1.3, 3.4, -0.3, 1.25, 0.4, 0, 0, 0, 0, 0, 0),                                              // LOCKED: the X-ray cat floats up
  K(63.5, -0.3, 1.35, 3.0, -0.4, 1.3, 0.4, 0, 0, -0.8, 0, 0, 0, "out"),                                     // PUSH-IN: the chest spine
  K(67.4, -1.6, 1.4, 2.4, -0.4, 1.3, 0.4, 0.9, 0, 0, 0, 0, 0, "inout"),                                     // TRACK: from the front to the back
  K(72.0, 0.55, 1.45, 1.6, 0.1, 1.35, 0.3, 0, 0, 0, 0, 0, 0, "snap"),                                        // SWOOP: to the ear
  K(74.34, -1.6, 1.3, 2.8, -2.8, 1.3, -0.85, 0, 0, 0, 0, 0, 0),                                             // LOCKED: Jaka pins the note on the shelf
  K(76.5, -0.5, 1.5, 1.6, -3.1, 1.5, -0.85, -0.5, 0, -0.7, 0, 0, 0, "snap"),                                        // SWOOP: to the note
  K(78.38, -0.6, 1.35, 4.7, -0.9, 1.0, 0.0, 0, 0, 0, 0, 0, 0),                                               // LOCKED: es teh for Mbak Dewi
  K(81.4, -1.9, 1.3, 4.4, -1.9, 0.95, -0.6, 0, 0, 0, 0, 0, 0),                                            // LOCKED: the hook's framing: one more fall (the loop)
];

// ---------- the cast: every person is their own design (B61, B62, B63, B70), none borrowed from an earlier video ----------------------------------------------------------------
const pick = <T,>(a: T[], k: number): T => a[Math.floor(rnd(k) * a.length) % a.length];
const hsl = (h: number, sat: number, l: number) => { const a = sat * Math.min(l, 1 - l), f = (n: number) => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, "0"); }; return `#${f(0)}${f(8)}${f(4)}`; };
/** each person is drawn for their ROLE (ian 2026-11-29: face, clothes, hair, face shape and body shape fit who the person is) with random colours and a random pick inside the role's own options;
    the seeds are fixed so every render is identical. `w` widens or narrows the whole figure and `h` is the height in metres. */
type Role = "keeper" | "parkir" | "elder" | "child";
const ROLE: Record<Role, { head: NonNullable<Outfit["head"]>[]; build: NonNullable<Outfit["build"]>[]; garment: Outfit["garment"][]; hair: Outfit["hair"][]; hat: Outfit["hat"][]; w: [number, number]; h: [number, number]; body: Outfit["body"][]; nose: Outfit["nose"][]; brows: Outfit["brows"][] }> = {
  keeper: { head: ["round", "egg"], build: ["pear", "thin"], garment: ["apron"], hair: ["bun", "braid", "long"], hat: ["none"], w: [0.95, 1.12], h: [1.58, 1.66], body: ["slim", "wide"], nose: ["dot", "none"], brows: ["arched", "thick"] },
  parkir: { head: ["wide", "round"], build: ["barrel"], garment: ["vest", "jacket"], hair: ["spiky", "quiff", "sidepart"], hat: ["cap", "beanie", "bucket"], w: [1.12, 1.3], h: [1.74, 1.84], body: ["wide"], nose: ["big", "dot"], brows: ["bushy", "thick"] },
  elder: { head: ["tall", "egg"], build: ["thin"], garment: ["shirt", "jacket"], hair: ["bald", "sidepart"], hat: ["peci", "straw"], w: [0.82, 0.92], h: [1.55, 1.64], body: ["slim"], nose: ["big", "dot"], brows: ["bushy", "thick"] },
  child: { head: ["big", "round"], build: ["thin"], garment: ["uniform"], hair: ["pigtails", "ponytail"], hat: ["none", "headband"], w: [0.88, 0.98], h: [1.26, 1.34], body: ["slim"], nose: ["none", "dot"], brows: ["arched", "thick"] },
};
const randOutfit = (seed: number, role: Role): Outfit & { w: number; h: number } => {
  const R = ROLE[role], r = (k: number) => rnd(seed * 13 + k), hue = r(1) * 360, man = role === "parkir" || role === "elder";
  return {
    shirt: hsl(hue, 0.55 + r(4) * 0.25, 0.42 + r(5) * 0.16), stripe: hsl((hue + 120 + r(6) * 120) % 360, 0.5 + r(7) * 0.3, 0.45 + r(8) * 0.25),
    pattern: pick(["stripe", "plain", "dots", "check", "collar"], r(9)), garment: pick(R.garment, r(10)),
    hair: pick(R.hair, r(11)), hairColor: pick({ keeper: ["#1d1514", "#2b1a14"], parkir: ["#3a2417", "#1d1514"], elder: ["#cfcfcf", "#e6e6e6"], child: ["#c9822a", "#a0522d", "#d9a441"] }[role], r(2)),
    hat: pick(R.hat, r(3)), hatColor: hsl((hue + 200) % 360, 0.6, 0.35 + r(12) * 0.2),
    head: pick(R.head, r(23)), build: pick(R.build, r(24)),
    nose: pick(R.nose, r(13)), brows: pick(R.brows, r(14)), body: pick(R.body, r(15)),
    glasses: role === "elder", mustache: role === "parkir", beard: role === "elder" && r(18) > 0.3, goatee: role === "parkir" && r(19) > 0.5, eyebags: role === "parkir",
    freckles: role === "child", wrinkles: role === "elder", mole: role === "keeper" && r(20) > 0.4, blush: !man, lashes: !man && role !== "child", lips: role === "keeper", pocket: role === "keeper",
    w: R.w[0] + r(21) * (R.w[1] - R.w[0]), h: R.h[0] + r(22) * (R.h[1] - R.h[0]),
  };
};
const DEWI_O = randOutfit(4817, "keeper"), JAKA_O = randOutfit(9231, "parkir"), HAJI_O = randOutfit(1576, "elder"), SARI_O = randOutfit(6402, "child");

// the three quoted lines (B46 n): only these words move a mouth
const TALK: Record<string, [number, number][]> = { jaka: [[17.45, 19.5], [40.7, 41.95]], dewi: [[43.15, 44.15]] };
const talkAt = (id: string, t: number) => {
  if (!(TALK[id] ?? []).some(([a, b]) => t >= a && t < b)) return 0;
  const w = WORDS.find((x) => t >= x.a - 0.02 && t < x.b + 0.05);
  return w ? 0.4 + 0.6 * Math.abs(Math.sin(t * 17)) : 0;
};
const ty = (y: number) => (1 - y / 1.7) * 1024;
const poseNamed = (name: string, t: number): Pose | null => {
  switch (name) {
    case "wipe": { const l = reach("l", 300, 560), r = reach("r", 330 + 34 * Math.sin(t * 7), 565 + 12 * Math.cos(t * 7)); return A8(l.sh, l.el, r.sh, r.el); }
    case "hold": { const r = reach("r", 392, 400 + 6 * Math.sin(t * 5)), l = reach("l", 150, 600); return A8(l.sh, l.el, r.sh, r.el, SIT); }
    case "holdst": { const r = reach("r", 392, 400 + 6 * Math.sin(t * 5)), l = reach("l", 150, 600); return A8(l.sh, l.el, r.sh, r.el); }
    case "sitdown": return A8(20, -10, 20, -10, SIT);
    case "sitgest": { const r = reach("r", 380 + 30 * Math.sin(t * 6), 470 + 40 * Math.sin(t * 5)), l = reach("l", 150, 560); return A8(l.sh, l.el, r.sh, r.el, SIT); }
    case "settable": { const r = reach("r", 120 + 6 * Math.sin(t * 3), 560), l = reach("l", 190, 590); return A8(l.sh, l.el, r.sh, r.el, { ...SIT, lean: -14 }); }
    case "watch": return A8(34, -50, 34, -50, { ...SIT, lean: -10 });
    case "scratchsit": { const r = reach("r", 330, 190 + 14 * Math.sin(t * 9)), l = reach("l", 190, 590); return A8(l.sh, l.el, r.sh, r.el, SIT); }
    case "shrugsit": return A8(62, 72, 62, 72, SIT);
    case "gasp": { const l = reach("l", 280, 260), r = reach("r", 232, 260); return A8(l.sh, l.el, r.sh, r.el); }
    case "bump": { const r = reach("r", 470 + 40 * prog(t, 45.1, 45.3), ty(0.95)), l = reach("l", 150, 590); return A8(l.sh, l.el, r.sh, r.el); }
    case "cheer": return A8(165, 12, 165, 12);
    case "sip": { const r = reach("r", 310, 330 + 30 * Math.sin(t * 2)), l = reach("l", 190, 590); return A8(l.sh, l.el, r.sh, r.el); }
    default: return null;
  }
};
const FOREVER = 1000;
const ACTORS: { id: string; o: Outfit & { w: number; h: number }; tracks: Track[] }[] = [
  { id: "dewi", o: DEWI_O, tracks: [
    { a: 0, b: 19.8, pos: stay(DEWI.x, DEWI.z), faces: [[0, "calm", "wipe"], [11.9, "calm", "hips"], [12.6, "calm", "wipe"]], beats: [["hop", 12.2, 12.5, 0.05]] },
    { a: 19.8, b: 42.06, pos: stay(DEWI.x, DEWI.z), faces: [[19.8, "sly", "wipe"], [31.0, "calm", "wipe"], [38.0, "calm", "down"]] },
    { a: 42.06, b: 44.4, pos: stay(DEWI.x, DEWI.z), faces: [[42.06, "calm", "wipe"], [43.15, "calm", "point"], [44.0, "sly", "down"]] },
    { a: 44.4, b: 58.06, pos: stay(DEWI.x, DEWI.z), faces: [[44.4, "calm", "wipe"], [47.4, "puzzled", "down"], [57.0, "shocked", "gasp"]] },
    { a: 58.06, b: 74.34, pos: stay(DEWI.x, DEWI.z), faces: [[58.06, "shocked", "gasp"], [59.6, "grin", "hips"]] },
    { a: 74.34, b: FOREVER, pos: stay(DEWI.x, DEWI.z), faces: [[74.34, "grin", "wipe"], [79.9, "grin", "sip"], [81.38, "calm", "wipe"], [82.4, "shocked", "down"]] },
  ] },
  { id: "jaka", o: JAKA_O, tracks: [
    { a: 0, b: 17.45, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[0, "sly", "hold"]] },
    { a: 17.45, b: 19.8, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[17.45, "sly", "sitgest"]] },
    { a: 19.8, b: 22.78, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[19.8, "calm", "hold"]] },
    { a: 22.78, b: 25.4, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[22.78, "calm", "settable"], [24.3, "calm", "sitdown"]], beats: [["hop", 22.8, 23.2, 0.03]] },
    { a: 25.4, b: 31.74, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[25.4, "calm", "watch"], [27.7, "puzzled", "watch"], [29.7, "shocked", "watch"]] },
    { a: 31.74, b: 33.94, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[31.74, "puzzled", "scratchsit"]] },
    { a: 33.94, b: 39.76, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[33.94, "puzzled", "settable"], [36.9, "shocked", "watch"]] },
    { a: 39.76, b: 42.06, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[39.76, "sly", "sitgest"]] },
    { a: 42.06, b: 48.04, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[42.06, "sly", "sitdown"], [44.4, "calm", "shrugsit"]] },
    { a: 48.04, b: 58.06, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[48.04, "calm", "watch"], [51.9, "puzzled", "watch"], [57.0, "shocked", "watch"]] },
    { a: 58.06, b: 74.34, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[58.06, "shocked", "shrugsit"], [60.0, "puzzled", "sitdown"]] },
    { a: 74.34, b: 78.38, flip: true, pos: stay(STOOL.x, STOOL.z), faces: [[74.34, "grin", "sitgest"]] },
    withGait({ a: 78.38, b: 80.0, pos: go(78.38, 80.0, STOOL.x, STOOL.z, -0.75, -0.3), faces: [[78.38, "grin", "holdst"]] }, "walk", 0.1),
    { a: 80.0, b: FOREVER, flip: true, pos: stay(-0.75, -0.3), faces: [[80.0, "grin", "holdst"], [81.9, "shocked", "holdst"]] },
  ] },
  { id: "haji", o: HAJI_O, tracks: [
    withGait({ a: 8.9, b: 12.2, pos: go(8.9, 12.2, 3.8, 0.7, 1.15, -1.4), faces: [[8.9, "calm", "down"]] }, "walk", 0.1),
    { a: 12.2, b: 57.0, flip: true, pos: stay(1.15, -1.4), faces: [[12.2, "calm", "shrug"], [18.0, "puzzled", "down"], [30.0, "calm", "hips"], [44.0, "calm", "down"]] },
    { a: 57.0, b: FOREVER, flip: true, pos: stay(1.15, -1.4), faces: [[57.0, "shocked", "cheer"], [59.5, "grin", "down"], [75.0, "calm", "down"]] },
  ] },
  { id: "sari", o: SARI_O, tracks: [
    { a: 0, b: 43.7, pos: stay(-0.55, -1.3), faces: [[0, "calm", "down"], [12.3, "puzzled", "hips"], [30.0, "calm", "down"]]  },
    withGait({ a: 43.7, b: 45.3, pos: go(43.7, 45.3, -0.55, -1.3, -1.75, -1.35), faces: [[43.7, "calm", "down"]]  }, "walk", 0.1),
    { a: 45.3, b: 57.0, flip: true, pos: stay(-1.75, -1.35), faces: [[45.3, "shocked", "bump"], [46.2, "shocked", "gasp"]], h: 1.3, beats: [["hop", 45.3, 45.6, 0.12]] },
    { a: 57.0, b: FOREVER, flip: true, pos: stay(-1.75, -1.35), faces: [[57.0, "shocked", "cheer"], [59.5, "grin", "down"]]  },
  ] },
];
type AState = { rig: Pose; x: number; z: number; flip: boolean; expr: Expr; hop: number; h: number; talk: number; lean: number; tilt: number; nod: number };
const PHASE: Record<string, number> = { dewi: 0.3, jaka: 1.7, haji: 3.1, sari: 4.4 };
/** the body language of a person: a slow weight shift and head tilt all the time, and a reaction that matches the face (puzzled tilts the head, shocked leans back and starts, a grin bounces and nods, talking nods in time) */
const body = (id: string, expr: Expr, t: number, talk: number) => {
  const ph = PHASE[id] ?? 0, a = Math.sin(t * 1.25 + ph), b = Math.sin(t * 0.7 + ph * 2);
  let lean = 0.022 * a, tilt = 0.05 * b, nod = 2 * Math.sin(t * 1.8 + ph), hop = 0;
  if (expr === "puzzled") { tilt += 0.2; lean += 0.02; }
  else if (expr === "sly") tilt -= 0.12;
  else if (expr === "shocked") { lean -= 0.06; nod = -8; hop += 0.012 * Math.abs(Math.sin(t * 14)); }
  else if (expr === "grin") { nod = 5 * Math.sin(t * 6 + ph); hop += 0.014 * Math.abs(Math.sin(t * 6 + ph)); lean += 0.03 * Math.sin(t * 3 + ph); }
  if (talk > 0) { nod += 7 * Math.sin(t * 9); tilt += 0.06 * Math.sin(t * 3.1); lean += 0.03 * Math.sin(t * 5); }
  return { lean, tilt, nod, hop };
};
const stateOf = (a: { id: string; o: { h: number }; tracks: Track[] }, t: number): AState | null => {
  const tr = a.tracks.find((k) => t >= k.a && t < k.b);
  if (!tr) return null;
  const [bx, z] = tr.pos(t), ch = tr.ch ? choreoAt(tr.ch, t, a.o.h) : null, x = ch ? (tr.dir ?? 1) * ch.x : bx;
  const [, expr, armName] = stepAt(tr.faces, t);
  const rig = ch ? ch.pose : poseNamed(armName, t) ?? poseAt(tr.faces.map(([ta, , ar]) => [ta, ar] as [number, string]), t, 0.28);
  const talk = talkAt(a.id, t), bd = body(a.id, expr, t, talk);
  return { rig, x, z, flip: tr.flip ?? false, expr, h: a.o.h, talk, lean: bd.lean, tilt: bd.tilt, nod: bd.nod, hop: beatsAt(tr.beats ?? [], t) + (ch ? ch.hop : 0) + bd.hop };
};
const actor = (id: string) => ACTORS.find((q) => q.id === id)!;
const handAt = (id: string, side: "l" | "r", t: number) => {
  const s = stateOf(actor(id), t);
  if (!s) return null;
  const hd = handOffset(s.rig, side, s.h), sg = s.flip ? -1 : 1, w = actor(id).o.w;
  return { x: s.x + sg * hd.x * w, y: hd.y + s.hop * s.h, z: s.z + 0.09 };
};

// ---------- Mochi: a 3D cat in two halves (the front and the back roll about the body axis on their own clocks) -------------------------------------------------------------
type Fall = { t0: number; dur: number; hold: number; slow?: [number, number]; to: [number, number] };
const FALLS: Fall[] = [
  { t0: 2.15, dur: 0.62, hold: 5.3, to: [LAND.x, LAND.z] },
  { t0: 11.65, dur: 0.62, hold: 13.44, to: [LAND.x, LAND.z] },
  { t0: 27.7, dur: 0.55, hold: 28.55, to: [LAND.x, LAND.z] },
  { t0: 28.65, dur: 0.55, hold: 29.5, to: [LAND.x, LAND.z] },
  { t0: 29.6, dur: 0.55, hold: 30.45, to: [LAND.x, LAND.z] },
  { t0: 30.55, dur: 0.55, hold: 31.4, to: [LAND.x, LAND.z] },
  { t0: 31.5, dur: 0.55, hold: 33.94, to: [LAND.x, LAND.z] },
  { t0: 46.75, dur: 0.6, hold: 51.94, to: [LAND.x, LAND.z] },
  { t0: 52.4, dur: 0.5, hold: 74.34, slow: [52.4, 57.0], to: [LAND.x, LAND.z] },
  { t0: 81.9, dur: 0.6, hold: FOREVER, to: [LAND.x, LAND.z] },
];
type CatS = { x: number; y: number; z: number; pitch: number; rf: number; rr: number; ext: number; tail: number; head: number; sleep: number };
const REST_Y = RAK.top + 0.16, STAND_Y = 0.35, LAND_Y = 0.35, RHO0 = (125 * Math.PI) / 180;
/** the cat at picture time t: asleep on the shelf, falling (u 0..0.95 is the air, the front half turns first, the back half 0.18 later), crouching on landing, then standing */
function catAt(t: number): CatS {
  const rest: CatS = { x: RAK.x + 0.05, y: REST_Y, z: RAK.z, pitch: 0, rf: 0, rr: 0, ext: 0, tail: 0.3 * Math.sin(t * 1.3), head: 0.4, sleep: 1 };
  let ev: Fall | null = null;
  for (const f of FALLS) if (t >= f.t0) ev = f;
  if (!ev || t >= ev.hold) return rest;
  const u = ev.slow ? (0.95 * (t - ev.slow[0])) / (ev.slow[1] - ev.slow[0]) : (t - ev.t0) / ev.dur;
  const tip = sm(u / 0.14), air = Math.min(1, u / 0.95);
  const x = lerp(RAK.x + 0.12, ev.to[0], air), z = lerp(RAK.z, ev.to[1], air);
  const yAir = LAND_Y + (REST_Y - LAND_Y) * (1 - air * air);
  const settle = prog(u, 0.95, 1.3);
  const crouch = u > 0.95 ? Math.sin(Math.min(1, (u - 0.95) / 0.12) * Math.PI) * 0.012 : 0;
  const y = u < 0.95 ? yAir : lerp(LAND_Y - crouch, STAND_Y, sm(settle));
  const rf = RHO0 * tip * (1 - sm((u - 0.14) / 0.36)), rr = RHO0 * tip * (1 - sm((u - 0.28) / 0.4));
  const ext = sm((u - 0.5) / 0.3);
  return { x, y, z, pitch: u < 0.95 ? -0.3 * sm(u / 0.5) * (1 - sm((u - 0.6) / 0.35)) : 0, rf, rr, ext: Math.max(ext, u > 0.95 ? 1 : 0), tail: 0.5 * Math.sin(u * 12) * (1 - settle), head: u > 0.95 ? 0 : -0.2, sleep: 0 };
}
const FUR = "#e58a2e", FUR_D = "#7a3f12", CREAM = "#f6ecd9";
const Cat: React.FC<{ s: CatS; ghost?: boolean; t: number }> = ({ s, ghost, t }) => {
  const op = ghost ? 0.7 : 1;
  const mat = (c: string, r = 0.9) => <meshStandardMaterial color={ghost ? "#5aa6e8" : c} roughness={r} transparent={!!ghost} opacity={op} emissive={ghost ? "#1f6fc0" : "#000"} emissiveIntensity={ghost ? 0.35 : 0} depthWrite={!ghost} />;
  const breath = 1 + 0.03 * Math.sin(t * 2.2) * s.sleep;
  const leg = (x: number, zz: number, tuck: number, front: boolean) => (
    <group key={`${x}${zz}`} position={[x, -0.06, zz]} rotation={[0, 0, (1 - s.ext) * tuck]}>
      <mesh position={[0, -0.075, 0]}><cylinderGeometry args={[0.026, 0.022, 0.15, 10]} />{mat(front ? CREAM : FUR)}</mesh>
      <mesh position={[0.012, -0.16, 0]} scale={[1.4, 0.7, 1]}><sphereGeometry args={[0.03, 10, 8]} />{mat(CREAM)}</mesh>
    </group>
  );
  return (
    <group position={[s.x, s.y, s.z]} rotation={[0, 0, s.pitch]} scale={ghost ? 1.4 : 1} renderOrder={ghost ? 5 : 0}>
      <mesh rotation={[0, 0, Math.PI / 2]}><cylinderGeometry args={[0.085, 0.08, 0.22, 14]} />{mat(FUR)}</mesh>
      {/* the front half: chest, head, ears, front legs; it rolls first */}
      <group rotation={[s.rf, 0, 0]} scale={[1, breath, 1]}>
        <mesh position={[0.12, 0, 0]} scale={[1.25, 1, 1]}><sphereGeometry args={[0.1, 16, 12]} />{mat(CREAM)}</mesh>
        <group position={[0.28, 0.065 - 0.04 * s.sleep, 0]} rotation={[0, 0, s.head * 0.5]}>
          <mesh><sphereGeometry args={[0.085, 16, 12]} />{mat(FUR)}</mesh>
          <mesh position={[0.06, -0.02, 0]} scale={[1, 0.8, 1.1]}><sphereGeometry args={[0.052, 12, 10]} />{mat(CREAM)}</mesh>
          {[-1, 1].map((d) => <mesh key={d} position={[-0.01, 0.085, d * 0.05]} rotation={[d * 0.3, 0, -0.1]}><coneGeometry args={[0.03, 0.065, 4]} />{mat(FUR)}</mesh>)}
          {[-1, 1].map((d) => <mesh key={`e${d}`} position={[0.067, 0.025, d * 0.04]}><sphereGeometry args={[0.012, 8, 6]} /><meshBasicMaterial color={ghost ? "#cfeaff" : s.sleep ? FUR_D : "#17141c"} transparent={!!ghost} opacity={op} /></mesh>)}
          <mesh position={[0.108, -0.005, 0]}><sphereGeometry args={[0.011, 8, 6]} /><meshBasicMaterial color={ghost ? "#cfeaff" : "#e8798c"} transparent={!!ghost} opacity={op} /></mesh>
          {[-0.02, 0.03].map((x) => <mesh key={x} position={[x, 0.083, 0]}><boxGeometry args={[0.008, 0.012, 0.07]} />{mat(FUR_D)}</mesh>)}
        </group>
        {leg(0.15, 0.055, 1.2, true)}{leg(0.15, -0.055, 1.2, true)}
      </group>
      {/* the back half: haunch, hind legs, the tail; it rolls 0.18 later */}
      <group rotation={[s.rr, 0, 0]} scale={[1, breath, 1]}>
        <mesh position={[-0.12, 0, 0]} scale={[1.2, 1, 1]}><sphereGeometry args={[0.105, 16, 12]} />{mat(FUR)}</mesh>
        {[-0.16, -0.11, -0.06].map((x, i) => <mesh key={i} position={[x, 0.09, 0]}><boxGeometry args={[0.014, 0.02, 0.1]} />{mat(FUR_D)}</mesh>)}
        {leg(-0.15, 0.07, 1.0, false)}{leg(-0.15, -0.07, 1.0, false)}
        {Array.from({ length: 7 }, (_, i) => <mesh key={i} position={[-0.22 - i * 0.04, i * 0.022 + 0.01, 0.06 * Math.sin(s.tail * 2 + i * 0.5) * (i / 6)]}><sphereGeometry args={[0.024 - i * 0.0014, 8, 6]} />{mat(i % 2 ? FUR_D : FUR)}</mesh>)}
      </group>
      {ghost && Array.from({ length: 20 }, (_, i) => {
        const front = i < 13, x = front ? 0.2 - i * 0.032 : -0.04 - (i - 13) * 0.034, grp = front ? s.rf : s.rr;
        return <group key={i} rotation={[grp, 0, 0]}><mesh position={[x, 0.02, 0]}><sphereGeometry args={[0.017, 8, 6]} /><meshBasicMaterial color={front ? "#ffb347" : "#7ab0ff"} transparent toneMapped={false} /></mesh></group>;
      })}
    </group>
  );
};

// ---------- the moments of the story --------------------------------------------------------------------------------------------------------
const PILLS: Pill[] = [
  { at: 1.5, until: 3.3, text: "1 meter", key: "1", color: "#e63b2e", y: 1180 },
  { at: 29.5, until: 31.6, text: "5 kali, tetap mendarat", key: "5", color: "#e63b2e", y: 1180 },
  { at: 65.0, until: 67.4, text: "3x lebih lentur", key: "3x", color: "#2f6fff", y: 1180 },
  { at: 70.2, until: 72.2, text: "< 0,1 detik", key: "0,1", color: "#e63b2e", y: 1180 },
];
const BURSTS: Burst[] = [{ at: 46.75, colors: ["#ffd447", "#ff8a3a", "#fffaf0", "#e63b2e"] }, { at: 61.14, colors: ["#9fd0ff", "#ffffff", "#5a9bff", "#e8f4ff"] }];
const WHIPS: Whip[] = [[46.75, 1], [51.94, -1]];
const HOOK_LINES: { text: string; key?: string }[] = [{ text: "Jatuh ", key: "1 meter" }, { text: "selalu mendarat" }];
const FIX: Record<string, string> = { "kesenggul": "kesenggol", "terpleset": "terpeleset", "dirak.": "di rak.", "ST": "es teh", "Besoknya,": "Besoknya", "itu": "Itu" };
const READ = [...readWords(WORDS.map((x) => ({ ...x, w: FIX[x.w] ?? x.w }))), { w: "Kucing", a: TOTAL - 0.34, b: TOTAL }];   // the first word comes back on the last 0.34 s so the last frame equals the first
const SLOW: [number, number] = [51.94, 58.0];
const ambOf = (t: number) => (t < SLOW[0] ? t : t < SLOW[1] ? SLOW[0] + (t - SLOW[0]) * 0.12 : t - (SLOW[1] - SLOW[0]) * 0.88);

// ---------- textures -----------------------------------------------------------------------------------------------------------------------------
type TexSet = Record<"tile" | "teal" | "cream" | "wood" | "board" | "seng" | "renceng" | "asphalt" | "grass" | "sky" | "soft" | "leaf" | "banner" | "note" | "calendar" | "sack", THREE.Texture>;
const useTex = (): TexSet => useMemo(() => ({
  tile: painted(256, 256, (c) => { c.fillStyle = "#c9663f"; c.fillRect(0, 0, 256, 256); speck(c, 256, 256, 700, ["rgba(255,255,255,.10)", "rgba(60,20,10,.14)"], 3, 4); c.strokeStyle = "rgba(60,25,15,.55)"; c.lineWidth = 4; c.strokeRect(0, 0, 256, 256); c.beginPath(); c.moveTo(128, 0); c.lineTo(128, 256); c.moveTo(0, 128); c.lineTo(256, 128); c.stroke(); }, 14, 10),
  teal: painted(256, 256, (c) => { c.fillStyle = "#2aa39a"; c.fillRect(0, 0, 256, 256); speck(c, 256, 256, 800, ["rgba(255,255,255,.10)", "rgba(0,40,40,.12)"], 4, 8); const g = c.createLinearGradient(0, 180, 0, 256); g.addColorStop(0, "rgba(0,0,0,0)"); g.addColorStop(1, "rgba(0,50,45,.28)"); c.fillStyle = g; c.fillRect(0, 180, 256, 76); }),
  cream: painted(256, 256, (c) => { c.fillStyle = "#f2e6c8"; c.fillRect(0, 0, 256, 256); speck(c, 256, 256, 900, ["rgba(255,255,255,.12)", "rgba(110,80,40,.10)"], 5, 5); }),
  wood: painted(256, 256, (c) => { c.fillStyle = "#9b6a3e"; c.fillRect(0, 0, 256, 256); c.strokeStyle = "rgba(60,35,15,.4)"; c.lineWidth = 2; for (let y = 8; y < 256; y += 16 + rnd(y) * 8) { c.beginPath(); c.moveTo(0, y); c.bezierCurveTo(80, y + 6 * rnd(y + 1), 170, y - 6, 256, y + 3); c.stroke(); } speck(c, 256, 256, 400, ["rgba(255,230,190,.10)", "rgba(40,20,5,.14)"], 3, 6); }),
  board: painted(128, 128, (c) => { c.fillStyle = "#c28d4e"; c.fillRect(0, 0, 128, 128); c.strokeStyle = "rgba(60,35,15,.5)"; c.lineWidth = 3; c.strokeRect(2, 2, 124, 124); c.fillStyle = "#17141c"; c.font = "bold 22px Arial"; c.fillText("MIE", 12, 52); c.font = "bold 14px Arial"; c.fillText("INSTAN", 12, 78); c.fillStyle = "#d9352a"; c.fillRect(12, 92, 60, 10); }),
  seng: painted(256, 256, (c) => { c.fillStyle = "#b8bfc4"; c.fillRect(0, 0, 256, 256); for (let x = 0; x < 256; x += 32) { const g = c.createLinearGradient(x, 0, x + 32, 0); g.addColorStop(0, "rgba(255,255,255,.4)"); g.addColorStop(0.5, "rgba(0,0,0,.18)"); g.addColorStop(1, "rgba(255,255,255,.35)"); c.fillStyle = g; c.fillRect(x, 0, 32, 256); } speck(c, 256, 256, 300, ["rgba(140,70,30,.25)"], 3, 2); }),
  renceng: painted(64, 256, (c) => { c.clearRect(0, 0, 64, 256); const cols = ["#e63b2e", "#2f6fff", "#f2c230", "#2fb36b", "#c13ab5", "#ff8a3a"]; for (let i = 0; i < 6; i++) { c.fillStyle = cols[i]; c.fillRect(6, 4 + i * 42, 52, 38); c.fillStyle = "rgba(255,255,255,.7)"; c.fillRect(12, 12 + i * 42, 40, 8); c.strokeStyle = "#17141c"; c.lineWidth = 2; c.strokeRect(6, 4 + i * 42, 52, 38); } }),
  asphalt: painted(256, 256, (c) => { c.fillStyle = "#5a5e66"; c.fillRect(0, 0, 256, 256); speck(c, 256, 256, 1500, ["rgba(255,255,255,.10)", "rgba(0,0,0,.14)", "rgba(210,190,150,.08)"], 3, 2); }, 30, 30),
  grass: painted(128, 128, (c) => { c.fillStyle = "#6aa84f"; c.fillRect(0, 0, 128, 128); speck(c, 128, 128, 500, ["rgba(255,255,200,.15)", "rgba(20,70,20,.2)"], 3, 4); }, 20, 20),
  sky: painted(16, 256, (c) => { const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, "#3b5392"); g.addColorStop(0.45, "#c9738a"); g.addColorStop(0.7, "#f0925f"); g.addColorStop(1, "#f7c98a"); c.fillStyle = g; c.fillRect(0, 0, 16, 256); }),
  soft: painted(64, 64, (c) => { const g = c.createRadialGradient(32, 32, 0, 32, 32, 32); g.addColorStop(0, "rgba(255,255,255,.95)"); g.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = g; c.fillRect(0, 0, 64, 64); }),
  leaf: painted(64, 256, (c) => { const g = c.createLinearGradient(0, 0, 64, 0); g.addColorStop(0, "#2f7d2b"); g.addColorStop(0.5, "#5cb83a"); g.addColorStop(1, "#2a6e27"); c.fillStyle = g; c.beginPath(); c.moveTo(32, 0); c.quadraticCurveTo(70, 120, 32, 256); c.quadraticCurveTo(-6, 120, 32, 0); c.fill(); c.strokeStyle = "rgba(20,70,20,.6)"; c.lineWidth = 3; c.beginPath(); c.moveTo(32, 4); c.lineTo(32, 250); c.stroke(); }),
  banner: painted(512, 128, (c) => { c.fillStyle = "#f0508c"; c.fillRect(0, 0, 512, 128); c.fillStyle = "#fff6d8"; c.font = "bold 78px Arial"; c.fillText("WARUNG DEWI", 20, 90); c.fillStyle = "#ffe14a"; c.fillRect(0, 108, 512, 20); }),
  note: painted(512, 256, (c) => { c.scale(2, 2); c.fillStyle = "#fff6c6"; c.fillRect(0, 0, 256, 128); c.strokeStyle = "rgba(0,0,0,.25)"; c.lineWidth = 3; c.strokeRect(2, 2, 252, 124); c.fillStyle = "#17141c"; c.font = "bold 44px Arial"; c.fillText("ILMU,", 22, 56); c.fillStyle = "#d9352a"; c.font = "bold 33px Arial"; c.fillText("BUKAN HOKI", 22, 108); }),
  calendar: painted(128, 160, (c) => { c.fillStyle = "#fffaf0"; c.fillRect(0, 0, 128, 160); c.fillStyle = "#d9352a"; c.fillRect(0, 0, 128, 30); c.fillStyle = "#fff"; c.font = "bold 20px Arial"; c.fillText("NOVEMBER", 14, 22); c.strokeStyle = "#999"; c.lineWidth = 1; for (let i = 0; i < 5; i++) for (let j = 0; j < 3; j++) c.strokeRect(8 + i * 22, 44 + j * 34, 22, 34); }),
  sack: painted(128, 128, (c) => { c.fillStyle = "#e8dcc0"; c.fillRect(0, 0, 128, 128); c.fillStyle = "rgba(0,0,0,.08)"; for (let y = 0; y < 128; y += 4) c.fillRect(0, y, 128, 1); c.fillStyle = "#2fb36b"; c.fillRect(20, 30, 88, 40); c.fillStyle = "#fff"; c.font = "bold 28px Arial"; c.fillText("BERAS", 26, 60); }),
}), []);

// ---------- the world: Warung Dewi ----------------------------------------------------------------------------------------------------------
const xrayK = (t: number) => (t >= 61.14 && t < 74.34 ? sm(prog(t, 61.14, 61.5)) * (1 - sm(prog(t, 74.0, 74.34))) : 0);
/** what the phone's camera sees (the warung's shelf and floor, Mochi on it), painted per frame so the screen shows the real fall */
const drawFeed = (t: number) => (c: CanvasRenderingContext2D) => {
  const cat = catAt(t), X = (x: number) => (x + 3.1) * 150, Y = (y: number) => 400 - y * 150;
  c.fillStyle = "#f2e6c8"; c.fillRect(0, 0, 256, 512);
  c.fillStyle = "#2aa39a"; c.fillRect(0, Y(1.3), 256, 512);
  c.fillStyle = "#c9663f"; c.fillRect(0, Y(0.1), 256, 512);
  c.fillStyle = "#8a5a30"; for (const y of [0.33, 0.66, 1.0]) c.fillRect(X(-3.02), Y(y), X(-2.18) - X(-3.02), 6);
  c.fillRect(X(-3.0), Y(1.0), 6, Y(0.1) - Y(1.0)); c.fillRect(X(-2.2), Y(1.0), 6, Y(0.1) - Y(1.0));
  c.fillStyle = "#f06fa0"; c.fillRect(X(-2.8), Y(1.07), 55, 10);
  c.save(); c.translate(X(cat.x - 0.02), Y(cat.y - 0.03)); c.rotate(-cat.pitch - (cat.rf - cat.rr) * 0.25);
  c.fillStyle = "#e58a2e"; c.beginPath(); c.ellipse(0, 0, 25, 13, 0, 0, 7); c.fill();
  c.fillStyle = "#f6ecd9"; c.beginPath(); c.ellipse(14, 2, 10, 9, 0, 0, 7); c.fill();
  c.fillStyle = "#e58a2e"; c.beginPath(); c.arc(34, -6 + 4 * Math.cos(cat.rf), 11, 0, 7); c.fill();
  c.beginPath(); c.moveTo(30, -15); c.lineTo(35, -24); c.lineTo(39, -15); c.fill();
  c.strokeStyle = "#7a3f12"; c.lineWidth = 5; c.beginPath(); c.moveTo(-24, 0); c.quadraticCurveTo(-42, -10 + 8 * Math.sin(t * 9), -50, -22); c.stroke();
  c.strokeStyle = "#f6ecd9"; c.lineWidth = 5; const lg = cat.ext > 0.5 ? 20 : 8; for (const x of [-16, -8, 12, 20]) { c.beginPath(); c.moveTo(x, 8); c.lineTo(x, 8 + lg); c.stroke(); }
  c.restore();
  c.fillStyle = "#ff3030"; c.beginPath(); c.arc(26, 30, 7, 0, 7); c.fill(); c.fillStyle = "#fff"; c.font = "bold 22px Arial"; c.fillText("REC", 40, 38);
  c.strokeStyle = "rgba(255,255,255,.6)"; c.lineWidth = 3; c.strokeRect(10, 10, 236, 492);
};
const Phone: React.FC<{ t: number; hand: { x: number; y: number; z: number } | null }> = ({ t, hand }) => {
  const held = t < 23.6 || t >= 78.38;
  const k = prog(t, 23.0, 23.6), h = hand ? V(hand.x, hand.y, hand.z) : PHONE;
  const pos = !held ? PHONE : t >= 78.38 ? h : t < 23.0 ? h : h.clone().lerp(PHONE, k);
  const rec = t >= 25.5 && t < 74;
  const feed = useMemo(() => painted(256, 512, drawFeed(t)), [Math.round(t * 30)]);   // eslint-disable-line react-hooks/exhaustive-deps
  return (
    <group position={pos.toArray()} rotation={[0, held ? 0.4 : 0.9, held ? 0.2 : 0]}>
      <RBox size={[0.075, 0.15, 0.012]} pos={[0, 0.075, 0]} color="#1a1c22" r={0.01} />
      <mesh position={[0, 0.078, 0.0085]}><planeGeometry args={[0.066, 0.135]} /><meshBasicMaterial map={feed} toneMapped={false} /></mesh>
      {rec && <mesh position={[0, 0.136, 0.0105]}><circleGeometry args={[0.006, 10]} /><meshBasicMaterial color="#ff3030" toneMapped={false} /></mesh>}
      <RBox size={[0.01, 0.09, 0.01]} pos={[0, 0.0, -0.01]} color="#2c2f36" r={0.003} />
    </group>
  );
};
/** the lively extras of the warung and the street (ian 2026-11-29: objects felt dead; study of the ricks channel): a turning fan, a steaming kettle, a swinging bulb with a glow, a glass snack case, clutter on the shelf, a motorbike, a power pole with wires, palms, a skyline and mountains at dusk */
const Dressing: React.FC<{ tex: TexSet; amb: number; f: number }> = ({ tex, amb, f }) => {
  const sway = Math.sin(amb * 1.1) * 0.05;
  return (
    <group>
      {/* the table fan on the counter: base, cage ring, three turning blades */}
      <group position={[0.1, 1.1, -2.25]}>
        <Cyl r={0.09} h={0.03} pos={[0, 0.015, 0]} color="#3a8fd9" seg={16} /><Cyl r={0.012} h={0.26} pos={[0, 0.15, 0]} color="#9aa4ad" metal={0.6} seg={8} />
        <group position={[0, 0.3, 0.02]} rotation={[0, 0.5 * Math.sin(amb * 0.5), 0]}>
          <mesh><torusGeometry args={[0.13, 0.008, 6, 24]} /><meshStandardMaterial color="#9aa4ad" metalness={0.6} roughness={0.4} /></mesh>
          <group rotation={[0, 0, amb * 14]}>{[0, 1, 2].map((i) => <RBox key={i} size={[0.05, 0.12, 0.006]} pos={[0, 0.06, 0]} rot={[0, 0, (i * Math.PI * 2) / 3]} color="#f2c230" r={0.004} />)}</group>
          <Ball r={0.02} pos={[0, 0, 0.01]} color="#d9352a" />
        </group>
      </group>
      {/* a kettle with steam (five puffs rise, grow and fade) */}
      <group position={[-0.5, 1.1, -2.2]}>
        <Cyl r={0.1} r2={0.08} h={0.18} pos={[0, 0.09, 0]} color="#c9ced3" metal={0.7} rough={0.35} seg={18} /><Cyl r={0.04} h={0.04} pos={[0, 0.2, 0]} color="#222" seg={10} />
        <RBox size={[0.14, 0.02, 0.02]} pos={[0.13, 0.15, 0]} rot={[0, 0, 0.5]} color="#c9ced3" r={0.005} />
        {[0, 1, 2, 3, 4].map((i) => { const u = (amb * 0.5 + i / 5) % 1; return <sprite key={i} position={[0.17 + 0.05 * Math.sin(u * 6 + i), 0.2 + u * 0.55, 0]} scale={[0.07 + u * 0.2, 0.07 + u * 0.2, 1]}><spriteMaterial map={tex.soft} color="#ffffff" transparent opacity={0.5 * (1 - u)} depthWrite={false} /></sprite>; })}
      </group>
      {/* a glass snack case on the counter */}
      <group position={[2.05, 1.1, -2.1]}>
        <RBox size={[0.7, 0.4, 0.36]} pos={[0, 0.2, 0]} color="#bfe8f0" opacity={0.3} r={0.01} />
        {[0, 1, 2, 3, 4, 5].map((i) => <RBox key={i} size={[0.1, 0.12, 0.08]} pos={[-0.27 + (i % 3) * 0.27, 0.07 + Math.floor(i / 3) * 0.19, 0]} color={["#d9352a", "#f2c230", "#2fb36b", "#2f6fff", "#f0508c", "#ff8a3a"][i]} r={0.015} />)}
      </group>
      {/* the bulb sways on its cord and glows */}
      <group position={[-1.3, 3.0, -0.2]} rotation={[0, 0, sway]}>
        <sprite position={[0, -0.45, 0]} scale={[0.9, 0.9, 1]}><spriteMaterial map={tex.soft} color="#ffc96a" transparent opacity={0.3} depthWrite={false} toneMapped={false} /></sprite>
      </group>
      {/* clutter on the shelf: jars, a potted plant */}
      {[0, 1, 2].map((i) => <Cyl key={i} r={0.045} h={0.14} pos={[RAK.x - 0.25 + i * 0.12, 0.69 + 0.07, RAK.z - 0.2]} color={["#d9352a", "#f2c230", "#2fb36b"][i]} seg={12} rough={0.3} />)}
      <Cyl r={0.07} r2={0.055} h={0.12} pos={[RAK.x + 0.3, 0.4, RAK.z + 0.3]} color="#b5603a" seg={12} />
      {[0, 1, 2, 3, 4].map((i) => <mesh key={i} position={[RAK.x + 0.3, 0.52, RAK.z + 0.3]} rotation={[0.5 + 0.1 * i, i * 1.26, 0]}><planeGeometry args={[0.05, 0.2]} /><meshStandardMaterial color="#3f9a3a" side={THREE.DoubleSide} /></mesh>)}
      {/* the street at dusk: a motorbike, a power pole with wires, palms, the skyline, mountains, birds */}
      <group position={[4.4, 0, 4.4]} rotation={[0, -0.5, 0]}>
        <Cyl r={0.3} h={0.07} pos={[-0.55, 0.3, 0]} rot={[Math.PI / 2, 0, 0]} color="#1d1d21" /><Cyl r={0.3} h={0.07} pos={[0.55, 0.3, 0]} rot={[Math.PI / 2, 0, 0]} color="#1d1d21" />
        <RBox size={[0.9, 0.3, 0.22]} pos={[0, 0.55, 0]} color="#c8342a" r={0.08} /><RBox size={[0.45, 0.1, 0.24]} pos={[-0.1, 0.76, 0]} color="#1d1d21" r={0.04} />
        <RBox size={[0.06, 0.5, 0.06]} pos={[0.5, 0.65, 0]} rot={[0, 0, -0.3]} color="#9aa4ad" r={0.01} /><RBox size={[0.04, 0.04, 0.5]} pos={[0.56, 0.9, 0]} color="#222" r={0.01} />
        <Ball r={0.07} pos={[0.66, 0.78, 0]} color="#fff4c4" emissive="#ffd877" />
      </group>
      <group position={[-4.2, 0, 3.4]}>
        <Cyl r={0.1} r2={0.07} h={5.2} pos={[0, 2.6, 0]} color="#7d6e63" seg={10} /><RBox size={[1.7, 0.08, 0.08]} pos={[0, 4.9, 0]} color="#5f5249" r={0.01} /><RBox size={[1.2, 0.08, 0.08]} pos={[0, 4.4, 0]} color="#5f5249" r={0.01} />
        {[-0.8, 0, 0.8].map((dx) => <mesh key={dx} position={[dx * 5, 4.8, 0]} rotation={[0, 0, Math.PI / 2 + 0.06]}><cylinderGeometry args={[0.006, 0.006, 10, 4]} /><meshBasicMaterial color="#2a2530" /></mesh>)}
      </group>
      {[[-6.5, 8.5], [6.8, 9.5], [-8.5, 3]].map(([x, z], i) => (
        <group key={i} position={[x, 0, z]}>
          <mesh position={[0.2, 2.2, 0]} rotation={[0, 0, 0.12]}><cylinderGeometry args={[0.1, 0.17, 4.4, 8]} /><meshStandardMaterial color="#7a5a3a" /></mesh>
          {Array.from({ length: 8 }, (_, k) => <mesh key={k} position={[0.5, 4.4, 0]} rotation={[0, (k / 8) * Math.PI * 2, -0.9 + 0.05 * Math.sin(f * 0.05 + k)]}><planeGeometry args={[0.35, 2.4]} /><meshStandardMaterial map={tex.leaf} transparent alphaTest={0.4} side={THREE.DoubleSide} /></mesh>)}
        </group>
      ))}
      {Array.from({ length: 22 }, (_, i) => { const x = -26 + i * 2.5 + rnd(i) * 1.5, h = 3 + rnd(i + 9) * 7; return <group key={i} position={[x, 0, -30 - rnd(i + 3) * 6]}><RBox size={[2.2, h, 2.2]} pos={[0, h / 2, 0]} color={["#4a4a78", "#5b4f78", "#6a4f6a"][i % 3]} r={0.05} />{Array.from({ length: 5 }, (_, k) => <mesh key={k} position={[0.3 * ((k % 2) * 2 - 1), 0.8 + k * (h / 6), 1.12]}><planeGeometry args={[0.3, 0.22]} /><meshBasicMaterial color={rnd(i * 7 + k) > 0.4 ? "#ffd27a" : "#3c3a58"} /></mesh>)}</group>; })}
      {[[-30, -60, 30], [26, -64, 24]].map(([x, z, s], i) => <mesh key={i} position={[x, s / 2 - 1, z]}><coneGeometry args={[s * 1.2, s, 6]} /><meshBasicMaterial color={i ? "#6a5a86" : "#5b4f78"} fog={false} /></mesh>)}
      {[0, 1, 2, 3].map((i) => <sprite key={i} position={[-6 + i * 3 + ((amb * 1.2 + i * 2) % 14), 12 + Math.sin(amb * 2 + i) * 0.6 + i * 0.8, -22]} scale={[0.9, 0.2 + 0.18 * Math.abs(Math.sin(amb * 9 + i)), 1]}><spriteMaterial color="#2a2530" fog={false} /></sprite>)}
    </group>
  );
};
const World: React.FC<{ t: number; f: number; amb: number }> = ({ t, f, amb }) => {
  const tex = useTex();
  const cat = catAt(t);
  const boxFall = prog(t, 45.28, 45.9), boxOn = t < 45.28;
  const day = t < 27.7 ? 0 : t < 28.65 ? 1 : t < 29.6 ? 2 : t < 30.55 ? 3 : t < 31.5 ? 4 : 5;
  const dayKeep = t >= 27.7 && t < 74 ? day : 0;
  const xrk = xrayK(t);
  const cyc = ((t - 61.2) % 3.6) / 3.6;   // the X-ray cat twists: the front leads, the back follows 0.18 later (the sourced lag)
  const xs: CatS = { x: -0.3, y: 1.25 + 0.03 * Math.sin(t * 1.6), z: 0.3, pitch: 0, rf: RHO0 * (1 - sm((cyc - 0.15) / 0.3)) * (cyc < 0.8 ? 1 : 0), rr: RHO0 * (1 - sm((cyc - 0.33) / 0.32)) * (cyc < 0.8 ? 1 : 0), ext: 0.6, tail: 0.4, head: 0, sleep: 0 };
  const noteIn = prog(t, 75.3, 75.7);
  const phoneHand = handAt("jaka", "r", t);
  const motes = Array.from({ length: 26 }, (_, i) => ({ x: -2.8 + rnd(i) * 5.6, y: 0.3 + rnd(i + 20) * 2.0, z: -1.5 + rnd(i + 40) * 3.6, s: 0.04 + rnd(i + 60) * 0.05 }));
  return (
    <group>
      <hemisphereLight args={["#9fb4e8", "#8a5a3a", 1.05]} />
      <pointLight position={[-1.3, 2.3, -0.2]} color="#ffb454" intensity={9} distance={7.5} />
      {/* ground: asphalt road, a verge, the tiled floor of the warung with a step to the street */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.01, 8]}><planeGeometry args={[160, 120]} /><meshStandardMaterial map={tex.asphalt} roughness={0.95} /></mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0, -26]}><planeGeometry args={[160, 48]} /><meshStandardMaterial map={tex.grass} roughness={1} /></mesh>
      <RBox size={[6.6, 0.1, 5.1]} pos={[0.1, 0.05, -0.2]} map={tex.tile} tile={0.4} r={0.01} />
      <RBox size={[6.9, 0.12, 0.5]} pos={[0.1, 0.06, 2.55]} color="#b9b4a8" r={0.03} />
      {/* walls: teal below, cream above (the back wall and the left wall), a window with shutters */}
      <RBox size={[6.6, 1.3, 0.15]} pos={[0.1, 0.7, -2.7]} map={tex.teal} tile={1.5} r={0.01} />
      <RBox size={[6.6, 1.7, 0.15]} pos={[0.1, 2.2, -2.7]} map={tex.cream} tile={1.5} r={0.01} />
      <RBox size={[0.15, 1.3, 5.1]} pos={[-3.2, 0.7, -0.2]} map={tex.teal} tile={1.5} r={0.01} />
      <RBox size={[0.15, 1.7, 5.1]} pos={[-3.2, 2.2, -0.2]} map={tex.cream} tile={1.5} r={0.01} />
      <RBox size={[0.9, 0.9, 0.05]} pos={[2.2, 1.9, -2.6]} color="#8fd4f2" opacity={0.5} r={0.01} />
      <RBox size={[0.45, 0.9, 0.05]} pos={[1.5, 1.9, -2.58]} map={tex.wood} tile={0.5} r={0.01} rot={[0, 0.5, 0]} />
      <RBox size={[0.45, 0.9, 0.05]} pos={[2.9, 1.9, -2.58]} map={tex.wood} tile={0.5} r={0.01} rot={[0, -0.5, 0]} />
      {/* the tin roof on wooden posts, the pink banner, the posts, the front beam */}
      <RBox size={[7.4, 0.08, 6.6]} pos={[0.1, 3.0, 0.0]} map={tex.seng} tile={1.2} r={0.02} rot={[0.06, 0, 0]} />
      <RBox size={[7.4, 0.16, 0.16]} pos={[0.1, 2.85, 2.6]} map={tex.wood} tile={0.6} r={0.02} />
      <RBox size={[3.6, 0.9, 0.06]} pos={[0.6, 2.4, 2.66]} map={tex.banner} fit r={0.02} />
      {[-3.2, 3.3].map((x) => <RBox key={x} size={[0.18, 2.9, 0.18]} pos={[x, 1.45, 2.55]} map={tex.wood} tile={0.6} r={0.03} />)}
      {/* the counter along the back wall: tiled front, jars of kerupuk, a radio; shelves above with tins */}
      <RBox size={[3.4, 1.0, 0.7]} pos={[1.4, 0.55, -2.2]} map={tex.tile} tile={0.4} r={0.02} />
      <RBox size={[3.5, 0.06, 0.78]} pos={[1.4, 1.07, -2.2]} map={tex.wood} tile={0.8} r={0.01} />
      {[0.5, 1.0, 1.5].map((x, i) => <group key={x} position={[x, 1.1, -2.2]}><Cyl r={0.11} h={0.3} pos={[0, 0.15, 0]} color="#e8f4f8" seg={14} rough={0.2} /><Cyl r={0.115} h={0.05} pos={[0, 0.32, 0]} color={["#d9352a", "#2f6fff", "#f2c230"][i]} seg={14} /></group>)}
      <RBox size={[0.34, 0.2, 0.14]} pos={[2.2, 1.2, -2.3]} color="#2c2f36" r={0.02} /><Cyl r={0.004} h={0.4} pos={[2.32, 1.5, -2.3]} rot={[0, 0, 0.3]} color="#999" metal={0.8} seg={6} />
      {[0, 1, 2].map((i) => <RBox key={i} size={[3.2, 0.04, 0.3]} pos={[1.4, 1.65 + i * 0.4, -2.52]} map={tex.wood} tile={0.8} r={0.01} />)}
      {Array.from({ length: 10 }, (_, i) => <RBox key={i} size={[0.22, 0.2, 0.18]} pos={[0.0 + (i % 5) * 0.62, 1.78 + Math.floor(i / 5) * 0.4, -2.5]} color={["#d9352a", "#2f6fff", "#f2c230", "#2fb36b", "#fff6d8"][i % 5]} r={0.03} />)}
      {/* the shelf (rak) with Mochi's spot: planks, a cushion, boxes at the end */}
      <RBox size={[0.84, 0.05, 1.2]} pos={[RAK.x, RAK.top - 0.025, RAK.z]} map={tex.wood} tile={0.7} r={0.01} />
      {[0.33, 0.66].map((y) => <RBox key={y} size={[0.84, 0.04, 1.2]} pos={[RAK.x, y, RAK.z]} map={tex.wood} tile={0.7} r={0.01} />)}
      {[[-0.4, -0.6], [0.4, -0.6], [-0.4, 0.6], [0.4, 0.6]].map(([dx, dz], i) => <RBox key={i} size={[0.05, 1.0, 0.05]} pos={[RAK.x + dx, 0.5, RAK.z + dz]} map={tex.wood} tile={0.7} r={0.01} />)}
      <RBox size={[0.45, 0.07, 0.4]} pos={[RAK.x + 0.03, RAK.top + 0.035, RAK.z]} color="#f06fa0" r={0.03} />
      {boxOn && <RBox size={[0.3, 0.26, 0.34]} pos={[RAK.x + 0.3, RAK.top + 0.13, RAK.z - 0.3]} map={tex.board} fit r={0.01} />}
      {!boxOn && <RBox size={[0.3, 0.26, 0.34]} pos={[lerp(RAK.x + 0.3, -1.75, boxFall), lerp(RAK.top + 0.13, 0.18, boxFall * boxFall), lerp(RAK.z - 0.3, -1.1, boxFall)]} rot={[0, 0.3 * boxFall, 1.6 * boxFall]} map={tex.board} fit r={0.01} />}
      {[0.17, 0.5, 0.83].map((y, i) => <RBox key={y} size={[0.3, 0.26, 0.34]} pos={[RAK.x - 0.2 + (i % 2) * 0.35, y + 0.11, RAK.z + 0.35 - i * 0.2]} map={tex.board} fit r={0.01} />)}
      {/* the hanging snack strips (renceng), the bulb, the calendar with a red X for each day, a sack of rice, a gas cylinder, a bucket */}
      {Array.from({ length: 9 }, (_, i) => <mesh key={i} position={[-0.7 + i * 0.5 + 0.03 * Math.sin(amb * 1.5 + i), 2.2, 2.3]}><planeGeometry args={[0.2, 0.8]} /><meshStandardMaterial map={tex.renceng} transparent alphaTest={0.4} side={THREE.DoubleSide} /></mesh>)}
      <group position={[-1.3, 2.55, -0.2]}><Cyl r={0.004} h={0.5} pos={[0, 0.25, 0]} color="#222" seg={4} /><Ball r={0.07} pos={[0, 0, 0]} color="#fff4c4" emissive="#ffd877" /></group>
      <RBox size={[0.5, 0.64, 0.03]} pos={[0.5, 1.95, -2.58]} map={tex.calendar} fit r={0.01} />
      {Array.from({ length: dayKeep }, (_, i) => <mesh key={i} position={[0.5 - 0.22 + i * 0.088, 1.95 - 0.1, -2.555]} rotation={[0, 0, 0.8]}><boxGeometry args={[0.09, 0.012, 0.004]} /><meshBasicMaterial color="#e63b2e" /></mesh>)}
      <RBox size={[0.5, 0.72, 0.4]} pos={[-2.35, 0.36, 0.55]} map={tex.sack} fit r={0.08} />
      <Cyl r={0.17} h={0.48} pos={[-2.9, 0.26, 1.7]} color="#3aa14a" seg={16} rough={0.4} /><Cyl r={0.05} h={0.08} pos={[-2.9, 0.54, 1.7]} color="#cfd4d8" metal={0.8} seg={10} />
      
      {/* Jaka's red plastic stool and the plastic crate with the phone */}
      <Cyl r={0.16} r2={0.19} h={0.24} pos={[STOOL.x, 0.17, STOOL.z]} color="#d9352a" seg={16} rough={0.5} />
      <RBox size={[0.55, 0.42, 0.5]} pos={[CRATE.x, 0.31, CRATE.z]} color="#d9a21a" r={0.05} />
      <Phone t={t} hand={phoneHand} />
      {t >= 79.2 && <RBox size={[0.5, 0.3, 0.34]} pos={[-0.95, 0.15, -0.35]} color="#3a8fd9" r={0.04} />}
      {t >= 79.2 && [0, 1].map((i) => <group key={i} position={[-1.05 + i * 0.18, 0.3, -0.35]}><Cyl r={0.04} r2={0.032} h={0.11} pos={[0, 0.055, 0]} color="#d89a3a" seg={12} rough={0.2} /><Cyl r={0.028} h={0.03} pos={[0, 0.115, 0]} color="#fff" seg={10} /></group>)}
      {/* the shelf note (B53: built before its word, held) */}
      {noteIn > 0 && t < 80 && <mesh position={[-3.11, 1.5, RAK.z]} rotation={[0, Math.PI / 2, 0]} scale={[noteIn, noteIn, 1]}><planeGeometry args={[0.56, 0.28]} /><meshBasicMaterial map={tex.note} color="#cfc8a2" /></mesh>}
      {/* the street: a cart with an umbrella, chickens, banana plants, far houses, the sky, a passing cyclist */}
      <group position={[2.8, 0, 5.2]}>
        <RBox size={[1.3, 0.12, 0.7]} pos={[0, 0.82, 0]} map={tex.wood} tile={0.7} /><RBox size={[1.2, 0.5, 0.6]} pos={[0, 0.5, 0]} color="#3a8fd9" r={0.04} />
        <Cyl r={0.29} h={0.06} pos={[-0.5, 0.29, 0.38]} rot={[Math.PI / 2, 0, 0]} color="#1d1d21" /><Cyl r={0.29} h={0.06} pos={[0.5, 0.29, 0.38]} rot={[Math.PI / 2, 0, 0]} color="#1d1d21" />
        <Cyl r={0.02} h={1.5} pos={[0.3, 1.5, 0]} color="#888" seg={6} /><mesh position={[0.3, 2.2, 0]}><coneGeometry args={[1.1, 0.35, 16]} /><meshStandardMaterial color="#f0508c" side={THREE.DoubleSide} /></mesh>
      </group>
      {[[-2.5, 4.0, 0], [-1.8, 4.6, 1.7]].map(([x, z, ph], i) => <group key={i} position={[x + 0.5 * Math.sin(amb * 0.6 + ph), 0.14, z]}><Ball r={0.12} pos={[0, 0.08, 0]} color={i ? "#f2f2f2" : "#a5522a"} sc={[1.2, 1, 0.9]} /><Ball r={0.06} pos={[0.13, 0.2 - 0.06 * Math.max(0, Math.sin(amb * 5 + ph)), 0]} color="#f5e6d3" /><RBox size={[0.04, 0.03, 0.02]} pos={[0.2, 0.18, 0]} color="#f2a516" r={0.005} /></group>)}
      {[[5.2, -3], [-5.5, -3.6]].map(([x, z], i) => <group key={i} position={[x, 0, z]}>{Array.from({ length: 7 }, (_, k) => <group key={k} rotation={[0, (k / 7) * Math.PI * 2, 0]}><mesh position={[0.5, 1.2, 0]} rotation={[0, Math.PI / 2, -1.0 + 0.04 * Math.sin(f * 0.07 + k)]}><planeGeometry args={[0.5, 1.9]} /><meshStandardMaterial map={tex.leaf} transparent alphaTest={0.4} side={THREE.DoubleSide} /></mesh></group>)}<Cyl r={0.08} h={1.3} pos={[0, 0.65, 0]} color="#6a9a3a" seg={8} /></group>)}
      {[[-7, -14, "#f1d9a8", "#b5513a"], [3, -16, "#c9e0c0", "#7a3f2a"], [11, -14, "#f5c9c0", "#4a5f7a"]].map(([x, z, wall, roof], i) => <group key={i} position={[x as number, 0, z as number]}><RBox size={[5, 3.2, 4]} pos={[0, 1.6, 0]} color={wall as string} r={0.05} /><mesh position={[0, 3.8, 0]} rotation={[0, Math.PI / 4, 0]}><coneGeometry args={[3.9, 1.6, 4]} /><meshStandardMaterial color={roof as string} /></mesh></group>)}
      <mesh position={[0, 0, 0]}><sphereGeometry args={[110, 24, 14]} /><meshBasicMaterial map={tex.sky} side={THREE.BackSide} fog={false} /></mesh>
      {[[-30, 30, -60], [10, 38, -70], [40, 28, -64]].map(([x, y, z], i) => <sprite key={i} position={[x + (amb * 0.3) % 6, y, z]} scale={[26, 9, 1]}><spriteMaterial map={tex.soft} color="#fff7e6" transparent opacity={0.8} depthWrite={false} fog={false} /></sprite>)}
      <group position={[-9 + ((amb * 1.6) % 24), 0, 6.2]}>
        <Cyl r={0.33} h={0.04} pos={[-0.5, 0.33, 0]} rot={[Math.PI / 2, 0, 0]} color="#222" /><Cyl r={0.33} h={0.04} pos={[0.5, 0.33, 0]} rot={[Math.PI / 2, 0, 0]} color="#222" /><RBox size={[1.0, 0.04, 0.04]} pos={[0, 0.7, 0]} color="#d9352a" r={0.01} />
      </group>
      {/* dust motes in the low sun; they drift slowly, and almost hang in the slow motion */}
      {motes.map((m, i) => <sprite key={i} position={[m.x + 0.2 * Math.sin(amb * m.s * 6 + i), m.y + 0.15 * Math.sin(amb * m.s * 5 + i * 2), m.z]} scale={[0.06, 0.06, 1]}><spriteMaterial map={tex.soft} color="#fff0c4" transparent opacity={0.55} depthWrite={false} toneMapped={false} /></sprite>)}
      <Dressing tex={tex} amb={amb} f={f} />
      <Cat s={cat} t={t} />
      {xrk > 0.01 && (
        <>
          <mesh position={[-0.3, 1.25, 0.3]} renderOrder={-5}><sphereGeometry args={[3.4, 24, 16]} /><meshBasicMaterial color="#0b1830" side={THREE.BackSide} transparent opacity={0.95 * xrk} depthTest={false} depthWrite={false} fog={false} toneMapped={false} /></mesh>
          <group scale={[0.6 + 0.4 * xrk, 0.6 + 0.4 * xrk, 0.6 + 0.4 * xrk]} position={[-0.3 * 0.4 * (1 - xrk), 0, 0]}><Cat s={xs} t={t} ghost /></group>
        </>
      )}
    </group>
  );
};

/** widens a person along the camera's own right axis (not the world x): the billboard keeps facing the camera, so a side angle never squashes or stretches the figure (B62) */
const Sized: React.FC<{ x: number; z: number; w: number; children: React.ReactNode }> = ({ x, z, w, children }) => {
  const camera = useThree((q: { camera: THREE.Camera }) => q.camera), outer = React.useRef<THREE.Group>(null), inner = React.useRef<THREE.Group>(null);
  React.useLayoutEffect(() => {   // the figure lies PARALLEL to the image plane (the camera's heading), so a figure near the frame edge or a camera beside it never stretches it (ian 2026-11-29)
    const d = new THREE.Vector3(); camera.getWorldDirection(d);
    outer.current!.rotation.y = Math.atan2(-d.x, -d.z); inner.current!.rotation.y = -Math.atan2(camera.position.x - x, camera.position.z - z);
  });
  return <group position={[x, 0, z]}><group ref={outer} scale={[w, 1, 1]}><group ref={inner}>{children}</group></group></group>;
};
export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const fr = useCurrentFrame();
  const t0 = fr / FPS;
  const t = t0 >= LOOP_AT ? 0.04 : t0;   // from the cut the picture holds the first moment (the hook, full text), so the last frame equals the first and the loop is exact
  const f = Math.round(t * FPS);
  const cam = camAt(SHOTS, t, TOTAL);
  const amb = ambOf(t);
  const hookA = t0 >= LOOP_AT ? 1 : t0 < 3.1 ? 1 : t0 < 3.5 ? 1 - (t0 - 3.1) / 0.4 : 0;
  const slowK = t0 >= SLOW[0] + 0.1 && t0 < SLOW[1] ? sm(prog(t0, SLOW[0], SLOW[0] + 0.5)) * (1 - sm(prog(t0, SLOW[1] - 0.5, SLOW[1]))) : 0;
  const flash = Math.max(0, 1 - Math.abs(t0 - (SLOW[0] + 0.02)) / 0.16);
  const actors = ACTORS.map((a) => {
    const s = stateOf(a, t);
    if (!s || (t >= 61.3 && t < 74.34)) return null;   // the cat is explained alone: nobody stands in the frame (ian 2026-11-29)
    return <Sized key={a.id} x={s.x} z={s.z} w={a.o.w}><StickHero pos={V(0, 0, 0)} expr={s.expr} arms="down" f={f} outfit={a.o} height={s.h} hop={s.hop} flip={s.flip} rig={s.rig} talk={s.talk} lean={s.lean} tilt={s.tilt} nod={s.nod} breath={1} /></Sized>;
  });
  return (
    <AbsoluteFill style={{ backgroundColor: "#e9a77a" }}>
      <div style={{ position: "absolute", left: 0, top: 0, width: FRAME.width, height: FRAME.height, ...whipStyle(WHIPS, t0), filter: `saturate(${1.1 - 0.28 * slowK}) contrast(${1.07 + 0.06 * slowK})` }}>
        <ThreeCanvas width={FRAME.width} height={FRAME.height} shadows camera={{ fov: 40, near: 0.05, far: 320, position: HOOK.pos.toArray() as [number, number, number] }}>
          <color attach="background" args={["#e9a77a"]} />
          <fog attach="fog" args={["#d99a78", 26, 130]} />
          <Sun cam={cam} />
          <RicksCamera cam={cam} />
          <RicksPost cam={cam} bloom={xrayK(t) > 0.01 ? 0.08 : 0.35} occlude ao={0.7} />
          <World t={t} f={f} amb={amb} />
          {actors}
        </ThreeCanvas>
      </div>
      {slowK > 0.01 && (
        <AbsoluteFill style={{ pointerEvents: "none", opacity: slowK }}>
          <div style={{ position: "absolute", inset: 0, borderRadius: 80, boxShadow: "inset 0 0 0 34px rgba(12,12,16,.92), inset 0 0 160px rgba(0,0,0,.45)" }} />
          <div style={{ position: "absolute", left: 76, top: 74, display: "flex", alignItems: "center", gap: 14, fontFamily: FONT_BOLD + ", Arial Black, sans-serif", fontWeight: 900, fontSize: 46, color: "#fff" }}>
            <span style={{ width: 26, height: 26, borderRadius: 13, background: "#ff3030", opacity: Math.floor(t0 * 2) % 2 ? 0.25 : 1 }} />GERAK LAMBAT
          </div>
        </AbsoluteFill>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 260, display: "flex", flexDirection: "column", alignItems: "center", gap: 14, opacity: hookA }}>
        {HOOK_LINES.map((l) => (
          <div key={l.text} style={{ background: "#000", padding: "10px 34px", fontFamily: FONT_BOLD + ", Arial Black, sans-serif", fontWeight: 900, fontSize: 108, color: "#fff", lineHeight: 1.05, whiteSpace: "nowrap" }}>
            {l.text}<span style={{ color: "#ffd447" }}>{l.key}</span>
          </div>
        ))}
      </div>
      <AbsoluteFill style={{ pointerEvents: "none", background: "radial-gradient(ellipse at 50% 45%, rgba(0,0,0,0) 55%, rgba(20,10,30,.42) 100%)" }} />
      <Pills pills={PILLS} t={t0} />
      <WordCaption words={READ} t={t0} />
      <BurstFx bursts={BURSTS} t={t0} />
      <AbsoluteFill style={{ background: "#fff6e0", opacity: flash * 0.5, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
