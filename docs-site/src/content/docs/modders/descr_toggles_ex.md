---
title: descr_toggles_ex.txt
description: Player-selectable data configurations and options, picked from dropdowns in the Extended Options menu.
---

`data/descr_toggles_ex.txt` lets a mod ship several interchangeable sets of data files for a game feature, and lets players pick one from a dropdown in the **Extended Options** menu (the **Extended Settings** button in the options menus). It also sets up the **Interface** and **Army Size** choices. It works in REX and M2EX.

Each `section` is one game feature and becomes one row of Extended Options. Each `configuration` (or `option`) in it is one entry in that row's dropdown.

## turning it on

The toggles only take effect when `descr_caps_ex.txt` sets:

```
enable_file_toggles  true
```

Without it (the default, so a mod without its own `descr_caps_ex.txt` keeps its own files), every section uses its `classic` configuration. Interface starts on `classic` and still offers `rescaled`, but not `hd`. Army Size uses `20`. Missile Range works either way. The other rows still show, greyed out, with a tooltip saying the mod hasn't enabled file toggles.

Every file-based section must have a configuration named `classic`, normally the built-in files. A section without one is ignored. `ETHNICITY_VARIATION` and `UNIT_RANGE` are the exceptions.

## format

```
section <SECTION_NAME>
{
  enabled <true|false>
  visible <true|false>
  default <name>
  display <dropdown|trackbar>

  configuration <name>
  {
    <role> <filename>
    <setting> <value>
    text <KEY>
  }
}
```

