---
title: HD terrain
description: High-detail battle terrain in REX and M2EX, its settings in descr_toggles_ex.txt and per-texture lines.
---

**REX and M2EX.** Battles can use a second, high-detail set of ground textures next to the original one. REX ships such a set and uses it by default. M2EX can draw one too, but ships only the original terrain, so a mod has to bring its own textures.

Players switch with **Battle Terrain** in **Extended Options**. A change applies from the next battle.

## how it works

Each choice is a `configuration` in the `BATTLE_TERRAIN` section of [descr_toggles_ex.txt](../descr_toggles_ex/). It names a geography file, and holds the settings for drawing its textures:

```
section BATTLE_TERRAIN
{
	enabled true
	default enhanced

	configuration classic
	{
		geography		descr_geography.txt
		text			UI_TOGGLE_CLASSIC
	}

	configuration enhanced
	{
		geography		descr_geography_ex.txt
		size			8
		macro_size		128
		macro_strength	0.4
		macro_strength_far	0.5
		variation_size	256
		variation_brightness	0.15
		variation_size_far	1024
		variation_brightness_far	0.2
		variation_hue	0.5
		anti_tiling		true
		smooth_blend	10
		normal_strength	0.5
		text			UI_TOGGLE_ENHANCED
	}
}
```

This is the section REX ships. In M2EX the classic file is `descr_geography_new.txt`, and the shipped `enhanced` block is commented out.

- The game keeps a cache next to the geography file, with the same name and `.db`.
- If the geography file is missing or broken, the game uses the classic terrain and writes a warning to the log.
- A setting you leave out uses its default. It isn't taken from the default configuration.
- The log lists the settings in use each time a battle's terrain loads.
- REX's textures are in `data/terrain/battlefield_ex/`. Battle grass has its own section, `BATTLE_GROUND_COVER`.

:::caution
The old `hd_terrain` lines in `descr_ex.txt` (`hd_terrain_tiling`, `hd_terrain_anti_tiling` and so on) no longer do anything. Move their values into the configuration.
:::

## settings

### both games

| Setting | Values | Default | What it does |
|---|---|---|---|
| `anti_tiling` | `true`, `false` | `false` | Hides the visible repeat of the textures when zoomed out. Each patch of ground uses its own random offset (in REX also its own rotation), blended softly where patches meet. |
| `smooth_blend` | 0-128 | 0 | Width in metres over which neighbouring ground types fade into each other. 0 is the original blocky 8 m blend. |
| `normal_strength` | 0.0-1.0 | 1.0 | How much of a texture's normal map (its `pbrn` texture) is used. 0.0 is flat ground. |

### REX only

| Setting | Values | Default | What it does |
|---|---|---|---|
| `size` | 0.25-256 | 16 | Metres of ground one repeat of a texture covers. 16 is the original size. |
| `macro_size` | 1-4096 | 128 | Metres one repeat of the macro layer covers. This is the same texture again, much larger, laid over the ground as soft light and dark patches. |
| `macro_strength` | 0.0-2.0 | 0 | How strong those patches are. |
| `macro_strength_far` | 0.0-2.0 | as `macro_strength` | The same for the scenery outside the battle. |
| `variation_size` | 8-4096 | 256 | Size in metres of the largest drier and greener patches. |
| `variation_brightness` | 0.0-0.5 | 0 | How much those patches brighten or darken the ground. |
| `variation_hue` | 0.0-1.0 | 0 | How much they shift the colour. |
| `variation_size_far` | 8-16384 | as `variation_size` | The patch size for the scenery outside the battle. |
| `variation_brightness_far` | 0.0-0.5 | as `variation_brightness` | The patch brightness for the scenery outside the battle. |

All of these except `size` only work with a geography file other than `descr_geography.txt`. The macro layer and `anti_tiling` need the **High** terrain detail. On **Medium**, the high-detail set shows its textures and variation only.

### M2EX only

| Setting | Values | Default | What it does |
|---|---|---|---|
| `tiling` | 1-5 | 1 | How often a texture repeats. 1 is the original, and each step doubles it along both axes. |
| `far_tiling` | 0-5 | 0 (off) | The tiling level distant ground fades to, so fine textures don't turn into a flat smear. Only works below `tiling`. |
| `far_tiling_range` | start end | 150 600 | Distance in metres from the camera where that fade starts and ends. |
| `macro_colour` | 0.0-1.0 | 0 | How much of the original terrain's large-scale colour variation is laid over each texture. Needs a geography file other than `descr_geography_new.txt`. |
| `brightness_noise` | 0.0-0.5 | 0 | How much the ground's brightness varies in large, soft patches. |

## per-texture lines

A texture can have its own values in a `.txt` file of the same name next to it:

```
data/terrain/battlefield_ex/alpine/summer/oz_grass.tga.dds
data/terrain/battlefield_ex/alpine/summer/oz_grass.txt
```

| Line | Game | What it does |
|---|---|---|
| `size 6` | REX | Overrides `size` for this texture. |
| `macro_size 64` | REX | Overrides `macro_size`. |
| `macro_strength 0.2` | REX | Overrides `macro_strength`, everywhere on the map. |
| `rotation 15` | REX | Limits the random rotation of `anti_tiling` to 15 degrees either way. 0 is none. Use it for textures with a direction, such as sand ripples. |
| `tiling 3.0` | M2EX | Overrides `tiling` for this texture, from 0.0 to 64.0. It counts repeats along each axis: 1.0 is the original, 2.0 is level 2, 4.0 level 3, 8.0 level 4 and 16.0 level 5. |

- The files are read again at every battle load, so restarting the battle applies your edits.
- A `colour R, G, B` line, as in the original battlefield folders, is ignored.
- REX rotates textures, so their normal maps must have green pointing down ("DirectX" style).

This helps because some textures look best large, like rock faces, while others need fine detail, like grass or gravel.

## distant ground

- The far, low-detail ground gets a generated normal map, so distant hills and mountains are lit smoothly instead of looking low-poly.
- Roads and other ground overlays keep their soft, semi-transparent edges on HD terrain.
