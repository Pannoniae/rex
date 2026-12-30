---
title: "MoveDigestArmy"
description: "A field army inside a character's movement range."
slug: modders/scripting/reference/squirrel/movedigestarmy
titleCaseHeadings: false
---

A field army inside a character's movement range. One per character that commands a stack.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `army` | `Army?`<br />read-only | The army. |
| `moveCost` | `float`<br />read-only | What it costs to reach it, or to reach the cheapest tile next to it. |
| `ownFaction` | `bool`<br />read-only | Whether it is the same faction. |
| `strength` | `int`<br />read-only | Its total strength. |
| `turns` | `int`<br />read-only | How many turns to get there. 1 means this turn. |
