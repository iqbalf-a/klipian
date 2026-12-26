/* klipian — topbar: theme, clock, help popover
   ==========================================================================
   The three controls on the RIGHT of the topbar, shared by both pages.
   They used to be split: theme lived in editor/app.js, the "?" popover in
   editor/player.js, the clock in workspace/helpers.js -- so the editor had
   theme + help and no clock, /workspace had a clock and neither of the
   other two. ian asked for all three, identical on both pages, which is
   only honest if there is ONE copy of each.

   Every lookup here is document.getElementById, not the `$` helper both
   pages define for themselves: app.js and workspace/helpers.js each
   declare `const $` at top level, and top-level const is shared across
   <script> tags on one page -- declaring a third would be a SyntaxError on
   whichever page loaded it second.
   ========================================================================== */

/* Theme: "auto" (follow the OS), "dark" or "light".

   "auto" is stored as the ABSENCE of data-theme, not as data-theme="auto",
   because the CSS decides it with :root:not([data-theme]) inside a
   prefers-color-scheme query -- so removing the attribute is what hands
   control back to the OS. A data-theme="auto" value would match neither
   branch and land the page on the dark defaults. */
const THEME_KEY = "klipian:theme";
const THEMES = ["auto", "dark", "light"];

function applyTheme(mode) {
  const root = document.documentElement;
  if (mode === "auto") root.removeAttribute("data-theme");
  else root.dataset.theme = mode;

  const btn = document.getElementById("themeBtn");
  if (!btn) return;
  const osIsLight = window.matchMedia?.("(prefers-color-scheme: light)").matches;
  const effective = mode === "auto" ? (osIsLight ? "light" : "dark") : mode;
  // The icon shows what you are LOOKING AT; the label says where it came
  // from. Showing "the other one" is the common alternative and it reads
  // as a lie when the answer is "whatever the system says".
  const glyph = effective === "light" ? "☀" : "☾";
  if (btn.classList.contains("rail-item")) {   // the rail's: the look you see, then which setting gives it
    btn.innerHTML = `<span class="rail-glyph" aria-hidden="true">${glyph}</span><span>${mode === "auto" ? "System theme" : mode === "light" ? "Light theme" : "Dark theme"}</span>`;
  } else btn.textContent = glyph;
  btn.title = mode === "auto"
    ? `Theme: follows your system (currently ${effective}): click to lock it`
    : `Theme: ${mode}: click for ${THEMES[(THEMES.indexOf(mode) + 1) % THEMES.length]}`;
  btn.setAttribute("aria-label", btn.title);
  btn.dataset.mode = mode;
}

function readTheme() {
  try {
    const v = localStorage.getItem(THEME_KEY);
    return THEMES.includes(v) ? v : "auto";
  } catch { return "auto"; }        // private window / storage blocked
}

document.getElementById("themeBtn")?.addEventListener("click", () => {
  const next = THEMES[(THEMES.indexOf(readTheme()) + 1) % THEMES.length];
  try { localStorage.setItem(THEME_KEY, next); } catch { /* not persisted */ }
  applyTheme(next);
});

// Keep the button honest while on "auto" and the OS flips underneath us.
window.matchMedia?.("(prefers-color-scheme: light)")
  .addEventListener?.("change", () => { if (readTheme() === "auto") applyTheme("auto"); });

applyTheme(readTheme());

/* Clock -- 30s interval, not 1s: it shows HH:MM, so a per-second tick
   would repaint 59 times for nothing. */
function updateTopClock() {
  const el = document.getElementById("topClock");
  if (!el) return;
  el.textContent = new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" });
  el.title = `Time on this computer (${Intl.DateTimeFormat().resolvedOptions().timeZone})`;
}
updateTopClock();
setInterval(updateTopClock, 30000);

/* Help popover -- "?" toggles open/closed, not always visible (the topbar
   is already tight; permanent help text would crowd out everything else).
   Close again on outside click or Escape -- standard popover pattern,
   don't leave it hanging open until manually closed via its own button.

   Only the MECHANICS are shared. What's inside #shortcutPanel is written
   per page in its own HTML, because the two pages genuinely differ: the
   editor lists the transport shortcuts (they only exist where there's a
   player), /workspace explains what its three sections are. */
