---
title: "campaignDifficulty1"
description: "The first campaign-difficulty modifier block."
slug: modders/scripting/reference/lua/campaigndifficulty1
titleCaseHeadings: false
---

The first campaign-difficulty modifier block. Writable, but ⚠ ONE FACTION TURN AT A TIME: the campaign difficulty re-derives every field here at the start of every faction's turn. A write is live immediately and holds until the next faction acts, so set these from a faction-turn-start handler, not once at load.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `aiHireMercenaries` | `bool`<br />read/write | Whether the AI is allowed to hire mercenaries at the current difficulty. |
| `brigandChanceAi` | `float`<br />read/write | Multiplier on brigand spawn frequency in AI territory. Must be >= 0. The prologue overrides it with a flat 0.33. |
| `brigandChancePlayer` | `float`<br />read/write | Multiplier on brigand spawn frequency in the human player's territory. Must be >= 0. Difficulty itself leaves this at 1.0 below Extreme, so raising it re-enables something the fairness pass switched off. |
| `farmingIncomeModifierPlayer` | `float`<br />read/write | Multiplier on the HUMAN player's farming income. Must be >= 0; same story as the tax field above. |
| `incomeModifierAi` | `float`<br />read/write | Multiplier on AI income at the current difficulty. Must be >= 0. It multiplies the always-on 1.1 AI baseline rather than replacing it, so 1.0 means "no boost on top", not "no AI advantage". |
| `maxPlayerPeaceTurns` | `int`<br />read/write | The original game's "force the AI to declare war after N turns of peace with the player". No longer used: difficulty biases what the AI wants, it never overrides what it is allowed to decide. |
| `orderFromGrowth` | `int`<br />read/write | The original game's public-order penalty scaled off settlement growth. No longer used - growth feeds order through the settlement's own model and difficulty does not touch it. |
| `playerRegionValueModifier` | `float`<br />read/write | How much more the AI values a region the human player owns when it picks targets. Must be >= 0; it scales the region's desire, so 1.0 is neutral and below 1.0 steers the AI away from the player. |
| `taxIncomeModifierPlayer` | `float`<br />read/write | Multiplier on the HUMAN player's tax income. Must be >= 0. Difficulty leaves it at 1.0 on every level - that is a ruling about the difficulty table, not about this field, so a script may still scale the player's take. |
