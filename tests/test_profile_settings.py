"""Hidden thumbnail fields still participate in browser validation on Save."""
import unittest
from decimal import Decimal
from html.parser import HTMLParser
from pathlib import Path

from klipian.thumbnail import PLAIN, STICKER


class ThumbnailInputs(HTMLParser):
    def __init__(self):
        super().__init__()
        self.fields = {}

    def handle_starttag(self, tag, attrs):
        field = dict(attrs)
        name = field.get("name", "")
        if tag == "input" and field.get("type") == "number" and name.startswith("th_"):
            self.fields[name[3:]] = field


class ProfileSettings(unittest.TestCase):
    def test_thumbnail_defaults_pass_form_validation(self):
        source = Path(__file__).resolve().parents[1] / "ui/js/shared/profile-ui.js"
        parser = ThumbnailInputs()
        parser.feed(source.read_text(encoding="utf-8"))
        self.assertTrue({"gradient", "lineHeight"} <= parser.fields.keys())
        for style in (PLAIN, STICKER):
            for key, field in parser.fields.items():
                value = Decimal(str(style[key]))
                with self.subTest(field=key, value=value):
                    start = Decimal(field["min"])
                    self.assertTrue(start <= value <= Decimal(field["max"]))
                    if field.get("step") != "any":
                        self.assertEqual((value - start) % Decimal(field.get("step", "1")), 0)
