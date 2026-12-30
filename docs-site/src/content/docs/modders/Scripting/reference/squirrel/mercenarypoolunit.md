---
title: "MercenaryPoolUnit"
description: "One hireable entry in a mercenary pool."
slug: modders/scripting/reference/squirrel/mercenarypoolunit
titleCaseHeadings: false
---

One hireable entry in a mercenary pool. Addressed by (pool, entry).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `available` | `float`<br />read/write | How many are available now. Replenishment is gradual, so this is a float. |
| `cost` | `int`<br />read/write | Hire cost. |
| `crusadingOnly` | `int`<br />read/write | Non-zero when only crusading armies may hire this. Medieval II only. |
| `endYear` | `int`<br />read/write | Last year hireable. Medieval II only. |
| `entryIndex` | `int`<br />read-only | Its slot in the pool. |
| `experience` | `int`<br />read/write | Experience the hired unit starts with. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `maxUnits` | `int`<br />read/write | The pool cap for this entry. |
| `pool` | `MercenaryPool?`<br />read-only | The owning pool. |
| `poolIndex` | `int`<br />read-only | Which pool it is in. |
| `replenishMax` | `float`<br />read/write | Maximum replenishment per turn. |
| `replenishMin` | `float`<br />read/write | Minimum replenishment per turn. |
| `startYear` | `int`<br />read/write | First year hireable. Medieval II only. |
| `unitType` | `UnitType?`<br />read/write | The unit type this entry hires. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
MercenaryPoolUnit.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### setReligion

```
MercenaryPoolUnit.setReligion(religionId: int, required: bool) -> bool
```

Add or remove a religion requirement. Medieval II only.

| Parameter | Type | Description |
| --- | --- | --- |
| `religionId` | `int` |  |
| `required` | `bool` |  |

**Returns** `bool`
