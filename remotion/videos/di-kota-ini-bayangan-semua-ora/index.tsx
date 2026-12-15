/* Di kota ini, bayangan semua orang bisa ngomong (look blocky, B146; the channel's calm pace and its world-rule story, profiles/blok-town.md rules 11
   and 16): every shadow in town talks and works for its owner, the hero's is the only shy one. The rule: a shadow must never come off its feet, so the
   lamp mast is never switched off. Bang Ucok's shadow wins the New Year's shouting contest so hard the giant bulb cracks and bursts; in the dark every
   shadow comes off its feet and gets lost. The shy one, safe in his shoe all along, sees in the dark and whispers every shadow home; the town lights its
   petromaks; next morning every shadow hides in its shoe, and only his shouts "Roti anget!". Fiction, no facts (B148).
   A shadow is a flat dark figure drawn for this video (shadowFig): it lies on the ground from its owner's feet, sits up to talk, stands loose in the
   dark with its eyes showing. The people cast no real shadow (their figures are their shadows); the buildings do.
   A shot about every 2 s, cut on the words (cast.ts); the hook and the tags on bricks (BlockTitle, BlockTag), the subtitles plain text (BlockCaptions);
   its own sound in sfx.ts (B147). The outro is the first shot again (the loop). */
import React, { useLayoutEffect, useMemo } from "react";
import { ThreeCanvas } from "@remotion/three";
import { useThree } from "@react-three/fiber";
import * as THREE from "three";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { box, canvasTex, TONE } from "../../src/blocky/lowpoly.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { face, M, person, PS, STAND, walk, type V3 } from "../../src/blocky/kit.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import type { CapWord } from "../../src/ricks3/captionLogic.ts";
import { BlockCaptions, BlockTag, BlockTitle } from "../../src/blocky/BlockText.tsx";
import type { StoryT } from "../../src/schema.ts";
import storyJson from "./story.json";
import WORDS from "./words.json";
import { buildSky, buildTown, scooter, WIN } from "./world.ts";
import {
  BULB, GOAT, LOOP_AT, MAST, PEOPLE, POLES, STAGE, STRAYS, T, TOTAL, bulbOn, camAt, crack, glow, goatLook, lanternIdx, lerp, phase, placeOf,
  shadowOf, strayAt, type Pose, type Shadow, type Who,
  type Cam,
} from "./cast.ts";

export const story = storyJson as unknown as StoryT;
const FPS = 30, W = 1080, H = 1920, P = TONE;
const READ = WORDS as CapWord[];

// ---------- the cast (all drawn for this video; the hero is the channel's mascot, the only one with the "two block" hair, section 14 a; no woman, B124) ----------
const HERO_DEF: Partial<CharacterDef> = { ...BASE, hair: { style: "two block", color: BASE.hair.color } };
const uniform = (hair: string, extra: Partial<CharacterDef> = {}): Partial<CharacterDef> => ({ hair: { style: hair, color: "#1d1a1c" },
  outfit: { torso: { kind: "plain", color: "#fbfbf6" }, sleeves: { color: "#fbfbf6", length: 0.35 }, legs: { color: "#c0392b", length: 0.45, shoes: "#1d1a1c" } }, ...extra });
