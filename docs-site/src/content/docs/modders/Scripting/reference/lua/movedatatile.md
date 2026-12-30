---
title: "moveDataTile"
description: "One tile a character can actually walk to."
slug: modders/scripting/reference/lua/movedatatile
titleCaseHeadings: false
---

One tile a character can actually walk to.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `moveCost` | `float`<br />read-only | What the flood charged to get here. Accurate for the first turn of movement and an approximation past that. |
| `tile` | `tileStruct?`<br />read-only | The tile. |
| `turns` | `int`<br />read-only | How many turns it takes. At least 1, never more than the digest's `turns`. |
| `xCoord` | `int`<br />read-only | Its coordinates. |
| `yCoord` | `int`<br />read-only | Its coordinates. |
