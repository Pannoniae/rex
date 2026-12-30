---
title: "MercenaryPool"
description: "A mercenary pool from descr_mercenaries.txt."
slug: modders/scripting/reference/squirrel/mercenarypool
titleCaseHeadings: false
---

A mercenary pool from descr_mercenaries.txt. Addressed by its index, which the engine already treats as network-safe.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `name` | `string`<br />read/write | The pool's id from descr_mercenaries.txt. Safe to write because nothing resolves a pool by it - regions hold the pool by pointer and entries by index. Stored in the save, so a rename persists. An empty name is refused. |
| `unitCount` | `int`<br />read-only | How many entries the pool has. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### addUnit

```
MercenaryPool.addUnit(unitTypeIndex: int, experience: int, cost: int, replenishMin: float, replenishMax: float, maxUnits: int, startPool: float, startYear: int, endYear: int, crusading: int) -> MercenaryPoolUnit?
```

Append a new mercenary entry. Any `MercenaryPoolUnit` you are already holding stays valid across the append. Rome ignores the year window and the crusading flag.

| Parameter | Type | Description |
| --- | --- | --- |
| `unitTypeIndex` | `int` | EDU record index. |
| `experience` | `int` |  |
| `cost` | `int` |  |
| `replenishMin` | `float` |  |
| `replenishMax` | `float` |  |
| `maxUnits` | `int` |  |
| `startPool` | `float` |  |
| `startYear` | `int` | 0 disables. |
| `endYear` | `int` | 0 disables. |
| `crusading` | `int` | non-zero = crusading armies only. |

**Returns** `MercenaryPoolUnit?` — null for an unknown EDU index.

### isValid

```
MercenaryPool.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### unit

```
MercenaryPool.unit(index: int) -> MercenaryPoolUnit?
```

An entry by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `MercenaryPoolUnit?`
