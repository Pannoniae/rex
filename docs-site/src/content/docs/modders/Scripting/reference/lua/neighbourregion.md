---
title: "neighbourRegion"
description: "A land frontier between two regions."
slug: modders/scripting/reference/lua/neighbourregion
titleCaseHeadings: false
---

A land frontier between two regions. Addressed by (owning region, slot), so it stays valid until the frontier tables are rebuilt.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambushTilesCount` | `int`<br />read/write | How many ambush positions against the neighbour there are. |
| `borderCrossingCount` | `int`<br />read/write | How many of the border tiles are actually passable. |
| `borderTilesCount` | `int`<br />read/write | How many tiles border the neighbour. |
| `connectingRoad` | `roadStruct?`<br />read/write | The road across this frontier, or nil. Writable, with one functional check: the road must actually run between these two regions, because the caravan lookup matches a frontier's road on exactly that. |
| `deepFrontierTilesCount` | `int`<br />read/write | How many defend-deep tiles there are - the ones halfway to the neighbour's settlement. |
| `frontierTilesCount` | `int`<br />read/write | How many optimal defence positions against the neighbour there are. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBlocked` | `bool`<br />read/write | Whether the region-level pathfinder may cross here. The one writable field on a frontier. |
| `moveCost` | `float`<br />read/write | Movement points from this region's settlement to the neighbour's, and the weight of that edge in the region-level pathfinder. Recalculated on a road upgrade; your value holds until then. Negatives are refused - a negative edge is a broken search, not a cheap road. |
| `region` | `regionStruct?`<br />read/write | The region on the other side, as a region handle - the same field as `regionID`. The write is refused for the same reason. |
| `regionID` | `int`<br />read/write | The id of the region on the other side. The write is refused: it names which neighbour the frontier is about, and its five tile lists were all computed against that neighbour. |
| `tradeValue` | `int`<br />read/write | Income from trading across this frontier. Recomputed every end of round from the road and the two regions' resources; your value holds until then. Signed. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getAmbushTile

```
neighbourRegion:getAmbushTile(index: int) -> tileStruct?
```

An ambush position by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `tileStruct?` — nil when out of range.

### getBorderCrossing

```
neighbourRegion:getBorderCrossing(index: int) -> tileStruct?
```

A passable border tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `tileStruct?` — nil when out of range.

### getBorderTile

```
neighbourRegion:getBorderTile(index: int) -> tileStruct?
```

A border tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `tileStruct?` — nil when out of range.

### getDeepFrontierTile

```
neighbourRegion:getDeepFrontierTile(index: int) -> tileStruct?
```

A defend-deep tile by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `tileStruct?` — nil when out of range.

### getFrontierTile

```
neighbourRegion:getFrontierTile(index: int) -> tileStruct?
```

A defence position by index, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `tileStruct?` — nil when out of range.
