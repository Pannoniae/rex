---
title: "mercPool"
description: "A mercenary pool from descr_mercenaries.txt."
slug: modders/scripting/reference/lua/mercpool
titleCaseHeadings: false
---

A mercenary pool from descr_mercenaries.txt. Addressed by its index, which the engine itself already treats as network-safe.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `name` | `string`<br />read/write | The pool's id from descr_mercenaries.txt. Writable, and safe to write precisely because nothing resolves a pool by it - regions hold the pool by pointer and entries by index. It is stored in the save, so a rename persists. An empty name is refused. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### addMercUnit

```
mercPool:addMercUnit(idx: int, exp: int, cost: int, repmin: float, repmax: float, maxunits: int, startpool: float, startyear: int, endyear: int, crusading: int) -> mercPoolUnit?
```

Append a new mercenary entry to the pool. Any `mercPoolUnit` you are already holding stays valid across the append. Rome ignores startyear, endyear and crusading; it has none of them.

| Parameter | Type | Description |
| --- | --- | --- |
| `idx` | `int` | EDU record index. |
| `exp` | `int` | starting experience. |
| `cost` | `int` |  |
| `repmin` | `float` | minimum replenishment per turn. |
| `repmax` | `float` | maximum replenishment per turn. |
| `maxunits` | `int` | pool cap. |
| `startpool` | `float` | starting availability. |
| `startyear` | `int` | 0 disables. |
| `endyear` | `int` | 0 disables. |
| `crusading` | `int` | non-zero = crusading armies only. |

**Returns** `mercPoolUnit?` — nil for an unknown EDU index.

### getMercUnit

```
mercPool:getMercUnit(idx: int) -> mercPoolUnit?
```

An entry by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `idx` | `int` | 0 .. getMercUnitNum()-1. |

**Returns** `mercPoolUnit?` — nil when out of range.

### getMercUnitNum

```
mercPool:getMercUnitNum() -> int
```

How many entries the pool has.

**Returns** `int`
