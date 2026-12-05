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
    <div class="rm-actions">
      <button class="btn ${rb.state === "done" ? "" : "main"} large" type="button" data-act="render" ${!rb.can || busy ? "disabled" : ""}>${r ? (rb.state === "stale" ? "Render again (stale)" : "Render again") : "Render"}</button>
      <span class="rm-hint">MP4 9:16 1080×1920, 30 fps, with sound effects.</span>
    </div>
    ${jobHTML(job, "render")}
    ${r ? `<div class="rm-note">${r.current ? "Current result" : "Last result"}: <b>${esc(r.file)}</b> (rendered in ${r.seconds} s, ${r.kind === "custom" ? "custom video" : "template"}). <a class="rm-link" href="/library">Open in Library</a> to schedule and upload.</div>` : ""}`;
}

async function startRender() {
  try {
    const j = await call(`${API}/render`, { id: CUR.id });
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
