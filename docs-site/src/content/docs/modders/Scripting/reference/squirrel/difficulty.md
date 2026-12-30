---
title: "difficulty"
description: "What the campaign difficulty currently does."
slug: modders/scripting/reference/squirrel/difficulty
titleCaseHeadings: false
---

What the campaign difficulty currently does. ⚠ DERIVED, not stored: AI_CHEAT_MANAGER recomputes the whole block from the difficulty level at the start of every faction's turn, so every setter here refuses and says so. Read it to find out what the AI is getting; change it by changing the difficulty.

## Functions

### aiHireMercenaries

```
difficulty.aiHireMercenaries() -> bool
```

Whether the AI is allowed to hire mercenaries at the current difficulty.

**Returns** `bool` — The current value.

### brigandChanceAi

```
difficulty.brigandChanceAi() -> float
```

Multiplier on brigand spawn frequency in AI territory. Must be >= 0. The prologue overrides it with a flat 0.33.

**Returns** `float` — The current value.

### brigandChancePlayer

```
difficulty.brigandChancePlayer() -> float
```

Multiplier on brigand spawn frequency in the human player's territory. Must be >= 0. Difficulty itself leaves this at 1.0 below Extreme, so raising it re-enables something the fairness pass switched off.

**Returns** `float` — The current value.

### brigandControllerTargetSettlements

```
difficulty.brigandControllerTargetSettlements() -> bool
```

Whether brigand stacks are allowed to attack the human player's settlements. Difficulty clears this below Extreme, so setting it true re-enables something the fairness pass switched off.

**Returns** `bool` — The current value.

### dontAttackAiDefenders

```
difficulty.dontAttackAiDefenders() -> bool
```

The original game's veto on the AI attacking another AI's defended settlement. No longer used - difficulty biases what the AI wants rather than vetoing its decisions.

**Returns** `bool` — The current value.

### experienceBonusAi

```
difficulty.experienceBonusAi() -> int
```

Extra post-battle experience awards an AI unit gets - a rate, not a chevron count. 0 to 36; 36 already maxes a raw soldier in one battle. Applies to units that FOUGHT, not to units recruited.

**Returns** `int` — The current value.

### farmingIncomeModifierPlayer

```
difficulty.farmingIncomeModifierPlayer() -> float
```

Multiplier on the HUMAN player's farming income. Must be >= 0; same story as the tax field above.

**Returns** `float` — The current value.

### forceNavalInvasions

```
difficulty.forceNavalInvasions() -> bool
```

The original game's forced naval invasion. No longer used - difficulty biases what the AI wants rather than forcing its decisions.

**Returns** `bool` — The current value.

### incomeBonusAi

```
difficulty.incomeBonusAi() -> int
```

Flat per-turn florins each AI faction is handed. Any value, negative included (an income penalty). Scaled down above five regions, and paid in full plus 1000 to a faction flagged as needing special assistance.

**Returns** `int` — The current value.

### incomeModifierAi

```
difficulty.incomeModifierAi() -> float
```

Multiplier on AI income at the current difficulty. Must be >= 0. It multiplies the always-on 1.1 AI baseline rather than replacing it, so 1.0 means "no boost on top", not "no AI advantage".

**Returns** `float` — The current value.

### maxPlayerPeaceTurns

```
difficulty.maxPlayerPeaceTurns() -> int
```

The original game's "force the AI to declare war after N turns of peace with the player". No longer used: difficulty biases what the AI wants, it never overrides what it is allowed to decide.

**Returns** `int` — The current value.

### orderFromGrowth

```
difficulty.orderFromGrowth() -> int
```

The original game's public-order penalty scaled off settlement growth. No longer used - growth feeds order through the settlement's own model and difficulty does not touch it.

**Returns** `int` — The current value.

### playerRegionValueModifier

```
difficulty.playerRegionValueModifier() -> float
```

How much more the AI values a region the human player owns when it picks targets. Must be >= 0; it scales the region's desire, so 1.0 is neutral and below 1.0 steers the AI away from the player.

**Returns** `float` — The current value.

### popGrowthBonusAi

```
difficulty.popGrowthBonusAi() -> int
```

Flat growth pips the AI's settlements get; 1 pip = 0.5% population a turn. -200 to 25, the same interval the settlement clamps its own pip total to - this one is added after that clamp, so nothing downstream bounds it.

**Returns** `int` — The current value.

### publicOrderBonusAi

```
difficulty.publicOrderBonusAi() -> int
```

Flat order pips the AI's settlements get; 1 pip = 5 order. Any value: the settlement clamps the pip sum afterwards.

**Returns** `int` — The current value.

### setAiHireMercenaries

