---
title: "settlementRecruitmentPool"
description: "One banked recruitment pool entry."
slug: modders/scripting/reference/lua/settlementrecruitmentpool
titleCaseHeadings: false
---

One banked recruitment pool entry. `availablePool` writes through; `eduIndex` is the key and is refused.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `availablePool` | `float`<br />read/write | Units banked. Writable. |
| `eduIndex` | `int`<br />read-only | The unit type's index, in the numbering scripts use elsewhere. |

## Methods

### setAvailablePool

```
settlementRecruitmentPool:setAvailablePool(available: float) -> bool
```

Set the banked amount - the same write as assigning `availablePool`.

| Parameter | Type | Description |
| --- | --- | --- |
| `available` | `float` |  |

**Returns** `bool` — false for a stale settlement.
