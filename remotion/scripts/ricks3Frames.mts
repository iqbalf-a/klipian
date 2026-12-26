// B133 and B134 without a render (node scripts/ricks3Frames.mts <slug> [--all]): loads the video's cast.ts, plays its shots and its cast and checks what each frame shows.
// B133: nobody in frame is seen from more than 60 degrees above and taller than 10 % of the frame (a flat card from above looks squashed, whatever the shot's label).
// B134: the middle of every aerial frame shows at least 7 people (3 walking), of every wide frame at least 4.
// B140: the start, middle and end of every aerial and wide frame, by rays through a 27 x 48 grid of the frame against the houses of the video's .tsx (`<House p={[..]}
//   size={[..]} />` written with numbers) and the ground: (a) houses nearer than the shot's target cover at most 10 % of the frame; (b) at most 15 % of the frame is bare
//   ground (ground more than 1.5 m from any house, solid, person, mover (a vehicle: 2 m round its point) or FILLED area: cast.ts `export const FILLED = [{ x: [x0, x1], z: [z0, z1] }]`, beds, stalls, gardens); (c) every aerial shows at least 2 MOVERS (cast.ts `export const MOVERS = [{ id, at: (t) => [x, z] }]`:
//   a motorbike, a cart, a bicycle passing) moving in frame; (d) every House sets `tile` (a `craft` one has real tiles, B187) and has a window every 3 m of front (windows >= w / 3).
// B142: every 0.1 s the camera is outside every MOVER's box (2.6 m half length along its heading, 1.1 m half width, 3.2 m high) and, while the mover is
//   in front of it, 0.5 m clear of it: a passing vehicle never drives through or brushes the lens (the bakso shot at 1:01 went white and blue as the factory
//   truck passed 25 cm in front of it).
// B160: no arm crosses the chest to an operate grip (cast.actors marks `crossed`, act.ts CROSS).
// B212: in a video whose people are `loose` (B211) the biggest head is 25 % of the frame width in a medium shot, 33 % in a close one; at most two shots are a `peak`.
// The videos made before B133/B134 (B140) are skipped (ian: "jangan perbaiki yang sudah ada"); --all checks them too (the test uses it).
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
import { readdirSync, readFileSync } from "node:fs";
import * as THREE from "three";
import { EAVES } from "../src/ricks3/core.ts";
registerHooks({ load: (url, ctx, next) => next(url, url.endsWith(".json") ? { ...ctx, importAttributes: { ...ctx.importAttributes, type: "json" } } : ctx) });

export const BEFORE_B133 = ["alasan-ilmiah-di-balik-laranga", "ibu-kos-yang-selalu-memasukkan", "penjual-berondong-yang-memangg", "penjual-es-balok-yang-mengubur", "penjual-kelapa-muda-yang-membu",
  "petani-cabai-yang-menabur-abu", "telur-baru-dibeli-kok-malah-di", "tukang-bambu-yang-merendam-bam", "tukang-cor-yang-menyiram-lanta", "tukang-tahu-yang-menuang-air-a"];
export const BEFORE_B140 = [...BEFORE_B133, "bu-yanti-selalu-menjemur-kasur"];
export const MOVER_R = 2, FORE_MAX = 0.1, BARE_MAX = 0.15, BARE_R = 1.5, AERIAL_MOVERS = 2, WINDOW_EVERY = 3;
export const MOVER_LEN = 2.6, MOVER_WIDE = 1.1, MOVER_HIGH = 3.2, MOVER_CLEAR = 0.5;
/** B142: the point is inside the box of a mover at `at(t)` (its heading from where it is 0.1 s before and after), grown by `clear` m */
export function inMover(p: { x: number; y: number; z: number }, at: (t: number) => [number, number], t: number, clear = 0): boolean {
  if (p.y > MOVER_HIGH + clear) return false;
  const [x, z] = at(t), [a, b] = at(t - 0.1), [c, d] = at(t + 0.1), hx = c - a, hz = d - b, n = Math.hypot(hx, hz), dx = p.x - x, dz = p.z - z;
  if (n < 1e-6) return Math.hypot(dx, dz) < MOVER_WIDE + clear;   // a parked one
  return Math.abs((dx * hx + dz * hz) / n) < MOVER_LEN + clear && Math.abs((dx * hz - dz * hx) / n) < MOVER_WIDE + clear;
}
export const SIGN_MIN = 0.06, SIGN_EDGE = 0.95, CROSS_HELD = 0.3;   // B153: a sign narrower than 6 % of the frame is too small to read and is not checked
export const STEEP_DEG = 60, STEEP_MAX = 0.1, AERIAL_MIN = 7, AERIAL_WALK = 3, WIDE_MIN = 3;

