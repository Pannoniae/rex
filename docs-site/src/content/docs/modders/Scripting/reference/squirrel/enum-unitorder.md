---
title: "Enum.UnitOrder"
description: "The order a unit is currently executing."
slug: modders/scripting/reference/squirrel/enum-unitorder
titleCaseHeadings: false
---

The order a unit is currently executing. WARNING: every value from 10 up is shifted by one against our engine, which has an extra attack-move order.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `attackBuilding` | `int`<br />constant | Attacking a building. |
| `attackEngine` | `int`<br />constant | Attacking a siege engine. |
| `attackUnit` | `int`<br />constant | Attacking a unit. |
| `changeFormation` | `int`<br />constant | Changing formation. |
| `changeFormationClose` | `int`<br />constant | Closing up its formation. |
| `changeFormationWidth` | `int`<br />constant | Changing formation width. |
| `changeMeleeState` | `int`<br />constant | Changing melee state - guard mode on or off. |
| `changeSpeed` | `int`<br />constant | Changing between walk and run. |
| `collectEngine` | `int`<br />constant | Manning a siege engine. |
| `dropEngine` | `int`<br />constant | Abandoning a siege engine. |
| `feignRout` | `int`<br />constant | Feigning a rout. |
| `halt` | `int`<br />constant | Halting. |
| `hide` | `int`<br />constant | Hiding. |
| `idle` | `int`<br />constant | Idle. Never actually assigned to a unit; it exists so a script has a name for "no order". |
| `move` | `int`<br />constant | Moving to a position. |
| `moveIntoPlayableArea` | `int`<br />constant | Moving back inside the playable area. |
| `setupEngine` | `int`<br />constant | Setting up a siege engine. |
| `turn` | `int`<br />constant | Turning on the spot. |
| `useAbility` | `int`<br />constant | Using a special ability. |
| `withdraw` | `int`<br />constant | Withdrawing from the battlefield. |
