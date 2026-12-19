# Choosing the design files for a Motion video

Before creating or revising a topic, script, scene or render, identify the selected profile and look separately. Read DESIGN.md for shared rules. For look `ricks`, also read DESIGN-ricks.md in full and inspect the referenced Ricks3 example before coding. For profile `sebatang-cerita`, also read profiles/sebatang-cerita.md in full, including during visual revisions. With both selected, apply both documents. Never infer the channel from a look or use a channel as a substitute for a look.

For each requested revision, add or edit the corresponding design rule in the same change. Visual implementation and validation belong to the look file. Editorial decisions and viewer goals belong to the profile file. If both apply, split the guidance by responsibility. Update an existing rule when possible. Keep one-off details scoped to the episode, and do not promote them to requirements for unrelated videos. Include new rendered samples of affected shots for review after each visual revision.

# Cloud Motion topics

For a cloud `-create` session, even when the cloud has a temporary workspace, publish the topic with its channel at both the story and video stages. From the repository root run `python -m klipian.motion_cloud <slug> --profile <profile-id>` after validation and include `remotion/cloud-topics/<slug>.json` in the same commit. Use the profile selected in the conversation (for example, Blok Town uses `blok-town`). If unspecified, omit the profile flag to keep an earlier destination or use the receiving PC's Motion home. Never guess from the visual style. Keep WAVs and workspace files local.
