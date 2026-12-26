/* klipian — the /remotion page, part of ui/js/remotion/page.js (split out, no change of behaviour): the list of videos and the new-video form.
   A classic script: the names are shared with the other page-*.js files; page.js loads last and starts the page. */

// ---------------------------------------------------------------------------------------------------------------------------------------
// the list and the new-video form
// ---------------------------------------------------------------------------------------------------------------------------------------

// Four pages, one document (klipian/server.py serves all four paths): the videos (/create-motion; a video's steps open at #id), the new-video
// form (/create-motion/new), the styles (/create-motion/styles, page-styles.js) and the Motion skill (/create-motion/skill). The rail (shared/topbar.js) links them.
const VIEW = /\/new\/?$/.test(location.pathname) ? "new" : /\/styles\/?$/.test(location.pathname) ? "styles" : /\/skill\/?$/.test(location.pathname) ? "skill" : "videos";
(function showView() {
  const H1 = { videos: "Videos", new: "New motion", styles: "Styles", skill: "Motion skill" }[VIEW];
  byId("rmH1").textContent = H1;
  document.title = `Klipian – ${VIEW === "videos" ? "Motion videos" : H1}`;
  byId("rmNewBtn").hidden = VIEW !== "videos";
  byId("rmSkillPane").hidden = VIEW !== "skill";
  byId("rmStylesPane").hidden = VIEW !== "styles";
  byId("rmVideosPane").hidden = VIEW === "skill" || VIEW === "styles";
  byId("rmNew").hidden = VIEW !== "new";
  byId("rmList").hidden = byId("rmListTip").hidden = VIEW !== "videos";
  if (VIEW === "skill") {                                         // a plain link carries no profile header
    byId("rmSkillLink").href = profileUrl("/api/motion/skill");
    byId("rmSkillLinkGem").href = profileUrl("/api/motion/skill?for=gemini");
    byId("rmSkillLinkGpt").href = profileUrl("/api/motion/skill?for=chatgpt");
    byId("rmSkillLinkInst").href = profileUrl("/api/motion/skill?for=claude-instant");
    byId("rmSkillLinkGptInst").href = profileUrl("/api/motion/skill?for=chatgpt-instant");
  }
  if (VIEW === "new") byId("rmTopic").focus();
})();

async function loadList(selectId) {
  try {
    const j = await call(`${API}/projects`);
    LIST = j.projects;
    STATUS = j.status;
  } catch (e) {
    byId("rmList").innerHTML = `<p class="rm-empty">${esc(e.message)}</p>`;
    return;
  }
  const miss = byId("rmMissing");
  miss.hidden = STATUS.installed;
  miss.innerHTML = STATUS.installed ? "" : `<p><b>The video engine is not ready.</b> ${esc(STATUS.message)}</p>`;
  if (VIEW !== "videos") return;                         // the form and the skill pages show no list
  drawList();
  const want = selectId || (location.hash || "").slice(1) || CUR?.id;
  if (want && LIST.some((p) => p.id === want)) await openRow(want);
  else if (!CUR) showHome();
}

// Returning from git pull should pick up cloud projects without reopening an editor.
let syncingVideos = false;
async function syncVisibleVideos() {
  if (VIEW !== "videos" || document.hidden || CUR || WANT || location.hash || syncingVideos) return;
  syncingVideos = true;
  try {
    const { projects } = await call(`${API}/projects`);
    if (CUR || WANT || location.hash || JSON.stringify(projects) === JSON.stringify(LIST)) return;
    LIST = projects;
    drawList();
  } catch (error) {
    console.warn("Could not refresh Motion videos", error);
  } finally {
    syncingVideos = false;
  }
}

