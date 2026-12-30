---
title: "unitInQueue"
description: "A recruitment item - one type for both the live queue and the options list."
slug: modders/scripting/reference/lua/unitinqueue
titleCaseHeadings: false
---

A recruitment item - one type for both the live queue and the options list. `experience`, `armourUpg`, `weaponUpg`, `isFrozen` and the two progress keys (`turnsTrained`, `recruitTime`) write through on either. `soldierCount`, `cost` and `turnNumber` write through on an OPTIONS item only - a queued item has already been charged, and moving its price or head count after that unbalances the refund. Set them on the option and queue that. The keys that say WHAT is recruited are refused with a reason: the type, the unit and the price are built together.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `agentType` | `int`<br />read-only | A characterType value, or -1 for a unit. |
| `armourUpg` | `int`<br />read/write | Armour upgrade level. Writable. |
| `cost` | `int`<br />read/write | Cost in denari. Writable on an OPTIONS item only; queue the option afterwards and the engine charges what you wrote. |
| `eduEntry` | `eduEntry?`<br />read-only | The unit type; nil for an agent. |
| `experience` | `int`<br />read/write | Starting experience. Writable. |
| `isFrozen` | `bool`<br />read/write | Whether recruitment is paused. Writable. |
| `isMercenary` | `int`<br />read-only | Non-zero for a mercenary. |
| `recruitTime` | `int`<br />read/write | Turns to recruit. Writable: it moves the item's recruitment points, so `turnsTrained` moves with it. |
| `recruitType` | `int`<br />read-only | A RECRUITMENT_ITEM_TYPE value. |
| `retrainingUnit` | `unit?`<br />read-only | The unit being retrained; nil unless retraining. |
| `settlement` | `settlementStruct?`<br />read-only | The settlement. |
| `soldierCount` | `int`<br />read/write | Men in the unit - the population it costs, and for a retrain the replacements it adds. Writable on an OPTIONS item only. |
| `turnNumber` | `int`<br />read/write | The turn it was queued. Writable on an OPTIONS item only. |
| `turnsTrained` | `int`<br />read/write | Turns spent so far. Writable, same counter from the other end. |
| `weaponUpg` | `int`<br />read/write | Weapon upgrade level. Writable. |

## Methods

### addUnitToQueue

```
unitInQueue:addUnitToQueue() -> bool
```

Queue this item. On a queue item it is a no-op that reports success.

**Returns** `bool` — false when the queue refused it.
