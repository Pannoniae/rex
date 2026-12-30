---
title: "MoveDigestFort"
description: "A fort inside a character's movement range."
slug: modders/scripting/reference/squirrel/movedigestfort
titleCaseHeadings: false
---

A fort inside a character's movement range.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `fort` | `Fort?`<br />read-only | The fort. |
| `moveCost` | `float`<br />read-only | What it costs to get to it, or to the cheapest tile next to it when the flood cannot enter. |
| `ownFaction` | `bool`<br />read-only | Whether it is this character's faction's. |
| `strength` | `int`<br />read-only | The garrison's strength, 0 when there is none. |
| `turns` | `int`<br />read-only | How many turns to get there. 1 means this turn. |
