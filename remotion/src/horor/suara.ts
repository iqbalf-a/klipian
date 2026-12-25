/* The sound kit of the horror look (Node only: a video's sfx.ts imports it, never its index.tsx): noise, sines and filters in a loop with an echo (alat), and the mix with the voices (campur). */
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

export const R = 48000, TAU = 2 * Math.PI;
let seed = 7; export const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647) * 2 - 1;
/** two-pole filter: kind "lp" | "hp" | "bp" */
export const filt = (kind: "lp" | "hp" | "bp", f: number, q = 0.8) => { let a = 0, b = 0; return (x: number, fr = f) => { const g = Math.tan((Math.PI * Math.min(fr, 20000)) / R), k = 1 / q, h = (x - (g + k) * a - b) / (1 + g * (g + k)), bp = g * h + a, lp = g * bp + b; a = g * h + bp; b = g * bp + lp; return kind === "lp" ? lp : kind === "hp" ? h : bp * k; }; };
/** an empty loop of so many seconds with the tools to fill it; done() adds the echo and returns the wav */
type Where = { gain?: number; pan?: number; room?: number };
export function alat(long: number, late: (out: Float32Array[]) => void = () => {}) {
  const N = R * long; seed = 7; const dry = [new Float32Array(N), new Float32Array(N)], wet = new Float32Array(N);
  /** adds fn(seconds since start) for len seconds; pan -1 left .. 1 right; room = how much echo; sounds that pass the end run on at the start */
  const add = (at: number, len: number, fn: (t: number) => number, { gain = 1, pan = 0, room = 0.25 }: Where = {}) => { const s = Math.round(((at + long) % long) * R); for (let i = 0; i < len * R; i++) { const v = fn(i / R) * gain, k = (s + i) % N; dry[0][k] += v * Math.sqrt((1 - pan) / 2); dry[1][k] += v * Math.sqrt((1 + pan) / 2); wet[k] += v * room; } };
  const hitAt = (at: number, { f = 90, body = 0.09, click = 1400, noise = 0.5, ...o }: Where & { f?: number; body?: number; click?: number; noise?: number }) => { const n = filt("bp", click, 0.9); add(at, 0.4, (t) => Math.min(1, t * 900) * (Math.sin(TAU * (f * t + f * 0.02 * (1 - Math.exp(-t * 40)))) * Math.exp(-t / body) + noise * n(rnd()) * Math.exp(-t / 0.018)), o); };
  const done = () => {
    // the corridor's echo: combs of different length left and right, run twice so the tail closes the loop
    const out = [0, 1].map((c) => { const y = Float32Array.from(dry[c]); for (const [ms, fb] of [[31 + c * 2, 0.72], [43 - c * 3, 0.7], [59 + c, 0.66], [71 - c * 2, 0.62]]) { const d = Math.round(ms * 48), buf = new Float32Array(d), lp = filt("lp", 2600); for (let i = 0; i < 2 * N; i++) { const v = buf[i % d]; buf[i % d] = wet[i % N] + lp(v) * fb; if (i >= N) y[i - N] += v * 0.3; } } return y; });
    late(out);
    let peak = 0; for (const o of out) for (const v of o) peak = Math.max(peak, Math.abs(v)); if (!Number.isFinite(peak)) throw new Error("a sound gave NaN");
    const b = Buffer.alloc(44 + N * 4); b.write("RIFF", 0); b.writeUInt32LE(36 + N * 4, 4); b.write("WAVEfmt ", 8); b.writeUInt32LE(16, 16); b.writeUInt16LE(1, 20); b.writeUInt16LE(2, 22); b.writeUInt32LE(R, 24); b.writeUInt32LE(R * 4, 28); b.writeUInt16LE(4, 32); b.writeUInt16LE(16, 34); b.write("data", 36); b.writeUInt32LE(N * 4, 40);
    for (let i = 0; i < N; i++) for (let c = 0; c < 2; c++) b.writeInt16LE(Math.round((out[c][i] / peak) * 0.9 * 32767), 44 + i * 4 + c * 2); return b;
  };
  return { N, R, TAU, rnd, filt, add, hitAt, done };
}

/** one line of the story: cut = where it lies in that person's wav, at = when it is heard, until = when its subtitle leaves */
export type Line = { who: string; cut: [number, number]; at: number; db: number; say: string; until: number };
/** where a voice is heard from, as an ffmpeg chain: DEKAT the one who films, close to the ear; jauh() somebody in another room (gain left, gain right) */
export const DEKAT = "highpass=f=85,acompressor=threshold=-24dB:ratio=3:attack=4:release=90:makeup=1.6,aecho=1:0.7:38|61:0.08|0.05,pan=stereo|c0=c0|c1=c0";
export const jauh = (l: number, r: number) => `highpass=f=190,lowpass=f=5200,acompressor=threshold=-24dB:ratio=2.5:attack=4:release=120:makeup=1.6,aecho=0.9:0.8:47|83|131:0.2|0.14|0.09,pan=stereo|c0=${l}*c0|c1=${r}*c0`;
/** the finished sound as [left, right]: the lines cut out of <who>.wav in the video's folder and set at their times, the effects a little lower under them. Needs ffmpeg on the PATH. */
export function campur(dir: string, long: number, bed: Buffer, said: Line[], from: Record<string, string>, db = 9.5): [Float32Array, Float32Array] {
  const who = [...new Set(said.map((s) => s.who))];
  for (const w of who) { if (!from[w]) throw new Error(`the sound does not say where ${w} is heard from`); if (!fs.existsSync(path.join(dir, `${w}.wav`))) throw new Error(`no voice ${w}.wav in ${dir}`); }
  const line = ({ who: w, cut: [a, b], at, db: k }: Line, i: number) => `[${who.indexOf(w) + 1}:a]atrim=${a}:${b},asetpts=PTS-STARTPTS,aresample=48000,afade=t=in:d=0.012,afade=t=out:st=${(b - a - 0.06).toFixed(3)}:d=0.06,volume=${k}dB,adelay=${Math.round(at * 1000)}[l${i}]`;
  const group = (w: string, n: number) => { const k = said.flatMap((s, i) => (s.who === w ? [`[l${i}]`] : [])); return `${k.join("")}amix=${k.length}:normalize=0:duration=longest,${from[w]},apad=whole_dur=${long},atrim=0:${long}[p${n}]`; };
  const mix = [...said.map(line), ...who.map(group), `${who.map((_, n) => `[p${n}]`).join("")}amix=${who.length}:normalize=0,asplit[v][key]`, "[0:a]volume=-3dB[bed]", "[bed][key]sidechaincompress=threshold=0.04:ratio=2.5:attack=12:release=260[low]", `[low][v]amix=2:normalize=0:duration=first,volume=${db}dB,alimiter=limit=0.84:level=0:latency=1,atrim=0:${long}`].join(";");
  const raw = execFileSync("ffmpeg", ["-v", "error", "-i", "pipe:0", ...who.flatMap((w) => ["-i", path.join(dir, `${w}.wav`)]), "-filter_complex", mix, "-ar", "48000", "-f", "f32le", "pipe:1"], { input: bed, maxBuffer: 1 << 28 });
  const all = new Float32Array(raw.buffer.slice(raw.byteOffset, raw.byteOffset + raw.length)), n = all.length / 2;
  return [Float32Array.from({ length: n }, (_, i) => all[2 * i]), Float32Array.from({ length: n }, (_, i) => all[2 * i + 1])];
}
