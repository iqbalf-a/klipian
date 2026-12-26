/* The cast, drawn for this video (B43, B70), on the Soft 3D actor finish (ink on the people only), and what they hold: the clothes pegs, the list of forty houses, the identity
   card, the mattress, the sack of pepper, the feather, the bouquet, the beach chair; and the two noses this story is about (nobody else needs one). */
import * as THREE from "three";
import { RoundedBoxGeometry } from "three/examples/jsm/geometries/RoundedBoxGeometry.js";
import { FACES, type Avatar15 } from "../../src/blocky/r15.ts";
import { face, person, PS, STAND, walk } from "../../src/blocky/kit.ts";
import { canvasTex, hash } from "../../src/blocky/lowpoly.ts";
import { createSoft3D } from "../../src/blocky/soft3d.ts";
import type { CharacterDef } from "../../src/blocky/types.ts";
import { BASE } from "../../src/BlockyBase.tsx";
import { adikPeg, clock, dark, heroPeg, itch, pegged, PEOPLE, placeOf, PV, sg, T, TCHI, type P, type V3, type Who } from "./cast.ts";

// the faces a held-in sneeze needs and the kit does not have, in the kit's own flat black language (ovals, arcs, no outline)
{ const ink = "#0b0b0b", X = [0.405, 0.595], oval = (g: CanvasRenderingContext2D, S: number, x: number, y: number, rx: number, ry: number, c = ink) => { g.fillStyle = c; g.beginPath(); g.ellipse(x * S, y * S, rx * S, ry * S, 0, 0, Math.PI * 2); g.fill(); }, line = (g: CanvasRenderingContext2D, S: number, w: number, q: number[]) => { g.strokeStyle = ink; g.lineWidth = w * S; g.lineCap = g.lineJoin = "round"; g.beginPath(); for (let i = 0; i < q.length; i += 2) g.lineTo(q[i] * S, q[i + 1] * S); g.stroke(); }, arc = (g: CanvasRenderingContext2D, S: number, w: number, x: number, y: number, rx: number, ry: number, a: number, b: number) => { g.strokeStyle = ink; g.lineWidth = w * S; g.lineCap = "round"; g.beginPath(); g.ellipse(x * S, y * S, rx * S, ry * S, 0, a * Math.PI, b * Math.PI); g.stroke(); };
  const mouth = (g: CanvasRenderingContext2D, S: number, y: number, rx: number, ry: number) => { oval(g, S, 0.5, y, rx, ry); g.save(); g.clip(); oval(g, S, 0.5, y + ry, rx * 0.75, ry * 0.6, "#e0657a"); g.restore(); }, look = (g: CanvasRenderingContext2D, S: number, d = 0) => X.forEach((x) => oval(g, S, x + d * 0.05, 0.28, 0.03, 0.07)), worry = (g: CanvasRenderingContext2D, S: number) => { line(g, S, 0.035, [0.45, 0.13, 0.35, 0.18]); line(g, S, 0.035, [0.55, 0.13, 0.65, 0.18]); };
  Object.assign(FACES, {
    ngomong: (g, S, d = 0) => { look(g, S, d); mouth(g, S, 0.7, 0.075, 0.07); }, datar: (g, S, d = 0) => { look(g, S, d); line(g, S, 0.05, [0.4, 0.71, 0.6, 0.71]); },
    bangga: (g, S) => { X.forEach((x) => oval(g, S, x, 0.3, 0.03, 0.045)); line(g, S, 0.04, [0.345, 0.235, 0.46, 0.235]); line(g, S, 0.04, [0.54, 0.235, 0.655, 0.235]); arc(g, S, 0.05, 0.53, 0.62, 0.12, 0.1, 0.02, 0.8); },
    cemas: (g, S, d = 0) => { look(g, S, d); worry(g, S); line(g, S, 0.045, Array.from({ length: 13 }, (_, i) => [0.38 + 0.02 * i, 0.71 + 0.025 * Math.sin((i / 12) * Math.PI * 4)]).flat()); },
    // holding it in: eyes squeezed to > <, cheeks full, lips pressed
    tahan: (g, S) => { line(g, S, 0.04, [0.345, 0.22, 0.45, 0.285, 0.345, 0.35]); line(g, S, 0.04, [0.655, 0.22, 0.55, 0.285, 0.655, 0.35]); for (const x of [0.29, 0.71]) oval(g, S, x, 0.62, 0.06, 0.055, "rgba(232,72,60,.5)"); line(g, S, 0.05, [0.43, 0.72, 0.465, 0.705, 0.5, 0.72, 0.535, 0.705, 0.57, 0.72]); },
    // the breath in: eyes shut tight upward, the mouth round
    ngangak: (g, S) => { for (const x of X) arc(g, S, 0.04, x, 0.26, 0.05, 0.045, 0.1, 0.9); worry(g, S); mouth(g, S, 0.72, 0.085, 0.11); },
    // the sneeze and the scream: everything open below, everything shut above
    teriak: (g, S) => { line(g, S, 0.042, [0.345, 0.2, 0.45, 0.265, 0.345, 0.33]); line(g, S, 0.042, [0.655, 0.2, 0.55, 0.265, 0.655, 0.33]); mouth(g, S, 0.7, 0.15, 0.17); },
  } satisfies typeof FACES); }

