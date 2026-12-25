/* klipian — is the server older than the page? (shared by the editor and /workspace)
   ==========================================================================
   The pages are read from disk on every request, so they are always the newest; the
   server's Python is what it loaded when it started. After an update the page can call
   an endpoint the running server does not have ("unknown endpoint"). This puts a banner
   at the top that cannot be missed:
     - /api/version says the code on disk is not what the server runs (checked at load,
       when the tab is shown again, and every minute), or
     - the server does not have /api/version at all (it is older than this check), or
     - any API reply is "unknown endpoint".
   "Restart now" asks the server to restart itself (POST /api/restart: refused while work
   is running, or when it was not started by start.cmd), then reloads the page.
   ========================================================================== */

const STALE_MESSAGE = "Klipian was updated. Restart the server to use it.";
const nativeFetch = window.fetch.bind(window);

function showStaleBanner() {
  if (document.getElementById("staleBanner")) return;
  const bar = document.createElement("div");
  bar.id = "staleBanner";
  bar.className = "stale-banner";
  bar.setAttribute("role", "alert");
  const text = document.createElement("span"), button = document.createElement("button");
  text.textContent = STALE_MESSAGE + " ";
  button.type = "button";
  button.textContent = "Restart now";
  button.onclick = async () => {
    button.disabled = true;
    text.textContent = "Restarting… ";
    try { await restartServer(); }
    catch (e) { text.textContent = e.message + " "; button.disabled = false; }
    fitBanners();
  };
  bar.append(text, button);
  document.body.prepend(bar);
  fitBanners();
}

async function restartServer() {
  const manual = "Press Ctrl+C in the server's window, then run start.cmd.";
  let reply;
  try {
    reply = await nativeFetch("/api/restart", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
  } catch { throw new Error("The server does not answer. " + manual); }
  if (!reply.ok) {
    const j = await reply.json().catch(() => ({}));
    throw new Error(reply.status === 409 && j.error ? j.error : "This server is too old to restart itself. " + manual);
  }
  for (let i = 0; i < 60; i++) {
    await new Promise((r) => setTimeout(r, 1000));
    try {
      const v = await (await nativeFetch("/api/version", { cache: "no-store" })).json();
      if (!v.stale) { location.reload(); return; }
    } catch { /* not up again yet */ }
  }
  throw new Error("The server did not come back. Look at its window, then run start.cmd.");
}

/* The server has no such profile (deleted, or this tab is from before profiles). */
function showProfileBanner(text) {
  if (document.getElementById("profileBanner")) return;
  const bar = document.createElement("div");
  bar.id = "profileBanner";
  bar.className = "stale-banner";
  bar.setAttribute("role", "alert");
  bar.textContent = text || "Choose a profile: reload the page.";
  document.body.prepend(bar);
  fitBanners();
}

/* A banner sits above the page and takes room from it: the editor's .app is
   100vh tall, so without this its bottom (the last panel, the Save button)
   was pushed below the window where nothing could scroll to it. app.css
   subtracts --banner-h from that height. */
function fitBanners() {
  const h = [...document.querySelectorAll(".stale-banner")].reduce((n, b) => n + b.offsetHeight, 0);
  document.documentElement.style.setProperty("--banner-h", `${h}px`);
}
window.addEventListener("resize", () => { if (document.querySelector(".stale-banner")) fitBanners(); });

/* "unknown endpoint" as the person should read it. */
function apiErrorText(message) {
  return /unknown endpoint/i.test(String(message || "")) ? STALE_MESSAGE : String(message || "");
}

(function watchServerVersion() {
  window.fetch = async (...args) => {
    const reply = await nativeFetch(...args);
    if (reply.status === 404 || reply.status === 400) {
      reply.clone().json().then((j) => {
        if (/unknown endpoint/i.test(j?.error || "")) showStaleBanner();
        else if (j?.needProfile) showProfileBanner(j.error);
      }).catch(() => {});
    }
    return reply;
  };
  async function check() {
    try {
      const reply = await nativeFetch("/api/version", { cache: "no-store" });
      if (reply.status === 404) { showStaleBanner(); return; }       // a server from before this check
      const v = await reply.json();
      if (v.stale) showStaleBanner();
      else if (document.getElementById("staleBanner")) { document.getElementById("staleBanner").remove(); fitBanners(); }   // restarted from another tab
    } catch { /* no server to ask: the pages say so elsewhere */ }
  }
  check();
  document.addEventListener("visibilitychange", () => { if (!document.hidden) check(); });
  setInterval(check, 60000);
})();
