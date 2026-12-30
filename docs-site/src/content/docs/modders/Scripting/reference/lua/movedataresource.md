---
title: "moveDataResource"
description: "A map resource a character can reach and stand on."
slug: modders/scripting/reference/lua/movedataresource
titleCaseHeadings: false
---

A map resource a character can reach and stand on.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `moveCost` | `float`<br />read-only | What it costs to stand on it. No next-to fallback here: this is always a tile the flood actually entered. |
| `ownFaction` | `bool`<br />read-only | Whether the TILE is under this character's faction's influence - a resource has no owner of its own, which is EOP's reading too. |
| `resource` | `tradeResource?`<br />read-only | The resource. |
| `turns` | `int`<br />read-only | How many turns to get there. 1 means this turn. |
