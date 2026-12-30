---
title: "campaignVoice"
description: "Compatibility entry point into the shared unitAudio clip registry."
slug: modders/scripting/reference/squirrel/campaignvoice
titleCaseHeadings: false
---

**M2EX only.**

Compatibility entry point into the shared unitAudio clip registry. Existing unit_campaign_voicelines.txt campaign selection mappings remain supported; use unitAudio.registerUnit/registerCharacter for event assignments.

## Functions

### defineSet

```
campaignVoice.defineSet(name: string, clips: array) -> bool
```

Register a named set of campaign-map voice clips. Paths are loaded through the active mod's VFS after the engine opens audio, so loose files and mounted packs are both supported. Use PCM or ADPCM WAV files under data/sounds. Define sets from startup modules; late registration loads clips as soon as audio is ready. Duplicate names keep the first definition.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | A unique name referenced by unit_campaign_voicelines.txt. |
| `clips` | `array` | One or more VFS audio paths. A random clip is chosen for each playback. |

**Returns** `bool` — True when the set was registered; false for an invalid or duplicate definition.
