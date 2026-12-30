---
title: "Plaza"
description: "A capture point - what the engine calls a battle location."
slug: modders/scripting/reference/squirrel/plaza
titleCaseHeadings: false
---

A capture point - what the engine calls a battle location. Battle only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `alliance` | `int`<br />read/write | Which side is holding it, or -1. Writable: who is holding it. Re-derived from the soldier totals every pass, and pairs with `capturing`. |
| `control` | `float`<br />read/write | How full the capture bar is, 0 to 1. Writable: moves the capture CLOCK, so unlike a bare ratio write it survives the next update. Only meaningful while somebody is holding the location. |
| `controlPerSecond` | `float`<br />read/write | How much of the capture bar fills per second - the reciprocal of the hold time. Writable on Medieval II: sets the HOLD TIME the rate is the reciprocal of, and the halfway advisor threshold with it. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `holdMinutes` | `float`<br />read/write | How many minutes it must be held for. Writable on Medieval II. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isCaptured` | `bool`<br />read/write | Whether it has been captured outright. Writable, but the next update recomputes it from the hold clock. Drive `plazaControl` to 1 to make it stick. |
| `isContested` | `bool`<br />read/write | Whether somebody currently holds it. Writable: re-derived from the soldiers inside the location every pass, so it holds until then. `alliance` says who is holding it. |
| `sizeX` | `float`<br />read/write | Its full width: the diameter for a circular location, twice the half-width for a rectangular one. Writable: rebuilds the bounding radius the location counts soldiers within. NOTE: A circular location has one extent, so either axis sets its diameter. |
| `sizeY` | `float`<br />read/write | Its full height. Writable: rebuilds the bounding radius the location counts soldiers within. NOTE: A circular location has one extent, so either axis sets its diameter. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `x` | `float`<br />read/write | Its centre. Writable: nothing is derived from the position alone. NOTE: An AI tactic that has already picked its approach keeps the point it snapshotted. |
| `y` | `float`<br />read/write | Its centre. Writable: nothing is derived from the position alone. NOTE: An AI tactic that has already picked its approach keeps the point it snapshotted. |

## Methods

### isValid

```
Plaza.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### soldierCount

```
Plaza.soldierCount(alliance: int) -> int
```

How many soldiers of one side are standing on it.

| Parameter | Type | Description |
| --- | --- | --- |
| `alliance` | `int` | 0 .. 7. |

**Returns** `int`
