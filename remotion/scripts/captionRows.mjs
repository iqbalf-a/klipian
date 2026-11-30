// Where do the captions sit? Counts white-pixels-with-black-stroke per row over a whole video (study only). Usage: node scripts/captionRows.mjs <video.webm>
import { execFileSync } from "node:child_process";
const [w, h] = [270, 480], buf = execFileSync("ffmpeg", ["-v", "error", "-i", process.argv[2], "-vf", `fps=4,scale=${w}:${h},format=gray`, "-f", "rawvideo", "-"], { maxBuffer: 1 << 30 });
const n = buf.length / (w * h), rows = new Float64Array(h);
for (let f = 0; f < n; f++) { const o = f * w * h; for (let y = 0; y < h; y++) { let c = 0; for (let x = 4; x < w - 4; x++) { const v = buf[o + y * w + x]; if (v >= 245 && (buf[o + y * w + x - 4] <= 40 || buf[o + y * w + x + 4] <= 40)) c++; } rows[y] += c; } }
const sm = Array.from(rows, (_, y) => { let s = 0; for (let k = -3; k <= 3; k++) s += rows[Math.min(h - 1, Math.max(0, y + k))]; return s; });
const top = [...sm.keys()].sort((a, b) => sm[b] - sm[a]).slice(0, 1)[0];
const band = [...sm.keys()].filter((y) => sm[y] > sm[top] * 0.5); console.log(process.argv[2].split("/").pop(), "frames", n, "peak row %", (top / h * 100).toFixed(1), "band %", (Math.min(...band) / h * 100).toFixed(1), "-", (Math.max(...band) / h * 100).toFixed(1));
