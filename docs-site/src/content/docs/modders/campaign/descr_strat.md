---
title: descr_strat.txt
description: The REX and M2EX additions to a campaign's descr_strat.txt, such as land bridges, cost multipliers, character looks and per-campaign senate setups.
---

`descr_strat.txt` sits in the campaign's folder (`data/world/maps/campaign/<campaign>/`) and sets the campaign up: its factions, dates, settlements and characters. This page covers the lines REX and M2EX add to its header, the part before the landmarks and the factions, the [character looks](#character-looks) line, and the [superfaction setup](#superfaction-setup) section REX adds at the end.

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

## character looks

**REX and M2EX.** When a faction has [ethnicities](../../descr_ethnicities_ex/), its characters on the campaign map get a face, hair, beard and colour of their own. A character can be given a fixed look instead, to match his portrait, with an `ethnic_combination` line among his `traits` and `ancillaries` lines:

```
character	Flavius Julius, named character, male, leader, age 47, , x 89, y 87
ethnic_combination  julius_flavius
traits GoodCommander 2
```

- The name is a [predefined combination](../../descr_ethnicities_ex/#predefined_combinations) of `descr_ethnicities_ex.txt`. He wears its line for his ethnicity, else its `default` line, whatever the Soldier Variety option. What the combination leaves out comes from his own look.
- His ethnicity still comes from his faction's [`ethnicity` line](../../descr_ethnicities_ex/#factions-descr_sm_factionstxt). Without that line the faction has no ethnicities and the line does nothing.
- An unknown name is an error and the line is ignored.
- The look is kept in save games.

See [campaign map characters](../../descr_ethnicities_ex/#campaign-map-characters-descr_model_strattxt) for how the rest of the characters look.

## superfaction setup

**REX only.** Every superfaction runs its own senate, set up in [descr_senate_ex.txt](../descr_senate_ex/). A `superfaction_setup` block per superfaction changes some of its senate's options for this campaign only, and can give factions their own first missions. The section goes at the end of the file, after the regions:

```
;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;;
; >>>> start of superfaction setup section <<<<

superfaction_setup greek_cities
{
	capital_settlement				Sparta
	superfaction_mode				active
	superfaction_in_senate			yes
	senate_outlives_superfaction	yes
	superfaction_can_attack_members	yes
	default_hostile					slave romans_senate romans_julii romans_brutii romans_scipii

	mission_queue macedon
	{
		major_reward		10	Take_City	Apollonia
		senate_gratitude	10	Take_City	Athens
	}
}
```

Every line is optional, and overrides that senate's value in `descr_senate_ex.txt`. Leave a line out to keep the senate's own value.

| Line | What it does |
|---|---|
| `capital_settlement <settlement>` | The city its factions must hold to win the 'imperator' victory. |
| `superfaction_mode passive\|active` | `active`: the superfaction also plays as a normal faction. |
| `superfaction_in_senate yes\|no` | The superfaction sits in its own senate like its factions. |
| `senate_outlives_superfaction yes\|no` | The senate carries on after its superfaction falls. |
| `superfaction_can_attack_members yes\|no` | An active or player-run superfaction may go to war with (outlaw) its senate's factions. |
| `default_hostile <faction> ...` | The senate's standing targets. Repeat the line to add more. |
| `mission_queue <faction> { }` | The faction's own missions, issued one at a time whenever it has none running. |

A `mission_queue` line is `<reward or penalty> <turns> <mission> [target]`. A faction with a queue doesn't get the classic turn-one mission (Segesta etc.). Missions that can be queued:

| Mission | Target |
|---|---|
| `Help_Player`, `Demand_Suicide` | none |
| `Take_City`, `Enslave_City`, `Exterminate_City`, `Annex_City`, `Blockade_Port` | a settlement |
| `Assassinate` | a character |
| `Exact_Tribute`, `Subjugate`, `Get_Map_Info`, `Make_Trade_Agreement`, `Declare_War`, `Cease_Hostilities`, `Break_Alliance`, `Broker_Peace`, `Appease`, `Attack_Outlaw_Faction` | a faction |

The rewards and penalties are listed on the [descr_senate_ex.txt](../descr_senate_ex/#unit-rewards-and-reward-pools) page.

- The imperial campaign ships with a `romans_senate` block at the original game's values.
- The braces are optional: without them the setup ends at the first line it doesn't know.
- The [Hellenic League example mod](../../../example-mods/enhanced_senate/) has a block for each of its two senates.
