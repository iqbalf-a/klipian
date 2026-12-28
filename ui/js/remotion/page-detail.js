/* klipian — the /remotion page, part of ui/js/remotion/page.js (split out, no change of behaviour): one video: the head, the next step bar and the folded steps.
   A classic script: the names are shared with the other page-*.js files; page.js loads last and starts the page. */

// ---------------------------------------------------------------------------------------------------------------------------------------
// one video: the head, the next step, and the steps
// ---------------------------------------------------------------------------------------------------------------------------------------

async function choose(id, profile) {
  WANT = id;
  KEPT = profile || PROFILE;
  location.hash = id;
  byId("rmHome").hidden = true;
  byId("rmMain").hidden = false;
  stopPoll();
  NARR = null; NARR_APP = null;
  renderTo = "";                                  // "Save to profile" starts on this tab's profile for every video (ian 2026-12-09)
  try {
    CUR = (await call(`${API}/project?id=${encodeURIComponent(id)}`)).project;
  } catch (e) {
    CUR = null;
    byId("rmMain").innerHTML = `<section class="ws-panel"><p class="rm-empty">${esc(e.message)}</p></section>`;
    return;
  }
  drawList();
  OPEN = LAST_ACTIVE = activeStepFor(CUR);
  buildDetail();
  prefetchBrief();
  if (["queued", "running"].includes(CUR.job?.state)) startPoll();
}

async function refresh() {
  CUR = (await call(`${API}/project?id=${encodeURIComponent(CUR.id)}`)).project;
  const i = LIST.findIndex((p) => p.id === CUR.id && (!p.profile || p.profile === KEPT));
  if (i >= 0) {
    const { id, topic, duration, seconds, voiced, status, title, chip, claims, unchecked, hasStory, updated, composition, look, renderProfile } = CUR;
    LIST[i] = { ...LIST[i], id, topic, duration, seconds, voiced, status, title, chip, claims, unchecked, hasStory, updated, composition, look, renderProfile };   // the row's look and Library link follow a new story or render
  }
  if (isVoiceFirst(CUR)) { briefCache.delete(`${CUR.id}:main`); prefetchBrief(); }   // the brief is another one once the voice is matched (stage 2)
  const active = activeStepFor(CUR);
  if (active !== LAST_ACTIVE) { OPEN = LAST_ACTIVE = active; }     // the open step follows the work
  drawList();
  drawAll();
}

async function prefetchBrief() {
  const id = CUR?.id;
  try {
    briefCache.set(`${id}:main`, await call(`${API}/brief?id=${encodeURIComponent(id)}&kind=main&peek=1`));
    if (CUR?.id === id) drawShort();
  } catch (e) { briefCache.delete(`${id}:main`); }
}

function buildDetail() {
  byId("rmMain").innerHTML = `
    <section class="ws-panel rm-head" id="rmHead"><div id="rmHeadTop"></div><div class="rm-nextbar" id="stepNext"></div></section>
    <div class="rm-steps" id="rmSteps"></div>`;
  drawAll();
}

function drawAll() {
  drawHead();
  drawNext();
  drawSteps();
}

// the head: the chosen title (the topic until there is one), the status chip and the length (the voiced one when there is a voice)
function drawHead() {
  const d = CUR;
  const chip = d.chip || {};
  byId("rmHeadTop").innerHTML = `
    <div class="rm-actions"><button class="btn quiet" id="rmBack" type="button">← All topics</button></div>
    <div class="rm-title">
      <div style="min-width:0">
        <h1>${esc(d.displayTitle || d.title || d.topic)}</h1>
        <div class="rm-meta"><span class="rm-chip" data-state="${esc(chip.state || "")}">${esc(chip.label || "")}</span><span>${esc(lengthText(d.length))}</span><span>${d.kind === "custom" ? "Custom" : "Template"}</span>${d.notes ? `<span title="${esc(d.notes)}">has notes</span>` : ""}</div>
      </div>
      <a class="btn rm-studio" href="${keptUrl(`/remotion?id=${encodeURIComponent(d.id)}`)}" target="_blank" rel="noopener" title="Remotion Studio: edit and preview this video's frames, opens in a new tab (first start takes a few seconds)">Open in Remotion Studio ↗</a>
    </div>`;
}

// the next step: the sentence from the server and a link to the step (the actions themselves live in their steps, once)
function drawNext() {
  const d = CUR;
  const n = d.next || {};
  const active = activeStepFor(d);
  const chips = (d.stages || []).map((c) => `<span class="rm-chip" data-state="${esc(c.state)}">${esc(c.label)}: ${esc(stateLabel(c.state))}</span>`).join("");
  byId("stepNext").innerHTML = `
    <div class="rm-next"><b>Next step:</b> ${esc(n.text || "")}</div>
    <div class="rm-actions"><button class="btn" type="button" data-act="openStep" data-step="${esc(active)}">Open step ${stepNum(d.kind, active, d.options && d.options.flow)}</button></div>
    <div class="rm-chips">${chips}</div>`;
}

