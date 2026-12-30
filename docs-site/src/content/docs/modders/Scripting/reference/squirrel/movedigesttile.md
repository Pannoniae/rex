---
title: "MoveDigestTile"
description: "One tile a character can actually walk to."
slug: modders/scripting/reference/squirrel/movedigesttile
titleCaseHeadings: false
---

One tile a character can actually walk to.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `moveCost` | `float`<br />read-only | What the flood charged to get here. Accurate for the first turn of movement and an approximation past that. |
| `tile` | `Tile?`<br />read-only | The tile. |
| `turns` | `int`<br />read-only | How many turns it takes. At least 1, never more than the digest's `turns`. |
| `x` | `int`<br />read-only | Its coordinates. |
| `y` | `int`<br />read-only | Its coordinates. |
