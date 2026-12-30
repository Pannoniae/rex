---
title: "Enum.BattleStatus"
description: "What a unit is doing right now, as BIT values for the unit.battleStatus mask - more than one is true at a time."
slug: modders/scripting/reference/squirrel/enum-battlestatus
titleCaseHeadings: false
---

What a unit is doing right now, as BIT values for the unit.battleStatus mask - more than one is true at a time. The native card does NOT draw them all: it keeps one changer for movement and one for everything else, and each shows a single icon that swaps to the next set bit every 3 seconds. A card drawn to match should cycle too.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiLinked` | `int`<br />constant | Handed to the battle AI. |
| `attackingMelee` | `int`<br />constant | In melee. |
| `attackingMissile` | `int`<br />constant | Shooting at something. |
| `berserk` | `int`<br />constant | Berserk. |
| `fightingToTheDeath` | `int`<br />constant | Will not rout. |
| `hasLadders` | `int`<br />constant | Carrying ladders. |
| `hasRam` | `int`<br />constant | Carrying a ram. |
| `hasSiegeTower` | `int`<br />constant | Carrying a siege tower. |
| `hiding` | `int`<br />constant | Hidden. |
| `infighting` | `int`<br />constant | Fighting among themselves. |
| `routing` | `int`<br />constant | Routing. |
| `running` | `int`<br />constant | Moving at running pace. |
| `runningAmok` | `int`<br />constant | Out of control - elephants and the like. |
| `sapping` | `int`<br />constant | Digging a sap. |
| `swimming` | `int`<br />constant | In deep water. |
| `underMissileAttack` | `int`<br />constant | Taking missile fire. |
| `walking` | `int`<br />constant | Moving at walking pace. |
| `wavering` | `int`<br />constant | About to rout. |
| `withdrawing` | `int`<br />constant | Leaving the battle. |