export const HEAD_MAX: Record<string, number> = { medium: 0.25, close: 0.33 }, HEAD_SLACK = 0.03, PEAKS = 2;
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
  (shots as { from: number; glide?: number; size?: string; a: { size?: string } }[]).forEach((s, i) => {
    const size = s.size ?? s.a.size; if (size !== "aerial" && size !== "wide") return;
    const t = (s.from + (s.glide ?? 0) + (shots[i + 1]?.from ?? TOTAL)) / 2, { cam, seen } = view(t);
    const moved = (k: string) => { const p = (u: number) => (cast.actors(u, cam) as { key: string; x: number; z: number }[]).find((a) => a.key === k)!; const a = p(t - 0.25), b = p(t + 0.25); return Math.hypot(a.x - b.x, a.z - b.z) > 0.15; };
    const need = size === "aerial" ? AERIAL_MIN : WIDE_MIN, walk = size === "aerial" ? seen.filter((x) => moved(x.a.key)).length : need;
    if (seen.length < need || (size === "aerial" && walk < AERIAL_WALK))
      out.push(`B134 the ${size} at ${s.from.toFixed(1)}s shows ${seen.length} people${size === "aerial" ? `, ${walk} walking` : ""} (at least ${need}${size === "aerial" ? `, ${AERIAL_WALK} walking` : ""}): add extras in the frame (passers-by, a vendor, kids, a rider)`);
  });
  // B212: the biggest head of every medium and close shot, after its glide
  if (/\bloose:\s*true\b/.test(readFileSync(path.join(import.meta.dirname, "..", "videos", slug, "cast.ts"), "utf8"))) {
    const list = shots as { from: number; glide?: number; size?: string; peak?: true; a: { size?: string } }[], peaks = list.filter((s) => s.peak);
    if (peaks.length > PEAKS) out.push(`B212 ${peaks.length} shots are a \`peak\` (at most ${PEAKS}): keep the very big face for the strongest feeling`);
    list.forEach((s, i) => {
      const size = s.size ?? s.a.size ?? "", max = HEAD_MAX[size]; if (!max || s.peak) return;
      let big = 0, who = "";
      for (let t = s.from + (s.glide ?? 0); t < (list[i + 1]?.from ?? TOTAL); t += 0.1) {
        const c = camAt(shots, t, TOTAL), f = c.look.clone().sub(c.pos).normalize(), h = 2 * Math.tan(((c.fov ?? 40) * Math.PI) / 360);
        for (const a of cast.actors(t, c) as { key: string; W: number; x: number; y: number; z: number; drop: number }[]) {
          const d = new THREE.Vector3(a.x, a.y + (2.54 - a.drop) * a.W, a.z).sub(c.pos), z = d.dot(f); if (z < 0.3 || Math.sqrt(Math.max(0, d.lengthSq() - z * z)) / (z * h) > 0.45) continue;
          const w = (a.W / (z * h)) * (16 / 9); if (w > big) { big = w; who = a.key; }
        }
      }
      if (big > max + HEAD_SLACK) out.push(`B212 the ${size} at ${s.from.toFixed(1)}s: the head of ${who} is ${(big * 100).toFixed(0)} % of the frame width (at most ${max * 100} %): move the camera back, dolly(cam, -${(big / max - 1).toFixed(2)}), or mark one of at most ${PEAKS} \`peak: true\` shots`);
    });
  }
  // B142: one line per mover and run of frames
  for (const v of (m.MOVERS ?? []) as { id: string; at: (t: number) => [number, number] }[]) {
    let from = -1;
    for (let i = 0; i * 0.1 <= TOTAL + 0.05; i++) {
      const t = i * 0.1, c = camAt(shots, t, TOTAL), [mx, mz] = v.at(t), ahead = (mx - c.pos.x) * (c.look.x - c.pos.x) + (mz - c.pos.z) * (c.look.z - c.pos.z) > 0;
      const hit = t < TOTAL && (inMover(c.pos, v.at, t) || (ahead && inMover(c.pos, v.at, t, MOVER_CLEAR)));
      if (hit && from < 0) from = t;
      if (!hit && from >= 0) { out.push(`B142 the camera at ${from.toFixed(1)}-${(t - 0.1).toFixed(1)}s is inside or within ${MOVER_CLEAR} m of the passing ${v.id}: put the camera on the pavement, out of its lane`); from = -1; }
    }
  }
  // B153: a sign (cast.ts `export const SIGNS = [{ id, corners: [[x, y, z], ...] }]`, its four world corners) is whole in the frame or out of it: every 0.1 s a sign
  // wider than SIGN_MIN of the frame that has a corner inside the frame and a corner outside it is cut (PEMBANGUNAN MASJ at 0:08 and 0:16 of the brick video)
  for (const sg of (m.SIGNS ?? []) as { id: string; corners: [number, number, number][] }[]) {
    let from = -1;
    for (let i = 0; i * 0.1 <= TOTAL + 0.05; i++) {
      const t = i * 0.1, c = camAt(shots, t, TOTAL); pc.fov = c.fov ?? 40; pc.position.copy(c.pos); pc.lookAt(c.look); pc.updateProjectionMatrix(); pc.updateMatrixWorld();
      const f = c.look.clone().sub(c.pos).normalize(), pts = sg.corners.map((q) => new THREE.Vector3(...q)), front = pts.every((q) => q.clone().sub(c.pos).dot(f) > 0.05);
      const n = pts.map((q) => q.clone().project(pc)), inside = n.map((q) => Math.abs(q.x) <= SIGN_EDGE && Math.abs(q.y) <= SIGN_EDGE);   // a margin: a banner sways, and words touching the edge read as cut
      const xs = n.map((q) => q.x), ys = n.map((q) => q.y), wide = (Math.max(...xs) - Math.min(...xs)) / 2, overlaps = Math.max(...xs) > -1 && Math.min(...xs) < 1 && Math.max(...ys) > -1 && Math.min(...ys) < 1;
      const travelling = (shots as { from: number; glide?: number }[]).some((q) => t >= q.from && t < q.from + (q.glide ?? 0));   // B189: a sign may cross the edge while the camera glides past it
      const cut = !travelling && t < TOTAL && front && overlaps && wide >= SIGN_MIN && !inside.every(Boolean);
      if (cut && from < 0) from = t;
      if (!cut && from >= 0) { out.push(`B153 the sign ${sg.id} is cut by the frame edge at ${from.toFixed(1)}-${(t - 0.1).toFixed(1)}s: turn or move the shot so the whole sign is in frame, or keep it out`); from = -1; }
    }
  }
  // B160: while a hand works a grip (operate), its arm never crosses the chest to reach it: the card draws each arm from its own shoulder, so a grip on the far
  // side pulls the arm across while the prop stays where the grip is (the brick knock at 0:35 of the brick video: both arms under the chin, the bricks apart)
  const crossRuns = new Map<string, [number, number][]>();   // per person and hand: the spans it is crossed, 0.1 s apart
  for (let i = 0; i * 0.1 <= TOTAL + 0.05; i++) {
    // B171 a: only a person the shot shows (a person behind the camera of a top-down insert is drawn mirrored on its card and never seen)
    const t = i * 0.1;
    for (const a of view(t).seen.map((s) => s.a) as { key: string; crossed?: string[] }[]) for (const h of a.crossed ?? []) {
      const k = `${a.key} ${h}`, l = crossRuns.get(k) ?? [], last = l[l.length - 1];
      if (last && t - last[1] < 0.15) last[1] = t; else l.push([t, t]); crossRuns.set(k, l);
    }
  }
  // a hand passing across for a moment on its way (under 0.3 s) is not seen; a held cross is
  for (const [k, l] of crossRuns) for (const [a, b] of l) if (b - a >= CROSS_HELD) { const [who, h] = k.split(" "); out.push(`B160 ${who}'s ${h === "l" ? "left" : "right"} hand crosses the body to its grip at ${a.toFixed(1)}-${b.toFixed(1)}s: give that grip to the other hand (gripL is the left one) or move it to the hand's own side`); }
  out.push(...(await b140(slug, m, view)));
  return out;
}

