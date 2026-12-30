---
title: "settlementStats"
description: "A settlement's growth, order and money breakdown - 53 numbers."
slug: modders/scripting/reference/lua/settlementstats
titleCaseHeadings: false
---

A settlement's growth, order and money breakdown - 53 numbers. A SNAPSHOT the engine recomputes every turn: every write is refused with a diagnostic naming the key, except `population` on `settlementStruct.settlementStats` (not on `settlementStatsLastTurn`, which is history). `pairs()` over it yields nothing - it is a proxy - so index it by name.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AdminIncome` | `int`<br />read-only | Income from administration. |
| `BuildingsIncome` | `int`<br />read-only | Income from buildings. |
| `ConstructionExpense` | `int`<br />read-only | Spent on construction. |
| `CorruptionExpense` | `int`<br />read-only | Lost to corruption. |
| `DemolitionIncome` | `int`<br />read-only | Income from demolishing buildings. |
| `DevastationExpense` | `int`<br />read-only | Lost to devastation. |
| `DiplomaticExpense` | `int`<br />read-only | Spent on diplomacy. |
| `DiplomaticIncome` | `int`<br />read-only | Income from diplomacy. |
| `EntertainmentExpense` | `int`<br />read-only | Spent on entertainment. |
| `FarmsIncome` | `int`<br />read-only | Income from farms. |
| `LootingIncome` | `int`<br />read-only | Income from looting. |
| `majorityReligionID` | `int`<br />read-only | The majority religion's id, or -1. |
| `MiningIncome` | `int`<br />read-only | Income from mines. |
| `PopGrowthBaseFarm` | `float`<br />read-only | Growth from the base farm level. |
| `PopGrowthBuildings` | `float`<br />read-only | Growth from other buildings. |
| `PopGrowthEntertainment` | `float`<br />read-only | Growth from entertainment. Medieval II only. |
| `PopGrowthFarms` | `float`<br />read-only | Growth from farm buildings. |
| `PopGrowthGovernorInfluence` | `float`<br />read-only | Growth from the governor's influence. Medieval II only. |
| `PopGrowthHealth` | `float`<br />read-only | Growth from health buildings. |
| `PopGrowthPlague` | `float`<br />read-only | Growth lost to plague (negative). |
| `PopGrowthSqualor` | `float`<br />read-only | Growth lost to squalor (negative). |
| `PopGrowthTaxBonus` | `float`<br />read-only | Growth from a low tax rate. |
| `PopGrowthTaxPenalty` | `float`<br />read-only | Growth lost to a high tax rate (negative). |
| `PopGrowthTrade` | `float`<br />read-only | Growth from trade. Medieval II only. |
| `population` | `int`<br />read/write | The population. The one key whose write is performed - on `settlementStats` only, and it is the same write as `settlementStruct.populationSize`. |
| `PublicOrder` | `int`<br />read-only | The resulting public order, percent. |
| `PublicOrderBesieged` | `float`<br />read-only | Order lost while besieged (negative). |
| `PublicOrderBlockaded` | `float`<br />read-only | Order lost while blockaded (negative). |
| `PublicOrderBuildingsEntertainment` | `float`<br />read-only | Order from entertainment buildings. |
| `PublicOrderCulturalUnrest` | `float`<br />read-only | Order lost to religious unrest (Medieval II) or the culture penalty (Rome). |
| `PublicOrderDistanceToCapital` | `float`<br />read-only | Order lost to distance from the capital (negative). |
| `PublicOrderEntertainment` | `float`<br />read-only | Order from entertainment events. |
| `PublicOrderExcommunication` | `float`<br />read-only | Order lost to excommunication (negative). Medieval II only. |
| `PublicOrderFear` | `float`<br />read-only | Order from the governor's dread. Medieval II only. |
| `PublicOrderGarrison` | `float`<br />read-only | Order from the garrison. |
| `PublicOrderGlory` | `float`<br />read-only | Order from glory. Medieval II only. |
| `PublicOrderGovernorInfluence` | `float`<br />read-only | Order from the governor's influence. |
| `PublicOrderHealth` | `float`<br />read-only | Order from health. |
| `PublicOrderLaw` | `float`<br />read-only | Order from law buildings and the governor's law. |
| `PublicOrderNoGovernance` | `float`<br />read-only | Order lost for having no governor (negative). |
| `PublicOrderPopulationBoom` | `float`<br />read-only | Order from a population boom. |
| `PublicOrderReligiousOrder` | `float`<br />read-only | Order from religious buildings. Medieval II only. |
| `PublicOrderSqualor` | `float`<br />read-only | Order lost to squalor (negative). |
| `PublicOrderTaxBonus` | `float`<br />read-only | Order from a low tax rate. |
| `PublicOrderTaxPenalty` | `float`<br />read-only | Order lost to a high tax rate (negative). |
| `PublicOrderTriumph` | `float`<br />read-only | Order from a recent triumph. |
| `PublicOrderUnrest` | `float`<br />read-only | Order lost to unrest (negative). |
| `RecruitmentExpense` | `int`<br />read-only | Spent on recruitment. |
| `TaxesIncome` | `int`<br />read-only | Income from taxes. |
| `TotalIncomeWithoutAdmin` | `int`<br />read-only | Income before the administration share. |
| `TradeIncome` | `int`<br />read-only | Income from trade. |
| `upkeepExpense` | `int`<br />read-only | Spent on unit upkeep. |
| `wagesExpense` | `int`<br />read-only | Spent on wages. |
