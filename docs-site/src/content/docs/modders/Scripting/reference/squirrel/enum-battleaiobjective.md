---
title: "Enum.BattleAiObjective"
description: "One concrete objective under the battle AI's plan."
slug: modders/scripting/reference/squirrel/enum-battleaiobjective
titleCaseHeadings: false
---

One concrete objective under the battle AI's plan. Several are live at once, each owning a detachment of units.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `ambush` | `int`<br />constant | Lie in ambush. |
| `assaultCrossing` | `int`<br />constant | Force a river crossing. |
| `attackEnemyBattleGroup` | `int`<br />constant | Attack a specific enemy battlegroup. |
| `attackModel` | `int`<br />constant | Attack a specific model on the map, such as a gate or a wall section. |
| `attackSettlement` | `int`<br />constant | Assault a settlement. |
| `bombard` | `int`<br />constant | Artillery only: bombard a target. |
| `defendCrossing` | `int`<br />constant | Deny a river crossing. |
| `defendLine` | `int`<br />constant | Hold a line. |
| `defendSettlement` | `int`<br />constant | Defend a settlement - one objective per settlement. |
| `defendTerrainArea` | `int`<br />constant | Hold an area of terrain. |
| `defendTerrainForest` | `int`<br />constant | Hold a forest. |
| `defendTerrainHill` | `int`<br />constant | Hold a hill line. |
| `invalid` | `int`<br />constant | No objective - the slot is empty. |
| `moveToPoint` | `int`<br />constant | Move to a point on the battle map. |
| `sallyOut` | `int`<br />constant | Sally out of a settlement. |
| `scout` | `int`<br />constant | Improve visibility of the enemy. |
| `skirmish` | `int`<br />constant | Harass a specific enemy battlegroup. |
| `supportDefendSettlement` | `int`<br />constant | Move reinforcements into a settlement being defended. |
| `withdraw` | `int`<br />constant | Move off the map. |
