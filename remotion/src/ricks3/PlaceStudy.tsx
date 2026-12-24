/* B188 study, not a video: four sets that are not a village, from places.tsx, each with its people dressed for the place.
   npx remotion still src/ricks3/entry.tsx RicksPlaceStudy out/x.png --gl=angle --props='{"place":"kota"}' --frame=0 (0 wide, 1 closer, 2 low or high, 3 to 62 a moving camera); kota | tambang | pelabuhan | pabrik */
import React from "react";
import { RicksScene, type SceneDef } from "./Scene.tsx";
import { Bike } from "./Set.tsx";
import { V, lens, type Cam } from "./core.ts";
import { makeCast } from "./act.ts";
import { ROLE_SAMPLES, type Role } from "./roles.ts";
import type { Person } from "./draw.ts";
import { PaintedGround, PaintedSky } from "./yard.tsx";
import { Angkot, Barrier, Bollard, CargoShip, Container, Conveyor, Curb, DumpTruck, Excavator, Hall, HarbourCrane, Heap, PitWall, PressMachine, Ruko, Tank, TiangListrik, Tower } from "./places.tsx";

const cam = (x: number, y: number, z: number, lx: number, ly: number, lz: number): Cam => ({ pos: V(x, y, z), look: V(lx, ly, lz) });
const who = (r: Role, o: Partial<Person> = {}): Person => ({ ...ROLE_SAMPLES.find(([k]) => k === r)![1], detail: true, ...o });
const R = Math.PI / 2, WIDE = lens(cam(0.1, 1.5, 6.2, -0.1, 1.75, 0), 56);
const Line: React.FC<{ at: [number, number, number]; size: [number, number]; color?: string }> = ({ at, size, color = "#f1ead8" }) => <mesh position={at} rotation={[-R, 0, 0]} receiveShadow><planeGeometry args={size} /><meshStandardMaterial color={color} roughness={0.9} /></mesh>;

const Kota = (t: number) => <>
  <PaintedSky t={t} land={false} /><PaintedGround tones={["#5d6270", "#6d7280", "#7f8390"]} size={[200, 200]} at={[0, -0.03, 0]} fleck={0.45} /><PaintedGround tones={["#c4b59c", "#d6c8ae", "#e4d8c0"]} size={[4.6, 90]} at={[-1.3, 0.001, -35]} fleck={0.35} /><Curb x={1.0} z={[-50, 8]} />
  {Array.from({ length: 14 }, (_, i) => <Line key={i} at={[4.4, -0.02, 6 - i * 4]} size={[0.16, 2]} />)}
  <Ruko p={[-6.6, 0, -1.2]} rot={R} w={4.2} sign="KOPI PAGI" signBg="#7a4a2c" wall="#f0c987" awning={["#3f8f6a", "#f6efe0"]} seed={1} /><Ruko p={[-6.6, 0, -5.4]} rot={R} w={4} floors={4} sign="TOKO MAJU" wall="#a9cfd0" seed={2} /><Ruko p={[-6.6, 0, -9.6]} rot={R} w={4.2} sign="FOTOKOPI" signBg="#2f6fb0" wall="#e9a08a" awning={["#e2a52e", "#f6efe0"]} open={false} seed={3} /><Ruko p={[-6.6, 0, -13.9]} rot={R} w={4.2} floors={4} sign="APOTEK" signBg="#2f9a5a" wall="#efe6d2" awning={["#2f6fb0", "#f6efe0"]} seed={4} /><Ruko p={[-6.6, 0, -18.2]} rot={R} w={4.2} sign="BAKSO" wall="#f0c987" seed={5} />
  {["LAUNDRY", "ROTI", "SALON", "BENGKEL", "BUKU"].map((s, i) => <Ruko key={s} p={[11.4, 0, -4 - i * 4.4]} rot={-R} w={4.2} floors={3 + (i % 2)} sign={s} signBg={["#2f6fb0", "#c8372d", "#8a4a7a", "#3a3a42", "#2f9a5a"][i]} wall={["#e8b9a0", "#cfe0c8", "#f0dca8", "#b9d3e2", "#efe6d2"][i]} seed={11 + i} />)}
  <Tower p={[4.5, 0, -66]} size={[11, 24, 12]} seed={1} /><Tower p={[-9.5, 0, -58]} size={[11, 32, 11]} glass="#8fb7a8" band="#f0e2c4" seed={2} /><Tower p={[17, 0, -60]} size={[12, 34, 12]} glass="#7f9fc4" band="#f2d3b0" seed={3} /><Tower p={[-2.5, 0, -96]} size={[11, 29, 12]} glass="#9cc4d8" band="#d8e2e6" seed={4} />
  <Angkot p={[2.35, 0, -4.6]} rot={0.06} /><Angkot p={[6.3, 0, -13]} rot={Math.PI} color="#d8543a" stripe="#f6efe0" route="12" /><Bike p={[-2.6, 0, -2.2]} rot={0.5} col="#d8342c" /><TiangListrik p={[0.62, 0, -7]} /><TiangListrik p={[0.62, 0, -21]} />
