---
title: "battleStruct"
description: "The battle struct."
slug: modders/scripting/reference/lua/battlestruct
titleCaseHeadings: false
---

The battle struct. Always present while a game is open: outside a battle its members read the defaults (before the first battle) or the last battle's record. `inBattle` is the running-battle test.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `attackerXCoord` | `int`<br />read/write | The tile the attacker came from, or -1. Writable on a campaign battle; the attack direction is recomputed with it. |
| `attackerYCoord` | `int`<br />read/write | The tile the attacker came from, or -1. Writable on a campaign battle; the attack direction is recomputed with it. |
| `attackingSide` | `int`<br />read/write | The attacking alliance's index, or -1 outside a campaign battle. Writable on a campaign battle. The attack direction comes from the two tiles, not from this. |
| `battleAiEnabled` | `bool`<br />read/write | Whether the battle AI updates at all. Writable. |
| `battleSpeed` | `float`<br />read/write | The time-rate multiplier. Writable; must be positive. MULTIPLAYER: this is in the battle sync checksum, so setting a different speed on two machines desynchronises the battle. |
| `battleState` | `int`<br />read/write | The battle phase: 0 none, 1 setup, 2 delay, 3-4 deployment, 5 conflict, 6 end pending, 7 end, 8 finish countdown, 9 finished. Writable FORWARDS only, and one phase at a time so every entry action runs. Backwards, and the end phases (6-9, which the battle ENDING enters), are refused. |
| `battleType` | `int`<br />read/write | The conflict type: 0 successful ambush, 1 failed ambush, 2 open, 3 siege, 4 sally, 5 naval, 6 withdrawal, 7 meet enemy. Writable: every consumer compares against it live. It does not rebuild the alliance options or objectives that were chosen from it during setup. |
| `defenderWithdrawn` | `bool`<br />read/write | Whether the defender fled the settlement before the assault. Medieval II only; reads false in Rome. Writable on Medieval II: the flag only. It does not take the defender out of the battle. |
| `defenderXCoord` | `int`<br />read/write | The tile the defender came from. Medieval II only; -1 in Rome, whose campaign setup records only the attacker's tile. Writable on Medieval II; the attack direction is recomputed with it. |
| `defenderYCoord` | `int`<br />read/write | The tile the defender came from. Medieval II only. Writable on Medieval II; the attack direction is recomputed with it. |
| `defendingSide` | `int`<br />read/write | The defending alliance's index, or -1 outside a campaign battle. Writable on a campaign battle. The attack direction comes from the two tiles, not from this. |
| `factionSide` | `int[]`<br />read-only | Which alliance each faction is on, indexed by faction id PLUS ONE, 31 entries. -1 for a faction not in this battle. Ambiguous when two armies of the same faction are on different sides. |
| `finishTimer` | `int`<br />read/write | Writable. Note it is an ABSOLUTE tick the handler compares `tickCount` against, not a remaining count. |
| `fortInfo` | `fortBattleInfo?`<br />read/write | The fort being fought over, as a read-only table with six keys, or nil when there is no fort. `fortFortificationLevel` reads 0 in Rome, which stores a capability set rather than a level. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hidingEnabledSet` | `int`<br />read/write | Non-zero while units may hide. Writable. |
| `inBattle` | `bool`<br />read/write | Whether battle setup has begun. Note this is true from setup onwards, which is before the battle handler opens. Not writable: it is the predicate `battleState > 0`, not a flag - and `battleState` cannot express it either, because the phase machine has no step out of BP_NONE. A battle reaches BP_SETUP by being set up. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAutoResolve` | `bool`<br />read/write | Whether this battle was auto-resolved. Writable: it RECORDS that the battle was auto-resolved, and does not auto-resolve it. |
| `isFortBattle` | `bool`<br />read/write | Whether a fort is present in this battle. Not writable: this reports whether a BATTLE_FORT exists, and a fort is that object plus every wall and gate building set up from it. |
| `isNightBattle` | `bool`<br />read/write | Whether this is a night battle. Writable - the engine swaps the environment and the visibility rules with it. |
| `mapHeight` | `float`<br />read/write | The playable area's height in world units. Writable during battle SETUP only, and rounded to the 32m pathfinding grid. Afterwards the AI visibility matrix has already been sized from it and is never re-sized. |
| `mapHeightDoubled` | `float`<br />read/write | The same value as `mapHeight`; see `mapWidthDoubled`. |
| `mapWidth` | `float`<br />read/write | The playable area's width in world units. Writable during battle SETUP only, and rounded to the 32m pathfinding grid. Afterwards the AI visibility matrix has already been sized from it and is never re-sized. |
| `mapWidthDoubled` | `float`<br />read/write | The same value as `mapWidth` - both names address the same member, and the "Doubled" is a leftover rather than a different number. Kept for compatibility with scripts written against older versions. |
| `paused` | `bool`<br />read/write | Whether time is paused. Writing fans the flag out to every human player's own pause level, which is what the UI reads. |
| `playerArmyNum` | `int`<br />read/write | How many human players are in this battle. Not writable: it is the length of the human-player list, and a player is an army, a pause level, a time rate and a network seat - they arrive by their army being added. |
| `residenceOwnerFacId` | `int`<br />read/write | The faction that owns the settlement or fort being fought over - the engine's home faction, which also supplies the ambient population. |
| `secondsPassed` | `float`<br />read/write | Seconds of battle time since the conflict phase began. Not writable: this is the lockstep battle clock - it feeds the multiplayer sync checksum and the replay stream, so moving it desynchronises the battle. |
| `sides` | `battleSide[]`<br />read-only | Every alliance in the battle, ONE-BASED: `sides[1]` is the first. The `getBattleArmy`-style methods are all zero-based; the split is kept for compatibility with scripts written against older versions. |
| `sidesNum` | `int`<br />read/write | How many alliances are in this battle. At most 8. Not writable: it is the length of the alliance list, and an alliance owns its battle AI, objectives, armies and statistics. |
| `terrainFeatures` | `terrainFeatures?`<br />read-only | The AI's terrain analysis: the hills and the ridge lines it plans around. Nil before the battle map has been analysed. |
| `tickCount` | `int`<br />read/write | AI ticks since the conflict phase began. Not writable: same lockstep clock, in ticks. Every elapsed-time measurement in the battle is `now - then` against it. |
| `ticksSinceBattleStart` | `int`<br />read/write | AI ticks since the battlefield was entered - i.e. since the delay phase, which is earlier than `tickCount`'s zero. Writable: this counter is NOT the lockstep clock. It is what the battle script timers and the building animation clock read, and it carries on from wherever it is put. |
| `tideOfBattle` | `int`<br />read/write | Which side is currently strongest: 0 the enemies, 1 the player. Medieval II only; -1 in Rome, which keeps no such summary. Writable on Medieval II. Recomputed every alliance-status pass, and the tide-turning reactions fire off the transition - so the write is what the next pass compares against. |
| `timeWinningAlliance` | `int`<br />read/write | Which alliance wins if the clock runs out, or -1 for none. |
| `unitSize` | `int`<br />read/write | The unit-size preset: 0 small, 1 normal, 2 large, 3 huge. The engine stores a continuous multiplier and allows sizes between the presets, so this is the NEAREST preset. Not writable: unit size is read when a unit is CONSTRUCTED, and every unit in the battle already exists at the old size. |
| `unitSizeMultiplier` | `float`<br />read-only | The unit-size multiplier the engine actually stores - a continuous number, so a custom size between the presets is exact here where `unitSize` has to round to the nearest. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `int`<br />read/write | The strategy-map tile the battle is being fought on. |
| `yCoord` | `int`<br />read/write | The strategy-map tile the battle is being fought on. |

