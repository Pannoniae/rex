---
title: "battleBuildingStats"
description: "A battle building's descr_walls record."
slug: modders/scripting/reference/lua/battlebuildingstats
titleCaseHeadings: false
---

A battle building's descr_walls record. A read-only table carrying the record's own keys AND the level 0 `towerStats` keys, because this name has always served the tower's firing statistics as well as the record. Kept for compatibility with scripts written against older versions.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `controlAreaRadius` | `float`<br />read-only | The SQUARE of the control radius, as the engine stores it. |
| `fireAngle` | `float`<br />read-only | Level 0: see `towerStats.fireAngle`. |
| `fireRate` | `int`<br />read-only | Level 0: see `towerStats`. |
| `fireRateFlaming` | `int`<br />read-only | Level 0: see `towerStats`. |
| `flammability` | `int`<br />read-only | How readily it catches fire. |
| `health` | `int`<br />read-only | Hit points when intact. |
| `healthExcluded` | `bool`<br />read-only | Whether it is left out of the settlement's damage tally. |
| `impactDamage` | `int`<br />read-only | Damage dealt to things it falls on. |
| `isSelectable` | `bool`<br />read-only | Whether the player can select it. |
| `manned` | `bool`<br />read-only | Whether soldiers can occupy it. |
| `name` | `string`<br />read-only | The record's name in descr_walls. |
| `slotPitchX` | `float`<br />read-only | Level 0: see `towerStats`. |
| `slotPitchY` | `float`<br />read-only | Level 0: see `towerStats`. |
| `slotYawX` | `float`<br />read-only | Level 0: see `towerStats`. |
| `slotYawY` | `float`<br />read-only | Level 0: see `towerStats`. |
| `stats` | `towerAttackStats`<br />read-only | Level 0's weapon block: see `towerStats.stats`. Every key reads 0 or false in Rome. |
| `towerStatsCount` | `int`<br />read-only | How many firing levels `getTowerStats` will index. |

## Methods

### getTowerStats

```
battleBuildingStats:getTowerStats(index: int) -> towerStats?
```

The firing statistics of one level, 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. towerStatsCount-1. |

**Returns** `towerStats?` — nil when out of range.