</>;
const Tambang = (t: number) => <>
  <PaintedSky t={t} /><PaintedGround tones={["#a8693e", "#c4834c", "#d9a064"]} size={[220, 220]} fleck={1} />
  <PitWall at={[0, 0, 2]} r={17} /><Excavator p={[-2.7, 0, -6.6]} rot={0.62} reach={0.2} /><DumpTruck p={[3.5, 0, -9.4]} rot={-0.6} /><DumpTruck p={[-7, 0, -13]} rot={1.9} color="#d8703a" load={null} />
  <Heap p={[1.35, 0, -2.6]} r={0.95} h={0.75} n={110} /><Heap p={[-4.2, 0, -1.6]} r={1.9} h={1.5} seed={9} /><Barrier p={[-1.75, 0, -0.9]} rot={0.3} w={1.2} />
</>;
const Pelabuhan = (t: number) => <>
  <PaintedSky t={t} land={false} /><PaintedGround tones={["#2f86a8", "#3f9dbd", "#63b9d0"]} size={[400, 300]} at={[0, -1.4, -140]} fleck={0} /><PaintedGround tones={["#a9a59c", "#bcb7ab", "#cfc9bb"]} size={[80, 34]} at={[0, 0, 0]} fleck={0.4} /><mesh position={[0, -0.72, -17.02]}><boxGeometry args={[80, 1.4, 0.1]} /><meshStandardMaterial color="#8d8a84" /></mesh>
  <Line at={[-0.2, 0.01, -3.4]} size={[30, 0.18]} color="#f2c53a" /><Line at={[0.9, 0.01, -13]} size={[0.16, 8]} color="#f2c53a" />
  <CargoShip p={[8, -1.0, -28]} /><HarbourCrane p={[1.8, 0, -12.6]} />
  <Container p={[-3.9, 0, -5.5]} color="#2f7fb0" seed={2} /><Container p={[-3.8, 2.62, -5.4]} rot={0.02} color="#e2a52e" seed={3} /><Container p={[-3.95, 5.24, -5.5]} color="#c8472f" seed={4} /><Container p={[4.4, 0, -5]} rot={-0.02} color="#4f9a5a" seed={5} /><Container p={[4.45, 2.62, -5]} rot={0.015} color="#c8472f" seed={6} /><Container p={[7.1, 0, -5.4]} color="#e8e2d2" seed={8} /><Container p={[-6.7, 0, -5.6]} color="#c8472f" seed={9} />
  <Bollard p={[-1.2, 0, -15.8]} /><Bollard p={[1.5, 0, -2.0]} />
