/* klipian — the topbar, ONE component for every page. A page has only
     <header data-topbar="motion" [data-guide="#motion"]> optional <template data-slot="brand">, "lead" and "help" </header>
   and this file (loaded right after the header, before the first paint) makes the rest: the bar, left to right the brand, the channel (profile
   chip), the page's context, "N running", "?" and the clock; and the rail down the left edge with the tools (Clips, Motion, Library) and the theme.
   The channel sits first because working in the wrong one is the costly mistake. "brand" replaces the default link (Edit: a button that goes to the project list); "lead" is the page's context (Edit: project > video);
   "help" is the page's own text in the "?" panel, which also holds the Guide link (the bar has no Guide button).
   shared/topbar.js then wires the menu, the theme, the clock and the "?". */
(function buildTopbar() {
  const h = document.querySelector("header[data-topbar]");
  if (!h) return;
  document.documentElement.classList.add("ui-pending");   // the page is shown all at once by topbar.js (uiReveal), not piece by piece
  // count the page's own requests, so the page can wait until what it fetches (lists, status) has arrived before it shows (uiReveal in topbar.js)
  let inflight = 0;
  window.uiBusy = () => inflight;
  const realFetch = window.fetch;
  window.fetch = function (...a) {
    inflight++;
    const p = realFetch.apply(this, a);
    const done = () => { inflight--; };
    p.then(done, done);
    return p;
  };
  const area = h.dataset.topbar;
  const slot = (n) => h.querySelector(`template[data-slot="${n}"]`)?.innerHTML;
  const brand = slot("brand") ?? '<a class="brand" href="/" title="Back to editor">klipian</a>';
  const lead = slot("lead") ?? "";
  const guideLink = area === "guide" ? "" : `<p class="shortcut-guide"><a href="/guide${h.dataset.guide || ""}" target="_blank" rel="noopener">Guide →</a></p>`;
  const help = slot("help") ?? ({
    guide: "<p>Use the contents on the left to jump to a topic.</p>",
    autopilot: "<p>Paste YouTube links: klipian downloads them, picks the clips, renders and schedules the upload.</p>",
  }[area] || "<p>The tools are on the left, the channel in the bar above.</p>") + guideLink;
  // The rail: the tools down the left edge, under the bar, on every page (fixed, so it is a child of body and not of the page's grid).
  // topbar.js fills #areaSwitch with Clips, Motion and Library; the theme sits at the foot.
  const rail = document.createElement("nav");
  rail.className = "rail";
  rail.setAttribute("aria-label", "Tools");
  rail.innerHTML = `<div class="rail-tools" id="areaSwitch" data-area="${area}"></div>
    <div class="rail-foot"><button class="btn quiet rail-theme" id="themeBtn" type="button" aria-live="polite"></button></div>`;
  document.body.prepend(rail);
  document.documentElement.classList.add("has-rail");
  h.innerHTML = `${brand}
    <div id="profileChip"></div>
    <div class="top-context">${lead}</div>
    <div class="top-jobs" id="topJobs" hidden>
      <button class="btn quiet top-jobs-btn" id="topJobsBtn" type="button" aria-expanded="false" aria-controls="topJobsPanel"><span class="top-jobs-dot" aria-hidden="true"></span><span id="topJobsCount"></span></button>
      <div class="top-jobs-panel" id="topJobsPanel" role="region" aria-label="Background jobs" hidden></div>
    </div>
    <div class="shortcut-help">
      <button class="btn quiet" id="shortcutHelpBtn" type="button" title="Help and the guide" aria-label="Help" aria-expanded="false">?</button>
      <div class="shortcut-panel" id="shortcutPanel" hidden role="region" aria-label="Help">${help}</div>
    </div>
    <span id="topClock"></span>`;
})();
