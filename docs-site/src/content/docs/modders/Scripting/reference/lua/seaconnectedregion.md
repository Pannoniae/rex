---
title: "seaConnectedRegion"
description: "A sea frontier: a region this one can reach by ship, with the trade it carries."
slug: modders/scripting/reference/lua/seaconnectedregion
titleCaseHeadings: false
---

A sea frontier: a region this one can reach by ship, with the trade it carries.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `regionID` | `int`<br />read/write | The region on the other side. The write is refused: it names where the sea route lands, and the landing tiles and cached route were flooded out towards that region. |
| `seaExportValue` | `int`<br />read/write | Income from sending a trade fleet here. Recomputed every end of round; your value holds until then. Signed. |
| `seaImportValue` | `int`<br />read/write | Income from receiving one. Recomputed every end of round; your value holds until then. Signed. |
| `seaTradeLanePathCount` | `int`<br />read/write | How many tiles the cached sea route is. |
| `tilesReachableCount` | `int`<br />read/write | How many landing tiles this frontier offers. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getReachableTile

```
seaConnectedRegion:getReachableTile(index: int) -> landingTile?
```

A landing tile by index: the tile and its movement cost to the settlement.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. tilesReachableCount-1. |

**Returns** `landingTile?` — nil when out of range.

### getTradeLaneCoord

```
seaConnectedRegion:getTradeLaneCoord(index: int) -> coordPair?
```

One step of the cached sea trade route.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. seaTradeLanePathCount-1. |

**Returns** `coordPair?` — nil when out of range.
