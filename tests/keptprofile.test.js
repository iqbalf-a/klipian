/* A topic kept in another profile opens in this tab's profile (ian 2026-12-28): node tests/keptprofile.test.js */
const assert = require("assert");
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const read = (f) => fs.readFileSync(path.join(__dirname, "../ui/js", f), "utf8");
const sent = [];
const window = { fetch: async (url, init = {}) => { sent.push(new Headers(init.headers).get("X-Klipian-Profile")); return new Response("{}"); } };
const ctx = vm.createContext({ window, Headers, Response, URL, encodeURIComponent, location: { pathname: "/create-motion", search: "" },
  sessionStorage: { getItem: () => "dua", setItem() {}, removeItem() {} }, document: { documentElement: { dataset: {} }, querySelectorAll: () => [] } });
ctx.fetch = (...a) => window.fetch(...a);
vm.runInContext(read("shared/profile.js") + read("remotion/page-core.js"), ctx);
const run = (code) => vm.runInContext(code, ctx);

(async () => {
  await run(`call("/api/motion/projects")`);
  await run(`KEPT = "satu"; call("/api/motion/render", { id: "x", profile: PROFILE })`);
  await run(`fetch("/api/version")`);
  assert.deepStrictEqual(sent, ["dua", "satu", "dua"], "the open topic's calls name the profile that keeps it, every other call this tab's");
  assert.strictEqual(run(`keptUrl("/a?b=1")`), "/a?b=1&profile=satu");
  assert.strictEqual(run(`profileUrl("/a")`), "/a?profile=dua");
  console.log("keptprofile: 3 checks ok");
})().catch((e) => { console.error(e); process.exit(1); });