type Fit = CharacterDef["outfit"];
const tee = (c: string, legs: string, short = false, shoes = "#3a2a22"): Fit => ({ torso: { kind: "plain", color: c }, sleeves: { color: c, length: 0.35 }, legs: { color: legs, length: short ? 0.45 : 1, shoes } });
const stripe = (c: string, c2: string, legs: string, bands = 5): Fit => ({ torso: { kind: "stripes", color: c, color2: c2, bands }, sleeves: { color: c }, legs: { color: legs, shoes: "#e9e4d6" } });
const plaid = (c: string, c2: string, legs: string): Fit => ({ torso: { kind: "plaid", color: c, color2: c2 }, sleeves: { color: c, length: 0.45 }, legs: { color: legs, shoes: "#4a3426" } });
const coat = (c: string, trim: string, legs: string): Fit => ({ torso: { kind: "coat", color: c, trim }, sleeves: { color: c }, legs: { color: legs, shoes: "#1a1b20" } });
const DEFS: Record<Exclude<Who, "hero">, [number, Partial<CharacterDef>]> = {
  ibu: [401, { skin: "#d9a07a", hair: { style: "cepak", color: "#2a1a12" }, outfit: plaid("#3f7f9a", "#e9f0ea", "#2f4a5a") }],
  adik: [402, { skin: "#e8b48c", hair: { style: "mangkok", color: "#241712" }, outfit: stripe("#5fae5a", "#f4f0e0", "#3a5f9a", 4) }],
  kakak: [403, { skin: "#d9a07a", hair: { style: "belah tengah", color: "#1d1a1c" }, outfit: tee("#8a4fa8", "#3a3f4a", true, "#e07a24") }],
  rt: [404, { skin: "#a86f4c", hair: { style: "cepak", color: "#b8b3aa" }, accessories: [{ kind: "peci", color: "#14161c" }], outfit: coat("#c9a86a", "#6b4a2a", "#4a3d2c") }],
  bapak: [405, { skin: "#c98f68", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "kacamata", color: "#1a1b20" }], outfit: stripe("#d9483a", "#f7e6d0", "#2b3a52", 6) }],
  sate: [406, { skin: "#b9805a", hair: { style: "runcing", color: "#1d1a1c" }, accessories: [{ kind: "topi", color: "#2f6b57" }], outfit: tee("#f4efe2", "#5a4632") }],
  groom: [407, { skin: "#e8b48c", hair: { style: "jambul", color: "#1d1a1c" }, accessories: [{ kind: "peci", color: "#d9b04a" }], outfit: coat("#f7efe0", "#d9b04a", "#f0e4cc") }],
  bride: [408, { skin: "#f0c8a0", hair: { style: "gondrong", color: "#2a1a12" }, outfit: { torso: { kind: "coat", color: "#fdf6ea", trim: "#e8a0b4" }, sleeves: { color: "#fdf6ea" }, legs: { color: "#fdf6ea", shoes: "#d9b04a" } } }],
  merica: [409, { skin: "#a86f4c", hair: { style: "belah tengah", color: "#2a1a12" }, accessories: [{ kind: "kacamata", color: "#c8322d" }], outfit: coat("#f0f2f0", "#8a2f2a", "#3a3f4a") }],
  beli: [410, { skin: "#e8b48c", hair: { style: "runcing", color: "#4a2a1a" }, outfit: tee("#e8a52c", "#4a5a6a") }],
  c0: [411, { skin: "#b9805a", hair: { style: "gondrong", color: "#1d1a1c" }, outfit: tee("#3f8f8a", "#c8b08a", true) }], c1: [412, { skin: "#f0c8a0", hair: { style: "cepak", color: "#8a8680" }, outfit: plaid("#7a5a9a", "#e4d8f0", "#3a2f4a") }],
  c2: [413, { skin: "#a86f4c", hair: { style: "jambul", color: "#1d1a1c" }, outfit: stripe("#e8b52c", "#fff6dc", "#5a4632", 4) }], c3: [414, { skin: "#d9a07a", hair: { style: "runcing", color: "#3a2416" }, accessories: [{ kind: "topi", color: "#d9483a" }], outfit: tee("#e9e4d6", "#2f4a7a") }],
  c4: [415, { skin: "#c98f68", hair: { style: "mangkok", color: "#1d1a1c" }, outfit: coat("#5f7f4a", "#e8d8a0", "#3a3a40") }], c5: [416, { skin: "#e8b48c", hair: { style: "belah tengah", color: "#5a2f1c" }, accessories: [{ kind: "kacamata", color: "#2b2d35" }], outfit: tee("#c8506a", "#46506b") }],
  c6: [417, { skin: "#b9805a", hair: { style: "cepak", color: "#1d1a1c" }, accessories: [{ kind: "caping", color: "#d9b46a" }], outfit: tee("#6f8fb0", "#6b4a2b") }], c7: [418, { skin: "#d9a07a", hair: { style: "gondrong", color: "#2a1a12" }, outfit: stripe("#2f5f9a", "#e4ecf4", "#8a7a5a", 5) }],
  c8: [419, { skin: "#f0c8a0", hair: { style: "jambul", color: "#7a4a2a" }, outfit: plaid("#c8683a", "#f7e0c4", "#2b3040") }], c9: [420, { skin: "#a86f4c", hair: { style: "belah tengah", color: "#b8b3aa" }, accessories: [{ kind: "kupluk", color: "#8a3b2c" }], outfit: tee("#a9b84f", "#4a3d2c") }],
  c10: [421, { skin: "#c98f68", hair: { style: "runcing", color: "#1d1a1c" }, outfit: coat("#3a4a6a", "#f0c24a", "#c8b896") }], c11: [422, { skin: "#e8b48c", hair: { style: "mangkok", color: "#4a2a1a" }, outfit: tee("#e07a9a", "#3a3f4a", true, "#f2f0ee") }],
};