// The list holds every profile's videos (B138); a project's files stay in its profile, so opening one from another profile moves this tab there first.
function inProfile(p) {
  if (!p || !p.profile || p.profile === PROFILE) return true;
  try { sessionStorage.setItem("klipian:profile", p.profile); sessionStorage.removeItem("klipian:profile-meta"); } catch { /* no storage: the picker asks */ }
  return false;
}
function openRow(id, profile) {
  const want = profile || PROFILE;                       // an id copied by hand into two profiles: this tab's (or the clicked row's) copy, never just the first
  const p = LIST.find((x) => x.id === id && x.profile === want) || LIST.find((x) => x.id === id);
  if (inProfile(p)) return choose(id);
  location.href = `/create-motion#${encodeURIComponent(id)}`;
  location.reload();
}

// Home (no video chosen): the new-topic form and the table. A chosen video replaces it (choose() in page-detail.js).
let WANT = "";                  // the id choose() is opening: the hashchange it causes must not open it again
function showHome() {
  WANT = "";
  stopPoll();
  CUR = null;
  byId("rmMain").innerHTML = "";
  byId("rmMain").hidden = true;
  byId("rmHome").hidden = false;
  drawList();
}
window.addEventListener("hashchange", () => {
  if (VIEW !== "videos") return;
  const id = location.hash.slice(1);
  if (!id) { if (CUR) showHome(); }
  else if (id !== WANT && LIST.some((p) => p.id === id)) openRow(id);
});

// the search, filters and order: kept while the page is open and in localStorage (the page is right without it)
const TOPIC_KEY = "klipian:motion-list";
const LOOK_NAMES = { "2d": "2D", iso: "2.5D isometric", text: "Text", ricks: "Ricks", auto: "Not saved (older video)" };   // "auto" was saved before B138: the look was never recorded
const TOPIC_UI = { ...TOPIC_DEFAULT };
try { Object.assign(TOPIC_UI, JSON.parse(localStorage.getItem(TOPIC_KEY) || "{}")); } catch { /* none saved */ }
const ID_PAGER = { of: "of", rows: "Rows", rowsAria: "Rows per page", prev: "Previous", next: "Next" };
const topicPager = createPager({ key: "motion-topics", mount: byId("rmPager"), onChange: () => drawList(), labels: ID_PAGER });
let topicSig = "";                // the search, filters and order: a change of them goes back to page 1
const saveTopicUI = () => { try { localStorage.setItem(TOPIC_KEY, JSON.stringify(TOPIC_UI)); } catch { /* no storage */ } };

// the bar is built once (so typing keeps its focus while the list is redrawn by the poll); drawList only updates its states
function buildListBar() {
  const bar = byId("rmListBar");
  if (bar.dataset.built) return;
  bar.dataset.built = "1";
  const seg = (name, items) => `<div class="rm-fbar" role="group" aria-label="${name}">${items.map(([v, t]) => `<button class="btn sm" type="button" data-f="${name === "Status" ? "status" : "dur"}" data-v="${v}" aria-pressed="false">${esc(t)}</button>`).join("")}</div>`;
  bar.innerHTML = `
    <div class="rm-fbar">
      <input class="ws-input rm-boxed rm-fq" id="rmLQ" type="search" placeholder="Search topic, title, id or folder" aria-label="Search topics" autocomplete="off">
      <button class="btn sm" type="button" id="rmLClear" aria-label="Clear the search">Clear</button>
      <select class="ws-input rm-boxed" id="rmLSort" aria-label="Sort topics">${Object.entries(TOPIC_SORTS).map(([k, v]) => `<option value="${k}">${esc(v)}</option>`).join("")}</select>
    </div>
    <div class="rm-fbar">
      ${seg("Status", Object.entries(TOPIC_STATUSES))}
      <button class="btn sm" type="button" data-f="need" aria-pressed="false">Needs action</button>
      <select class="ws-input rm-boxed" id="rmLLook" aria-label="Filter by look"></select>
    </div>
    <details class="rm-adv rm-morefilters"><summary>More filters (duration, music)</summary>
      <div class="rm-fbar">${seg("Duration", [[30, "30 s"], [40, "40 s"], [45, "45 s"], [60, "60 s"]])}
      <select class="ws-input rm-boxed" id="rmLMusic" aria-label="Filter by music"></select></div>
    </details>
    <div class="rm-fbar"><span class="rm-hint" id="rmLCount" aria-live="polite"></span><button class="btn sm" type="button" id="rmLReset">Clear filters</button></div>`;
  bar.addEventListener("input", (e) => { if (e.target.id === "rmLQ") { TOPIC_UI.q = e.target.value; saveTopicUI(); drawList(); } });
  bar.addEventListener("change", (e) => {
    if (e.target.id === "rmLSort") TOPIC_UI.sort = e.target.value;
    else if (e.target.id === "rmLMusic") TOPIC_UI.music = e.target.value;
    else if (e.target.id === "rmLLook") TOPIC_UI.look = e.target.value;
    else return;
    saveTopicUI(); drawList();
  });
  bar.addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.id === "rmLClear") TOPIC_UI.q = "";
    else if (b.id === "rmLReset") Object.assign(TOPIC_UI, { ...TOPIC_DEFAULT, sort: TOPIC_UI.sort });
    else if (b.dataset.f === "status") TOPIC_UI.status = b.dataset.v;
    else if (b.dataset.f === "need") TOPIC_UI.need = !TOPIC_UI.need;
    else if (b.dataset.f === "dur") TOPIC_UI.dur = TOPIC_UI.dur === Number(b.dataset.v) ? 0 : Number(b.dataset.v);
    else return;
    saveTopicUI(); drawList();
  });
}

