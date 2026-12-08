// B133 and B134 without a render (node scripts/ricks3Frames.mts <slug> [--all]): loads the video's cast.ts, plays its shots and its cast and checks what each frame shows.
// B133: nobody in frame is seen from more than 60 degrees above and taller than 10 % of the frame (a flat card from above looks squashed, whatever the shot's label).
// B134: the middle of every aerial frame shows at least 7 people (3 walking), of every wide frame at least 4.
// The videos made before B133/B134 are skipped (ian: "jangan perbaiki yang sudah ada"); --all checks them too (the test uses it).
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
import * as THREE from "three";
registerHooks({ load: (url, ctx, next) => next(url, url.endsWith(".json") ? { ...ctx, importAttributes: { ...ctx.importAttributes, type: "json" } } : ctx) });

export const BEFORE_B133 = ["alasan-ilmiah-di-balik-laranga", "ibu-kos-yang-selalu-memasukkan", "penjual-berondong-yang-memangg", "penjual-es-balok-yang-mengubur", "penjual-kelapa-muda-yang-membu",
  "petani-cabai-yang-menabur-abu", "telur-baru-dibeli-kok-malah-di", "tukang-bambu-yang-merendam-bam", "tukang-cor-yang-menyiram-lanta", "tukang-tahu-yang-menuang-air-a"];
export const STEEP_DEG = 60, STEEP_MAX = 0.1, AERIAL_MIN = 7, AERIAL_WALK = 3, WIDE_MIN = 3;

export async function frameProblems(slug: string): Promise<string[]> {
  const { camAt } = await import("../src/ricks3/core.ts");
  const m = await import(pathToFileURL(path.join(import.meta.dirname, "..", "videos", slug, "cast.ts")).href);
  const { cast, shots, TOTAL } = m;
  const pc = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.05, 500);
  const view = (t: number) => {
    const cam = camAt(shots, t, TOTAL);
    pc.fov = cam.fov ?? 40; pc.position.copy(cam.pos); pc.lookAt(cam.look); pc.updateProjectionMatrix(); pc.updateMatrixWorld();
    const f = cam.look.clone().sub(cam.pos).normalize(), half = Math.tan(((pc.fov / 2) * Math.PI) / 180);
    const seen = (cast.actors(t, cam) as { key: string; W: number; x: number; y: number; z: number }[]).map((a) => {
      const chest = new THREE.Vector3(a.x, a.y + 1.5 * a.W, a.z), d = chest.clone().sub(cam.pos).dot(f), n = chest.clone().project(pc);
      const deg = (Math.atan2(cam.pos.y - chest.y, Math.hypot(cam.pos.x - a.x, cam.pos.z - a.z)) * 180) / Math.PI;
      return { a, deg, frac: (3 * a.W) / (2 * d * half), inFrame: d > 0 && Math.abs(n.x) <= 1 && Math.abs(n.y) <= 1 };
    }).filter((s) => s.inFrame);
    return { cam, seen };
  };
  const out: string[] = [];
  // B133: every 0.1 s, grouped into one line per person and run of frames
  const runs = new Map<string, { from: number; to: number; deg: number; frac: number }>();
  const flush = (k: string) => { const r = runs.get(k)!; out.push(`B133 ${k} at ${r.from.toFixed(1)}-${r.to.toFixed(1)}s: seen from ${r.deg.toFixed(0)} degrees above at ${(r.frac * 100).toFixed(0)} % of the frame high (at most ${STEEP_MAX * 100} % when steeper than ${STEEP_DEG}): keep people out of a steep frame or lower the camera`); runs.delete(k); };
  for (let i = 0; i * 0.1 < TOTAL; i++) {
    const t = i * 0.1, bad = new Set<string>();
    for (const s of view(t).seen) if (s.deg > STEEP_DEG && s.frac > STEEP_MAX) {
      bad.add(s.a.key); const r = runs.get(s.a.key);
      if (r) Object.assign(r, { to: t, deg: Math.max(r.deg, s.deg), frac: Math.max(r.frac, s.frac) }); else runs.set(s.a.key, { from: t, to: t, deg: s.deg, frac: s.frac });
    }
    for (const k of [...runs.keys()]) if (!bad.has(k)) flush(k);
  }
  for (const k of [...runs.keys()]) flush(k);
  // B134: the middle of every aerial and wide shot
  (shots as { from: number; size?: string; a: { size?: string } }[]).forEach((s, i) => {
    const size = s.size ?? s.a.size; if (size !== "aerial" && size !== "wide") return;
    const t = (s.from + (shots[i + 1]?.from ?? TOTAL)) / 2, { cam, seen } = view(t);
    const moved = (k: string) => { const p = (u: number) => (cast.actors(u, cam) as { key: string; x: number; z: number }[]).find((a) => a.key === k)!; const a = p(t - 0.25), b = p(t + 0.25); return Math.hypot(a.x - b.x, a.z - b.z) > 0.15; };
    const need = size === "aerial" ? AERIAL_MIN : WIDE_MIN, walk = size === "aerial" ? seen.filter((x) => moved(x.a.key)).length : need;
    if (seen.length < need || (size === "aerial" && walk < AERIAL_WALK))
      out.push(`B134 the ${size} at ${s.from.toFixed(1)}s shows ${seen.length} people${size === "aerial" ? `, ${walk} walking` : ""} (at least ${need}${size === "aerial" ? `, ${AERIAL_WALK} walking` : ""}): add extras in the frame (passers-by, a vendor, kids, a rider)`);
  });
  return out;
}

if (import.meta.main) {
  const slug = process.argv[2], all = process.argv.includes("--all");
  if (!slug) { console.error("usage: node scripts/ricks3Frames.mts <slug> [--all]"); process.exit(2); }
  if (!all && BEFORE_B133.includes(slug)) { console.log(`${slug}: made before B133/B134, not checked`); process.exit(0); }
  const p = await frameProblems(slug);
  console.log(p.length ? p.join("\n") : `${slug}: frames ok (B133, B134)`);
  process.exit(p.length ? 1 : 0);
}
