---
title: "battleAI"
description: "One side's grand tactical AI."
slug: modders/scripting/reference/lua/battleai
titleCaseHeadings: false
---

One side's grand tactical AI. `gtaPlan` is the row that matters: it is the only writable member on this type and it is how a script takes the battle over. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `addedObjectivesCount` | `terrainFeatureHill?`<br />read/write | ⚠ The name is a misnomer: this is a terrainFeatureHill, not a count - the hill the AI settled on defending, the same value as `defendHill`. Kept for compatibility with scripts written against older versions. For the count the name describes read `addedObjectivesCountActual`. Not writable under this name - `defendHill`, which reads the same hill, is. |
| `addedObjectivesCountActual` | `int`<br />read/write | How many PLAYER objectives have been added on top of the AI's own. See `addedObjectivesCount`, whose name is a misnomer for a hill. Not writable: it is the length of the player-objective list, and an entry is an OWNED objective added and removed one at a time by id. |
| `aiAnalyzerPlan` | `int`<br />read/write | What the strategy analyser recommends, which the plan usually but not always follows. Writable: recomputed each planning pass, but the current plan gets a stickiness bonus in that recomputation, so a write biases the next choice too. To pin a plan outright, write `gtaPlan`. |
| `alliedInitialStrength` | `int`<br />read/write | ⚠ The name is a misnomer: this reads an INTEGER, the player-objective count, not a strength table. Kept for compatibility with scripts written against older versions. For this side's strength at the start read `alliedInitialStrengthActual`. |
| `alliedInitialStrengthActual` | `battleStrengthStruct?`<br />read/write | This side's strength at the start. See `alliedInitialStrength`, whose name is a misnomer for an integer count. |
| `alliedStrength` | `battleStrengthStruct?`<br />read/write | ⚠ The name is a misnomer: this reads this side's INITIAL strength, not its current. Kept for compatibility with scripts written against older versions. For the current total read `alliedStrengthActual`. |
| `alliedStrengthActual` | `battleStrengthStruct?`<br />read/write | This side's strength now. See `alliedStrength`, whose name is a misnomer. |
| `battleDifficulty` | `int`<br />read/write | The battle difficulty this AI was built with. Writable: it changes what this AI decides from here on. The melee manager and the analyser took their own copies when the AI was built and do not follow. |
| `battleSide` | `battleSide?`<br />read/write | The side this AI plays for. It owns the AI and is its identity. Not writable: the alliance owns this AI and is how the reference resolves to it. |
| `defendAreaSet` | `bool`<br />read/write | Whether the AI has picked a defensive area. Writable: it is the latch that stops the AI choosing a new defensive position. Set it to pin the current centre and radius, clear it to let the AI choose again. |
| `defendAreaX` | `float`<br />read/write | The defensive area's centre. X and Z are the ground plane, Y is the height. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendAreaY` | `float`<br />read/write | The defensive area's centre height. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendAreaZ` | `float`<br />read/write | The defensive area's centre; see `defendAreaX`. Writable. Set `defendAreaSet` too if the position is meant to hold - the planner overwrites the centre whenever that latch is clear. |
| `defendHill` | `terrainFeatureHill?`<br />read/write | The hill the AI settled on defending, or nil. Writable, and STICKY: the AI rebuilds its defend objective on this hill every pass instead of scoring the list again. A null clears the memo. The hill must come from this battle's `terrainFeatures`. |
| `defendLine` | `lineData?`<br />read-only | The defensive LINE the AI is holding, as a read-only table with the seven `lineData` keys. Medieval II only; all zeroes in Rome. |
| `defendRadius` | `float`<br />read/write | The defensive area's radius. Writable. The engine's own choice is capped at 200; a script's is not. |
| `enemyInitialStrength` | `battleStrengthStruct?`<br />read/write | ⚠ The name is a misnomer: this reads this side's CURRENT strength, not the enemy's initial. Kept for compatibility with scripts written against older versions. For the enemy's starting strength read `enemyInitialStrengthActual`. |
| `enemyInitialStrengthActual` | `battleStrengthStruct?`<br />read/write | The enemy's strength at the start. See `enemyInitialStrength`, whose name is a misnomer. |
| `enemyStrength` | `battleStrengthStruct?`<br />read/write | The enemy's strength now. |
| `enemyVisibleInitialStrength` | `battleStrengthStruct?`<br />read/write | The visible part of the enemy's strength at the start. |
| `enemyVisibleStrength` | `battleStrengthStruct?`<br />read/write | The visible part of the enemy's strength now. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `gtaPlan` | `int`<br />read/write | The current battle plan: 0 do nothing, 1 attack all, 2 defend, 3 defend feature, 4 hide, 5 ambush, 6 scout, 7 withdraw, 8 attack settlement, 9 defend settlement, 10 sally out. Writing overrides the AI's own choice and records the previous plan; write 11 to hand control back. Both ports. |
| `hasDeployed` | `bool`<br />read/write | Whether the AI has finished deploying. Writable: a latch. Clearing it makes the AI deploy again on its next pass. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isAmbush` | `bool`<br />read/write | Whether the AI is running an ambush. Writable: the ambush objectives are built from it on the next planning pass. |
| `isDefender` | `bool`<br />read/write | Whether the AI is playing the defender. Mirrors `battleSide.isDefender`, which IS writable - use that one. Writable: the AI's own copy. `battleSide.isDefender` is a separate flag and both usually want setting together. |
| `isDeploying` | `bool`<br />read/write | Whether the AI is still in the deployment phase. Writable: re-derived from the battle phase each pass, so it holds until then. |
| `objectiveCount` | `int`<br />read-only | How many objectives `getObjective` will index. Player objectives when there are any, the AI's own otherwise. |
| `objectiveTimer` | `int`<br />read/write | Ticks the current plan has been running. Writable: it is `now - plan start`, so writing it moves the plan's start time and ages or rejuvenates the current plan. |
| `previousAiPlan` | `int`<br />read/write | The plan before the current one. Writable: overwritten the next time the plan changes, and nothing derives from it. |
| `scriptPlan` | `bool`<br />read/write | Whether the current plan was forced rather than chosen. Set as a side effect of writing `gtaPlan`. Writable: true re-pins whatever plan the AI is on now, false hands control back to the AI. Both go through the engine's own plan setter. |
| `unitCount` | `int`<br />read/write | How many units this AI controls. Not the same as the side's unit count - player-controlled units are excluded. Not writable: it is the length of the AI's unit list, rebuilt from the alliance's armies every planning pass. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `visibleEnemyUnitCount` | `int`<br />read/write | How many enemy units this side can currently see. Not writable: it is the length of the visible-enemy list, rebuilt from the visibility matrix every pass. |
| `wantsToSally` | `bool`<br />read/write | Whether the sally attack has been triggered. Writable, but it RECORDS the decision - it does not open the gate. Write `gtaPlan` to make the AI actually sally. |

## Methods

### getObjective

```
battleAI:getObjective(index: int) -> battleObjective?
```

An objective by index, 0-based. Indexes the player objectives when there are any, the AI's own otherwise - matching `objectiveCount`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. objectiveCount-1. |

**Returns** `battleObjective?` — nil when the index is out of range.

### getUnit

```
battleAI:getUnit(index: int) -> unit?
```

A unit this AI controls, by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitCount-1. |

**Returns** `unit?` — nil when the index is out of range.

### getVisibleEnemy

```
battleAI:getVisibleEnemy(index: int) -> unit?
```

A currently visible enemy unit by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. visibleEnemyUnitCount-1. |

**Returns** `unit?` — nil when out of range, or when that unit has died and not yet been pruned from the list.
