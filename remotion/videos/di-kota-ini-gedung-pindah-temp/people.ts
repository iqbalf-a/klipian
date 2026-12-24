/* The cast, drawn for this video (B43, B70), on the Soft 3D actor finish (ink on the people only), and what they carry: the map, the office bags, the rod, the bulbs,
   the wiping cloth, and Bang Jarot's motorbike with the headlight that calls the city home. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { Avatar15 } from "../../src/blocky/r15.ts";
import { face, person, PS, STAND, walk } from "../../src/blocky/kit.ts";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { beamOn, BIKE, clock, ez, lift, PEOPLE, place, placeOf, T, type P, type Who } from "./cast.ts";
import { glowMat, soft } from "./world.ts";

const tee = (c: string, legs = "#2b3a67", short = false, shoes = "#2c2c31"): CharacterDef["outfit"] => ({ torso: { kind: "plain", color: c }, sleeves: { color: c, length: 0.35 }, legs: { color: legs, length: short ? 0.45 : 1, shoes } });
const shirt = (c: string, legs: string, tie: string): CharacterDef["outfit"] => ({ torso: { kind: "varsity", color: c, strip: "#f6f3ea", trim: tie }, sleeves: { color: c }, legs: { color: legs, shoes: "#1d1a1c" } });
const school = (skin: string, style: string, color: string): Partial<CharacterDef> => ({ skin, hair: { style, color }, outfit: { torso: { kind: "varsity", color: "#f7f5ee", strip: "#f7f5ee", trim: "#b9342e" }, sleeves: { color: "#f7f5ee", length: 0.35 }, legs: { color: "#a8322b", length: 0.45, shoes: "#1d1a1c" } } });
const W0: Partial<CharacterDef> = { skin: "#d9a07a", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#7a2f24" }], outfit: shirt("#3f6f9a", "#33363f", "#b9342e") };
const DEFS: Record<Exclude<Who, "hero">, [number, Partial<CharacterDef>]> = {
  ibu: [201, { skin: "#e8b48c", hair: { style: "cepak", color: "#2a1a12" }, outfit: { torso: { kind: "plaid", color: "#8a4f9a", color2: "#e8c9e2" }, sleeves: { color: "#8a4f9a" }, legs: { color: "#5b3a6b", shoes: "#d9a441" } } }],
  nenek: [202, { skin: "#d9a07a", hair: { style: "mangkok", color: "#d5d3cf" }, accessories: [{ kind: "kacamata", color: "#4a3a2a" }], outfit: { torso: { kind: "coat", color: "#b98a4a", trim: "#6b4a2b" }, sleeves: { color: "#b98a4a" }, legs: { color: "#5a4632", shoes: "#3a2a1c" } } }],
  jarot: [203, { skin: "#b9805a", hair: { style: "cepak", color: "#1d1a1c" }, outfit: { torso: { kind: "varsity", color: "#e07a24", strip: "#26282e", trim: "#f6e7c0" }, sleeves: { color: "#e07a24" }, legs: { color: "#3b4252", shoes: "#1d1a1c" } } }],
  w0: [204, W0], bald0: [204, W0],
  w1: [205, { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, outfit: shirt("#8e9aa6", "#2b3040", "#1f4f7a") }],
  w2: [206, { skin: "#f0c8a0", hair: { style: "runcing", color: "#4a2a1a" }, outfit: shirt("#c9b27e", "#5a4632", "#33503f") }],
  w3: [207, { skin: "#c98f68", hair: { style: "jambul", color: "#2a1a12" }, accessories: [{ kind: "kacamata", color: "#1d1a1c" }], outfit: shirt("#5f8f7c", "#2f3a3a", "#e8b52c") }],
  w4: [208, { skin: "#d9a07a", hair: { style: "mangkok", color: "#1d1a1c" }, outfit: shirt("#a8553d", "#3a3a40", "#f6e7c0") }],
  w5: [209, { skin: "#b9805a", accessories: [{ kind: "topi", color: "#2f7d64" }], hair: { style: "cepak", color: "#1d1a1c" }, outfit: tee("#e3c04a", "#5b5f68") }],
  bald1: [210, { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, outfit: tee("#4a8f8a", "#c8b08a") }],
  bald2: [211, { skin: "#f0c8a0", hair: { style: "cepak", color: "#1d1a1c" }, outfit: { torso: { kind: "stripes", color: "#d8653f", color2: "#fbf6ea", bands: 5 }, sleeves: { color: "#d8653f", length: 0.35 }, legs: { color: "#33363f", shoes: "#6b4a2b" } } }],
  barber0: [212, { skin: "#c98f68", hair: { style: "gondrong", color: "#2a1a12" }, outfit: { torso: { kind: "coat", color: "#f7f5ee", trim: "#b9342e" }, sleeves: { color: "#f7f5ee", length: 0.35 }, legs: { color: "#2f3a4a", shoes: "#1d1a1c" } } }],
  barber1: [213, { skin: "#e8b48c", hair: { style: "jambul", color: "#5a321c" }, outfit: { torso: { kind: "coat", color: "#dcebf2", trim: "#1f4f7a" }, sleeves: { color: "#dcebf2", length: 0.35 }, legs: { color: "#4a4038", shoes: "#2c2c31" } } }],
  pancing: [214, { skin: "#a86f4c", accessories: [{ kind: "caping", color: "#d9b46a" }], hair: { style: "cepak", color: "#4a4a4a" }, outfit: tee("#6f7f4a", "#4a4038", true, "#6b4a2b") }],
  c1: [215, school("#c98f68", "runcing", "#1d1a1c")], c2: [216, school("#f0c8a0", "mangkok", "#3a2416")], c3: [217, { ...school("#a86f4c", "cepak", "#1d1a1c"), accessories: [{ kind: "topi", color: "#a8322b" }] }],
  c4: [218, { ...school("#d9a07a", "belah tengah", "#2a1a12"), accessories: [{ kind: "kacamata", color: "#1f4f7a" }] }], c5: [219, school("#e8b48c", "jambul", "#5a321c")],
  s1: [220, { skin: "#b9805a", accessories: [{ kind: "kupluk", color: "#4a8f8a" }], hair: { style: "cepak", color: "#1d1a1c" }, outfit: tee("#e9dcc0") }], s2: [221, { skin: "#e8b48c", hair: { style: "gondrong", color: "#2a1a12" }, outfit: tee("#d98a8a") }],
};

const SIT = { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 88, "R.knee": 88, rootY: -1.05 };
/** the hip's height over the feet (studs): a sleeper turns round it, so he stays on the mattress */
const HIP = 2.24 * PS;
export const poseOf = (p: P, t: number, i: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i), k = p.k ?? 0, ph = ((p.dist ?? 0) / 2.3) * Math.PI * 2;
  switch (p.pose) {
    case "walk": return { ...walk(ph), headYaw: 10 * Math.sin(t * 1.4 + i) };
    case "carry": return { ...walk(ph), "L.shoulderPitch": 52, "R.shoulderPitch": 52, "L.elbow": 62, "R.elbow": 62, "L.shoulderRoll": -14, "R.shoulderRoll": -14 };
    case "run": { const s = Math.sin(ph * 0.7), c = Math.cos(ph * 0.7); return { "L.shoulderPitch": 55 * s, "R.shoulderPitch": -55 * s, "L.elbow": 80, "R.elbow": 80, "L.hipPitch": 12 - 42 * s, "R.hipPitch": 12 + 42 * s, "L.knee": 18 + Math.max(0, -c) * 70, "R.knee": 18 + Math.max(0, c) * 70, torsoPitch: 10, headPitch: -8, rootY: 0.25 * Math.abs(c) }; }
    case "sit": return { ...SIT, "L.shoulderPitch": 34, "R.shoulderPitch": 34 + 6 * sw, "L.elbow": 46, "R.elbow": 46, headPitch: -6 + 14 * k, headYaw: (1 - k) * 26 * Math.sin(t * 0.9) };
    case "map": return { ...STAND, "L.shoulderPitch": 54, "R.shoulderPitch": 54 + 3 * Math.sin(t * 9), "L.elbow": 58, "R.elbow": 58, "L.shoulderRoll": -8, "R.shoulderRoll": -8, headPitch: 12, headYaw: 16 * Math.sin(t * 2.6 + i) };
    case "search": return { ...STAND, "L.hipPitch": 14 * Math.sin(t * 9), "R.hipPitch": -14 * Math.sin(t * 9), "L.shoulderPitch": 120, "L.elbow": 78, "L.shoulderRoll": -24, headPitch: -4, headYaw: 18 * Math.sin(t * 5) };
    case "wave": return { ...STAND, "R.shoulderPitch": 150, "R.elbow": 32, "R.shoulderRoll": 18 + 18 * Math.sin(t * 9 + i), headRoll: 4 * sw };
    case "pat": return { ...STAND, "R.shoulderPitch": 30, "R.shoulderRoll": 66 + 10 * Math.abs(Math.sin(t * 7)), "R.elbow": 8, "L.shoulderPitch": 24, "L.elbow": 80, headRoll: 5 };
    case "flinch": return { ...STAND, "L.shoulderPitch": 82, "R.shoulderPitch": 66, "L.elbow": 74, "R.elbow": 88, "L.shoulderRoll": 26, "R.shoulderRoll": 24, headPitch: -12, "L.knee": 16, "R.knee": 16, "L.hipPitch": 14, "R.hipPitch": 14, rootY: -0.06 };
    case "gasp": return { ...STAND, "L.shoulderPitch": 118, "R.shoulderPitch": 118, "L.elbow": 112, "R.elbow": 112, "L.shoulderRoll": -6, "R.shoulderRoll": -6, headPitch: -6, rootY: 0.04 * Math.abs(Math.sin(t * 9)) };
    case "scalp": return { ...STAND, "R.shoulderPitch": 158, "R.elbow": 62 + 8 * Math.sin(t * 8 + i), "R.shoulderRoll": -16, "L.shoulderPitch": i % 2 ? 158 : 10, "L.elbow": i % 2 ? 62 : 24, "L.shoulderRoll": i % 2 ? -16 : 8, headPitch: 4 };
    case "fish": return { ...STAND, "R.shoulderPitch": 62 + 3 * sw, "R.elbow": 40, "L.shoulderPitch": 52, "L.elbow": 66, "L.shoulderRoll": -22, headPitch: 5, headYaw: t > T.kemarin + 1.1 ? 34 : -8 };
    case "sneak": return { ...STAND, torsoPitch: 9, "L.hipPitch": 30, "R.hipPitch": 30, "L.knee": 34, "R.knee": 34, "L.shoulderPitch": 58, "R.shoulderPitch": 40, "L.elbow": 96, "R.elbow": 96, headYaw: 30 * Math.sin(t * 3.4 + i), rootY: -0.14 };
    case "tremble": { const j = Math.sin(t * 52 + i); return { ...STAND, "L.shoulderPitch": 74, "R.shoulderPitch": 74, "L.elbow": 118, "R.elbow": 118, "L.shoulderRoll": -12, "R.shoulderRoll": -12, "L.knee": 18 + 5 * j, "R.knee": 18 - 5 * j, "L.hipPitch": 12, "R.hipPitch": 12, headRoll: 2.4 * j, rootY: -0.07 }; }
    case "desk": return { ...SIT, "L.shoulderPitch": 46, "R.shoulderPitch": 46, "L.elbow": 62, "R.elbow": 62, "L.shoulderRoll": -18, "R.shoulderRoll": -18, headPitch: 12 + 2 * sw };
    case "laughing": return { ...STAND, "L.shoulderPitch": 34, "R.shoulderPitch": 34, "L.elbow": 98, "R.elbow": 98, "L.shoulderRoll": -24, "R.shoulderRoll": -24, headPitch: -12, rootY: 0.07 * Math.abs(Math.sin(t * 11 + i)) };
    case "point": return { ...STAND, "R.shoulderPitch": 86 + 5 * Math.sin(t * 9), "R.elbow": 5, "R.shoulderRoll": -10, "L.shoulderPitch": 28, "L.elbow": 104, "L.shoulderRoll": 22, headPitch: -4 };
    case "push": { const s = 0.5 + 0.5 * Math.sin(t * (7 + (k % 3)) + k * 1.9); return { "L.shoulderPitch": 88, "R.shoulderPitch": 88, "L.elbow": 12 + 34 * s, "R.elbow": 12 + 34 * s, torsoPitch: 12, "L.hipPitch": 28, "R.hipPitch": -18, "L.knee": 30 + 8 * s, "R.knee": 16, headPitch: k % 2 ? 6 : -10, headYaw: k % 2 ? 0 : 34, rootY: -0.1 }; }
    case "lookup": return { ...STAND, headPitch: -18, headYaw: 6 * sw };
    case "wipe": return { ...STAND, "L.shoulderPitch": 112 + 6 * Math.sin(t * 8), "L.elbow": 12, "L.shoulderRoll": 22 + 8 * Math.sin(t * 8 + 1), "R.shoulderPitch": 26, "R.elbow": 82, headPitch: -6, headYaw: 12 };
    case "finger": return { ...STAND, "R.shoulderPitch": 82 + 4 * sw, "R.elbow": 74 + 15 * Math.sin(t * 12), "L.shoulderPitch": 18, "L.elbow": 92, "L.shoulderRoll": 30, headPitch: 4, headRoll: 3 * sw };
    case "shrug": return { ...STAND, "L.shoulderRoll": 34, "R.shoulderRoll": 34, "L.elbow": 92, "R.elbow": 92, "L.shoulderPitch": 24, "R.shoulderPitch": 24, headRoll: 9 * Math.sin(t * 1.4) };
    case "sulk": return { ...STAND, "L.shoulderPitch": 44, "R.shoulderPitch": 44, "L.elbow": 98, "R.elbow": 98, "L.shoulderRoll": -34, "R.shoulderRoll": -34, headPitch: 9, headYaw: 8 * sw };
    case "cross": return { ...STAND, "L.shoulderPitch": 46, "R.shoulderPitch": 46, "L.elbow": 100, "R.elbow": 100, "L.shoulderRoll": -34, "R.shoulderRoll": -34, "R.hipPitch": 8 * Math.max(0, Math.sin(t * 9)), headPitch: -4, headYaw: -10 };
    case "switch": return { ...STAND, headYaw: -44, "R.shoulderPitch": 84 * ez(0.25 + 0.75 * k), "R.elbow": 28 - 24 * k, "R.shoulderRoll": -8, "L.shoulderPitch": 10, "L.elbow": 20 };
    case "knock": return { ...STAND, "R.shoulderPitch": 96 + 12 * Math.sin(t * 19), "R.elbow": 52 - 26 * Math.sin(t * 19), "L.shoulderPitch": 20, "L.elbow": 30, headRoll: 6 };
    case "crouch": return { ...STAND, torsoPitch: 26, "L.hipPitch": 96, "R.hipPitch": 96, "L.knee": 92, "R.knee": 92, rootY: -0.72, "L.shoulderPitch": 30, "R.shoulderPitch": 60, "L.elbow": 40, "R.elbow": 20, headPitch: 6, headYaw: 14 * Math.sin(t * 3) };
    case "ear": return { ...STAND, "R.shoulderPitch": 62, "R.elbow": 96, "R.shoulderRoll": 34, "L.shoulderPitch": 12, "L.elbow": 20, headRoll: 13, torsoPitch: 2, headYaw: 5 * Math.sin(t * 2) };
    case "key": return { ...STAND, "R.shoulderPitch": 58, "R.elbow": 34, "R.shoulderRoll": -22, "L.shoulderPitch": 62, "L.elbow": 26, headPitch: 12 };
    case "lift": return { ...STAND, "L.shoulderPitch": 62 + 62 * k, "R.shoulderPitch": 62 + 62 * k, "L.elbow": 30, "R.elbow": 30, "L.hipPitch": 26 * (1 - k), "R.hipPitch": 26 * (1 - k), "L.knee": 28 * (1 - k), "R.knee": 28 * (1 - k), rootY: -0.12 * (1 - k), headPitch: -10 * k, headRoll: 2 * Math.sin(t * 30) };
    case "yell": return { ...STAND, "L.shoulderPitch": 112, "R.shoulderPitch": 112, "L.elbow": 104, "R.elbow": 104, "L.shoulderRoll": -2, "R.shoulderRoll": -2, headPitch: -13, rootY: 0.05 * Math.abs(Math.sin(t * 10)) };
    case "bulb": return { ...STAND, "L.shoulderPitch": 48 + 24 * k, "R.shoulderPitch": 48 + 24 * k, "L.elbow": 64 - 42 * k, "R.elbow": 64 - 42 * k, "L.shoulderRoll": -16, "R.shoulderRoll": -16, rootY: 0.04 * Math.abs(Math.sin(t * 5 + i)), headPitch: -3 };
    case "take": return { ...STAND, "L.shoulderPitch": 66, "R.shoulderPitch": 66, "L.elbow": 30, "R.elbow": 30, "L.shoulderRoll": -14, "R.shoulderRoll": -14, headPitch: 2 };
    case "bed": return { "L.hipPitch": 90 * k, "R.hipPitch": 90 * k, "L.shoulderPitch": 6 + 48 * k, "R.shoulderPitch": 6 + 48 * k, "L.elbow": 6 + 68 * k, "R.elbow": 6 + 68 * k, "L.shoulderRoll": 6 - 30 * k, "R.shoulderRoll": 6 - 30 * k, headPitch: 30 * (1 - k), headYaw: k > 0.95 ? 26 * Math.sin((t - T.besok) * 2.2) : 0, headRoll: k > 0.9 ? 2.5 * Math.sin(t * 46) : 0 };
    case "sleepbed": return { headPitch: 32, "L.shoulderPitch": 8, "R.shoulderPitch": 8, "L.shoulderRoll": 6, "R.shoulderRoll": 6, headRoll: 6 * Math.sin(t * 5 + i) };
    case "bike": return { "L.hipPitch": 100, "R.hipPitch": 100, "L.knee": 78, "R.knee": 78, torsoPitch: 44, "L.shoulderPitch": 62, "R.shoulderPitch": 62, "L.elbow": 42, "R.elbow": 42, "L.shoulderRoll": 14, "R.shoulderRoll": 14, headPitch: -8 + 3 * Math.sin(t * 2.4), headRoll: 24, rootY: 0 };
    default: return { ...STAND, headYaw: 9 * sw };
  }
};

