---
title: "Enum.BuildingCapability"
description: "The effects a building can grant, as spelled in export_descr_buildings."
slug: modders/scripting/reference/squirrel/enum-buildingcapability
titleCaseHeadings: false
---

The effects a building can grant, as spelled in `export_descr_buildings`. Indexes the engine's CAPABILITY_TYPE table.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `amplifyReligionLevel` (M2EX only) | `int`<br />constant | Multiplier applied to the region's total religion level. |
| `archerBonus` (M2EX only) | `int`<br />constant | Experience granted to archers recruited here. |
| `armour` | `int`<br />constant | Armour upgrade level granted to units recruited here. |
| `buildingIncomeBonus` (M2EX only) | `int`<br />constant | % scale on income_bonus (flat building income). |
| `buildingUpkeep` (M2EX only) | `int`<br />constant | Additive building maintenance per turn. |
| `buildingUpkeepBonus` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusDefensive` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusGuild` (M2EX only) | `int`<br />constant | Signed percentage of guild building upkeep. |
| `buildingUpkeepBonusMilitary` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusOther` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusReligious` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusStone` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `buildingUpkeepBonusWooden` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `cavalryBonus` (M2EX only) | `int`<br />constant | Experience granted to cavalry recruited here. |
| `constructionCostBonusDefensive` | `int`<br />constant | Percentage discount on defensive building construction. |
| `constructionCostBonusMilitary` | `int`<br />constant | Percentage discount on military building construction. |
| `constructionCostBonusOther` | `int`<br />constant | Percentage discount on all other building construction. |
| `constructionCostBonusReligious` | `int`<br />constant | Percentage discount on religious building construction. |
| `constructionCostBonusStone` (M2EX only) | `int`<br />constant | Percentage discount on stone building construction. |
| `constructionCostBonusWooden` (M2EX only) | `int`<br />constant | Percentage discount on wooden building construction. |
| `constructionTimeBonus` | `int`<br />constant | % faster, applies to ALL buildings (unified counterpart to the per-classification % set). |
| `constructionTimeBonusDefensive` | `int`<br />constant | Percentage reduction in defensive building construction time. |
| `constructionTimeBonusMilitary` | `int`<br />constant | Percentage reduction in military building construction time. |
| `constructionTimeBonusOther` | `int`<br />constant | Percentage reduction in all other building construction time. |
| `constructionTimeBonusReligious` | `int`<br />constant | Percentage reduction in religious building construction time. |
| `constructionTimeBonusStone` (M2EX only) | `int`<br />constant | Percentage reduction in stone building construction time. |
| `constructionTimeBonusWooden` (M2EX only) | `int`<br />constant | Percentage reduction in wooden building construction time. |
| `constructionTurnReduction` | `int`<br />constant | Flat -N turns, applies to ALL buildings. |
| `constructionTurnReductionDefensive` | `int`<br />constant | Construction turn reduction defensive. |
| `constructionTurnReductionMilitary` | `int`<br />constant | Construction turn reduction military. |
| `constructionTurnReductionOther` | `int`<br />constant | Construction turn reduction other. |
| `constructionTurnReductionReligious` | `int`<br />constant | Construction turn reduction religious. |
| `constructionTurnReductionStone` (M2EX only) | `int`<br />constant | Construction turn reduction stone. |
| `constructionTurnReductionWooden` (M2EX only) | `int`<br />constant | Construction turn reduction wooden. |
| `corruptionBonus` | `int`<br />constant | Reduces corruption % (positive = less corruption). |
| `distanceCapitalBonus` | `int`<br />constant | Reduces effective distance-to-capital (order + corruption). |
| `farmIncomeBonus` | `int`<br />constant | % scale on SIF_FARMS, no pop-growth coupling. |
| `farmingLevel` | `int`<br />constant | Farming level; scales the region's food production. |
| `fireRisk` | `int`<br />constant | Modifier to the settlement's fire risk. |
| `foodReserves` | `int`<br />constant | Flat +N turns to siege endurance. |
| `freeUpkeep` | `int`<br />constant | Number of units the settlement supports at no upkeep cost. |
| `freeUpkeepAnimal` | `int`<br />constant | UC_HANDLER free upkeep. |
| `freeUpkeepCavalry` | `int`<br />constant | UC_CAVALRY only. |
| `freeUpkeepInfantry` | `int`<br />constant | UC_INFANTRY only. |
| `freeUpkeepSiege` | `int`<br />constant | UC_SIEGE only. |
| `gateDefences` | `int`<br />constant | Defensive strength of the gatehouse. |
| `gateStrength` | `int`<br />constant | Hit points of the settlement's gates. |
| `gunBonus` (M2EX only) | `int`<br />constant | Experience granted to gunpowder units recruited here. |
| `happinessBonus` | `int`<br />constant | Flat public-order bonus from happiness. |
| `heavyCavalryBonus` (M2EX only) | `int`<br />constant | Experience granted to heavy cavalry recruited here. |
| `incomeBonus` (M2EX only) | `int`<br />constant | Flat income the building generates each turn. |
| `incRecruitLimitBonus` | `int`<br />constant | Flat +N to recruit pool max cap. |
| `incRecruitPoolBonus` | `int`<br />constant | % bonus to recruit pool replenishment rate. |
| `incRecruitPoolBonusAnimal` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusArtillery` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusCavalry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusHeavyInfantry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusLightInfantry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusMissile` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusMonster` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `incRecruitPoolBonusNaval` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `lawBonus` | `int`<br />constant | Flat public-order bonus from law. |
| `mineIncomeBonus` | `int`<br />constant | % scale on mining income. |
| `mineResource` | `int`<br />constant | Mining level; scales income from the region's mineable resources. |
| `navalRecruitmentSlots` (REX) | `int`<br />constant | Extra recruitment points for the settlement's naval queue. |
| `navalRecruitmentSlots` (M2EX) | `int`<br />constant | Extra recruitment slots for the settlement's naval queue. |
| `navyBonus` (M2EX only) | `int`<br />constant | Experience granted to ships recruited here. |
| `orderBonusFine` | `int`<br />constant | +N% public order (positive = better order). |
| `plagueChanceBonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plagueDurationTurn` (M2EX only) | `int`<br />constant | Signed plague modifier (turns). |
| `plagueGarrisonMortalityBonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plagueInfectionBonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plagueMortalityBonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plagueSpreadBonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `popeApproval` (M2EX only) | `int`<br />constant | Papal standing gained while the building stands. |
| `popeDisapproval` (M2EX only) | `int`<br />constant | Papal standing lost while the building stands. |
| `populationGrowthBonus` | `int`<br />constant | Percentage bonus to settlement population growth. |
| `populationGrowthBonusFine` | `int`<br />constant | +N% pop growth (positive = more growth). |
| `populationHealthBonus` | `int`<br />constant | Percentage bonus to public health. |
| `populationLoyaltyBonus` | `int`<br />constant | Flat bonus to settlement loyalty. |
| `populationSqualorBonus` | `int`<br />constant | Signed; +/- squalor (mirror of governor Squalor trait). |
| `populationUnrestBonus` | `int`<br />constant | Signed; +/- turmoil (mirror of governor Unrest trait). |
| `publicSecurityBonus` | `int`<br />constant | % reduction to enemy spy/assassin action success vs this settlement. |
| `recruitmentCostBonusNaval` | `int`<br />constant | Percentage discount on recruiting ships. |
| `recruitmentSlots` | `int`<br />constant | Extra recruitment queue slots the settlement gets. |
| `recruitsCostBonusAnimal` | `int`<br />constant | % off UC_HANDLER recruit cost (elephants etc.). |
| `recruitsCostBonusArtillery` | `int`<br />constant | Recruits cost bonus artillery. |
| `recruitsCostBonusCavalry` | `int`<br />constant | Recruits cost bonus cavalry. |
| `recruitsCostBonusHeavyInfantry` | `int`<br />constant | Recruits cost bonus heavy infantry. |
| `recruitsCostBonusLightInfantry` | `int`<br />constant | Recruits cost bonus light infantry. |
| `recruitsCostBonusMissile` | `int`<br />constant | Recruits cost bonus missile. |
| `recruitsExpBonus` | `int`<br />constant | Experience chevrons granted to units recruited here. |
| `recruitsMoraleBonus` | `int`<br />constant | Flat morale bonus for units recruited here. |
| `religionLevel` (M2EX only) | `int`<br />constant | Amount of the owner's religion the building spreads in its region. |
| `religiousUnrestBonus` | `int`<br />constant | Reduces religious unrest. |
| `retrainCostBonus` (M2EX only) | `int`<br />constant | Percentage discount on retraining. |
| `roadLevel` | `int`<br />constant | Road level available in the region. |
| `siegeImmune` | `int`<br />constant | Siege immune. |
| `stageGames` | `int`<br />constant | Games the settlement can stage, for the public-order bonus. |
| `stageRaces` | `int`<br />constant | Races the settlement can stage, for the public-order bonus. |
| `taxableIncomeBonus` | `int`<br />constant | Percentage bonus to taxable income. |
| `towerLevel` | `int`<br />constant | Level of the settlement's towers. |
| `tradeBaseIncomeBonus` | `int`<br />constant | Flat bonus to the settlement's base trade income. |
| `tradeFleet` | `int`<br />constant | Number of extra trade fleets the settlement supports. |
| `tradeLevelBonus` | `int`<br />constant | Percentage bonus to trade income. |
| `tradingIncomeBonus` | `int`<br />constant | % scale on trade income. |
| `trainingAgentsBonus` | `int`<br />constant | % off agent recruit cost (mirror of governor TrainingAgents). |
| `trainingUnitsBonus` | `int`<br />constant | % off unit recruit cost (mirror of governor TrainingUnits). |
| `upgradeBodyguard` | `int`<br />constant | Upgrades the bodyguard unit of generals recruited here. |
| `wallLevel` | `int`<br />constant | Level of the settlement's walls. |
| `weaponArtilleryGunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for gunpowder artillery. |
| `weaponArtilleryMechanical` (M2EX only) | `int`<br />constant | Weapon upgrade level for mechanical artillery. |
| `weaponBladed` (REX only) | `int`<br />constant | Weapon upgrade level for bladed melee weapons. |
| `weaponMeleeBlade` (M2EX only) | `int`<br />constant | Weapon upgrade level for bladed melee weapons. |
| `weaponMeleeSimple` (M2EX only) | `int`<br />constant | Weapon upgrade level for simple melee weapons. |
| `weaponMissile` (REX only) | `int`<br />constant | Weapon upgrade level for missile weapons. |
| `weaponMissileGunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for gunpowder missile weapons. |
| `weaponMissileMechanical` (M2EX only) | `int`<br />constant | Weapon upgrade level for mechanical missile weapons. |
| `weaponNavalGunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for naval gunpowder weapons. |
| `weaponOther` (REX only) | `int`<br />constant | Weapon upgrade level for all other weapons. |
| `weaponProjectile` (M2EX only) | `int`<br />constant | Projectile upgrade the building grants. |
| `weaponSiege` (REX only) | `int`<br />constant | Weapon upgrade level for siege weapons. |
| `weaponSimple` (REX only) | `int`<br />constant | Weapon upgrade level for simple melee weapons. |