type HouseBox = { box: THREE.Box3; w: number; src: string };
/** B140 d: the houses of the video's .tsx files, written with numbers; problems for the ones that cannot be read or break d */
export function readHouses(slug: string): { houses: HouseBox[]; bad: string[] } {
  const dir = path.join(import.meta.dirname, "..", "videos", slug), houses: HouseBox[] = [], bad: string[] = [];
  const code = readdirSync(dir).filter((f) => f.endsWith(".tsx")).map((f) => readFileSync(path.join(dir, f), "utf8")).join("\n").replace(/\/\*[\s\S]*?\*\//g, "");
  const num = (e: string) => (/^[\d\s.+\-*/()]*$/.test(e.replace(/Math\.PI/g, "3.14159")) ? Number(Function(`return (${e.replace(/Math\.PI/g, "Math.PI")})`)()) : NaN);
  for (const [tag] of code.matchAll(/<House\b[^>]*\/>/g)) {
    const arr = (k: string) => /{\[([^\]]*)\]}/.exec(tag.split(`${k}=`)[1] ?? "")?.[1].split(",").map((x) => num(x.trim())) ?? [];
    const one = (k: string) => { const r = new RegExp(`\\b${k}={([^}]*)}`).exec(tag); return r ? num(r[1]) : undefined; };
    const p = arr("p"), sz = arr("size"), rot = one("rot") ?? 0, pitch = one("pitch") ?? 0.38, tile = one("tile"), win = one("windows") ?? 2, short = tag.slice(0, 70);
    if (p.length !== 3 || sz.length !== 3 || ![...p, ...sz, rot, pitch].every(Number.isFinite)) { bad.push(`B140 d cannot read \`${short}\`: write p, size, rot and pitch of a House with numbers (Math.PI allowed)`); continue; }
    const [w, h, d] = sz, turned = Math.abs(Math.sin(rot)) > 0.7, hx = (turned ? d : w) / 2 + EAVES, hz = (turned ? w : d) / 2 + EAVES;   // B159: the eaves of rumah.tsx
    houses.push({ box: new THREE.Box3(new THREE.Vector3(p[0] - hx, p[1], p[2] - hz), new THREE.Vector3(p[0] + hx, p[1] + h + Math.min(w, d) * pitch, p[2] + hz)), w, src: short });
    if (!/\scraft\b/.test(tag) && (!tile || !Number.isFinite(tile))) bad.push(`B140 d \`${short}\`: set tile={0.45} (roof tiles at their real size, never a few stretched ones)`);
    if (win < w / WINDOW_EVERY) bad.push(`B140 d \`${short}\`: ${win} windows on a ${w} m front (at least ${Math.ceil(w / WINDOW_EVERY)}, one every ${WINDOW_EVERY} m): a big blank wall reads empty`);
  }
  return { houses, bad };
}

