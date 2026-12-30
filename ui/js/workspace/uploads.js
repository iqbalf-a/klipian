/* Where a clip is uploaded, per platform (YouTube, TikTok, Instagram), as pure rules (no DOM).
   The server derives clip.uploadsView = {youtube|tiktok|instagram|facebook: {state, date, time, url}} (schedule.uploads_of);
   used by js/workspace/clips.js and tested by node tests/uploads.test.js. */

const UPLOAD_PLATFORMS = [{ key: "youtube", short: "YT", name: "YouTube" }, { key: "tiktok", short: "TT", name: "TikTok" }, { key: "instagram", short: "IG", name: "Instagram" }, { key: "facebook", short: "FB", name: "Facebook" }];
const UPLOAD_STATE_TEXT = { none: "Not uploaded", scheduled: "Scheduled", done: "Uploaded" };
const SEND_STATE_TEXT = { queued: "Scheduled", running: "Sending", inbox: "In TikTok inbox", failed: "Failed" };

const uploadOf = (clip, key) => (clip.uploadsView && clip.uploadsView[key]) || { state: "none", date: "", time: "", url: "" };

/* One platform's cell in the Clips table: the state (also in words, never only a colour) and what its button does.
   A mark on the clip wins over the publish queue (clip.sends); "done" there with the mark cleared is history. */
function platformStatus(clip, key) {
  const u = uploadOf(clip, key), sent = (clip.sends || {})[key];
  if (u.state !== "none") return { state: u.state, text: UPLOAD_STATE_TEXT[u.state], action: u.url ? "open" : "" };
  if (SEND_STATE_TEXT[sent]) return { state: sent, text: SEND_STATE_TEXT[sent], action: "check" };
  return { state: "none", text: UPLOAD_STATE_TEXT.none, action: clip.fileUrl ? "upload" : "" };
}

/* When it is (or goes) up on this platform: the mark's own date and time, else the time of a job waiting in the publish queue. */
function uploadWhen(clip, key) {
  const u = uploadOf(clip, key), at = (clip.sendsAt || {})[key];
  if (u.state !== "none") return { date: u.date, time: u.time };
  if (!at || (clip.sends || {})[key] !== "queued") return { date: "", time: "" };
  const d = new Date(at * 1000), p = (n) => String(n).padStart(2, "0");
  return { date: `${d.getFullYear()}-${p(d.getMonth() + 1)}-${p(d.getDate())}`, time: `${p(d.getHours())}:${p(d.getMinutes())}` };
}

// the filter values: "" (all), "<platform>:none" (not uploaded there), "<platform>:done" (uploaded there)
const UPLOAD_FILTERS = [["", "All uploads"], ...UPLOAD_PLATFORMS.flatMap((p) => [[`${p.key}:none`, `Not uploaded to ${p.name}`], [`${p.key}:done`, `Uploaded to ${p.name}`]])];

function matchesUploadFilter(clip, filter) {
  if (!filter) return true;
  const [key, want] = filter.split(":");
  const state = uploadOf(clip, key).state;
  return want === "done" ? state === "done" : state !== "done";          // "not uploaded" includes scheduled: it is not up yet
}

if (typeof module !== "undefined" && module.exports) Object.assign(module.exports, { UPLOAD_PLATFORMS, UPLOAD_STATE_TEXT, uploadOf, platformStatus, uploadWhen, UPLOAD_FILTERS, matchesUploadFilter });
