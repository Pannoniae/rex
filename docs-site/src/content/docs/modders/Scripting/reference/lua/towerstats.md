---
title: "towerStats"
description: "One firing level of a tower or gatehouse."
slug: modders/scripting/reference/lua/towerstats
titleCaseHeadings: false
---

One firing level of a tower or gatehouse. Read-only snapshot. Medieval II only; every key reads 0 in Rome.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `fireAngle` | `float`<br />read-only | Stored as cos(radians(authored degrees)), not the authored degrees. |
| `fireRate` | `int`<br />read-only | Shots per firing cycle. |
| `fireRateFlaming` | `int`<br />read-only | Fire rate with flaming ammunition. |
| `slotPitchX` | `float`<br />read-only | Slot pitch x. |
| `slotPitchY` | `float`<br />read-only | Slot pitch y. |
| `slotYawX` | `float`<br />read-only | Slot yaw x. |
| `slotYawY` | `float`<br />read-only | Slot yaw y. |
| `stats` | `towerAttackStats`<br />read-only | What this level shoots with - the level's weapon block, as a read-only table. |