export const poseOf = (p: P, t: number, i: number): Record<string, number> => {
  const sw = Math.sin(t * 1.3 + i), k = p.k ?? 0, ph = ((p.dist ?? 0) / 2.3) * Math.PI * 2, both = (a: number, e: number, r: number) => ({ "L.shoulderPitch": a, "R.shoulderPitch": a, "L.elbow": e, "R.elbow": e, "L.shoulderRoll": r, "R.shoulderRoll": r });
  switch (p.pose) {
    case "walk": return { ...walk(ph), headYaw: 10 * Math.sin(t * 1.4 + i) };
    case "run": { const s = Math.sin(ph * 0.7), c = Math.cos(ph * 0.7); return { "L.shoulderPitch": 55 * s, "R.shoulderPitch": -55 * s, "L.elbow": 80, "R.elbow": 80, "L.hipPitch": 12 - 42 * s, "R.hipPitch": 12 + 42 * s, "L.knee": 18 + Math.max(0, -c) * 70, "R.knee": 18 + Math.max(0, c) * 70, torsoPitch: 10, headPitch: -8, rootY: 0.25 * Math.abs(c) }; }
    case "calm": return { ...STAND, ...both(6, 12, 9), headYaw: 6 * sw, headPitch: -2 };
    case "pegproud": return { ...STAND, "L.shoulderPitch": 24, "L.elbow": 92, "L.shoulderRoll": 34, "R.shoulderPitch": 24, "R.elbow": 92, "R.shoulderRoll": 34, headPitch: -7, headRoll: 5 * Math.sin(t * 2.2) };
    // a sneeze in two halves: the wind-up leans back with the arms drawn behind, the release folds the whole body over it
    case "windup": { const j = k > 0.9 ? 1.6 * Math.sin(t * 34) : 0; return { ...STAND, torsoPitch: -20 * k, headPitch: -30 * k + j, ...both(-34 * k, 40 + 46 * k, 10 + 26 * k), "L.hipPitch": 6 * k, "R.hipPitch": -10 * k, "L.knee": 14 * k, "R.knee": 12 * k, rootY: -0.03 * k }; }
    case "sneeze": { const j = Math.sin(t * 40) * 1.5; return { torsoPitch: 44 * k + j, headPitch: 6 * k, ...both(-58 * k, 16, 26 + 8 * k), "L.hipPitch": 34 * k, "R.hipPitch": -26 * k, "L.knee": 30 * k, "R.knee": 10 * k, rootY: -0.12 * k }; }
    case "puh": return { ...STAND, torsoPitch: 7 * k, headPitch: 5 * k, ...both(-8, 20, 14) };
    case "deflate": return { ...STAND, torsoPitch: 15 * k, headPitch: 15 * k, ...both(16, 4, 4), rootY: -0.05 * k };
    case "shrug": return { ...STAND, ...both(30, 78, 34 + 5 * Math.sin(t * 5 + i)), headRoll: 8 * Math.sin(t * 2.4 + i), headPitch: 2 };
    case "tickle": return { ...STAND, "R.shoulderPitch": 74, "R.elbow": 118, "R.shoulderRoll": -16, "L.shoulderPitch": 14, "L.elbow": 30, headPitch: -10 * k + 2 * Math.sin(t * 24), torsoPitch: -8 * k };
    case "ouch": return { ...STAND, ...both(34, 62, 44), headPitch: -9, torsoPitch: -5, rootY: 0.05 * Math.abs(Math.sin(t * 14)) };
    case "count": return { ...STAND, "R.shoulderPitch": 62, "R.elbow": 104, "R.shoulderRoll": 24, "L.shoulderPitch": 20, "L.elbow": 88, "L.shoulderRoll": 32, headRoll: 5 * sw, headYaw: 5 };
    case "holdit": return { ...STAND, ...both(66 + 6 * k, 112, -12), headPitch: -5 - 12 * k + 3 * k * Math.sin(t * 30), headRoll: 2 * k * Math.sin(t * 21), rootY: 0.04 * k * Math.abs(Math.sin(t * 18)) };
    case "clamp": return { ...STAND, "R.shoulderPitch": 72 + 16 * k, "R.elbow": 62 - 50 * k, "R.shoulderRoll": -10, "L.shoulderPitch": 18, "L.elbow": 86, "L.shoulderRoll": 28, torsoPitch: 7 * k, headPitch: 2 };
    case "advise": return { ...STAND, "R.shoulderPitch": 66 + 8 * Math.sin(t * 7), "R.elbow": 92, "R.shoulderRoll": 20, "L.shoulderPitch": 18, "L.elbow": 84, "L.shoulderRoll": 28, headYaw: 6, headPitch: 3 + 3 * Math.sin(t * 7) };
    case "whisper": return { ...STAND, torsoPitch: 12 * k, "R.shoulderPitch": 80 * k, "R.elbow": 116, "R.shoulderRoll": -8, "L.shoulderPitch": 22, "L.elbow": 60, headPitch: 4 * k, headYaw: 14 };
    case "nod": return { ...STAND, ...both(8, 20, 10), headPitch: 4 + 13 * Math.sin(t * 9) };
    case "proud": return { ...STAND, "R.shoulderPitch": 92, "R.elbow": 30, "R.shoulderRoll": -14, "L.shoulderPitch": 24, "L.elbow": 90, "L.shoulderRoll": 32, headPitch: -5 };
    case "scratch": return { ...STAND, "R.shoulderPitch": 146, "R.elbow": 118, "R.shoulderRoll": 12 + 4 * Math.sin(t * 16), "L.shoulderPitch": 10, "L.elbow": 24, headRoll: 6 };
    case "gag": return { ...STAND, ...both(24 + 58 * k, 60 + 62 * k, 14 - 26 * k), headPitch: -4 * k, torsoPitch: -5 * k, rootY: 0.06 * k * Math.abs(Math.sin(t * 15)) };
    case "me": return { ...STAND, "R.shoulderPitch": 50, "R.elbow": 122, "R.shoulderRoll": -22, "L.shoulderPitch": 22, "L.elbow": 44, "L.shoulderRoll": 24, headPitch: -3, rootY: 0.06 * Math.sin(Math.PI * k) };
    case "brave": return { ...STAND, ...both(4, 8, 6), headPitch: -6, torsoPitch: -3 };
    case "waiting": return { ...STAND, ...both(4, 10, 10), headPitch: -8, headYaw: -10 };
    case "duck": return { ...STAND, ...both(140 * k, 96 * k, 12), headPitch: 12 * k, torsoPitch: 5 * k, "L.hipPitch": 34 * k, "R.hipPitch": 34 * k, "L.knee": 46 * k, "R.knee": 46 * k, rootY: -0.22 * k };
    case "lookup": return { ...STAND, headPitch: -26, ...both(10, 24, 12), headYaw: 6 * sw };
    case "cower": return { ...STAND, headPitch: -22 + 10 * k, ...both(120 * k, 92 * k, 14), torsoPitch: 6 * k, "L.hipPitch": 24 * k, "R.hipPitch": 24 * k, "L.knee": 34 * k, "R.knee": 34 * k, rootY: -0.12 * k };
    case "sniff": return { ...STAND, "R.shoulderPitch": 70, "R.elbow": 124, "R.shoulderRoll": -18, "L.shoulderPitch": 10, "L.elbow": 20, headYaw: 20 * Math.sin(t * 2.4), headPitch: -4 };
    case "alarm": return { ...STAND, ...both(112, 118, -4), headPitch: 4, rootY: 0.05 * Math.abs(Math.sin(t * 12 + i)) };
    case "brace": return { "L.shoulderPitch": 150, "R.shoulderPitch": 132, "L.elbow": 20, "R.elbow": 34, "L.shoulderRoll": 18 + 10 * Math.sin(t * 23 + i), "R.shoulderRoll": 18, "L.hipPitch": 36, "R.hipPitch": -18, "L.knee": 26, "R.knee": 14, headPitch: -10 };
    case "hug": return { ...STAND, ...both(84, 66, -22), headYaw: p.k ? -p.k * 62 : 24 * (i % 2 ? 1 : -1), headPitch: -2, "L.hipPitch": 14, "L.knee": 18, rootY: 0.03 * Math.abs(Math.sin(t * 13 + i)) };
    case "flag": { const f = Math.sin(t * 19 + i); return { ...both(172, 8, 3), "L.hipPitch": -8 + 20 * f, "R.hipPitch": -8 - 20 * f, "L.knee": 14 + 12 * f, "R.knee": 14 - 12 * f, headPitch: -64 }; }
    case "dazed": return { ...STAND, ...both(14, 14, 16), torsoPitch: 4, headRoll: 13 * Math.sin(t * 3.4 + i), headPitch: 4, torsoRoll: 4 * Math.sin(t * 3.4 + i) };
    case "flail": { const f = Math.sin(t * 26 + i); return { "L.shoulderPitch": 130 + 50 * f, "R.shoulderPitch": 130 - 50 * f, "L.shoulderRoll": 34, "R.shoulderRoll": 34, "L.elbow": 20, "R.elbow": 20, "L.hipPitch": 40 * f, "R.hipPitch": -40 * f, "L.knee": 40, "R.knee": 40 }; }
    case "sit": return { ...both(34, 50, 4), "L.hipPitch": 88, "R.hipPitch": 88, "L.knee": 86, "R.knee": 86, rootY: -0.52, headYaw: 8 * sw };
    case "sitdazed": return { ...both(10, 10, 26), "L.hipPitch": 90, "R.hipPitch": 90, "L.knee": 10, "R.knee": 10, "L.hipRoll": 8, rootY: -1.12, headRoll: 14 * Math.sin(t * 3 + i), headPitch: 6 };
    case "hang": return { ...both(176, 6, 6), "L.hipPitch": 10 * Math.sin(t * 4 + i), "R.hipPitch": -10 * Math.sin(t * 4 + i), "L.knee": 16, "R.knee": 12, headPitch: 6, headRoll: 8 * Math.sin(t * 2 + i) };
    case "sorry": return { ...STAND, "L.shoulderPitch": 62, "R.shoulderPitch": 62, "L.elbow": 96, "R.elbow": 96, "L.shoulderRoll": -18, "R.shoulderRoll": -18, torsoPitch: 6 + 9 * Math.max(0, Math.sin(t * 5)), headPitch: 6 };
    case "cross": return { ...STAND, ...both(48, 102, -34), headPitch: -3, headYaw: 4 * sw };
    case "explain": return { ...STAND, "R.shoulderPitch": 128 + 14 * Math.sin(t * 6), "R.elbow": 14, "R.shoulderRoll": 14, "L.shoulderPitch": 20, "L.elbow": 88, "L.shoulderRoll": 30, headPitch: -8 };
    case "sack": return { ...STAND, torsoPitch: 30 * k, headPitch: 22 * k, ...both(52 * k, 40, -8), rootY: -0.05 * k };
    case "sprinkle": return { ...STAND, "R.shoulderPitch": 96 + 12 * Math.sin(t * 22), "R.elbow": 20 + 12 * Math.sin(t * 22), "R.shoulderRoll": -6, "L.shoulderPitch": 30, "L.elbow": 92, torsoPitch: 6 };
    case "feather": return { ...STAND, "R.shoulderPitch": 84, "R.elbow": 26 + 10 * Math.sin(t * 15), "R.shoulderRoll": -6, "L.shoulderPitch": 18, "L.elbow": 88, "L.shoulderRoll": 28, torsoPitch: 6 };
    case "fan": return { ...STAND, "R.shoulderPitch": 60, "R.elbow": 60 + 24 * Math.sin(t * 12), "R.shoulderRoll": 18, "L.shoulderPitch": 24, "L.elbow": 90, "L.shoulderRoll": 32, headPitch: -6 };
    case "bouquet": return { ...STAND, ...both(50, 84, -20), headRoll: 5 * sw };
    case "guard": return { ...STAND, ...both(48, 102, -34), headPitch: -4, headYaw: 8 * Math.sin(t * 2) };
    case "weigh": return { ...STAND, "L.shoulderPitch": 62, "L.elbow": 34, "L.shoulderRoll": -4, "R.shoulderPitch": 24, "R.elbow": 86, "R.shoulderRoll": 26, torsoPitch: 12, headPitch: 14, headYaw: 12 };
    case "inspect": return { ...STAND, "R.shoulderPitch": 74, "R.elbow": 112, "R.shoulderRoll": -8, "L.shoulderPitch": 30, "L.elbow": 70, torsoPitch: 12, headPitch: 6 };
    case "showcard": return { ...STAND, "L.shoulderPitch": 30 + 40 * k, "L.elbow": 70 + 14 * k, "L.shoulderRoll": 14, "R.shoulderPitch": 12, "R.elbow": 30, headPitch: 2 };
    case "carry": return { ...walk(ph), ...both(150, 40, 10), headPitch: 2 };
    case "hope": return { ...STAND, ...both(60, 106, -18), headPitch: -5, rootY: 0.05 * Math.abs(Math.sin(t * 6 + i)) };
    case "present": return { ...STAND, "R.shoulderPitch": 74, "R.elbow": 12, "R.shoulderRoll": 40, "L.shoulderPitch": 30, "L.elbow": 72, "L.shoulderRoll": 12, headRoll: 6, headPitch: -4 };
    case "relax": return { ...both(150, 116, 34), "L.hipPitch": 74, "R.hipPitch": 74, "L.knee": 40, "R.knee": 52, torsoPitch: -26, headPitch: -4, rootY: -0.72 };
    default: return { ...STAND, headYaw: 9 * sw };
  }
};

