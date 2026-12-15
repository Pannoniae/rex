---
title: descr_ethnicities_ex.txt
description: Skins, ethnicities and ethnic mixes - which face, body, hair and beard textures characters get, and in what mix.
---

**REX and M2EX.** `data/descr_ethnicities_ex.txt` describes how people look: the texture sets (skins) for faces, bodies, hair and beards, the ethnicities that pick hair and beard styles and hair colours from them, and ethnic mixes that say how common each ethnicity is in a region or for other data that refers to the mix by name.

The file is optional: without it nothing changes. The game reads and checks it at startup and reports what it found in the log:

```
descr_ethnicities_ex.txt: 8 skins, 12 ethnicities and 2 ethnic mixes in database
```

Colours are named in [descr_colours_ex.txt](../descr_colours_ex/), which is read first.

Both files are read again when a battle loads, if they changed on disk, so you can edit them without restarting the game: the changes show in the next battle.

## layout

The file has four sections, read in this order: `skin`, then `ethnicities`, then `predefined_combinations` and `ethnic_mix`. An ethnicity can only use a skin defined above it, and a combination or mix only ethnicities defined above it. A `{` can end its header line or stand on the next line. Lines starting with `;` are comments. Names are not case sensitive.

```
skin
{
  <skin name>
  {
    male    <root folder>
    female  <root folder>
  }
}

ethnicities
{
  <name> [uses <ethnicity>]
  {
    ...
  }
}

predefined_combinations
{
  <name>
  {
    <ethnicity|default>  <field> <value>, ...
  }
}

ethnic_mix
{
  <name>
  {
    variant
    {
      ethnicity     <ethnicity name>
      distribution  <percent>
    }
  }
}
```

## skin

A skin gives each gender a root folder. On its own, a root folder uses the default layout:

| Texture | Folder | Files |
|---|---|---|
| `face` | `<root>/face` | `face_00.tga.dds`, `face_01.tga.dds`, ... |
| `body` | `<root>/body` | `body_00.tga.dds`, ... (arms and legs) |
| `torso` | `<root>/torso` | `torso_00.tga.dds`, ... (torso and pelvis) |
| `hair` | `<root>/hair` | `hair_00.tga.dds`, ... |
| `beard` | `<root>/beard` | `beard_00.tga.dds`, ... |
| `moustache` | the beard's | the beard's |

In M2EX the textures can also be M2's own `.texture` files (`face_00.texture`, ...), which are looked for first; `.tga.dds` and `.dds` work in both games. [dds_to_texture.py](../rex_models_to_m2ex/#textures) turns one into the other.

A block after the root folder changes any of that, one line per texture:

```
african
{
  male    data/ethnicities/male/african
  {
    face    folder face,   old_folder face/old
    body    folder body,   old_folder body/old,   prefix bodytest
    torso   folder body,   old_folder body/old,   prefix torso
    hair    folder hair
    beard   folder beard
  }
  female  data/ethnicities/female/african
}
```

| Field | What it does | Default |
|---|---|---|
| `folder <path>` | The folder holding these textures. | the texture's name (`face`, `body`, ...) |
| `old_folder <path>` | The folder used for old characters. | `folder` |
| `prefix <name>` | The start of the file names: `<prefix>_00.tga.dds`, `<prefix>_01.tga.dds`, ... | the texture's name |

Every field is optional. Paths are relative to the root folder; a path starting with `data/` is taken from the game folder instead, so skins can share textures. A `moustache` line takes whatever it leaves out from `beard`, so without one the moustaches use the beard textures.

