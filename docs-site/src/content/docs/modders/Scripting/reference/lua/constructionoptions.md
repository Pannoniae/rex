---
title: "constructionOptions"
description: "What a settlement could start building now."
slug: modders/scripting/reference/lua/constructionoptions
titleCaseHeadings: false
---

What a settlement could start building now. Read-only: the three numbers are totals of a list rebuilt on demand from the building database.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `buildingNum` | `int`<br />read-only | How many options. |
| `totalCost` | `int`<br />read-only | Their costs summed. |
| `totalTime` | `int`<br />read-only | Their build times summed. |

## Methods

### getConstructionOption

```
constructionOptions:getConstructionOption(index: int) -> buildingInQueue?
```

One option, 0-based, with an `addBuildingToQueue()`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. buildingNum-1. |

**Returns** `buildingInQueue?` — nil when out of range.