const DEFS: Record<Exclude<Who, "hero">, [number, string, Partial<CharacterDef>]> = {
  // Bapak: glasses, a green-and-cream checked shirt, brown trousers
  bapak: [61, "smile", { skin: "#c98f68", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#3a2a22" }],
    outfit: { torso: { kind: "plaid", color: "#3f7a52", color2: "#f4ead2" }, sleeves: { color: "#3f7a52" }, legs: { color: "#6b4a2b", shoes: "#2c2c31" } } }],
  // Pak Harjo the baker: a white coat with orange trim and a white cap
  harjo: [62, "sleepy", { skin: "#b97a54", hair: { style: "cepak", color: "#4a4a4a" }, accessories: [{ kind: "kupluk", color: "#fbfbf6" }],
    outfit: { torso: { kind: "coat", color: "#fbfbf6", trim: "#e8822a" }, sleeves: { color: "#fbfbf6" }, legs: { color: "#6b6f78", shoes: "#3a2a22" } } }],
  // Bang Ucok the parking man: an orange vest with a reflective strip, a black cap
  ucok: [63, "laugh", { skin: "#9a6544", hair: { style: "runcing", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#1d1a1c" }],
    outfit: { torso: { kind: "varsity", color: "#ff7a1a", strip: "#f2f2a0", trim: "#1d1a1c" }, sleeves: { color: "#3a3a40", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#1d1a1c" } } }],
  // Pak RT: a black peci, a brown batik-checked shirt
  rt: [64, "smile", { skin: "#c48a62", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "peci", color: "#1d1a1c" }],
    outfit: { torso: { kind: "plaid", color: "#8a4a24", color2: "#e6c07a" }, sleeves: { color: "#8a4a24" }, legs: { color: "#1d1a1c", shoes: "#3a2a22" } } }],
  n1: [65, "smile", { hair: { style: "mangkok", color: "#3a2416" }, outfit: { torso: { kind: "plain", color: "#1d78d8" }, sleeves: { color: "#1d78d8", length: 0.35 }, legs: { color: "#c8b08a", shoes: "#f2f0ee" } } }],
  n2: [66, "smile", { accessories: [{ kind: "kupluk", color: "#7a5cc8" }], outfit: { torso: { kind: "stripes", color: "#26a944", color2: "#fbf6ea", bands: 3 }, sleeves: { color: "#26a944" }, legs: { color: "#3a3a40", shoes: "#2c2c31" } } }],
  // the teacher: glasses, a white long-sleeved shirt, dark trousers
  n3: [67, "smile", { hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }], outfit: { torso: { kind: "plain", color: "#f4f1ea" }, sleeves: { color: "#f4f1ea" }, legs: { color: "#2b2b30", shoes: "#1d1a1c" } } }],
  n4: [68, "smile", { accessories: [{ kind: "topi", color: "#f2c230" }], outfit: { torso: { kind: "plaid", color: "#c0392b", color2: "#1d1a1c" }, sleeves: { color: "#c0392b" }, legs: { color: "#5b5f68", shoes: "#6b4a2b" } } }],
  // four schoolboys in the white-and-red uniform, told apart by their hair
  k1: [69, "happy", uniform("jambul")], k2: [70, "smile", uniform("mangkok")], k3: [71, "happy", uniform("runcing")], k4: [72, "smile", uniform("cepak", { accessories: [{ kind: "kacamata", color: "#1d1a1c" }] })],
  m1: [73, "smile", { accessories: [{ kind: "caping", color: "#d9b46a" }], outfit: { torso: { kind: "stripes", color: "#e8822a", color2: "#1d1a1c", bands: 4 }, sleeves: { color: "#e8822a", length: 0.35 }, legs: { color: "#3a3a40", shoes: "#6b4a2b" } } }],
  m2: [74, "smile", { accessories: [{ kind: "kupluk", color: "#f2c230" }], outfit: { torso: { kind: "plain", color: "#7a3a8a" }, sleeves: { color: "#7a3a8a" }, legs: { color: "#2b3a67", shoes: "#2c2c31" } } }],
  // the two ojek drivers in green jackets
  o1: [75, "smile", { accessories: [{ kind: "topi", color: "#1e6b38" }], outfit: { torso: { kind: "varsity", color: "#26a944", strip: "#1d1a1c", trim: "#1d1a1c" }, sleeves: { color: "#26a944" }, legs: { color: "#2b2b30", shoes: "#1d1a1c" } } }],
  o2: [76, "smile", { hair: { style: "jambul", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#3a2a22" }], outfit: { torso: { kind: "varsity", color: "#26a944", strip: "#f2c230", trim: "#1d1a1c" }, sleeves: { color: "#26a944" }, legs: { color: "#5b5f68", shoes: "#1d1a1c" } } }],
  r1: [77, "smile", { accessories: [{ kind: "topi", color: "#1d78d8" }], outfit: { torso: { kind: "plain", color: "#e85a8a" }, sleeves: { color: "#e85a8a", length: 0.35 }, legs: { color: "#2b3a67", shoes: "#f2f0ee" } } }],
};

// ---------- the shadows: a flat dark figure (legs, body, head, two arms) with eyes and a mouth on both faces, hinged at the feet ----------
const SH = new THREE.MeshBasicMaterial({ color: "#161a2e" });
const RIM = new THREE.MeshBasicMaterial({ color: "#7078e0", transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
const RIM_HERO = new THREE.MeshBasicMaterial({ color: "#ffd23a", transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: 2, polygonOffsetUnits: 2 });
const EYE = new THREE.MeshBasicMaterial({ color: "#ffffff" }), EYE_HERO = new THREE.MeshBasicMaterial({ color: "#fff1a8" }), PUPIL = new THREE.MeshBasicMaterial({ color: "#0a0a14" });
const MOUTH = new THREE.MeshBasicMaterial({ color: "#d8d6ff" });
const HALO = new THREE.SpriteMaterial({ map: canvasTex(128, 128, (c) => { const g = c.createRadialGradient(64, 64, 4, 64, 64, 64); g.addColorStop(0, "rgba(255,230,140,0.9)"); g.addColorStop(1, "rgba(255,200,80,0)"); c.fillStyle = g; c.fillRect(0, 0, 128, 128); }), transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
type Fig = { root: THREE.Group; hinge: THREE.Group; body: THREE.Group; armL: THREE.Group; armR: THREE.Group; mouths: THREE.Mesh[]; eyes: THREE.Group[]; rim: THREE.MeshBasicMaterial; halo?: THREE.Sprite; strips: THREE.Mesh[] };
const shadowFig = (hero = false): Fig => {
  const root = new THREE.Group(), hinge = new THREE.Group(), body = new THREE.Group(); root.add(hinge); hinge.add(body);
  const rim = hero ? RIM_HERO : RIM;
  const part = (g: THREE.Group, w: number, h: number, x: number, y: number) => {
    const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.04), SH); m.position.set(x, y, 0); g.add(m);
    const r = new THREE.Mesh(new THREE.BoxGeometry(w + 0.18, h + 0.18, 0.03), rim); r.position.set(x, y, 0); g.add(r);
  };
  part(body, 0.5, 1.25, -0.3, 0.62); part(body, 0.5, 1.25, 0.3, 0.62); part(body, 1.3, 1.35, 0, 1.9); part(body, 0.98, 0.92, 0, 2.98);
  const arm = (s: number) => { const a = new THREE.Group(); a.position.set(s * 0.86, 2.5, 0); body.add(a); part(a, 0.42, 1.25, 0, -0.58); return a; };
  const armL = arm(-1), armR = arm(1);
  const mouths: THREE.Mesh[] = [], eyes: THREE.Group[] = [];
  for (const side of [1, -1]) {
    const f = new THREE.Group(); f.position.z = side * 0.03; if (side < 0) f.rotation.y = Math.PI; body.add(f);
    for (const x of [-0.22, 0.22]) { const e = new THREE.Group(); e.position.set(x, 3.1, 0); f.add(e); eyes.push(e);
      e.add(new THREE.Mesh(new THREE.CircleGeometry(0.14, 16), hero ? EYE_HERO : EYE)); const pu = new THREE.Mesh(new THREE.CircleGeometry(0.06, 10), PUPIL); pu.position.set(0, -0.02, 0.005); e.add(pu); }
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.16, 14), MOUTH); m.position.set(0, 2.76, 0); f.add(m); mouths.push(m);
  }
  const strips = hero ? [] : [0, 1, 2].map(() => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.55, 0.03, 1), SH); m.visible = false; return m; });
  let halo: THREE.Sprite | undefined; if (hero) { halo = new THREE.Sprite(HALO); halo.scale.setScalar(3.2); halo.position.set(0, 3.0, 0); body.add(halo); }
  return { root, hinge, body, armL, armR, mouths, eyes, rim, halo, strips };
};
const setStrip = (m: THREE.Mesh, a: V3, b: V3) => { const A = new THREE.Vector3(...a), B = new THREE.Vector3(...b), d = B.clone().sub(A); m.visible = true; m.position.copy(A).add(B).multiplyScalar(0.5); m.scale.set(1, 1, Math.max(0.01, d.length())); m.quaternion.setFromUnitVectors(new THREE.Vector3(0, 0, 1), d.normalize()); };
const groundY = (y: number) => (y < 0.15 ? 0.09 : y + 0.03);
/** put a figure where its Shadow says: flat on the ground along dir (lift 0) up to standing (lift ~1.4) */
const drawShadow = (f: Fig, s: Shadow, t: number, seed: number, cam: Cam) => {
  const eye = cam.pos;
  f.root.visible = s.mode !== "off" && s.scale > 0.01; if (!f.root.visible) return;
  // a shadow that sits up from its owner's feet steps out of the body first (up to 0.9 studs along its direction), so it never stands inside him
  const out = s.mode === "on" ? 0.9 * Math.min(1, Math.max(0, (s.lift - 0.6) / 0.7)) : 0;
  f.root.position.set(s.p[0] + s.dir[0] * out, groundY(s.p[1]), s.p[2] + s.dir[1] * out); 
  // a standing shadow near the lens (under 5 studs ahead) and inside the frame between the lens and what it looks at steps sideways out of the frame (B173 4)
  if (s.lift > 0.5) {
    const fx = cam.look[0] - eye[0], fz = cam.look[2] - eye[2], fl = Math.hypot(fx, fz) || 1, ux = fx / fl, uz = fz / fl;
    const rx = f.root.position.x - eye[0], rz = f.root.position.z - eye[2], along = rx * ux + rz * uz, side = rx * uz - rz * ux;
    const half = along * Math.tan(((cam.fov ?? 46) * Math.PI) / 360) * (9 / 16) + 1.3;
    if (along > -0.5 && along < Math.min(5, fl - 0.8) && Math.abs(side) < half) { const k = (Math.sign(side) || 1) * half - side; f.root.position.x += uz * k; f.root.position.z -= ux * k; }
  }
  // lying it points along dir; sitting up it turns its face to the lens (both faces are drawn, so the nearer half turn), standing it faces the lens
  const yd = Math.atan2(s.dir[0], s.dir[1]), yc = Math.atan2(eye[0] - f.root.position.x, eye[2] - f.root.position.z), wv = Math.min(1, Math.max(0, (s.lift - 0.5) / 0.8));
  let dy = Math.atan2(Math.sin(yc - yd), Math.cos(yc - yd)); if (dy > Math.PI / 2) dy -= Math.PI; if (dy < -Math.PI / 2) dy += Math.PI;
  f.root.rotation.y = yd + wv * dy;
  const bob = s.walk !== undefined ? Math.abs(Math.sin(s.walk)) * 0.14 : 0;
  f.hinge.rotation.x = Math.PI / 2 - s.lift + (s.walk !== undefined ? 0.08 * Math.sin(s.walk) : 0);
  f.body.scale.setScalar(s.scale); f.body.position.y = bob;
  f.armR.rotation.z = s.wave ? 2.5 + 0.45 * Math.sin(t * 9 + seed) : 0.12 + (s.walk !== undefined ? 0.3 * Math.sin(s.walk) : 0);
  f.armL.rotation.z = s.talk > 0.5 ? -0.5 - 0.3 * Math.sin(t * 6 + seed) : -0.12 - (s.walk !== undefined ? 0.3 * Math.sin(s.walk) : 0);
  f.mouths.forEach((m) => m.scale.set(1.2, 0.18 + 0.95 * s.talk, 1));
  const blink = ((t + seed * 1.7) % 3.3) < 0.1, big = s.glow && f.halo ? 1.25 : 1;
  f.eyes.forEach((e) => e.scale.set(big, blink ? 0.15 : big, 1));
  f.rim.opacity = Math.max(f.rim.opacity, 0.85 * (s.glow ?? 0));
  if (f.halo) { f.halo.visible = (s.glow ?? 0) > 0.5; f.halo.material.opacity = 0.75; }
};

// ---------- the props: the bulb, its cracks and glass, the sound rings, the lanterns, the goat, the camera, the rider's scooter ----------
const lantern = () => {
  const g = new THREE.Group();
  box(g, [0.34, 0.1, 0.34], [0, -0.2, 0], M("#3a3f48"));
  const gl = new THREE.Mesh(new THREE.SphereGeometry(0.2, 12, 8), new THREE.MeshStandardMaterial({ color: "#fff4d0", emissive: "#ffc860", emissiveIntensity: 2.6 })); gl.scale.y = 1.25; g.add(gl);
  const cap = new THREE.Mesh(new THREE.ConeGeometry(0.24, 0.18, 10), M("#c0392b")); cap.position.y = 0.3; g.add(cap);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.14, 0.025, 5, 12), M("#3a3f48")); ring.position.y = 0.48; g.add(ring);
  return g;
};
const goat = () => {
  const g = new THREE.Group(), fur = "#f2efe6", dark = "#8a7a64";
  box(g, [0.7, 0.62, 1.3], [0, 0.95, 0], M(fur));
  for (const [x, z] of [[-0.24, 0.46], [0.24, 0.46], [-0.24, -0.46], [0.24, -0.46]]) box(g, [0.16, 0.66, 0.16], [x, 0.33, z], M(dark));
  const head = new THREE.Group(); head.position.set(0, 1.35, 0.72); g.add(head);
  box(head, [0.42, 0.46, 0.6], [0, 0, 0.12], M(fur)); box(head, [0.12, 0.26, 0.1], [0, -0.32, 0.36], M(dark));
  for (const s of [-1, 1]) { const h = new THREE.Mesh(new THREE.ConeGeometry(0.06, 0.4, 5), M("#b8a888")); h.position.set(s * 0.13, 0.34, -0.06); h.rotation.x = -0.6; head.add(h);
    box(head, [0.22, 0.08, 0.12], [s * 0.3, 0.1, -0.04], M(fur)); box(head, [0.07, 0.07, 0.02], [s * 0.12, 0.06, 0.43], M("#1d1a1c")); }
  const tail = new THREE.Group(); tail.position.set(0, 1.2, -0.65); g.add(tail); box(tail, [0.12, 0.3, 0.1], [0, 0.12, 0], M(fur)).rotation.x = -0.5;
  g.userData = { head, tail }; return g;
};
const GLASS = ["#dff6ff", "#ffffff", "#bfe8ff", "#fff6d0"];

