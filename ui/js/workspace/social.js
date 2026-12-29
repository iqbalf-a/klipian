/* Upload one video to TikTok, Instagram or Facebook: the same dialog shape as Upload to YouTube (clips.js).
   Closing it does not cancel a job. */
function openSocialPublish(clip, platform) {
  const tt = platform === "tiktok", ig = platform === "instagram";
  const name = UPLOAD_PLATFORMS.find((p) => p.key === platform).name;
  const dialog = document.createElement("dialog");
  dialog.className = "ws-dialog wide social-publish";
  dialog.setAttribute("aria-label", `Upload to ${name}`);
  dialog.innerHTML = `
    <div class="flex flex-col gap-4">
      <div class="flex items-start gap-3">
        <h2 class="text-[15px] font-extrabold leading-tight">Upload to ${name}</h2>
        <button class="ml-auto ws-close" type="button" data-x title="Close (a scheduled or running upload goes on)">✕</button>
      </div>
      <p class="text-[12px] text-text-faint" data-account></p>
      <div class="yt-mode" data-modebar role="radiogroup" aria-label="${tt ? "How to send" : "When to upload"}" hidden>
        ${(tt ? [["draft", "Draft"], ["direct", "Direct Post"], ["web", "TikTok web"]] : [["schedule", "Schedule"], ["now", "Publish now"]])
    .map(([v, t]) => `<button type="button" class="yt-mode-opt" role="radio" data-opt="${v}">${t}</button>`).join("")}
      </div>
      <p class="text-[12px] text-text-faint" data-hint hidden></p>
      <div class="yt-now-warn" data-warn role="alert" hidden>
        <p><b>${tt ? "This video is posted on TikTok right away, for the audience you choose below." : `This video goes PUBLIC on ${name} right away.`}</b> This cannot be undone from Klipian.</p>
      </div>
      <div class="yt-autofill" data-schedule hidden>
        <span class="ws-fhead">Schedule <span class="text-text-faint">(local time)</span></span>
        <div class="yt-af-row">
          <label class="ws-field">Goes live on <input class="ws-input" type="date" data-date></label>
          <label class="ws-field">at <input class="ws-input" type="time" data-time></label>
        </div>
        <p class="text-[12px] text-text-faint">Klipian sends it at that time, so keep Klipian running. If it is closed, it is sent when you open it again.</p>
      </div>
      <div class="yt-bulk-list"><div class="yt-bulk-row" data-row>
        <span class="yt-bulk-icon"></span><span class="yt-bulk-title"></span>
        <span class="yt-bulk-msg"><span data-rowmsg></span> <button class="btn sm" type="button" data-view>View</button></span></div></div>
      <div data-fields hidden>
        ${tt ? `<div class="ws-field">
          <span class="ws-fhead">Title <button class="btn sm" type="button" data-copy="title" aria-label="Copy title">Copy</button></span>
          <input type="text" class="ws-input" data-title aria-label="Title" spellcheck="false">
        </div>` : ""}
        <div class="ws-field">
          <span class="ws-fhead">Caption <button class="btn sm" type="button" data-copy="caption" aria-label="Copy caption">Copy</button></span>
          <textarea rows="5" class="ws-input" maxlength="2200" aria-label="Caption" spellcheck="false"></textarea>
        </div>
        <div data-options hidden>
          <label class="ws-field">Who can watch?<select class="ws-input" data-privacy></select></label>
          <fieldset><legend>Allow viewers to</legend>
            <label><input type="checkbox" data-interaction="comment"> Comment</label>
            <label><input type="checkbox" data-interaction="duet"> Duet</label>
            <label><input type="checkbox" data-interaction="stitch"> Stitch</label>
          </fieldset>
          <p class="note">For sponsored posts, branded content or content requiring extra disclosures, finish in the TikTok app instead.</p>
          <label><input type="checkbox" data-consent> I agree to TikTok’s
            <a href="https://www.tiktok.com/legal/page/global/music-usage-confirmation/en" target="_blank" rel="noopener">Music Usage Confirmation</a>
            and authorize this post.</label>
        </div>
      </div>
      <div data-web class="flex flex-wrap gap-2" hidden>
        <button class="btn" type="button" data-folder>Open folder</button>
        <a class="btn" href="https://www.tiktok.com/tiktokstudio/upload" target="_blank" rel="noopener">Open TikTok upload</a>
        <button class="btn" type="button" data-mark>Set status…</button>
      </div>
      <p class="text-[12px]" role="status" style="overflow-wrap:anywhere"></p>
      <button class="btn sm" type="button" data-connect style="align-self:flex-start">Open profile settings</button>
      <div class="flex gap-2 justify-end">
        <button class="btn" type="button" data-close>Cancel</button>
        <button class="btn" type="button" data-clear hidden></button>
        <button class="btn main" type="button" data-send></button>
      </div>
    </div>`;
  const el = name => dialog.querySelector("[data-" + name + "]");
  const caption = dialog.querySelector("textarea"), msg = dialog.querySelector("[role=status]");
  const row = el("row"), title = clip.title || clip.file || "(untitled)";
  dialog.querySelector(".yt-bulk-title").textContent = dialog.querySelector(".yt-bulk-title").title = title;
  el("view").hidden = !clip.fileUrl;
  el("view").onclick = () => openVideo(clip.id);
  el("folder").onclick = (e) => openClipFolder(clip.id, e.currentTarget);
  el("mark").onclick = () => { dialog.close(); openUpMark([clip.id], platform); };
  // The clip's own date and time when still ahead, else tomorrow at 19:00: the same proposal as for YouTube.
  const own = clip.date && clip.time && isFutureSlot(clip.date, clip.time);
  el("date").value = own ? clip.date : localDate(new Date(Date.now() + 24 * 3600 * 1000));
  el("time").value = own ? clip.time : "19:00";
  caption.value = (tt && clip.tiktokCaption) || clip.description || (tt ? "" : clip.title) || "";
  if (tt) el("title").value = clip.title || "";
  // TikTok has one text field and no title of its own: Direct Post sends the title on the first line.
  const fullText = () => (tt ? [el("title").value.trim(), caption.value.trim()].filter(Boolean).join("\n\n") : caption.value);
  for (const b of dialog.querySelectorAll("[data-copy]"))
    b.onclick = async () => { if (await copyText(b.dataset.copy === "title" ? el("title").value : caption.value)) flashCopied(b); };
  let mode = tt ? "draft" : "schedule";                // TikTok: draft | direct | web (by hand on tiktok.com), no schedule (its API has none); the others: schedule | now
  document.body.append(dialog);
  dialog.showModal();
  let timer, generation = 0, target, stamp, busy = false, sent = false;   // sent: the row's status may differ now
  const api = async (action, data = {}) => {
    const r = await fetch("/api/social", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, clip: clip.id, platform, ...data }) });
    const result = await r.json();
    if (!r.ok) throw new Error(result.error || "Please try again.");
    return result;
  };
  el("close").onclick = el("x").onclick = () => dialog.close();
  dialog.onclose = () => { generation++; clearTimeout(timer); dialog.remove(); if (sent) loadClips(); };
  el("connect").onclick = () => { dialog.close(); window.openProfileSettings({ section: tt ? "tiktokSettings" : "metaSettings" }); };
  const direct = () => mode === "direct";
  const inbox = () => mode === "draft";
  const isNow = () => mode !== "schedule";
  function line(state, text) {
    row.dataset.state = state;
    row.querySelector(".yt-bulk-icon").textContent = { pending: "✓", failed: "✕", done: "✓", uploading: "↑" }[state];
    el("rowmsg").textContent = text;
  }
  function markMode() {
    for (const b of dialog.querySelectorAll("[data-opt]")) b.setAttribute("aria-checked", String(b.dataset.opt === mode));
  }
  /* Bring the switch, the row and the button in line with the mode, date and time. */
  function sync() {
    const now = isNow(), future = isFutureSlot(el("date").value, el("time").value);
    markMode();
    el("schedule").hidden = now;
    el("warn").hidden = !now || inbox();
    line(now || future ? "pending" : "failed", now ? (inbox() ? "draft: only you can see it" : "publishes right away")
      : future ? fmtWhen(el("date").value, el("time").value) : "Pick a date and time in the future.");
    el("send").textContent = now ? (inbox() ? "Send as draft" : "Publish now") : "Schedule";
    el("send").disabled = !now && !future;
  }
  el("modebar").onclick = (e) => { const b = e.target.closest("[data-opt]"); if (!b || b.dataset.opt === mode || busy) return; mode = b.dataset.opt; if (tt) update().catch(fail); else sync(); };
  el("schedule").oninput = sync;
  function fail(e) { msg.textContent = e.message; }
  async function update() {
    clearTimeout(timer);
    const version = ++generation;
    for (const x of ["send", "clear", "connect", "fields", "modebar", "schedule", "warn", "hint", "web", "options"]) el(x).hidden = true;
    msg.textContent = "Checking…";
    const [accounts, jobs] = await Promise.all([api("status"), api("jobs")]);
    if (version !== generation) return;
    const a = tt ? accounts.tiktok : accounts.meta;
    target = ig ? a.ig_id : a.id;
    el("account").textContent = target ? `Account: ${ig ? "@" + a.ig : a.name}` : "No account connected";
    const job = jobs[platform];
    if (job) {
      sent = true;
      const at = job.when ? new Date(job.when * 1000) : null;
      line({ failed: "failed", running: "uploading", queued: "pending" }[job.state] || "done",
        job.state === "queued" && at ? fmtWhen(localDate(at), localTime(at)) : SEND_STATE_TEXT[job.state] || "Uploaded");
      msg.textContent = [job.message, ...(job.state === "failed" && job.remote ? ["Reference " + job.remote] : [])].join(" · ");
      el("close").textContent = "Close";
      el("clear").hidden = !["failed", "queued", "inbox"].includes(job.state);
      el("clear").textContent = job.state === "queued" ? "Cancel job" : "Clear record";
      if (["queued", "running"].includes(job.state)) timer = setTimeout(() => update().catch(fail), 3000);
      if (tt && ["inbox", "failed"].includes(job.state)) {          // the web is the way out when the phone shows nothing
        for (const x of ["fields", "hint", "web"]) el(x).hidden = false;
        el("hint").textContent = (job.state === "inbox"
          ? `On your phone, open TikTok as ${accounts.tiktok.name}, then Inbox, and look for the notification about this video. Nothing there? `
          : "") + "You can upload it on the TikTok website instead: open the folder, drop the file there and paste the title and caption. Post it only once.";
      }
      if (job.state === "done" && uploadOf(clip, platform).state !== "done") await loadClips();
      return;
    }
    if (tt) { el("modebar").hidden = false; markMode(); }
    if (mode === "web") {
      for (const x of ["fields", "hint", "web"]) el(x).hidden = false;
      el("hint").textContent = "TikTok web: you upload the file yourself on the TikTok website, where you can also schedule it. Open the folder, drop the file there, paste the title and caption, then set the status here.";
      line("pending", "you upload it on tiktok.com");
      el("close").textContent = "Close";
      msg.textContent = "";
      return;
    }
    if (!target) {
      el("connect").hidden = false;
      line("failed", "Not connected");
      msg.textContent = `This profile is not connected to ${name}.`;
      return;
    }
    const prepared = await api("prepare");
    if (version !== generation) return;
    stamp = prepared.stamp;
    const locked = direct() && !a.direct;                 // the account was connected without the Direct Post permission
    el("modebar").hidden = false;
    el("hint").hidden = !tt;
    el("hint").textContent = inbox()
      ? "Draft: only the video is sent, to your TikTok inbox. Copy the title and caption below and paste them in the TikTok app, then post it there."
      : "Direct Post: the title (first line) and caption go with the video, and it is posted without opening TikTok. Until TikTok has audited your app, this works only for a private account and only you can see the video.";
    el("options").hidden = !direct() || locked;
    el("consent").checked = false;
    el("fields").hidden = false;
    el("close").textContent = "Cancel";
    msg.textContent = "";
    if (locked) {
      sync();
      el("warn").hidden = true;
      el("connect").hidden = false;
      line("failed", "Direct Post is not allowed yet");
      msg.innerHTML = `Direct Post is not turned on yet for this account. Turn it on in your app at developers.tiktok.com, then reconnect in profile settings.
        <a href="/guide/tiktok#tiktok-direct" target="_blank" rel="noopener" style="text-decoration:underline">See the steps in the Guide</a>`;
      return;
    }
    if (direct()) {
      const info = await api("creator", { target });
      if (version !== generation) return;
      el("account").textContent = "Account: @" + info.creator_username + " · max " + info.max_video_post_duration_sec + " s";
      for (const box of dialog.querySelectorAll("[data-interaction]")) {
        box.checked = false;
        box.disabled = !info.allowed.includes(box.dataset.interaction);
      }
      el("privacy").replaceChildren(new Option("Choose privacy", ""), ...info.privacy_level_options.map(v => new Option(v, v)));
    }
    sync();
    el("send").hidden = false;
  }
  async function submit(action, fields) {
    busy = el("send").disabled = el("clear").disabled = true;
    clearTimeout(timer);
    try {
      await api(action, fields);
      sent = true;
      if (dialog.open) await update();
    } catch (e) { fail(e); }
    finally { busy = el("send").disabled = el("clear").disabled = false; }
  }
  el("clear").onclick = async () => {
    const queued = el("clear").textContent === "Cancel job";
    if (await confirmDialog({ title: queued ? "Cancel this upload?" : "Clear this record?", message: title,
      warning: queued ? "" : `This does not remove a video already sent. Check ${name} first, so it is not sent twice.`,
      confirmText: queued ? "Cancel job" : "Clear record" })) submit("clear");
  };
  el("send").onclick = async () => {
    const now = isNow(), when = now ? 0 : new Date(`${el("date").value}T${el("time").value}`).getTime() / 1000;
    if (!now && !isFutureSlot(el("date").value, el("time").value)) return sync();       // the time passed while the dialog was open
    if (direct() && (!el("privacy").value || !el("consent").checked)) return fail(new Error("Choose privacy and confirm consent."));
    if (!inbox() && fullText().length > 2200) return fail(new Error(`Shorten the ${tt ? "title and caption" : "caption"} to 2200 characters.`));
    if (now && !inbox() && !(await confirmDialog({ title: "Publish this video now?", message: title, tone: "caution", confirmText: "Publish now",
      warning: `It is posted on ${name} straight away; this cannot be undone from Klipian.` }))) return;
    submit("publish", { when, target, stamp, caption: inbox() ? "" : fullText(), direct: direct(),
      interactions: [...dialog.querySelectorAll("[data-interaction]:checked")].map(box => box.dataset.interaction),
      privacy: el("privacy").value, consent: el("consent").checked });
  };
  update().catch(fail);
}
