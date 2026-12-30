---
title: descr_caps_ex.txt
description: Game rules and data formats a mod opts into, in REX and M2EX.
---

**REX and M2EX.** `data/descr_caps_ex.txt` holds the choices that could break an older mod if the game made them on its own: which data formats to read, and which new rules to use.

## Mods and this file

This file doesn't work like the others. **A mod without its own copy doesn't use the game's copy.** It gets the safe values in the **Without the file** column, so an old mod keeps working. The **Shipped** column is the value in the game's own file.

- To use a new rule, copy the file into your mod's `data` folder and change what you need.
- A setting you leave out of your copy also uses the safe value.
- A mod made on top of another mod uses that mod's copy when it has none of its own.
- A word the game doesn't know is skipped with a note in the log. Search `system.log.txt` for `descr_caps_ex`.

## Data formats

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `sprite_format` | `xml` reads interface sprites from `.sd.xml` files, so you can add new ones without touching the binary files. | `sd`, `xml` | `xml` | `sd` |
| `items_source` | Reads `descr_items.txt` instead of the `.db` made from it. | `binary`, `text` | `text` | `binary` |
| `geography_source` | Reads the battle terrain's text file each time instead of its `.db` cache. This is slower, and every texture the file names must exist. | `binary`, `text` | REX `text`, M2EX `binary` | `binary` |
| `vegetation_source` | Reads `descr_vegetation.txt` instead of `vegetation.db`. | `binary`, `text` | REX not used, M2EX `text` | `binary` |
| `model_battle_source` | Reads [`descr_model_battle.txt`](../descr_model_battle/) instead of `battle_models.modeldb`. | `modeldb`, `text` | REX not used, M2EX `text` | `modeldb` |
| `portrait_pool` | `isolated` only uses the mod's own portraits, for total conversions. | `merged`, `isolated` | `merged` | `merged` |
| `enable_file_toggles` | Turns on the choices of [descr_toggles_ex.txt](../descr_toggles_ex/). | `true`, `false` | `true` | `false` |
| `resource_role_source` | How the game knows which resources can be mined and which are slaves. `legacy_names` goes by the names `gold`, `silver` and `slaves`. `data_only` goes by `has_mine` and `is_slave` in `descr_sm_resources.txt`, so any resource can have those roles. | `legacy_names`, `data_only` | `data_only` | `legacy_names` |

With `sprite_format xml`, files that name a sprite by number must use its name instead. For example, `logo_index` in `descr_sm_factions.txt` becomes `logo_index FACTION_LOGO_EMPIRE_WEST`.

## Recruitment and population

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `default_recruitment_slots` | How many units a settlement can train at once before its buildings add more. | a number | REX 1, M2EX 0 | REX 1, M2EX 0 |
| `default_naval_recruitment_slots` | The same for ships, see [Naval recruitment](../../game-mechanics/naval_recruitment/). | `shared` or a number | `shared` | `shared` |
| `population_on_recruit` | Recruiting takes men from the settlement's population. Cancelling gives them back. | `true`, `false` | REX `true`, M2EX `false` | REX `true`, M2EX `false` |
| `population_on_disband` | Disbanded men join the population of their own settlement. | `true`, `false` | REX `true`, M2EX `false` | REX `true`, M2EX `false` |
| `population_normalise` | `true` counts units at their base size, so the unit size option doesn't change the population cost. | `true`, `false` | `false` | `false` |

## Trade, blockades and unrest

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `trade_fleet_source` | `capability` takes the number of trade fleets from `trade_fleet` in `export_descr_buildings.txt`, so a port can have more than three. | `port_level`, `capability` | `capability` | `port_level` |
| `sea_trade_base_multiplier` | How much every sea trade route earns. | 0 or more | 8.0 | 8.0 |
| `sea_trade_distance_exponent` | How fast that falls with distance. Above 1 favours near ports, below 1 far ones. | 0 or more | 1.0 | 1.0 |
| `sea_trade_max_mp` | Ports further apart than this many movement points don't trade. 0 is no limit. | 0 or more | 0 | 0 |
| `blockade_ship_building` | What a blockade does to ships in training. See [Naval recruitment](../../game-mechanics/naval_recruitment/). | `default`, `stop`, `double_time` | `default` | `default` |
| `blockade_sea_trade` | `raid` gives the blockading faction what the port's own trade fleets would have earned. | `stop`, `raid` | `stop` | `stop` |
| `brigand_order_scaling` | Fewer brigands appear in provinces with good public order. `false` ignores order, as in the original. | `true`, `false` | `true` | `true` |

## Buildings

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `building_dismantle` | How a building is torn down. `instant` is the original and pays back a third of its cost. `timed` takes a place in the queue and pays back two thirds. `disabled` removes the button. | `instant`, `timed`, `disabled` | `timed` | `instant` |
| `building_downgrade` | Players can take a building down one level. | `enabled`, `disabled` | `enabled` | `disabled` |
| `building_sidegrade` | Players can turn another culture's building into their own at the same level. | `enabled`, `disabled` | `enabled` | `disabled` |
| `convert_culture` | Players can convert a whole settlement to their culture, which changes how the town and walls look. | `enabled`, `disabled` | `enabled` | `disabled` |
| `downgrade_cost_factor` | Multiplies the price of a downgrade. | 0 or more | 1.0 | 1.0 |
| `sidegrade_cost_factor` | Multiplies the price of turning a building into your own. | 0 or more | 1.0 | 1.0 |
| `convert_culture_cost_factor` | Multiplies the price of converting a settlement. | 0 or more | 1.0 | 1.0 |

