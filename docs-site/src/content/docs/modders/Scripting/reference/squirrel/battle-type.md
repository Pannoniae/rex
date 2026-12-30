---
title: "Battle"
description: "The running battle."
slug: modders/scripting/reference/squirrel/battle-type
titleCaseHeadings: false
---

The running battle. Reads null whenever there is no battle - which is the first thing any battle script has to check. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiEnabled` | `bool`<br />read/write | Whether the battle AI updates at all. |
| `attackerX` | `int`<br />read/write | The tile the attacker came from, or -1. Writable on a campaign battle; the attack direction is recomputed with it. |
| `attackerY` | `int`<br />read/write | The tile the attacker came from, or -1. Writable on a campaign battle; the attack direction is recomputed with it. |
| `attackingSide` | `int`<br />read/write | The attacking side's index, or -1. Writable on a campaign battle. The attack direction comes from the two tiles, not from this. |
| `cameraFov` | `float`<br />read-only | The camera's horizontal field of view in radians. |
| `cameraRestrict` | `bool`<br />read/write | Whether the camera is currently leashed to your own units. This is the live flag the battle latched from the game options, not the menu preference, and it is what clamps cameraMoveTo - a radar click outside the leash lands short and only turns the camera. Writing it holds for this battle. |
| `cameraX` | `float`<br />read-only | Where the battle camera is. A radar plots cameraX and cameraZ; cameraY is height. |
| `cameraY` | `float`<br />read-only | The camera's height. |
| `cameraYaw` | `float`<br />read-only | Which way the battle camera faces, in radians, for a radar's view cone. Pair it with cameraFov for the cone's width. |
| `cameraZ` | `float`<br />read-only | The camera's world z. |
| `canSetHudSpeed` | `bool`<br />read-only | Whether the native speed buttons can request a rate in the current battle phase and UI state. |
| `canToggleHudPause` | `bool`<br />read-only | Whether the native pause button can request a local pause or resume. |
| `conflictType` | `int`<br />read/write | 0 successful ambush, 1 failed ambush, 2 open, 3 siege, 4 sally, 5 naval, 6 withdrawal, 7 meet enemy. Writable: every consumer compares against it live. It does not rebuild the alliance options or objectives that were chosen from it during setup. |
| `defenderFled` | `bool`<br />read/write | Whether the defender fled before the assault. Medieval II only. Writable on Medieval II: the flag only. It does not take the defender out of the battle. |
| `defenderX` | `int`<br />read/write | The tile the defender came from. Medieval II only; -1 in Rome. Writable on Medieval II; the attack direction is recomputed with it. |
| `defenderY` | `int`<br />read/write | The tile the defender came from. Medieval II only. Writable on Medieval II; the attack direction is recomputed with it. |
| `defendingSide` | `int`<br />read/write | The defending side's index, or -1. Writable on a campaign battle. The attack direction comes from the two tiles, not from this. |
| `finishTimer` | `int`<br />read/write | Writable. Note it is an ABSOLUTE tick the handler compares `tickCount` against, not a remaining count. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hidingEnabled` | `int`<br />read/write | Non-zero while units may hide. |
| `homeFactionId` | `int`<br />read/write | The faction that owns the settlement or fort being fought over, and supplies the ambient population. |
| `hudCrestPicture` | `string?`<br />read-only | VFS picture for the local player's battle crest, or null when no faction symbol is available. Read once when mounting the battle HUD. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isFortBattle` | `bool`<br />read-only | Whether a fort is present. Not writable: this reports whether a BATTLE_FORT exists, and a fort is that object plus every wall and gate building set up from it. |
| `isHudPaused` | `bool`<br />read-only | The pause state shown by the native battle HUD, including during replay playback. |
| `isNight` | `bool`<br />read/write | Whether this is a night battle. Writing swaps the environment and the visibility rules with it. |
| `isRiverBattle` | `bool`<br />read-only | Whether this is a two-sided river battle. |
| `isSpectating` | `bool`<br />read-only | Whether the local player is watching rather than commanding. The native hud swaps its command buttons for an army cycler. |
| `localSide` | `BattleSide?`<br />read-only | The side the local human player is on, or null when there is none - a replay, or an AI-vs-AI battle. Its relativeStrength is what the native balance-of-power bar fills to. |
| `localSpeed` | `float`<br />read/write | The rate the LOCAL player asked for, 0 while they have paused. `speed` is the shared rate the battle actually runs at; in multiplayer the two differ and the native hud marks it. WRITE THIS, not `speed`, from a hud: it is queued for the local army the way the native slider does it, so it stays in step in multiplayer and 0 is a legal stop. `speed` writes the battle directly, refuses 0, and desynchronises a network game. |
| `mapHeight` | `float`<br />read/write | The playable area's height in world units. Writable during battle SETUP only, and rounded to the 32m pathfinding grid. Afterwards the AI visibility matrix has already been sized from it and is never re-sized. |
| `mapWidth` | `float`<br />read/write | The playable area's width in world units. Writable during battle SETUP only, and rounded to the 32m pathfinding grid. Afterwards the AI visibility matrix has already been sized from it and is never re-sized. |
| `paused` | `bool`<br />read/write | Whether time is paused. Writing fans it out to every human player. |
| `phase` | `int`<br />read/write | The battle phase: 0 none, 1 setup, 2 delay, 3-4 deployment, 5 conflict, 6 end pending, 7 end, 8 finish countdown, 9 finished. Writable FORWARDS only, and one phase at a time so every entry action runs. Backwards, and the end phases (6-9, which the battle ENDING enters), are refused. |
| `playerArmyCount` | `int`<br />read-only | How many human players are in this battle. Not writable: it is the length of the human-player list, and a player is an army, a pause level, a time rate and a network seat - they arrive by their army being added. |
| `radarGeneration` | `int`<br />read-only | Bumped on every bake. A re-bake hands out a NEW texture handle and kills the old one, so re-adopt whenever this changes. |
| `radarReady` | `bool`<br />read-only | Whether the radar has been baked and its handle is worth adopting. |
| `radarResolution` | `int`<br />read/write | Edge length of the square radar bake in pixels, 256..2048, aligned to 4. Writing it re-bakes. Bake big and draw it at whatever size you like - the engine's own zoom-driven re-bake stands down while a script owns the battle hud. |
| `radarTexture` | `int`<br />read-only | The baked radar map as an engine texture handle, for UI.imageFromTexture. -1 before the first bake and outside a battle. Terrain, buildings and vegetation only - units are not in the image, so blips are yours to draw. |
| `radarWorldSize` | `int`<br />read-only | The world square the bake covers, centred on the origin - 2048 world units. Map a unit's world x/z through this to place your own blips on the image. |
| `secondsPassed` | `float`<br />read-only | Battle seconds since the conflict phase began. Not writable: this is the lockstep battle clock - it feeds the multiplayer sync checksum and the replay stream, so moving it desynchronises the battle. |
| `sideCount` | `int`<br />read-only | How many sides are in this battle. At most 8. Not writable: it is the length of the alliance list, and an alliance owns its battle AI, objectives, armies and statistics. |
| `speed` | `float`<br />read/write | The time-rate multiplier. Must be positive. MULTIPLAYER: this is in the battle sync checksum, so setting a different speed on two machines desynchronises the battle. |
| `started` | `bool`<br />read-only | Whether battle setup has begun. True from setup, which is before the battle handler opens. Not writable: it is the predicate `phase > 0`, not a flag - and `phase` cannot express it either, because the phase machine has no step out of BP_NONE. A battle reaches BP_SETUP by being set up. |
| `strategyX` | `int`<br />read/write | The strategy-map tile the battle is on. |
| `strategyY` | `int`<br />read/write | The strategy-map tile the battle is on. |
| `tickCount` | `int`<br />read-only | AI ticks since the conflict phase began. Not writable: same lockstep clock, in ticks. Every elapsed-time measurement in the battle is `now - then` against it. |
| `ticksSinceStart` | `int`<br />read/write | AI ticks since the battlefield was entered - earlier than tickCount's zero. Writable: this counter is NOT the lockstep clock. It is what the battle script timers and the building animation clock read, and it carries on from wherever it is put. |
| `tideOfBattle` | `int`<br />read/write | Which side is strongest: 0 the enemies, 1 the player. Medieval II only. Writable on Medieval II. Recomputed every alliance-status pass, and the tide-turning reactions fire off the transition - so the write is what the next pass compares against. |
| `timeoutWinner` | `int`<br />read/write | Which side wins if the clock runs out, or -1 for none. |
| `timeRemaining` | `int`<br />read-only | Seconds left on the battle clock, or -1 when this battle has no time limit. The native egg timer is seeded with the reading it takes when the hud is built and counts down from there, so a script drawing one caches its own first reading as the full. |
| `unitSize` | `int`<br />read-only | The unit-size preset: 0 small, 1 normal, 2 large, 3 huge. Sizes between the presets round to the nearest. Not writable: unit size is read when a unit is CONSTRUCTED, and every unit in the battle already exists at the old size. |
| `unitSizeMultiplier` | `float`<br />read-only | The continuous unit-size multiplier the engine stores. `unitSize` rounds it to the nearest of the four presets; this does not. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `wasAutoResolved` | `bool`<br />read/write | Whether this battle was auto-resolved. Writable: it RECORDS that the battle was auto-resolved, and does not auto-resolve it. |