function syncListBar(shown) {
  const bar = byId("rmListBar");
  bar.hidden = !LIST.length;
  if (!LIST.length) return;
  const q = byId("rmLQ");
  if (q.value !== TOPIC_UI.q) q.value = TOPIC_UI.q;
  byId("rmLSort").value = TOPIC_UI.sort;
  const musics = [...new Set(LIST.map((p) => p.music).filter(Boolean))].sort();
  if (TOPIC_UI.music && !musics.includes(TOPIC_UI.music)) musics.push(TOPIC_UI.music);
  const sel = byId("rmLMusic");
  sel.innerHTML = `<option value="">All music</option>${musics.map((m) => `<option value="${esc(m)}">Music: ${esc(m)}</option>`).join("")}`;
  sel.value = TOPIC_UI.music;
  const have = new Set(LIST.map((p) => p.look).filter(Boolean));
  const looks = [...Object.keys(LOOK_NAMES).filter((l) => have.has(l)), ...[...have].filter((l) => !(l in LOOK_NAMES)).sort()];   // the order of LOOK_NAMES, the older videos last
  if (TOPIC_UI.look && !looks.includes(TOPIC_UI.look)) looks.push(TOPIC_UI.look);
  const lk = byId("rmLLook");
  lk.innerHTML = `<option value="">All looks</option>${looks.map((l) => `<option value="${esc(l)}">Look: ${esc(LOOK_NAMES[l] || l)}</option>`).join("")}`;
  lk.value = TOPIC_UI.look;
  bar.querySelectorAll("button[data-f]").forEach((b) => {
    const on = b.dataset.f === "status" ? TOPIC_UI.status === b.dataset.v : b.dataset.f === "need" ? TOPIC_UI.need : TOPIC_UI.dur === Number(b.dataset.v);
    b.setAttribute("aria-pressed", String(on));
  });
  byId("rmLClear").hidden = !TOPIC_UI.q;
  byId("rmLReset").hidden = !topicFiltered(TOPIC_UI);
  byId("rmLCount").textContent = `${shown} of ${LIST.length} topics`;
}

// A row kept in another profile says so on its button (audit-005 #8): opening it moves this tab, its topbar, Clips and Library, to that profile
const foreign = (profile) => !!profile && profile !== PROFILE;
const nameOf = (profile, name) => (LIST.find((x) => x.profile === profile) || {}).profileName || name || profile;
function libraryLink(p) {
  const to = p.renderProfile || p.profile || "";
  return `<a class="btn sm" href="/library" data-profile="${esc(to)}">${foreign(to) ? `Library of ${esc(nameOf(to))}` : "Library"}</a>`;
}

