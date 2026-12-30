---
title: "SeaConnectedRegion"
description: "A sea frontier: a region reachable by ship, and the trade it carries."
slug: modders/scripting/reference/squirrel/seaconnectedregion
titleCaseHeadings: false
---

A sea frontier: a region reachable by ship, and the trade it carries.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `exportValue` | `int`<br />read/write | Income from sending a trade fleet. Recomputed every end of round; your value holds until then. Signed. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `importValue` | `int`<br />read/write | Income from receiving one. Same recompute and same lifetime. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `reachableTileCount` | `int`<br />read-only | Landing tiles this frontier offers. |
| `regionId` | `int`<br />read-only | The region on the other side. |
| `tradeLaneLength` | `int`<br />read-only | Length of the cached sea route. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
SeaConnectedRegion.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### reachableTile

```
SeaConnectedRegion.reachableTile(index: int) -> table?
```

A landing tile by index, as a {tile, moveCost} table.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`

### tradeLaneCoord

```
SeaConnectedRegion.tradeLaneCoord(index: int) -> table?
```

One step of the cached sea route, as a {x, y} table.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `table?`
