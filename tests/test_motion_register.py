"""python -m unittest tests.test_motion_register : a -create run finds the project ian made for the topic by the slug, even when the story renamed it."""
import unittest

from klipian.motion_register import slug_of_topic

TOPIC = "Ibu Kos yang Selalu Memasukkan Sendok Logam ke Panci Sup yang Keasinan"


class SlugOfTopic(unittest.TestCase):
    def test_brief_slug_and_numbered_slug_match(self):
        self.assertTrue(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukkan"))
        self.assertTrue(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukk-2"))

    def test_other_topic_does_not_match(self):
        self.assertFalse(slug_of_topic(TOPIC, "ibu-kos-yang-selalu-memasukkan-2"))
        self.assertFalse(slug_of_topic("Kenapa bau tanah setelah hujan", "ibu-kos-yang-selalu-memasukkan"))


if __name__ == "__main__":
    unittest.main()
