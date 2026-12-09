"""tokens.css writes the light theme twice (the OS choice and the explicit "Light"): the two must stay the same (audit 004 #13)."""
import re
import unittest
from pathlib import Path

CSS = (Path(__file__).resolve().parent.parent / "ui" / "css" / "tokens.css").read_text(encoding="utf-8")


def block(after: str) -> dict:
    body = CSS[CSS.index(after) + len(after):]
    body = re.sub(r"/\*.*?\*/", "", body[:body.index("}")], flags=re.S)
    return dict(re.findall(r"(--[\w-]+)\s*:\s*([^;]+);", body))


class LightTheme(unittest.TestCase):
    def test_the_two_light_blocks_match(self):
        system = block(":root:not([data-theme]) {")
        chosen = block(':root[data-theme="light"] {')
        self.assertGreater(len(chosen), 10)
        self.assertEqual({k: " ".join(v.split()) for k, v in system.items()}, {k: " ".join(v.split()) for k, v in chosen.items()})


if __name__ == "__main__":
    unittest.main()
