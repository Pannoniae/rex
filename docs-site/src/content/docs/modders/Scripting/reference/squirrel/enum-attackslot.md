---
title: "Enum.AttackSlot"
description: "Which weapon block a unit type's attack stats are read from."
slug: modders/scripting/reference/squirrel/enum-attackslot
titleCaseHeadings: false
---

Which weapon block a unit type's attack stats are read from.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `animal` | `int`<br />constant | The animal's attack, for a handler unit. |
| `engine` | `int`<br />constant | The siege engine's own weapon. |
| `engineSecondary` | `int`<br />constant | The engine's secondary weapon. Medieval only - reads null on Rome. |
| `mount` | `int`<br />constant | The mount's attack, for a mount that fights in its own right. |
| `primary` | `int`<br />constant | The soldier's primary weapon. |
| `secondary` | `int`<br />constant | The soldier's secondary weapon. |
