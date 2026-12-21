"""What leaves klipian for another AI (a brief, a pack, a skill zip) removes provenance and keeps editorial profile IDs intact (audit-005 #14, #19): the rule books in
the repo keep who decided what and when ("ian, 2026-11-29"), and that provenance stays there and in RULE-LOG.md; the copy that goes out
drops it. `clean` does it to a text, `Zip` to every text file written into a zip."""
from __future__ import annotations

import re
import zipfile
from pathlib import Path

_DATE = r"\d{4}-\d{2}-\d{2}"
_WHO = rf"\bian,? (?:on )?{_DATE}(?:(?:,| and) {_DATE})*"
_SUBS = [                                                   # only text around the name changes: code (an empty "()" in a .py) is never touched
    (re.compile(rf" ?\({_WHO}\)"), ""),                    # " (ian 2026-11-29)" -> ""
    (re.compile(rf"[,;] {_WHO}(?=\))"), ""),                 # "(B43, ian 2026-11-29)" -> "(B43)"
    (re.compile(rf"{_WHO}(?:: |; |, )"), ""),                # "(ian, 2026-11-04: the motion ...)" -> "(the motion ...)"
    (re.compile(r" ?\(ian\)"), ""),
    (re.compile(r"-ian-\d{4}-\d{2}-\d{2}-"), "-"),          # the same in a heading's anchor: "#13-...-kit-ian-2026-12-01-update" -> "...-kit-update"
    (re.compile(r"\bian's (phone|PC)\b"), r"one \1"),
    (re.compile(r"\bian's\b"), "the owner's"),
    (re.compile(r"\bhis choice\b"), "the owner's choice"),
    (re.compile(r"\bian\b"), "the owner"),
    (re.compile(r"klipian intip|klipian-intip(?!\.md\b|`|/)"), "klipian"),
]
TEXT = (".md", ".ts", ".tsx", ".mjs", ".js", ".json", ".py", ".txt")


def clean(text: str) -> str:
    for pat, new in _SUBS:
        text = pat.sub(new, text)
    return text


class Zip(zipfile.ZipFile):
    """A ZipFile whose text files go in cleaned; every other file goes in as it is."""

    def write(self, filename, arcname=None, *args, **kwargs):
        name = str(arcname or filename)
        if name.endswith(TEXT):
            return self.writestr(Path(name).as_posix() if arcname else Path(filename).name, Path(filename).read_text(encoding="utf-8"), *args, **kwargs)
        return super().write(filename, arcname, *args, **kwargs)

    def writestr(self, zinfo_or_arcname, data, *args, **kwargs):
        name = getattr(zinfo_or_arcname, "filename", zinfo_or_arcname)
        if str(name).endswith(TEXT):
            data = clean(data if isinstance(data, str) else data.decode("utf-8"))
        return super().writestr(zinfo_or_arcname, data, *args, **kwargs)


if __name__ == "__main__":                                                            # a quick self-check of the patterns
    for raw, want in (("**People (B43, ian 2026-11-29):** x", "**People (B43):** x"), ("(ian, 2026-11-04: the motion)", "(the motion)"),
                      ("calibrated on ian's phone", "calibrated on one phone"), ("# klipian intip: one", "# klipian: one"),
                      ("(ian 2026-12-01, his choice over t)", "(the owner's choice over t)"), ("median ian2 klipian's", "median ian2 klipian's"),
                      ("x = Path(f).resolve().parent  # (ian)", "x = Path(f).resolve().parent  #"), ("a decision (ian 2026-11-29).", "a decision.")):
        assert clean(raw) == want, (raw, clean(raw), want)
    print("ok")
