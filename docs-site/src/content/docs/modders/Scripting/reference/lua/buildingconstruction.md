---
title: "BuildingConstruction"
description: "One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (eventData.priorBuild, eventData.advisedBuild)."
slug: modders/scripting/reference/lua/buildingconstruction
titleCaseHeadings: false
---

One entry in a settlement's construction queue, borrowed for the duration of the event that produced it (`eventData.priorBuild`, `eventData.advisedBuild`). Reads nil afterwards - a queue entry has no identity to hold on to, so there is nothing to hand out that would still mean anything next turn. This is the `buildingInQueue` surface.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildCost` | `int`<br />read/write | Cost in denari. Derived; a write is refused. |
| `building` | `building?`<br />read/write | The building being upgraded, nil for a brand-new one. Derived; a write is refused. |
| `buildTurnsPassed` | `int`<br />read/write | Turns spent so far. Derived; a write is refused. |
| `buildTurnsRemaining` | `int`<br />read/write | Turns left. Derived; a write is refused. |
| `constructionType` | `int`<br />read/write | A constructionType enum value. Derived; a write is refused. |
| `currentLevel` | `int`<br />read/write | The level being built. Derived; a write is refused. |
| `edbEntry` | `edbEntry?`<br />read/write | The building type. Derived; a write is refused. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isFrozen` | `bool`<br />read/write | Whether construction is paused. Writable while the item is still queued. |
| `percentBuilt` | `int`<br />read/write | Progress, percent. Writable while the item is still queued. |
| `previousLevel` | `int`<br />read/write | The level before it. Derived; a write is refused. |
| `settlement` | `settlementStruct?`<br />read/write | The settlement. Derived; a write is refused. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### addBuildingToQueue

```
BuildingConstruction:addBuildingToQueue() -> bool
```

Queue a copy of this item in its settlement.

**Returns** `bool` — false when the queue refused it or the view is stale.

### getQueueBuildingName

```
BuildingConstruction:getQueueBuildingName() -> string
```

The level's name.

**Returns** `string`

### getQueueBuildingType

```
BuildingConstruction:getQueueBuildingType() -> string
```

The building chain's name.

**Returns** `string`