function drawSteps() {
  const d = CUR;
  const steps = stepsFor(d.kind, d.options && d.options.flow);
  if (!steps.some((s) => s.id === OPEN)) OPEN = activeStepFor(d);   // a sidebar always has one step shown
  const side = steps.map((s) => {
    const open = OPEN === s.id;
    const state = stepState(s.id, d);
    return `
      <button class="rm-side-item" type="button" data-act="openStep" data-step="${s.id}" data-open="${open}" data-state="${esc(state)}" ${open ? 'aria-current="step"' : ""} title="${esc(stepSummary(s.id, d))}">
        <span class="rm-n">${s.num}</span><span class="rm-acc-title">${esc(s.title)}</span>
        <span class="rm-chip" data-state="${esc(state)}">${esc(stateLabel(state))}</span>
      </button>`;
  }).join("");
  const cur = steps.find((s) => s.id === OPEN);
  byId("rmSteps").innerHTML = `
    <nav class="ws-panel rm-side" aria-label="Steps">${side}</nav>
    <section class="ws-panel rm-step" id="step-${cur.id}" data-step="${cur.id}" data-open="true" data-state="${esc(stepState(cur.id, d))}">
      <h2 class="rm-pane-h"><span class="rm-n">${cur.num}</span> ${esc(cur.title)}</h2>
      <div class="rm-body" id="body-${cur.id}">${STEP_BODY[cur.id](d)}</div>
    </section>`;
  afterOpen();
}

// what a step needs once its body is in the page
function afterOpen() {
  if (OPEN === "script") ensureNarration();
  if (byId("rmFList")) redrawFolderList();            // the folder list and its pager are drawn once their mount is in the page
  const box = byId("body-story") || byId("body-build") || byId("body-answer");
  if (box) box.querySelectorAll("[data-f],[data-item]").forEach((x) => { x.dataset.was = x.value; });
}

function openStep(id, scroll) {
  OPEN = id;
  drawSteps();
  if (scroll) byId("rmHead")?.scrollIntoView({ behavior: "smooth", block: "start" });
}

byId("rmMain").addEventListener("click", async (e) => {
  const t = e.target.closest("button");
  if (!t) return;
  const act = t.dataset.act || t.id;
  if (!CUR) return;
  try {
    if (act === "openStep") return openStep(t.dataset.step, !t.closest(".rm-side"));
    if (act === "rmCopyBrief" || act === "rmCopyBuild") return copyBrief(t);
    if (act === "rmCopyShort") return copyShort(t);
    if (act === "rmDownBrief" || act === "rmDownBuild") return downloadBrief("main");
    if (act === "rmPasteBtn") return pasteAnswer("main");
    if (act === "rmDelete") return deleteVideo();
    if (act === "preview") return startPreview();
    if (act === "saveEdits") return saveEdits();
    if (act === "claim") return setClaim(Number(t.dataset.i), t.dataset.s);
    if (act === "allRight") return allRight();
    if (act === "title") return setTitle(t.dataset.t);
    if (act === "render") return startRender();
    if (act === "cancel") return cancelJob();
    if (act === "voicePath") return importVoicePath();
    if (act === "voiceAlign") return alignVoice();
    if (act === "voiceClear") return clearVoice();
    if (act === "voiceTts") return ttsVoice();
    if (act === "voicePart") return pickPart(t.dataset.no);
    if (act === "voiceLength") return chooseLength(t.dataset.choice);
    if (act === "previewVideo") return startPreviewVideo();
    if (act === "saveOptions") return saveOptions();
    if (act === "takeFolder") return takeFolder();
    if (act === "pickFolder") return pickFolder(t.dataset.slug);
    if (act === "folderFilter") { FOLDER_UI.filter = t.dataset.v; return redrawFolderList(); }
    if (act === "copyFolderPath") return copyFolderPath();
    if (act === "narrationApp") { NARR_APP = t.dataset.app; return drawSteps(); }
    if (act === "narrationCopy") return copyNarration(t.dataset.app, t.dataset.part);
    if (act === "narrationDown") return downloadNarration(t.dataset.app, t.dataset.part);
    if (act === "copyFix") return copyFix(t);
    if (act === "copyRevise") return copyRevise(t);
    if (act === "downRevise") return downloadBrief("revise");
    if (act === "pasteRevise") return pasteAnswer("revise");
  } catch (ex) { toast(ex.message); }
});

// "← All topics": back to the home page. The browser Back button does the same through the hashchange in page-list.js.
byId("rmMain").addEventListener("click", (e) => {
  if (!e.target.closest("#rmBack")) return;
  history.replaceState(null, "", location.pathname);
  showHome();
});
