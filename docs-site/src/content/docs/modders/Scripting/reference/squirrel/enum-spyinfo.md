---
title: "Enum.SpyInfo"
description: "Spying-visibility categories, shared by every class's infoVisibleTo(faction, category) - Settlement, Character, Fort, Building, Army and Unit."
slug: modders/scripting/reference/squirrel/enum-spyinfo
titleCaseHeadings: false
---

Spying-visibility categories, shared by every class's infoVisibleTo(faction, category) - Settlement, Character, Fort, Building, Army and Unit. Which categories apply to a target is data-driven; an inapplicable one reads false. House-only: EOP has no equivalent.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `armyLoyalty` | `int`<br />constant | An army's loyalty. |
| `card` | `int`<br />constant | The unit / settlement card. |
| `experience` | `int`<br />constant | Experience level. |
| `fatigue` | `int`<br />constant | Fatigue state. |
| `food` | `int`<br />constant | Food situation. |
| `health` | `int`<br />constant | Public health. |
| `income` | `int`<br />constant | Settlement income. |
| `numbers` | `int`<br />constant | Unit / soldier counts. |
| `plugIns` | `int`<br />constant | Port / fortification plug-in cards. |
| `population` | `int`<br />constant | Settlement population. |
| `publicOrder` | `int`<br />constant | Public order / loyalty (engine SHOW_POPULATION_LOYALTY). |
| `stats` | `int`<br />constant | Combat stats. |
| `status` | `int`<br />constant | General status. |
| `tradeButton` | `int`<br />constant | The trade-detail button. |
| `tradeIncome` | `int`<br />constant | Trade income. |
| `tradeResources` | `int`<br />constant | Traded resources. |
| `traits` | `int`<br />constant | Traits and ancillaries. |
| `type` | `int`<br />constant | The type name. |
| `upgrades` | `int`<br />constant | Weapon / armour upgrades. |
