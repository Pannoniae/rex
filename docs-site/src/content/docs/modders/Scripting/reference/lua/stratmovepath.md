---
title: "stratMovePath"
description: "One route between two tiles."
slug: modders/scripting/reference/lua/stratmovepath
titleCaseHeadings: false
---

One route between two tiles. Read-only snapshot of the answer the pathfinder gave; it does not follow the map afterwards. Also a one-based array of its `coordPair`s.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `totalCost` | `float`<br />read-only | Movement points the whole walk costs. |
| `totalTiles` | `int`<br />read-only | How many tiles the route covers, both ends included. |

## Methods

### getPathCoords

```
stratMovePath:getPathCoords(index: int) -> coordPair?
```

One tile of the route, as a `coordPair`. ⚠ Index 0 is the DESTINATION and the last index is the tile the route started from.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. totalTiles-1. |

**Returns** `coordPair?` — nil when out of range.
