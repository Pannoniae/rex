---
title: "Enum.UnitBattleProperty"
description: "Toggleable per-unit battle behaviour."
slug: modders/scripting/reference/squirrel/enum-unitbattleproperty
titleCaseHeadings: false
---

Toggleable per-unit battle behaviour. A BIT MASK, not a sequence: combine with arithmetic addition or a bitwise or, and test with a bitwise and.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `fireAtWill` | `int`<br />constant | Fire at will: missile troops pick their own targets. |
| `guardMode` | `int`<br />constant | Guard mode: the unit holds its position instead of pursuing. |
| `skirmish` | `int`<br />constant | Skirmish mode: the unit backs away from approaching melee. |