const castTown = () => {
  const g = new THREE.Group();
  const add = (a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; a.root.traverse((o) => { o.castShadow = false; }); g.add(a.root); return a; };
  const hero = add(person(2, "smile", HERO_DEF));
  const folk = Object.fromEntries(PEOPLE.map((w) => { const d = DEFS[w as Exclude<Who, "hero">]; return [w, add(person(d[0], d[1], d[2]))]; })) as Record<Who, Avatar15>;
  const figs = Object.fromEntries((["hero", ...PEOPLE] as Who[]).map((w) => { const f = shadowFig(w === "hero"); g.add(f.root); f.strips.forEach((s) => g.add(s)); return [w, f]; })) as Record<Who, Fig>;
  const strays = STRAYS.map(() => { const f = shadowFig(); g.add(f.root); return f; });
  // the giant bulb, its glow, the cracks, the glass
  const bulbMat = new THREE.MeshStandardMaterial({ color: "#fff8dc", emissive: "#ffe9a0", emissiveIntensity: 0.5, roughness: 0.15, transparent: true, opacity: 0.96 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(MAST.bulbR, 32, 20), bulbMat); bulb.position.set(...BULB); bulb.scale.y = 1.12; g.add(bulb);
  const filament = new THREE.Mesh(new THREE.TorusGeometry(0.5, 0.06, 6, 20), new THREE.MeshBasicMaterial({ color: "#ffb030" })); filament.position.set(BULB[0], BULB[1] - 0.2, BULB[2]); g.add(filament);
  const bulbGlow = new THREE.Sprite(new THREE.SpriteMaterial({ map: HALO.map, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false })); bulbGlow.position.set(...BULB); g.add(bulbGlow);
  const cracks = Array.from({ length: 7 }, (_, k) => {
    const a0 = k * 0.9, e0 = -0.3 + (k % 3) * 0.35, pts = Array.from({ length: 8 }, (_, i) => { const a = a0 + i * 0.16 + Math.sin(i * 2.3 + k) * 0.07, e = e0 + i * 0.09 * (k % 2 ? 1 : -1), r = MAST.bulbR + 0.03;
      return new THREE.Vector3(BULB[0] + Math.cos(a) * Math.cos(e) * r, BULB[1] + Math.sin(e) * r * 1.12, BULB[2] + Math.sin(a) * Math.cos(e) * r); });
    const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 24, 0.045, 4), M("#4a3a22")); m.visible = false; g.add(m); return m;
  });
  const glass = Array.from({ length: 44 }, (_, k) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.22, 7, 5), new THREE.MeshBasicMaterial({ color: GLASS[k % 4], transparent: true, opacity: 0.85 })); m.scale.set(1, 0.25, 0.7); m.visible = false; g.add(m); return m; });
  const rings = Array.from({ length: 6 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.07, 6, 40), new THREE.MeshBasicMaterial({ color: "#ffffff", transparent: true, opacity: 0, depthWrite: false })); g.add(m); return m; });
  const lanterns = Object.fromEntries((["hero", ...PEOPLE] as Who[]).map((w) => { const l = lantern(); l.visible = false; g.add(l); return [w, l]; })) as Record<Who, THREE.Group>;
  const billy = goat(); billy.position.set(...GOAT); billy.rotation.y = -2.4; g.add(billy);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 4), M("#c8a86a")); g.add(rope);
  const cam = new THREE.Group(); box(cam, [0.5, 0.34, 0.24], [0, 0, 0], M("#26262b")); const lens = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.12, 0.14, 10), M("#5b5f68")); lens.rotation.x = Math.PI / 2; lens.position.z = 0.18; cam.add(lens); g.add(cam);
  const loaf = new THREE.Mesh(new THREE.CapsuleGeometry(0.17, 0.5, 3, 8), M("#c98a3a")); loaf.rotation.z = Math.PI / 2; g.add(loaf);
  const ride = new THREE.Group(); scooter(ride, [0, 0, 0], 0, "#2bb5a8"); g.add(ride);
  return { g, hero, folk, figs, strays, bulb, bulbMat, filament, bulbGlow, cracks, glass, rings, lanterns, billy, rope, cam, loaf, ride };
};
type Cast = ReturnType<typeof castTown>;

