"""B182 check of klipian/pack_check.py: a shot or a T anchor written with an escaped quote (the first word of a quoted line, wa("\\"Bebek")) is read,
not split at the escaped quote."""
import unittest
from klipian import pack_check as pc


class EscapedQuoteTest(unittest.TestCase):
    def test_escaped_quote_stays_in_its_string(self):
        self.assertEqual(pc._split_top('from: wa("\\"Bebek") - 0.15, target: "a, b", a: C8'), ['from: wa("\\"Bebek") - 0.15', ' target: "a, b"', ' a: C8'])

    def test_plain_split_unchanged(self):
        self.assertEqual(pc._split_top("a, (b, c), 'd, e'"), ["a", " (b, c)", " 'd, e'"])


if __name__ == "__main__":
    unittest.main()
