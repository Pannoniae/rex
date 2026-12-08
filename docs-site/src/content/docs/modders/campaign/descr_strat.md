---
title: descr_strat.txt
description: The REX and M2EX additions to a campaign's descr_strat.txt header, such as land bridges and cost multipliers.
---

`descr_strat.txt` sits in the campaign's folder (`data/world/maps/campaign/<campaign>/`) and sets the campaign up: its factions, dates, settlements and characters. This page covers the lines REX and M2EX add to its header, the part before the landmarks and the factions.

The header lines are read in a fixed order, so put each new line where it's shown here. A REX header with everything:

```
campaign		imperial_campaign
playable
  romans_julii
end
unlockable
  egypt
end
nonplayable
  slave
end

land_bridge_toggle

start_date	-270 summer
end_date	14 summer

unit_cost_multiplier		1.5
unit_upkeep_multiplier		1.5
building_cost_multiplier	2.0

night_battles_enabled

brigand_spawn_value 10
pirate_spawn_value 28
```

## land bridges

**REX only.** Whether a campaign has the land bridges drawn in its [map_features.tga](../map_features/#land-bridges). The line goes after the `nonplayable` ... `end` list, before `start_date` (and before `do_not_rescale_units`, if the campaign has it).

| Line | Land bridges |
|---|---|
| none | Off. The green pixels are ignored and nothing is drawn, as if the map had no land bridges. |
| `land_bridge_toggle` | Players choose. The **LAND-BRIDGES** checkbox shows on the campaign's faction choice screen, ticked when the game starts; the choice is kept until the game closes. |
| `land_bridge_toggle force` | Always on. The checkbox shows ticked and locked. |

- The checkbox is in the campaign menus of the base game, BI and Alexander.
- The choice is saved with the campaign, so a save keeps its land bridges on or off whatever the checkbox says later. Saves from before REX had land bridges load with them off.
- M2EX doesn't read the line, so leave it out there: M2EX campaigns always have their land bridges.

## cost multipliers

**REX and M2EX.** Scale the campaign's prices without touching `export_descr_unit.txt` or `export_descr_buildings.txt`:

| Line | Scales |
|---|---|
| `unit_cost_multiplier <value>` | What units cost to recruit. |
| `unit_upkeep_multiplier <value>` | What units cost each turn. |
| `building_cost_multiplier <value>` | What buildings cost. |

- Each line is optional, in any order. A missing one is `1.0`, the prices as they are in the files. Values below 0 count as 0.
- Scaled prices are rounded to the nearest whole amount.
- Put them right after `end_date` in REX, and right after `timescale` in M2EX (after `turns_per_year` and `seasons` when the campaign uses them).
- The values are saved with the campaign, and the `set` console command changes them during one, see [console commands](../../../game-mechanics/console_commands/#set).