// ---------- poses ----------
const SIT = { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 88, "R.knee": 88, rootY: -1.05, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 50, "R.elbow": 50 };
const RIDE = { "L.hipPitch": 75, "R.hipPitch": 75, "L.knee": 75, "R.knee": 75, "L.shoulderPitch": 60, "R.shoulderPitch": 60, "L.elbow": 20, "R.elbow": 20 };
const poseOf = (p: Pose, t: number, i: number, walkPh?: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i);
  switch (p) {
    case "walk": return walk(walkPh ?? t * 7);
    case "sit": return { ...SIT, headYaw: 10 * sw };
    case "sleep": return { ...SIT, torsoPitch: 22 + 2 * Math.sin(t * 2), headPitch: 34, "L.shoulderPitch": 48, "R.shoulderPitch": 48, "L.elbow": 105, "R.elbow": 105, "L.shoulderRoll": -22, "R.shoulderRoll": -22 };
    case "lie": return { ...RIDE, torsoPitch: 38 + 2 * Math.sin(t * 2), headPitch: 30, "L.shoulderPitch": 72, "R.shoulderPitch": 72, "L.elbow": 50, "R.elbow": 50 };
    case "ride": return RIDE;
    case "nod": return { ...STAND, headPitch: 12 + 14 * Math.max(0, Math.sin(t * 5)) };
    case "phone": return { ...STAND, "R.shoulderPitch": 105, "R.elbow": 145, "R.shoulderRoll": -18, headRoll: 10, headYaw: 8 * sw };
    case "talk": return { ...STAND, "R.shoulderPitch": 45 + 20 * Math.sin(t * 5 + i), "R.elbow": 70, "L.shoulderPitch": 15 + 10 * Math.sin(t * 4 + i), "L.elbow": 40, headYaw: 8 * Math.sin(t * 3 + i) };
    case "point": return { ...STAND, "R.shoulderPitch": 88 + 6 * Math.sin(t * 9 + i), "R.elbow": 4, "R.shoulderRoll": -10, headPitch: -4 };
    case "laugh": return { ...STAND, torsoPitch: -10, headPitch: -16, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 95, "R.elbow": 95, "L.shoulderRoll": -26, "R.shoulderRoll": -26, rootY: 0.06 * Math.abs(Math.sin(t * 12)) };
    case "cheer": return { ...STAND, "L.shoulderPitch": 150, "R.shoulderPitch": 150, "L.elbow": 15, "R.elbow": 15, "L.shoulderRoll": 10 + 15 * Math.sin(t * 6 + i), "R.shoulderRoll": 10 - 15 * Math.sin(t * 6 + i), rootY: 0.22 * Math.abs(Math.sin(t * 6 + i)) };
    case "lookup": return { ...STAND, headPitch: -30 + 4 * sw, headYaw: 12 * Math.sin(t * 0.7 + i) };
    case "lookdown": return { ...STAND, headPitch: 32, torsoPitch: 6 };
    case "ears": return { ...STAND, "L.shoulderPitch": 95, "R.shoulderPitch": 95, "L.elbow": 150, "R.elbow": 150, "L.shoulderRoll": 32, "R.shoulderRoll": 32, headPitch: -6, torsoPitch: -6 };
    case "around": return { ...STAND, "L.shoulderRoll": 28, "R.shoulderRoll": 28, "L.elbow": 35, "R.elbow": 35, headYaw: 38 * Math.sin(t * 1.4 + i), headPitch: -6 };
    case "hold": return { ...STAND, "L.shoulderPitch": 62, "L.elbow": 62, "L.shoulderRoll": -8, "R.shoulderPitch": 20 + 60 * Math.max(0, Math.sin(t * 3 + i)), "R.elbow": 30, headYaw: 10 * sw };
    case "sell": return { ...STAND, "R.shoulderPitch": 78, "R.elbow": 18, "L.shoulderPitch": 30, "L.elbow": 60 };
    case "pat": return { ...STAND, "L.shoulderPitch": 62, "L.elbow": 62, "R.shoulderPitch": 82 + 6 * Math.max(0, Math.sin(t * 7)), "R.elbow": 22, "R.shoulderRoll": -28, headPitch: 14 };
    case "photo": return { ...STAND, "L.shoulderPitch": 100, "R.shoulderPitch": 100, "L.elbow": 128, "R.elbow": 128, "L.shoulderRoll": -16, "R.shoulderRoll": -16, headPitch: 6 };
    default: return { ...STAND, headYaw: 10 * sw };
  }
};
const v = new THREE.Vector3();
const handAt = (a: Avatar15, s: "L" | "R"): V3 => { a.handAnchor(s).getWorldPosition(v); return [v.x, v.y, v.z]; };
const lanternOnFor = (w: Who, t: number) => { const i = lanternIdx(w); return phase(t) === "lamps" && t >= T.satuKota + (i < 0 ? 14 : i) * 0.09 && t >= T.satuKota; };

