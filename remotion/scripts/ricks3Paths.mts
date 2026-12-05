// B107 without a render (node scripts/ricks3Paths.mts <slug>): loads the video's cast.ts, whose makeCast(members, tracks, SOLIDS) throws when someone stands in or walks
// through a solid or another person (a video made before B107 passes no SOLIDS and is not checked).
import { registerHooks } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";
registerHooks({ load: (url, ctx, next) => next(url, url.endsWith(".json") ? { ...ctx, importAttributes: { ...ctx.importAttributes, type: "json" } } : ctx) });
const slug = process.argv[2];
if (!slug) { console.error("usage: node scripts/ricks3Paths.mts <slug>"); process.exit(2); }
try { await import(pathToFileURL(path.join(import.meta.dirname, "..", "videos", slug, "cast.ts")).href); console.log(`${slug}: paths ok (B107)`); }
catch (e) { console.log(`${slug}: ${(e as Error).message}`); process.exit(1); }
