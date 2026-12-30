---
title: "Enum.BattleType"
description: "The kind of engagement a battle is."
slug: modders/scripting/reference/squirrel/enum-battletype
titleCaseHeadings: false
---

The kind of engagement a battle is. The engine calls this the conflict type and has four more values past the ones EOP names, for conflicts that are reported to the strategy map but never generate a battle.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambushFail` | `int`<br />constant | An ambush that was spotted. |
| `ambushSuccess` | `int`<br />constant | An ambush that was sprung successfully. |
| `meetEnemy` | `int`<br />constant | A meeting engagement. |
| `naval` | `int`<br />constant | A naval battle. |
| `open` | `int`<br />constant | An ordinary field battle. |
| `sally` | `int`<br />constant | A sally out of a besieged settlement. |
| `siege` | `int`<br />constant | A settlement assault. |
| `withdrawal` | `int`<br />constant | A withdrawal. |
