"""Per-profile social credentials, OAuth and provider API calls. No provider bodies in logs."""
import hashlib
import http.client
import json
import os
import re
import secrets
import tempfile
import threading
import time
from urllib.parse import parse_qs, urlencode, urlsplit

from . import paths

GRAPH = "https://graph.facebook.com/v23.0/"
TT = "https://open.tiktokapis.com/v2/"
PLATFORMS = ("facebook", "instagram", "tiktok")
LOCK = threading.RLock()
_pending = {}


class Problem(Exception):
    """Safe to show in the UI."""
    http = 0                # the provider's HTTP status, when it answered with an error


class Interrupted(Problem):
    """No answer came back: only a request that is safe to repeat may be sent again."""


def read(name):
    file = paths.profile_dir() / "secrets" / (name + ".json")
    return json.loads(file.read_text(encoding="utf-8")) if file.exists() else {}


def save(name, data):
    folder = paths.profile_dir() / "secrets"
    folder.mkdir(exist_ok=True, mode=0o700)
    with tempfile.NamedTemporaryFile(mode="w", dir=folder, delete=False, encoding="utf-8") as tmp:
        json.dump(data, tmp)
    try:
        os.replace(tmp.name, folder / (name + ".json"))
    finally:
        if os.path.exists(tmp.name):
            os.unlink(tmp.name)


def reason(data, hide=()):
    """The provider's own words for a failure (" ..." or ""), with our credentials taken out."""
    try:
        obj = json.loads(data)
    except ValueError:
        return ""
    if not isinstance(obj, dict):
        return ""
    err = obj.get("error") or obj.get("debug_info")
    if isinstance(err, dict):
        parts = [err.get("error_user_msg") or err.get("message"), err.get("code")]
    else:
        parts = [err, obj.get("error_description")]
    text = " · ".join(str(p) for p in parts if p)
    for value in hide:
        if value:
            text = text.replace(value, "[hidden]")
    return (" " + re.sub(r"EAA\w{10,}", "[hidden]", text)[:300]) if text else ""


def call(url, *, method="POST", token="", form=None, body=None, headers=None, raw=None):
    target = urlsplit(url)
    if target.scheme != "https" or not target.hostname or target.username or target.port not in (None, 443):
        raise Problem("Invalid upload destination.")
    headers = dict(headers or {})
    hide = [token, headers.get("Authorization", "").removeprefix("OAuth "),
            *((form or {}).get(k) for k in ("client_secret", "code", "code_verifier", "fb_exchange_token", "refresh_token"))]
    if token:
        headers["Authorization"] = "Bearer " + token
    if form is not None:
        raw = urlencode(form).encode()
        headers["Content-Type"] = "application/x-www-form-urlencoded"
    elif body is not None:
        raw = json.dumps(body).encode()
        headers["Content-Type"] = "application/json"
    conn = http.client.HTTPSConnection(target.hostname, timeout=120)
    try:
        conn.request(method, target.path + ("?" + target.query if target.query else ""), raw, headers)
        response = conn.getresponse()
        data = response.read()
        if response.status not in (200, 201, 202, 206):
            problem = Problem(f"Provider HTTP {response.status}. Check permissions, account and video format." + reason(data, hide))
            problem.http = response.status
            raise problem
        obj = json.loads(data) if data.strip().startswith(b"{") else {}
        err = obj.get("error")
        if err and (not isinstance(err, dict) or err.get("code") != "ok"):
            raise Problem("Provider declined the request. Check permissions and account limits." + reason(data, hide))
        return obj
    except (OSError, http.client.HTTPException, ValueError) as exc:
        raise Interrupted(f"Provider connection interrupted ({type(exc).__name__}). Check the platform before retrying.") from None
    finally:
        conn.close()


def provider(platform):
    if platform not in PLATFORMS:
        raise Problem("Unknown platform.")
    return "tiktok" if platform == "tiktok" else "meta"


def status():
    with LOCK:
        result = {}
        for name in ("meta", "tiktok"):
            cfg = read("social-" + name)
            account = cfg.get("account", {})
            result[name] = {"configured": bool(cfg), "redirect": cfg.get("redirect", ""),
                            "direct": cfg.get("direct", False), "name": account.get("name", ""),
                            "ig": account.get("ig_name", ""), "id": account.get("id", ""),
                            "ig_id": account.get("ig_id", ""), "expires": account.get("expires", 0)}
        return result


