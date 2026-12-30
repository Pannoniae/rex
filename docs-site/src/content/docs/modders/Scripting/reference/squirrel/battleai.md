---
title: "BattleAi"
description: "One side's grand tactical AI."
slug: modders/scripting/reference/squirrel/battleai
titleCaseHeadings: false
---

One side's grand tactical AI. `plan` is the only writable member and it is how a script takes the battle over. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `analyserPlan` | `int`<br />read/write | What the strategy analyser recommends. Writable: recomputed each planning pass, but the current plan gets a stickiness bonus in that recomputation, so a write biases the next choice too. To pin a plan outright, write `gtaPlan`. |
| `defendAreaValid` | `bool`<br />read/write | Whether a defensive area has been picked. Writable: it is the latch that stops the AI choosing a new defensive position. Set it to pin the current centre and radius, clear it to let the AI choose again. |
| `defendAreaX` | `float`<br />read/write | The defensive area's centre. x and z are the ground plane, y is the height. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendAreaY` | `float`<br />read/write | The defensive area's centre height. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendAreaZ` | `float`<br />read/write | The defensive area's centre. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendHill` | `TerrainHill?`<br />read/write | The hill the AI settled on defending, or null. Writable, and STICKY: the AI rebuilds its defend objective on this hill every pass instead of scoring the list again. A null clears the memo. The hill must come from this battle's `terrainFeatures`. |
| `defendRadius` | `float`<br />read/write | The defensive area's radius. Writable. The engine's own choice is capped at 200; a script's is not. |
| `difficulty` | `int`<br />read/write | The battle difficulty it was built with. Writable: it changes what this AI decides from here on. The melee manager and the analyser took their own copies when the AI was built and do not follow. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasDeployed` | `bool`<br />read/write | Whether it has finished deploying. Writable: a latch. Clearing it makes the AI deploy again on its next pass. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAmbush` | `bool`<br />read/write | Whether it is running an ambush. Writable: the ambush objectives are built from it on the next planning pass. |
| `isDefender` | `bool`<br />read/write | Whether the AI is playing the defender. Writable: the AI's own copy. `battleSide.isDefender` is a separate flag and both usually want setting together. |
| `isDeploying` | `bool`<br />read/write | Whether it is still deploying. Writable: re-derived from the battle phase each pass, so it holds until then. |
| `objectiveCount` | `int`<br />read-only | How many objectives `objective(i)` will index: the player ones when there are any, the AI's own otherwise. |
| `plan` | `int`<br />read/write | The current plan: 0 do nothing, 1 attack all, 2 defend, 3 defend feature, 4 hide, 5 ambush, 6 scout, 7 withdraw, 8 attack settlement, 9 defend settlement, 10 sally out; write 11 to hand control back to the AI. Both ports. |
| `planAge` | `int`<br />read/write | Ticks the current plan has been running. Writable: it is `now - plan start`, so writing it moves the plan's start time and ages or rejuvenates the current plan. |
| `planIsScripted` | `bool`<br />read/write | Whether the current plan was forced rather than chosen. Writable: true re-pins whatever plan the AI is on now, false hands control back to the AI. Both go through the engine's own plan setter. |
| `playerObjectiveCount` | `int`<br />read-only | How many player objectives have been added on top of the AI's own. Not writable: it is the length of the player-objective list, and an entry is an OWNED objective added and removed one at a time by id. |
| `previousPlan` | `int`<br />read/write | The plan before the current one. Writable: overwritten the next time the plan changes, and nothing derives from it. |
| `side` | `BattleSide?`<br />read-only | The side this AI plays for. Not writable: the alliance owns this AI and is how the reference resolves to it. |
| `unitCount` | `int`<br />read-only | How many units this AI controls - player-controlled units on the same side are not included. Not writable: it is the length of the AI's unit list, rebuilt from the alliance's armies every planning pass. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `visibleEnemyCount` | `int`<br />read-only | How many enemy units it can see. Not writable: it is the length of the visible-enemy list, rebuilt from the visibility matrix every pass. |
| `wantsToSally` | `bool`<br />read/write | Whether the sally attack has been triggered. Writable, but it RECORDS the decision - it does not open the gate. Write `gtaPlan` to make the AI actually sally. |

## Methods

### alliedInitialStrength

```
BattleAi.alliedInitialStrength() -> table?
```

This side's strength at the start, as a read-only table: soldierCount, melee, missile, siege, infantry, cavalry, total.

**Returns** `table?`

### alliedStrength

```
BattleAi.alliedStrength() -> table?
```

This side's strength now. Same keys.

**Returns** `table?`

### defendLine

```
BattleAi.defendLine() -> table?
```

The defensive line the AI is holding, as a read-only table: startX, startY, endX, endY, midX, midY, length. Medieval II only; all zeroes in Rome.

**Returns** `table?`

### enemyInitialStrength

```
BattleAi.enemyInitialStrength() -> table?
```

The enemy's strength at the start. Same keys.

**Returns** `table?`

### enemyStrength

```
BattleAi.enemyStrength() -> table?
```

The enemy's strength now. Same keys.

**Returns** `table?`

### enemyVisibleInitialStrength

```
BattleAi.enemyVisibleInitialStrength() -> table?
```

The visible part of the enemy's strength at the start. Same keys.

**Returns** `table?`

### enemyVisibleStrength

```
BattleAi.enemyVisibleStrength() -> table?
```

The visible part of the enemy's strength now. Same keys.

**Returns** `table?`

### isValid

```
BattleAi.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### objective

```
BattleAi.objective(index: int) -> BattleObjective?
```

An objective by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `BattleObjective?`

### unit

```
BattleAi.unit(index: int) -> Unit?
```

A unit this AI controls, by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?`

### visibleEnemy

```
BattleAi.visibleEnemy(index: int) -> Unit?
```

A visible enemy unit by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Unit?` — null when out of range, or when that unit has died and not yet been pruned.