const V = new THREE.Vector3(), V2 = new THREE.Vector3(), M4 = new THREE.Matrix4();
export function buildCast() {
  const g = new THREE.Group(), look = createSoft3D(), all = {} as Record<Who, Avatar15>, std = (c: string, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const add = (w: Who, a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; g.add(a.root); all[w] = a; };
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, p: [number, number, number], to: THREE.Object3D, r: [number, number, number] = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  const ink = new THREE.MeshBasicMaterial({ color: "#0b0b0b", side: THREE.BackSide }), inked = (geo: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, p: [number, number, number], k = 1.045) => { const x = put(geo, m, p, to), o = new THREE.Mesh(geo, ink); o.scale.setScalar(k); x.add(o); return x; };
  add("hero", person(2, "smile", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }));
  for (const w of PEOPLE) { const [k, d] = DEFS[w as Exclude<Who, "hero">]; add(w, person(k, "smile", d)); }
  const headOf = (w: Who) => (all[w] as unknown as { head: THREE.Group }).head;
  for (const w of ["bald0", "bald1", "bald2"] as Who[]) { headOf(w).children[1].visible = false; put(new THREE.SphereGeometry(0.09, 12, 8), std("#ffffff", 0.1), [0.2, 1.16, 0.3], headOf(w)).scale.set(1.5, 0.35, 1); }
  // Ibu's mustard headscarf: a hood open at the face and a cape over the shoulders
  { const h = headOf("ibu"), cloth = new THREE.MeshToonMaterial({ color: "#d9a03a", side: THREE.DoubleSide }); h.children[1].visible = false;
    const hood = new THREE.SphereGeometry(0.78, 48, 32, Math.PI / 2 + 0.86, Math.PI * 2 - 1.72, 0, 2.35); inked(hood, cloth, h, [0, 0.62, -0.03]); put(new THREE.TorusGeometry(0.61, 0.07, 10, 40), cloth, [0, 0.66, 0.42], h).scale.set(0.98, 1.05, 1);
    put(new THREE.SphereGeometry(0.79, 40, 12, 0, Math.PI * 2, 0, 0.62), cloth, [0, 0.62, -0.03], h); inked(new THREE.CylinderGeometry(0.62, 1.12, 0.72, 40, 1, true), cloth, h, [0, -0.12, 0]); }
  // Bang Jarot's orange helmet with its visor
  { const h = headOf("jarot"), shell = new THREE.MeshToonMaterial({ color: "#e07a24" }); inked(new THREE.SphereGeometry(0.8, 40, 24, 0, Math.PI * 2, 0, 1.62), shell, h, [0, 0.72, -0.04]); put(new THREE.TorusGeometry(0.79, 0.06, 10, 44), std("#26282e", 0.4), [0, 0.69, -0.04], h, [Math.PI / 2, 0, 0]);
    const vis = put(new THREE.SphereGeometry(0.86, 32, 12, Math.PI / 2 - 0.95, 1.9, 0.86, 0.42), new THREE.MeshStandardMaterial({ color: "#3b4a5a", roughness: 0.08, transparent: true, opacity: 0.75, side: THREE.DoubleSide }), [0, 0.78, 0.02], h); vis.castShadow = false; for (const s of [-1, 1]) put(new THREE.BoxGeometry(0.08, 0.02, 0.9), std("#fff3cf"), [s * 0.12, 1.5, -0.02], h); }
  Object.values(all).forEach((a) => look.actor(a));

  // ---- what they carry ----
  const mapTex = canvasTex(512, 360, (c) => { c.fillStyle = "#f4ead0"; c.fillRect(0, 0, 512, 360); c.strokeStyle = "#b9ad8c"; c.lineWidth = 16; for (const [a, b, d, e] of [[0, 120, 512, 90], [170, 0, 200, 360], [360, 0, 340, 360], [0, 260, 512, 280]]) { c.beginPath(); c.moveTo(a, b); c.lineTo(d, e); c.stroke(); } for (let i = 0; i < 13; i++) { const x = 24 + hash(i, 1, 1) * 440, y = 20 + hash(i, 2, 1) * 290; c.fillStyle = ["#6f94b0", "#c9874e", "#8aa06a"][i % 3]; c.fillRect(x, y, 34, 30); c.strokeStyle = "#c8322d"; c.lineWidth = 6; c.beginPath(); c.moveTo(x - 6, y - 6); c.lineTo(x + 40, y + 36); c.moveTo(x + 40, y - 6); c.lineTo(x - 6, y + 36); c.stroke(); } });
  const mapOf = () => { const m = put(new THREE.PlaneGeometry(1.7, 1.15, 12, 1), new THREE.MeshStandardMaterial({ map: mapTex, side: THREE.DoubleSide, roughness: 0.9 }), [0, 0, 0], g), p = m.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setZ(i, 0.06 * Math.abs(((p.getX(i) + 0.85) / 0.425) % 2 - 1)); m.geometry.computeVertexNormals(); return m; };
  const maps = { jarot: mapOf(), w4: mapOf() };
  const bagOf = (c: string) => { const b = new THREE.Group(); put(new RoundedBoxGeometry(0.95, 0.66, 0.28, 3, 0.07), std(c), [0, -0.42, 0], b); put(new THREE.TorusGeometry(0.17, 0.035, 8, 16, Math.PI), std("#26201c"), [0, -0.08, 0], b); put(new THREE.BoxGeometry(0.16, 0.1, 0.3), std("#d9b45a", 0.3, 0.6), [0, -0.3, 0], b); g.add(b); return b; };
  const bags = { w0: bagOf("#5a3826"), w1: bagOf("#2b3040"), w2: bagOf("#7a4a2b"), w3: bagOf("#33503f") }, bulbGlass = new THREE.MeshStandardMaterial({ color: "#fff6dc", emissive: "#ffd98a", emissiveIntensity: 0.55, roughness: 0.08, transparent: true, opacity: 0.93 }), cap = std("#b9bec0", 0.3, 0.8);
  const bulbOf = (to: THREE.Object3D = g) => { const b = new THREE.Group(), m = put(new THREE.LatheGeometry([[0, 0], [0.16, 0.02], [0.28, 0.12], [0.33, 0.28], [0.29, 0.44], [0.17, 0.58], [0.14, 0.68]].map(([x, y]) => new THREE.Vector2(x, y)), 28), bulbGlass, [0, -0.3, 0], b); m.castShadow = false; put(new THREE.CylinderGeometry(0.14, 0.13, 0.2, 18), cap, [0, 0.46, 0], b); to.add(b); return b; };
  const bulbs = { c1: bulbOf(), c2: bulbOf(), c3: bulbOf(), c4: bulbOf(), c5: bulbOf() }, cloth = put(new RoundedBoxGeometry(0.5, 0.42, 0.14, 2, 0.06), std("#e8e2d0", 0.95), [0, 0, 0], g), stool = put(new RoundedBoxGeometry(1.3, 0.55, 1, 2, 0.06), std("#9a5a3a"), [3.05, 0.275, 7.05], g);
  const rod = new THREE.Group(); put(new THREE.CylinderGeometry(0.02, 0.05, 5.6, 8), std("#8a6a3a"), [0, 2.3, 0], rod); g.add(rod); const line = put(new THREE.CylinderGeometry(0.012, 0.012, 1, 4), std("#eeeeee"), [0, 0, 0], g), float = put(new THREE.SphereGeometry(0.14, 14, 10), std("#c8322d"), [0, 0, 0], g);
  // the basket the class fills: 30 bulbs
  const basket = new THREE.Group(); basket.position.set(3.9, 0, 9.6); g.add(basket); put(new THREE.CylinderGeometry(1.05, 0.8, 1, 24, 1, true), new THREE.MeshStandardMaterial({ color: "#b98a4a", roughness: 0.9, side: THREE.DoubleSide }), [0, 0.5, 0], basket); put(new THREE.TorusGeometry(1.05, 0.08, 8, 32), std("#8a6232", 0.9), [0, 1, 0], basket, [Math.PI / 2, 0, 0]); for (let k = 0; k < 8; k++) put(new THREE.TorusGeometry(0.86 + k * 0.026, 0.022, 6, 30), std("#8a6232", 0.9), [0, 0.12 + k * 0.11, 0], basket, [Math.PI / 2, 0, 0]);
  for (let i = 0; i < 26; i++) { const b = bulbOf(basket), a = i * 2.4, r = 0.78 * Math.sqrt((i % 13) / 13); b.position.set(Math.cos(a) * r, (i < 13 ? 0.75 : 1.12) - 0.25 * r, Math.sin(a) * r); b.rotation.set(2.2 * (hash(i, 1, 3) - 0.5), i, 2.6 * (hash(i, 2, 3) - 0.5)); }

  // ---- the motorbike, nose toward +z, its foot on the rear wheel so the nose can go up ----
  const bike = new THREE.Group(), frame = new THREE.Group(), REAR = -1.42; bike.position.set(...BIKE); bike.rotation.y = Math.PI / 2; bike.add(frame); frame.position.set(0, 0.62, REAR); g.add(bike);
  const B = new THREE.Group(); B.position.set(0, -0.62, -REAR); frame.add(B); const red = std("#b9282a", 0.32), black = std("#1c1d21", 0.55), chrome = std("#c9ced2", 0.2, 0.9);
  for (const z of [REAR, 1.42]) { put(new THREE.TorusGeometry(0.5, 0.15, 14, 32), black, [0, 0.63, z], B, [0, Math.PI / 2, 0]); put(new THREE.CylinderGeometry(0.13, 0.13, 0.3, 14), chrome, [0, 0.63, z], B, [0, 0, Math.PI / 2]); for (let k = 0; k < 5; k++) put(new THREE.BoxGeometry(0.06, 0.86, 0.07), chrome, [0, 0.63, z], B, [(k * Math.PI) / 5, 0, 0]); }
  const body = (pts: [number, number][], w: number, m: THREE.Material) => { const s = new THREE.Shape(); s.setFromPoints(new THREE.CatmullRomCurve3(pts.map(([z, y]) => new THREE.Vector3(z, y, 0)), true, "catmullrom", 0.35).getPoints(60).map((p) => new THREE.Vector2(p.x, p.y))); const e = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 4 }); e.translate(0, 0, -w / 2); e.rotateY(-Math.PI / 2); return put(e, m, [0, 0, 0], B); };
  body([[-1.75, 1.42], [-0.9, 0.98], [0.1, 0.86], [0.62, 0.9], [1.05, 2.0], [0.72, 2.06], [0.35, 1.32], [-0.5, 1.5], [-1.7, 1.66]], 0.42, red); body([[-1.78, 1.68], [-0.9, 1.56], [-0.1, 1.5], [0.18, 1.6], [-0.2, 1.76], [-1.1, 1.8], [-1.75, 1.9]], 0.52, black); put(new RoundedBoxGeometry(0.5, 0.5, 0.86, 3, 0.1), black, [0, 0.8, -0.25], B);
  put(new THREE.CylinderGeometry(0.09, 0.12, 1.5, 12), chrome, [0.24, 0.55, -1.0], B, [1.45, 0, 0]); for (const s of [-1, 1]) { put(new THREE.CylinderGeometry(0.055, 0.055, 1.7, 10), chrome, [s * 0.21, 1.35, 1.22], B, [-0.28, 0, 0]); put(new THREE.CylinderGeometry(0.045, 0.045, 0.62, 8), chrome, [s * 0.36, 2.34, 0.84], B, [0.3, 0, Math.PI / 2 - s * 0.25]); put(new THREE.CylinderGeometry(0.075, 0.075, 0.36, 10), black, [s * 0.74, 2.4, 0.76], B, [0.2, 0, Math.PI / 2]); put(new THREE.CylinderGeometry(0.018, 0.018, 0.5, 6), chrome, [s * 0.5, 2.62, 0.9], B); put(new THREE.SphereGeometry(0.15, 16, 10), chrome, [s * 0.56, 2.88, 0.92], B).scale.z = 0.4; }
  put(new RoundedBoxGeometry(0.56, 0.12, 0.95, 3, 0.05), red, [0, 1.24, 1.44], B); put(new THREE.SphereGeometry(0.33, 28, 18), red, [0, 2.06, 1.16], B); const lens = new THREE.MeshStandardMaterial({ color: "#f3efe2", emissive: "#fff0bd", emissiveIntensity: 0, roughness: 0.1 }); put(new THREE.SphereGeometry(0.29, 28, 14, 0, Math.PI * 2, 0, 1.3), lens, [0, 2.06, 1.27], B, [Math.PI / 2, 0, 0]); put(new THREE.TorusGeometry(0.29, 0.035, 8, 28), chrome, [0, 2.06, 1.32], B);
  put(new THREE.BoxGeometry(0.07, 0.24, 0.05), std("#e8b52c", 0.4), [0.16, 2.16, 0.72], B); put(new RoundedBoxGeometry(0.46, 0.18, 0.08, 2, 0.03), std("#c8322d", 0.3), [0, 1.62, -1.86], B);
  const pot = new THREE.Group(); put(new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.62, 1.05], [0.7, 1.05], [0.7, 1.25], [0.58, 1.25], [0.5, 1.0], [0, 0.95]].map(([x, y]) => new THREE.Vector2(x, y)), 28), std("#b5603c", 0.85), [0, 0, 0], pot); g.add(pot);
  // the beam: a long soft cone from the headlight
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.24, 9, 150, 40, 1, true).translate(0, -75, 0).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, uniforms: { k: { value: 1 } },
    vertexShader: "varying vec3 n, e; varying float l; void main(){ vec4 p=modelViewMatrix*vec4(position,1.); n=normalize(normalMatrix*vec3(position.x,position.y,0.)); e=normalize(-p.xyz); l=position.z/150.; gl_Position=projectionMatrix*p; }",
    fragmentShader: "varying vec3 n, e; varying float l; uniform float k; void main(){ float r=pow(abs(dot(normalize(n),e)),2.4); gl_FragColor=vec4(vec3(1.,.86,.55)*k*r*(.36*exp(-l*2.4)+.05)*smoothstep(1.,.55,l),1.); }" }));
  beam.position.set(0, 2.06, 1.5); beam.frustumCulled = false; B.add(beam); soft.push(beam); const flare = new THREE.Sprite(glowMat("#ffe6a8", 0.95)); flare.position.set(0, 2.06, 1.62); B.add(flare); soft.push(flare);
  const headLight = new THREE.PointLight("#ffe2a6", 0, 24, 0.9); g.add(headLight);
  const zzz = [0, 1, 2].map((i) => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, (c) => { c.font = "900 104px Outfit, Arial Black"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 16; c.strokeStyle = "#1a1410"; c.fillStyle = "#fff"; c.strokeText("Z", 64, 68); c.fillText("Z", 64, 68); }) })); m.userData.i = i; g.add(m); soft.push(m); return m; });

  const hand = (w: Who, s: "L" | "R") => all[w].handAnchor(s).getWorldPosition(new THREE.Vector3());
  const here = (w: Who, t: number) => placeOf(w, t).visible;
  const update = (t0: number, camera: THREE.Camera) => {
    const t = clock(t0), kota = place(t0) === "kota", up = lift(t0);
    // the motorbike first: Bang Jarot sits on it
    const night = t >= T.di - 0.2 && t < T.pagi - 0.15, parked = kota && ((t >= T.bang - 0.15 && t < T.tapi0) || (t >= T.ibu && t < T.baru) || night || (t >= T.pagi - 0.15 && t < T.besok - 0.15) || (t >= T.baru && t < T.sejauh) || (t >= T.aku - 0.2 && t < T.menara));
    bike.visible = parked; frame.rotation.x = -0.6 * up; pot.visible = parked; pot.position.set(BIKE[0] + 1.5 - 0.35 * up, 0, BIKE[2] - 2.4 + 2.4 * ez(up * 1.4 - 0.4)); if (!night) pot.position.set(BIKE[0] + 4.4, 0, BIKE[2] - 1.8);
    lens.emissiveIntensity = beamOn(t0) ? 5 : 0; beam.visible = flare.visible = beamOn(t0) && parked; flare.scale.setScalar(1.5 + 1.6 * up + 0.1 * Math.sin(t * 23)); headLight.intensity = beamOn(t0) && kota ? 4.5 : 0; headLight.position.set(BIKE[0] + 3.0, 3.6 + 2 * up, BIKE[2] + 1.6);
    (["hero", ...PEOPLE] as Who[]).forEach((w, i) => {
      const a = all[w], p = placeOf(w, t0); a.root.visible = p.visible; if (!p.visible) return;
      a.setPose(poseOf(p, t, i)); face(a, p.face);
      if (p.pose === "bike") { a.root.rotation.set(0, 0, 0); if (a.root.parent !== B) B.add(a.root); a.root.position.set(0, 1.86 - HIP, -0.72); a.root.updateMatrixWorld(true); return; }
      if (a.root.parent !== g) g.add(a.root);
      const k = p.k ?? 0, th = p.pose === "sleepbed" ? -Math.PI / 2 : p.pose === "bed" ? (-Math.PI / 2) * (1 - k) : 0; a.root.rotation.set(th, p.ry, 0); a.root.position.set(...p.p);
      if (p.pose === "bed" || p.pose === "sleepbed") { const y = p.p[1] + (p.pose === "bed" ? 0.22 : 0.22); a.root.position.set(p.p[0], y - Math.cos(th) * HIP, p.p[2] - Math.sin(th) * HIP - (p.pose === "bed" ? 1.0 : 0)); }
    });
    g.updateMatrixWorld(true);
    // things in hands
    for (const w of ["jarot", "w4"] as const) { const p = placeOf(w, t0), on = p.visible && p.pose === "map"; maps[w].visible = on; if (!on) continue; const l = hand(w, "L"), r = hand(w, "R"); maps[w].position.copy(l).add(r).multiplyScalar(0.5).add(V.set(Math.sin(p.ry) * 0.16, -0.28, Math.cos(p.ry) * 0.16)); maps[w].scale.setScalar(0.85); maps[w].rotation.set(-0.8, p.ry, 0, "YXZ"); }
    for (const w of Object.keys(bags) as (keyof typeof bags)[]) { const p = placeOf(w, t0); bags[w].visible = p.visible; if (p.visible) { if (p.pose === "flinch" || p.pose === "search") bags[w].position.set(p.p[0] + 0.9 * Math.cos(p.ry * 0.2), 0.76, p.p[2] + 0.5); else bags[w].position.copy(hand(w, "R")); bags[w].rotation.set(0.15 * Math.sin((p.dist ?? 0) * 2.7), p.ry + Math.PI / 2, 0); } }
    for (const w of Object.keys(bulbs) as (keyof typeof bulbs)[]) { const p = placeOf(w, t0), on = p.visible && (p.pose === "bulb" || p.pose === "carry"); bulbs[w].visible = on; if (on) bulbs[w].position.copy(hand(w, "L")).add(hand(w, "R")).multiplyScalar(0.5).add(V.set(Math.sin(p.ry) * 0.1, 0.16, Math.cos(p.ry) * 0.1)); }
    const wipe = here("ibu", t0); cloth.visible = wipe; stool.visible = wipe; if (wipe) cloth.position.copy(hand("ibu", "L"));
    const f = placeOf("pancing", t0).visible; rod.visible = line.visible = float.visible = f; if (f) { rod.position.copy(hand("pancing", "R")); rod.rotation.set(0.95, 0.75, 0, "YXZ"); rod.updateMatrixWorld(true); const tip = V.set(0, 5.1, 0).applyMatrix4(rod.matrixWorld).clone(), end = V2.set(tip.x + 0.5, -0.92 + 0.06 * Math.sin(t * 3), tip.z + 0.5).clone(); float.position.copy(end); line.position.copy(tip).add(end).multiplyScalar(0.5); const d = end.clone().sub(tip); line.scale.set(1, d.length(), 1); line.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), d.normalize()); }
    basket.visible = kota && t >= T.pagi - 0.15 && t < T.besok - 0.15;
    zzz.forEach((z, i) => { const on = night && t < T.lampunya, u = ((t * 0.55 + i / 3) % 1 + 1) % 1; z.visible = on; if (!on) return; const h = headOf("jarot").getWorldPosition(V); z.position.set(h.x + 0.4 + 0.5 * u, h.y + 1.1 + 1.7 * u, h.z + 0.25 * Math.sin(u * 6)); z.scale.setScalar(0.3 + 0.5 * u); z.material.opacity = 1 - u * u; });
    look.update(camera); void M4;
  };
  return { g, update };
}
