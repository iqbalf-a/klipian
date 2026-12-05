/* Tukang tahu dan air asam: this video's own world. A home tofu workshop before dawn: a brick wood-fired stove with two steel pots of hot soy milk sunk in it (Sarmin's
   on the left, Bayu's on the right), fire glowing in the stove mouths, firewood in front; a green bucket of yesterday's sour whey with a pink dipper; Bayu's tap on the post
   and his bucket of clear water; a press table with wooden tofu molds under cloth and a stone; a rack of trays of tofu; a soybean grinder and blue soaking drums; two
   enamel lamps; the front lane where the blue market pickup drives in; houses all round (B100). The props are MODELLED WITH THE FORMA MCP (forma.ts, formaMesh.tsx:
   ian's test of 2026-12-05), the walls, floor, stove and milk from the kit (RBox with proctex, Lathe, Bevel, Blob, Tube). Every moving thing (the dippers, the curd, the
   smell, the pickup, the trays) is a pure function of the voice's seconds `t` (cast.ts). Written new for this topic (B89). */
import React, { useMemo } from "react";
import { Dust, Glow, LightPool, Steam, Sway, flickerAt } from "../../src/ricks3/alive.tsx";
import { House, PHGround } from "../../src/ricks3/stage.tsx";
import { Bevel, Blob, Extrude, Tube } from "../../src/ricks3/shapes.tsx";
import { RBox } from "../../src/ricks3/Set.tsx";
import { painted, rnd } from "../../src/ricks3/core.ts";
import type { Pt } from "../../src/ricks3/act.ts";
import { Forma } from "./formaMesh.tsx";
import {
  CLEAR, EMBER, KERAN, LIFT, PARK, POT_B, POT_S, POURS_B, POURS_S, PRESS, RACK, RIM, STIR, STOVE, T, GRINDER,
  curdS, dipAt, scoopS, sm, stirOn, traysBed, traysRack, truckX, CARRY, FROM_RACK, LOAD_J,
} from "./cast.ts";

const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const lerpHex = (a: string, b: string, u: number) => { const p = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b); return "#" + A.map((v, i) => Math.round(v + (B[i] - v) * clamp(u)).toString(16).padStart(2, "0")).join(""); };
const WOODY = { metal: 0, rough: 0.6 };
const MILK = "#f4ecd4", WHEY = "#dcc866", CURD = "#fffbf0", SOUR = "#e2cc5e", CLEARW = "#9fd8f7";
const sign = (txt: string, bg: string, fg: string, w = 1024, h = 220, fs = 128) => painted(w, h, (c) => { c.fillStyle = bg; c.fillRect(0, 0, w, h); c.strokeStyle = fg; c.lineWidth = 14; c.strokeRect(14, 14, w - 28, h - 28); c.fillStyle = fg; c.font = `900 ${fs}px Arial Black, sans-serif`; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText(txt, w / 2, h / 2 + 6); });

// ---------- the milk in a pot: a disc that turns from milk to yellow whey, and white curd clouds (Blob) that bloom on it as the acid works ---------------------------------
const CLOUDS = Array.from({ length: 16 }, (_, i) => ({ r: 0.06 + 0.27 * Math.sqrt(rnd(i + 3)), a: rnd(i + 40) * Math.PI * 2, s: 0.07 + 0.07 * rnd(i + 70), on: (i + 0.5) / 16 }));
const Milk: React.FC<{ p: Pt; curd: number; scoop?: number; t: number }> = ({ p, curd, scoop = 0, t }) => {
  const y = p[1] + 0.47, left = 1 - scoop;
  return (
    <group position={[p[0], y, p[2]]}>
      <mesh rotation={[-Math.PI / 2, 0, 0]} receiveShadow><circleGeometry args={[0.383, 48]} /><meshStandardMaterial color={lerpHex(MILK, WHEY, curd ** 1.4)} roughness={0.18} metalness={0.05} /></mesh>
      {CLOUDS.map((c, i) => { const k = clamp((curd - c.on * 0.95) / 0.12) * left; if (k <= 0.01) return null;
        const dr = 0.01 * Math.sin(t * 0.9 + i);
        return <Blob key={i} size={[c.s * 2.2 * k, c.s * 0.7 * k, c.s * 1.8 * k]} lumpy={0.2} seed={i + 5} color={CURD} metal={0} rough={0.75} pos={[(c.r + dr) * Math.cos(c.a), 0.01, (c.r + dr) * Math.sin(c.a)]} />; })}
    </group>
  );
};

