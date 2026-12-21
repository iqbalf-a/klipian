/* A blocky video's framing by numbers (DESIGN-blocky.md 14 m, B154), before any still: for each shot of videos/<slug>/cast.ts (its `shots`, `placeOf`, `PEOPLE`),
   at the shot's middle, every person within 18 studs with the distance and where the body's middle lands on the 9:16 screen (x, y in -1..1).
   "!!" a body within 2.3 studs of the lens (the camera is in a person), "--" out of frame, blank in frame. It does not know who is hidden at that
   moment or what the set covers: the stills sheet still decides. Run: npx tsx scripts/blockyCamCheck.mts <slug> [t ...] (only the shots holding t). */
const slug = process.argv[2];
const c = await import(`../videos/${slug}/cast.ts`);
const sub = (a: number[], b: number[]) => a.map((v, i) => v - b[i]);
const cross = (a: number[], b: number[]) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const nrm = (a: number[]) => { const l = Math.hypot(...a); return a.map((v) => v / l); };
const dot = (a: number[], b: number[]) => a.reduce((s, v, i) => s + v * b[i], 0);
const who = [...new Set(["hero", ...c.PEOPLE, ...Object.keys(c.LEGS ?? {})])];
const only = process.argv.slice(3).map(Number);
c.shots.forEach((s: any, i: number) => {
  const end = i + 1 < c.shots.length ? c.shots[i + 1].from : s.from + 0.7, t = (s.from + end) / 2;
  if (only.length && !only.some((o) => o >= s.from && o < end)) return;
  const cam = s.cam(t), f = nrm(sub(cam.look, cam.pos)), r = nrm(cross(f, [0, 1, 0])), u = cross(r, f);
  const tv = Math.tan(((cam.fov ?? 46) * Math.PI) / 360), th = tv * 9 / 16;
  const rows: string[] = [];
  for (const w of who) {
    let p: number[]; try { p = c.placeOf(w, t).p; } catch { continue; } let best = 99, inF = false, xs = "";
    for (const y of [0.3, 1.8, 3.3]) {
      const d = sub([p[0], y, p[2]], cam.pos), z = dot(d, f); best = Math.min(best, Math.hypot(...d));
      if (z > 0.2) { const x = dot(d, r) / z / th, yy = dot(d, u) / z / tv; if (Math.abs(x) < 1 && Math.abs(yy) < 1) inF = true; if (y === 1.8) xs = `${x.toFixed(2)},${yy.toFixed(2)}`; }
    }
    if (best < 18) rows.push(`${best < 2.3 ? "!!" : inF ? "  " : "--"}${w}@${best.toFixed(1)}(${xs})`);
  }
  console.log(`${t.toFixed(2)} ${s.what.slice(0, 50)}\n    ${rows.join(" ")}`);
});