For hair, beards and moustaches the number in the file name is the style: `hair_03.tga.dds` is the texture of hair style 3, see [the UV grid](#the-uv-grid).

### settings

A skin can have a `settings` block, for its textures' `_pbr` / `_pbrn` maps:

```
caucasian
{
  settings
  {
    normal_strength   1.0
    roughness_scale   1.0
    roughness_invert  false
  }
  male    data/ethnicities/male/caucasian
}
```

| Line | What it does | Default |
|---|---|---|
| `normal_strength <n>` | Scales the tilt of the `_pbrn` normal maps: `2.0` makes wrinkles and pores twice as deep, `0` turns the normal maps off. | `1.0` |
| `roughness_scale <n>` | Multiplies the `_pbr` roughness: lower is shinier, so the light picks out the normal map more. | `1.0` |
| `roughness_invert true` / `false` | Reads the `_pbr` alpha as gloss (1 = shiny) instead of roughness (1 = matt), for maps painted that way. | `false` |

Every line is optional. The settings apply to the skin's meshes (face, body, torso, hair, beard, moustache) of every ethnicity that wears the skin, and never to other models.

### tattoos

The alpha channel of the `face`, `body` and `torso` textures is a tattoo mask: white is skin, black is tattoo, and everything in between blends. The tattoo is painted in the unit's [`tattoo_colour`](#units-export_descr_unittxt) on top of the skin before lighting, so it takes the skin's normal map and roughness. A unit without a `tattoo_colour` has no tattoos, and a texture without an alpha channel has none either. These meshes are always drawn solid: their alpha never makes them see-through.

## the UV grid

A soldier model says which of its meshes are skin, hair or beard by the UV tile they are skinned to. Tiles are named `<row>,<column>`: `4,0` is row 4, column 0.

| Row | Meshes | Texture |
|---|---|---|
| `0` | Clothing and props, as before. | the model's own |
| `1` | Reserved (blank). | |
| `2` | Faces. Any column: `2,0`, `2,5` and `2,10` are all face. | the skin's `face` |
| `3` | Bodies: `3,0` arms and legs, `3,1` torso and pelvis. | the skin's `body` (`3,0`) and `torso` (`3,1`) |
| `4` | Hair. The column is the hair style: `4,0` is style 0, `4,1` style 1 ... `4,-1` is bald. | the skin's `hair`, number = style |
| `5` | Beards. Same as hair: `5,-1` is clean shaven. | the skin's `beard`, number = style |
| `6` | Moustaches. Same as hair. Optional: when the ethnicity has no `moustache_styles`, meshes on row 6 count as beard meshes (row 5). | the skin's `moustache`, number = style |

A soldier only shows the meshes of the styles he got: with hair style 3, the meshes on `4,3` show and the other hair meshes don't.

Only units of a faction with an [`ethnicity` line](#factions-descr_sm_factionstxt) use the grid; any other unit draws every mesh with the model's own texture. A mesh whose texture is missing is drawn in a flat colour, so a model's tiles are easy to check in game:

| Texture | Colour |
|---|---|
| `face` | green |
| `body` | dark green |
| `torso` | brown |
| `hair` | light blue |
| `beard` | yellow |
| `moustache` | orange |

In M2EX the grid works the same on `.mesh` models, by the UV coordinates as the mesh stores them. [Converted REX models](../rex_models_to_m2ex/) keep their UVs, so their tiles carry over.

## ethnicities

```
north_african uses african
{
  hair_styles
  {
    index  -1,  chance  5.0
    index   4,  chance 20.0
    index   9,  chance 20.0
  }
  female_hair       { ... }
  beard_styles      { ... }
  moustache_styles  { ... }   ; optional
  hair_color
  {
    color  black,  chance 100.0
  }
  aged_hair_color
  {
    color  grey,   chance 100.0
  }
}
```

An ethnicity wears the skin with its own name. `<name> uses <ethnicity>` makes it a variant of another ethnicity, defined anywhere in the section, which then only differs in styles and colours:

- **Models:** it always wears the `model` lines of the ethnicity it uses (see [model lines](#model-lines)), and may have no `model` line of its own in descr_model_battle.txt.
- **Skin:** it wears its own skin when there is a skin of its name, else the skin of the ethnicity it uses.

So with `berserker uses caucasian` and no `berserker` skin, berserkers wear the caucasian skin and the caucasian models; add a `berserker` skin and they wear that skin on the caucasian models. A `uses` chain (`a uses b`, `b uses c`) ends at the first ethnicity without `uses`. A `uses` that names a skin rather than an ethnicity still works as before (that skin, the ethnicity's own models), with a warning.

| Block | Lines |
|---|---|
| `hair_styles`, `female_hair`, `beard_styles`, `moustache_styles` | `index <column>, chance <n>`. The index is the style: the column of [the UV grid](#the-uv-grid) row its meshes are skinned to (hair row 4, beard row 5, moustache row 6), and the number of its texture. `-1` is none: bald, or clean shaven. |
| `hair_color`, `aged_hair_color` | `color <colour>, chance <n>` (`colour` works too). The colour must be one of the `hair_colours` of [descr_colours_ex.txt](../descr_colours_ex/). `aged_hair_color` is used for old characters. |

`moustache_styles` is optional. Leave it out when the beards already include the moustache: moustache meshes (row 6) then count as beard meshes (row 5) and follow the beard style. Add it when moustaches are separate meshes with their own styles.

## predefined_combinations

Without variation (the **Soldier Variety** option set to a `no_variation` configuration, see [ETHNICITY_VARIATION](../descr_toggles_ex/#soldier-variety-ethnicity_variation), or a mod without that section), every soldier of a unit type and model wears the same look for his ethnicity. A predefined combination says which look, and a model picks one with its [`ethnic_combination` line](#models-descr_model_battletxt). Add as many as you like.

```
predefined_combinations
{
  german_assault_1
  {
    default    face_05.tga, hair 12, beard 10, colour blonde, aged_colour grey
    caucasian  face 3,      hair 11, beard -1, colour dark_brown
  }
}
```

Each line is the look of one ethnicity of this file, or `default` for every ethnicity without a line of its own. Fields are separated by commas or spaces, and every field is optional:

| Field | What it is |
|---|---|
| `face`, `body`, `torso` `<number>` | The texture number (`face 5` is `face_05`). Or write just the file: `face_05.tga` (the skin's prefix works too). |
| `hair`, `beard`, `moustache` `<column>` | The style: the UV grid column of its meshes and its texture number. `-1` = none. |
| `colour <colour>` (or `color`) | A hair colour of [descr_colours_ex.txt](../descr_colours_ex/). |
| `aged_colour <colour>` (or `aged_color`) | The hair colour when the look is old. Left out: one of the ethnicity's `aged_hair_color`, or `colour` when it has none. |
| `aged <true\|false>` | The old textures (`old_folder`) and `aged_hair_color`. |

What a line leaves out, and every ethnicity a combination has no line for (with no `default` line either), is picked at random. So is the whole look of a model without an `ethnic_combination` line. The random picks are made per unit type and ethnicity, not per model: all the models of a unit (its variants) get the same ones, so every soldier of an ethnicity in the unit looks the same unless a combination sets a field differently. They stay the same from battle to battle. The ethnicity itself still comes from the unit's mix, per soldier.

A texture the combination names but the skin's folder doesn't have is logged as a warning and shows the debug colour. An unknown ethnicity, colour or field, or a value out of range, is an error and is left out.

## ethnic_mix

A mix lists the ethnicities of a place and how common each one is. Its name is a region name, or any other key that other data refers to.

```
ethnic_mix
{
  Armenia
  {
    variant
    {
      ethnicity     caucasiandark
      distribution  50
    }
    variant
    {
      ethnicity     arabic
      distribution  50
    }
  }
}
```

The distributions of a mix are percentages and add up to 100. Above 100 is a warning, and the last variants are lowered until the total is 100. Below 100 is an error.

One variant of a mix is its **primary** ethnicity: the one a `primary_only` unit wears (see [units](#units-export_descr_unittxt)). Mark it with a `primary` line in the variant; without one, the variant with the highest distribution is primary (the first of equals). A second `primary` variant is a warning, and the first stays primary.

```
variant
{
  ethnicity     caucasiandark
  distribution  50
  primary
}
```

### regions

A mix named after a region of the campaign map (its name in `descr_regions.txt`, not case sensitive) is that region's people. Soldiers recruited or replenished in the region come from its mix, whatever their unit or faction wears elsewhere: a unit retrained in Africa fills up with mostly African soldiers. A unit with `ignore_region` keeps its own ethnicity everywhere, and in a region without a mix every unit does. See [the campaign](#the-campaign).

## factions (descr_sm_factions.txt)

A faction uses ethnicities only when its entry has an `ethnicity` line, right after `culture`. The line is optional, so a `descr_sm_factions.txt` without it works as before, and none of that faction's units use ethnicities:

```
faction          germans
culture          barbarian
ethnicity        Full_Caucasian
symbol           models_strat/symbol_german.CAS
```

`ethnicity <name>` names an ethnic mix or, when there is no mix of that name, a single ethnicity of this file. It is what the faction's units wear when they have no [`ethnicity` line](#units-export_descr_unittxt) for the faction themselves. An unknown name is an error: the faction still has the line, so its units' own `ethnicity` lines work, but the units without one use no ethnicities.

## units (export_descr_unit.txt)

A unit can wear another ethnicity than its faction's with an `ethnicity` line for its faction, right after `ownership`. Optional `tattoo_colour` lines go with them, in any order:

```
ownership        germans, gauls
ethnicity        germans, Full_Caucasian
ethnicity        gauls, Full_Asian
tattoo_colour    gauls, red, 0.5
tattoo_colour    blue
```

`ethnicity [<faction>,] <name>[, primary_only][, ignore_region]` names an ethnic mix or, when there is no mix of that name, a single ethnicity:

| Part | What it is | Default |
|---|---|---|
| `<faction>` | Only units of this faction use the line. A line without a faction is for every faction that has no line of its own. | every faction |
| `<name>` | An ethnic mix or an ethnicity of this file. | |
| `primary_only` | Every soldier wears the [primary](#ethnic_mix) ethnicity of the mix (of the region's mix, when he comes from a region), never a mix of them. | a mix |
| `ignore_region` | The unit's soldiers always come from this line (or the faction's), never from the mix of the [region](#regions) where it is recruited or replenished. | the region's mix |

`don't_allow_mixed` and `don't_allow_regional` work too and mean `primary_only` and `ignore_region`. `don't_allow_custom` is accepted and does nothing: to give a unit its faction's ethnicity in custom battles, leave out its line.

A unit without an `ethnicity` line for its faction (of its own, or one without a faction) wears its [faction's](#factions-descr_sm_factionstxt). A unit of a faction without an `ethnicity` line in `descr_sm_factions.txt` works as before, whatever its own lines say: every mesh of its models uses the model's own texture, even when the model is made for the UV grid; a unit line naming such a faction is logged as a warning. An unknown faction or name is an error, and so is a faction (or the line without one) given twice; the first line is used.

`tattoo_colour [<faction>,] <colour>[, <opacity>]` (`tattoo_color` works too) gives the soldiers' [tattoos](#tattoos) a colour:

| Part | What it is | Default |
|---|---|---|
| `<faction>` | Only units of this faction use the line. A line without a faction is for every faction that has no line of its own. | every faction |
| `<colour>` | One of the `tattoo_colours` of [descr_colours_ex.txt](../descr_colours_ex/). | |
| `<opacity>` | How strongly the tattoos show, from `0.0` (not at all) to `1.0` (as painted in the mask). | `1.0` |

In the example, the gauls' soldiers get red tattoos at half strength and the germans' blue ones. A unit can have one line per faction and one without a faction. An unknown colour or faction is an error and the line is left out, an opacity outside 0 - 1 is clamped, and a faction (or the line without one) given twice uses the first line.

## models (descr_model_battle.txt)

Three optional lines after a model's `indiv_range` line say who the soldiers are. Use any of them, in any order, or none:

```
type                german_spearmen
skeleton            fs_spearman
indiv_range         40
female
aged                0.25
ethnic_combination  german_assault_1
```

| Line | What it does | Default |
|---|---|---|
| `male` / `female` | The soldiers are men or women: which of the skin's genders and which hair styles (`hair_styles` or `female_hair`) they use. | `male` |
| `aged <0 - 1>` | The share of soldiers that use the old face and body textures (`old_folder`): `0.25` is one in four. | `0` |
| `ethnic_combination <name>` | The [predefined combination](#predefined_combinations) its soldiers wear when there is no variation. An unknown name is an error. | a look picked at random |

Each soldier gets a random face and body texture of his ethnicity's skin (without variation: the combination's).

In M2EX these lines go anywhere in the model's entry. They are read from `descr_model_battle.txt` only, so they need `model_battle_source text` in `descr_caps_ex.txt` (as the shipped file sets): `battle_models.modelDB` has no place for them.

### model lines

Instead of `model_flexi` lines, an entry can name its models with `model` lines: one set of LODs per line, and an ethnicity can have a set of its own. An entry has `model` lines or `model_flexi` lines, never both.

```
type             ww2_german_assault_var1
skeleton         ww2_german_assault_var1, ww2_german_assault_var1_pistol
indiv_range      40
texture          germans, data/models_unit/germans/textures/german_assault_var1.tga
model            Default,    data/models_unit/germans/german_assault_var1_caucasian
model            eastasian,  data/models_unit/germans/german_assault_var1_eastasian, 15, 30, 40, max
model_sprite     60.0, data/sprites/carthaginian_medium_infantry_sprite.spr
```

`model [<ethnicity|Default>,] <path>[, <range>, ..., max]`:

| Part | What it is | Default |
|---|---|---|
| `<ethnicity>` | Soldiers of this ethnicity (of this file) use this set, and so do the ethnicities that `use` it. `Default`, or no name at all (`model <path>`), is the set everyone else uses. An ethnicity with `uses` can't have a line of its own. | `Default` |
| `<path>` | The start of the LOD file names, without `_lod0` or `.cas`. | |
| `<range>, ..., max` | The distance at which each LOD gives way to the next, the last one `max`. Commas or spaces between them: `15, 30, 40, max` and `15 30 40 max` are the same. | `15, 30, 40, max` |

The path names a set of `.cas` files, in one of two ways:

- `<path>_lod0.cas`, `<path>_lod1.cas`, ...: one file per range, so four with the default ranges. Give more ranges for more LODs, up to eight (`_lod0` to `_lod7`).
- `<path>_high.cas`, `<path>_med.cas`, `<path>_low.cas` and `<path>_lowest.cas`: always these four, so four ranges.
- `<path>.cas` itself, when there is no set of that name: one model for every distance, with no range or just `max`.

The path may end in `.cas` or not: `data/models_strat/captain` and `data/models_strat/captain.cas` are the same.

Only the first LOD (`_lod0` or `_high`) keeps weighted skinning, recognised by itself, so there is no `model_m` (as there is `model_flexi_m`). The further LODs load as plain flexi models, each weighted vertex following one bone: cheaper to draw, and at their distance the joints don't show.

Every entry with `model` lines needs a Default one. Without it, or when a file of a set is missing, the game stops with an error that names the missing files. An unknown ethnicity, or a second line for the same ethnicity, is an error and that line is ignored. Soldiers whose ethnicity has no set of its own use the Default set, and so do units of a faction without an [`ethnicity` line](#factions-descr_sm_factionstxt). A dead soldier keeps his model and his whole look: skin, hair, beard, colour and tattoos.

### model lines in M2EX

In M2EX a `model` line names a set of `.mesh` files instead of the `mesh` lines, one line for all the LODs:

```
type                ww2_german_assault_var1
skeleton            MTW2_Fast_Musket, MTW2_Non_Shield_Fast
skeleton_attachment_primary   MTW2_Musket_Primary
skeleton_attachment_secondary MTW2_Sword_Primary
male
aged                0.00
ethnic_combination  german_assault_1
model               Default, models_unit/germans/german_assault_var1_caucasian, 11, 30, 50, 80
model               african, models_unit/germans/german_assault_var1_african,   11, 30, 50, 80
texture             all, models_unit/germans/textures/german_assault_var1.texture, models_unit/germans/textures/german_assault_var1_pbrn.texture
```

The line reads as in REX, with these differences:

- The path is taken from the `data` folder (a leading `data/` is allowed too), and names `<path>_lod0.mesh`, `<path>_lod1.mesh`, ... or `<path>_high.mesh`, `_med.mesh`, `_low.mesh` and `_lowest.mesh`.
- The last range is also where the unit turns into sprites, as the distance of the last `mesh` line is: a number there switches to the sprite of the `texture` line beyond it, `max` keeps the last LOD at any range.
- Every LOD keeps the skinning it was converted with.
- `model Default` and `mesh` lines are two ways of giving the same list: an entry with both is an error, and the kind read second is ignored.
- A missing file is an error naming every missing file, and that line is ignored. An entry with ethnicity sets but no default list is an error too.
- M2EX reads `descr_ethnicities_ex.txt` after the models, so an unknown ethnicity, or one that `uses` another, is reported when a battle opens, once each time the file is read.

A soldier wears his ethnicity's set with everything the default list has: its own LODs, sprite switch, shadows and corpse, and his whole look. He keeps it when units merge, split or dismount. The sets of the ethnicities nobody in a battle rolls are never loaded.

## campaign map characters (descr_model_strat.txt)

Characters on the campaign map wear ethnicities too: `descr_model_strat.txt` takes the same `male` / `female`, `aged`, `ethnic_combination` and [`model`](#model-lines) lines as `descr_model_battle.txt`, and its models use the same [UV grid](#the-uv-grid). Strat models are `.cas` in both games, so `model` lines name `.cas` LOD files there, in M2EX too.

- **Ethnicity:** only the faction's [`ethnicity` line](#factions-descr_sm_factionstxt) counts, never unit lines or regions: a faction with `Full_Caucasian` has no African generals. A faction without the line draws its characters as before.
- **For life:** a character keeps his ethnicity, face, hair and colour from turn to turn, through model changes (leader, heir) and in save games. A bribed REX general keeps the look of his first faction.
- **Tattoos:** none; characters have no `tattoo_colour`.
- **Soldier Variety** applies on the campaign map as in battles, and changes there apply at once. Without variation every character of a model and ethnicity looks the same, by the model's `ethnic_combination`.
- In M2EX the campaign map can't read `.texture` files: give the skins of campaign characters `.tga.dds` or `.dds` textures.

### descr_strat.txt

A character in `descr_strat.txt` can have an `ethnic_combination` line among his `traits` and `ancillaries` lines, to match his portrait:

```
character	Flavius Julius, named character, male, leader, age 47, , x 89, y 87
ethnic_combination  julius_flavius
traits GoodCommander 2
```

He always wears that [predefined combination](#predefined_combinations): its line for his ethnicity, else its `default` line, whatever the Soldier Variety option. What the combination leaves out comes from his own look. An unknown name is an error and the line is ignored. The combination is kept in save games.

## the campaign

On the campaign map every unit of a faction with ethnicities knows how many of its soldiers are of each ethnicity, and keeps that in save games:

- **Recruited:** its soldiers come from the mix of the [region](#regions) it is recruited in, or from its own ethnicity (its line, else its faction's) where the region has no mix or the unit has `ignore_region`. Mercenaries, starting armies and units spawned by scripts count as recruited where they first stand.
- **Replenished:** the new soldiers come from the region it is retrained in, in the same way. The men it already has stay who they are.
- **Losses** (battles, attrition, plague, men leaving) take soldiers of every ethnicity in proportion.
- **Merged** units keep their men: the merged unit has the soldiers of both.

In a battle the unit's soldiers wear these ethnicities, spread through the ranks. Units of custom and historical battles, and units of saves from before this, roll each soldier's ethnicity from their own line instead.

## how a soldier looks

Every soldier of a unit whose faction has ethnicities gets his own look when he is first drawn, and keeps it for the battle:

1. On the campaign, the unit's [composition](#the-campaign). Otherwise the `ethnicity` line of the unit for its faction (or the unit's line without a faction), else the faction's own `ethnicity` line: a mix picks one of its ethnicities by `distribution`, or always its primary one with `primary_only`.
2. Old or young: the model's `aged` share are old and use the skin's `old_folder` face, body and torso textures.
3. A random face, body and torso texture from the skin's folders (of the model's gender).
4. A hair style from `hair_styles` (`female_hair` for female models), a beard style from `beard_styles` and, with `moustache_styles`, a moustache style. Female models have no beard or moustache. Only the meshes on the chosen column of each row are drawn; style `-1` draws none of that row.
5. A hair colour from `hair_color` (`aged_hair_color` for the old), for hair, beard and moustache alike.
6. The `tattoo_colour` of the unit's faction (or the one without a faction), if there is one, for the tattoos in the face, body and torso textures.

Without variation, steps 2 to 5 come from the model's [predefined combination](#predefined_combinations) instead, the same for every soldier of that unit type, model and ethnicity.

Hair, beard and moustache textures are painted in grey and coloured in game the way a Multiply layer of the colour does it in a paint program: the texture times the hair colour of [descr_colours_ex.txt](../descr_colours_ex/). Their whole alpha range is used: the near-solid strands are drawn first, then the soft edges are blended over the face down to the faintest texel. They can have `_pbr` / `_pbrn` maps like any other texture.

Texture files are numbered `00` to `63`; numbers under 10 may also be written without the leading zero (`face_2.tga.dds`). When a battle loads, only what its units can wear is loaded:

- only the skins of the ethnicities that the battle's units name (through their mixes)
- only the genders of those units' models, and the `old_folder` textures only when a model has `aged`
- only the hair, beard and moustache styles those ethnicities list
- face, body and torso textures: all of them, or the first few by number as the **Soldier Variety** option says (the [`ETHNICITY_VARIATION`](../descr_toggles_ex/#soldier-variety-ethnicity_variation) section of `descr_toggles_ex.txt`; young and old folders counted apart)
- without variation, only the textures the fixed looks wear

The log lists each folder and how many textures it loaded: `ethnicity textures data/ethnicities/male/caucasian/face/face_NN: 10 loaded (at most 10)`.

Within a unit, the soldiers with the same face, body or torso texture, or the same hair, beard or moustache style, are drawn together in one batch, whatever their hair colour. Fewer textures mean fewer draws and less video memory.

## errors

Problems are logged with the file name and line, and never stop the game. Errors:

- an ethnicity without a skin (no skin of its own name, nor one up its `uses` line), or a `uses` naming an unknown ethnicity
- an unknown colour, ethnicity or texture
- a variant without an `ethnicity` or `distribution` line
- the distributions of a mix adding up to less than 100
- the same name twice, or a line that isn't in the expected format

Warnings: distributions over 100 (clamped), unknown lines (ignored), and a skin without a male or female root folder.
