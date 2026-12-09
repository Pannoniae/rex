---
title: Campaign terrain
description: The Campaign Terrain option, PBR ground and tile models, data-driven coastlines and the HD mountains.
---

The campaign map's ground art and tile models can come in several interchangeable sets, and players pick one with the **Campaign Terrain** option in **Extended Settings**. REX and M2EX both ship two sets, **Classic** (the original look) and **Enhanced** (new ground art, tile model and coastline textures, and PBR maps). Enhanced is the default in both.

## the Campaign Terrain option

| Where | When it applies |
|---|---|
| **Options** > **Extended Settings** on the main menu. | The next time a campaign map loads. |
| **Extended Settings** in the in-game options menu, on the campaign map. | Straight away: the terrain reloads on the spot. If the new set fails to load, the old one is kept and an error is shown. |

The option works the same in REX and M2EX, isn't shown in multiplayer, and the choice is saved with the other video settings. The dropdown lists the configurations of the `AERIAL_MAP` section of `descr_toggles_ex.txt`, and is hidden when the mod has no such file or section. It's greyed out unless `descr_caps_ex.txt` sets `enable_file_toggles true`.

## the AERIAL_MAP section

The terrain sets are configurations in the `AERIAL_MAP` section of [descr_toggles_ex.txt](../descr_toggles_ex/). That page explains the file format, `enabled`, `default` and the general fallbacks. M2EX ships this section (REX's is the same, except that its `classic` radar line is `radar radar_map2.tga map_radar2.tga`):

```
section AERIAL_MAP
{
	enabled true
	default enhanced

	configuration classic
	{
		ground_types	descr_aerial_map_ground_types.txt
		tile_models		descr_aerial_map_tile_models.txt
		radar			radar_map2.tga radar_map2_winter.tga
		text			UI_TOGGLE_CLASSIC
	}

	configuration enhanced
	{
		ground_types	descr_aerial_map_ground_types_ex.txt
		tile_models		descr_aerial_map_tile_models_ex.txt
		radar			radar_map_enhanced.tga radar_map_enhanced_winter.tga
		text			UI_TOGGLE_ENHANCED
	}
}
```

| Role | File | Built-in |
|---|---|---|
| `ground_types` | A `descr_aerial_map_ground_types`-style file: the ground art. | `descr_aerial_map_ground_types.txt` |
| `tile_models` | A `descr_aerial_map_tile_models`-style file: mountains, cliffs, rivers and other tile models, plus the coastline textures. | `descr_aerial_map_tile_models.txt` |
| `radar` | The campaign radar's picture, and optionally a second one for winter. See [the radar picture](#the-radar-picture). | `radar_map2.tga` |

On top of the general fallbacks:

- Any configuration other than the default borrows the default's ground art for every texture missing on disk, and for every climate its file doesn't describe. So an Enhanced set can replace just a few climates.
- A tile models file must keep the `tile_set` and link names of the original, because the game looks models up by those names. If it can't be used, the default's file is used instead.

The HD campaign map (smooth borders and roads, HD mountains, HD labels and realm names) is a separate row, `AERIAL_MAP_DETAILS`, so any terrain set works with or without it. See [HD mountains](#hd-mountains).

### the Enhanced art

| Art | Folder |
|---|---|
| Ground textures | `data/terrain/aerial_map/ground_types/enhanced/` |
| Tile model textures | `data/terrain/aerial_map/tile_textures/enhanced/` |
| Coastline | `data/terrain/aerial_map/sea/enhanced/` |

Every texture comes with its `_pbr` and `_pbrn` maps.

### the radar picture

The `radar` line picks the picture behind the campaign radar (the minimap), per terrain set:

```
radar			radar_map2.tga radar_map2_winter.tga
```

- The names are file names in the campaign's own map folder (`data/world/maps/campaign/<campaign>/`), not data paths, so every campaign ships its own pictures.
- The second name is optional: it's shown in winter. Without it, or when the campaign lacks that file, winter shows the first picture. The radar switches as the season changes.
- A `.dds` of the same name is used before the file named, so `radar_map2.tga` loads `radar_map2.dds` when there is one. Any size works, also sizes that aren't a multiple of 4.
- A picture only counts when it comes from the mod that holds the campaign (its `descr_strat.txt`) or a higher one. A mod's own campaign never shows the pictures of a vanilla campaign with the same folder name.
- A campaign without the named picture shows its `radar_map2.tga` (see the log).
- A configuration without a `radar` line uses the default configuration's pictures.

The [generate_radar](../../game-mechanics/console_commands/#generate_radar) console command draws a radar picture from the campaign map as it looks with the current terrain settings, in the current season.

| Game | Campaigns with Enhanced radar pictures (summer and winter) |
|---|---|
| REX | `imperial_campaign`, BI's `barbarian_invasion`, Alexander's `Alexander` |
| M2EX | `imperial_campaign`, and the four Kingdoms campaigns |

## ground types settings

These go at the top of a `descr_aerial_map_ground_types` file, outside any `climate` block, and apply to every texture in that file. So Classic and Enhanced can be tuned separately.

| Setting | Range | Default | What it does |
|---|---|---|---|
| `texture_density` | 0.25-8 | 1.0 | Resolution of the art compared with vanilla. 2x resolution art with `texture_density 2` covers the same ground as vanilla, twice as sharp. |
| `blend_smoothness` | 1-4 | 1.0 | How soft the borders between ground types are. 1 is the original blend, which follows the tile grid in steps. Higher values give wider, noise-broken borders, so coasts and field edges meander. 2-3 is a good start. |
| `pbr_normal_strength` | 0-8 | 2.0 | Strength of the `_pbrn` relief. 1 = as authored, more exaggerates it. |
| `pbr_wetness_strength` | 0-4 | 1.0 | Scale of the `_pbrn` wetness (its alpha). 0 = off. |
| `pbr_wet_darken` | 0-1 | 0.6 | How much fully wet ground darkens. |
| `pbr_wet_roughness` | 0.02-1 | 0.2 | Roughness of the water film. Lower = a tighter sun glint. |
| `pbr_wet_reflectance` | 0-1 | 0.02 | How much the water film reflects head-on. Water is 0.02. |

The shipped REX Enhanced file uses:

```
texture_density 4

blend_smoothness 2.0

pbr_normal_strength		2.0
pbr_wetness_strength	1.0
pbr_wet_darken			0.6
pbr_wet_roughness		0.2
pbr_wet_reflectance		0.02
```

### ground PBR maps

Each ground texture can have two PBR maps next to it, as `.dds` only. For `alpine.dds` (or `alpine.tga`):

| File | Channels |
|---|---|
| `alpine_pbr.dds` | R = metal (0 for ground), G = ambient occlusion (white = none), B = emissive (0), A = roughness (white = matte) |
| `alpine_pbrn.dds` | RG = tangent-space normal (DirectX, green down), B ignored, A = wetness (white = dry, black = wet) |

- Wet areas get darker and glossy, and pooled water flattens the normal.
- Use DXT5/BC3 or BC7 for `_pbrn` to keep the alpha. DXT1 and BC5 have no alpha, so the ground reads as dry.
- Either map can be missing: flat, matte and unoccluded ground stands in.
- They may be smaller than the texture itself (for example 512 next to a 1024 texture), and each covers one repeat of it.

### the snow ground type

Next to the original ground types, a climate block can have an optional `snow` line. It's the snow the [HD mountains](#hd-mountains) draw above the snowline. Like every ground type line it takes a summer texture and an optional winter one:

```
snow				snow_mountain.tga		snow_thick.tga
```

A climate without a `snow` line uses its winter `mountains_high` texture all year (its summer one when it has no winter one), so existing files need no changes.

The shipped files have `snow` lines for the climates whose mountains turn white in winter:

| File | Climates |
|---|---|
| REX Classic and Enhanced | `default`, `highland`, `alpine`, `sub_arctic`: `arctic` all year |
| M2EX Classic and Enhanced | `default`, `temperate_deciduous_forest`, `temperate_coniferous_forest`, `highland`, `alpine`: `snow_mountain`, `snow_thick` in winter. `tropical`: `temperate_mountain_small`, `snow_mountain` in winter |

## tile models settings

These go at the top of a `descr_aerial_map_tile_models` file.

### texture_path

```
texture_path	data\terrain\aerial_map\tile_textures\enhanced
```

The folder the tile model textures (mountains, cliffs, rivers, volcanoes and so on) are loaded from, including its `winter\` and `<climate>\summer|winter\` subfolders. The default is `data\terrain\aerial_map\tile_textures`. Any texture missing from the folder comes from the default folder, so an override folder only needs the textures it changes. One folder, no spaces.

### tile model PBR maps

Tile model textures can carry the same `_pbr` and `_pbrn` maps as the ground, placed next to the texture with the suffix before the extension:

```
tile_textures\enhanced\cliff.tga.dds
tile_textures\enhanced\cliff_pbr.tga.dds
tile_textures\enhanced\cliff_pbrn.tga.dds
```

The `_pbrn` map is only used when the `_pbr` map is there too.

### coastline textures

```
surf_texture	data\terrain\aerial_map\sea\enhanced\surf2b.tga
beach_texture	data\terrain\aerial_map\sea\enhanced\beach_strip.tga
```

The surf and the beach strip drawn along every coast. The defaults are `data\terrain\aerial_map\sea\surf2b.tga` and `beach_strip.tga`, and a missing file keeps the default. A `.dds` next to the named `.tga` is used first. Switching Campaign Terrain in a campaign swaps them straight away.

The coastline doesn't use PBR maps yet, so `_pbr` and `_pbrn` files next to these textures are ignored for now.

## HD mountains

With the HD campaign map on, the mountains and hills are drawn as relief made from the map itself, instead of the mountain and hill tile models. The relief stands as tall as the model it replaces, runs along the mountain chain, and is display only: gameplay never sees it.

The HD map is the `AERIAL_MAP_DETAILS` row of [descr_toggles_ex.txt](../descr_toggles_ex/), on in its `enhanced` configuration (`terrain procedural`). Both games ship it on by default.

The relief's textures and shape are set in the `mountains` section of `data/descr_aerial_map_ex.txt`.

### the mountains section

```
mountains
{
    models              terrain/aerial_map/tile_models/mountains/
    hd_rock             mountains_low
    hd_peak             mountains_high
    hd_snow             snow
    hd_snowline         0.7    0.45

    hd_height           1.4
    hd_sharpness        2.7
    hd_base             0.1
    hd_ridge_frequency  0.75
    hd_ridge_stretch    1.5
    hd_detail           3

    climate sandy_desert
    {
        hd_snowline   none
    }

    climate rocky_desert
    {
        hd_snowline   none
    }
}
```

- Lines written straight in the section apply to every climate.
- A `climate <name>` block (a climate of `descr_climates.txt`) overrides them for that climate, line by line. Anything it leaves out comes from the section.
- A `climate default` block works too and is the same as writing the lines in the section. The same goes for the `roads` and `cliffs` sections.
- Where two climates meet, their looks and shapes blend into each other over about a tile.

### textures

Each layer names a ground type of the active `descr_aerial_map_ground_types` file, not a texture. It takes that climate's texture for that ground type, its winter one in winter, at the ground's own tiling. So the mountains follow the Campaign Terrain option: Classic and Enhanced each bring their own art. A `.dds` next to the texture is used as on the ground, but the layers don't use the `_pbr` and `_pbrn` maps yet.

| Setting | Default | What it's drawn on |
|---|---|---|
| `hd_rock` | `mountains_low` | Going up the mountain and on steep faces. |
| `hd_peak` | `mountains_high` | The upper part of the mountain, from about 40% of the tallest mountain's height. |
| `hd_snow` | `snow` | Above the snowline. See [the snow ground type](#the-snow-ground-type). |
| `hd_snowline` | `0.7 0.45` | Where the snow starts, as a fraction of the map's tallest mountain: summer, then an optional winter value. Above 1 means never. `none` = no snow at all. |

Any ground type works, for example `hd_rock hills`. An unknown ground type is skipped with a note in the log.

`hd_snow_line` was renamed `hd_peak` and now takes a ground type. An old `hd_snow_line` line is skipped with a note in the log.

### shape

| Setting | Range | Built-in | What it does |
|---|---|---|---|
| `hd_height` | 0-10 | 1.0 | The height, times the height of the mountain models. Hills keep their own height. |
| `hd_sharpness` | 0.25-8 | 1.0 | Above 1: narrower, pointier peaks with wider valleys between them. Below 1: rounder. |
| `hd_base` | 0-1 | 0.3 | How much of the height all of a range keeps, the valleys included. 0 = valleys down to the ground. |
| `hd_ridge_frequency` | 0.05-4 | 0.55 | Ridges per tile. Higher = more, smaller peaks. |
| `hd_ridge_stretch` | 0-8 | 1.5 | How much longer than wide a ridge gets along a range. 0 = round peaks, higher = long ridges following the range. |
| `hd_detail` | 1-5 | 3 | Noise layers, each twice as fine. More = rougher ridges. Above 3 the finest layer is smaller than the terrain mesh can show. |

The built-in values are the shape the HD mountains had before these settings existed. Both games ship spikier mountains: `hd_height 1.4`, `hd_sharpness 2.7`, `hd_base 0.1` and `hd_ridge_frequency 0.75`. A value outside its range is skipped with a note in the log.

### trying out changes

The `reload_campaign_terrain` console command, or switching the Campaign Terrain option in a campaign, reads `descr_aerial_map_ex.txt` again and rebuilds the mountains, so you can tune them without restarting.