```
difficulty.setAiHireMercenaries(value: bool) -> bool
```

Whether the AI is allowed to hire mercenaries at the current difficulty.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setBrigandChanceAi

```
difficulty.setBrigandChanceAi(value: float) -> bool
```

Multiplier on brigand spawn frequency in AI territory. Must be >= 0. The prologue overrides it with a flat 0.33.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setBrigandChancePlayer

```
difficulty.setBrigandChancePlayer(value: float) -> bool
```

Multiplier on brigand spawn frequency in the human player's territory. Must be >= 0. Difficulty itself leaves this at 1.0 below Extreme, so raising it re-enables something the fairness pass switched off.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setBrigandControllerTargetSettlements

```
difficulty.setBrigandControllerTargetSettlements(value: bool) -> bool
```

Whether brigand stacks are allowed to attack the human player's settlements. Difficulty clears this below Extreme, so setting it true re-enables something the fairness pass switched off.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setDontAttackAiDefenders

```
difficulty.setDontAttackAiDefenders(value: bool) -> bool
```

The original game's veto on the AI attacking another AI's defended settlement. No longer used - difficulty biases what the AI wants rather than vetoing its decisions.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setExperienceBonusAi

```
difficulty.setExperienceBonusAi(value: int) -> bool
```

Extra post-battle experience awards an AI unit gets - a rate, not a chevron count. 0 to 36; 36 already maxes a raw soldier in one battle. Applies to units that FOUGHT, not to units recruited.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setFarmingIncomeModifierPlayer

```
difficulty.setFarmingIncomeModifierPlayer(value: float) -> bool
```

Multiplier on the HUMAN player's farming income. Must be >= 0; same story as the tax field above.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setForceNavalInvasions

```
difficulty.setForceNavalInvasions(value: bool) -> bool
```

The original game's forced naval invasion. No longer used - difficulty biases what the AI wants rather than forcing its decisions.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `bool` | New value. |

**Returns** `bool` — True when the write happened.

### setIncomeBonusAi

```
difficulty.setIncomeBonusAi(value: int) -> bool
```

Flat per-turn florins each AI faction is handed. Any value, negative included (an income penalty). Scaled down above five regions, and paid in full plus 1000 to a faction flagged as needing special assistance.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setIncomeModifierAi

```
difficulty.setIncomeModifierAi(value: float) -> bool
```

Multiplier on AI income at the current difficulty. Must be >= 0. It multiplies the always-on 1.1 AI baseline rather than replacing it, so 1.0 means "no boost on top", not "no AI advantage".

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setMaxPlayerPeaceTurns

```
difficulty.setMaxPlayerPeaceTurns(value: int) -> bool
```

The original game's "force the AI to declare war after N turns of peace with the player". No longer used: difficulty biases what the AI wants, it never overrides what it is allowed to decide.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setOrderFromGrowth

```
difficulty.setOrderFromGrowth(value: int) -> bool
```

The original game's public-order penalty scaled off settlement growth. No longer used - growth feeds order through the settlement's own model and difficulty does not touch it.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setPlayerRegionValueModifier

```
difficulty.setPlayerRegionValueModifier(value: float) -> bool
```

How much more the AI values a region the human player owns when it picks targets. Must be >= 0; it scales the region's desire, so 1.0 is neutral and below 1.0 steers the AI away from the player.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### setPopGrowthBonusAi

```
difficulty.setPopGrowthBonusAi(value: int) -> bool
```

Flat growth pips the AI's settlements get; 1 pip = 0.5% population a turn. -200 to 25, the same interval the settlement clamps its own pip total to - this one is added after that clamp, so nothing downstream bounds it.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setPublicOrderBonusAi

```
difficulty.setPublicOrderBonusAi(value: int) -> bool
```

Flat order pips the AI's settlements get; 1 pip = 5 order. Any value: the settlement clamps the pip sum afterwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `int` | New value. |

**Returns** `bool` — True when the write happened.

### setTaxIncomeModifierPlayer

```
difficulty.setTaxIncomeModifierPlayer(value: float) -> bool
```

Multiplier on the HUMAN player's tax income. Must be >= 0. Difficulty leaves it at 1.0 on every level - that is a ruling about the difficulty table, not about this field, so a script may still scale the player's take.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `float` | New value. |

**Returns** `bool` — True when the write happened.

### taxIncomeModifierPlayer

```
difficulty.taxIncomeModifierPlayer() -> float
```

Multiplier on the HUMAN player's tax income. Must be >= 0. Difficulty leaves it at 1.0 on every level - that is a ruling about the difficulty table, not about this field, so a script may still scale the player's take.

**Returns** `float` — The current value.