def begin(name, req):
    if name not in ("meta", "tiktok"):
        raise Problem("Unknown provider.")
    key = (paths.profile_dir(), name)
    with LOCK:
        cfg = read("social-" + name)
        if req.get("client") or req.get("secret"):
            redirect = req["redirect"].strip()
            u = urlsplit(redirect)
            if not (req.get("client", "").strip() and req.get("secret", "").strip() and u.hostname
                    and not (u.username or u.query or u.fragment)
                    and (u.scheme == "https" or (u.scheme == "http" and u.hostname in ("localhost", "127.0.0.1")))):
                raise Problem("Enter both app credentials and a registered HTTPS or loopback redirect URL.")
            cfg = dict(client=req["client"].strip(), secret=req["secret"].strip(), redirect=redirect,
                       direct=req.get("direct") is True)
        elif cfg and name == "tiktok" and isinstance(req.get("direct"), bool):
            cfg["direct"] = req["direct"]          # the box alone can change: the saved credentials stay
        if not cfg:
            raise Problem("Enter your app credentials first.")
        for expired in [k for k, v in _pending.items() if v[0] < time.monotonic()]:
            del _pending[expired]
        state = secrets.token_urlsafe(32)
        verifier = secrets.token_hex(32)
        _pending[key] = (time.monotonic() + 600, state, cfg, verifier)
    params = dict(redirect_uri=cfg["redirect"], response_type="code", state=state)
    if name == "meta":
        base = "https://www.facebook.com/v23.0/dialog/oauth?"
        params.update(client_id=cfg["client"], scope="pages_show_list,pages_read_engagement,pages_manage_posts,business_management,instagram_basic,instagram_content_publish")
    else:
        base = "https://www.tiktok.com/v2/auth/authorize/?"
        params.update(client_key=cfg["client"], scope="user.info.basic,video.upload" + (",video.publish" if cfg["direct"] else ""),
                      code_challenge=hashlib.sha256(verifier.encode()).hexdigest(), code_challenge_method="S256")
    return {"url": base + urlencode(params), "state": state}


def _same_page(url):
    # The return page hands a localhost login over to 127.0.0.1, where Klipian is usually open.
    return url.split("?")[0].replace("http://localhost:", "http://127.0.0.1:", 1)


def finish(name, redirect):
    key = (paths.profile_dir(), name)
    args = parse_qs(urlsplit(redirect).query)
    with LOCK:
        entry = _pending.get(key)
        if not entry or not isinstance(entry[3], str) or entry[0] < time.monotonic() or not secrets.compare_digest(entry[1], args.get("state", [""])[0]):
            raise Problem("Login expired or wrong profile. Start Connect again.")
        _, state, cfg, verifier = entry
        if args.get("error"):
            raise Problem("The login was refused: " + re.sub(r"[^\w .,-]", "", args["error"][0])[:80] + ". Start Connect again.")
        if _same_page(redirect) != _same_page(cfg["redirect"]) or not args.get("code"):
            raise Problem("Login cancelled or callback URL does not match.")
        del _pending[key]
    code = args["code"][0]
    form = dict(code=code, redirect_uri=cfg["redirect"], client_secret=cfg["secret"])
    if name == "meta":
        result = call(GRAPH + "oauth/access_token", form={**form, "client_id": cfg["client"]})
        # Exchange the short login token before requesting Page tokens for scheduled posts.
        token = call(GRAPH + "oauth/access_token", form=dict(grant_type="fb_exchange_token",
                     client_id=cfg["client"], client_secret=cfg["secret"],
                     fb_exchange_token=result["access_token"]))["access_token"]
        pages = {}
        query = {"fields": "id,name,access_token,instagram_business_account{id,username}", "limit": 100}
        while True:
            response = call(GRAPH + "me/accounts?" + urlencode(query), token=token, method="GET")
            for page in response["data"]:
                ig = page.get("instagram_business_account") or {}
                if page.get("access_token"):
                    pages[page["id"]] = dict(id=page["id"], name=page["name"], token=page["access_token"],
                                             ig_id=ig.get("id", ""), ig_name=ig.get("username", ""))
            paging = response.get("paging", {})
            if not paging.get("next") or not paging.get("cursors", {}).get("after") or paging["cursors"]["after"] == query.get("after"):
                break
            query["after"] = paging["cursors"]["after"]
        if not pages:
            raise Problem("No accessible Pages. Check Page permissions in Facebook Login.")
        with LOCK:
            _pending[key] = (time.monotonic() + 600, state, cfg, pages)
        return {"pages": [{k: p[k] for k in ("name", "id", "ig_name")} for p in pages.values()]}
    result = call(TT + "oauth/token/", form={**form, "client_key": cfg["client"], "grant_type": "authorization_code",
                                            "code_verifier": verifier})
    user = call(TT + "user/info/?fields=open_id,display_name", token=result["access_token"], method="GET")["data"]["user"]
    cfg["account"] = dict(id=user["open_id"], name=user["display_name"], token=result["access_token"],
                          refresh=result["refresh_token"], expires=time.time() + result["expires_in"])
    if "scope" in result:                          # a person can untick a permission on TikTok's page
        cfg["direct"] = cfg["direct"] and "video.publish" in result["scope"].split(",")
    with LOCK:
        save("social-tiktok", cfg)
    return status()


