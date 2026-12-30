---
title: Frozen sea (map_frozen.tga)
description: Sea tiles that freeze in winter or all year on the campaign map of REX and M2EX.
---

**REX and M2EX.** A campaign map can have sea that freezes in winter, or that is always ice. Ships can't sail through it. This is off by default.

## Turning it on

1. Put a `map_frozen.tga` next to the campaign's `map_regions.tga`, with the same width and height.
2. Paint the sea tiles in these colours:

| Colour | Red green blue | What it is |
|---|---|---|
| White | 255 255 255 | always frozen, drawn as glaciers |
| Grey | 128 128 128 | always frozen, drawn as flat ice |
| Light blue | 128 192 255 | frozen on winter turns |
| Black | 0 0 0 | open water |

3. Set this in `descr_ex.txt`:

```
frozen_sea_tiles true
```

Without `map_frozen.tga` nothing changes, even with the setting on.

The campaign editor can paint the file for you in its **Frozen sea** mode. It saves the file once the map has any ice.

## How it plays

- Ships can't enter frozen tiles.
- A fleet on a tile that freezes is stuck there until it thaws. Nothing can attack it, and it can't attack.
- Armies can still board a stuck fleet, or land from it.
- The tile in front of a port never freezes.

## How it looks

These `descr_ex.txt` settings change the flat ice. The glaciers are models in `data/terrain/aerial_map/frozen_sea`.

| Setting | Values | Default | What it does |
|---|---|---|---|
| `frozen_sea_winter_texture` | path under `data` | `terrain/aerial_map/frozen_sea/ice.tga` | Texture of the winter ice. |
| `frozen_sea_texture_tiles` | 0.25-100 | 4 | How many map tiles one repeat of it covers. |
| `frozen_sea_winter_opacity` | 0-1 | 0.8 | How solid it looks. |
| `frozen_sea_floe_texture` | path under `data` | `terrain/aerial_map/frozen_sea/ice2.tga` | Texture of the ice that never melts. |
| `frozen_sea_floe_texture_tiles` | 0.25-100 | 4 | How many map tiles one repeat of it covers. |
| `frozen_sea_floe_opacity` | 0-1 | 1 | How solid it looks. |
