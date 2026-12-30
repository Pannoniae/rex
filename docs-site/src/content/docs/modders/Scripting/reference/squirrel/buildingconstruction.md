---
title: "BuildingConstruction"
description: "One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (payload.priorBuild, payload.advisedBuild)."
slug: modders/scripting/reference/squirrel/buildingconstruction
titleCaseHeadings: false
---

One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (`payload.priorBuild`, `payload.advisedBuild`). Reads null afterwards - a queue entry has no identity to hold on to, so there is nothing to hand out that would still mean anything next turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `building` | `Building?`<br />read-only | The building being upgraded, null for a new one. |
| `buildingType` | `BuildingType?`<br />read-only | The building type. |
| `chainName` | `string`<br />read-only | The building chain's name. |
| `constructionType` | `int`<br />read-only | A BUILDING_CONSTRUCTION_ITEM_TYPE value. |
| `cost` | `int`<br />read-only | Cost in denari. |
| `frozen` | `bool`<br />read/write | Whether construction is paused. Writable while the item is still queued. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read-only | The level being built. |
| `levelName` | `string`<br />read-only | The level's name. |
| `percentBuilt` | `int`<br />read/write | Progress, percent. Writable while the item is still queued. |
| `previousLevel` | `int`<br />read-only | The level before it. |
| `settlement` | `Settlement?`<br />read-only | The settlement. |
| `turnsPassed` | `int`<br />read-only | Turns spent so far. |
| `turnsRemaining` | `int`<br />read-only | Turns left. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
BuildingConstruction.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### queue

```
BuildingConstruction.queue() -> bool
```

Queue a copy of this item in its settlement.

**Returns** `bool` — false when the queue refused it or the view is stale.
