---
title: "mercPoolUnit"
description: "One hireable entry in a mercenary pool."
slug: modders/scripting/reference/lua/mercpoolunit
titleCaseHeadings: false
---

One hireable entry in a mercenary pool. Addressed by (pool, entry) - the engine's own network-safe mercenary index.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `cost` | `int`<br />read/write | Hire cost. |
| `crusading` | `int`<br />read/write | Non-zero when only crusading armies may hire this. Medieval II only. |
| `currentPool` | `float`<br />read/write | How many are available now. A float - replenishment is gradual. |
| `eduEntry` | `eduEntry?`<br />read/write | The unit type this entry hires. |
| `endYear` | `int`<br />read/write | Last year this entry can be hired. Medieval II only. |
| `experience` | `int`<br />read/write | Experience the hired unit starts with. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `maxUnits` | `int`<br />read/write | The pool cap for this entry. |
| `mercPool` | `mercPool?`<br />read/write | The pool this entry belongs to, derived from its index. The write is refused: an entry lives inside its pool's array, so moving it renumbers every entry after it in both pools - add the entry to the pool you want with `addMercUnit` instead. |
| `mercPoolUnitIndex` | `int`<br />read/write | This entry's slot in its pool - the other half of the same key, and the write is refused for the same reason. |
| `poolIndex` | `int`<br />read/write | Which pool this entry is in. The write is refused: this is half of the (pool, entry) key the recruitment UI, the network path and your own handle all address this entry by, and writing it detaches the entry from the pool that holds it. |
| `replenishMax` | `float`<br />read/write | Maximum replenishment per turn. |
| `replenishMin` | `float`<br />read/write | Minimum replenishment per turn. |
| `startYear` | `int`<br />read/write | First year this entry can be hired. Medieval II only; reads 0 in Rome, which has no year window on a mercenary. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### setMercReligion

```
mercPoolUnit:setMercReligion(religion: int, set: bool) -> bool
```

Add or remove a religion requirement. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `religion` | `int` |  |
| `set` | `bool` | true requires it, false drops it. |

**Returns** `bool` — false for an unknown religion or in Rome.
