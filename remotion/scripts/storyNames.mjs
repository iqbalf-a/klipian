// node scripts/storyNames.mjs <slug>   (from remotion/)
// B111 (B46 i/k in stage 1): the people's names of a story ("Pak Darto") against the 10 most recent videos and the stories still waiting for their voice.
// Run it in stage 1, BEFORE the voice text goes out: a name spoken in the voice can only be changed by making the voice again (found on the tahu video,
// whose "Pak Sarmin" clashed with an earlier video's and had to be voiced again). styleCheck.mjs uses the same `namesOf` in stage 2.
// Exit code 1 on a clash.
import { existsSync, readFileSync, readdirSync, statSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const TITLES = "Pak|Bu|Bang|Mbak|Mas|Mbah|Kak|Dek|Ibu|Bapak|Mang|Teh|Kang|Om|Tante|Pakde|Bude|Koh|Cik";
export const namesOf = (txt) => new Set([...txt.matchAll(new RegExp(`\\b(?:${TITLES})\\s+([A-Z][a-z]+)`, "g"))].map((m) => m[1]));
const narration = (file) => { try { return (JSON.parse(readFileSync(file, "utf8")).beats ?? []).map((b) => b.narration ?? "").join(" "); } catch { return ""; } };

if (process.argv[1] && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href) {
  const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), ".."), vroot = path.join(ROOT, "videos"), sroot = path.join(ROOT, "stories");
  const slug = process.argv[2];
  const file = slug && [path.join(sroot, `${slug}.json`), path.join(vroot, slug, "story.json")].find(existsSync);
  if (!file) { console.error("usage: node scripts/storyNames.mjs <slug>   (remotion/stories/<slug>.json must exist)"); process.exit(2); }
  const when = (name) => {   // the commit that added the video, as styleCheck.mjs dates them
    try { const o = execFileSync("git", ["log", "--diff-filter=A", "--format=%ct", "--", `remotion/videos/${name}/index.tsx`], { cwd: path.join(ROOT, ".."), encoding: "utf8" }).trim().split("\n").filter(Boolean).pop(); if (o) return Number(o); } catch { /* not a repository */ }
    return Math.floor(statSync(path.join(vroot, name, "index.tsx")).mtimeMs / 1000);
  };
  const recent = readdirSync(vroot, { withFileTypes: true }).filter((d) => d.isDirectory() && d.name !== slug && d.name !== "selftest-tiny" && existsSync(path.join(vroot, d.name, "index.tsx")))
    .map((d) => ({ name: d.name, t: when(d.name) })).sort((a, b) => b.t - a.t).slice(0, 10).map((d) => ({ name: d.name, file: path.join(vroot, d.name, "story.json") }));
  const waiting = readdirSync(sroot).filter((f) => f.endsWith(".json") && f !== `${slug}.json` && !existsSync(path.join(vroot, f.slice(0, -5)))).map((f) => ({ name: `${f.slice(0, -5)} (waiting for its voice)`, file: path.join(sroot, f) }));
  const mine = namesOf(narration(file)), others = [...recent, ...waiting].map((o) => ({ ...o, names: namesOf(narration(o.file)) }));
  const clash = [...mine].map((n) => ({ n, v: others.filter((o) => o.names.has(n)).map((o) => o.name) })).filter((x) => x.v.length);
  console.log(clash.length ? `FAIL   B46 i/k (B111): the people's names (${[...mine].join(", ")}): REUSED: ${clash.map((x) => `${x.n} (${x.v.join(", ")})`).join("; ")}; rename them before the voice text goes out`
    : `PASS   B46 i/k (B111): the people's names (${[...mine].join(", ") || "none"}) are not in the ${recent.length} recent videos or the ${waiting.length} stories waiting for their voice`);
  process.exit(clash.length ? 1 : 0);
}
