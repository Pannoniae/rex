---
title: Custom unit voice and ambient sounds
description: Give animation events sounds of their own with new unit voice and ambient anim names.
---

**REX and M2EX.** Animations can play sounds through their events (the event lists of the skeleton's animations). Two kinds of event name a sound by name:

| Event type | Plays | Sound file |
|---|---|---|
| `4` (unit voice) | a `vocal` of the unit voice bank, for the soldier's culture and voice class | `descr_sounds_units_voice.txt` (and the files it includes, such as `export_descr_sounds_soldier_voice.txt`) |
| `5` (ambient) | an `anim` of the ambient anims bank | `descr_sounds_units_ambient.txt` |

The game knows a fixed list of these names (`Individual_Grunt`, `Individual_Death`, ...). A mod can add its own: write a new name in the sound file, and an animation event with that name plays it.

## example

A knockback animation with a `battle_cry` voice event:

```
data/animations/fs_my_soldier/knockback_back.cas   ...
  2
  4  0  0  0  4  0  4  0  INDIVIDUAL_GRUNT  0  0  0
  4  0  0  0  9  0  9  0  battle_cry        0  0  0
```

and the `battle_cry` voice in the unit voice bank:

```
BANK: unit_voice
  culture roman
    class Light_1
      vocal battle_cry
        event priority 120 volume -10
          folder data/sounds/Voice/Human/Custom
          battle_cry_1.wav
          battle_cry_2.wav
        end
```

A new ambient sound works the same way: an `anim <name>` block in the ambient anims bank, and an event of type `5` with that name.

## notes

- Names are not case sensitive. The log lists every new name once (`sound files: new unit voice 'battle_cry'`), so a misspelt one shows up there.
- A new name only exists once a sound file defines it. Until then the event stays silent, and the log says so once per name: `Animation unit voice event 'battle_cry' has no sound; it stays silent.`
- A voice still has to match the unit's culture and voice class (and its `unit` or `engine` lines, if any), like any other `vocal`.
- A soldier wearing a `female` model plays the `Female_1` class's vocals, and the unit's own voice class where that has none. See [Battle and campaign models](../descr_model_battle/#voices-in-battle).
- New names need the text sound files (`descr_sounds*.txt`). A packed `events.dat` stores voices by number, so it can't hold them.
