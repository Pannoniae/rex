---
title: "game.options"
description: "The preferences a script has any business touching."
slug: modders/scripting/reference/squirrel/game-options
titleCaseHeadings: false
---

The preferences a script has any business touching. Deliberately short - the graphics and hotseat settings no campaign script has a reason to write are not here.

## Functions

### advancedStatsAlways

```
game.options.advancedStatsAlways() -> bool
```

Does the advanced settlement stats scroll open with every settlement scroll - its 'always show' tickbox.

**Returns** `bool` — True when on.

### autosave

```
game.options.autosave() -> bool
```

Is end-of-turn autosave on.

**Returns** `bool` — True when on.

### battleDifficulty

```
game.options.battleDifficulty() -> int
```

Battle difficulty level.

**Returns** `int` — The level.

### campaignDifficulty

```
game.options.campaignDifficulty() -> int
```

Campaign difficulty level.

**Returns** `int` — The level.

### campaignSpeed

```
game.options.campaignSpeed() -> int
```

Campaign-map game speed multiplier.

**Returns** `int` — The multiplier.

### classicControls

```
game.options.classicControls() -> bool
```

Is the classic mouse and cursor-action scheme selected rather than the modern one.

**Returns** `bool` — True for classic.

### disableEvents

```
game.options.disableEvents() -> bool
```

Are historic events suppressed.

**Returns** `bool` — True when suppressed.

### displayEnemyStats

```
game.options.displayEnemyStats() -> bool
```

Does another faction's unit show its full stats without a spy. Medieval only; Rome reads false.

**Returns** `bool` — True when on.

### fogOfWar

```
game.options.fogOfWar() -> bool
```

Is fog of war on.

**Returns** `bool` — True when on.

### hotseatMode

```
game.options.hotseatMode() -> int
```

The hotseat player mode: 0 off, and the playable-factions mode is what turns the (Human) / (Computer) marker on in the strat tooltips.

**Returns** `int` — The mode ordinal.

### keyset

```
game.options.keyset() -> int
```

Index of the active keyset in descr_shortcuts.txt's list. Reads -1 until the shortcuts file has been read and the saved choice resolved.

**Returns** `int` — The index, or -1 before the keysets are loaded.

### keysetCount

```
game.options.keysetCount() -> int
```

How many keysets descr_shortcuts.txt defined.

**Returns** `int` — The count, 0 before they are loaded.

### labelSettlements

```
game.options.labelSettlements() -> bool
```

Is the 'label all settlements' map preference on.

**Returns** `bool` — True when on.

### maxSoldiersOnBattlefield

```
game.options.maxSoldiersOnBattlefield() -> int
```

Soldier cap for a battle.

**Returns** `int` — The cap.

### setAdvancedStatsAlways

```
game.options.setAdvancedStatsAlways(enabled: bool) -> bool
```

Tick or untick the advanced settlement stats scroll's 'always show' box; it saves, as the tickbox does.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setAutosave

```
game.options.setAutosave(enabled: bool) -> bool
```

Turn end-of-turn autosave on or off.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setBattleDifficulty

```
game.options.setBattleDifficulty(level: int) -> bool
```

Set the battle difficulty level.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `int` | The level. |

**Returns** `bool` — True when the write happened.

### setCampaignDifficulty

```
game.options.setCampaignDifficulty(level: int) -> bool
```

Set the campaign difficulty level.

| Parameter | Type | Description |
| --- | --- | --- |
| `level` | `int` | The level. |

**Returns** `bool` — True when the write happened.

### setCampaignSpeed

```
game.options.setCampaignSpeed(speed: int) -> bool
```

Set the campaign-map game speed multiplier. 0 or less is refused: it hangs the campaign map, and the engine's next preference pass would rewrite it anyway.

| Parameter | Type | Description |
| --- | --- | --- |
| `speed` | `int` | Multiplier, greater than 0. |

**Returns** `bool` — True when the write happened.

### setClassicControls

```
game.options.setClassicControls(classic: bool) -> bool
```

Choose the classic or the modern mouse and cursor-action scheme.

The cursor-action database is loaded once at startup, so a write here does not reload it; what it does move is the mouse-control scheme, rebuilt whenever the battle or campaign interface is constructed. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `classic` | `bool` | True for the classic scheme. |

**Returns** `bool` — True when the write happened.

### setDisableEvents

```
game.options.setDisableEvents(disabled: bool) -> bool
```

Suppress or allow historic events.

| Parameter | Type | Description |
| --- | --- | --- |
| `disabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setDisplayEnemyStats

```
game.options.setDisplayEnemyStats(enabled: bool) -> bool
```

Show another faction's unit stats without a spy, or not. Not saved. Refused in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setFogOfWar

```
game.options.setFogOfWar(enabled: bool) -> bool
```

Turn fog of war on or off.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setKeyset

```
game.options.setKeyset(index: int) -> bool
```

Select a keyset by index. An index outside the loaded list is refused rather than clamped. The game persists the choice itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 to keysetCount() - 1. |

**Returns** `bool` — True when the write happened.

### setLabelSettlements

```
game.options.setLabelSettlements(enabled: bool) -> bool
```

Turn the 'label all settlements' preference on or off.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setMaxSoldiersOnBattlefield

```
game.options.setMaxSoldiersOnBattlefield(cap: int) -> bool
```

Set the soldier cap for a battle.

| Parameter | Type | Description |
| --- | --- | --- |
| `cap` | `int` | New cap. |

**Returns** `bool` — True when the write happened.

### setShortCampaign

```
game.options.setShortCampaign(short: bool) -> bool
```

Choose the short or the long victory condition. A FRONT-END setting: the faction takes its win condition once, at campaign start, so this affects the next campaign started and not the running one. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `short` | `bool` | True for the short condition. |

**Returns** `bool` — True when the write happened.

### setSkipAiFactions

```
game.options.setSkipAiFactions(mode: int) -> bool
```

Set whether the camera follows AI factions.

| Parameter | Type | Description |
| --- | --- | --- |
| `mode` | `int` | 0 follow, 1 skip. |

**Returns** `bool` — True when the write happened.

### setUnitSize

```
game.options.setUnitSize(bucket: int) -> bool
```

Set the unit size bucket.

| Parameter | Type | Description |
| --- | --- | --- |
| `bucket` | `int` | Bucket ordinal. |

**Returns** `bool` — True when the write happened.

### shortCampaign

```
game.options.shortCampaign() -> bool
```

Is the short victory condition selected rather than the long one.

**Returns** `bool` — True for short.

### skipAiFactions

```
game.options.skipAiFactions() -> int
```

Does the camera follow AI factions on their turn: 0 follow, 1 skip.

**Returns** `int` — The mode.

### unitSize

```
game.options.unitSize() -> int
```

Unit size bucket: small, normal, large, huge.

**Returns** `int` — The bucket ordinal.
