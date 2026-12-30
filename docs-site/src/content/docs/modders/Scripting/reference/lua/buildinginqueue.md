---
title: "buildingInQueue"
description: "A construction item - one type for both the live queue and the options list."
slug: modders/scripting/reference/lua/buildinginqueue
titleCaseHeadings: false
---

A construction item - one type for both the live queue and the options list. The four progress keys (`percentBuilt`, `buildTurnsPassed`, `buildTurnsRemaining`, `isFrozen`) write through. The keys that say WHAT is being built - the references, the type, the levels and the cost - are refused with a reason: the engine derives all of them together from the target, and re-deriving them on an item that has already been paid for cannot be refunded on both ports. Cancel the entry and queue the one you want.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildCost` | `int`<br />read-only | Cost in denari. |
| `building` | `building?`<br />read-only | The building being upgraded, nil for a brand-new one. |
| `buildTurnsPassed` | `int`<br />read/write | Turns spent so far. Writable: it moves the item's construction points, so `buildTurnsRemaining` and `percentBuilt` move with it. 0 .. the item's undiscounted build length. |
| `buildTurnsRemaining` | `int`<br />read/write | Turns left. Writable, same counter from the other end. An item shortened by a construction bonus clamps at 'not started'. |
| `constructionType` | `int`<br />read-only | A constructionType enum value. |
| `currentLevel` | `int`<br />read-only | The level being built. |
| `edbEntry` | `edbEntry?`<br />read-only | The building type. |
| `isFrozen` | `bool`<br />read/write | Whether construction is paused. Writable. |
| `percentBuilt` | `int`<br />read/write | Progress, percent. Writable. |
| `previousLevel` | `int`<br />read-only | The level before it. |
| `settlement` | `settlementStruct?`<br />read-only | The settlement. |

## Methods

### addBuildingToQueue

```
buildingInQueue:addBuildingToQueue() -> bool
```

Queue this item. On a queue item it is a no-op that reports success.

**Returns** `bool` — false when the queue refused it.

### getQueueBuildingName

```
buildingInQueue:getQueueBuildingName() -> string
```

The level's name.

**Returns** `string`

### getQueueBuildingType

```
buildingInQueue:getQueueBuildingType() -> string
```

The building chain's name.

**Returns** `string`
