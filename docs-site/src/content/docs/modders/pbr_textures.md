---
title: PBR maps for models
description: The _pbr and _pbrn maps of battle and campaign map models, found next to the texture or named with a pbr_texture line.
---

Battle models (`descr_model_battle.txt`) and campaign map models (`descr_model_strat.txt`) can have two extra maps next to their texture, in REX and M2EX:

| File | What it holds |
|---|---|
| `<texture>_pbr` | R metal, G ambient occlusion, B emissive, A roughness |
| `<texture>_pbrn` | the normal map |

## found next to the texture

Without anything else, the game looks for them next to each texture: for `german_assault_var1.tga` it tries `german_assault_var1_pbr.tga` and, when that exists, `german_assault_var1_pbrn.tga`. Every texture costs these look-ups, and the maps must sit beside it with these names.

## pbr_texture lines

A `pbr_texture` line names the map instead, so the game doesn't look for it:

```
type                ww2_german_assault_var1
...
pbr_texture         data/models_unit/germans/textures/german_assault_var1_pbr.tga
texture             germans, data/models_unit/germans/textures/german_assault_var1.tga
```

`pbr_texture [<faction>,] <path>`:

| Part | What it is |
|---|---|
| `<faction>` | The `texture` line of this faction gets the map. Without a faction (or with `all`) every other texture of the model gets it, in REX and on the campaign map also the `.cas` file's own texture. |
| `<path>` | The `_pbr` map, found like the `texture` line's path. |

- Name only the `_pbr` map: its normal map is the same name with `_pbr` changed to `_pbrn` (`x_pbr.tga` → `x_pbrn.tga`, in M2EX also `x_pbr.texture` → `x_pbrn.texture`). When there is no such file the texture has the `_pbr` map alone.
- The line may come before or after the `texture` lines.
- Several models can share one map, and textures can use another texture's map: the line says which.
- A missing file or an unknown faction is an error; that texture then looks for its maps next to it as before.
- In M2EX battle models the `_pbrn` map wins over the normal map of the `texture` line.
- `texture_attachments` and `texture_part` textures don't take `pbr_texture` lines.
- A texture has one set of maps: when two models use the same texture with different `pbr_texture` lines, the one loaded last counts for both.