def select_page(req):
    with LOCK:
        key = (paths.profile_dir(), "meta")
        entry = _pending.get(key)
        if not entry or entry[0] < time.monotonic() or entry[1] != req["state"] or not isinstance(entry[3], dict):
            raise Problem("Start Connect again.")
        account = entry[3].get(req["page"])
        if not account:
            raise Problem("Choose an available Page.")
        save("social-meta", {**entry[2], "account": account})
        del _pending[key]
    return status()


def account(platform, expected):
    name = provider(platform)
    with LOCK:
        cfg = read("social-" + name)
        a = cfg.get("account", {})
        if not expected or a.get("ig_id" if platform == "instagram" else "id") != expected:
            raise Problem("Connect the selected account again in Profile settings.")
        if name == "tiktok" and a["expires"] < time.time() + 120:
            refreshed = call(TT + "oauth/token/", form=dict(client_key=cfg["client"], client_secret=cfg["secret"],
                             grant_type="refresh_token", refresh_token=a["refresh"]))
            if refreshed.get("open_id", a["id"]) != a["id"]:
                raise Problem("Account mismatch. Reconnect TikTok.")
            a.update(token=refreshed["access_token"], refresh=refreshed["refresh_token"],
                     expires=time.time() + refreshed["expires_in"])
            save("social-tiktok", cfg)
        return a


def check_connection(name):
    if name not in ("meta", "tiktok"):
        raise Problem("Unknown provider.")
    saved = status()[name]
    tt = name == "tiktok"
    a = account("tiktok" if tt else "facebook", saved["id"])
    if tt:
        user = call(TT + "user/info/?fields=open_id,display_name", token=a["token"], method="GET")["data"]["user"]
        if user["open_id"] != saved["id"]:
            raise Problem("TikTok account changed. Reconnect.")
    else:
        page = call(GRAPH + "me?fields=id,instagram_business_account", token=a["token"], method="GET")
        linked = (page.get("instagram_business_account") or {}).get("id", "")
        if page["id"] != saved["id"] or linked != saved["ig_id"]:
            raise Problem("Page or linked Instagram account changed. Reconnect.")
    return {"message": "Account verified. Publishing still requires provider permissions."}


def creator(a):
    c = call(TT + "post/publish/creator_info/query/", token=a["token"], body={})["data"]
    info = {k: c[k] for k in ("creator_username", "privacy_level_options", "max_video_post_duration_sec")}
    info["allowed"] = [k for k in ("comment", "duet", "stitch") if c.get(k + "_disabled") is False]
    return info


def poll(url, **request):
    """One status question; {} when the connection dropped or the provider had a hiccup: ask again later."""
    try:
        return call(url, **request)
    except Problem as exc:
        if isinstance(exc, Interrupted) or exc.http >= 500:
            return {}
        raise


def put_chunk(url, data, headers, last):
    """Send one chunk; TikTok asks to resend it after a dropped connection or a 5xx."""
    dropped = False
    for wait in (3, 10, 30, 0):
        try:
            return call(url, method="PUT", raw=data, headers=headers)
        except Problem as exc:
            if exc.http == 416 and dropped:
                return None                        # it had arrived, only the answer was lost
            if not isinstance(exc, Interrupted) and exc.http < 500:
                raise
            dropped = True
            if not wait:
                if last:
                    raise
                raise Problem("The connection to TikTok kept dropping, so the video was not sent. "
                              "Check your internet, clear this record and send again.") from None
        time.sleep(wait)


