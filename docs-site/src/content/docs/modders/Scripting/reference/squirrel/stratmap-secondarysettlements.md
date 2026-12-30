---
title: "stratMap.secondarySettlements"
description: "How much economy a SECONDARY settlement - one that is not the main settlement of its region - gives its owner."
slug: modders/scripting/reference/squirrel/stratmap-secondarysettlements
titleCaseHeadings: false
---

How much economy a SECONDARY settlement - one that is not the main settlement of its region - gives its owner. Its farm, trade and mining income, its devastation expense and its population growth are all scaled by how its owner stands with the REGION's owner; these ten numbers are that scale. Taxes are deliberately not scaled: a garrisoned foreign town still collects them in full. The defaults match M2TWEOP's, so an unscripted campaign behaves as EOP did. In Medieval II the growth multiplier scales three population pips (farming level, farms built and trade); Rome has no trade population factor, so there it scales two. NOT SAVED - re-apply from a load handler.

## Functions

### growthAlliedOffset

```
stratMap.secondarySettlements.growthAlliedOffset() -> float
```

Added to `growthBase` when the two factions are ALLIED. Default 0.40.

**Returns** `float` — The current value.

### growthBase

```
stratMap.secondarySettlements.growthBase() -> float
```

Population-growth multiplier when the owner is NOT the region owner, before the diplomatic offsets. Default 0.25.

**Returns** `float` — The current value.

### growthNeutralOffset

```
stratMap.secondarySettlements.growthNeutralOffset() -> float
```

Added to `growthBase` when the two factions are neither allied nor at war. Default 0.20.

**Returns** `float` — The current value.

### growthOwnFaction

```
stratMap.secondarySettlements.growthOwnFaction() -> float
```

Population-growth multiplier when the owner IS the region owner. Replaces the base outright. Default 0.75.

**Returns** `float` — The current value.

### growthTradeRightsOffset

```
stratMap.secondarySettlements.growthTradeRightsOffset() -> float
```

The growth half of the trade-rights offset. Default 0.15.

**Returns** `float` — The current value.

### incomeAlliedOffset

```
stratMap.secondarySettlements.incomeAlliedOffset() -> float
```

Added to `incomeBase` when the two factions are ALLIED. Default 0.30.

**Returns** `float` — The current value.

### incomeBase

```
stratMap.secondarySettlements.incomeBase() -> float
```

Income multiplier when the owner is NOT the region owner, before the diplomatic offsets. Default 0.0.

**Returns** `float` — The current value.

### incomeNeutralOffset

```
stratMap.secondarySettlements.incomeNeutralOffset() -> float
```

Added to `incomeBase` when the two factions are neither allied nor at war. Default 0.15.

**Returns** `float` — The current value.

### incomeOwnFaction

```
stratMap.secondarySettlements.incomeOwnFaction() -> float
```

Income multiplier when the owner IS the region owner - a second town in your own province. Replaces the base outright; the offsets do not apply. Default 0.75.

**Returns** `float` — The current value.

### incomeTradeRightsOffset

```
stratMap.secondarySettlements.incomeTradeRightsOffset() -> float
```

Added on top when the two factions have TRADE RIGHTS, in any stance - it stacks with the allied or neutral offset. Default 0.30.

**Returns** `float` — The current value.

### setGrowthAlliedOffset

```
stratMap.secondarySettlements.setGrowthAlliedOffset(value: float) -> bool
```

Set the allied growth offset. May be negative.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.

### setGrowthBase

```
stratMap.secondarySettlements.setGrowthBase(value: float) -> bool
```

Set the foreign-owner growth multiplier. Must be >= 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value, 0 or more. |

**Returns** `bool` — True when the write happened.

### setGrowthNeutralOffset

```
stratMap.secondarySettlements.setGrowthNeutralOffset(value: float) -> bool
```

Set the neutral growth offset. May be negative.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.

### setGrowthOwnFaction

```
stratMap.secondarySettlements.setGrowthOwnFaction(value: float) -> bool
```

Set the same-owner growth multiplier. Must be >= 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value, 0 or more. |

**Returns** `bool` — True when the write happened.

### setGrowthTradeRightsOffset

```
stratMap.secondarySettlements.setGrowthTradeRightsOffset(value: float) -> bool
```

Set the trade-rights growth offset. May be negative.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.

### setIncomeAlliedOffset

```
stratMap.secondarySettlements.setIncomeAlliedOffset(value: float) -> bool
```

Set the allied income offset. Additive, so a negative value is accepted and means an allied enclave earns less than the base.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.

### setIncomeBase

```
stratMap.secondarySettlements.setIncomeBase(value: float) -> bool
```

Set the foreign-owner income multiplier. Must be >= 0 - it is the multiplier itself, not an offset.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value, 0 or more. |

**Returns** `bool` — True when the write happened.

### setIncomeNeutralOffset

```
stratMap.secondarySettlements.setIncomeNeutralOffset(value: float) -> bool
```

Set the neutral income offset. May be negative - that is the hostile-but-not-at-war penalty.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.

### setIncomeOwnFaction

```
stratMap.secondarySettlements.setIncomeOwnFaction(value: float) -> bool
```

Set the same-owner income multiplier. Must be >= 0.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value, 0 or more. |

**Returns** `bool` — True when the write happened.

### setIncomeTradeRightsOffset

```
stratMap.secondarySettlements.setIncomeTradeRightsOffset(value: float) -> bool
```

Set the trade-rights income offset. May be negative.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value; may be negative. |

**Returns** `bool` — True when the write happened.
