---
title: "unitAudio"
description: "Shared clip sets and per-unit or named-character audio assignments for campaign and battle."
slug: modders/scripting/reference/squirrel/unitaudio
titleCaseHeadings: false
---

**M2EX only.**

Shared clip sets and per-unit or named-character audio assignments for campaign and battle. Available as require("game.unitAudio"). Registrations may precede clip definitions. Custom UI voices are 2D speech; horns are positional sound effects.

## Functions

### defineSet

```
unitAudio.defineSet(name: string, clips: array) -> bool
```

Register a shared set of PCM/ADPCM WAV paths through the game VFS. Uses the same registry as campaignVoice.defineSet. Randomly chooses a clip per playback. Duplicate names retain the first set.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Shared set identifier. |
| `clips` | `array` | Nonempty array of VFS paths; loose files and packs are supported. |

**Returns** `bool` — False for empty or duplicate definitions.

### registerCharacter

```
unitAudio.registerCharacter(scriptLabel: string, events: table) -> bool
```

Merge event assignments for this target. Keys: campaignSelect, campaignMove, campaignMoveCompleted, campaignMoveRefused, battleSelect, battleMove, battleMoveFast, battleHorn. Values are set names or false for silence. Later calls replace only supplied keys. Missing or unusable sets use fallback; battleMoveFast can fall back to battleMove. Character assignments take priority over EDU assignments. Squirrel campaignSelect takes priority over unit_campaign_voicelines.txt. campaignMoveCompleted follows the engine event, which is also used when movement points are exhausted.

| Parameter | Type | Description |
| --- | --- | --- |
| `scriptLabel` | `string` | Campaign character script label, also used for that general in battle. |
| `events` | `table` | Sparse event-to-set table; false explicitly suppresses an event. |

**Returns** `bool` — True when merged; false for an empty target/table or unknown event. Invalid shapes throw.

### registerCharacterName

```
unitAudio.registerCharacterName(nameLabel: string, events: table) -> bool
```

Merge event assignments for this target. Keys: campaignSelect, campaignMove, campaignMoveCompleted, campaignMoveRefused, battleSelect, battleMove, battleMoveFast, battleHorn. Values are set names or false for silence. Later calls replace only supplied keys. Missing or unusable sets use fallback; battleMoveFast can fall back to battleMove. Character assignments take priority over EDU assignments. Squirrel campaignSelect takes priority over unit_campaign_voicelines.txt. campaignMoveCompleted follows the engine event, which is also used when movement points are exhausted.

| Parameter | Type | Description |
| --- | --- | --- |
| `nameLabel` | `string` | Exact internal character name from descr_strat (for example Dain), including saved games with generated script labels. Script label assignments take priority. |
| `events` | `table` | Sparse event-to-set table; false explicitly suppresses an event. |

**Returns** `bool` — True when merged; false for an empty target/table or unknown event. Invalid shapes throw.

### registerUnit

```
unitAudio.registerUnit(eduType: string, events: table) -> bool
```

Merge event assignments for this target. Keys: campaignSelect, campaignMove, campaignMoveCompleted, campaignMoveRefused, battleSelect, battleMove, battleMoveFast, battleHorn. Values are set names or false for silence. Later calls replace only supplied keys. Missing or unusable sets use fallback; battleMoveFast can fall back to battleMove. Character assignments take priority over EDU assignments. Squirrel campaignSelect takes priority over unit_campaign_voicelines.txt. campaignMoveCompleted follows the engine event, which is also used when movement points are exhausted.

| Parameter | Type | Description |
| --- | --- | --- |
| `eduType` | `string` | Exact EDU type shared by instances of that unit. |
| `events` | `table` | Sparse event-to-set table; false explicitly suppresses an event. |

**Returns** `bool` — True when merged; false for an empty target/table or unknown event. Invalid shapes throw.
