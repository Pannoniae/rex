---
title: REX unit models in M2EX
description: Convert REX soldier models (.cas) and textures (.dds) to M2EX's own .mesh and .texture files.
---

M2EX draws its battle units from its own formats: `.mesh` models and `.texture` textures. Two scripts in the source repository's `util/rex_to_m2ex` folder turn a REX soldier into them, so a mod can use the same soldiers, with their [ethnicities](../descr_ethnicities_ex/), in both games. They need Python 3.10 or newer and nothing else.

## models

```
py util/rex_to_m2ex/cas_to_mesh.py "<M2EX>/mods/my_mod/data/models_unit/germans" --delete-source
```

`cas_to_mesh.py` converts every `.cas` it is given (files, or folders searched through) into a `.mesh` of the same name, next to it or in `--out <folder>`. The `_lodN` at the end of a name is the LOD it becomes. `--delete-source` removes the `.cas` files once all of them are converted and checked.

For each model it:

- **copies the layout of a vanilla M2 unit** of the same LOD: its vertex data, shader and bone list. The default is the arquebusiers (`unit_models/_units/RN_Light_Lmail/arquebusiers_lod0.mesh` and its `_lod1` to `_lod3`); `--template <file>_lod0.mesh` picks another.
- **maps the REX bones to M2's.** The bones both games have keep their names. `bone_Helmet`, the eyes and the upper lip follow `bone_head`, the lower lip `bone_jaw`, the rifle and magazine M2's weapon bone.
- **fits the model to the M2 skeleton's pose** (`--skeleton`, default `MTW2_Fast_Musket`): each part moves with its bone by the difference between the two skeletons, a few centimetres at most. `--no-retarget` leaves the REX pose.
- **turns the gun** about the weapon bone so it lies along the vanilla gun, which the M2 weapon animations aim. `--no-gun-align` leaves it as it is.
- **keeps the UVs exactly,** so the [UV grid tiles](../descr_ethnicities_ex/#the-uv-grid) of faces, bodies, hair and beards work in M2EX as in REX.

Every object of the `.cas` is drawn, with the unit's one texture. The rifle and magazine are the primary weapon, an object named `secondary weapon` the secondary one: as in vanilla M2, a gunman hides his gun in melee and shows his sidearm. `--group <object>=<group>` puts an object in another group.

The vanilla template and the M2 skeletons (`data/animations/skeletons.dat`) are found by looking upward from the first `.cas`, so a mod folder inside the M2EX install needs no more options. Elsewhere, give `--template` and `--skeletons-dat`. `--report` prints the bone mapping, the pose differences and the groups.

## textures

```
py util/rex_to_m2ex/dds_to_texture.py "<M2EX>/mods/my_mod/data/models_unit/germans/textures" --delete-source
```

`dds_to_texture.py` wraps each `.dds` (or `.tga.dds`) in a `.texture` of the same name: `german_assault_var1.tga.dds` becomes `german_assault_var1.texture`, and its `_pbr` and `_pbrn` maps keep their names next to it. The picture itself is not changed. `--out <folder>` writes them elsewhere, and `--delete-source` removes each `.dds` once it is wrapped. The ethnicity textures can be converted the same way, although M2EX reads their `.tga.dds` files too.

## descr_model_battle.txt

A converted soldier in M2EX's `descr_model_battle.txt`, with a [`model` line](../descr_ethnicities_ex/#model-lines-in-m2ex) for its LODs:

```
type                ww2_german_assault_var1
skeleton            MTW2_Fast_Musket, MTW2_Non_Shield_Fast
skeleton_attachment_primary   MTW2_Musket_Primary
skeleton_attachment_secondary MTW2_Sword_Primary
male
aged                0.00
ethnic_combination  german_assault_1
model               Default, models_unit/germans/german_assault_var1_caucasian, 11, 30, 50, 80
texture             all, models_unit/germans/textures/german_assault_var1.texture, models_unit/germans/textures/german_assault_var1_pbrn.texture
```

Use the skeletons the model was fitted to. Leave out `texture_attachments`: everything is drawn with the main texture.

## things to know

- REX models are often much heavier than M2's: about 20 000 vertices for a near LOD, where a vanilla M2 soldier has about 5 000.
- A model of more than 65 535 vertices is split, but M2EX draws only the first part of a soldier; the script warns when that happens.
- The REX skeletons and animations stay in REX: the soldier moves with the M2 skeletons the `.mesh` is fitted to.

## REX: a soldier on another skeleton

REX ties a model's vertices to its skeleton's bones by their order, so a model only works with a skeleton that has exactly its bones. `cas_retarget.py` rewrites a soldier `.cas` onto another skeleton, for instance to put a battle model on the campaign map:

```
py util/rex_to_m2ex/cas_retarget.py german_assault_var1_caucasian_lod1.cas --reference data/models_strat/barb_strat_map_captain.CAS --out data/models_strat/ww2_german_assault_captain_lod0.cas --skeletons-dat data/animations/skeletons.dat --skeleton strat_named_with_army
```

- `--reference` is a `.cas` rigged to the target skeleton (a model or one of its animations): the output gets its bones, in its order.
- Bones of the same name keep their vertices. Bones the target doesn't have go to the nearest one it has: the helmet, eyes and lips to the head, the weapon and magazine to the right hand, the optics to the left hand. `--map <bone>=<bone>` chooses another.
- Each part moves with its bone to the target skeleton's pose; `--no-retarget` keeps it where it was. `--drop-object <name>` leaves an object out.
- UVs, normals, triangles and textures stay exactly as they were, so [ethnicity](../descr_ethnicities_ex/) tiles still work. The result is checked as the game checks a model against its skeleton, and with `--skeletons-dat` against the skeleton the game builds.