</>;
const Pabrik = (t: number) => <>
  <PaintedSky t={t} /><PaintedGround tones={["#8f9aa0", "#a3adb1", "#b8c0c2"]} size={[60, 60]} fleck={0.35} /><Hall />
  {[-1.75, 1.35].map((x) => <Line key={x} at={[x, 0.01, -4]} size={[0.12, 22]} color="#f2c53a" />)}
  <Conveyor p={[2.35, 0, -2.4]} len={9} t={t} /><PressMachine p={[-3.4, 0, -4.4]} rot={0.35} ram={0.5 - 0.5 * Math.cos(t * 3)} /><PressMachine p={[-3.5, 0, -9.3]} rot={0.3} color="#d98a3a" ram={0.5 + 0.5 * Math.cos(t * 3)} /><Tank p={[1.6, 0, -11.6]} h={3.4} /><Tank p={[3.9, 0, -11.4]} h={2.7} color="#e8c27a" />
</>;
type Place = { set: (t: number) => React.ReactNode; a: Person; b: Person; at?: [[number, number], [number, number]]; fa: string; fb: string; shots: Cam[]; to: Cam };
const go = (x: number, y: number, z: number): Cam => ({ ...WIDE, pos: V(x, y, z) });
const PLACES: Record<string, Place> = {
  kota: { set: Kota, a: who("pegawai"), b: who("kurir"), fa: "surprise", fb: "proud", shots: [WIDE, lens(cam(0.3, 1.6, 1.2, -2.6, 2.4, -6), 58), lens(cam(2.4, 5.6, 9, -0.6, 1.6, -5), 52)], to: go(0.8, 1.7, 5.6) },
  tambang: { set: Tambang, a: who("tukang"), b: who("tukang", { head: "lonjong", eyeGap: 1.15, eyeSize: 1.2, lids: 0, brow: "pendek", mouthW: 0.9, headAspect: undefined, mark: "tahi", hair: "short", hatColor: "#f7f6f1", shirt: "#4f6f8f", shirt2: "#c9dc3a" }), fa: "angry", fb: "worried", shots: [WIDE, lens(cam(-0.6, 1.7, 0.6, -0.3, 1.9, -7), 56), lens(cam(-3, 8.5, 10, 0, 0.6, -4), 52)], to: go(-0.7, 1.7, 5.6) },
  pelabuhan: { set: Pelabuhan, a: who("tukang", { hatColor: "#2f7fb0", shirt: "#e9e4d6" }), b: who("sopir"), fa: "laugh", fb: "sheepish", shots: [WIDE, lens(cam(-0.3, 1.6, 0.2, 1.4, 4.4, -12), 62), lens(cam(-3.5, 9, 11, 0.5, 2.2, -8), 54)], to: go(0.9, 1.7, 5.6) },
  pabrik: { set: Pabrik, a: who("montir"), b: who("tukang", { shirt: "#dfe6ea", hatColor: "#f7f6f1", shirt2: "#2f8a86" }), fa: "proud", fb: "doubt", shots: [WIDE, lens(cam(-0.2, 1.7, 0.2, -2.6, 1.9, -5), 60), lens(cam(1.2, 4.6, 6.4, -0.3, 1.2, -4), 56)], to: go(-0.6, 1.7, 5.6) },
};
export const PLACE_NAMES = Object.keys(PLACES), PLACE_STUDY_FRAMES = 63;
const defOf = (P: Place): SceneDef => ({
  seconds: PLACE_STUDY_FRAMES / 30, parts: [], extras: (t) => P.set(t), shots: [...P.shots.map((a, i) => ({ from: i / 30, a })), { from: P.shots.length / 30, a: WIDE, b: P.to }],
  cast: makeCast([{ name: "a", person: P.a, at: [-0.85, 0.9], seed: 4, lively: true }, { name: "b", person: P.b, at: [0.55, 1.0], seed: 9, lively: true }], { a: [{ t: -2, attend: "b" }, { t: -2, face: P.fa as never, dur: 9 }], b: [{ t: -2, attend: "a" }, { t: -2, face: P.fb as never, dur: 9 }] }),
});
const DEFS = Object.fromEntries(Object.entries(PLACES).map(([k, p]) => [k, defOf(p)]));
export const RicksPlaceStudy: React.FC<{ place?: string }> = ({ place = "kota" }) => <RicksScene def={DEFS[place]} />;