const animate = (c: Cast, t: number) => {
  const cam = camAt(t);
  // the people
  (["hero", ...PEOPLE] as Who[]).forEach((w, i) => {
    const a = w === "hero" ? c.hero : c.folk[w], pl = placeOf(w, t);
    a.root.visible = pl.visible; if (!pl.visible) return;
    const seat = pl.pose === "ride" || pl.pose === "lie" ? 0.09 : 0;
    a.root.position.set(pl.p[0], pl.p[1] + seat + (pl.hover ?? 0) + (pl.hover ? 0.06 * Math.sin(t * 3) : 0), pl.p[2]); a.root.rotation.set(0, pl.ry, 0);
    const lit = lanternOnFor(w, t), pose: Pose = lit && (pl.pose === "cheer" || pl.pose === "around" || pl.pose === "lookup") ? "hold" : pl.pose;
    a.setPose(poseOf(pose, t, i, pl.walk)); face(a, pl.face);
  });
  c.hero.root.updateMatrixWorld(true); PEOPLE.forEach((w) => c.folk[w].root.updateMatrixWorld(true));
  // the lanterns in the left hands
  (["hero", ...PEOPLE] as Who[]).forEach((w) => { const l = c.lanterns[w], a = w === "hero" ? c.hero : c.folk[w], on = a.root.visible && lanternOnFor(w, t); l.visible = on; if (on) { const h = handAt(a, "L"); l.position.set(h[0], h[1] - 0.55, h[2]); } });
  // the photographer's camera, the loaf Pak Harjo holds out in the morning, the rider's scooter
  const n1 = placeOf("n1", t); c.cam.visible = n1.pose === "photo"; if (c.cam.visible) { const l = handAt(c.folk.n1, "L"), r = handAt(c.folk.n1, "R"); c.cam.position.set((l[0] + r[0]) / 2, (l[1] + r[1]) / 2 + 0.05, (l[2] + r[2]) / 2); c.cam.rotation.y = n1.ry; }
  const hj = placeOf("harjo", t); c.loaf.visible = hj.pose === "sell"; if (c.loaf.visible) { const r = handAt(c.folk.harjo, "R"); c.loaf.position.set(r[0], r[1] + 0.1, r[2]); c.loaf.rotation.set(0, hj.ry, Math.PI / 2); }
  const r1 = placeOf("r1", t); c.ride.visible = r1.visible && r1.pose === "ride"; if (c.ride.visible) { c.ride.position.set(r1.p[0], 0.04, r1.p[2]); c.ride.rotation.y = r1.ry; }
  // the shadows (each figure's rim fades back to 0 unless something lights it this frame)
  RIM.opacity = 0; RIM_HERO.opacity = 0;
  (["hero", ...PEOPLE] as Who[]).forEach((w, i) => {
    const f = c.figs[w], s = shadowOf(w, t); drawShadow(f, s, t, i, cam);
    f.strips.forEach((m) => (m.visible = false));
    if (s.tether && f.root.visible) {
      const a = s.tether, b: V3 = [s.p[0], groundY(s.p[1]), s.p[2]], ga: V3 = [a[0], groundY(a[1]), a[2]];
      if (s.p[1] > 0.5) { const front: V3 = [b[0], 0.09, STAGE.z1 + 0.04], top: V3 = [b[0], STAGE.h + 0.06, STAGE.z1 + 0.04]; setStrip(f.strips[0], ga, front); setStrip(f.strips[1], front, top); setStrip(f.strips[2], top, b); }
      else setStrip(f.strips[0], ga, b);
    }
  });
  c.strays.forEach((f, i) => drawShadow(f, strayAt(i, t), t, 20 + i, cam));
  // the bulb: on, cracking (flickers from "dua"), bursting on "Prang"; a new one by morning
  const on = bulbOn(t), ph = phase(t), cr = crack(t);
  c.bulb.visible = c.filament.visible = on;
  const flick = t >= T.dua && t < T.prang ? (Math.sin(t * 47) > -0.2 ? 1 : 0.15) : 1;
  c.bulbMat.emissiveIntensity = (ph === "day" ? 0.5 : 2.4) * flick;
  c.bulbGlow.visible = on && ph !== "day"; c.bulbGlow.scale.setScalar(14 * flick); (c.bulbGlow.material as THREE.SpriteMaterial).opacity = 0.9 * flick;
  c.cracks.forEach((m, k) => (m.visible = on && t >= T.retak && cr >= k / 7));
  const tt = Math.floor(t * 15) / 15, e = tt - T.prang;
  c.glass.forEach((m, k) => { const vis = e > 0 && e < 2.6; m.visible = vis; if (!vis) return; const a = k * 2.399, up = 1.5 + (k % 5) * 1.2, sp = 3 + (k % 7) * 1.1;
    m.position.set(BULB[0] + Math.cos(a) * sp * e, Math.max(0.15, BULB[1] + up * e - 9.8 * 0.5 * e * e), BULB[2] + Math.sin(a) * sp * e); m.rotation.set(e * (2 + (k % 4)), k, e * 3); });
  // the sound rings from Bang Ucok's shadow's mouth up the mast (from "dan teriak" until the crack)
  const us = shadowOf("ucok", t), mouth: V3 = [us.p[0], groundY(us.p[1]) + 2.76 * us.scale, us.p[2]];
  c.rings.forEach((m, k) => { const live = t >= T.dan2 && t < T.retak; m.visible = live; if (!live) return; const u = ((t - T.dan2) * 1.3 + k / 6) % 1, p = lerp(mouth, BULB, u);
    m.position.set(...p); m.lookAt(...BULB); m.scale.setScalar(0.6 + 2.6 * u); (m.material as THREE.MeshBasicMaterial).opacity = 0.85 * (1 - u); });
  // the goat looks round at its new shadow; its rope to the pole
  const gu = c.billy.userData as { head: THREE.Group; tail: THREE.Group }; gu.head.rotation.y = goatLook(t) ? 0.9 : 0.25 * Math.sin(t * 0.8); gu.head.rotation.x = goatLook(t) ? 0.45 : 0; gu.tail.rotation.z = 0.4 * Math.sin(t * 9);
  const neck: V3 = [GOAT[0] + Math.sin(-2.4) * 0.8, 1.2, GOAT[2] + Math.cos(-2.4) * 0.8], post: V3 = [POLES[2][0], 0.9, POLES[2][2]];
  const A = new THREE.Vector3(...neck), B = new THREE.Vector3(...post), d = B.clone().sub(A); c.rope.position.copy(A).add(B).multiplyScalar(0.5); c.rope.scale.set(1, d.length(), 1); c.rope.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize());
};