type Cam = { pos: THREE.Vector3; look: THREE.Vector3; fov?: number };
async function b140(slug: string, m: Record<string, unknown>, view: (t: number) => { cam: Cam }): Promise<string[]> {
  const { cast, shots, TOTAL, SOLIDS = [], FILLED = [], MOVERS = [] } = m as { cast: { actors: (t: number, c: Cam) => { x: number; z: number }[] }; shots: { from: number; glide?: number; size?: string; a: { size?: string } }[]; TOTAL: number; SOLIDS?: { x: [number, number]; z: [number, number]; t?: [number, number] }[]; FILLED?: { x: [number, number]; z: [number, number] }[]; MOVERS?: { id: string; at: (t: number) => [number, number] }[] };
  const { houses, bad } = readHouses(slug), out = [...bad];
  const pc = new THREE.PerspectiveCamera(40, 1080 / 1920, 0.05, 500), rc = new THREE.Raycaster(), hit = new THREE.Vector3(), ground = new THREE.Plane(new THREE.Vector3(0, 1, 0), 0);
  const rectD = (x: number, z: number, [x0, x1]: [number, number], [z0, z1]: [number, number]) => Math.hypot(Math.max(x0 - x, 0, x - x1), Math.max(z0 - z, 0, z - z1));
  const look = (t: number) => {
    const { cam } = view(t); pc.fov = cam.fov ?? 40; pc.position.copy(cam.pos); pc.lookAt(cam.look); pc.updateProjectionMatrix(); pc.updateMatrixWorld();
    const fwd = cam.look.clone().sub(cam.pos).normalize(), lookD = cam.look.clone().sub(cam.pos).dot(fwd);
    const people = cast.actors(t, cam), movers = MOVERS.map((v) => v.at(t)), solids = [...SOLIDS.filter((s) => !s.t || (t >= s.t[0] && t < s.t[1])), ...FILLED];
    const inside = houses.filter((h) => h.box.containsPoint(cam.pos)), around = houses.filter((h) => !inside.includes(h));
    let fore = 0, bare = 0, n = 0;
    for (let j = 0; j < 48; j++) for (let i = 0; i < 27; i++) {
      n++; rc.setFromCamera(new THREE.Vector2(((i + 0.5) / 27) * 2 - 1, ((j + 0.5) / 48) * 2 - 1), pc);
      let near = Infinity; for (const h of around) if (rc.ray.intersectBox(h.box, hit)) near = Math.min(near, hit.clone().sub(cam.pos).dot(fwd));
      if (near < lookD - 1.5) { fore++; continue; }
      if (!rc.ray.intersectPlane(ground, hit) || hit.clone().sub(cam.pos).dot(fwd) > near) continue;   // sky, or a house behind the target
      const x = hit.x, z = hit.z, d = Math.min(Infinity, ...houses.map((h) => rectD(x, z, [h.box.min.x, h.box.max.x], [h.box.min.z, h.box.max.z])), ...solids.map((s) => rectD(x, z, s.x, s.z)),
        ...people.map((a) => Math.hypot(a.x - x, a.z - z)), ...movers.map(([mx, mz]) => Math.max(0, Math.hypot(mx - x, mz - z) - MOVER_R)));
      if (d > BARE_R) bare++;
    }
    const inFrame = ([x, z]: [number, number]) => { const q = new THREE.Vector3(x, 0.5, z), dd = q.clone().sub(cam.pos).dot(fwd), s = q.project(pc); return dd > 0 && Math.abs(s.x) <= 1 && Math.abs(s.y) <= 1; };
    const moving = MOVERS.filter((v) => inFrame(v.at(t)) && Math.hypot(v.at(t + 0.25)[0] - v.at(t - 0.25)[0], v.at(t + 0.25)[1] - v.at(t - 0.25)[1]) > 0.15).length;
    return { fore: fore / n, bare: bare / n, moving, inside: inside.map((h) => h.src) };
  };
  shots.forEach((s, i) => {
    const size = s.size ?? s.a.size; if (size !== "aerial" && size !== "wide") return;
    const to = shots[i + 1]?.from ?? TOTAL, t0 = s.from + (s.glide ?? 0), ts = [t0 + 0.1, (t0 + to) / 2, to - 0.1], r = ts.map(look);
    const fore = Math.max(...r.map((x) => x.fore)), bare = Math.max(...r.map((x) => x.bare)), moving = r[1].moving;
    const inside = [...new Set(r.flatMap((x) => x.inside))];
    if (inside.length) out.push(`B140 a the ${size} at ${s.from.toFixed(1)}s: the camera stands inside a house (${inside.join("; ")}): move the camera or the house`);
    if (fore > FORE_MAX) out.push(`B140 a the ${size} at ${s.from.toFixed(1)}s: houses in front of the target cover ${(fore * 100).toFixed(0)} % of the frame (at most ${FORE_MAX * 100} %): shoot from the open side or move the houses out of the view`);
    if (bare > BARE_MAX) out.push(`B140 b the ${size} at ${s.from.toFixed(1)}s: ${(bare * 100).toFixed(0)} % of the frame is bare ground (at most ${BARE_MAX * 100} %): a second row of houses behind, a far skyline, stalls, posts and traffic on the open ground`);
    if (size === "aerial" && moving < AERIAL_MOVERS) out.push(`B140 c the aerial at ${s.from.toFixed(1)}s shows ${moving} moving MOVERS (at least ${AERIAL_MOVERS}): a motorbike, a cart or a bicycle passing (cast.ts MOVERS, drawn in world.tsx at at(t))`);
  });
  return out;
}

if (import.meta.main) {
  const slug = process.argv[2], all = process.argv.includes("--all");
  if (!slug) { console.error("usage: node scripts/ricks3Frames.mts <slug> [--all]"); process.exit(2); }
  if (!all && BEFORE_B133.includes(slug)) { console.log(`${slug}: made before B133/B134, not checked`); process.exit(0); }
  const p = (await frameProblems(slug)).filter((l) => all || !l.startsWith("B140") || !BEFORE_B140.includes(slug));
  console.log(p.length ? p.join("\n") : `${slug}: frames ok (B133, B134, B142, B212${!all && BEFORE_B140.includes(slug) ? "; made before B140" : ", B140"})`);
  process.exit(p.length ? 1 : 0);
}
