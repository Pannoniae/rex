---
title: "characterMovementExtents"
description: "The pathfinder's answer to \"where can this character go\"."
slug: modders/scripting/reference/lua/charactermovementextents
titleCaseHeadings: false
---

The pathfinder's answer to "where can this character go". A rectangle of tiles around the character; most of the rectangle is usually NOT reachable, so test each tile rather than assuming.

⚠ Every read re-asks the question. That is cheap while the answer is still cached - the same turn, the character not having moved - and re-runs the flood when it is not, so pull what you need out of one in a single pass and do not keep it across a turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `character?`<br />read-only | The character this was flooded for. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The character's slot in its verification table. |
| `searchType` | `int`<br />read-only | Which zone-of-control rules this flood was run under. |
| `totalTiles` | `int`<br />read-only | How many tiles the flood actually reached. |
| `turns` | `int`<br />read-only | How many turns of movement it covers. ⚠ May be MORE than was asked for: a flood that already reaches further is reused rather than redone, so filter on each tile's own `turns` instead of trusting this. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoordMax` | `int`<br />read-only | The right edge. Inclusive. |
| `xCoordMin` | `int`<br />read-only | The left edge of the rectangle the flood ran in. Inclusive. |
| `yCoordMax` | `int`<br />read-only | The top edge. Inclusive. |
| `yCoordMin` | `int`<br />read-only | The bottom edge. Inclusive. |

## Methods

### canReach

```
characterMovementExtents:canReach(xCoord: int, yCoord: int) -> bool
```

Whether the character can actually get to a tile within this flood's range.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `bool` — false outside the rectangle and for a tile the flood never reached.

### getTile

```
characterMovementExtents:getTile(xCoord: int, yCoord: int) -> movementExtentTile?
```

What the flood found at one tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `movementExtentTile?` — nil outside the rectangle. A tile INSIDE it that the character cannot reach still returns a table - check `turns`, or use `canReach`.

### turnsTo

```
characterMovementExtents:turnsTo(xCoord: int, yCoord: int) -> int?
```

How many turns the character needs to reach a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `xCoord` | `int` |  |
| `yCoord` | `int` |  |

**Returns** `int?` — nil when it cannot get there at all.