// ---------- the dipper (forma gayung) with what it carries, and the stream it pours: an arc of drops from its lip into the pot ----------------------------------------
const Dipper: React.FC<{ p: Pt; tip: number; fill?: string; curd?: boolean; face?: number }> = ({ p, tip, fill, curd, face = 1 }) => (
  // p is the hand on the grip's end; face 1 = the cup on the hand's +x side (Sarmin), -1 = on its -x side (Bayu); tip 0..1 rolls the cup about the handle
  <group position={p} rotation={[0, face > 0 ? Math.PI : 0, 0]}>
    <group rotation={[(face > 0 ? -1 : 1) * tip * 1.5, 0, 0]}>   {/* the wrist rolls about the handle: the cup's mouth tips toward the camera side */}
      <group position={[-0.38, -0.24, 0]}>
        <Forma prop="gayung" />
        {fill && tip < 0.5 && <mesh position={[0, 0.09, 0]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.078, 24]} /><meshStandardMaterial color={fill} roughness={0.1} transparent opacity={0.85} /></mesh>}
        {curd && <Blob size={[0.15, 0.09, 0.14]} lumpy={0.25} seed={9} color={CURD} metal={0} rough={0.75} pos={[0, 0.12, 0]} />}
      </group>
    </group>
  </group>
);
const Stream: React.FC<{ from: Pt; t: number; k: number; color: string; face?: number }> = ({ from, t, k, color, face = 1 }) => k <= 0.05 ? null : (
  <group>{Array.from({ length: 16 }, (_, i) => { const u = (t * 2.4 + i / 16) % 1; return <mesh key={i} position={[from[0] + face * 0.38 + 0.015 * Math.sin(i * 1.7), from[1] - 0.2 - 0.28 * u, from[2] + 0.1 + 0.04 * u]} scale={k}><sphereGeometry args={[0.03, 8, 6]} /><meshStandardMaterial color={color} roughness={0.05} transparent opacity={0.85} /></mesh>; })}</group>
);

// ---------- the brick stove: a long brick block with two fire mouths (a dark arch with a glowing fire bed), a brick chimney at the back --------------------------------
const Stove: React.FC<{ t: number }> = ({ t }) => (
  <group>
    <RBox size={[STOVE.w, STOVE.h, STOVE.d]} pos={[STOVE.x, STOVE.h / 2, STOVE.z]} ph="brick" phRep={[3, 0.6]} color="#e8875a" r={0.02} />
    <RBox size={[STOVE.w + 0.06, 0.05, STOVE.d + 0.06]} pos={[STOVE.x, STOVE.h + 0.02, STOVE.z]} ph="concrete" phRep={[3, 1]} color="#e9e2d6" r={0.015} />
    {[POT_S[0], POT_B[0]].map((x, i) => (
      <group key={i} position={[x, 0, STOVE.z + STOVE.d / 2]}>
        <Extrude outline={[[-0.2, 0], [0.2, 0], [0.2, 0.18], [0.14, 0.27], [0, 0.3], [-0.14, 0.27], [-0.2, 0.18]]} depth={0.02} bevel={0.004} pos={[0, 0.02, -0.005]} color="#1b1414" metal={0} rough={0.9} />
        {/* the fire bed: glowing embers (Blob) and a flicker of light out of the mouth */}
        {[-0.08, 0.02, 0.1].map((dx, k) => <Blob key={k} size={[0.12, 0.06, 0.08]} lumpy={0.3} seed={k + 3 * i} color="#ff7a2e" metal={0} rough={0.6} pos={[dx, 0.06, 0.03]} />)}
        <Glow p={[0, 0.14, 0.12]} r={0.32} color="#ff9a3c" t={t + i} flicker strength={0.9} />
        {/* the fire lights the floor, the firewood and the men's legs warm (a real light, flickering with the Glow) */}
        <pointLight position={[0, 0.2, 0.4]} color="#ff8a3c" intensity={2.6 * flickerAt(t + i, 0.14 * 3)} distance={3.2} decay={2} />
        <LightPool p={[0, 0.01, 0.55]} r={0.6} color="#ffb060" strength={0.45} t={t + i} flicker stretch={1.4} />
      </group>
    ))}
    <RBox size={[0.45, 3.8, 0.45]} pos={[1.15, 1.9, STOVE.z - 0.55]} ph="brick" phRep={[0.6, 4]} color="#e07a52" r={0.02} />
  </group>
);

