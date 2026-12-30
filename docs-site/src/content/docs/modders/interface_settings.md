---
title: Interface, camera and sound settings (descr_ex.txt)
description: Unit cards, highlights, scrolls, settlement queues, campaign map colours and sound settings in REX and M2EX.
---

**REX and M2EX.** These `data/descr_ex.txt` settings change what players see and hear. Battle camera settings are in [Battle settings](../battle_settings/#camera).

The file is read when the game starts, so restart the game after changing it. A mod without its own `descr_ex.txt` uses the game's. The **Shipped** column is the value in the game's own file, and **Left out** is what you get when your file doesn't have the line.

## Unit highlights in battle

Holding the highlight key (space by default) colours all units.

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `space_unit_highlight` | `true`, `false` | `true` | `true` | Turns the highlight on. |
| `highlight_faction_colour` | `true`, `false` | `false` | `true` | Uses each faction's own colour instead of the three below. |
| `highlight_own_colour` | red green blue, 0-255 | 0 255 0 | the same | Your units. |
| `highlight_allied_colour` | red green blue, 0-255 | 0 0 255 | the same | Your allies' units. |
| `highlight_enemy_colour` | red green blue, 0-255 | 255 0 0 | the same | Enemy units. |
| `highlight_alpha` | 0-127 | 80 | 80 | How strong the colour is. |
| `unit_flash_duration` | 1-600 | 5 | 5 | Seconds a unit flashes when you use the flash button. |
| `unit_flash_frequency` | 1-600 | 5 | 5 | Seconds between flashes. Never more than the duration. |
| `alternate_battle_ui_flash` (REX) | `true`, `false` | `true` | `true` | The faction button in battle flashes your units instead of moving the camera to the general. |

:::note
The shipped files also have a `unit_flash_intensity` line. The game doesn't read it. Use `highlight_alpha`.
:::

## Unit cards above units

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `show_unit_card_always` | `true`, `false` | `false` | `false` | Always shows the card above every unit. |
| `show_general_card_always` | `true`, `false` | `false` | `true` | Always shows the general's portrait, or the captain's unit card. |
| `show_unit_card_size` | 0.5-2.0 | 0.9 | 0.9 | Size of the cards. |

## Missile range

Unit descriptions can show the range of missile units as a number. Players choose the unit of length under **Missile Range** in the in-game **Extended Settings**. Each `unit_range` line adds one choice, in the order of the file:

```
unit_range <name> <per metre> <decimals> <unit> <menu text>
```

| Value | What it is |
|---|---|
| name | One word. The player's choice is saved by it. |
| per metre | How many of the unit make up one metre, 0-100000, with a decimal point and not a comma. 0 shows the original "Long range missiles" texts instead of a number. |
| decimals | Digits after the decimal point, 0-3. |
| unit | Shown after the number: a key in `shared.txt`, or the word itself. |
| menu text | Shown in the dropdown: a key in `menu_english.txt`, or the word itself. |

Every line needs all five values. A line with a mistake is skipped, with a note in the log. `unit_range_default` names the unit used until a player picks another. Without it, that's the first line's.

The shipped files have `classic`, `metres` (the default) and `yards`. A mod whose own file has no `unit_range` line also gets those three.

```
unit_range classic 0 0 - UI_TOGGLE_CLASSIC
unit_range metres 1.0 0 UA_RANGE_UNIT_METRES UI_UNIT_RANGE_METRES
unit_range yards 1.09361 0 UA_RANGE_UNIT_YARDS UI_UNIT_RANGE_YARDS
unit_range_default metres
```

## Controls

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `unit_group_mode` | `new`, `vanilla` | not set | `new` | `new`: G makes a line you can drag, Ctrl+G locks the formation. `vanilla`: G locks the formation, Ctrl+G stretches it into a line. |
| `disable_console` | `true`, `false` | `false` | `false` | Turns the console key off for players. Scripts still work. |

## Scrolls and text

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `scroll_size_x`, `scroll_size_y` | 1.0-2.0 | 1.5 and 1.35 | the same | How much wider and taller the scrolls are. |
| `scroll_offset_left`, `scroll_offset_right` | x y, 0-1000 | 0 0 | 0 0 | Moves the left and right scrolls away from the top corners. |
| `font_gamma` | 0.5-3.0 | not in the file | 1.45 | Thickness of the game's text. 1.0 is the raw font. |
| `hide_age` | `true`, `false` | `false` | `false` | Hides characters' ages. |
| `hide_upgrade_pop` | `true`, `false` | `false` | `false` | Hides how many people a settlement needs to grow to the next level. |
| `minimum_load_time` | seconds, 0 or more | 0 | 0 | Keeps the main loading screen up at least this long, so players can read it. |

The scroll settings only work with the HD interface, when **Resize Scrolls** is ticked in the options.

## Settlement queues

| Setting | Values | REX | M2EX | What it does |
|---|---|---|---|---|
| `settlement_building_queue_limit` | 1-9 | 6 | not set | The most buildings in a settlement's queue. |
| `settlement_recruitment_queue_limit` | 1-11 | 9 | not set | The most units in the recruitment queue. |

In M2EX, when these aren't set, the army size and the panel's rows decide the limits. Lowering a limit never removes orders that are already in a queue. The size of the card grid is set by the [settlement panel layout](../../gettingstarted/configuration/#settlement-panel-layout) settings.

## Campaign map

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `settlement_label_zoom` | `true`, `false` | REX `false`, M2EX not set | `false` | Shrinks settlement labels as the camera moves away. |
| `stratmap_selection_colour` | red green blue, 0-255 | not set | 66 230 0 | Markers around what you select or point at. |
| `stratmap_own_extents_colour` | red green blue, 0-255 | not set | 0 255 32 | How far your characters can move. |
| `stratmap_enemy_extents_colour` | red green blue, 0-255 | not set | 255 255 0 | How far enemies can move. |
| `stratmap_zoc_colour` | red green blue, 0-255 | not set | 190 35 30 | Enemy zones of control. |
| `strat_move_cuts_idle` | `true`, `false` | `false` | `false` | A move order starts at once instead of waiting for the idle animation to end. Useful for long idle animations, such as a rocking ship. |
| `road_wagon_shadows` | `true`, `false` | `true` | `true` | Trade wagons cast shadows. |
| `animated_script_models` | `true`, `false` | `false` | `false` | Models placed by scripts play the animation in their `.cas` file. |

## Observer mode

With `enable_observer_faction true`, the faction page of every campaign offers an **Observer**. The computer then plays every faction and the player only watches. **End Turn** plays a full round.

`observer_faction_position` sets where the emblem sits, as `x y` in the page's own coordinates. Without it the game places the emblem by itself: above the faction symbols in REX, at the bottom of the screen in M2EX.

## Sound

| Setting | Values | Shipped | Left out | What it does |
| --- | --- | --- | --- | --- |
| `rolloff_factor` | 0 or more | REX 0.4, M2EX 0.25 | 1.0 | How quickly battle sounds fade with distance. Lower values carry further. |
| `stratmap_rolloff_factor` | 0 or more | REX 3, M2EX 0.4 | 1.0 | The same on the campaign map. |
| `doppler_factor` | 0 or more | 0.3 | 1.0 | How much sounds change pitch as the camera moves. 0 is off, 1 is realistic. |

## Ship flags (M2EX only)

Ships on the campaign map can fly a flag from a pole, in the style of Empire: Total War, instead of the banner on the sail. The shipped file doesn't list these settings, and the game has no flag art of its own, so a mod has to bring it.

| Setting | Values | Left out | What it does |
|---|---|---|---|
| `etw_ship_flags` | `true`, `false` | `false` | Turns the flags on. |
| `etw_flag_strat_model` | a `descr_model_strat.txt` type | none | A ship model that flies the flag. One line per model, up to 16. |
| `etw_flag_pole` | path from the game folder | `data/banners/etw_flagpole.cas` | The pole. The model needs a `pole` and a `banner` part. |
| `etw_flag_scale` | 0.01-10 | 0.4 | Size of the pole and flag. |
| `etw_flag_folder` | path under `data` | `banners/etw_flags` | Holds one `<faction>.tga` for each faction, plus `strength_back.tga` and `strength_cells.tga`. A faction without a picture keeps the original banner. |
| `etw_flag_cloth` | path under `data` | none | A cloth texture laid over every flag. |
| `etw_flag_navy_colour` | red green blue, 0-255 | 110 200 240 | Colour of the strength marks. |
