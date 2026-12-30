---
title: "buildingsQueue"
description: "A settlement's construction queue."
slug: modders/scripting/reference/lua/buildingsqueue
titleCaseHeadings: false
---

A settlement's construction queue. Read-only: the length is a container length, add or remove an item instead.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `numBuildingsInQueue` | `int`<br />read-only | Items queued. |

## Methods

### getBuildingInQueue

```
buildingsQueue:getBuildingInQueue(position: int) -> buildingInQueue?
```

An item by position. ⚠ The position is 1-based AND indexes entry `position`, so position 1 is the SECOND item and position 0 reads nil. Kept for compatibility with scripts written against older versions.

| Parameter | Type | Description |
| --- | --- | --- |
| `position` | `int` | 1 .. numBuildingsInQueue-1. |

**Returns** `buildingInQueue?` — nil when out of range.
