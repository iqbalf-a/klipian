/* The cast, drawn for this video (B43, B70), on the Soft 3D actor finish (ink on the people only), and what they hold: the ice pop that melts, the barber's scissors and the half-cut
   hair, the wedding clothes, the sixth suit once it fits, and the hen who bows to nobody. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { FACES, type Avatar15 } from "../../src/blocky/r15.ts";
import { face, person, PS, STAND, walk } from "../../src/blocky/kit.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { BIN, clock, dusk, hen, PEOPLE, placeOf, pop, sg, T, visor, wears, type P, type V3, type Who } from "./cast.ts";

// the faces of somebody who never looks impressed, in the kit's own flat black language
{ const ink = "#0b0b0b", X = [0.405, 0.595], oval = (g: CanvasRenderingContext2D, S: number, x: number, y: number, rx: number, ry: number, c = ink) => { g.fillStyle = c; g.beginPath(); g.ellipse(x * S, y * S, rx * S, ry * S, 0, 0, Math.PI * 2); g.fill(); }, line = (g: CanvasRenderingContext2D, S: number, w: number, q: number[]) => { g.strokeStyle = ink; g.lineWidth = w * S; g.lineCap = g.lineJoin = "round"; g.beginPath(); for (let i = 0; i < q.length; i += 2) g.lineTo(q[i] * S, q[i + 1] * S); g.stroke(); };
  const mouth = (g: CanvasRenderingContext2D, S: number, y: number, rx: number, ry: number) => { oval(g, S, 0.5, y, rx, ry); g.save(); g.clip(); oval(g, S, 0.5, y + ry, rx * 0.75, ry * 0.6, "#e0657a"); g.restore(); }, look = (g: CanvasRenderingContext2D, S: number, d = 0) => X.forEach((x) => oval(g, S, x + d * 0.05, 0.28, 0.03, 0.07)), fierce = (g: CanvasRenderingContext2D, S: number) => { line(g, S, 0.045, [0.33, 0.13, 0.46, 0.21]); line(g, S, 0.045, [0.67, 0.13, 0.54, 0.21]); };
  Object.assign(FACES, {
    datar: (g, S, d = 0) => { X.forEach((x) => { oval(g, S, x + d * 0.05, 0.3, 0.03, 0.055); line(g, S, 0.03, [x - 0.05, 0.245, x + 0.05, 0.245]); }); line(g, S, 0.045, [0.42, 0.7, 0.58, 0.7]); },
    blink: (g, S) => { X.forEach((x) => line(g, S, 0.035, [x - 0.045, 0.3, x + 0.045, 0.3])); line(g, S, 0.045, [0.42, 0.7, 0.58, 0.7]); },
    kesal: (g, S) => { const sh = g.createLinearGradient(0, 0, 0, 0.42 * S); sh.addColorStop(0, "rgba(38,20,70,.62)"); sh.addColorStop(1, "rgba(38,20,70,0)"); g.fillStyle = sh; g.fillRect(0, 0, S, 0.42 * S); X.forEach((x) => oval(g, S, x, 0.3, 0.032, 0.05)); fierce(g, S); line(g, S, 0.05, [0.41, 0.73, 0.5, 0.69, 0.59, 0.73]); },
    bentak: (g, S) => { X.forEach((x) => { oval(g, S, x, 0.3, 0.055, 0.075, "#ffffff"); oval(g, S, x, 0.31, 0.03, 0.045); }); fierce(g, S); mouth(g, S, 0.7, 0.14, 0.15); },
    bingung: (g, S, d = 0) => { look(g, S, d); line(g, S, 0.035, [0.35, 0.17, 0.46, 0.17]); line(g, S, 0.035, [0.54, 0.13, 0.65, 0.09]); line(g, S, 0.045, [0.45, 0.72, 0.55, 0.69]); },
    bangga: (g, S) => { X.forEach((x) => oval(g, S, x, 0.3, 0.03, 0.045)); line(g, S, 0.04, [0.345, 0.235, 0.46, 0.235]); line(g, S, 0.04, [0.54, 0.235, 0.655, 0.235]); line(g, S, 0.05, [0.42, 0.68, 0.5, 0.71, 0.61, 0.65]); },
    cemas: (g, S, d = 0) => { look(g, S, d); line(g, S, 0.035, [0.45, 0.13, 0.35, 0.18]); line(g, S, 0.035, [0.55, 0.13, 0.65, 0.18]); line(g, S, 0.045, Array.from({ length: 13 }, (_, i) => [0.38 + 0.02 * i, 0.71 + 0.025 * Math.sin((i / 12) * Math.PI * 4)]).flat()); },
    tahan: (g, S) => { line(g, S, 0.04, [0.345, 0.22, 0.45, 0.285, 0.345, 0.35]); line(g, S, 0.04, [0.655, 0.22, 0.55, 0.285, 0.655, 0.35]); line(g, S, 0.05, [0.43, 0.72, 0.465, 0.705, 0.5, 0.72, 0.535, 0.705, 0.57, 0.72]); },
  } satisfies typeof FACES); }

type Fit = CharacterDef["outfit"];
const tee = (c: string, legs: string, short = false, shoes = "#3a2a22"): Fit => ({ torso: { kind: "plain", color: c }, sleeves: { color: c, length: 0.35 }, legs: { color: legs, length: short ? 0.45 : 1, shoes } });
const stripe = (c: string, c2: string, legs: string, bands = 5): Fit => ({ torso: { kind: "stripes", color: c, color2: c2, bands }, sleeves: { color: c }, legs: { color: legs, shoes: "#e9e4d6" } });
const plaid = (c: string, c2: string, legs: string): Fit => ({ torso: { kind: "plaid", color: c, color2: c2 }, sleeves: { color: c, length: 0.45 }, legs: { color: legs, shoes: "#4a3426" } });
const coat = (c: string, trim: string, legs: string): Fit => ({ torso: { kind: "coat", color: c, trim }, sleeves: { color: c }, legs: { color: legs, shoes: "#1a1b20" } });
const DEFS: Record<Exclude<Who, "hero">, [number, Partial<CharacterDef>]> = {
  barber: [501, { skin: "#b9805a", hair: { style: "jambul", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#23505a" }], outfit: coat("#e9f2f0", "#23505a", "#2f3a48") }],
  client: [502, { skin: "#e8b48c", hair: { style: "gondrong", color: "#3a2416" }, outfit: tee("#fbf6ea", "#4a5a6a", false, "#7a3f2a") }],
  groom: [503, { skin: "#c98f68", hair: { style: "belah tengah", color: "#1d1a1c" }, accessories: [{ kind: "peci", color: "#5a2f6a" }], outfit: coat("#5a2f6a", "#f0c24a", "#3f2150") }],
  bride: [504, { skin: "#f0c8a0", hair: { style: "gondrong", color: "#241712" }, outfit: { torso: { kind: "coat", color: "#fff4e2", trim: "#f0c24a" }, sleeves: { color: "#fff4e2" }, legs: { color: "#fff4e2", shoes: "#f0c24a" } } }],
  seller: [505, { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#f08aa8" }], outfit: stripe("#f08aa8", "#fff6f2", "#f4ead6", 6) }],
  c0: [511, { skin: "#d9a07a", hair: { style: "runcing", color: "#1d1a1c" }, outfit: tee("#e07a24", "#2f4a5a") }], c1: [512, { skin: "#a86f4c", hair: { style: "cepak", color: "#b8b3aa" }, outfit: plaid("#3f8f7a", "#e8f0dc", "#5a4632") }],
  c2: [513, { skin: "#f0c8a0", hair: { style: "mangkok", color: "#4a2a1a" }, outfit: coat("#c8433a", "#f7e6d0", "#2b2d35") }], c3: [514, { skin: "#b9805a", hair: { style: "gondrong", color: "#1d1a1c" }, outfit: stripe("#7a5fb0", "#efe6fa", "#3a3f4a", 4) }],
  c4: [515, { skin: "#c98f68", hair: { style: "jambul", color: "#3a2416" }, accessories: [{ kind: "kacamata", color: "#1a1b20" }], outfit: tee("#f2c84a", "#46506b") }], c5: [516, { skin: "#e8b48c", hair: { style: "belah tengah", color: "#1d1a1c" }, outfit: plaid("#2f6fa8", "#dceaf4", "#c8b08a") }],
  c6: [517, { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "peci", color: "#1c2a24" }], outfit: coat("#8a9a6a", "#f0e8c8", "#4a3d2c") }], c7: [518, { skin: "#f0c8a0", hair: { style: "runcing", color: "#5a2f1c" }, outfit: tee("#e85f7a", "#e9e4d6", true, "#2f4a7a") }],
  c8: [519, { skin: "#d9a07a", hair: { style: "gondrong", color: "#2a1a12" }, outfit: tee("#4fa8c0", "#5a4632") }], c9: [520, { skin: "#b9805a", hair: { style: "mangkok", color: "#1d1a1c" }, outfit: stripe("#b5522f", "#f7e0c4", "#3a4a3a", 5) }],
  c10: [521, { skin: "#e8b48c", hair: { style: "cepak", color: "#8a8680" }, accessories: [{ kind: "kupluk", color: "#3f7f5a" }], outfit: coat("#d9b46a", "#5a3a28", "#3a2f4a") }], c11: [522, { skin: "#c98f68", hair: { style: "two block", color: "#1d1a1c" }, outfit: plaid("#a83a6a", "#f8dce8", "#2b3a52") }],
};

export const poseOf = (p: P, t: number, i: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i), k = p.k ?? 0, ph = ((p.dist ?? 0) / 2.3) * Math.PI * 2, both = (a: number, e: number, r: number) => ({ "L.shoulderPitch": a, "R.shoulderPitch": a, "L.elbow": e, "R.elbow": e, "L.shoulderRoll": r, "R.shoulderRoll": r }), HOLD = { "R.shoulderPitch": 44, "R.elbow": 74, "R.shoulderRoll": 16 };
  switch (p.pose) {
    case "walk": return { ...walk(ph), headYaw: 10 * Math.sin(t * 1.4 + i) };
    case "stroll": return { ...walk(ph), ...HOLD, "R.shoulderPitch": 52, headYaw: 6 * sw, headPitch: -4 };
    case "lick": return { ...STAND, "R.shoulderPitch": 44 + 26 * k, "R.elbow": 74 + 40 * k, "R.shoulderRoll": 16 - 24 * k, "L.shoulderPitch": 6, "L.elbow": 14, "L.shoulderRoll": 8, headPitch: 4 * k - 2, headRoll: 5 * k, headYaw: 3 * sw };
    case "calm": return { ...STAND, ...HOLD, "L.shoulderPitch": 4, "L.elbow": 12, "L.shoulderRoll": 8, headPitch: -8, headYaw: 4 * sw };
    case "step": { const u = Math.sin(Math.PI * Math.min(1, k * 1.02)); return { ...STAND, ...HOLD, "L.hipPitch": 58 * u, "L.knee": 52 * u, "R.hipPitch": -8 * u, "R.knee": 6 * u, "L.shoulderPitch": -20 * u, "L.elbow": 26, torsoPitch: -3 * u, headPitch: -6 }; }
    case "catch": return { "L.shoulderPitch": 172 * k, "L.elbow": 6, "L.shoulderRoll": 2, ...HOLD, "L.hipPitch": 26 * k, "R.hipPitch": -20 * k, "L.knee": 24 * k, "R.knee": 12 * k, headPitch: -12 * k, rootY: -0.14 * k };
    case "place": return { ...walk(k < 0.5 ? t * 9 : 0), "L.shoulderPitch": 172 - 100 * k, "L.elbow": 6 + 20 * k, "L.shoulderRoll": 4, ...HOLD, torsoPitch: 14 * k };
    case "dust": return { ...STAND, "L.shoulderPitch": 60, "L.elbow": 86 + 14 * Math.sin(t * 17), "L.shoulderRoll": -14, "R.shoulderPitch": 58, "R.elbow": 92, "R.shoulderRoll": -8, headPitch: 6 };
    case "sad": return { ...STAND, ...HOLD, "R.shoulderPitch": 56, headPitch: 12, headYaw: -8, torsoPitch: 5, "L.shoulderPitch": 2, "L.elbow": 8 };
    case "fume": return { ...STAND, ...both(6 + 4 * k, 34 + 22 * k, 16 + 8 * k), "R.shoulderPitch": 18, headPitch: 14 - 8 * k, torsoPitch: 4, "L.hipPitch": 8, "R.hipPitch": -8, rootY: 0.02 * k * Math.sin(t * 40) };
    case "command": return { ...STAND, "R.shoulderPitch": 92 * k, "R.elbow": 4 + 30 * (1 - k), "R.shoulderRoll": 2, "L.shoulderPitch": -22 * k, "L.elbow": 40, "L.shoulderRoll": 22, torsoPitch: 12 * k, headPitch: -10 * k, "L.hipPitch": 24 * k, "R.hipPitch": -20 * k, "L.knee": 20 * k, "R.knee": 8 * k, rootY: -0.1 * k };
    case "lookup": return { ...STAND, ...HOLD, "L.shoulderPitch": 6, "L.elbow": 16, headPitch: -34, headYaw: 5 * sw, torsoPitch: -5 };
    case "startle": return { ...STAND, ...both(36, 74, 42), headPitch: -14, torsoPitch: -10, "L.hipPitch": 14, "L.knee": 16, rootY: 0.05 * Math.abs(Math.sin(t * 17)) };
    case "open": return { ...STAND, ...both(12, 10, 26 + 44 * k), headPitch: -10 * k, "L.hipRoll": 5, "R.hipRoll": 5 };
    case "hands": return { ...STAND, "L.shoulderPitch": 48, "L.elbow": 78 + 6 * k, "L.shoulderRoll": 12, "R.shoulderPitch": 48, "R.elbow": 78, "R.shoulderRoll": 12, headPitch: 18 - 20 * k, headYaw: 0 };
    case "me": return { ...STAND, "R.shoulderPitch": 50, "R.elbow": 122, "R.shoulderRoll": -22, "L.shoulderPitch": 10, "L.elbow": 26, "L.shoulderRoll": 18, headPitch: -3, headRoll: 6 * k };
    case "tap": return { ...STAND, ...both(8, 40, 26), "R.hipPitch": 14, "R.anklePitch": -12 - 14 * Math.max(0, Math.sin(t * 10)), headPitch: 26, torsoPitch: 6 };
    case "toss": return { ...STAND, "R.shoulderPitch": k < 0.45 ? 40 + 110 * k : 90 - 40 * k, "R.elbow": 90 - 70 * k, "R.shoulderRoll": 10, "L.shoulderPitch": 6, "L.elbow": 14, headYaw: 14, headPitch: 6 };
    case "crouch": return { ...both(-34 * k, 26, 16), "L.hipPitch": 62 * k, "R.hipPitch": 62 * k, "L.knee": 88 * k, "R.knee": 88 * k, torsoPitch: 26 * k, headPitch: -44 * k, rootY: -0.62 * k };
    case "fly": return { "R.shoulderPitch": 178, "R.elbow": 2, "R.shoulderRoll": 2, "L.shoulderPitch": -10, "L.elbow": 14, "L.shoulderRoll": 10, "L.hipPitch": 34, "L.knee": 64, "R.hipPitch": -8, "R.knee": 8, headPitch: -30 };
    case "brave": return { ...STAND, ...both(-4, 18, 16), headPitch: -16, "L.hipRoll": 5, "R.hipRoll": 5, torsoPitch: -3 };
    case "proud": return { ...STAND, "L.shoulderPitch": 22, "L.elbow": 92, "L.shoulderRoll": 34, ...HOLD, "R.shoulderPitch": 60, headPitch: -9 };
    case "point": return { ...STAND, "R.shoulderPitch": 30, "R.elbow": 84, "L.shoulderPitch": 74 * k, "L.elbow": 8, "L.shoulderRoll": -4, torsoPitch: 12 * k, headPitch: 14 * k };
    case "drop": return { ...both(168 * k, 8, 8), headPitch: -8, "L.hipPitch": 0, "R.hipPitch": 0, "L.hipRoll": 4, "R.hipRoll": 4 };
    case "sit": return { ...both(30, 54, 4), "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 80, "R.knee": 80, rootY: -0.5, headYaw: 6 * sw };
    case "cut": return { ...STAND, ...both(88, 58 + 10 * Math.sin(t * 15), -10), torsoPitch: 6, headPitch: 6 };
    case "handhold": return k > 0 ? { ...STAND, "R.shoulderPitch": 24, "R.elbow": 40, "R.shoulderRoll": 26, "L.shoulderPitch": 8, "L.elbow": 20, headYaw: -14 } : { ...STAND, "L.shoulderPitch": 24, "L.elbow": 40, "L.shoulderRoll": 26, "R.shoulderPitch": 8, "R.elbow": 20, headYaw: 14 };
    case "serve": { const q = Math.sin(t * 31); return { ...STAND, "R.shoulderPitch": 74 + 2 * q, "R.elbow": 20 + 4 * q, "R.shoulderRoll": -8, "L.shoulderPitch": 30, "L.elbow": 72 + 3 * q, headPitch: -8, headRoll: 1.5 * q, "L.knee": 6 + 4 * q, "R.knee": 6 - 4 * q }; }
    case "chat": return { ...STAND, "R.shoulderPitch": 34 + 14 * Math.sin(t * 5 + i), "R.elbow": 78, "R.shoulderRoll": 16, headYaw: 12 * sw, headPitch: 3 * Math.sin(t * 4 + i) };
    default: return { ...STAND, headYaw: 9 * sw };
  }
};

export function buildCast() {
  const g = new THREE.Group(), look = createSoft3D(), all = {} as Record<Who, Avatar15>, std = (c: string, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const add = (w: Who, a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; g.add(a.root); all[w] = a; };
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, p: V3, to: THREE.Object3D, r: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  const ink = new THREE.MeshBasicMaterial({ color: "#0b0b0b", side: THREE.BackSide }), inked = (geo: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, p: V3, r: V3 = [0, 0, 0], k = 1.05) => { const x = put(geo, m, p, to, r), o = new THREE.Mesh(geo, ink); o.scale.setScalar(k); x.add(o); return x; };
  const rb = (w: number, h: number, d: number, r = 0.05) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
  add("hero", person(2, "smile", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }));
  for (const w of PEOPLE) { const [k, d] = DEFS[w as Exclude<Who, "hero">]; add(w, person(k, "smile", d)); }
  const part = (w: Who) => all[w] as unknown as { head: THREE.Group; lean: THREE.Group; shoulder: Record<"L" | "R", THREE.Group>; elbow: Record<"L" | "R", THREE.Group>; knee: Record<"L" | "R", THREE.Group> };
  // the client's haircut stopped half way: one side of the skull is bare
  { const h = part("client").head; inked(new THREE.SphereGeometry(0.71, 36, 24, -Math.PI / 2 - 0.05, Math.PI + 0.1, 0, 1.75), new THREE.MeshToonMaterial({ color: "#d9a27c" }), h, [0.07, 0.72, -0.03], [0, Math.PI / 2, 0], 1.02); const cape = put(new THREE.CylinderGeometry(0.62, 1.55, 1.9, 34, 1, true), new THREE.MeshToonMaterial({ color: "#f4f8fa", side: THREE.DoubleSide }), [0, 0.95, 0.12], part("client").lean); cape.name = "cape"; }
  { const h = part("bride").head, v = put(new THREE.SphereGeometry(0.88, 34, 20, 0, Math.PI * 2, 0, 1.35), new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.5, side: THREE.DoubleSide, roughness: 0.9 }), [0, 0.68, -0.18], h); v.castShadow = false; for (let i = 0; i < 7; i++) put(new THREE.IcosahedronGeometry(0.13, 1), std(["#f7c948", "#f2a0b4"][i % 2], 0.6), [-0.6 + 0.2 * i, 1.24 - 0.35 * Math.abs(i / 3 - 1) ** 2, 0.38], h); }
  Object.values(all).forEach((a) => look.actor(a));

  // ---- the sixth suit at his size: night blue steel, light in its seams; the face stays free under the brow ----
  const plate = std("#2f4270", 0.28, 0.6), lite = new THREE.MeshStandardMaterial({ color: "#8fdcff", emissive: "#3fb8ff", emissiveIntensity: 2, roughness: 0.3 }), dark = std("#141a2e", 0.5, 0.4), worn: THREE.Group[] = [], wear = (to: THREE.Object3D) => { const q = new THREE.Group(); to.add(q); worn.push(q); return q; }, spike = (r: number, h: number) => new THREE.ConeGeometry(r, h, 4);
  { const a = part("hero"), h = wear(a.head); inked(new THREE.SphereGeometry(0.83, 40, 26, 0, Math.PI * 2, 0, 1.32), plate, h, [0, 0.68, -0.05], [-0.16, 0, 0]); inked(rb(1.66, 0.26, 0.42, 0.1), plate, h, [0, 1.12, 0.62], [0.12, 0, 0]); for (const s of [-1, 1]) { inked(rb(0.2, 0.86, 1.0, 0.09), plate, h, [s * 0.8, 0.5, -0.02]); inked(spike(0.2, 1.15), dark, h, [s * 0.92, 1.42, -0.02], [0, 0, -s * 0.62], 1.12); put(rb(0.4, 0.11, 0.08, 0.04), lite, [s * 0.34, 1.13, 0.84], h, [0.12, 0, s * 0.2]); } inked(spike(0.15, 0.8), dark, h, [0, 1.66, 0.2], [0.25, 0, 0], 1.12);
    const c = wear(a.lean); inked(rb(1.98, 1.36, 1.16, 0.18), plate, c, [0, 1.12, 0]); put(rb(0.18, 0.95, 0.08, 0.04), lite, [0, 1.14, 0.6], c); for (const s of [-1, 1]) put(rb(0.62, 0.09, 0.08, 0.03), lite, [s * 0.42, 1.36, 0.6], c, [0, 0, s * 0.35]); inked(rb(1.9, 0.32, 1.12, 0.1), dark, c, [0, 0.28, 0]);
    for (const s of ["L", "R"] as const) { const k = s === "L" ? 1 : -1, sh = wear(a.shoulder[s]); inked(rb(1.02, 0.52, 1.12, 0.18), plate, sh, [k * 0.1, 0.24, 0], [0, 0, -k * 0.22]); inked(spike(0.17, 0.72), dark, sh, [k * 0.36, 0.72, 0], [0, 0, -k * 0.5], 1.12); const f = wear(a.elbow[s]); inked(rb(0.88, 0.78, 0.9, 0.16), plate, f, [0, -0.62, 0]); put(rb(0.9, 0.09, 0.92, 0.03), lite, [0, -0.34, 0], f); const l = wear(a.knee[s]); inked(rb(1.0, 1.05, 1.02, 0.16), plate, l, [0, -0.36, 0.02]); put(rb(1.02, 0.09, 1.04, 0.03), lite, [0, 0.02, 0.02], l); } }

  // ---- the ice pop, the scissors, the cone the seller holds out ----
  const stickM = std("#e6c795", 0.7), popG = new THREE.Group(), stick = put(rb(0.13, 0.62, 0.07, 0.03), stickM, [0, 0.12, 0], popG), iceM = std("#ff5f7a", 0.22), ice = new THREE.Group(); { const m = std("#ffd24a", 0.22); inked(rb(0.5, 0.42, 0.26, 0.12), iceM, ice, [0, 0.24, 0], [0, 0, 0], 1.1); inked(rb(0.5, 0.42, 0.26, 0.12), m, ice, [0, 0.62, 0], [0, 0, 0], 1.1); ice.position.y = 0.3; popG.add(ice); } g.add(popG);
  const drips = Array.from({ length: 9 }, () => put(new THREE.SphereGeometry(0.075, 12, 9).scale(1, 1.5, 1), iceM, [0, 0, 0], g)), pud = put(new THREE.CircleGeometry(0.5, 26).rotateX(-Math.PI / 2), iceM, [0, 0, 0], g); void stick;
  const scis = new THREE.Group(); { const m = std("#c3c8cc", 0.2, 0.9); for (const s of [-1, 1]) { put(rb(0.06, 0.62, 0.03, 0.02), m, [s * 0.05, 0.32, 0], scis, [0, 0, s * 0.16]); put(new THREE.TorusGeometry(0.11, 0.03, 8, 18), std("#c8322d", 0.4), [-s * 0.1, -0.06, 0], scis); } g.add(scis); }
  const cone = new THREE.Group(); { put(new THREE.ConeGeometry(0.19, 0.62, 16).rotateX(Math.PI), std("#d9a45a", 0.8), [0, 0, 0], cone); inked(new THREE.SphereGeometry(0.24, 20, 14), std("#fff3d0", 0.5), cone, [0, 0.4, 0]); inked(new THREE.SphereGeometry(0.19, 20, 14), std("#f08aa8", 0.5), cone, [0, 0.7, 0]); g.add(cone); }

  // ---- the hen ----
  const H = new THREE.Group(), hw = new THREE.MeshToonMaterial({ color: "#fbf4e6" }), red = new THREE.MeshToonMaterial({ color: "#e0352b" }), org = new THREE.MeshToonMaterial({ color: "#f2a02c" }), hHead = new THREE.Group(), hWing: THREE.Mesh[] = [], hLeg: THREE.Group[] = []; { inked(rb(0.9, 0.82, 1.2, 0.3), hw, H, [0, 0.98, 0], [-0.12, 0, 0]); inked(rb(0.5, 0.7, 0.34, 0.14), hw, H, [0, 1.32, -0.62], [-0.5, 0, 0]); for (const s of [-1, 1]) { hWing.push(inked(rb(0.16, 0.5, 0.74, 0.08), new THREE.MeshToonMaterial({ color: "#eadcc0" }), H, [s * 0.5, 1.0, -0.04])); const l = new THREE.Group(); l.position.set(s * 0.22, 0.62, 0); H.add(l); hLeg.push(l); put(new THREE.CylinderGeometry(0.05, 0.05, 0.58, 8), org, [0, -0.3, 0], l); for (const q of [-0.5, 0, 0.5]) put(rb(0.08, 0.07, 0.34, 0.03), org, [Math.sin(q) * 0.14, -0.58, 0.14], l, [0, q, 0]); }
    hHead.position.set(0, 1.46, 0.46); H.add(hHead); inked(rb(0.5, 0.74, 0.48, 0.18), hw, hHead, [0, 0.2, 0]); for (let i = 0; i < 3; i++) put(new THREE.SphereGeometry(0.12 - 0.012 * i, 14, 10), red, [0, 0.62 + (i === 1 ? 0.05 : 0), 0.14 - i * 0.14], hHead); inked(new THREE.ConeGeometry(0.12, 0.3, 4).rotateX(Math.PI / 2), org, hHead, [0, 0.24, 0.36]); put(new THREE.SphereGeometry(0.09, 12, 9).scale(0.7, 1.3, 0.7), red, [0, 0.02, 0.26], hHead); for (const s of [-1, 1]) { put(new THREE.SphereGeometry(0.075, 14, 10), std("#0b0b0b", 0.2), [s * 0.235, 0.34, 0.14], hHead); put(rb(0.03, 0.045, 0.2, 0.01), std("#0b0b0b"), [s * 0.262, 0.44, 0.14], hHead, [0.35, 0, 0]); } }
  H.scale.setScalar(0.92); g.add(H);

  const hand = (w: Who, s: "L" | "R") => all[w].handAnchor(s).getWorldPosition(new THREE.Vector3()), V = new THREE.Vector3();
  const update = (t0: number, camera: THREE.Camera) => {
    const t = clock(t0); look.fill.value = 0.16 * dusk(t0);
    (["hero", ...PEOPLE] as Who[]).forEach((w, i) => { const a = all[w], p = placeOf(w, t0); a.root.visible = p.visible; if (!p.visible) return; a.setPose(poseOf(p, t, i)); face(a, p.face); a.root.rotation.set(p.tilt ?? 0, p.ry, p.roll ?? 0); a.root.position.set(...p.p); });
    { const on = wears(t0); worn.forEach((q) => (q.visible = on)); lite.emissiveIntensity = 0.7 + 3 * visor(t0) * (1 + 0.15 * Math.sin(t * 9)); (all.client.root.getObjectByName("cape") as THREE.Object3D).visible = placeOf("client", t0).pose === "sit"; }
    g.updateMatrixWorld(true);
    // the ice pop rides in his right hand, upright, a little toward the mouth when he licks
    { const s = pop(t0), p = placeOf("hero", t0), thrown = s.thrown, on = (s.on || thrown) && p.visible && p.pose !== "drop"; popG.visible = on; ice.visible = !s.stick && s.left > 0.03; if (on) { if (thrown) { const u = Math.min(1, (t - T.buang - 0.62) / (T.sampah - T.buang - 0.55)); V.copy(hand("hero", "R")); popG.position.set(V.x + (BIN[0] - V.x) * u, V.y + 5.2 * u * (1 - u) + (1.4 - V.y) * u, V.z + (BIN[2] - V.z) * u); popG.rotation.set(9 * u, 0, 7 * u); } else { popG.position.copy(hand("hero", "R")).add(V.set(0, 0.06, 0)); const k = p.pose === "lick" || p.pose === "stroll" ? p.k ?? 0 : 0; popG.rotation.set(0, p.ry, 0); popG.rotateX(0.18 - 0.5 * k); popG.rotateZ(0.12); } const q = 0.35 + 0.65 * s.left; ice.scale.set(0.7 + 0.3 * s.left, q, 0.75 + 0.25 * s.left); }
      const melt = t > T.tapi - 0.1 && t < T.akuCuma; drips.forEach((d, i) => { const u = ((t * 1.3 + i / 9) % 1); d.visible = melt && on && s.left < 0.96 && t < T.nah + 0.4; if (d.visible) d.position.set(popG.position.x + 0.13 * Math.sin(i * 2.1), popG.position.y + 0.25 - 2.9 * u * u, popG.position.z + 0.1 * Math.cos(i * 1.7)); }); pud.visible = t > T.tapi && t < T.terus; const q = 0.2 + 1.1 * sg(t, T.tapi, T.nah); pud.scale.set(q, 1, q * 0.8); if (melt) pud.userData.p = popG.position.clone(); const pp = pud.userData.p as THREE.Vector3 | undefined; pud.position.set(pp ? pp.x : -0.5, 0.09, pp ? pp.z : -2.8); }
    { const p = placeOf("barber", t0); scis.visible = p.visible && p.pose === "cut"; if (scis.visible) { scis.position.copy(hand("barber", "R")).add(V.set(0, 0.1, 0)); scis.rotation.set(0, p.ry, 1.2); scis.scale.setScalar(0.9); } }
    { const p = placeOf("seller", t0); cone.visible = p.visible; if (p.visible) { cone.position.copy(hand("seller", "R")).add(V.set(0, 0.3, 0)); cone.rotation.z = 0.05 * Math.sin(t * 31); } }
    { const h = hen(t0); H.visible = h.visible; H.position.set(h.p[0], h.p[1] + 0.12 * Math.max(0, h.lift) * (h.k > 0 && h.k < 1 ? 1 : 0), h.p[2]); H.rotation.y = h.ry; hHead.rotation.x = 1.5 * h.head; hHead.position.y = 1.46 - 0.5 * h.head; hHead.position.z = 0.46 + 0.28 * h.head; const st = h.k > 0 && h.k < 1; hLeg[1].rotation.x = st ? -1.15 * h.lift : 0; hLeg[1].position.y = 0.62 + (st ? 0.16 * h.lift : 0); hWing.forEach((x, i) => (x.rotation.z = (i ? 1 : -1) * (st ? 0.5 * h.lift : 0.04))); }
    look.update(camera);
  };
  return { g, update };
}
