---
title: Campaign rules (descr_ex.txt)
description: Garrisons that surrender, unit replenishment, bribery, hordes and other campaign rules that mods can change in REX and M2EX.
---

**REX and M2EX.** These `data/descr_ex.txt` settings change how the campaign plays. Except for [families and ageing](#families-and-ageing-rex-only), they have the same names, values and defaults in both games. Every default keeps the original game's behaviour, so a mod only has to set what it wants to change.

The file is read when the game starts, so restart the game after changing it. A mod without its own `descr_ex.txt` uses the game's. A setting you leave out uses its default.

| I want to | Go to |
|---|---|
| let hopeless garrisons give up | [Surrender](#surrender) |
| let armies recover between battles | [Replenishment](#replenishment) |
| make bribery dearer, or turn it off | [Bribery](#bribery) |
| give hordes better troops | [Hordes](#hordes) |
| stop allies blocking the road, limit forts and more | [Other campaign rules](#other-campaign-rules) |
| change ages, marriage and family size in REX | [Families and ageing](#families-and-ageing-rex-only) |
| let the sea freeze | [Frozen sea](../frozen_sea/) |

## Surrender

A computer-run garrison that sees no chance can give up without a battle. The besieger then takes the settlement or fort as if it had been starved out.

| Setting | Values | Default | What it does |
|---|---|---|---|
| `siege_surrender` | `true`, `false` | `false` | Turns surrender on. |
| `siege_surrender_odds` | 0 or more | 4.0 | At these odds or below, a garrison never gives up. |
| `siege_surrender_odds_certain` | 0 or more | 10.0 | From these odds up, the chance is at its highest. |
| `siege_surrender_max_chance` | 0-1 | 0.8 | The highest chance per check. |
| `siege_surrender_relief_radius` | 0 or more | 10 | Armies of the defender and its allies within this many tiles count as relief armies, which make the defence stronger. |
| `siege_surrender_wall_bonus` | 0 or more | 0.5 | How much each wall level adds to the garrison's strength. 0.5 is half as much again per level. |

The game checks once when an army arrives to besiege or storm the place, and again every turn of the siege. The odds are the attacker's strength divided by the defence:

```
defence = garrison x (1 + wall bonus x wall level) + relief armies
```

Between the two odds settings the chance rises evenly. With the defaults, odds of 7 to 1 are halfway between 4 and 10, so the chance is half of 0.8, which is 40% per check.

These never give up:

- settlements and forts that belong to a player
- settlements with the `siege_immune` building capability
- Rome, unless the campaign also has Constantinople

The log shows every check with its odds and chance. Search `system.log.txt` for `siege_surrender`.

For example, to let only truly hopeless garrisons give up:

```
siege_surrender true
siege_surrender_odds 6.0
siege_surrender_odds_certain 15.0
siege_surrender_max_chance 0.5
```

## Replenishment

Units below full strength can take in fresh recruits every turn.

| Setting | Values | Default | What it does |
|---|---|---|---|
| `unit_replenish_rate` | 0-100 | 0 (off) | The percentage of its full strength a unit gets back each turn. |
| `unit_replenish_cost` | 0 or more | 0 (free) | The price of each new man, as a share of what retraining him in a settlement costs. 1 is the full price. |

A unit only replenishes while its army is on its own or an ally's land. It doesn't at sea, while besieging or besieged, or while it's waiting to be retrained. Generals' bodyguards keep the original game's own recovery.

- New men are fresh recruits, so they lower the unit's experience.
- Small units still recover: part of a man is carried over to the next turn. The count starts again if the unit stops replenishing for a turn.
- A faction that can't pay for all the men gets as many as it can afford.

One unit type can have its own rate. Add `replenish_rate` to its entry in `export_descr_unit.txt`, after the `recruit_priority_offset` line. `0` means it never replenishes:

```
recruit_priority_offset    0
replenish_rate             5
```

## Bribery

| Setting | Values | Default | What it does |
|---|---|---|---|
| `bribe_armies` | `true`, `false` | `true` | Diplomats can bribe armies. |
| `bribe_settlements` | `true`, `false` | `true` | Diplomats can bribe settlements. |
| `bribe_cost_army` | 0 or more | 1.0 | Multiplies the price of bribing an army. |
| `bribe_cost_settlement` | 0 or more | 1.0 | Multiplies the price of bribing a settlement. |

## Hordes

The troops a faction gets when it becomes a horde:

| Setting | Values | Default | What it does |
|---|---|---|---|
| `horde_initial_xp` | 0-9 | 0 | Experience. |
| `horde_initial_armor` | 0-3 | 0 | Armour upgrade level. |
| `horde_initial_weapon` | 0-3 | 0 | Weapon upgrade level. |

## Other campaign rules

| Setting | Values | Default | What it does |
|---|---|---|---|
| `pass_through_neutral_armies` | `true`, `false` | `false` | Armies and fleets of factions you aren't at war with no longer block your way. You can't end a move on their tile. Settlements and forts still block. |
| `one_fort_per_general_per_turn` | `true`, `false` | `false` | Each general can build only one fort per turn. |
| `one_watchtower_per_general_per_turn` | `true`, `false` | `false` | Each general can build or remove only one watchtower per turn. |
| `free_upkeep_cheap_first` | `true`, `false` | `false` | Free upkeep slots go to the cheapest units first, instead of the dearest. |
| `protectorate_invasions_enable` | `true`, `false` | `false` | Computer-run protectorates (vassals) can plan their own invasions, also by sea. |
| `settlement_expand_message` | `true`, `false` | `true` | Shows the message that a settlement can now expand. Turning it off only hides the message. |
| `easy_nightfight` | `true`, `false` | `false` | Any general can attack at night, whatever his traits. |
| `land_bridge_roads` | `true`, `false` | `false` | Roads can cross [land bridges](../map_features/). Only roads built after you turn it on change, so check your map's roads first. |
| `client_status_enable` | `true`, `false` | `false` | Adds client states, in the style of Rome II, next to the original protectorates. |
| `ai_naval_recruitment_weight` | 0-10 | 1.0 | How much the computer likes to train ships. 0 stops routine ship building, but it still builds ships for a planned invasion by sea. |

The game also reads three settings that the shipped files don't list:

| Setting | Values | Default | What it does |
|---|---|---|---|
| `base_corruption_percent` | 0 or more | 0 | Corruption that every settlement has, also the capital, before distance adds to it. Total corruption never goes above 65%. |
| `unit_upgrade_cost_multiplier` | 0 or more | 1.0 | Multiplies the price of new weapons and armour when a unit is retrained. |
| `client_kingdom_only_units_enable` | `true`, `false` | `true` | Units marked `client_kingdom_only_units` in `export_descr_unit.txt` can only be recruited by protectorates and other subject factions. `false` lets everyone recruit them. |

## Families and ageing (REX only)

M2EX sets these in `descr_campaign_db.xml` instead. All ages are in years.

| Setting | Default | What it does |
|---|---|---|
| `max_age_of_child` | 10 | The age at which a child becomes an adult. |
| `age_of_manhood` | 16 | The age at which a son comes of age. |
| `old_age` | 60 | From this age a character can die of old age. |
| `max_age` | 120 | The age the interface counts as very old. |
| `max_age_before_death` | 127 | No character lives past this age. |
| `daughters_age_of_consent` | 12 | The age from which a daughter can marry. |
| `daughters_retirement_age` | 60 | The age at which an unmarried daughter retires. |
| `max_age_for_marriage_for_male` | 75 | The oldest age at which a man can marry. |
| `max_age_for_marriage_for_female` | 50 | The oldest age at which a woman can marry. |
| `age_difference_min` | -10 | The smallest age gap in a marriage, husband's age minus wife's. |
| `age_difference_max` | 30 | The largest age gap in a marriage. |
| `parent_to_child_min_age_diff` | 12 | The smallest age gap between parent and child. |
| `max_age_for_conception` | 50 | The oldest age at which a character can have a child. |
| `min_adoption_age` | 20 | The youngest age for adoption. |
| `max_adoption_age` | 30 | The oldest age for adoption. |
| `max_num_ancillaries` | 8 | The most ancillaries one character can have. |
| `max_num_children` | 4 | The most children one character can have, up to 255. |

How often children are born, and whether the player is offered adoptions, is set in [descr_caps_ex.txt](../../descr_caps_ex/#characters-and-factions).

## Differences between the games

| | REX | M2EX |
|---|---|---|
| Families and ageing | in `descr_ex.txt` | in `descr_campaign_db.xml` |
| All other settings on this page | the same | the same |
| `superfaction_min_regions` | Regions a computer-run faction needs before it can attack members of its own superfaction. Default 7, `0` turns the limit off. | Not used. |
| `max_factions` (how many factions the game allows) | The shipped file sets 21. | The shipped file sets 31. |
