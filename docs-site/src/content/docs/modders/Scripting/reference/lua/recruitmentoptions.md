---
title: "recruitmentOptions"
description: "What a settlement could recruit now."
slug: modders/scripting/reference/lua/recruitmentoptions
titleCaseHeadings: false
---

What a settlement could recruit now. Read-only: the three numbers are totals of a list rebuilt on demand from the unit database.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `totalCost` | `int`<br />read-only | Their costs summed. |
| `totalTime` | `int`<br />read-only | Their recruit times summed. |
| `unitNum` | `int`<br />read-only | How many options. |

## Methods

### getRecruitmentOption

```
recruitmentOptions:getRecruitmentOption(index: int) -> unitInQueue?
```

One option, 0-based, with an `addUnitToQueue()`.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitNum-1. |

**Returns** `unitInQueue?` — nil when out of range.