export function buildCast() {
  const g = new THREE.Group(), look = createSoft3D(), all = {} as Record<Who, Avatar15>, std = (c: string, r = 0.6, m = 0) => new THREE.MeshStandardMaterial({ color: c, roughness: r, metalness: m });
  const add = (w: Who, a: Avatar15) => { a.root.scale.setScalar(PS * (w === "adik" ? 0.74 : 1)); a.root.rotation.order = "YXZ"; g.add(a.root); all[w] = a; };
  const put = (geo: THREE.BufferGeometry, m: THREE.Material, p: V3, to: THREE.Object3D, r: V3 = [0, 0, 0]) => { const x = new THREE.Mesh(geo, m); x.position.set(...p); x.rotation.set(...r); x.castShadow = x.receiveShadow = true; to.add(x); return x; };
  const ink = new THREE.MeshBasicMaterial({ color: "#0b0b0b", side: THREE.BackSide }), inked = (geo: THREE.BufferGeometry, m: THREE.Material, to: THREE.Object3D, p: V3, k = 1.045) => { const x = put(geo, m, p, to), o = new THREE.Mesh(geo, ink); o.scale.setScalar(k); x.add(o); return x; };
  const rb = (w: number, h: number, d: number, r = 0.05) => new RoundedBoxGeometry(w, h, d, 3, Math.min(r, w / 2.1, h / 2.1, d / 2.1));
  add("hero", person(2, "smile", { ...BASE, hair: { style: "two block", color: BASE.hair.color } }));
  for (const w of PEOPLE) { const [k, d] = DEFS[w as Exclude<Who, "hero">]; add(w, person(k, "smile", d)); }
  const headOf = (w: Who) => (all[w] as unknown as { head: THREE.Group }).head;
  // Ibu's coral headscarf: a hood open at the face, a brim and a cape over the shoulders
  { const h = headOf("ibu"), cloth = new THREE.MeshToonMaterial({ color: "#e8836a", side: THREE.DoubleSide }); h.children[1].visible = false; inked(new THREE.SphereGeometry(0.78, 48, 32, Math.PI / 2 + 0.86, Math.PI * 2 - 1.72, 0, 2.35), cloth, h, [0, 0.62, -0.03]); put(new THREE.TorusGeometry(0.61, 0.07, 10, 40), cloth, [0, 0.66, 0.42], h).scale.set(0.98, 1.05, 1); put(new THREE.SphereGeometry(0.79, 40, 12, 0, Math.PI * 2, 0, 0.62), cloth, [0, 0.62, -0.03], h); inked(new THREE.CylinderGeometry(0.62, 1.12, 0.72, 40, 1, true), cloth, h, [0, -0.12, 0]); }
  // the two noses of the story: they redden and twitch
  const skinC = new THREE.Color(), noses = (["hero", "adik"] as Who[]).map((w) => { const base = new THREE.Color(w === "hero" ? BASE.skin : "#e8b48c"), m = new THREE.MeshToonMaterial({ color: base }), q = new THREE.Group(); q.position.set(0, 0.55, 0.61); headOf(w).add(q); inked(new THREE.SphereGeometry(0.098, 24, 18), m, q, [0, 0, 0], 1.14); return { w, q, base }; });
  Object.values(all).forEach((a) => look.actor(a));

  // ---- what they carry ----
  const wood = std("#e0b36a", 0.7), spring = std("#aeb4ba", 0.25, 0.9);
  /** a clothes peg pointing forward from the nose: two slats, a spring, open 0 to 1 */
  const pegOf = (c: THREE.Material = wood) => { const q = new THREE.Group(), slats = [-1, 1].map((s) => { const h = new THREE.Group(); q.add(h); put(rb(0.09, 0.2, 0.86, 0.035), c, [s * 0.075, 0, 0.32], h); return h; }); put(new THREE.TorusGeometry(0.075, 0.03, 8, 20), spring, [0, 0.1, 0.3], q, [Math.PI / 2, 0, 0]); put(new THREE.CylinderGeometry(0.03, 0.03, 0.26, 8).rotateX(0), spring, [0, 0, 0.3], q); g.add(q); return { q, open: (k: number) => slats.forEach((h, i) => (h.rotation.y = (i ? 1 : -1) * 0.22 * k)) }; };
  const heroP = pegOf(std("#e8322a", 0.5)), adikP = pegOf(std("#e8322a", 0.5)), crowdP = (["c0", "c1", "c3", "c5"] as Who[]).map((w, i) => ({ w, ...pegOf(std(["#2f8fb8", "#e8b52c", "#5fae5a", "#e07a24"][i], 0.5)) })), ibuSpare = pegOf(std("#e8322a", 0.5));
  const cardM = std("#ffffff", 0.35); cardM.map = canvasTex(512, 324, (c) => { c.fillStyle = "#8fc4e8"; c.fillRect(0, 0, 512, 324); c.fillStyle = "#1c3f6b"; c.font = "900 84px Outfit, Arial"; c.fillText("KTP", 30, 92); c.fillStyle = "#e4483a"; c.fillRect(330, 40, 150, 200); c.fillStyle = "#e8b48c"; c.beginPath(); c.arc(405, 125, 46, 0, 7); c.fill(); c.fillRect(360, 180, 90, 60); c.fillStyle = "#3a2416"; c.fillRect(360, 76, 90, 28); c.fillStyle = "#1c3f6b"; for (let i = 0; i < 4; i++) c.fillRect(30, 130 + i * 42, [250, 210, 270, 160][i], 18); });
  const edge = std("#dfeaf2", 0.4), card = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.73, 0.04), [edge, edge, edge, edge, cardM, edge]); card.castShadow = true; g.add(card);
  const listM = std("#fffdf4", 0.85); listM.side = THREE.DoubleSide; listM.map = canvasTex(256, 1024, (c) => { c.fillStyle = "#fffdf4"; c.fillRect(0, 0, 256, 1024); c.fillStyle = "#2b2d35"; c.font = "700 34px Outfit, Arial"; for (let i = 0; i < 20; i++) { c.fillText(`Rumah ${i + 1}`, 22, 44 + i * 51); c.strokeStyle = "#e4483a"; c.lineWidth = 5; c.strokeRect(204, 20 + i * 51, 28, 28); } }); listM.map.wrapT = THREE.RepeatWrapping;
  // the list: from the hands to the ground and away down the alley
  const listCurve = new THREE.CatmullRomCurve3([[0, 1.9, 0], [0, 1.0, 0.22], [-0.1, 0.12, 0.3], [-0.9, 0.05, 0.4], [-3, 0.05, 0.6], [-6, 0.05, 0.2], [-10, 0.05, 0.6]].map((q) => new THREE.Vector3(...(q as V3)))), LS = 90, listG = new THREE.PlaneGeometry(1, 1, 1, LS), list = new THREE.Mesh(listG, listM); list.castShadow = list.receiveShadow = true; list.frustumCulled = false; g.add(list);
  { const pa = listG.attributes.position, uv = listG.attributes.uv; for (let i = 0; i <= LS; i++) { const q = listCurve.getPointAt(i / LS), d = listCurve.getTangentAt(i / LS), side = new THREE.Vector3(Math.abs(d.y) > 0.7 ? 1 : 0, 0, Math.abs(d.y) > 0.7 ? 0 : 1).multiplyScalar(0.42); for (const s of [0, 1]) { const k = i * 2 + s, m = s ? 1 : -1; pa.setXYZ(k, q.x + side.x * m, q.y + side.y, q.z + side.z * m); uv.setXY(k, s, 1 - (i / LS) * 3.4); } } listG.computeVertexNormals(); }
  const mattress = new THREE.Group(); { const m = std("#f2ede0", 0.9); m.map = canvasTex(128, 32, (c) => { for (let i = 0; i < 8; i++) { c.fillStyle = i % 2 ? "#5f8fc0" : "#f7f2e6"; c.fillRect(i * 16, 0, 16, 32); } }); put(rb(4.6, 0.5, 2.3, 0.2), m, [0, 0, 0], mattress); put(rb(1.0, 0.32, 1.5, 0.15), std("#ffffff", 0.9), [-1.6, 0.38, 0], mattress); g.add(mattress); }
  const sack = new THREE.Group(); { const jute = std("#b99a68", 0.95); put(new THREE.LatheGeometry([[0, 0], [0.85, 0.02], [1.05, 0.5], [0.95, 1.2], [0.72, 1.55], [0.86, 1.75], [0.78, 1.8], [0.62, 1.56], [0, 1.5]].map(([x, y]) => new THREE.Vector2(x, y)), 34), jute, [0, 0, 0], sack); put(new THREE.SphereGeometry(0.66, 28, 12, 0, Math.PI * 2, 0, Math.PI / 2).scale(1, 0.35, 1), std("#4a3a30", 0.95), [0, 1.5, 0], sack); const lb = std("#ffffff", 0.9); lb.map = canvasTex(256, 128, (c) => { c.fillStyle = "#b99a68"; c.fillRect(0, 0, 256, 128); c.fillStyle = "#7a2f22"; c.font = "900 60px Outfit, Arial"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("MERICA", 128, 68); }); put(new THREE.CylinderGeometry(1.06, 1.06, 0.62, 24, 1, true, -0.7, 1.4), lb, [0, 0.72, 0], sack); g.add(sack); }
  const dustG = new THREE.InstancedMesh(new THREE.SphereGeometry(0.035, 8, 6), std("#3a2c24", 0.9), 90), DM = new THREE.Matrix4(); dustG.frustumCulled = false; g.add(dustG);
  const puh = put(new THREE.SphereGeometry(0.05, 12, 9), std("#4a3a30", 0.9), [0, 0, 0], g);
  const feather = new THREE.Group(); { const s = new THREE.Shape([[0, 0], [0.13, 0.25], [0.19, 0.7], [0.12, 1.15], [0, 1.42], [-0.12, 1.15], [-0.19, 0.7], [-0.13, 0.25]].map(([x, y]) => new THREE.Vector2(x, y))); put(new THREE.ExtrudeGeometry(s, { depth: 0.03, bevelEnabled: false }), std("#d9693a", 0.85), [0, 0.2, 0], feather); put(new THREE.CylinderGeometry(0.018, 0.026, 1.6, 6), std("#f4ead6", 0.6), [0, 0.7, 0.02], feather); g.add(feather); }
  const bouquet = new THREE.Group(); { for (let i = 0; i < 13; i++) { const a = i * 2.4, r = 0.11 * Math.sqrt(i); put(new THREE.IcosahedronGeometry(0.13, 2), std(["#e8506a", "#fff4ea", "#f2a0b4"][i % 3], 0.7), [Math.cos(a) * r, 0.36 + 0.1 * (1 - r), Math.sin(a) * r], bouquet); } put(new THREE.ConeGeometry(0.22, 0.62, 16), std("#5a9a5a", 0.8), [0, 0.05, 0], bouquet, [Math.PI, 0, 0]); g.add(bouquet); }
  const deck = new THREE.Group(); { const w = std("#c98b45", 0.7), c = std("#ffffff", 0.85); c.side = THREE.DoubleSide; c.map = canvasTex(128, 32, (x) => { for (let i = 0; i < 8; i++) { x.fillStyle = i % 2 ? "#e8322a" : "#fff6e2"; x.fillRect(i * 16, 0, 16, 32); } }); for (const s of [-0.8, 0.8]) { put(rb(0.11, 0.11, 3.2), w, [s, 1.0, -0.1], deck, [0.62, 0, 0]); put(rb(0.11, 0.11, 2.5), w, [s * 0.86, 0.75, 0.05], deck, [-0.62, 0, 0]); } const cv = new THREE.PlaneGeometry(1.5, 3.1, 1, 14), pa = cv.attributes.position; for (let i = 0; i < pa.count; i++) { const v = pa.getY(i) / 3.1; pa.setXYZ(i, pa.getX(i), 1.02 + v * 1.85 - 0.42 * Math.cos(v * Math.PI), -0.1 - v * 2.5); } cv.computeVertexNormals(); put(cv, c, [0, 0, 0], deck); g.add(deck); }
  const veil = put(new THREE.SphereGeometry(0.86, 32, 20, 0, Math.PI * 2, 0, 1.5), new THREE.MeshStandardMaterial({ color: "#ffffff", transparent: true, opacity: 0.45, side: THREE.DoubleSide, roughness: 0.9 }), [0, 0.66, -0.16], headOf("bride")); veil.scale.set(1, 1, 0.92); veil.castShadow = false;

  const hand = (w: Who, s: "L" | "R") => all[w].handAnchor(s).getWorldPosition(new THREE.Vector3()), QH = new THREE.Quaternion(), V = new THREE.Vector3();
  /** a peg on somebody's nose: k 1; in a hand: k 0 */
  const setPeg = (peg: { q: THREE.Group; open: (k: number) => void }, w: Who, k: number, by: Who | null, t: number, s = 1) => {
    const h = headOf(w), at = h.localToWorld(new THREE.Vector3(0, 0.545, 0.66)); h.getWorldQuaternion(QH); peg.q.quaternion.copy(QH); peg.q.rotateX(0.12); peg.q.scale.setScalar(PS * 1.05 * s); peg.q.visible = placeOf(w, t).visible;
    if (k < 1 && by) { const a = hand(by, "R"); if (placeOf(by, t).visible) at.lerp(a, 1 - k); else peg.q.visible = false; } else if (k < 1) peg.q.visible = false;
    peg.q.position.copy(at); peg.open(k > 0.02 && k < 0.98 ? 1 : k >= 0.98 ? 0.12 : 0.5);
  };
  const update = (t0: number, camera: THREE.Camera) => {
    const t = clock(t0); look.fill.value = 0.2 * dark(t0);
    (["hero", ...PEOPLE] as Who[]).forEach((w, i) => {
      const a = all[w], p = placeOf(w, t0); a.root.visible = p.visible; if (!p.visible) return;
      a.setPose(poseOf(p, t, i)); face(a, p.face); a.root.rotation.set(p.tilt ?? 0, p.ry, p.roll ?? 0); a.root.position.set(...p.p);
    });
    for (const n of noses) { const k = itch(n.w, t0); ((n.q.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial).color.copy(n.base).lerp(skinC.set("#ff2f2a"), 0.12 + 0.82 * k); n.q.scale.setScalar(1 + 0.55 * k + 0.12 * k * Math.sin(t * 26)); n.q.position.x = 0.035 * k * Math.sin(t * 37); }
    g.updateMatrixWorld(true);
    { const holder = t >= T.tiap - 0.2 && t < T.semua ? "ibu" : null; setPeg(heroP, "hero", heroPeg(t0), holder, t0); if (t >= T.umurku && t < T.umurku) heroP.q.visible = false; if (t >= T.tiap - 0.2 && t < T.ibu - 0.05) heroP.q.visible = false; if (t > T.dilepas) heroP.q.visible = t < T.semua; }
    { const k = adikPeg(t0); setPeg(adikP, "adik", k, "hero", t0, 0.9); if (t < T.sekarang2 - 0.1) adikP.q.visible = false; if (t > T.jangan3 + 0.2) adikP.q.rotateZ(0.12 * Math.sin(t * 30)); }
    crowdP.forEach((c) => { setPeg(c, c.w, pegged(c.w, t0) ? 1 : 0, null, t0); }); ibuSpare.q.visible = false;
    { const p = placeOf("beli", t0); card.visible = p.visible && t >= T.harus; if (card.visible) { card.position.copy(hand("beli", "L")).add(V.set(0, 0.3, 0)); card.scale.setScalar(0.78); card.rotation.set(-0.08, p.ry, 0.06 * Math.sin(t * 5)); } }
    { const p = placeOf("rt", t0), on = p.visible && p.pose === "sorry", u = sg(t, T.empat - 0.05, T.empat + 0.75); list.visible = on; if (on) { list.position.set(p.p[0] + 0.1, PV, p.p[2] + 0.75); listG.setDrawRange(0, 6 * Math.round(LS * (0.09 + 0.91 * u))); }
      const s = p.visible && (p.pose === "sack" || (t >= T.rt2 - 0.1 && t < T.terus)); sack.visible = s; if (s) sack.position.set(p.p[0], PV, p.p[2] + 1.35); }
    { const a = placeOf("c0", t0), b = placeOf("c1", t0), on = a.pose === "carry"; mattress.visible = on; if (on) { mattress.position.set((a.p[0] + b.p[0]) / 2, 3.95 + 0.07 * Math.abs(Math.sin((a.dist ?? 0) * 2.7)), (a.p[2] + b.p[2]) / 2); mattress.rotation.set(0.04 * Math.sin(t * 9), -Math.atan2(b.p[2] - a.p[2], b.p[0] - a.p[0]), 0.05 * Math.sin(t * 8)); } }
    // pepper: out of the hand onto the nose; out of the sack; and the one grain of "Puh"
    { const thr = t >= T.merica - 0.1 && t < T.bulu - 0.1, snf = t >= T.rt2 + 0.3 && t < T.yang - 0.1; dustG.visible = thr || snf; if (thr) { const a = hand("rt", "R"), b = headOf("hero").localToWorld(new THREE.Vector3(0, 0.55, 0.7)); for (let i = 0; i < 90; i++) { const u = ((t * 1.9 + hash(i, 1, 3)) % 1), s = 0.35 * (hash(i, 2, 3) - 0.5); V.copy(a).lerp(b, u); dustG.setMatrixAt(i, DM.makeTranslation(V.x + s, V.y + 0.7 * u * (1 - u) + 0.4 * (hash(i, 3, 3) - 0.5) * u - (u > 0.9 ? (u - 0.9) * 5 : 0), V.z + 0.35 * (hash(i, 4, 3) - 0.5))); } } if (snf) for (let i = 0; i < 90; i++) { const u = ((t * 1.4 + hash(i, 1, 3)) % 1), a = i * 2.4; dustG.setMatrixAt(i, DM.makeTranslation(0.6 * Math.cos(a) * (1 - u * 0.7), PV + 1.75 + 0.85 * u, -15.85 - 0.5 * u + 0.5 * Math.sin(a) * (1 - u * 0.7))); } dustG.instanceMatrix.needsUpdate = true; }
    { const on = t >= T.puh && t < T.terus - 0.1, u = t - T.puh; puh.visible = on; if (on) { headOf("rt").localToWorld(puh.position.set(0, 0.36, 0.8)); puh.position.z += 0.9 * (1 - Math.exp(-u * 4)); puh.position.y -= 1.6 * u * u; } }
    { const p = placeOf("kakak", t0); feather.visible = p.visible && p.pose === "feather"; if (feather.visible) { feather.position.copy(hand("kakak", "R")); feather.rotation.set(0.1, 0.5, -0.75 + 0.22 * Math.sin(t * 15)); feather.scale.setScalar(0.62); } }
    { const p = placeOf("bride", t0); bouquet.visible = p.visible; if (p.visible) { bouquet.position.copy(hand("bride", "L")).add(hand("bride", "R")).multiplyScalar(0.5).add(V.set(0, 0.1, 0.12)); bouquet.scale.setScalar(0.95); } }
    { const p = placeOf("ibu", t0); deck.visible = p.visible && t >= T.di; if (deck.visible) { if (p.pose === "relax") { deck.position.set(p.p[0], PV, p.p[2] + 0.1); deck.rotation.set(0, p.ry, 0); deck.scale.setScalar(0.92); } else { deck.position.set(p.p[0] + 1.35, PV, p.p[2] - 0.5); deck.rotation.set(0, p.ry - 0.25, 0); deck.scale.setScalar(0.92); } } }
    look.update(camera); void TCHI;
  };
  return { g, update };
}