## Methods

### cameraMoveTo

```
Battle.cameraMoveTo(x: float, z: float) -> bool
```

Move the camera to a map point, the way double-clicking the native radar does: the point is clamped into the playable area and the camera turns to face the way it travelled. Height comes from the terrain, so there is no y. It POPS whatever controller is running first, so it will pull the view out of a cutscene.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | World x. |
| `z` | `float` | World z. |

**Returns** `bool` — False when a controller will not give the camera up.

### current

```
Battle.current() -> Battle?
```

The running battle, or null when there is none. The way IN is `battle.current()` on the root table; this row is the same answer off a reference you already hold.

**Returns** `Battle?`

### engines

```
Battle.engines() -> BattlefieldEngines?
```

The battlefield's siege-engine list.

**Returns** `BattlefieldEngines?`

### factionSide

```
Battle.factionSide(factionId: int) -> int
```

Which side a faction is on. The faction id is zero-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `factionId` | `int` |  |

**Returns** `int` — -1 when that faction is not in this battle.

### flashUnitMarkers

```
Battle.flashUnitMarkers() -> bool
```

Flash the markers under the player's own units - what the faction crest button does. It TOGGLES: calling it again inside the flash window cancels the flash rather than restarting it.

**Returns** `bool` — True once the flash was handed to the display.

