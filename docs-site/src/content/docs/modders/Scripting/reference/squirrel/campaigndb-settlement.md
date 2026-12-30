---
title: "campaignDb.settlement"
description: "Settlement rules from descr_campaign_db."
slug: modders/scripting/reference/squirrel/campaigndb-settlement
titleCaseHeadings: false
---

Settlement rules from descr_campaign_db. Values are live and are not saved; re-apply them after loading a campaign.

## Functions

### canBuildForts

```
campaignDb.settlement.canBuildForts() -> bool
```

Whether the native field-construction panel offers forts.

**Returns** `bool` — The current value.

### setCanBuildForts

```
campaignDb.settlement.setCanBuildForts(value: bool) -> bool
```

Show or hide forts in the native field-construction panel. The next time the panel is opened it is rebuilt from this value.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setFortConstructionCost

```
campaignDb.settlement.setFortConstructionCost(baseCost: int, costPerExistingFort: int) -> bool
```

Set native fort prices to baseCost + costPerExistingFort * all forts in the target region. Absolute gold, unaffected by building-cost scaling. Applies to display, affordability, charging and AI budgets, in both games. Pass -1 as baseCost to restore culture pricing. Live and not saved: the override is reset to culture pricing for every campaign that starts or loads, so reapply it after each load.

| Parameter | Type | Description |
| --- | --- | --- |
| `baseCost` | `int` | Base price, or -1 for culture pricing. |
| `costPerExistingFort` | `int` | Nonnegative surcharge per existing fort. |

**Returns** `bool` — False for invalid values; the previous rule is retained.
