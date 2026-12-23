"""Render one documentation chapter at a time. Only known slugs map to files."""
import json
from html import escape

from .paths import ROOT

UI = ROOT / "ui"
# Reading order is shared by the index, sidebar and previous/next links.
CHAPTERS = {
    "profiles": ("Mulai", "Profil dan Guest"),
    "youtube": ("Platform", "YouTube"),
    "youtube-status": ("Platform", "Status dan batas YouTube"),
    "facebook": ("Platform", "Facebook Page"),
    "instagram": ("Platform", "Instagram Reels"),
    "tiktok": ("Platform", "TikTok"),
    "social": ("Publikasi", "Login dan URL pengalihan"),
    "social-publish": ("Publikasi", "Kirim dan jadwalkan"),
    "download": ("Pembuatan video", "Unduh dari YouTube"),
    "claude": ("Pembuatan video", "Claude API"),
    "motion": ("Pembuatan video", "Motion video"),
    "bulk": ("Pembuatan video", "Render sekaligus"),
    "post": ("Pembuatan video", "Teks posting"),
}


def render(slug):
    if slug and slug not in CHAPTERS:
        return None
    group, title = CHAPTERS.get(slug, ("Guide", "Dokumentasi Klipian"))
    sidebar, cards = [], []
    previous_group = None
    for number, (key, (category, label)) in enumerate(CHAPTERS.items(), 1):
        if category != previous_group:
            sidebar.append(f'<p class="guide-toc-title">{category}</p>')
            if cards:
                cards.append('</div>')
            cards.append(f'<h2>{category}</h2><div class="guide-index">')
            previous_group = category
        current = ' aria-current="page"' if slug == key else ''
        sidebar.append(f'<a href="/guide/{key}"{current}>{escape(label)}</a>')
        cards.append(f'<a href="/guide/{key}"><span>{number:02}</span>{escape(label)}</a>')
    cards.append('</div>')
    order = ["", *CHAPTERS]
    index = order.index(slug)
    if slug:
        body = (UI / "guide" / f"{slug}.html").read_text(encoding="utf-8")
        crumb = f'<a href="/guide">Guide</a> / {group} / Bab {index} dari {len(CHAPTERS)}'
    else:
        crumb = "Guide"
        body = ('<h1>Dokumentasi Klipian</h1><p class="lead">Pilih bab untuk mulai membaca.</p>'
                + ''.join(cards))
    pager = []
    for step, text in ((-1, "← Sebelumnya"), (1, "Berikutnya →")):
        if 0 <= index + step < len(order):
            target = order[index + step]
            url = "/guide/" + target if target else "/guide"
            label = CHAPTERS[target][1] if target else "Daftar isi"
            rel = "next" if step > 0 else "prev"
            pager.append(f'<a rel="{rel}" href="{url}"><span>{text}</span>{escape(label)}</a>')
    template = (UI / "guide.html").read_text(encoding="utf-8")
    return (template.replace("{{title}}", escape(title))
            .replace("{{chapters}}", json.dumps(list(CHAPTERS)))
            .replace("{{sidebar}}", "\n".join(sidebar))
            .replace("{{breadcrumb}}", crumb)
            .replace("{{pager}}", "".join(pager))
            .replace("{{article}}", body))
