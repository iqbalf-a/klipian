/* The cast, drawn for this video (B43, B70), on the Soft 3D actor finish (ink on the people only), and what they carry: the nail, the plate, the policeman's cap, the cilok
   in the air, the broom, the school books, the thief's sack. Everybody but the hero moves on `tau`, the world's clock, so a red light holds them mid-step. */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import type { Avatar15 } from "../../src/blocky/r15.ts";
import { face, person, PS, STAND, walk } from "../../src/blocky/kit.ts";
import { canvasTex } from "../../src/blocky/lowpoly.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { BEAT, CART, clock, dancing, ez, HATHERO, HIDUP, KIDS, lampAt, mood, NAIL, NAILHAND, PEOPLE, PLATE, placeOf, PV, sg, T, tau, type P, type V3, type Who } from "./cast.ts";
import { soft } from "./world.ts";

type Fit = CharacterDef["outfit"];
const tee = (c: string, legs: string, short = false, shoes = "#3a2a22"): Fit => ({ torso: { kind: "plain", color: c }, sleeves: { color: c, length: 0.35 }, legs: { color: legs, length: short ? 0.45 : 1, shoes } });
const uniform = (c: string, legs: string): Fit => ({ torso: { kind: "coat", color: c, trim: "#e3c24a" }, sleeves: { color: c, length: 0.45 }, legs: { color: legs, shoes: "#15161a" } });
const pupil = (skin: string, style: string, color: string, acc?: CharacterDef["accessories"]): Partial<CharacterDef> => ({ skin, hair: { style, color }, accessories: acc, outfit: { torso: { kind: "varsity", color: "#fdfaf0", strip: "#fdfaf0", trim: "#1f3f7a" }, sleeves: { color: "#fdfaf0", length: 0.35 }, legs: { color: "#27457f", length: 0.45, shoes: "#f0ede4" } } });
const DEFS: Record<Exclude<Who, "hero">, [number, Partial<CharacterDef>]> = {
  ibu: [301, { skin: "#d9a07a", hair: { style: "cepak", color: "#2a1a12" }, outfit: { torso: { kind: "stripes", color: "#e07a5f", color2: "#f7ddc8", bands: 4 }, sleeves: { color: "#e07a5f" }, legs: { color: "#7a3f4f", shoes: "#5a8f7a" } } }],
  wasis: [302, { skin: "#a86f4c", hair: { style: "cepak", color: "#cfcac2" }, accessories: [{ kind: "peci", color: "#1b1d24" }], outfit: { torso: { kind: "plaid", color: "#6f8f3f", color2: "#e9e2b8" }, sleeves: { color: "#6f8f3f", length: 0.45 }, legs: { color: "#7a5a3a", shoes: "#c9a15a" } } }],
  abang: [303, { skin: "#b9805a", hair: { style: "gondrong", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#d9483a" }], outfit: tee("#f2b233", "#46506b") }],
  beli: [304, { skin: "#e8b48c", hair: { style: "belah tengah", color: "#3a2416" }, outfit: { torso: { kind: "varsity", color: "#5b4a9a", strip: "#d9d2f2", trim: "#e8b52c" }, sleeves: { color: "#5b4a9a" }, legs: { color: "#3a3f4a", shoes: "#e9e4d6" } } }],
  pelayan: [305, { skin: "#c98f68", hair: { style: "runcing", color: "#1d1a1c" }, outfit: { torso: { kind: "coat", color: "#2c2f36", trim: "#f4f0e4" }, sleeves: { color: "#f4f0e4" }, legs: { color: "#1f2126", shoes: "#0f1013" } } }],
  suami: [306, { skin: "#d9a07a", hair: { style: "jambul", color: "#1d1a1c" }, outfit: tee("#7fb0a0", "#8a7a5a", true, "#3f6fb0") }],
  istri: [307, { skin: "#f0c8a0", hair: { style: "gondrong", color: "#5a2f1c" }, outfit: { torso: { kind: "plaid", color: "#c8385a", color2: "#f7d0c4" }, sleeves: { color: "#c8385a", length: 0.35 }, legs: { color: "#3a2f5a", shoes: "#e8b52c" } } }],
  maling: [308, { skin: "#c98f68", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "kupluk", color: "#2b2d35" }], outfit: { torso: { kind: "stripes", color: "#24262d", color2: "#ece8de", bands: 6 }, sleeves: { color: "#24262d" }, legs: { color: "#2f333d", shoes: "#8a3b2c" } } }],
  pol0: [309, { skin: "#a86f4c", hair: { style: "cepak", color: "#1d1a1c" }, outfit: uniform("#b7a27a", "#4a3d2c") }], pol1: [310, { skin: "#e8b48c", hair: { style: "cepak", color: "#3a2416" }, accessories: [{ kind: "kacamata", color: "#15161a" }], outfit: uniform("#b7a27a", "#4a3d2c") }],
  pol2: [311, { skin: "#b9805a", hair: { style: "cepak", color: "#1d1a1c" }, outfit: { torso: { kind: "varsity", color: "#cfe04a", strip: "#f4f6e4", trim: "#5a5f3a" }, sleeves: { color: "#b7a27a", length: 0.45 }, legs: { color: "#4a3d2c", shoes: "#15161a" } } }],
  k0: [312, pupil("#d9a07a", "mangkok", "#1d1a1c")], k1: [313, pupil("#a86f4c", "jambul", "#1d1a1c", [{ kind: "kacamata", color: "#c8322d" }])], k2: [314, pupil("#f0c8a0", "belah tengah", "#4a2a1a")], k3: [315, pupil("#c98f68", "runcing", "#2a1a12")], k4: [316, pupil("#e8b48c", "cepak", "#1d1a1c", [{ kind: "topi", color: "#27457f" }])],
  o0: [317, { skin: "#b9805a", hair: { style: "belah tengah", color: "#1d1a1c" }, outfit: tee("#d86f3f", "#3f4a5a") }], o1: [318, { skin: "#f0c8a0", hair: { style: "jambul", color: "#2a1a12" }, accessories: [{ kind: "kacamata", color: "#2b2d35" }], outfit: { torso: { kind: "coat", color: "#7d8fa8", trim: "#2b3a52" }, sleeves: { color: "#7d8fa8" }, legs: { color: "#2b3a52", shoes: "#4a2a1a" } } }],
  o2: [319, { skin: "#a86f4c", hair: { style: "runcing", color: "#1d1a1c" }, outfit: tee("#4fa05a", "#d9cfb4", true, "#c8322d") }], o3: [320, { skin: "#d9a07a", hair: { style: "gondrong", color: "#6a6a6a" }, accessories: [{ kind: "caping", color: "#cfa45a" }], outfit: tee("#a08ac0", "#5a4632") }],
};

export const poseOf = (p: P, t: number, i: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i), k = p.k ?? 0, ph = ((p.dist ?? 0) / 2.3) * Math.PI * 2, up = (a: number, b: number) => a + (b - a) * k;
  switch (p.pose) {
    case "walk": return { ...walk(ph), headYaw: 10 * Math.sin(t * 1.4 + i) };
    case "march": return { ...walk(ph), "L.shoulderPitch": 48, "L.elbow": 88, "L.shoulderRoll": -16, "R.shoulderPitch": 12, "R.elbow": 26, headPitch: -6, headYaw: 14 * Math.sin(i * 2.1) };
    case "stroll": return { ...walk(ph), headYaw: 34 * Math.sin(t * 2.3), "R.shoulderRoll": 14, headPitch: -4 };
    case "run": { const s = Math.sin(ph * 0.7), c = Math.cos(ph * 0.7); return { "L.shoulderPitch": 55 * s, "R.shoulderPitch": -55 * s, "L.elbow": 80, "R.elbow": 80, "L.hipPitch": 12 - 42 * s, "R.hipPitch": 12 + 42 * s, "L.knee": 18 + Math.max(0, -c) * 70, "R.knee": 18 + Math.max(0, c) * 70, torsoPitch: 9, headPitch: -8, rootY: 0.25 * Math.abs(c) }; }
    case "nail": return { ...walk(ph), "R.shoulderPitch": 34, "R.elbow": 50, "R.shoulderRoll": 26, headYaw: -30, headPitch: 8 };
    case "stretch": return { ...STAND, "L.shoulderPitch": 168, "R.shoulderPitch": 168, "L.elbow": 26 + 10 * sw, "R.elbow": 26 - 10 * sw, "L.shoulderRoll": 10, "R.shoulderRoll": 10, headRoll: 8 * Math.sin(t * 3), headPitch: -6 };
    case "peer": return { ...STAND, torsoPitch: 26, "L.hipPitch": 24, "R.hipPitch": 24, "L.shoulderPitch": 88, "L.elbow": 98, "L.shoulderRoll": 12, "R.shoulderPitch": 60, "R.elbow": 40 + 16 * Math.sin(t * 13), headPitch: -14, headYaw: 38 };
    case "poke": { const j = Math.max(0, Math.sin((t - T.burung - 0.35) * 5)); return { ...STAND, "L.shoulderPitch": 92 + 8 * j, "L.elbow": 34 - 30 * j, "L.shoulderRoll": 14, "R.shoulderPitch": 14, "R.elbow": 34, headPitch: -8, headYaw: 4, headRoll: 6 * sw }; }
    case "tap": { const j = Math.max(0, Math.sin((t - T.air) * 7)); return { ...STAND, torsoPitch: 12, "R.shoulderPitch": 58 + 12 * j, "R.elbow": 30 - 22 * j, "L.shoulderPitch": 30, "L.elbow": 80, headPitch: 8, headYaw: 20 }; }
    case "lookup": return { ...STAND, headPitch: -24, "R.shoulderPitch": 128, "R.elbow": 116, "R.shoulderRoll": -14, headYaw: 6 * sw };
    case "shade": return { ...STAND, "R.shoulderPitch": 118, "R.elbow": 96, "R.shoulderRoll": 4, "L.shoulderRoll": 22, "L.elbow": 88, "L.shoulderPitch": 20, headYaw: 46, headPitch: -6 };
    case "giggle": return { ...STAND, "L.shoulderPitch": 62, "L.elbow": 122, "L.shoulderRoll": -14, "R.shoulderPitch": 34, "R.elbow": 96, "R.shoulderRoll": -24, headPitch: 6, headYaw: 30, rootY: 0.06 * Math.abs(Math.sin(t * 11)) };
    case "point": return { ...STAND, "R.shoulderPitch": 112 + 5 * Math.sin(t * 9), "R.elbow": 5, "L.shoulderPitch": 34, "L.elbow": 98, "L.shoulderRoll": -24, headYaw: 40, headPitch: -8, rootY: 0.05 * Math.abs(Math.sin(t * 11)) };
    case "alarm": return { ...STAND, "L.shoulderPitch": 112, "R.shoulderPitch": 112, "L.elbow": 118, "R.elbow": 118, "L.shoulderRoll": -4, "R.shoulderRoll": -4, headPitch: 14, headYaw: -10, rootY: 0.05 * Math.abs(Math.sin(t * 12)) };
    case "pick": return { ...STAND, torsoPitch: 44, "L.hipPitch": 82, "R.hipPitch": 82, "L.knee": 74, "R.knee": 74, rootY: -0.5, "R.shoulderPitch": 74, "R.elbow": 8, "L.shoulderPitch": 28, "L.elbow": 60, headPitch: -12, headYaw: -12 };
    case "show": return { ...STAND, "R.shoulderPitch": 52, "R.elbow": 58, "R.shoulderRoll": 20, "L.shoulderPitch": 16, "L.elbow": 88, "L.shoulderRoll": 26, headYaw: -22, headRoll: 5 * sw };
    case "plate": return { ...STAND, "L.shoulderPitch": 92 - 26 * k, "R.shoulderPitch": 92 - 26 * k, "L.elbow": 26 + 34 * k, "R.elbow": 26 + 34 * k, "L.shoulderRoll": -12, "R.shoulderRoll": -12, headPitch: -6 + 8 * k, headYaw: -14, rootY: 0.2 * Math.sin(Math.PI * k) };
    case "lace": return { ...STAND, torsoPitch: 48, "L.hipPitch": 96, "R.hipPitch": 96, "L.knee": 92, "R.knee": 92, rootY: -0.66, "L.shoulderPitch": 72 + 14 * Math.sin(t * 24), "R.shoulderPitch": 72 - 14 * Math.sin(t * 24), "L.elbow": 22, "R.elbow": 22, "L.shoulderRoll": -10, "R.shoulderRoll": -10, headPitch: -22, headYaw: -20 };
    case "wave": return { ...STAND, "R.shoulderPitch": 152, "R.elbow": 30, "R.shoulderRoll": 18 + 18 * Math.sin(t * 9 + i), headRoll: 4 * sw };
    case "nailhold": return { ...STAND, "R.shoulderPitch": 30, "R.elbow": 52, "R.shoulderRoll": 30, "L.shoulderPitch": 24, "L.elbow": 40, headYaw: -6, headPitch: 2 };
    case "offend": return { ...STAND, "L.shoulderPitch": 54, "L.elbow": 118, "L.shoulderRoll": -16, "R.shoulderRoll": 46, "R.shoulderPitch": 30, "R.elbow": 86, headPitch: -8, headYaw: -4 + 12 * Math.sin(t * 15), rootY: 0.05 * Math.abs(Math.sin(t * 12)) };
    case "cross": return { ...STAND, "L.shoulderPitch": 48, "R.shoulderPitch": 48, "L.elbow": 102, "R.elbow": 102, "L.shoulderRoll": -34, "R.shoulderRoll": -34, "R.hipPitch": 9 * Math.max(0, Math.sin(t * 10)), headPitch: -6 * k, headYaw: 20 * k, rootY: 0.08 * Math.sin(Math.PI * k) };
    case "snack": return { ...STAND, "R.shoulderPitch": up(118, 62), "R.elbow": up(14, 118), "R.shoulderRoll": up(6, -14), "L.shoulderPitch": 22, "L.elbow": 86, "L.shoulderRoll": 24, headPitch: up(-14, 0) + (k > 0.95 ? 3 * Math.sin(t * 16) : 0), headYaw: 26 };
    case "hat": return { ...STAND, "R.shoulderPitch": 138 + 26 * Math.sin(Math.PI * k), "R.elbow": 4 + 84 * k, "R.shoulderRoll": 16 - 14 * k, "L.shoulderPitch": 18, "L.elbow": 84, "L.shoulderRoll": 28, headYaw: 30 + 14 * k, headRoll: k > 0.95 ? 7 * Math.sin(t * 6) : 0 };
    case "dance": { const b = (t / BEAT) * Math.PI, s = Math.sin(b + i * 0), c = Math.cos(b), j = 0.3 * Math.abs(Math.sin(b)), m = (k + 4) % 4; const L = { "L.hipPitch": 22 * Math.max(0, s), "R.hipPitch": 22 * Math.max(0, -s), "L.knee": 40 * Math.max(0, s), "R.knee": 40 * Math.max(0, -s), torsoRoll: 8 * s, headRoll: -10 * s, rootY: j };
      return m === 0 ? { ...L, "L.shoulderPitch": 140 + 30 * s, "R.shoulderPitch": 140 - 30 * s, "L.elbow": 50, "R.elbow": 50, "L.shoulderRoll": 16, "R.shoulderRoll": 16 } : m === 1 ? { ...L, "L.shoulderPitch": 60 + 50 * s, "R.shoulderPitch": 60 - 50 * s, "L.elbow": 88, "R.elbow": 88 } : m === 2 ? { ...L, "L.shoulderRoll": 78 + 22 * c, "R.shoulderRoll": 78 - 22 * c, "L.elbow": 70 + 30 * s, "R.elbow": 70 - 30 * s } : { ...L, "R.shoulderPitch": 165, "R.elbow": 12, "R.shoulderRoll": 14 * s, "L.shoulderRoll": 34, "L.elbow": 92, "L.shoulderPitch": 20 }; }
    case "chin": return { "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 24, "R.knee": 24, rootY: -1.05 * 1.0, "R.shoulderPitch": 62, "R.elbow": 122, "R.shoulderRoll": -12, "L.shoulderPitch": 40, "L.elbow": 78, "L.shoulderRoll": -22, headRoll: 12, headPitch: 4 + 2 * sw };
    case "lie": return { "L.shoulderPitch": 172, "R.shoulderPitch": 172, "L.elbow": 100, "R.elbow": 100, "L.shoulderRoll": 28, "R.shoulderRoll": 28, "L.hipPitch": 34, "L.knee": 62, headRoll: 5 * Math.sin(t * 2), headPitch: 6 };
    case "press": { const j = Math.max(0, Math.sin((t - T.pencet) * 22)); return { ...STAND, "R.shoulderPitch": 88, "R.elbow": 34 - 24 * j, "R.shoulderRoll": -8, "L.shoulderPitch": 26, "L.elbow": 86, "L.shoulderRoll": 26, headPitch: -4, headYaw: 34, torsoPitch: 6 * j }; }
    case "blow": return { ...STAND, torsoPitch: -8 + 16 * sg(t, T.tiup + 0.1, T.tiup + 0.3), headPitch: -26, "L.shoulderPitch": 104, "R.shoulderPitch": 104, "L.elbow": 98, "R.elbow": 98, "L.shoulderRoll": 6, "R.shoulderRoll": 6, headYaw: 20 };
    case "coax": return { ...STAND, "R.shoulderPitch": 142 + 10 * Math.sin(t * 9), "R.elbow": 18, "R.shoulderRoll": 4 + 10 * Math.sin(t * 9), "L.shoulderPitch": 28, "L.elbow": 92, "L.shoulderRoll": 26, headPitch: -16, headYaw: 26, headRoll: 7 * Math.sin(t * 5) };
    case "slump": return { ...STAND, torsoPitch: 10, "L.shoulderPitch": 12, "R.shoulderPitch": 12, "L.elbow": 6, "R.elbow": 6, headPitch: 10, headRoll: 5 * sw, rootY: -0.04 };
    case "smallwave": return { ...STAND, "R.shoulderPitch": up(20, 96), "R.elbow": up(30, 84), "R.shoulderRoll": 14 + 15 * k * Math.sin(t * 8), "L.shoulderPitch": 12, "L.elbow": 18, headYaw: 16, headRoll: 6 * k };
    case "lookdown": return { ...STAND, torsoPitch: 7 * k, headPitch: 26 * k, "L.shoulderPitch": 14, "R.shoulderPitch": 14, "L.shoulderRoll": 16 * k, "R.shoulderRoll": 16 * k, "L.elbow": 20, "R.elbow": 20, "R.hipPitch": 16 * Math.sin(Math.PI * (p.dist ?? 0)), "R.knee": 26 * Math.sin(Math.PI * (p.dist ?? 0)) };
    case "still": return { ...STAND };
    case "stiff": return { ...STAND, "L.shoulderRoll": 2, "R.shoulderRoll": 2, "L.elbow": 0, "R.elbow": 0, headPitch: -2 };
    case "cheer": return { ...STAND, "L.shoulderPitch": 160, "R.shoulderPitch": 160, "L.elbow": 18, "R.elbow": 18, "L.shoulderRoll": 16, "R.shoulderRoll": 16, rootY: 0.5 * Math.abs(Math.sin((t - T.hijau2) * 7)), headPitch: -8 };
    case "think": return { ...STAND, "R.shoulderPitch": 62, "R.elbow": 124, "R.shoulderRoll": -12, "L.shoulderPitch": 42, "L.elbow": 88, "L.shoulderRoll": -30, headRoll: 8, headPitch: -8, headYaw: 14 * Math.sin(t * 2) };
    case "me": return { ...STAND, "R.shoulderPitch": 50, "R.elbow": 122, "R.shoulderRoll": -22, "L.shoulderPitch": 22, "L.elbow": 44, "L.shoulderRoll": 24, headPitch: 2, rootY: 0.05 * Math.sin(Math.PI * Math.min(1, (t - T.cuma2) * 4)) };
    case "shy": return { ...STAND, "R.shoulderPitch": 144, "R.elbow": 116, "R.shoulderRoll": 12, "L.shoulderPitch": 10, "L.elbow": 24, headRoll: 9 + 3 * Math.sin(t * 4), headYaw: 26 };
    case "ready": return { ...STAND, "L.shoulderPitch": 28, "R.shoulderPitch": 28, "L.shoulderRoll": 32, "R.shoulderRoll": 32, "L.elbow": 90, "R.elbow": 90, headPitch: -8, rootY: 0.1 * Math.abs(Math.sin(t * 5)) };
    // ---- the city's people: t is the world's clock ----
    case "sweep": return { ...STAND, torsoPitch: 10, "L.shoulderPitch": 62 + 16 * Math.sin(t * 5), "R.shoulderPitch": 44 + 16 * Math.sin(t * 5), "L.elbow": 34, "R.elbow": 56, "L.shoulderRoll": -16, "R.shoulderRoll": -6, headPitch: 8 };
    case "accuse": return { ...STAND, "R.shoulderPitch": 88 + 6 * Math.sin(t * 11), "R.elbow": 6, "R.shoulderRoll": -6, "L.shoulderRoll": 40, "L.shoulderPitch": 24, "L.elbow": 90, torsoPitch: 7, headYaw: 8, rootY: 0.06 * Math.abs(Math.sin(t * 11)) };
    case "lean": return { ...STAND, torsoPitch: 17, "L.shoulderPitch": 26, "R.shoulderPitch": 26, "L.elbow": 60, "R.elbow": 60, headPitch: 2, headYaw: 6 };
    case "shoe": return { ...STAND, "R.hipPitch": 74, "R.knee": 60, "R.shoulderPitch": 42, "R.elbow": 24, "L.shoulderPitch": 34, "L.shoulderRoll": 44, "L.elbow": 24, headPitch: 20, headYaw: 8, torsoPitch: 6, headRoll: 3 * Math.sin(t * 8) };
    case "thanks": return { ...STAND, "L.shoulderPitch": 62, "R.shoulderPitch": 62, "L.elbow": 102, "R.elbow": 102, "L.shoulderRoll": -28, "R.shoulderRoll": -28, torsoPitch: 6 + 6 * Math.max(0, Math.sin(t * 4)), headYaw: 6, headRoll: 5 };
    case "stepnail": return { ...STAND, torsoPitch: 4, "L.hipPitch": 44, "L.knee": 34, "R.hipPitch": -14, "R.knee": 6, "L.shoulderPitch": -26, "R.shoulderPitch": 38, "L.elbow": 24, "R.elbow": 34, headPitch: -8, headYaw: 18, rootY: 0.06 };
    case "toss": return { ...STAND, "R.shoulderPitch": 122 + 26 * Math.sin(t * 6 + 1), "R.elbow": 30, "L.shoulderPitch": 66, "L.elbow": 62, headPitch: -14, headYaw: 8 };
    case "puzzle": return { ...STAND, "R.shoulderPitch": 86, "R.elbow": 62, "L.shoulderPitch": 146, "L.elbow": 112, "L.shoulderRoll": 10, headPitch: 2, headRoll: 10 * Math.sin(t * 2.2) };
    case "bowl": return { ...STAND, "L.shoulderPitch": 72, "R.shoulderPitch": 72, "L.elbow": 44, "R.elbow": 44, "L.shoulderRoll": -14, "R.shoulderRoll": -14, headPitch: -16 };
    case "trip": return { torsoPitch: 30, "L.hipPitch": 62, "L.knee": 40, "R.hipPitch": -30, "R.knee": 20, "L.shoulderPitch": 104, "R.shoulderPitch": 122, "L.elbow": 14, "R.elbow": 10, "L.shoulderRoll": 16, "R.shoulderRoll": 10, headPitch: -24, rootY: 0.02 };
    case "guilty": return { ...STAND, "L.shoulderPitch": 30, "R.shoulderPitch": 30, "L.elbow": 62, "R.elbow": 62, "L.shoulderRoll": -28, "R.shoulderRoll": -28, headPitch: 8, headYaw: 24, rootY: -0.04 };
    case "scold": return { ...STAND, "R.shoulderPitch": 92 + 14 * Math.sin(t * 13), "R.elbow": 30 + 18 * Math.sin(t * 13), "R.shoulderRoll": 22, "L.shoulderRoll": 40, "L.shoulderPitch": 24, "L.elbow": 92, torsoPitch: 7, headYaw: -8, headPitch: -3 };
    case "climb": return { "L.shoulderPitch": 76, "R.shoulderPitch": 62, "L.elbow": 22, "R.elbow": 44, "L.shoulderRoll": 26, "R.shoulderRoll": 26, "L.hipPitch": 96, "L.knee": 84, "R.hipPitch": -10, "R.knee": 26, headYaw: 16, headPitch: 8, torsoPitch: 18, rootY: -0.5 };
    case "grab": return { ...STAND, "L.shoulderPitch": 148, "R.shoulderPitch": 148, "L.elbow": 16, "R.elbow": 16, headPitch: -18, "L.shoulderRoll": 8, "R.shoulderRoll": 8, rootY: 0.03 };
    case "traffic": return { ...STAND, "R.shoulderPitch": 90, "R.elbow": 4 + 74 * Math.max(0, Math.sin(t * 2.6)), "L.shoulderRoll": 86, "L.elbow": 6, headYaw: 12 * Math.sin(t * 1.3) };
    case "pray": return { ...STAND, "L.shoulderPitch": 66, "R.shoulderPitch": 66, "L.elbow": 104, "R.elbow": 104, "L.shoulderRoll": -30, "R.shoulderRoll": -30, headPitch: -14 + 4 * Math.sin(t * 5 + i), rootY: 0.04 * Math.abs(Math.sin(t * 5 + i)) };
    default: return { ...STAND, headYaw: 9 * sw };
  }
};

const HIP = 2.24 * PS;
export function buildCast() {
  const g = new THREE.Group(), look = createSoft3D(), all = {} as Record<Who, Avatar15>, std = (c: string, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const add = (w: Who, a: Avatar15) => { a.root.scale.setScalar(PS); a.root.rotation.order = "YXZ"; g.add(a.root); all[w] = a; };
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, p: V3, to: THREE.Object3D, r: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  const ink = new THREE.MeshBasicMaterial({ color: "#0b0b0b", side: THREE.BackSide }), inked = (geo: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, p: V3, k = 1.045) => { const x = put(geo, m, p, to), o = new THREE.Mesh(geo, ink); o.scale.setScalar(k); x.add(o); return x; };
  add("hero", person(2, "smile", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }));
  for (const w of PEOPLE) { const [k, d] = DEFS[w as Exclude<Who, "hero">]; add(w, person(k, "smile", d)); }
  const headOf = (w: Who) => (all[w] as unknown as { head: THREE.Group }).head;
  // Ibu's sage headscarf: a hood open at the face and a cape over the shoulders
  { const h = headOf("ibu"), cloth = new THREE.MeshToonMaterial({ color: "#6fa08a", side: THREE.DoubleSide }); h.children[1].visible = false; inked(new THREE.SphereGeometry(0.78, 48, 32, Math.PI / 2 + 0.86, Math.PI * 2 - 1.72, 0, 2.35), cloth, h, [0, 0.62, -0.03]); put(new THREE.TorusGeometry(0.61, 0.07, 10, 40), cloth, [0, 0.66, 0.42], h).scale.set(0.98, 1.05, 1); put(new THREE.SphereGeometry(0.79, 40, 12, 0, Math.PI * 2, 0, 0.62), cloth, [0, 0.62, -0.03], h); inked(new THREE.CylinderGeometry(0.62, 1.12, 0.72, 40, 1, true), cloth, h, [0, -0.12, 0]); }
  // the hero's big toe, out through a hole in his shoe: it is the story's last thing to stop
  const toes = (["R"] as const).map((s) => { const a = (all.hero as unknown as { ankle: Record<string, THREE.Group> }).ankle[s], q = new THREE.Group(); a.add(q); inked(new THREE.SphereGeometry(0.2, 24, 18), new THREE.MeshToonMaterial({ color: BASE.skin }), q, [0, 0, 0], 1.12).scale.set(0.95, 0.85, 1.25); put(new RoundedBoxGeometry(0.2, 0.05, 0.17, 2, 0.02), std("#fbe6d6", 0.3), [0, 0.15, 0.12], q, [0.25, 0, 0]); return q; });
  // the police caps
  const capOf = () => { const c = new THREE.Group(), cloth = std("#4a3d2c", 0.7), dark = std("#17181c", 0.25); inked(new THREE.CylinderGeometry(0.98, 0.78, 0.36, 40), cloth, c, [0, 0.36, -0.02], 1.04); put(new THREE.CylinderGeometry(0.77, 0.77, 0.26, 40), std("#e3c24a", 0.4, 0.4), [0, 0.1, -0.02], c); const v = put(new THREE.CylinderGeometry(0.82, 0.86, 0.07, 32, 1, false, -1.05, 2.1), dark, [0, 0.0, 0.16], c); v.rotation.x = 0.22; put(new THREE.CylinderGeometry(0.17, 0.17, 0.06, 6), std("#f0d060", 0.25, 0.8), [0, 0.36, 0.9], c, [Math.PI / 2 - 0.2, 0, 0]); return c; };
  for (const w of ["pol0", "pol1"] as Who[]) { const c = capOf(); c.position.y = 1.2; headOf(w).add(c); } const cap = capOf(); g.add(cap);
  Object.values(all).forEach((a) => look.actor(a));

  // ---- what they carry ----
  const steel = std("#c3c8cc", 0.25, 0.85), white = std("#f7f4ec", 0.18), nail = new THREE.Group(); put(new THREE.CylinderGeometry(0.06, 0.045, 0.62, 12), steel, [0, 0.31, 0], nail); put(new THREE.ConeGeometry(0.05, 0.2, 12), steel, [0, 0.72, 0], nail); put(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 18), steel, [0, 0.02, 0], nail); g.add(nail);
  const plate = new THREE.Group(); put(new THREE.LatheGeometry([[0, 0], [0.42, 0.01], [0.62, 0.11], [0.74, 0.14], [0.74, 0.18], [0.6, 0.15], [0.4, 0.05], [0, 0.045]].map(([x, y]) => new THREE.Vector2(x, y)), 40), white, [0, 0, 0], plate); put(new THREE.TorusGeometry(0.66, 0.018, 8, 40), std("#2f6fb0", 0.3), [0, 0.165, 0], plate, [Math.PI / 2, 0, 0]); g.add(plate); const food = [0, 1, 2, 3].map((i) => put(new RoundedBoxGeometry(0.3, 0.2, 0.24, 2, 0.06), std(["#c8783a", "#7fa04a", "#e8c26a", "#c8483a"][i], 0.8), [0, 0, 0], g));
  const ballG = new THREE.SphereGeometry(0.2, 24, 16), ballM = std("#d9b48c", 0.35), tofuG = new RoundedBoxGeometry(0.34, 0.28, 0.34, 3, 0.05), tofuM = std("#f3dc9a", 0.6); const balls = Array.from({ length: 6 }, () => ({ b: put(ballG, ballM, [0, 0, 0], g), c: put(tofuG, tofuM, [0, 0, 0], g) }));
  const bite = put(ballG, ballM, [0, 0, 0], g), biteC = put(tofuG, tofuM, [0, 0, 0], g), stick = put(new THREE.CylinderGeometry(0.018, 0.018, 1.0, 6), std("#b98a4a", 0.8), [0, 0, 0], g), bowl = new THREE.Group(); put(new THREE.LatheGeometry([[0, 0], [0.22, 0], [0.5, 0.36], [0.46, 0.36], [0.2, 0.06], [0, 0.06]].map(([x, y]) => new THREE.Vector2(x, y)), 28), std("#e9efe9", 0.2), [0, 0, 0], bowl); g.add(bowl);
  const broom = new THREE.Group(); put(new THREE.CylinderGeometry(0.04, 0.04, 2.9, 8), std("#b98a4a", 0.7), [0, 0.4, 0], broom); put(new THREE.CylinderGeometry(0.1, 0.34, 0.8, 14), std("#8a6232", 0.95), [0, -1.35, 0], broom); g.add(broom);
  const sack = new THREE.Group(); inked(new THREE.SphereGeometry(0.62, 28, 20), std("#8a7a5a", 0.95), sack, [0, 0, 0], 1.04).scale.set(1, 1.05, 0.9); put(new THREE.CylinderGeometry(0.12, 0.26, 0.3, 14), std("#8a7a5a", 0.95), [0, 0.72, 0], sack); g.add(sack);
  const books = KIDS.map((_, i) => put(new RoundedBoxGeometry(0.5, 0.62, 0.12, 2, 0.02), std(["#d9483a", "#3f8fb8", "#e8b52c", "#5a9a5a", "#a05ab0"][i], 0.6), [0, 0, 0], g));
  const laceG = [-1, 1].map((s) => new THREE.TubeGeometry(new THREE.CatmullRomCurve3([[0, 0.3, 0], [s * 0.2, 0.34, 0.16], [s * 0.44, 0.08, 0.3], [s * 0.7, 0.03, 0.2]].map((q) => new THREE.Vector3(...(q as V3)))), 14, 0.035, 6)), bowG = [-1, 1].map((s) => new THREE.TorusGeometry(0.13, 0.034, 8, 18).translate(s * 0.14, 0.36, 0.1)), laceM = std("#e8322a", 0.6);
  const laces = KIDS.map(() => ([-0.27, 0.27] as const).map((x) => { const q = new THREE.Group(), open = new THREE.Group(), bow = new THREE.Group(); laceG.forEach((l) => put(l, laceM, [0, 0, 0], open)); bowG.forEach((l) => put(l, laceM, [0, 0, 0], bow)); q.add(open, bow); g.add(q); q.userData = { open, bow, x }; return q; }));
  const zzz = [0, 1, 2].map(() => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ transparent: true, depthWrite: false, map: canvasTex(128, 128, (c) => { c.font = "900 104px Outfit, Arial Black"; c.textAlign = "center"; c.textBaseline = "middle"; c.lineWidth = 16; c.strokeStyle = "#1a1410"; c.fillStyle = "#fff"; c.strokeText("Z", 64, 68); c.fillText("Z", 64, 68); }) })); g.add(m); soft.push(m); return m; });

  const hand = (w: Who, s: "L" | "R") => all[w].handAnchor(s).getWorldPosition(new THREE.Vector3()), V = new THREE.Vector3(), up = (o: THREE.Object3D, v: V3) => o.position.add(V.set(...v));
  const crown = (w: Who) => headOf(w).localToWorld(new THREE.Vector3(0, 1.2, 0));
  const update = (t0: number, camera: THREE.Camera) => {
    const t = clock(t0), w0 = 60 + tau(t0), d = dancing(t0), red = lampAt(t0) === "red", sore = mood(t0) === "sore"; look.fill.value = sore ? 0.16 : 0;
    (["hero", ...PEOPLE] as Who[]).forEach((w, i) => {
      const a = all[w], p = placeOf(w, t0); a.root.visible = p.visible; if (!p.visible) return;
      const ps = poseOf(p, w === "hero" ? t : d >= 0 ? d : w0, p.pose === "dance" ? 0 : i); if (p.pose === "dance") ps.rootY = 0.3 * Math.abs(Math.sin(((w === "hero" ? t : d) / BEAT) * Math.PI)); a.setPose(ps); face(a, p.face);
      const th = p.pose === "lie" ? -Math.PI / 2 : 0; a.root.rotation.set(th, p.ry, 0); a.root.position.set(p.p[0], th ? 0.3 : p.p[1], p.p[2]);
    });
    toes.forEach((q) => { q.position.set(-0.12, 0.02, 0.62); q.rotation.x = t > T.nunduk && t < T.diam ? -0.22 + 0.3 * Math.sin(t * 9) * (t > T.jempol ? 1 : 0) : -0.12; });
    g.updateMatrixWorld(true);
    // the nail: on the ground under Pak Wasis's foot, then in the hero's hand
    const held = NAILHAND(t0); nail.visible = held || (t >= T.wasis - 0.15 && t < T.geser + 0.45) || (t >= T.paku2 - 0.15 && t < T.paku2 + 0.75); if (held) { nail.position.copy(hand("hero", "R")); up(nail, [0, 0.02, 0]); nail.rotation.set(0.15, 0, -0.2); nail.scale.setScalar(1.05); } else { nail.position.set(NAIL[0] - 0.02, PV, NAIL[2] - 0.16); nail.rotation.set(0, 0, 0); nail.scale.setScalar(0.62); }
    // the plate: in the air with its food, then caught
    const caught = t >= T.tangkap + 0.12; plate.visible = t >= T.ada - 0.15 && t < T.tali - 0.1; food.forEach((f) => (f.visible = plate.visible)); if (plate.visible) { const u = sg(t, T.tangkap, T.tangkap + 0.2); if (caught) { plate.position.copy(hand("hero", "L")).add(hand("hero", "R")).multiplyScalar(0.5); up(plate, [0.12, 0.05, -0.12]); } else plate.position.set(...PLATE); plate.rotation.set(0.5 * (1 - u), 0, 0.42 * (1 - u)); food.forEach((f, i) => { const a = i * 1.7; f.position.copy(plate.position); if (u < 1) up(f, [(0.25 + 0.2 * i) * Math.cos(a) * (1 - u * 0.5), 0.2 + (0.35 + 0.2 * i) * (1 - u), 0.4 * Math.sin(a)]); else up(f, [0.26 * Math.cos(a), 0.17, 0.26 * Math.sin(a)]); f.rotation.set(i * (1 - u), i * 2, i * 0.7 * (1 - u)); }); }
    // the cilok: an arc from the pan to the buyer's bowl; from the seller's strike on it is eaten, then it is tofu
    const eat = t >= T.makan && t < T.hijau2, isTofu = t >= T.tahu - 0.15 && t < T.besok - 0.2, a0: V3 = [CART[0] + 1.15, 2.9, CART[2] - 0.2], b0: V3 = [CART[0] - 1.3, 2.1, CART[2] + 0.55], gone = t >= T.makan + 0.2 && t < T.tahu - 0.15 ? Math.min(6, 1 + Math.floor((t - T.makan - 0.2) / 0.55)) : 0;
    balls.forEach(({ b, c }, i) => { const u = ((((w0 + (d >= 0 ? d : 0)) * 0.55 + 0.02 + i / 6) % 1) + 1) % 1, on = !(sore && i < gone); b.visible = on && !isTofu; c.visible = isTofu; for (const o of [b, c]) { o.position.set(a0[0] + (b0[0] - a0[0]) * u, a0[1] + (b0[1] - a0[1]) * u + 9.4 * u * (1 - u), a0[2] + (b0[2] - a0[2]) * u); o.rotation.set(w0 * 4 + i, w0 * 3, i); } }); void eat; void red;
    { const p = placeOf("hero", t0), on = p.pose === "snack" || p.pose === "coax", k = p.k ?? 0, tofu = t > T.cilok2 - 0.2 && t < T.terus; stick.visible = on; bite.visible = on && !tofu && (p.pose === "coax" || k < 0.9); biteC.visible = on && tofu && k > 0.02; if (on) { const h = hand("hero", "R"); stick.position.copy(h); up(stick, [0, 0.4, 0]); stick.rotation.set(0.2, 0, -0.15); for (const o of [bite, biteC]) { o.position.copy(stick.position); up(o, [0.07, 0.42, 0.08]); } } }
    bowl.position.copy(hand("beli", "L")).add(hand("beli", "R")).multiplyScalar(0.5); bowl.visible = placeOf("beli", t0).visible && d < 0; up(bowl, [0.1, 0, 0]);
    // the cap: on the policeman, in the air between two heads, or on the hero
    { const p = placeOf("hero", t0), k = p.pose === "hat" ? p.k ?? 0 : HATHERO(t0) ? 1 : 0, A = crown("pol2"), B = crown("hero"), hp = headOf(k > 0.5 ? "hero" : "pol2"); cap.position.copy(A).lerp(B, k); cap.position.y += 0.42 * Math.sin(Math.PI * k); hp.getWorldQuaternion(cap.quaternion); cap.scale.setScalar(PS * 1.25); cap.visible = k > 0.5 ? p.visible : placeOf("pol2", t0).visible; }
    { const p = placeOf("ibu", t0); broom.visible = p.visible && p.pose === "sweep"; if (broom.visible) { const l = hand("ibu", "L"), r = hand("ibu", "R"); broom.position.copy(l).lerp(r, 0.35); broom.position.y = 1.85; up(broom, [0, 0, 0.1]); broom.rotation.set(0.28, 0, 0.18 * Math.sin(w0 * 5)); } }
    { const p = placeOf("maling", t0); sack.visible = p.visible; if (p.visible) sack.position.set(p.p[0] - 1.0, p.p[1] + 1.55, p.p[2] - 0.5); }
    KIDS.forEach((w, i) => { const p = placeOf(w, t0), march = p.visible && p.pose === "march"; books[i].visible = march; if (march) { books[i].position.copy(hand(w, "L")); up(books[i], [0, 0.12, 0.05]); books[i].rotation.set(0, p.ry, 0.2); }
      const done = t >= T.tali + 0.2 + 0.46 * i && t < T.kalau; for (const q of laces[i]) { const x = q.userData.x as number; q.visible = march; if (!march) continue; (q.userData.open as THREE.Group).visible = !done; (q.userData.bow as THREE.Group).visible = done; const f = (all[w] as unknown as { ankle: Record<string, THREE.Group> }).ankle[x < 0 ? "R" : "L"]; f.getWorldPosition(q.position); f.getWorldQuaternion(q.quaternion); q.scale.setScalar(0.7); up(q, [-0.18, -0.12, 0]); } });
    zzz.forEach((z, i) => { const on = t >= T.duajam && t < T.masih - 0.1, u = (((t * 0.6 + i / 3) % 1) + 1) % 1; z.visible = on; if (!on) return; const h = headOf("hero").getWorldPosition(V); z.position.set(h.x + 0.6 + 0.6 * u, h.y + 0.5 + 1.4 * u, h.z - 0.3 - 0.5 * u); z.scale.setScalar(0.35 + 0.5 * u); z.material.opacity = 1 - u * u; });
    look.update(camera); void HIP; void HIDUP; void ez;
  };
  return { g, update };
}
