---
title: Battle settings (descr_ex.txt)
description: Camera, time, lighting, torches, corpses, dismounting and terrain brightness settings for battles in REX and M2EX.
---

**REX and M2EX.** These `data/descr_ex.txt` settings change how battles look and play. Settings for one game only are marked.

The file is read when the game starts, so restart the game after changing it. A mod without its own `descr_ex.txt` uses the game's. The **Shipped** column is the value in the game's own file, and **Left out** is what you get when your file doesn't have the line.

## Camera

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `camera_min_height` | 0.1 or more | 0.1 | 0.1 | How close to the ground the battle camera can go. |
| `camera_max_height` | the minimum or more | 100 | 100 | How far up it can go. |
| `snap_battle_camera` | `true`, `false` | `false` | `false` | Clicking a unit or its card moves the camera there at once, without turning it. |
| `allow_underwater_camera` | `true`, `false` | `false` | `false` | Lets the camera go below the water. |
| `underwater_camera_depth` | 0 or more | not set | no limit | How deep it can go. The sea floor always stops it. |

## Time and light

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `battle_time_multiplier` | 0 or more | REX 1.0, M2EX 0.25 | the same | How fast the clock, sun and night move on. 0 stops them. |
| `torch_bearer_ratio` | 0-1 | 0.25 | 0.12 | In night battles, the share of a unit's men who carry a lit torch. |
| `torch_bearer_ratio_max` | the ratio above, up to 1 | 0.5 | 0.3 | The largest share that can carry one. |
| `ground_albedo_scale` | 0.01-100 | REX 1.0, M2EX 1.5 | 1.0 | Brightens or darkens the ground textures. A mod with its own terrain textures should set its own value. |

These are for REX only:

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `solar_lighting` | `true`, `false` | `true` | `true` | The light follows the real sun for the date and place. `false` is the original lighting, where each hour always looks the same. |
| `lens_flare` | `true`, `false` | `false` | `false` | The original game's lens flare. |
| `cloud_drift_speed` | 0-360 | 30 | 0 | How fast clouds move, in degrees per minute in a 10 m/s wind. 0 keeps them still, as in the original. |
| `cloud_sunset_rim_strength` | 0-2 | 0.45 | 0 | How strongly a low sun lights the edges of clouds. 0.2 to 0.8 looks best. |

You can try most of these during a battle with the [console commands](../../game-mechanics/console_commands/) `battle_time_multiplier`, `solar_lighting`, `lens_flare`, `cloud_drift` and `cloud_sunset_rim`.

## Fighting

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `wall_melee_hit_chance_multiplier` | 0-10 | 2.0 | 2.0 | Multiplies the hit chance of men fighting hand to hand on a wall. 2.0 is the original, 1.0 is no bonus. |
| `min_rightclick_drag` | 10-100 | 25 | 25 | How far you must drag with the right button before the formation preview shows. |

### Computer armies that dismount

In field battles of a campaign, a defending computer army that is short of infantry puts some of its heavy cavalry on foot before it deploys. The heaviest units go first, and the general's bodyguard always stays mounted. Sieges don't use these settings.

| Setting | Values | Shipped (M2EX) | Left out | What it does |
|---|---|---|---|---|
| `ai_dismount_field` | `true`, `false` | `true` | `true` | Turns this on. |
| `ai_dismount_infantry_share` | 0-1 | 0.4 | 0.4 | It only happens when less than this share of the army is infantry. |
| `ai_dismount_max_share` | 0-1 | 0.5 | 0.5 | The largest share of the heavy cavalry that dismounts. It rounds down, so a single unit stays mounted. |
| `ai_dismount_min_armour` | 0-63 | 0 | 0 | Only units with at least this armour on foot dismount. |

REX reads the same settings, but its shipped file doesn't list them.

To turn dismounting off for a whole mod, players included, use `horse_rework 0` in [descr_caps_ex.txt](../descr_caps_ex/).

## Corpses and blood

| Setting | Values | Shipped | Left out | What it does |
|---|---|---|---|---|
| `corpse_limit` | 1 or more | 1600 | 1600 | The most corpses on the battlefield. Above it, the oldest ones disappear. |
| `blood_pool_limit` | 0-4096 | 192 | 192 | The most blood marks on the ground, streets, walls and bridges together. Above it, new ones replace the oldest. Drops in the air use a quarter of this number. 0 turns them off. Only for looks. |
| `unit_overlays` (REX) | `enabled`, `disabled` | `disabled` | `disabled` | Dirt, snow and blood on soldiers. |

What happens to men who die in the water is set by the [`water_corpses`](../../gettingstarted/configuration/#bodies-in-the-water) settings.

## Range indicator

The circle around ranged units has its own colour and softness settings, `range_indicator_colour`, `range_indicator_peak_alpha`, `range_indicator_floor_alpha`, `range_indicator_falloff` and `range_indicator_fuzz`. There's an example in the [configuration guide](../../gettingstarted/configuration/#descr_ex).

## Multiplayer

All players need the same values for the settings that change the fight itself: `wall_melee_hit_chance_multiplier`, the `ai_dismount` settings and, in REX, `corpse_limit`. Corpses get in the way of soldiers in REX, so a different limit makes the players' battles drift apart. In M2EX corpses are only for show.

## Differences between the games

| | REX | M2EX |
|---|---|---|
| `battle_time_multiplier` | 1.0 | 0.25 |
| `ground_albedo_scale` | 1.0 | 1.5 |
| `range_indicator_falloff` | 0.30 | 0.18 |
| `corpse_limit` | must match in multiplayer | only for show |
| `solar_lighting`, `lens_flare`, `cloud_drift_speed`, `cloud_sunset_rim_strength`, `unit_overlays` | yes | not used |
