/* klipian — the /remotion page, part of ui/js/remotion/page.js (split out, no change of behaviour): steps 8 and 9 (voice first: 9 and 10): the preview and the render.
   A classic script: the names are shared with the other page-*.js files; page.js loads last and starts the page. */

// ---------------------------------------------------------------------------------------------------------------------------------------
// 8 the preview video
// ---------------------------------------------------------------------------------------------------------------------------------------

function bodyPreview(d) {
  if (!d.story) return `<p class="rm-hint">Load the story first (step 3).</p>`;
  const pv = d.preview, job = d.job || {};
  const busy = job.kind === "preview-video" && ["queued", "running"].includes(job.state);
  return `
    <p>A half-size draft of the video, with the narration, the sound effects and the music. Look at it before the final render.</p>
    <div class="rm-actions"><button class="btn ${pv ? "" : "main"}" type="button" data-act="previewVideo" ${busy ? "disabled" : ""}>${pv ? "Make the preview again" : "Make the preview"}</button><span class="rm-hint" id="rmPreviewVideoNote">${busy ? esc(job.message || "") : ""}</span></div>
    ${pv && !busy ? `<video class="rm-video" controls playsinline src="${esc(profileUrl(pv.url))}"></video><p class="rm-hint">${pv.stale ? "The story or the voice changed since this preview: make it again." : `Made in ${pv.seconds} s.`}</p>` : ""}`;
}

async function startPreviewVideo() {
  const j = await call(`${API}/preview-video`, { id: CUR.id });
  CUR.job = j.job;
  drawSteps();
  startPoll();
}

// ---------------------------------------------------------------------------------------------------------------------------------------
// 9 render
// ---------------------------------------------------------------------------------------------------------------------------------------

function jobHTML(job, kind) {
  if (!job || job.kind !== kind || job.state === "idle") return "";
  const active = ["queued", "running"].includes(job.state);
  return `<div class="rm-job" data-state="${esc(job.state)}">
      ${active ? `<div class="rm-bar"><i style="width:${job.percent || 0}%"></i></div>` : ""}
      <div class="rm-jobline"><span class="rm-jobmsg">${esc(job.message || "")}</span>${active ? `<span class="rm-eta">${job.percent || 0}% ${esc(fmtEta(job.eta))}</span>` : ""}
        ${active && kind === "render" ? `<button class="btn sm danger" type="button" data-act="cancel">Cancel</button>` : ""}</div>
    </div>`;
}

// where a render is saved (ian 2026-12-09): a profile's out/motion, Clips and Library, uploaded from that profile's accounts. The tab's profile by
// default; the Guest renders only an MP4 into its own folder (it has no Clips or Library).
let RENDER_PROFILES = [];
let renderTo = "";                                              // the choice while the page is open; empty = this tab's profile
if (!IS_GUEST) fetch("/api/profiles").then((r) => r.json()).then((j) => { RENDER_PROFILES = j.profile || []; if (CUR) drawSteps(); }).catch(() => { /* the tab's profile only */ });
const profileName = (id) => (RENDER_PROFILES.find((x) => x.id === id) || {}).name || id;
document.addEventListener("change", (e) => { if (e.target.id === "rmRenderTo") renderTo = e.target.value; });

function renderToHTML(r, busy) {
  if (IS_GUEST) return `<p class="rm-hint">Saved as an MP4 in the Guest's folder. The Guest has no Clips or Library, so nothing is uploaded.</p>`;
  const list = RENDER_PROFILES.length ? RENDER_PROFILES : [{ id: PROFILE, name: PROFILE }];
  const chosen = renderTo || PROFILE;
  return `
    <div class="rm-render-to">
      <label class="ws-field">Save to profile
        <select class="ws-input rm-boxed" id="rmRenderTo" ${busy ? "disabled" : ""}>${list.map((x) => `<option value="${esc(x.id)}" ${x.id === chosen ? "selected" : ""}>${esc(x.name || x.id)}${x.id === PROFILE ? " (this tab)" : ""}</option>`).join("")}</select>
      </label>
      <span class="rm-hint">The MP4 and its Clips row go to this profile's Library and are uploaded from its accounts.${r && r.rowId ? " Rendering into another profile than last time moves the earlier one there, unless it is scheduled or uploaded." : ""}</span>
    </div>`;
}

function renderResultHTML(r) {
  const at = r.profile || PROFILE;
  const where = IS_GUEST ? `<a class="rm-link" href="${profileUrl(`/workspace/out/motion/${encodeURIComponent(r.file)}`)}" target="_blank" rel="noopener">Open the MP4</a>.`
    : at === PROFILE ? `<a class="rm-link" href="/library">Open in Library</a> to schedule and upload.`
    : `It is in the Library of <b>${esc(profileName(at))}</b>: switch to that profile to schedule and upload.`;
  return `<div class="rm-note">${r.current ? "Current result" : "Last result"}: <b>${esc(r.file)}</b> (rendered in ${r.seconds} s, ${r.kind === "custom" ? "custom video" : "template"}). ${where}</div>`;
}

// the render block is the server's (the same facts as the next step): the page only shows it
function bodyRender(d) {
  if (!d.story) return `<p class="rm-hint">Load the story first (step 3).</p>`;
  const job = d.job || {};
  const busy = ["queued", "running"].includes(job.state);
  const rb = d.renderBlock || { state: "missing", can: false, text: "", reasons: [] };
  const r = d.render;
  return `
    <p class="rm-hint">It will be rendered with: ${d.kind === "custom" && d.composition ? `the custom video <b>${esc(d.composition)}</b>` : d.kind === "custom" ? "a custom video (no folder chosen yet)" : "klipian's template"}. Video length: ${esc(lengthText(d.length))}.</p>
    <div class="rm-gate" data-state="${esc(rb.state)}">${rb.reasons.length && !rb.can ? `<b>${esc(rb.text)}</b><ul>${rb.reasons.map((g) => `<li>${esc(g)}</li>`).join("")}</ul>` : esc(rb.text)}</div>
    ${renderToHTML(r, busy)}
    <div class="rm-actions">
      <button class="btn ${rb.state === "done" ? "" : "main"} large" type="button" data-act="render" ${!rb.can || busy ? "disabled" : ""}>${r ? (rb.state === "stale" ? "Render again (stale)" : "Render again") : "Render"}</button>
      <span class="rm-hint">MP4 9:16 1080×1920, 30 fps, with sound effects.</span>
    </div>
    ${jobHTML(job, "render")}
    ${r ? renderResultHTML(r) : ""}`;
}

async function startRender() {
  try {
    const j = await call(`${API}/render`, { id: CUR.id, profile: IS_GUEST ? "" : renderTo || PROFILE });
    CUR.job = j.job;
    drawSteps();
    startPoll();
  } catch (ex) {
    if (ex.data?.problems) { await refresh(); toast(ex.message); } else throw ex;
  }
}

async function cancelJob() {
  const j = await call(`${API}/cancel`, { id: CUR.id });
  CUR.job = j.job;
  drawSteps();
}

async function deleteVideo() {
  const ok = await confirmDialog({ title: "Delete this video?", message: `"${CUR.topic}": the story, the fact checks and the pictures are deleted with it. A video already in Clips stays.`, confirmText: "Delete", cancelText: "Cancel" });
  if (!ok) return;
  await call(`${API}/delete`, { id: CUR.id });
  CUR = null;
  history.replaceState(null, "", location.pathname);
  await loadList();
}
