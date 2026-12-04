// node scripts/polyhaven.mjs <id...>   -> public/textures/ph/<id>_Diffuse.jpg, _nor_gl.jpg, _Rough.jpg (1k) from Poly Haven (CC0, polyhaven.com), for the ricks3
// "rich" set look (B99). An id already there is skipped. Find ids at https://polyhaven.com/textures (the last part of a texture's URL).
import path from "node:path";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "public", "textures", "ph");
const ids = process.argv.slice(2);
if (!ids.length) { console.error("usage: node scripts/polyhaven.mjs <id...>"); process.exit(1); }
mkdirSync(DIR, { recursive: true });
const get = async (u) => { const r = await fetch(u, { headers: { "User-Agent": "klipian-textures" } }); if (!r.ok) throw new Error(`${r.status} ${u}`); return r; };
for (const id of ids) {
  if (!/^[a-z0-9_]+$/.test(id)) { console.error(`bad id ${id}`); process.exitCode = 1; continue; }
  if (["Diffuse", "nor_gl", "Rough"].every((m) => existsSync(path.join(DIR, `${id}_${m}.jpg`)))) { console.log(`${id}: already there`); continue; }
  try {
    const files = await (await get(`https://api.polyhaven.com/files/${id}`)).json();
    for (const m of ["Diffuse", "nor_gl", "Rough"]) {
      const u = files?.[m]?.["1k"]?.jpg?.url; if (!u) throw new Error(`${id} has no 1k ${m} jpg`);
      writeFileSync(path.join(DIR, `${id}_${m}.jpg`), Buffer.from(await (await get(u)).arrayBuffer()));
    }
    console.log(`${id}: ok`);
  } catch (e) { console.error(`${id}: ${e.message}`); process.exitCode = 1; }
}
