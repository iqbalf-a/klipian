/* Publish one approved video per destination. Closing this dialog does not cancel a job. */
function openSocialPublish(clip, platform) {
  const dialog = document.createElement("dialog");
  dialog.className = "ws-dialog social-publish";
  dialog.setAttribute("aria-label", "Publish to social accounts");
  dialog.innerHTML = `
    <div class="flex flex-col gap-4">
      <h2></h2>
      <video controls preload="metadata" style="width:100%;max-height:22vh"></video>
      <label class="ws-field">Destination<select class="ws-input" data-platform>
        <option value="facebook">Facebook Reels</option>
        <option value="instagram">Instagram Reels</option>
        <option value="tiktok">TikTok</option>
      </select></label>
      <p data-account></p>
      <button class="btn" data-connect>Profile settings</button>
      <div data-fields hidden>
        <label class="ws-field" data-mode>Delivery<select class="ws-input" data-delivery>
          <option value="inbox">TikTok inbox · finish in the app</option>
          <option value="direct">Direct Post</option>
        </select></label>
        <label class="ws-field" data-copy>Caption<textarea rows="4" class="ws-input" maxlength="2200"></textarea></label>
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
        <label class="ws-field">Local time · leave blank to send now<input class="ws-input" type="datetime-local" data-when></label>
        <p class="note">Keep Klipian running. Overdue jobs start when you reopen it.</p>
      </div>
      <p role="status" style="overflow-wrap:anywhere"></p>
      <div class="flex gap-2 justify-end">
        <button class="btn" data-close>Close</button>
        <button class="btn" data-clear hidden></button>
        <button class="btn main" data-send hidden></button>
      </div>
    </div>`;
  const el = name => dialog.querySelector("[data-" + name + "]");
  const caption = dialog.querySelector("textarea"), msg = dialog.querySelector("[role=status]");
  dialog.querySelector("h2").textContent = clip.title || clip.file || "Publish";
  if (clip.fileUrl) dialog.querySelector("video").src = clip.fileUrl;
  document.body.append(dialog);
  dialog.showModal();
  let timer, generation = 0, target, stamp, sent = false;   // sent: the row's status may differ now
  const api = async (action, data = {}) => {
    const r = await fetch("/api/social", { method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action, clip: clip.id, platform: el("platform").value, ...data }) });
    const result = await r.json();
    if (!r.ok) throw new Error(result.error || "Please try again.");
    return result;
  };
  el("close").onclick = () => dialog.close();
  dialog.onclose = () => { generation++; clearTimeout(timer); dialog.remove(); if (sent) loadClips(); };
  el("connect").onclick = () => { dialog.close(); window.openProfileSettings({ section: el("platform").value === "tiktok" ? "tiktokSettings" : "metaSettings" }); };
  const direct = () => el("platform").value === "tiktok" && el("delivery").value === "direct";
  const inbox = () => el("platform").value === "tiktok" && !direct();
  function label() {
    el("send").textContent = el("when").value ? "Schedule" : inbox() ? "Send to inbox" : "Publish now";
  }
  el("when").onchange = label;
  function fail(e) { msg.textContent = e.message; }
  async function update(reset = true) {
    clearTimeout(timer);
    const version = ++generation, platform = el("platform").value, tt = platform === "tiktok";
    el("send").hidden = el("clear").hidden = el("connect").hidden = el("fields").hidden = true;
    el("account").textContent = "";
    msg.textContent = "Checking…";
    if (reset) {
      el("delivery").value = "inbox";
      el("when").value = "";
      caption.value = (tt && clip.tiktokCaption) || clip.description || clip.title || "";
    }
    const [accounts, jobs] = await Promise.all([api("status"), api("jobs")]);
    if (version !== generation) return;
    const a = tt ? accounts.tiktok : accounts.meta, ig = platform === "instagram";
    target = ig ? a.ig_id : a.id;
    el("account").textContent = target ? (ig ? "@" + a.ig : a.name) : "No account connected";
    const job = jobs[platform];
    if (job) {
      sent = true;
      msg.textContent = [job.message, job.when ? new Date(job.when * 1000).toLocaleString() : "",
        "Account ID " + job.target, job.remote].filter(Boolean).join(" · ");
      el("clear").hidden = !["failed", "queued", "inbox"].includes(job.state);
      el("clear").textContent = job.state === "queued" ? "Cancel job" : "Clear record";
      if (["queued", "running"].includes(job.state)) timer = setTimeout(() => update(false).catch(fail), 3000);
      if (job.state === "done" && uploadOf(clip, platform).state !== "done") await loadClips();
      return;
    }
    if (!target) {
      el("connect").hidden = false;
      msg.textContent = "Connect this destination first.";
      return;
    }
    const prepared = await api("prepare");
    if (version !== generation) return;
    stamp = prepared.stamp;
    el("mode").hidden = !tt;
    el("delivery").options[1].disabled = !a.direct;
    el("copy").hidden = inbox();
    el("options").hidden = !direct();
    el("consent").checked = false;
    el("fields").hidden = false;
    msg.textContent = "";
    if (direct()) {
      const info = await api("creator", { target });
      if (version !== generation) return;
      el("account").textContent = "@" + info.creator_username + " · max " + info.max_video_post_duration_sec + " s";
      for (const box of dialog.querySelectorAll("[data-interaction]")) {
        box.checked = false;
        box.disabled = !info.allowed.includes(box.dataset.interaction);
      }
      el("privacy").replaceChildren(new Option("Choose privacy", ""), ...info.privacy_level_options.map(v => new Option(v, v)));
    }
    label();
    el("send").hidden = false;
  }
  el("platform").onchange = () => update().catch(fail);
  el("delivery").onchange = () => update(false).catch(fail);
  async function submit(action, fields) {
    el("platform").disabled = el("delivery").disabled = el("send").disabled = el("clear").disabled = true;
    clearTimeout(timer);
    try {
      await api(action, fields);
      sent = true;
      if (dialog.open) await update();
    } catch (e) { fail(e); }
    finally { el("platform").disabled = el("delivery").disabled = el("send").disabled = el("clear").disabled = false; }
  }
  el("clear").onclick = () => {
    if (confirm("Remove this local job? This does not remove a post already sent.")) submit("clear");
  };
  el("send").onclick = () => {
    const when = el("when").value ? new Date(el("when").value).getTime() / 1000 : 0;
    if (when && when <= Date.now() / 1000) return fail(new Error("Choose a future time."));
    if (direct() && (!el("privacy").value || !el("consent").checked)) return fail(new Error("Choose privacy and confirm consent."));
    if (!inbox() && caption.value.length > 2200) return fail(new Error("Shorten the caption to 2200 characters."));
    if (!confirm(el("send").textContent + " · " + el("platform").selectedOptions[0].text + " · " + el("account").textContent + "?")) return;
    submit("publish", { when, target, stamp, caption: inbox() ? "" : caption.value, direct: direct(),
      interactions: [...dialog.querySelectorAll("[data-interaction]:checked")].map(box => box.dataset.interaction),
      privacy: el("privacy").value, consent: el("consent").checked });
  };
  el("platform").value = platform;
  update().catch(fail);
}
