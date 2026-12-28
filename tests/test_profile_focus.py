"""The screen a profile opens on: Motion until it has an editor project."""
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from klipian import paths, profiles


class ProfileFocus(unittest.TestCase):
    def test_only_an_editor_project_makes_it_edit(self):
        with tempfile.TemporaryDirectory() as tmp, patch.object(paths, "_workspace_override", Path(tmp)):
            root = Path(tmp) / "profiles"
            for pid in ("empty", "motion-only", "clips"):
                (root / pid / "projects").mkdir(parents=True)
                (root / pid / "profile.json").write_text('{"name": "x"}', encoding="utf-8")
            (root / "motion-only" / "motion").mkdir()
            (root / "clips" / "projects" / "a.json").write_text("{}", encoding="utf-8")
            self.assertEqual({p["id"]: p["focus"] for p in profiles.list_profiles()},
                             {"empty": "motion", "motion-only": "motion", "clips": "edit"})


if __name__ == "__main__":
    unittest.main()