### fortInfo

```
Battle.fortInfo() -> table?
```

The fort being fought over, as a read-only table: fort, garrison, faction, ownerFactionId, creatorFactionId, fortificationLevel.

**Returns** `table?` — null when there is no fort.

### groundHeightAt

```
Battle.groundHeightAt(x: float, y: float) -> float?
```

The interpolated ground height at a battlefield position.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |

**Returns** `float?` — null when the position is off the grid.

### groupByLabel

```
Battle.groupByLabel(label: string) -> UnitGroup?
```

A unit group by its `define_unit_group` label.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `UnitGroup?` — null when no group carries that label.

### isValid

```
Battle.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### isZoneValid

```
Battle.isZoneValid(zoneId: int) -> bool
```

Whether a zone id names a real zone. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `zoneId` | `int` |  |

**Returns** `bool`

### perimeterAt

```
Battle.perimeterAt(x: float, y: float) -> int?
```

Which settlement wall ring a position is inside, or -1 for outside. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |

**Returns** `int?` — null in Rome.

### platformAt

```
Battle.platformAt(x: float, z: float) -> int
```

The wall or tower platform standing over a map point, as the index a move order carries. Pair it with groundHeightAt and hand both to selection.canReach and selection.move, which is the sequence the native radar's right-click runs.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `z` | `float` |  |

**Returns** `int` — -1 on open ground.

### playerArmy

```
Battle.playerArmy(index: int) -> Army?
```

A human player's army by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. playerArmyCount-1. |

**Returns** `Army?` — null when out of range.

### residence

```
Battle.residence() -> BattleResidence?
```

The settlement, fort or camp being fought over.

**Returns** `BattleResidence?` — null when there is none.

### side

```
Battle.side(index: int) -> BattleSide?
```

A side by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. sideCount-1. |

**Returns** `BattleSide?` — null when out of range.

### spectateNext

```
Battle.spectateNext(next: bool) -> bool
```

Watch the next army, or the previous one. NOTE the engine CLEARS the spectating flag as it switches, so a hud that gates on isSpectating must latch its own copy rather than re-read it after calling this.

| Parameter | Type | Description |
| --- | --- | --- |
| `next` | `bool` | True for the next army, false for the previous. |

**Returns** `bool` — False when there is no battle hud, as in a replay.

### stepHudSpeed

```
Battle.stepHudSpeed(dir: int) -> bool
```

Request one native HUD speed step using the current Shift state.

| Parameter | Type | Description |
| --- | --- | --- |
| `dir` | `int` | -1 for slower or 1 for faster. |

**Returns** `bool` — Whether a rate request was sent.

### terrain

```
Battle.terrain() -> TerrainFeatures?
```

The AI's terrain analysis: the hills and ridge lines it plans around.

**Returns** `TerrainFeatures?` — null before the battle map has been analysed.

### tileAt

```
Battle.tileAt(x: float, y: float) -> BattleTile?
```

The 2-metre tile at a position.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |

**Returns** `BattleTile?` — null when the position is off the grid.

### toggleHudPause

```
Battle.toggleHudPause() -> bool
```

Request a local pause or resume using the native battle HUD rules and sound.

**Returns** `bool` — Whether the request was sent.

### unitByLabel

```
Battle.unitByLabel(label: string) -> Unit?
```

A unit by the script label a battle script gave it with `label_unit`.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

**Returns** `Unit?` — null when no unit carries that label.

### zoneIdAt

```
Battle.zoneIdAt(x: float, y: float) -> int?
```

The pathfinding zone id at a position. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |

**Returns** `int?` — null in Rome.