// ---------- the light per phase (DESIGN.md 14 m, B154: night is a dark sky, not dark people; "bright as day" is a lift) ----------
const DAY_BG = new THREE.Color(P.sky), NIGHT_BG = new THREE.Color("#0e1638"), DARK_BG = new THREE.Color("#04060e");
const Stage: React.FC<{ t: number }> = ({ t }) => {
  const { camera, scene } = useThree();
  const world = useMemo(() => { const g = new THREE.Group(), cast = castTown(), sky = buildSky(); g.add(buildTown(), cast.g, sky); return { g, cast, sky }; }, []);
  animate(world.cast, t);
  world.g.updateMatrixWorld(true);
  const cam = camAt(t);
  camera.position.set(...cam.pos); camera.lookAt(...cam.look);
  (camera as THREE.PerspectiveCamera).fov = cam.fov ?? 46; camera.updateProjectionMatrix();
  const ph = phase(t), gl = glow(t);
  world.sky.visible = ph !== "day";
  WIN.emissiveIntensity = ph === "lit" ? 1.3 : ph === "lamps" ? 1.0 * gl : 0;
  const bg = ph === "day" ? DAY_BG.clone() : ph === "lit" ? NIGHT_BG.clone() : DARK_BG.clone().lerp(DAY_BG, ph === "lamps" ? 0.6 * gl : 0);
  useLayoutEffect(() => { scene.fog = new THREE.Fog(P.fog, 170, 560); }, [scene]);
  const fog = scene.fog as THREE.Fog | null;
  if (fog) { fog.color.copy(ph === "day" ? new THREE.Color(P.fog) : bg); fog.near = ph === "day" ? 170 : 90; fog.far = ph === "day" ? 560 : 340; }
  const hemi = ph === "day" ? P.hemi : ph === "lit" ? 0.9 : ph === "dark" ? 0.5 : 0.5 + 0.8 * gl;   // B154: a burst lifts the hemisphere by at most 0.8
  const hemiSky = ph === "day" ? P.hemiSky : "#5a6fb0", hemiGround = ph === "day" ? P.hemiGround : "#0b1020";
  const sunPos: V3 = ph === "day" ? [-55, 60, -15] : ph === "lit" ? [0, 52, -22] : [-40, 70, -60];
  const sunCol = ph === "day" ? P.sun : ph === "lit" ? "#ffe2a8" : ph === "lamps" && gl > 0.3 ? "#ffd89a" : "#9fb8ff", sunI = ph === "day" ? P.sunI : ph === "lit" ? 1.7 : ph === "lamps" ? 0.3 + 1.4 * gl : 0.3;
  const hs = shadowOf("hero", t), heroLight = ph === "dark" && (hs.glow ?? 0) > 0.5 && hs.mode === "free";
  return (
    <>
      <color attach="background" args={[bg.r, bg.g, bg.b]} />
      <hemisphereLight args={[hemiSky, hemiGround, hemi]} />
      <directionalLight position={sunPos} color={sunCol} intensity={sunI} castShadow shadow-mapSize={[4096, 4096]} shadow-bias={-0.0005}
        shadow-camera-left={-70} shadow-camera-right={70} shadow-camera-top={70} shadow-camera-bottom={-70} shadow-camera-far={300} />
      {ph === "dark" && <>
        <pointLight position={[-3, 1.0, 13.5]} color="#8a8cff" intensity={9} distance={16} decay={1.4} />
        <pointLight position={[4, 1.0, 13.5]} color="#8a8cff" intensity={9} distance={16} decay={1.4} />
        {/* the corners the story visits in the dark: the goat, the pole, the market, the ojek base */}
        {[[23.6, 1.6, 12.4], [22.4, 1.6, -2.6], [-23.0, 1.6, 0.4], [21.0, 1.6, 20.0]].map((p, k) => <pointLight key={k} position={p as V3} color="#8a8cff" intensity={10} distance={14} decay={1.4} />)}
      </>}
      {heroLight && <pointLight position={[hs.p[0], 2.2, hs.p[2]]} color="#ffd88a" intensity={10} distance={9} decay={1.4} />}
      {ph === "lamps" && [[-4, 3.2, 12.5], [4, 3.2, 12.5], [0, 3.2, 9.5], [-25, 3, 0.4], [22.6, 3, 22]].map((p, k) => <pointLight key={k} position={p as V3} color="#ffc870" intensity={60 * gl} distance={26} decay={1.4} />)}
      <primitive object={world.g} />
    </>
  );
};

