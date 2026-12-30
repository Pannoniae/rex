---
title: "MoveDigestSettlement"
description: "A settlement inside a character's movement range."
slug: modders/scripting/reference/squirrel/movedigestsettlement
titleCaseHeadings: false
---

A settlement inside a character's movement range.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `moveCost` | `float`<br />read-only | What it costs to get to it. When the flood cannot ENTER the tile - an enemy settlement is exactly that - this is the cheapest reachable tile NEXT to it, so the number answers 'can I act on it' rather than 'can I stand there'. Already adjacent reads as 0. |
| `ownFaction` | `bool`<br />read-only | Whether it is this character's faction's. |
| `settlement` | `Settlement?`<br />read-only | The settlement. |
| `strength` | `int`<br />read-only | The garrison's strength, 0 when there is none. |
| `turns` | `int`<br />read-only | How many turns to get there. 1 means this turn, with the movement points in hand. |