// ---------- the workshop shell: concrete floor, brick back wall, a plastered side wall, wooden posts, a tiled roof, a painted sign; houses all round (B100) -------------
const Shell: React.FC<{ signTx: ReturnType<typeof sign> }> = ({ signTx }) => (
  <group>
    <PHGround ph="grass" size={160} tile={3} color="#b8ef7a" />
    <RBox size={[10.2, 0.06, 4.4]} pos={[-0.2, -0.02, -0.55]} ph="concrete" phRep={[5, 2]} color="#ece6da" r={0.01} />
    {/* the lane in front: asphalt with a white edge line, a kerb */}
    <mesh position={[0, -0.035, 3.3]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow><planeGeometry args={[90, 3.6]} /><meshStandardMaterial color="#5f636e" roughness={0.9} /></mesh>
    <RBox size={[40, 0.1, 0.22]} pos={[0, 0.0, 1.55]} ph="concrete" phRep={[20, 1]} color="#d9d2c3" />
    {Array.from({ length: 14 }, (_, i) => <mesh key={i} position={[-26 + 4 * i, -0.03, 4.9]} rotation={[-Math.PI / 2, 0, 0]}><planeGeometry args={[1.6, 0.1]} /><meshStandardMaterial color="#fdfbf3" roughness={0.7} /></mesh>)}
    <RBox size={[10.2, 3.8, 0.25]} pos={[-0.2, 1.9, -2.75]} ph="brick" phRep={[6, 2]} color="#f0946a" r={0.01} />
    <RBox size={[0.22, 3.8, 4.0]} pos={[-5.2, 1.9, -0.75]} ph="plaster" phRep={[2, 2]} color="#fff1c9" r={0.01} />
    {[-5.0, 4.8].map((x, i) => <Tube key={i} pts={[[x, 0, -0.55], [x, 4.0, -0.55]]} r={0.07} color="#9a6a3e" {...WOODY} seg={4} />)}
    {/* a lean-to roof over the back half only, so the high and aerial shots see into the workshop */}
    <Bevel size={[10.8, 0.08, 2.6]} r={0.02} pos={[-0.2, 4.1, -1.6]} rot={[-0.18, 0, 0]} ph="roof" rep={[6, 2]} color="#e0613a" />
    <Bevel size={[10.4, 0.12, 0.16]} r={0.02} pos={[-0.2, 3.95, -0.55]} ph="wood" rep={[6, 1]} color="#a87444" />
    <mesh position={[-2.9, 2.35, -2.6]}><planeGeometry args={[2.4, 0.46]} /><meshStandardMaterial map={signTx} roughness={0.6} /></mesh>
    <House p={[-4.0, 0, -6.4]} size={[6, 3.6, 3.4]} wall="#a6ecd0" roof="#d4532f" />
    <House p={[3.6, 0, -6.2]} size={[5.4, 3.3, 3.4]} wall="#ffd1dc" roof="#c8492b" />
    <House p={[-11, 0, -3]} size={[6, 3.2, 5]} wall="#cfe3ff" roof="#e57a3c" rot={Math.PI / 2} />
    <House p={[10.6, 0, -2.6]} size={[6, 3.5, 5]} wall="#fff1c9" roof="#e0613a" rot={-Math.PI / 2} />
    <House p={[-2, 0, -13]} size={[9, 3.4, 5]} wall="#f2d7ff" roof="#c8492b" />
    <House p={[8, 0, -12.5]} size={[8, 3.2, 5]} wall="#ffe0b8" roof="#e57a3c" />
  </group>
);

// ---------- the press table (Bevel top, Tube legs) with two forma tofu molds under cloth and a stone; a strainer cloth hung to dry that sways -------------------------
const Press: React.FC<{ t: number; full: number }> = ({ t, full }) => (
  <group position={[PRESS.x, 0, PRESS.z]}>
    <Bevel size={[1.5, 0.07, 0.8]} r={0.015} pos={[0, 0.78, 0]} ph="planks" rep={[3, 1]} color="#d99a58" {...WOODY} />
    {[[-0.68, -0.33], [0.68, -0.33], [-0.68, 0.33], [0.68, 0.33]].map(([x, z], i) => <Tube key={i} pts={[[x, 0, z], [x, 0.75, z]]} r={0.035} color="#8a5a2b" {...WOODY} seg={4} />)}
    <Forma prop="cetak" pos={[-0.36, 0.84, 0]} scale={[1, 1 + 0.25 * full, 1]} />
    <Forma prop="cetak" pos={[0.36, 0.84, 0]} only={["wood", "slat", "cloth"]} />
    <Sway t={t} amp={3} period={3} p={[0, 1.95, -0.45]}>
      <Tube pts={[[-0.8, 0, 0], [0.8, 0, 0]]} r={0.008} color="#e4e8ec" metal={0.8} rough={0.3} seg={4} />
      <Extrude outline={[[-0.3, 0], [0.3, 0], [0.32, -0.55], [0.1, -0.6], [-0.15, -0.57], [-0.32, -0.52]]} depth={0.006} bevel={0.002} pos={[0, 0, 0]} color="#f7f2e4" metal={0} rough={0.9} />
    </Sway>
  </group>
);

// ---------- a tray (forma nampan) with tofu: a grid of pale cream blocks (Bevel) ----------------------------------------------------------------------------------------
const Tray: React.FC<{ p: Pt; rot?: number }> = ({ p, rot = 0 }) => (
  <group position={p} rotation={[0, rot, 0]}>
    <Forma prop="nampan" />
    {Array.from({ length: 12 }, (_, i) => <Bevel key={i} size={[0.1, 0.045, 0.1]} r={0.012} pos={[-0.25 + 0.1 * (i % 6), 0.035, -0.08 + 0.16 * Math.floor(i / 6)]} color="#f7eed2" metal={0} rough={0.7} />)}
  </group>
);
const Rack: React.FC<{ n: number }> = ({ n }) => (
  <group position={[RACK.x, 0, RACK.z]}>
    {[0.35, 0.8, 1.25].map((y, i) => <Bevel key={i} size={[0.85, 0.04, 0.6]} r={0.01} pos={[0, y, 0]} ph="planks" rep={[2, 1]} color="#c98a44" {...WOODY} />)}
    {[[-0.4, -0.27], [0.4, -0.27], [-0.4, 0.27], [0.4, 0.27]].map(([x, z], i) => <Tube key={i} pts={[[x, 0, z], [x, 1.4, z]]} r={0.025} color="#8a5a2b" {...WOODY} seg={4} />)}
    {Array.from({ length: n }, (_, i) => <Tray key={i} p={[0, 0.37 + 0.45 * (i % 3), i < 3 ? -0.0 : 0.0]} />).slice(0, Math.min(n, 3))}
    {n > 3 && Array.from({ length: n - 3 }, (_, i) => <Tray key={"f" + i} p={[0, 0.06 + 0.07 * i, 0.55]} />)}
  </group>
);

export const World: React.FC<{ t: number }> = ({ t }) => {
  const signTx = useMemo(() => sign("TAHU SARMIN", "#2f9b6a", "#fff3d6"), []);
  const newDay = t >= T.besok;
  const ds = dipAt(t, POURS_S), db = dipAt(t, POURS_B);
  const lifting = t >= T.rahasia - 0.2 && t < T.protein;
  const fillTap = t >= T.bayu + 0.3 && t < T.pakai - 0.15;
  const smell = t >= T.dapur - 0.3 && t < T.bayu3 + 0.6 ? sm((t - (T.dapur - 0.3)) / 0.6) * (1 - sm((t - T.bayu3) / 0.6)) : 0;
  const tx = truckX(t), carry = t >= T.tiga2 - 0.2 && t < T.tiga2 + 2.8;
  return (
    <group>
      <Shell signTx={signTx} />
      <Stove t={t} />
      {/* the two pots (forma) with their milk; hot milk steams */}
      <Forma prop="vat" pos={POT_S} />
      <Forma prop="vat" pos={POT_B} />
      <Milk p={POT_S} curd={curdS(t)} scoop={0.7 * scoopS(t)} t={t} />
      <Milk p={POT_B} curd={newDay ? clamp((t - (T.asam3 + 0.2)) / 6) * 0.15 : 0} t={t} />
      <Steam p={[POT_S[0], RIM, POT_S[2]]} t={t} n={7} h={1.0} w={0.22} />
      <Steam p={[POT_B[0], RIM, POT_B[2]]} t={t + 1.3} n={7} h={1.0} w={0.22} />
      <Steam p={[1.15, 3.85, STOVE.z - 0.55]} t={t + 0.5} n={6} h={1.6} w={0.35} color="#f2f2f2" />
      {/* the sour smell drifting from Sarmin's pot out to the lane (Dapur bau kecut sampai ke jalan) */}
      {smell > 0.02 && [0, 1, 2, 3, 4].map((i) => <Steam key={i} p={[POT_S[0] - 0.4 * i, 1.1 + 0.05 * i, POT_S[2] + 0.95 * i]} t={t + i * 0.4} n={5} h={0.5} w={0.3 + 0.05 * i} color={lerpHex("#ffffff", "#e8e06a", smell)} />)}
      {/* Sarmin's bucket of sour whey and his dipper; on the reveal he lifts a dipper of curd */}
      <Forma prop="ember" pos={EMBER} />
      <mesh position={[EMBER[0], 0.3, EMBER[2]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.16, 28]} /><meshStandardMaterial color={SOUR} roughness={0.1} transparent opacity={0.92} /></mesh>
      {lifting ? <Dipper p={LIFT(t)} tip={0} curd />
        : ds ? <><Dipper p={ds.p} tip={ds.tip} fill={SOUR} /><Stream from={ds.p} t={t} k={sm((ds.tip - 0.5) / 0.4)} color={SOUR} /></>
        : <Dipper p={[EMBER[0] + 0.32, 0.5, EMBER[2]]} tip={0.25} />}
      {/* Bayu's tap and bucket of clear water, his dipper; on the new morning a bucket of whey of his own */}
      <Bevel size={[0.14, 1.2, 0.14]} r={0.02} pos={[KERAN[0], 0.6, KERAN[2] - 0.12]} ph="wood" rep={[1, 2]} color="#a87444" />
      <Tube pts={[[KERAN[0], 0.95, KERAN[2] - 0.12], [KERAN[0], 2.9, KERAN[2] - 0.12]]} r={0.016} color="#dfe6ee" metal={0.8} rough={0.3} seg={4} />
      <Forma prop="keran" pos={[KERAN[0], KERAN[1], KERAN[2] - 0.05]} rot={[0, Math.PI, 0]} />
      {fillTap && <mesh position={[KERAN[0], 0.6, KERAN[2] + 0.06]}><cylinderGeometry args={[0.012, 0.016, 0.62, 10]} /><meshStandardMaterial color={CLEARW} roughness={0.05} transparent opacity={0.7} /></mesh>}
      <Forma prop="ember" pos={CLEAR} tint={{ plastic: "#3d8fe0", rib: "#2f78c8" }} />
      <mesh position={[CLEAR[0], 0.3, CLEAR[2]]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.16, 28]} /><meshStandardMaterial color={CLEARW} roughness={0.05} transparent opacity={0.75} /></mesh>
      {db ? <><Dipper p={db.p} tip={db.tip} fill={newDay ? SOUR : CLEARW} face={-1} /><Stream from={db.p} t={t} k={sm((db.tip - 0.5) / 0.4)} color={newDay ? SOUR : CLEARW} face={-1} /></>
        : fillTap ? <Dipper p={[KERAN[0], 0.55, KERAN[2] + 0.1]} tip={0} face={-1} />
        : <Dipper p={[CLEAR[0] - 0.3, 0.5, CLEAR[2]]} tip={0.25} face={-1} />}
      {newDay && <><Forma prop="ember" pos={[1.77, 0, -0.55]} tint={{ plastic: "#ffd447", rib: "#e8b830" }} /><mesh position={[1.77, 0.3, -0.55]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.16, 28]} /><meshStandardMaterial color={SOUR} roughness={0.1} /></mesh></>}
      {/* Bayu stirring his milk in a panic: a wooden paddle */}
      {stirOn(t) && (() => { const s = STIR(t); return <Tube pts={[[s[0], s[1] + 0.3, s[2] + 0.1], [s[0] * 0.5 + POT_B[0] * 0.5, RIM - 0.2, s[2] * 0.5 + POT_B[2] * 0.5]]} r={0.018} color="#c98a44" {...WOODY} seg={4} />; })()}
      {/* firewood in front of the stove, the press table, the rack of tofu trays */}
      <Forma prop="kayu" pos={[-0.5, 0, -1.0]} />
      <Press t={t} full={scoopS(t)} />
      <Rack n={traysRack(t)} />
      {carry && <Tray p={CARRY(FROM_RACK, LOAD_J, T.tiga2 - 0.2, 3.0)(t)} />}
      {/* the grinder and the soaking drums */}
      <Forma prop="giling" pos={GRINDER} rot={[0, -0.5, 0]} />
      <Forma prop="drum" pos={[3.7, 0, -0.9]} />
      <Forma prop="drum" pos={[4.4, 0, -1.6]} rot={[0, 1.1, 0]} />
      {[[3.7, -0.9], [4.4, -1.6]].map(([x, z], i) => <mesh key={i} position={[x, 0.84, z]} rotation={[-Math.PI / 2, 0, 0]}><circleGeometry args={[0.27, 28]} /><meshStandardMaterial color="#e8d79a" roughness={0.6} /></mesh>)}
      {/* two enamel lamps over the pots: the glow and the warm pools under them (B98) */}
      {[-0.5, -3.4].map((x, i) => (
        <group key={i}>
          <Sway t={t} amp={2} period={4} phase={i * 1.3} p={[x, 3.25, -1.25]}><Forma prop="lampu" pos={[0, -0.8, 0]} /><Tube pts={[[0, 0, 0], [0, 0.75, 0]]} r={0.005} color="#1e1e24" metal={0} rough={0.6} seg={2} /></Sway>
          <Glow p={[x, 2.32, -1.25]} r={0.4} color="#ffe9a0" t={t + i} flicker strength={0.75} />
          <pointLight position={[x, 2.3, -1.25]} color="#ffd9a0" intensity={4.5} distance={5} decay={2} />
          <LightPool p={[x, 0.01, -0.9]} r={1.1} color="#ffe2a0" strength={0.3} t={t} stretch={1.3} />
        </group>
      ))}
      <Dust box={[[-3.5, 0.6, -2.3], [2.5, 2.6, 0.8]]} t={t} n={34} color="#fff6d8" />
      {/* the blue morning from the open front: a cool rim on the far side of every prop against the warm lamps and fire */}
      <directionalLight position={[-6, 3, 9]} color="#9cc8ff" intensity={0.7} />
      {/* the market pickup (forma): drives in on "Jam empat subuh", trays in its bed */}
      {tx < 20 && (
        <group position={[tx, 0, PARK.z]}>
          <Forma prop="mobil" />
          {Array.from({ length: traysBed(t) }, (_, i) => <Tray key={i} p={[-1.4 + 0.9 * (i % 2), 0.69 + 0.075 * Math.floor(i / 2), -0.3]} />)}
          {t < T.klakson + 0.6 && t > T.jam && <Glow p={[2.25, 0.82, 0.58]} r={0.3} color="#fff3c0" t={t} strength={0.9} />}
        </group>
      )}
    </group>
  );
};
