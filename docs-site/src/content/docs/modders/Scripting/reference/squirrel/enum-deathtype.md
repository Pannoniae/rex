---
title: "Enum.DeathType"
description: "How a character left the game."
slug: modders/scripting/reference/squirrel/enum-deathtype
titleCaseHeadings: false
---

How a character left the game. Also covers removals that are not deaths.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `acquired` | `int`<br />constant | A merchant removed because a rival acquired him - not a death. |
| `alive` | `int`<br />constant | Not dead - the character is still in play. |
| `assassinated` | `int`<br />constant | Killed by an assassin. |
| `bribed` | `int`<br />constant | Removed by a successful bribe - not a death. |
| `captainRemoval` | `int`<br />constant | Removed because the captain was no longer needed - not a death. |
| `denounced` | `int`<br />constant | Denounced - not a death. |
| `diedInBattle` | `int`<br />constant | Killed in battle. |
| `diedInDisaster` | `int`<br />constant | Killed by a disaster event. |
| `diedNatural` | `int`<br />constant | Died of old age or natural causes. |
| `disbanded` | `int`<br />constant | Disbanded - not a death. |
| `disgraced` | `int`<br />constant | Removed in disgrace - not a death. |
| `executed` | `int`<br />constant | Executed. |
| `executedPrisoner` | `int`<br />constant | Executed while a prisoner. |
| `incompatibleFaction` | `int`<br />constant | Removed because the character's faction no longer exists - not a death. |
| `married` | `int`<br />constant | A princess removed because she married - not a death. |
| `plague` | `int`<br />constant | Died of the plague. |
| `poisoned` | `int`<br />constant | Poisoned. |
| `removedForRetraining` | `int`<br />constant | Removed while retraining - not a death. |
| `retired` | `int`<br />constant | Retired - not a death. |
| `starvation` | `int`<br />constant | Starved, typically in a besieged settlement. |
| `sunk` | `int`<br />constant | Went down with a sunk ship. |
