---
title: "movementExtentTile"
description: "What a movement flood found at one tile."
slug: modders/scripting/reference/lua/movementextenttile
titleCaseHeadings: false
---

What a movement flood found at one tile. Read-only snapshot.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `inOpenList` | `bool`<br />read-only | The flood was still going to look at this tile when it stopped. Pathfinding scratch; of interest only when debugging a range that looks wrong. |
| `moveCost` | `float`<br />read-only | What it costs to get here. Accurate for the first turn of movement and an approximation past that - use `turns` for the question "how far away is this". |
| `tile` | `tileStruct?`<br />read-only | The tile itself. |
| `turns` | `int`<br />read-only | How many turns it takes to get here. 0 means the tile the character is standing on, or a tile the flood never reached - `canReach` tells the two apart. |
