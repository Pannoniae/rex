---
title: "buildingCapability"
description: "The effects a building can grant, as spelled in export_descr_buildings."
slug: modders/scripting/reference/lua/buildingcapability
titleCaseHeadings: false
---

The effects a building can grant, as spelled in `export_descr_buildings`. Indexes the engine's CAPABILITY_TYPE table.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `amplify_religion_level` (M2EX only) | `int`<br />constant | Multiplier applied to the region's total religion level. |
| `archer_bonus` (M2EX only) | `int`<br />constant | Experience granted to archers recruited here. |
| `armour` | `int`<br />constant | Armour upgrade level granted to units recruited here. |
| `building_income_bonus` (M2EX only) | `int`<br />constant | % scale on income_bonus (flat building income). |
| `building_upkeep` (M2EX only) | `int`<br />constant | Additive building maintenance per turn. |
| `building_upkeep_bonus` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_defensive` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_guild` (M2EX only) | `int`<br />constant | Signed percentage of guild building upkeep. |
| `building_upkeep_bonus_military` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_other` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_religious` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_stone` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `building_upkeep_bonus_wooden` (M2EX only) | `int`<br />constant | Signed percentage of building upkeep. |
| `cavalry_bonus` (M2EX only) | `int`<br />constant | Experience granted to cavalry recruited here. |
| `construction_cost_bonus_defensive` | `int`<br />constant | Percentage discount on defensive building construction. |
| `construction_cost_bonus_military` | `int`<br />constant | Percentage discount on military building construction. |
| `construction_cost_bonus_other` | `int`<br />constant | Percentage discount on all other building construction. |
| `construction_cost_bonus_religious` | `int`<br />constant | Percentage discount on religious building construction. |
| `construction_cost_bonus_stone` (M2EX only) | `int`<br />constant | Percentage discount on stone building construction. |
| `construction_cost_bonus_wooden` (M2EX only) | `int`<br />constant | Percentage discount on wooden building construction. |
| `construction_time_bonus` | `int`<br />constant | % faster, applies to ALL buildings (unified counterpart to the per-classification % set). |
| `construction_time_bonus_defensive` | `int`<br />constant | Percentage reduction in defensive building construction time. |
| `construction_time_bonus_military` | `int`<br />constant | Percentage reduction in military building construction time. |
| `construction_time_bonus_other` | `int`<br />constant | Percentage reduction in all other building construction time. |
| `construction_time_bonus_religious` | `int`<br />constant | Percentage reduction in religious building construction time. |
| `construction_time_bonus_stone` (M2EX only) | `int`<br />constant | Percentage reduction in stone building construction time. |
| `construction_time_bonus_wooden` (M2EX only) | `int`<br />constant | Percentage reduction in wooden building construction time. |
| `construction_turn_reduction` | `int`<br />constant | Flat -N turns, applies to ALL buildings. |
| `construction_turn_reduction_defensive` | `int`<br />constant | Construction turn reduction defensive. |
| `construction_turn_reduction_military` | `int`<br />constant | Construction turn reduction military. |
| `construction_turn_reduction_other` | `int`<br />constant | Construction turn reduction other. |
| `construction_turn_reduction_religious` | `int`<br />constant | Construction turn reduction religious. |
| `construction_turn_reduction_stone` (M2EX only) | `int`<br />constant | Construction turn reduction stone. |
| `construction_turn_reduction_wooden` (M2EX only) | `int`<br />constant | Construction turn reduction wooden. |
| `corruption_bonus` | `int`<br />constant | Reduces corruption % (positive = less corruption). |
| `distance_capital_bonus` | `int`<br />constant | Reduces effective distance-to-capital (order + corruption). |
| `farm_income_bonus` | `int`<br />constant | % scale on SIF_FARMS, no pop-growth coupling. |
| `farming_level` | `int`<br />constant | Farming level; scales the region's food production. |
| `fire_risk` | `int`<br />constant | Modifier to the settlement's fire risk. |
| `food_reserves` | `int`<br />constant | Flat +N turns to siege endurance. |
| `free_upkeep` | `int`<br />constant | Number of units the settlement supports at no upkeep cost. |
| `free_upkeep_animal` | `int`<br />constant | UC_HANDLER free upkeep. |
| `free_upkeep_cavalry` | `int`<br />constant | UC_CAVALRY only. |
| `free_upkeep_infantry` | `int`<br />constant | UC_INFANTRY only. |
| `free_upkeep_siege` | `int`<br />constant | UC_SIEGE only. |
| `gate_defences` | `int`<br />constant | Defensive strength of the gatehouse. |
| `gate_strength` | `int`<br />constant | Hit points of the settlement's gates. |
| `gun_bonus` (M2EX only) | `int`<br />constant | Experience granted to gunpowder units recruited here. |
| `happiness_bonus` | `int`<br />constant | Flat public-order bonus from happiness. |
| `heavy_cavalry_bonus` (M2EX only) | `int`<br />constant | Experience granted to heavy cavalry recruited here. |
| `inc_recruit_limit_bonus` | `int`<br />constant | Flat +N to recruit pool max cap. |
| `inc_recruit_pool_bonus` | `int`<br />constant | % bonus to recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_animal` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_artillery` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_cavalry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_heavy_infantry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_light_infantry` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_missile` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_monster` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `inc_recruit_pool_bonus_naval` (M2EX only) | `int`<br />constant | % bonus to classified recruit pool replenishment rate. |
| `income_bonus` (M2EX only) | `int`<br />constant | Flat income the building generates each turn. |
| `law_bonus` | `int`<br />constant | Flat public-order bonus from law. |
| `mine_income_bonus` | `int`<br />constant | % scale on mining income. |
| `mine_resource` | `int`<br />constant | Mining level; scales income from the region's mineable resources. |
| `naval_recruitment_slots` (REX) | `int`<br />constant | Extra recruitment points for the settlement's naval queue. |
| `naval_recruitment_slots` (M2EX) | `int`<br />constant | Extra recruitment slots for the settlement's naval queue. |
| `navy_bonus` (M2EX only) | `int`<br />constant | Experience granted to ships recruited here. |
| `order_bonus_fine` | `int`<br />constant | +N% public order (positive = better order). |
| `plague_chance_bonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plague_duration_turn` (M2EX only) | `int`<br />constant | Signed plague modifier (turns). |
| `plague_garrison_mortality_bonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plague_infection_bonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plague_mortality_bonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `plague_spread_bonus` (M2EX only) | `int`<br />constant | Signed plague modifier (percent). |
| `pope_approval` (M2EX only) | `int`<br />constant | Papal standing gained while the building stands. |
| `pope_disapproval` (M2EX only) | `int`<br />constant | Papal standing lost while the building stands. |
| `population_growth_bonus` | `int`<br />constant | Percentage bonus to settlement population growth. |
| `population_growth_bonus_fine` | `int`<br />constant | +N% pop growth (positive = more growth). |
| `population_health_bonus` | `int`<br />constant | Percentage bonus to public health. |
| `population_loyalty_bonus` | `int`<br />constant | Flat bonus to settlement loyalty. |
| `population_squalor_bonus` | `int`<br />constant | Signed; +/- squalor (mirror of governor Squalor trait). |
| `population_unrest_bonus` | `int`<br />constant | Signed; +/- turmoil (mirror of governor Unrest trait). |
| `public_security_bonus` | `int`<br />constant | % reduction to enemy spy/assassin action success vs this settlement. |
| `recruitment_cost_bonus_naval` | `int`<br />constant | Percentage discount on recruiting ships. |
| `recruitment_slots` | `int`<br />constant | Extra recruitment queue slots the settlement gets. |
| `recruits_cost_bonus_animal` | `int`<br />constant | % off UC_HANDLER recruit cost (elephants etc.). |
| `recruits_cost_bonus_artillery` | `int`<br />constant | Recruits cost bonus artillery. |
| `recruits_cost_bonus_cavalry` | `int`<br />constant | Recruits cost bonus cavalry. |
| `recruits_cost_bonus_heavy_infantry` | `int`<br />constant | Recruits cost bonus heavy infantry. |
| `recruits_cost_bonus_light_infantry` | `int`<br />constant | Recruits cost bonus light infantry. |
| `recruits_cost_bonus_missile` | `int`<br />constant | Recruits cost bonus missile. |
| `recruits_exp_bonus` | `int`<br />constant | Experience chevrons granted to units recruited here. |
| `recruits_morale_bonus` | `int`<br />constant | Flat morale bonus for units recruited here. |
| `religion_level` (M2EX only) | `int`<br />constant | Amount of the owner's religion the building spreads in its region. |
| `religious_unrest_bonus` | `int`<br />constant | Reduces religious unrest. |
| `retrain_cost_bonus` (M2EX only) | `int`<br />constant | Percentage discount on retraining. |
| `road_level` | `int`<br />constant | Road level available in the region. |
| `siege_immune` | `int`<br />constant | Siege immune. |
| `stage_games` | `int`<br />constant | Games the settlement can stage, for the public-order bonus. |
| `stage_races` | `int`<br />constant | Races the settlement can stage, for the public-order bonus. |
| `taxable_income_bonus` | `int`<br />constant | Percentage bonus to taxable income. |
| `tower_level` | `int`<br />constant | Level of the settlement's towers. |
| `trade_base_income_bonus` | `int`<br />constant | Flat bonus to the settlement's base trade income. |
| `trade_fleet` | `int`<br />constant | Number of extra trade fleets the settlement supports. |
| `trade_level_bonus` | `int`<br />constant | Percentage bonus to trade income. |
| `trading_income_bonus` | `int`<br />constant | % scale on trade income. |
| `training_agents_bonus` | `int`<br />constant | % off agent recruit cost (mirror of governor TrainingAgents). |
| `training_units_bonus` | `int`<br />constant | % off unit recruit cost (mirror of governor TrainingUnits). |
| `upgrade_bodyguard` | `int`<br />constant | Upgrades the bodyguard unit of generals recruited here. |
| `wall_level` | `int`<br />constant | Level of the settlement's walls. |
| `weapon_artillery_gunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for gunpowder artillery. |
| `weapon_artillery_mechanical` (M2EX only) | `int`<br />constant | Weapon upgrade level for mechanical artillery. |
| `weapon_bladed` (REX only) | `int`<br />constant | Weapon upgrade level for bladed melee weapons. |
| `weapon_melee_blade` (M2EX only) | `int`<br />constant | Weapon upgrade level for bladed melee weapons. |
| `weapon_melee_simple` (M2EX only) | `int`<br />constant | Weapon upgrade level for simple melee weapons. |
| `weapon_missile` (REX only) | `int`<br />constant | Weapon upgrade level for missile weapons. |
| `weapon_missile_gunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for gunpowder missile weapons. |
| `weapon_missile_mechanical` (M2EX only) | `int`<br />constant | Weapon upgrade level for mechanical missile weapons. |
| `weapon_naval_gunpowder` (M2EX only) | `int`<br />constant | Weapon upgrade level for naval gunpowder weapons. |
| `weapon_other` (REX only) | `int`<br />constant | Weapon upgrade level for all other weapons. |
| `weapon_projectile` (M2EX only) | `int`<br />constant | Projectile upgrade the building grants. |
| `weapon_siege` (REX only) | `int`<br />constant | Weapon upgrade level for siege weapons. |
| `weapon_simple` (REX only) | `int`<br />constant | Weapon upgrade level for simple melee weapons. |