| Line | What it does |
|---|---|
| `enabled true` / `false` | `true`: players choose any configuration. `false`: the dropdown shows the default greyed out, and the default is always used. Handy for a mod that wants to force its own files. |
| `visible true` / `false` | Optional, `true` when left out. `false`: the row doesn't show at all, in any menu, and the rows below move up. The default is always used. |
| `default <name>` | The configuration used until a player picks another one, and the one other configurations fall back to. An unknown name uses `classic`. |
| `display dropdown` / `trackbar` | Optional, `dropdown` when left out. `trackbar` shows a slider instead, with one step per configuration in the file's order, and the configuration it's on: in its label on the main menu ("Soldier Variety: Medium"), above the slider in the in-game menus. In M2EX the main-menu slider takes effect with **Apply**, like the other options there. |
| `configuration <name>` | A unique name (not case sensitive). The player's choice is saved by this name, so renaming a configuration resets players to the default. |
| `<role> <filename>` | One line per data file the configuration replaces. Which roles exist depends on the section, see [sections](#sections). The `AERIAL_MAP` `radar` role takes a second file name for winter. |
| `<setting> <value>` | A setting of the configuration, for sections that have them (`BATTLE_TERRAIN`, `UNIT_RANGE`). A setting it leaves out takes its classic value; settings are not taken from the default configuration. |
| `text <KEY>` | The `menu_english.txt` key shown in the dropdown. The configuration's name is shown when it's missing. |

File paths are relative to the `data` folder, and a mod's `data` folder is checked first. Lines starting with `;` are comments.

## options (UI and ARMY_SIZE)

`UI`, `ARMY_SIZE`, `CAMPAIGN_SEA` and `CAMPAIGN_LAND_BRIDGES` are choice-only sections: they name no data files, the player's choice is saved in the preferences, and the game acts on the chosen name. They list `option` blocks instead of configurations:

```
section ARMY_SIZE
{
  enabled true
  default 20

  option 20
  {
    text UI_ARMY_SIZE_20
  }

  option 20_40
  {
    text UI_ARMY_SIZE_20_40
  }

  option 40
  {
    text UI_ARMY_SIZE_40
  }
}
```

- The option names are fixed by the game. A mod can't add, rename or remove them; it can only change their `text`, the `default` and `enabled`.
- Every option of the section must be listed. UI and CAMPAIGN_SEA show them in the file's order; ARMY_SIZE and CAMPAIGN_LAND_BRIDGES in the game's order, because the game reads them by position. A missing option is logged and stops the game with an error naming it.
- An unknown option name, or a line other than `text`, is skipped with a note in the log.
- `text` is optional; without it the game's own text is used.

| Section | Options |
|---|---|
| `UI` | `rescaled`, `classic`, `hd` |
| `ARMY_SIZE` | `20`, `20_40`, `40` |
| `CAMPAIGN_SEA` | `classic`, `pbr` |
| `CAMPAIGN_LAND_BRIDGES` | `classic`, `off`, `enhanced` |

## fallbacks

- A configuration doesn't have to name every role. A role it leaves out uses the default configuration's file, and failing that the section's built-in file.
- Configurations without any file, or with a duplicate name, are skipped with a note in the log. Unknown roles are ignored.
- A section with no usable configuration, a missing section or a missing file falls back to the feature's built-in files, and its row is hidden.
- A mod without its own `descr_toggles_ex.txt` inherits the game's. Its `classic` configurations still read the mod's own built-in files (its own `descr_aerial_map_ground_types.txt`, and so on); the other configurations read the files they name, the mod's copy first. A mod with its own `descr_geography.txt` keeps it over an inherited `descr_geography_ex.txt`. Ship your own `descr_toggles_ex.txt` to describe your own sets.

The file is read once, when the game first needs it.

## where the rows show

Each row's places are fixed by the game, not by this file, because whether a choice can safely change in a given place is an engine property:

| Section | Main menu | Campaign | Battle | Multiplayer |
|---|---|---|---|---|
| `AERIAL_MAP` | yes | yes | no | no |
| `AERIAL_MAP_DETAILS` | yes | yes | no | no |
| `BATTLE_TERRAIN` | yes | yes | no | no |
| `BATTLE_GROUND_COVER` (REX) | yes | no | yes | yes |
| `ETHNICITY_VARIATION` | yes | yes | yes | yes |
| `BATTLE_WATER` | yes | yes | no | no |
| `UI` | yes | yes | yes | yes |
| `UNIT_RANGE` | no | yes | yes | yes |
| `ARMY_SIZE` | yes | no | no | no |
| `CAMPAIGN_SEA` | yes | yes | no | yes |
| `CAMPAIGN_LAND_BRIDGES` | no | yes | no | yes |

- **Main menu** is **Options** > **Extended Settings** on the main menu; **Campaign** and **Battle** are **Extended Settings** in the in-game options menu.
- In a multiplayer game only the rows marked **Multiplayer** show. Multiplayer games pick their army size on the host page instead.
- Rows that don't show leave no gap: the rows below move up. A section with `visible false` never shows a row.
- A row the mod has locked (`enabled false`, or `enable_file_toggles` off) shows its value greyed out, with a tooltip saying why.
- When every row of a menu is locked, the **Extended Settings** button that opens it is greyed out too, with a tooltip saying the mod hasn't enabled any extended options.

## sections

| Section | Feature | Roles | Guide |
|---|---|---|---|
| `AERIAL_MAP` | Campaign map terrain. Changing it in a campaign reloads the terrain straight away. | `ground_types`, `tile_models`, `radar` | [Campaign terrain](../campaign_terrain/) |
| `AERIAL_MAP_DETAILS` | The HD campaign map, independent of the `AERIAL_MAP` art set. Changing it in a campaign reloads the terrain straight away. | none, only the settings `lines`, `terrain`, `labels`, `realm_names`, see [the HD campaign map](#the-hd-campaign-map-aerial_map_details) | [HD mountains](../campaign_terrain/#hd-mountains) |
| `BATTLE_TERRAIN` | Battle map terrain. Applies from the next battle. | `geography`, plus settings for how the ground is drawn, which differ between the games | [HD terrain](../hd_terrain/#settings) |
| `BATTLE_GROUND_COVER` | REX only. Battle grass. Applies at once, also during a battle. | `ground_cover` | |
| `ETHNICITY_VARIATION` | How many different faces, bodies and torsos soldiers of units with ethnicities wear. Applies from the next battle. Its first configuration is the classic one: no configuration needs the name `classic`. Without this section there is no variation (every soldier of a model the same look). | none, only the setting `textures`, see [soldier variety](#soldier-variety-ethnicity_variation) | [descr_ethnicities_ex.txt](../descr_ethnicities_ex/) |
| `BATTLE_WATER` | Battle water. Applies at once; the water never changes under a running battle. In multiplayer every player needs the same water configuration and file. | `water` (`none` for the classic water), `effects` | [descr_water_ex.txt](../descr_water_ex/), [water effects](../water_effects/) |
| `UI` | Interface style: `classic`, `rescaled` (the classic interface on a bigger canvas shaped like your screen) or `hd`. Applies at once. | none, see [options](#options-ui-and-army_size) | |
| `ARMY_SIZE` | Army size: `20` (20 everywhere), `20_40` (20 on the campaign, up to 40 in a large battle) or `40` (40 everywhere). | none, see [options](#options-ui-and-army_size) | |
| `CAMPAIGN_SEA` | The campaign map's sea: `classic` or `pbr` (detailed waves that reflect the sky). `pbr` needs `pbr_waves_normal.tga.dds` and `pbr_sky_probe.tga.dds` in `data/terrain/aerial_map/sea/`; without them the classic sea is drawn. Without `enable_file_toggles` it's locked on `classic`. Purely visual. | none, see [options](#options-ui-and-army_size) | |
| `CAMPAIGN_LAND_BRIDGES` | How the campaign map shows its land bridges: `classic` (green arrows), `off` or `enhanced` (a dotted line, piers and boats). `enhanced` is only offered when `descr_aerial_map_ex.txt` has a `landbridges` section. Without `enable_file_toggles`, or without this section, it's locked on `classic`. Purely visual, applies at once. | none, see [options](#options-ui-and-army_size) | [map_features.tga](../campaign/map_features/#how-they-look) |
| `UNIT_RANGE` | How unit descriptions show the range of missile units. Works without `enable_file_toggles`. Only for looks. | none, only the settings `per_metre`, `decimals`, `unit`, see [missile range](#missile-range-unit_range) | |

The comments at the top of the shipped `descr_toggles_ex.txt` describe every role and setting in detail.

### soldier variety (ETHNICITY_VARIATION)

The configurations of `ETHNICITY_VARIATION` name no files, only how many face, body and torso textures of each skin folder load for a battle, `textures`:

| Value | What it does |
|---|---|
| `1` to `64` | The first that many textures by number (`face_00`, `face_01`, ...) of each folder; young and old folders count apart. |
| `unlimited` (or `-1`) | Every texture. |
| `no_variation` (or `0`) | No variation: every soldier of a unit type and model wears the same look per ethnicity, its [predefined combination](../descr_ethnicities_ex/#predefined_combinations), else one picked at random. Only those textures load. |

Without this section, or a configuration without a `textures` line, there is no variation. Fewer textures use less video memory and need fewer draws. Hair, beard and moustache styles are not limited.

The first configuration is the classic one, used while `enable_file_toggles` is off. For example:

```
section ETHNICITY_VARIATION
{
	enabled true
	default low

	configuration off
	{
		textures		no_variation
		text			UI_ETHNICITY_VARIATION_OFF
	}

	configuration low
	{
		textures		1
		text			UI_ETHNICITY_VARIATION_LOW
	}

	configuration medium
	{
		textures		3
		text			UI_ETHNICITY_VARIATION_MEDIUM
	}

	configuration high
	{
		textures		5
		text			UI_ETHNICITY_VARIATION_HIGH
	}

	configuration very_high
	{
		textures		10
		text			UI_ETHNICITY_VARIATION_VERY_HIGH
	}

	configuration extreme
	{
		textures		unlimited
		text			UI_ETHNICITY_VARIATION_EXTREME
	}
}
```

With `enabled false` every player gets the default; `enabled true` lets players choose.

### missile range (UNIT_RANGE)

Each configuration of `UNIT_RANGE` is a unit of length. The shipped file has `classic`, `metres` (the default) and `yards`, and you can add as many of your own as you like. A mod whose own file has no `UNIT_RANGE` section still offers those three. To hide the choice, write a section with `visible false`.

| Setting | Values | What it does |
|---|---|---|
| `per_metre` | 0.00001-100000 | How many of the unit make up one metre. Use a decimal point, not a comma. Without this line, the configuration shows the original "Long range missiles" texts. |
| `decimals` | 0-3 | Digits after the decimal point. 0 when left out. |
| `unit` | a word | The unit's name after the number: a key in `shared.txt`, or the name itself. The configuration's name when left out. |

For example:

```
	configuration yards
	{
		per_metre		1.09361
		unit			UA_RANGE_UNIT_YARDS
		text			UI_UNIT_RANGE_YARDS
	}
```

A changed choice shows the next time a unit description opens. An unknown `default` uses the first configuration.

### the HD campaign map (AERIAL_MAP_DETAILS)

The configurations of `AERIAL_MAP_DETAILS` name no files, only settings. A setting a configuration leaves out is off, so `classic` needs no lines at all. Both games ship:

```
section AERIAL_MAP_DETAILS
{
	enabled true
	default enhanced

	configuration classic
	{
		text			UI_TOGGLE_CLASSIC
	}

	configuration enhanced
	{
		lines			smooth
		terrain			procedural
		labels			hd
		realm_names		on
		text			UI_TOGGLE_ENHANCED
	}
}
```

| Setting | Values | What it does |
|---|---|---|
| `lines` | `smooth`, `classic` | `smooth`: region borders and roads drawn as smooth curves instead of following the tile grid. |
| `terrain` | `procedural`, `classic` | `procedural`: mountains and hills drawn as relief made from the map instead of the tile models, and rivers as smooth ribbons. Its textures and shape are set in `descr_aerial_map_ex.txt`, see [HD mountains](../campaign_terrain/#hd-mountains). |
| `labels` | `hd`, `classic` | `hd`: settlement labels as `descr_settlement_labels_ex.txt` describes them. |
| `realm_names` | `on`, `off` | `on`: the realm names show on the normal map too, not only in the political and diplomatic map modes. |

### army size and the settlement browser (M2EX)

In M2EX the army size also sets the settlement browser layout and the settlement queues:

| | 20 and 20/40 (as in the original game) | 40 |
|---|---|---|
| Construction queue | 6 buildings | 9 buildings |
| Recruitment queue | 9 units | 11 units |
| Building and unit cards | original size | smaller, so more fit per row |

The queue limits apply to players and the AI alike.