(function helpPopover() {
  const btn = document.getElementById("shortcutHelpBtn");
  const panel = document.getElementById("shortcutPanel");
  if (!btn || !panel) return;
  const close = () => {
    panel.hidden = true;
    btn.setAttribute("aria-expanded", "false");
  };
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    const open = panel.hidden;
    panel.hidden = !open;
    btn.setAttribute("aria-expanded", String(open));
  });
  document.addEventListener("click", (e) => {
    if (!panel.hidden && !panel.contains(e.target) && e.target !== btn) close();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !panel.hidden) close();
  });
})();


/* The rail, ONE copy for every page: klipian's two tools, each with its pages under it (Clips: Edit, Sources, Autopilot, clips from a long
   video; Motion: New motion, Videos, Styles, Motion skill), then Library, an icon beside its name. A page only has `<header data-topbar="edit|workspace|sources|motion|autopilot|guide">`;
   topbar-build.js makes the empty rail (#areaSwitch) and the links are made here. A profile that only makes Motion videos (/api/profiles "focus":
   "motion", from klipian/profiles.py) gets Motion first and its brand link goes to /create-motion, so it does not land on an empty Edit screen. */
(function areaSwitch() {
  const nav = document.querySelector("#areaSwitch[data-area]");
  if (!nav) return;
  const PAGES = { edit: "/", sources: "/sources", autopilot: "/autopilot", motion: "/create-motion", "motion-new": "/create-motion/new", "motion-styles": "/create-motion/styles", "motion-skill": "/create-motion/skill" };
  const GROUPS = { create: ["motion-new", "motion", "motion-styles", "motion-skill"], cut: ["edit", "sources", "autopilot"] };
  const LABEL = { create: "Motion", cut: "Clips", edit: "Edit", sources: "Sources", autopilot: "Autopilot", motion: "Videos", "motion-new": "New motion", "motion-styles": "Styles", "motion-skill": "Motion skill" };
  const ORDER = { edit: ["cut", "create"], motion: ["create", "cut"] };
  // the stroke style of the editor's sidebar icons; Clips is the sidebar's own scissors, Motion a frame with a play mark, Library a stack of clips
  const svg = (d) => `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const ICON = {
    cut: svg('<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><line x1="8.5" y1="8.5" x2="20" y2="20"/><line x1="20" y1="4" x2="8.5" y2="15.5"/>'),
    create: svg('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>'),
    library: svg('<rect x="3" y="10" width="18" height="11" rx="2"/><path d="M5.5 6.5h13M8 3h8"/>'),
  };
  const area = nav.dataset.area;
  const here = Object.keys(GROUPS).find((g) => GROUPS[g].includes(area)) || (area === "workspace" ? "library" : null);
  const link = (cls, href, html, current) => {
    const a = document.createElement("a");
    a.className = cls;
    a.href = href;
    a.innerHTML = html;
    if (current) a.setAttribute("aria-current", "page");
    return a;
  };
  const tool = (key, href, label) => {
    // a tool is never the filled tile: the page under it is, and the tool is only marked open
    const a = link("rail-item", href, `${ICON[key]}<span>${label}</span>`, key === here && !GROUPS[key]);
    if (GROUPS[key] && key === here) a.classList.add("is-open");
    return a;
  };
  const draw = (focus) => {
    nav.replaceChildren(...ORDER[focus].flatMap((g) => [tool(g, g === "create" ? PAGES.motion : PAGES[GROUPS[g][0]], LABEL[g]),   // Motion itself opens the list
      ...GROUPS[g].map((k) => link("rail-sub", PAGES[k], `<span>${LABEL[k]}</span>`, k === area))]), tool("library", "/library", "Library"));
    const brand = document.querySelector("a.brand");
    if (brand) brand.setAttribute("href", focus === "motion" ? "/create-motion" : "/");
  };
  let cached = null;
  try { cached = JSON.parse(sessionStorage.getItem("klipian:profile-meta") || "null"); } catch { /* no storage */ }
  draw(cached && cached.focus === "motion" ? "motion" : "edit");   // the last known order, so the links do not reorder when the fetch answers
  let id = null;
  try { id = sessionStorage.getItem("klipian:profile"); } catch { /* no storage */ }
  if (!id) return;
  // kept on window: profile-ui.js needs the same list on load, one request serves both
  (window.klipianProfiles = fetch("/api/profiles").then((r) => r.json())).then((j) => {
    const mine = (j.profile || []).find((p) => p.id === id);
    draw(mine && mine.focus === "motion" ? "motion" : "edit");
  }).catch(() => { /* the default order stays */ });
})();


/* "N running": this profile's background jobs (render, transcribe, Motion, downloads, Claude) from /api/jobs/active,
   asked every 4 s while the tab is visible. Hidden when nothing runs. The button opens the list; each row goes to the page
   where that job lives. Starts on DOMContentLoaded: on /guide profile.js (which sends the profile header) loads after this file. */
(function jobsIndicator() {
  const box = document.getElementById("topJobs");
  const btn = document.getElementById("topJobsBtn");
  const panel = document.getElementById("topJobsPanel");
  if (!box || !btn || !panel) return;
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
  const close = () => { panel.hidden = true; btn.setAttribute("aria-expanded", "false"); };
  function draw(list) {
    box.hidden = !list.length;
    if (!list.length) return close();
    const run = list.filter((j) => j.state === "running").length;
    document.getElementById("topJobsCount").textContent = run ? `${run} running` : `${list.length} waiting`;
    btn.title = list.map((j) => `${j.kind}: ${j.label}`).join("\n");
    panel.innerHTML = list.map((j) => `<a class="top-job" href="${esc(j.href)}"><b>${esc(j.kind)}</b>`
      + `<span class="top-job-label">${esc(j.label)}</span>`
      + `<span class="top-job-pct">${j.state === "running" ? (j.percent == null ? "running" : `${j.percent}%`) : "waiting"}</span></a>`).join("");
  }
  let timer = null;
  async function poll() {
    clearTimeout(timer);
    if (typeof PROFILE === "undefined") return;           // /guide without a profile: nothing to ask for
    if (document.visibilityState === "visible") {
      try {
        const r = await fetch("/api/jobs/active");
        if (r.ok) draw((await r.json()).jobs || []);
      } catch { /* server gone for a moment: try again next time */ }
    }
    timer = setTimeout(poll, 4000);
  }
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    panel.hidden = !panel.hidden;
    btn.setAttribute("aria-expanded", String(!panel.hidden));
  });
  document.addEventListener("click", (e) => { if (!panel.hidden && !box.contains(e.target)) close(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !panel.hidden) close(); });
  document.addEventListener("visibilitychange", () => { if (document.visibilityState === "visible") poll(); });
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", poll);
  else poll();
})();


/* Show the page all at once: it stays invisible until the bar, the profile chip, the fonts and everything the page fetched on load have arrived and
   nothing has been asked for 120 ms (or 1.5 s at most), so no panel slides in after another.
   shortcut: images and anything a click loads later still arrive on their own; the requests are counted by the fetch wrapper in topbar-build.js. */
(function uiReveal() {
  const root = document.documentElement;
  if (!root.classList.contains("ui-pending")) return;
  const t0 = performance.now();
  let quiet = t0;
  const chipReady = () => { const c = document.getElementById("profileChip"); return !c || c.children.length > 0; };
  let fontsOk = false;
  (document.fonts?.ready || Promise.resolve()).then(() => { fontsOk = true; });
  (function wait() {
    const now = performance.now();
    if (window.uiBusy?.() > 0 || document.readyState !== "complete") quiet = now;
    if ((fontsOk && chipReady() && now - quiet >= 120) || now - t0 > 1500) {
      requestAnimationFrame(() => root.classList.remove("ui-pending"));
      return;
    }
    setTimeout(wait, 30);
  })();
})();
