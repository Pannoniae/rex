---
title: Battle and campaign models
description: The lines REX and M2EX add to descr_model_battle.txt and descr_model_strat.txt, and what male and female models change.
---

**REX and M2EX.** `descr_model_battle.txt` (soldiers in battle) and `descr_model_strat.txt` (characters on the campaign map) take a few lines the original games don't have:

| Line | What it does | More |
|---|---|---|
| `male` / `female` | The soldiers are men or women: their looks and, in battle, their voices. | [below](#male-or-female) |
| `aged <0 - 1>` | The share of soldiers with old faces and bodies. | [Ethnicities](../descr_ethnicities_ex/#models-descr_model_battletxt) |
| `ethnic_combination <name>` | The look the soldiers wear when there is no variation. | [Ethnicities](../descr_ethnicities_ex/#models-descr_model_battletxt) |
| `model [<ethnicity>,] <path>[, <ranges>]` | The model's LOD files, one set per ethnicity. | [Ethnicities](../descr_ethnicities_ex/#model-lines) |
| `pbr_texture` | The model's PBR maps. | [PBR maps](../pbr_textures/) |

In REX these lines follow the model's `indiv_range` line. In M2EX they go anywhere in the model's entry, and they are read from `descr_model_battle.txt` only, so they need `model_battle_source text` in `descr_caps_ex.txt`: `battle_models.modelDB` has no place for them.

## male or female

```
type                my_soldier_var2
skeleton            fs_swordsman
indiv_range         40
female
```

A model is `male` unless it says `female`. A `female` model changes two things:

- **Looks:** the soldiers use the female skins and hair styles of their [ethnicity](../descr_ethnicities_ex/), and have no beards or moustaches.
- **Voice (battle only):** the soldiers speak with the female voice, as below.

In `descr_model_strat.txt` the line only changes the looks: campaign characters speak with their character's voice, not their model's.

### voices in battle

Every soldier who wears a `female` model uses the female voice (the `Female_1` class of the sound files) for the sounds he makes himself:

- his `Individual_*` vocals: grunts, screams, deaths, falls, charges, taunts, celebrations, retreats and confirms,
- the voice and ambient sounds of his animations' events.

The unit's `voice_type` in `export_descr_unit.txt` still speaks for the unit as a whole:

- Orders and selection (the `Group_*` and `Unit_*` vocals) use it, because the captain says them.
- Officers, the soldier commanding the unit and generals keep it, whatever their model. A unit led by a named general uses the general's voice, as before.

So a unit can mix men and women. With four models in its [`soldiers` block](../soldier_variation/), one `male` and three `female`, about three in four soldiers sound female, while the captain gives his orders in the `voice_type` voice:

```
type             my_assault
voice_type       Light_1
soldiers         40, 0, 1
{
  skeleton  my_soldier_var1
  default
  {
    my_soldier_var1
    my_soldier_var2
    my_soldier_var3
    my_soldier_var4
  }
}
```

The shout a whole unit gives when it confirms an order is a single sound. It is female for the same share of orders as the unit has female soldiers, so about three times in four here.

`voice_type Female_1` still makes the whole unit female, orders included.

### when there are no female voices

A sound the female voice doesn't have plays in the unit's `voice_type` voice instead, so a soldier is never silent:

- **REX:** the female voices are defined for the `barbarian` culture only. Female soldiers of any culture use them.
- **M2EX:** the original game has no female voices at all, so female soldiers keep the `voice_type` voice. Add a `class Female_1` (or `female`) block to the voice sound files to give them one. A soldier whose accent has none uses another accent's.

In REX's living city, garrison patrolmen wearing a `female` model use the female idle voice.