def upload_meta(job, file, a, progress):
    fb = job["platform"] == "facebook"
    token = a["token"]
    if fb:
        endpoint = GRAPH + a["id"] + "/video_reels"
        start = call(endpoint, token=token, form={"upload_phase": "start"})
        media = str(start["video_id"])
        url = start["upload_url"]
    else:
        endpoint = GRAPH + a["ig_id"]
        media = call(endpoint + "/media", token=token, form=dict(media_type="REELS", upload_type="resumable",
                     caption=job["caption"]))["id"]
        url = "https://rupload.facebook.com/ig-api-upload/v23.0/" + media
    if urlsplit(url).hostname != "rupload.facebook.com":
        raise Problem("Unexpected Meta upload destination.")
    progress("Uploading", media)
    size = str(os.fstat(file.fileno()).st_size)
    uploaded = call(url, raw=file, headers={"Authorization": "OAuth " + token, "offset": "0",
                                            "file_size": size, "Content-Length": size, "Content-Type": "application/octet-stream"})
    if not uploaded.get("success"):
        raise Problem("Meta did not confirm the transfer.")
    if fb:
        result = call(endpoint, token=token, form=dict(upload_phase="finish", video_id=media,
                      video_state="PUBLISHED", description=job["caption"]))
        if not result.get("success"):
            raise Problem("Facebook did not accept the Reel.")
    progress("Processing", media)
    detail = ""
    for _ in range(90):
        time.sleep(5)
        data = poll(GRAPH + media + "?fields=" + ("status" if fb else "status_code,status"), method="GET", token=token)
        if not data:
            continue
        if fb:
            info = data["status"]
            phases = [p for p in info.values() if isinstance(p, dict)]
            publishing = info.get("publishing_phase", {})
            # Meta documents "completed", but its own examples say "complete".
            if publishing.get("status") in ("complete", "completed") or publishing.get("publish_status") == "published":
                return media
            if info.get("video_status") in ("error", "expired", "upload_failed") or any(p.get("status") == "error" for p in phases):
                errors = [e for p in phases for e in [p.get("error"), *(p.get("errors") or [])] if isinstance(e, dict)]
                detail = " ".join(str(e["message"]) for e in errors if e.get("message"))
                break
        else:
            if data["status_code"] == "FINISHED":
                return call(endpoint + "/media_publish", token=token, form={"creation_id": media})["id"]
            if data["status_code"] in ("ERROR", "EXPIRED"):
                detail = str(data.get("status") or "")
                break
    raise Problem(("Meta publication unconfirmed. Check Business Suite before retrying. " + detail[:300]).strip())


def upload_tiktok(job, file, a, progress):
    token = a["token"]
    size = os.fstat(file.fileno()).st_size
    chunk = min(size, 5 * 1024 * 1024)       # TikTok's minimum: a slow or dropped connection loses the least
    count = size // chunk
    payload = {"source_info": dict(source="FILE_UPLOAD", video_size=size, chunk_size=chunk, total_chunk_count=count)}
    endpoint = "inbox/video/init/"
    if job["direct"]:
        info = creator(a)
        if job["privacy"] not in info["privacy_level_options"] or job["duration"] > info["max_video_post_duration_sec"]:
            raise Problem("Check TikTok privacy options and video duration.")
        interactions = job.get("interactions", [])
        if any(k not in info["allowed"] for k in interactions):
            raise Problem("TikTok interaction settings changed. Review the post again.")
        payload["post_info"] = dict(title=job["caption"], privacy_level=job["privacy"],
                                    disable_comment="comment" not in interactions,
                                    disable_duet="duet" not in interactions, disable_stitch="stitch" not in interactions)
        endpoint = "video/init/"
    result = call(TT + "post/publish/" + endpoint, token=token, body=payload)["data"]
    remote = result["publish_id"]
    url = result["upload_url"]
    if not (urlsplit(url).hostname or "").endswith((".tiktokapis.com", ".tiktok.com")):
        raise Problem("Unexpected TikTok upload destination.")
    for index in range(count):
        start = index * chunk
        length = chunk if index < count - 1 else size - start
        progress(f"Uploading {index * 100 // count}%", remote)
        put_chunk(url, file.read(length), {"Content-Type": "video/mp4",
                  "Content-Range": f"bytes {start}-{start + length - 1}/{size}"}, index == count - 1)
    progress("Processing", remote)
    detail = ""
    for _ in range(90):
        time.sleep(5)
        data = poll(TT + "post/publish/status/fetch/", token=token, body={"publish_id": remote}).get("data")
        if not data:
            continue
        state = data["status"]
        if state == "PUBLISH_COMPLETE" or (not job["direct"] and state == "SEND_TO_USER_INBOX"):
            return remote
        if state == "FAILED":
            detail = str(data.get("fail_reason") or "")
            break
    raise Problem(("Check TikTok for the upload result before retrying. " + detail).strip())
