---
title: "battle"
description: "The battle."
slug: modders/scripting/reference/squirrel/battle-namespace
titleCaseHeadings: false
---

The battle. One row hands out the running battle; everything else about it hangs off the reference that comes back.

## Functions

### claimUnitCards

```
battle.claimUnitCards() -> bool
```

Stand the native floating unit cards down while a script draws its own. The claim lasts about a quarter of a second, so call it every frame; when the script stops, the native cards come back by themselves. The player's preferences are untouched.

**Returns** `bool` — False outside a battle.

### current

```
battle.current() -> Battle?
```

The running battle, or null when there is none - which is the first thing any battle script has to check. Reads null on the campaign map, between battles, and in the front end.

**Returns** `Battle?`

### cursorTarget

```
battle.cursorTarget() -> table
```

What the battle cursor is over right now: { unit, building, siegeEngine, onMap, supportArmy, x, y, z, platform, hint }. The refs read null when there is nothing of that kind under it, the ground point is meaningless unless onMap, and `hint` is the game's own cursor line - why an order would be refused - empty when it has nothing to say. Fed by the battle menu's own per-frame pick, so it is the answer the native cursor and tooltips use.

**Returns** `table` — { unit, building, supportArmy, siegeEngine, onMap, x, y, z, platform, hint }.

### groupFormationCount

```
battle.groupFormationCount() -> int
```

How many group-formation templates the data files declare. The formation buttons are drawn against this, not a fixed eight - a mod shipping five has five buttons.

**Returns** `int` — Template count.

### groupFormationName

```
battle.groupFormationName(index: int) -> string
```

A template's internal name, by the same index selection.setGroupFormation takes.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0-based template index. |

**Returns** `string` — The name, or empty for a bad index.

### isNetworkBattle

```
battle.isNetworkBattle() -> bool
```

Whether the running battle is networked. Withdraw and AI-link are hard-disabled in multiplayer, so a hud greys them out rather than offering them. Mirrors `game.isNetworkBattle`, which a custom battle cannot reach - the `game` table is campaign-gated and a battle outside a campaign is not in a campaign phase.

**Returns** `bool` — True in a network battle.

### markerColours

```
battle.markerColours() -> table?
```

The battle radar's unit-marker colours, as the native marker reads them out of descr_ui_colour_db.txt: { us, allied, enemy, nonCombatant }, each { primary, secondary } and each of those an [r, g, b]. Primary fills the dot and secondary draws the ring a pixel wider, so vanilla is a dark core in a bright halo. Null when no colour database is loaded - Rome never loads one - or when the file is missing one of the eight marker keys; a caller that gets null keeps its own palette.

**Returns** `table?` — { us, allied, enemy, nonCombatant } or null.

### recent

```
battle.recent() -> Battle?
```

The battle whether or not one is running: the same record as `current()` while a battle is on, and still readable at either end of it - with the prebattle panel up, and once the battle has closed, which is when the campaign-side PreBattlePanelOpen and PostBattle hooks run. Null until the first battle of the session. Ask `current()` whether a battle is running; use this one to read a battle that is not.

**Returns** `Battle?`

### setHoveredUnit

```
battle.setHoveredUnit(unit: Unit|null) -> bool
```

Tell the battle which unit is under the script's own floating card, or pass null when the cursor leaves it. While claimUnitCards is fresh the game treats that unit as the one under the cursor: the hover sound, the info box, the attack cursor, left-click select and right-click orders all run as they do for the native cards. Only a unit the last unitAnchors call returned is accepted.

| Parameter | Type | Description |
| --- | --- | --- |
| `unit` | `Unit|null` | The hovered unit, or null. |

**Returns** `bool` — False outside a battle, or for a unit unitAnchors did not return (the hover is cleared).

### sideStrength

```
battle.sideStrength(index: int) -> table
```

The men a side put on the field and has left, and the same totalled over every side against it: { deployed, remaining, enemyDeployed, enemyRemaining }. This is what the native strength bar reads its two percentages from.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. sideCount-1. |

**Returns** `table` — { deployed, remaining, enemyDeployed, enemyRemaining }.

### unitAnchors

```
battle.unitAnchors(heightAbove: float) -> array
```

Where each unit's floating card would sit this frame: the native hold-SPACE overlay's own anchor point and enemy filter (no enemy during deployment, no hidden or unseen enemy), for a script that draws its own cards over the troops. The point is the unit's centre raised by heightAbove; the native card draws its own centre 40 px above it. Units behind the camera or well off screen are left out.

| Parameter | Type | Description |
| --- | --- | --- |
| `heightAbove` | `float` | World units above the unit's centre; 2.0 is the native card's. |

**Returns** `array` — [{ unit, x, y, dist, scale, side, general }] - x, y in screen pixels, dist the world distance from the camera, scale the native falloff (1 near, 0.5 far), side 0 own / 1 allied / 2 enemy.

### winConditionName

```
battle.winConditionName(condition: int) -> string
```

The name of a victory-condition code. Takes the code, not a side, so it is a row here rather than a method on BattleSide.

| Parameter | Type | Description |
| --- | --- | --- |
| `condition` | `int` | a code from `side.winCondition(i)`. |

**Returns** `string` — destroy_or_rout_enemy, balance_of_strength_percent, destroy_enemy_strength_percent, capture_location, destroy_character, capture_major_settlement, capture_army_settlement, or unknown_condition.
