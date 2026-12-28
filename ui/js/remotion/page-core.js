/* klipian — the /remotion page, part of ui/js/remotion/page.js (split out, no change of behaviour): the shared state and helpers. Loads first. */

const API = "/api/motion";
let LIST = [];
let STATUS = { installed: true };
let CUR = null;                 // the chosen video's detail (from /api/motion/project)
let KEPT = PROFILE;             // the profile whose folder keeps the open video: its requests go there, the tab stays in its own profile (ian 2026-12-28)
let POLL = null;
let newDuration = 40;
let OPEN = null;                // the id of the step that is open (one at a time)
let LAST_ACTIVE = null;         // the active step at the last draw: when it changes, the open step follows it
let NARR = null;                // { forId, exports: { <app>: export } }: the voice texts, loaded when the script step opens
let NARR_APP = null;            // the app whose text the script step shows
let PART_TO_REPLACE = null;     // the number of the part the next path replaces (set by "Replace part")
const briefCache = new Map();   // `${id}:main` -> text (fetched ahead, so the Copy click can write to the clipboard at once)

const byId = (id) => document.getElementById(id);

const keptHeader = () => ({ "X-Klipian-Profile": KEPT });
const keptUrl = (url) => profileUrl(url, KEPT);

async function call(path, body) {
  const r = await fetch(path, body === undefined ? { headers: keptHeader() } : { method: "POST", headers: { "Content-Type": "application/json", ...keptHeader() }, body: JSON.stringify(body) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok || j.ok === false || j.error) {
    const e = new Error(j.error || `failed (${r.status})`);
    e.data = j;
    throw e;
  }
  return j;
}
const fmtEta = (s) => (s == null ? "" : `about ${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, "0")} left`);
const toast = (text) => (typeof showToast === "function" ? showToast(text, { ms: 6000 }) : alert(text));
