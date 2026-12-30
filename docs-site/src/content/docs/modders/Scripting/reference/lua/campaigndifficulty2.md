---
title: "campaignDifficulty2"
description: "The second campaign-difficulty modifier block."
slug: modders/scripting/reference/lua/campaigndifficulty2
titleCaseHeadings: false
---

The second campaign-difficulty modifier block. Same one-faction-turn write lifetime as `campaignDifficulty1` - see that type.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `brigandControllerTargetSettlements` | `bool`<br />read/write | Whether brigand stacks are allowed to attack the human player's settlements. Difficulty clears this below Extreme, so setting it true re-enables something the fairness pass switched off. |
| `dontAttackAiDefenders` | `bool`<br />read/write | The original game's veto on the AI attacking another AI's defended settlement. No longer used - difficulty biases what the AI wants rather than vetoing its decisions. |
| `experienceBonusAi` | `int`<br />read/write | Extra post-battle experience awards an AI unit gets - a rate, not a chevron count. 0 to 36; 36 already maxes a raw soldier in one battle. Applies to units that FOUGHT, not to units recruited. |
| `forceNavalInvasions` | `bool`<br />read/write | The original game's forced naval invasion. No longer used - difficulty biases what the AI wants rather than forcing its decisions. |
| `incomeBonusAi` | `int`<br />read/write | Flat per-turn florins each AI faction is handed. Any value, negative included (an income penalty). Scaled down above five regions, and paid in full plus 1000 to a faction flagged as needing special assistance. |
| `popGrowthBonusAi` | `int`<br />read/write | Flat growth pips the AI's settlements get; 1 pip = 0.5% population a turn. -200 to 25, the same interval the settlement clamps its own pip total to - this one is added after that clamp, so nothing downstream bounds it. |
| `publicOrderBonusAi` | `int`<br />read/write | Flat order pips the AI's settlements get; 1 pip = 5 order. Any value: the settlement clamps the pip sum afterwards. |