One building can have its own price with `downgrade_cost`, `sidegrade_cost` or `convert_cost` in `export_descr_buildings.txt`. That overrides the factor.

## Units and combat

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `armour_upgrade_gating` | `per_unit` limits armour upgrades to the levels a unit lists. `universal` lets every unit get all three, using the last listed model for the missing ones. | `per_unit`, `universal` | REX not in the file, M2EX `per_unit` | `per_unit` |
| `elephant_thrown_damage` | The least damage a javelin does to an elephant. | 0 or more | not set | 4 |
| `pike_sidearm_on_rout_pursuit` | Men with spears and pikes draw their second weapon while they flee or chase, and take the spear back when the unit reforms. | `true`, `false` | not set | `false` |

The game also reads three settings that the shipped files don't list:

| Setting | Values | Default | What it does |
|---|---|---|---|
| `weapon_upgrade_points` | 0 or more | REX 2, M2EX 3 | Attack added by each weapon upgrade. In M2EX missile attacks never gain from it. |
| `armour_upgrade_points` | 0 or more | 2 | Armour added by each armour upgrade. |
| `horse_rework` | 0, 1 | 1 | `0` turns dismounting off for the whole mod, for players and the computer. |

## Characters and factions

| Setting | What it does | Values | Shipped | Without the file |
| --- | --- | --- | --- | --- |
| `player_adoption` | `false` stops adoptions for players. The computer still adopts. | `true`, `false` | `true` | `true` |
| `child_birth_multiplier` | How often married couples have children. 2.0 is twice as often, 0 is never. | 0 or more | 1.0 | 1.0 |
| `faction_unlock` | `all` makes every playable faction available from the start. `locked` is the original: you unlock factions by winning or by destroying them. | `all`, `locked` | `all` | `all` |
| `fog_of_war_shroud` | How unexplored parts of the campaign map look. `vanilla` is the lighter grey of the original Rome, `cloudy` is a grey haze that hides the terrain. | `black`, `vanilla`, `cloudy` | REX `vanilla`, M2EX `black` | REX `vanilla`, M2EX `black` |

:::caution
The comments in the shipped files call the second value of `faction_unlock` `earned`. The game doesn't know that word and uses `all`. Write `locked`.
:::

## Forts, guilds and plague (M2EX only)

These lines are in the shipped file with a `;` in front. Remove it to change one. Left out, they work as in the original game.

| Setting | What it does | Values | Default |
| --- | --- | --- | --- |
| `fort_holdout_bonuses` | How long a fort with a garrison holds out under siege. `false` is 3 turns for every fort. `true` adds the wall level plus 1, and a turn for every three points of the commander's piety, as for a settlement. | `true`, `false` | `false` |
| `guild_points_other_settlements` | Where the points of an `o` (other) line in `export_descr_guilds.txt` go. `false` is the original's mistake: they go to the settlement where the event happened. `true` gives them to the faction's other settlements, as the file means. | `true`, `false` | `false` |
| `guild_offers_per_turn` | How many guild offers a faction can get in one turn. `dynamic` goes by its number of settlements. | 1 or more, `dynamic` | 1 |
| `guild_offers_settlements_ratio` | With `dynamic`: one offer for every this many settlements, rounded up. | 1 or more | 10 |

`guild_points_other_settlements true` changes how fast guilds appear in every mod with `o` lines.

For the plague, a pair of settings gives the lowest and highest value. The garrison's losses are rolled every turn. The others are rolled once, when the plague starts.

| Setting | What it does | Values | Default |
| --- | --- | --- | --- |
| `plague_duration_min`, `plague_duration_max` | Turns a settlement has the plague. | 1-10000 | 4 and 4 |
| `plague_population_mortality_min`, `plague_population_mortality_max` | Percent of the population lost each turn. | 0-100 | 10 and 10 |
| `plague_garrison_mortality_min`, `plague_garrison_mortality_max` | Percent of the garrison lost each turn. | 0-100 | 4 and 10 |
| `plague_character_duration_min`, `plague_character_duration_max` | Turns a character carries the plague. | 1-10000 | 5 and 5 |
| `plague_character_mortality` | Percent chance each turn that a carrier dies of it. | 0-100 | 5 |
| `plague_settlement_infection_chance` | Percent chance that a carrier infects a settlement, before bonuses from buildings. | 0-100 | 100 |
| `plague_character_infection_chance` | The same for a settlement infecting a character. | 0-100 | 100 |

## Multiplayer teams (M2EX only)

| Setting | What it does | Values | M2EX | Without the file |
| --- | --- | --- | --- | --- |
| `max_battle_teams` | How many sides a custom battle can have. | 2-8 | 4 | 4 |
| `max_players_per_team` | How many armies can share a side. | 1-7 | 7 | 7 |

More teams also need room in the menu. In `mtw2.lnt`, add one team name and one florins row per team, and a faction symbol panel for every place in every team. Without them the game doesn't crash, but players can't join the extra teams. The log says how many panels are missing.
