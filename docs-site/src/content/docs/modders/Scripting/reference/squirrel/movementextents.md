---
title: "MovementExtents"
description: "The pathfinder's answer to where a character can go: a rectangle of tiles with, for each one, what it costs to get there and how many turns it takes."
slug: modders/scripting/reference/squirrel/movementextents
titleCaseHeadings: false
---

The pathfinder's answer to where a character can go: a rectangle of tiles with, for each one, what it costs to get there and how many turns it takes. Most of the rectangle is usually NOT reachable, so test each tile.

⚠ Every read re-asks the question - cheap while the answer is still cached, a fresh flood when it is not. Pull what you need out in one pass; do not keep one across a turn.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `Character?`<br />read-only | The character this was flooded for. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The character's slot in its verification table. |
| `searchType` | `int`<br />read-only | Which zone-of-control rules this flood was run under. |
| `totalTiles` | `int`<br />read-only | How many tiles the flood actually reached. |
| `turns` | `int`<br />read-only | How many turns of movement it covers. ⚠ May be MORE than was asked for: a flood that already reaches further is reused rather than redone, so filter on each tile's own `turns`. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `xMax` | `int`<br />read-only | The right edge. Inclusive. |
| `xMin` | `int`<br />read-only | The left edge of the rectangle. Inclusive. |
| `yMax` | `int`<br />read-only | The top edge. Inclusive. |
| `yMin` | `int`<br />read-only | The bottom edge. Inclusive. |

## Methods

### canReach

```
MovementExtents.canReach(x: int, y: int) -> bool
```

Whether the character can actually get to a tile within this flood's range.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `bool` — false outside the rectangle and for a tile never reached.

### isValid

```
MovementExtents.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### tileAt

```
MovementExtents.tileAt(x: int, y: int) -> table?
```

What the flood found at one tile, as a table with `tile`, `moveCost`, `turns` and `inOpenList`.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `table?` — null outside the rectangle. A tile INSIDE it that cannot be reached still returns a table - use `canReach`.

### turnsTo

```
MovementExtents.turnsTo(x: int, y: int) -> int?
```

How many turns the character needs to reach a tile.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |

**Returns** `int?` — null when it cannot get there at all.