function drawList() {
  const list = byId("rmList");
  buildListBar();
  const rows = filterTopics(LIST, TOPIC_UI);
  syncListBar(rows.length);
  const sig = JSON.stringify([TOPIC_UI.q, TOPIC_UI.status, TOPIC_UI.need, TOPIC_UI.dur, TOPIC_UI.music, TOPIC_UI.look, TOPIC_UI.sort]);
  if (sig !== topicSig) { topicSig = sig; topicPager.first(); }
  const visible = topicPager.slice(rows);
  if (!LIST.length) { list.innerHTML = `<p class="rm-empty">No video yet. <a class="rm-link" href="/create-motion/new">Start a new motion</a>.</p>`; return; }
  if (!rows.length) { list.innerHTML = `<p class="rm-empty">No topic matches. <button class="btn sm" type="button" data-act="topicReset">Clear filters</button></p>`; return; }
  const titleCount = {};
  for (const p of LIST) { const k = (p.title || p.topic || "").trim().toLowerCase(); titleCount[k] = (titleCount[k] || 0) + 1; }
  list.innerHTML = visible.map((p) => {
    const dup = titleCount[(p.title || p.topic || "").trim().toLowerCase()] > 1;
    const done = (p.chip || {}).key === "done";
    return `
    <div class="rm-item" role="listitem" tabindex="0" data-id="${esc(p.id)}" data-profile="${esc(p.profile || "")}" aria-current="${CUR?.id === p.id && (!p.profile || p.profile === PROFILE)}">
      <b>${esc(p.title || p.topic)}${dup ? ` <small class="rm-dup" title="Another topic has the same title">same title · #${esc(String(p.id).slice(-4))}</small>` : ""}<small class="rm-item-meta">${esc(LOOK_NAMES[p.look] || p.look || "")}${p.profile ? ` · <span title="Kept in this profile${p.profile === PROFILE ? "" : "; opening it switches this tab to it"}">${esc(p.profileName || p.profile)}</span>` : ""}</small></b>
      <span class="rm-chip" data-state="${esc((p.chip || {}).state || "")}">${esc((p.chip || {}).label || "")}</span>
      <span>${esc(lengthText({ planned: p.seconds ?? p.duration, voiced: p.voiced ? p.seconds : null }))}</span>
      <span>${esc(dateText(p.updated))}</span>
      <span>${p.hasStory && p.unchecked ? `${p.unchecked} fact${p.unchecked === 1 ? "" : "s"} to check` : ""}</span>
      <span class="rm-item-act">
        ${done ? libraryLink(p) : `<button class="btn sm main" type="button" data-id="${esc(p.id)}">${foreign(p.profile) ? `Open in ${esc(nameOf(p.profile, p.profileName))}` : "Continue"}</button>`}
        <a class="btn sm quiet" href="/remotion?id=${encodeURIComponent(p.id)}&profile=${encodeURIComponent(p.profile || PROFILE)}" target="_blank" rel="noopener" title="Remotion Studio is a separate app to edit this video frame by frame. It opens in a new tab; come back here when done.">Studio ↗</a>
      </span>
    </div>`;
  }).join("");
}

byId("rmList").addEventListener("click", (e) => {
  if (e.target.closest("[data-act=topicReset]")) { Object.assign(TOPIC_UI, { ...TOPIC_DEFAULT, sort: TOPIC_UI.sort }); saveTopicUI(); return drawList(); }
  const a = e.target.closest("a");
  if (a) {                                                // Library opens in this tab, in the video's profile; Studio carries its own
    if (a.dataset.profile && a.dataset.profile !== PROFILE && (e.ctrlKey || e.metaKey || e.shiftKey)) e.preventDefault();   // a new tab could not take this tab's profile: open it here only
    else if (a.dataset.profile) inProfile({ profile: a.dataset.profile });
    return;
  }
  const b = e.target.closest(".rm-item");
  if (b) openRow(b.dataset.id, b.dataset.profile);
});
byId("rmList").addEventListener("keydown", (e) => {
  const b = e.key === "Enter" && e.target.classList.contains("rm-item") ? e.target : null;
  if (b) openRow(b.dataset.id, b.dataset.profile);
});

byId("rmNewCancel").addEventListener("click", () => { location.href = "/create-motion"; });

byId("rmDur").addEventListener("click", (e) => {
  const b = e.target.closest("button[data-d]");
  if (!b) return;
  newDuration = Number(b.dataset.d);
  byId("rmDurCustom").value = "";
  byId("rmDur").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
});
// a typed length replaces the quick choices (the server checks 15 to 180 s)
byId("rmDurCustom").addEventListener("input", (e) => {
  const n = Math.round(Number(e.target.value));
  if (!n) return;
  newDuration = n;
  byId("rmDur").querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(Number(x.dataset.d) === n)));
});
byId("rmNew").addEventListener("submit", async (e) => {
  e.preventDefault();
  const err = byId("rmNewErr");
  err.textContent = "";
  try {
    const j = await call(`${API}/create`, { topic: byId("rmTopic").value, duration: newDuration, notes: byId("rmNotes").value, options: { ...readOptions(byId("rmOptsNew")), maker: byId("rmNew").querySelector('input[name="rmMaker"]:checked').value } });
    location.href = `/create-motion#${encodeURIComponent(j.project.id)}`;   // the new video's steps, on the videos page
  } catch (ex) { err.textContent = ex.message; }
});