// ---------- the words (B147): the hook claim on bricks at frame 0 (it leaves when said, back over the last 0.5 s: the loop), a few tags on bricks ----------
const HOOK: [string, boolean?][][] = [[["BAYANGANKU"]], [["PEMALU", true]]];
const hookAlpha = (t: number) => (t < T.hookEnd - 0.3 ? 1 : t < T.hookEnd ? 1 - (t - (T.hookEnd - 0.3)) / 0.3 : t >= TOTAL - 0.5 ? Math.min(1, (t - (TOTAL - 0.5)) / 0.5) : 0);
/** the burst's white flash, drawn for this video */
const flashA = (t: number) => (t >= T.prang && t < T.prang + 0.35 ? 0.85 * (1 - (t - T.prang) / 0.35) : 0);

export const Video: React.FC<{ story: StoryT; layoutDebug?: boolean }> = () => {
  const t = useCurrentFrame() / FPS, pt = t >= LOOP_AT ? Math.min(t, TOTAL) : t;
  return (
    <AbsoluteFill style={{ backgroundColor: "#0e1638" }}>
      <ThreeCanvas width={W} height={H} shadows camera={{ fov: 46, near: 0.1, far: 1200 }} gl={{ antialias: true }}>
        <Stage t={pt} />
      </ThreeCanvas>
      <AbsoluteFill style={{ backgroundColor: "#fffbe8", opacity: flashA(t) }} />
      <BlockTitle rows={HOOK} t={t} alpha={hookAlpha(t)} />
      <BlockTag text="JANGAN LEPAS DARI KAKI!" t={t} a={T.bayanganL} b={T.lepas1} size={72} color="#e8322a" />
      <BlockTag text="LUPA JALAN PULANG" t={t} a={T.lupa} b={T.makanya} size={84} />
      <BlockTag text="PRANG!" t={t} a={T.prang} b={T.gelap0} size={140} color="#e8322a" />
      <BlockTag text="GELAP TOTAL" t={t} a={T.gelap0} b={T.dan3} size={100} />
      <BlockTag text="SINI, KAKIMU DI SINI" t={t} a={T.sini0} b={T.satu2} size={72} />
      <BlockTag text="ROTI ANGET!" t={t} a={T.roti} b={LOOP_AT} size={110} />
      <BlockCaptions words={READ} t={t >= LOOP_AT ? t - LOOP_AT : t} />
    </AbsoluteFill>
  );
};
