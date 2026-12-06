"""B127 check of klipian/pack_check.py: isoOrder refuses boxes that share volume, and only the iso videos made before B127 may switch that off."""
import json
import tempfile
import unittest
from pathlib import Path
from klipian import pack_check as pc

INDEX = "const Ordered = ({ things }) => <>{isoOrder(things, { allowOverlap: true }).map((x) => x.node)}</>;\n"


def lines(name: str, index: str) -> list[str]:
    d = Path(tempfile.mkdtemp()) / name
    d.mkdir()
    (d / "index.tsx").write_text(index, encoding="utf-8")
    (d / "story.json").write_text(json.dumps({"look": "iso", "beats": []}), encoding="utf-8")
    (d / "meta.json").write_text("{}", encoding="utf-8")
    return [l for l in pc.check(d) if "B127" in l]


class B127(unittest.TestCase):
    def test_new_video_may_not_allow_overlap(self):
        self.assertEqual(len(lines("new-iso-video", INDEX)), 1)
        self.assertEqual(lines("new-iso-video", INDEX.replace(", { allowOverlap: true }", "")), [])

    def test_old_videos_keep_it(self):
        for name in pc.ISO_OVERLAP_V1:
            self.assertEqual(lines(name, INDEX), [])


if __name__ == "__main__":
    unittest.main()
