---
title: "NeighbourRegion"
description: "A land frontier between two regions."
slug: modders/scripting/reference/squirrel/neighbourregion
titleCaseHeadings: false
---

A land frontier between two regions. Addressed by (owning region, slot).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambushTileCount` | `int`<br />read-only | Ambush positions. |
| `borderTileCount` | `int`<br />read-only | Tiles bordering the neighbour. |
| `connectingRoad` | `Road?`<br />read/write | The road across this frontier. Writable, with one check: the road must actually run between these two regions, because the caravan lookup matches on that. |
| `crossingCount` | `int`<br />read-only | Passable border tiles. |
| `deepTileCount` | `int`<br />read-only | Defend-deep tiles. |
| `defenceTileCount` | `int`<br />read-only | Optimal defence positions. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `isBlocked` | `bool`<br />read/write | Whether the region-level pathfinder may cross. |
| `moveCost` | `float`<br />read/write | Movement points between the two settlements, and the weight of this edge in the region-level pathfinder. Recalculated on a road upgrade. Negatives are refused. |
| `region` | `Region?`<br />read-only | The region on the other side. |
| `regionId` | `int`<br />read-only | The region on the other side, by id. |
| `tradeValue` | `int`<br />read/write | Income from trading across here. Recomputed every end of round; your value holds until then. Signed. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### ambushTile

```
NeighbourRegion.ambushTile(index: int) -> Tile?
```

An ambush position by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### borderTile

```
NeighbourRegion.borderTile(index: int) -> Tile?
```

A border tile by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### crossing

```
NeighbourRegion.crossing(index: int) -> Tile?
```

A passable border tile by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### deepTile

```
NeighbourRegion.deepTile(index: int) -> Tile?
```

A defend-deep tile by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### defenceTile

```
NeighbourRegion.defenceTile(index: int) -> Tile?
```

A defence position by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `Tile?`

### isValid

```
NeighbourRegion.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
