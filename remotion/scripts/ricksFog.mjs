// B110: measure every decoded frame. The vignette darkens the corners and
// the CAST layer, titles and captions can still cover most of a lost world.
import { spawnSync } from "node:child_process";

const width = 54, height = 96, bytes = width * height * 3;

export function fogFrames(rgb) {
  if (!rgb.length || rgb.length % bytes) throw new Error("Incomplete frame data in Ricks fog check");
  const coverage = [], upper = [], flashes = [];
  for (let start = 0; start < rgb.length; start += bytes) {
    let top = 0, bottom = 0;
    for (let i = start; i < start + bytes; i += 3) {
      if (Math.abs(rgb[i] - 212) < 14 && Math.abs(rgb[i+1] - 235) < 14 && Math.abs(rgb[i+2] - 251) < 10) {
        if (i < start + bytes / 2) top++;
        else bottom++;
      }
    }
    if (top > 0.6 * width * height / 2) upper.push(coverage.length);
    coverage.push((top + bottom) / (width * height));
  }
  // A static pale sky is not a flash. Only stop export for an isolated
  // jump covering a substantial part of the picture.
  for (let i = 1; i < coverage.length - 1; i++) {
    if (coverage[i] > 0.32 && coverage[i] - Math.max(coverage[i-1], coverage[i+1]) > 0.25) flashes.push(i);
  }
  return { frames: coverage.length, flashes, suspects: [...new Set([...upper, ...flashes])].sort((a,b) => a-b) };
}

export function scanFog(file) {
  const result = spawnSync("ffmpeg", ["-v", "error", "-nostdin", "-xerror", "-i", file, "-an",
    "-vf", `scale=${width}:${height}`, "-fps_mode", "passthrough", "-pix_fmt", "rgb24", "-f", "rawvideo", "-"],
    { maxBuffer: 128 * 1024 * 1024 });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error("Ricks fog check failed: " + result.stderr.toString().slice(-400));
  return fogFrames(result.stdout);
}
