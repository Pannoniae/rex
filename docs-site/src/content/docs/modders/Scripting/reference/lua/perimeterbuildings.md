---
title: "perimeterBuildings"
description: "One wall ring of a residence."
slug: modders/scripting/reference/lua/perimeterbuildings
titleCaseHeadings: false
---

One wall ring of a residence. A read-only table: `buildingCount`, a ONE-BASED array of its buildings, and `getBuilding(i)`. Built once per call from the ring as it stands. Medieval II only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildingCount` | `int`<br />read-only | How many buildings the ring has. |

## Methods

### getBuilding

```
perimeterBuildings:getBuilding(index: int) -> buildingBattle?
```

A building of the ring by index, 0-based - the same objects as the array part, which is 1-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. buildingCount-1. |

**Returns** `buildingBattle?` — nil when out of range.