// the summary beside the form (under it on a narrow screen): every choice in one list and the chosen look's sample, redrawn on each change
function drawNewSummary() {
  const form = byId("rmNew");
  const pick = (sel) => form.querySelector(sel);
  const short = (s) => s.selectedOptions[0].text.replace(/\s*[(:].*$/, "");   // "2D", "Fact", "Cheerful", "Custom"
  const on = (opt, label) => (pick(`[data-opt="${opt}"]`).checked ? [label] : []);
  const apps = [...form.querySelectorAll("[data-opt-app]:checked")].map((x) => x.parentElement.textContent.trim());
  const zip = pick('input[name="rmMaker"]:checked').value === "zip";
  const rows = [
    ["Topic", byId("rmTopic").value.trim()],
    ["Duration", `${newDuration} s`],
    ["Look", short(pick('[data-opt="look"]'))],
    ["Story", short(pick('[data-opt="story"]'))],
    ["Music", short(pick('[data-opt="music"]'))],
    ["Opening", [...on("loop", "Loop"), ...(pick('[data-opt="sting"]').checked ? [`Sting "${pick('[data-opt="stingWords"]').value.trim()}"`] : []), ...on("direct", "Straight hook")].join(", ")],
    ["Voice", apps.join(", ")],
    ["Made by", `${zip ? "Another AI (zip)" : "Claude Code"}, ${short(pick('[data-opt="kind"]')).toLowerCase()}`],
  ];
  byId("rmNfSum").innerHTML = rows.map(([k, v]) => `<div><dt>${k}</dt><dd${v ? "" : ' class="rm-nf-empty"'}>${esc(v || (k === "Topic" ? "not written yet" : "none"))}</dd></div>`).join("");
  const look = pick('[data-opt="look"]').value, video = byId("rmNfVideo");
  if (!video.src.endsWith(`/${look}.mp4`)) { video.src = `/ui/img/looks/${look}.mp4`; video.play().catch(() => {}); }
}
["input", "change"].forEach((t) => byId("rmNew").addEventListener(t, () => setTimeout(drawNewSummary)));   // after the document-level look handler (ricks unticks the sting)
byId("rmDur").addEventListener("click", drawNewSummary);   // after the listener above that sets newDuration
if (VIEW === "new") drawNewSummary();
