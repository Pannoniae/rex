---
title: "MoveDigestCharacter"
description: "A character inside another character's movement range."
slug: modders/scripting/reference/squirrel/movedigestcharacter
titleCaseHeadings: false
---

A character inside another character's movement range.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `character` | `Character?`<br />read-only | The character found. |
| `moveCost` | `float`<br />read-only | What it costs to reach it, or to reach the cheapest tile next to it - a hostile stack's tile is one the flood cannot enter. |
| `ownFaction` | `bool`<br />read-only | Whether it is the same faction. |
| `strength` | `int`<br />read-only | The strength of the stack it COMMANDS, 0 for an agent or for a general merely travelling with someone else's army. |
| `turns` | `int`<br />read-only | How many turns to get there. 1 means this turn. |