## Methods

### getBattlefieldEngines

```
battleStruct:getBattlefieldEngines() -> battlefieldEngines?
```

The battlefield's siege-engine list. Dot call. Outside a battle it is the empty list (engineNum 0) - the game clears it when a battle closes.

**Returns** `battlefieldEngines?` — nil only while no game is open.

### getBattleMapHeight

```
battleStruct:getBattleMapHeight(xCoord: float, yCoord: float) -> float?
```

The interpolated ground height at a battlefield position. Dot call.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |

**Returns** `float?` — nil when the position is off the grid.

### getBattleResidence

```
battleStruct:getBattleResidence() -> battleResidence?
```

The settlement, fort or camp the battle is being fought over. Called with a DOT, not a colon - it takes no self.

**Returns** `battleResidence?` — nil when there is none.

### getBattleTile

```
battleStruct:getBattleTile(xCoord: float, yCoord: float) -> battleTile?
```

The battlefield tile at a position. Dot call. Tiles are 2 metres square over world coordinates -1000 .. +1000.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |

**Returns** `battleTile?` — nil when the position is off the grid.

### getGroupByLabel

```
battleStruct:getGroupByLabel(label: string) -> unitGroup?
```

A unit group by its `define_unit_group` label. Dot call.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `unitGroup?` — nil when no group carries that label.

### getPlayerArmy

```
battleStruct:getPlayerArmy(index: int) -> armyStruct?
```

A human player's army by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. playerArmyNum-1. |

**Returns** `armyStruct?` — nil when the index is out of range.

### getPosPerimeter

```
battleStruct:getPosPerimeter(xCoord: float, yCoord: float) -> int?
```

Which settlement wall ring a position is inside, or -1 for outside the settlement. Dot call. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |

**Returns** `int?` — nil in Rome.

### getUnitByLabel

```
battleStruct:getUnitByLabel(label: string) -> unit?
```

A unit by the script label a battle script gave it with `label_unit`. Dot call.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `unit?` — nil when no unit carries that label.

### getZoneID

```
battleStruct:getZoneID(xCoord: float, yCoord: float) -> int?
```

The pathfinding zone id at a position. Dot call. Medieval II only - Rome has no zone system and reads nil.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `float` |  |
| `yCoord` | `float` |  |

**Returns** `int?`

### isRiverBattle

```
battleStruct:isRiverBattle() -> bool
```

Whether this is a two-sided battle across a river.

**Returns** `bool`

### isZoneValid

```
battleStruct:isZoneValid(zoneID: int) -> bool
```

Whether a pathfinding zone id names a real zone. Dot call. Medieval II only; false in Rome.

| Parameter | Type | Description |
| --- | --- | --- |
| `zoneID` | `int` |  |

**Returns** `bool`
