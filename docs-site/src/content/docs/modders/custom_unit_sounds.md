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

A knockback animation with a `medic` voice event:

```
data/animations/fs_ww2_assault/knockback_back.cas   ...
  2
  4  0  0  0  4  0  4  0  INDIVIDUAL_GRUNT  0  0  0
  4  0  0  0  9  0  9  0  medic             0  0  0
```

and the `medic` voice in the unit voice bank:

```
BANK: unit_voice
  culture roman
    class Light_1
      vocal medic
        event priority 120 volume -10
          folder data/sounds/Voice/Human/Custom
          medic_1.wav
          medic_2.wav
        end
```

A new ambient sound works the same way: an `anim <name>` block in the ambient anims bank, and an event of type `5` with that name.

## notes

- Names are not case sensitive. The log lists every new name once (`sound files: new unit voice 'medic'`), so a misspelt one shows up there.
- A new name only exists once a sound file defines it. Until then the event stays silent, and the log says so once per name: `Animation unit voice event 'medic' has no sound; it stays silent.`
- A voice still has to match the unit's culture and voice class (and its `unit` or `engine` lines, if any), like any other `vocal`.
- New names need the text sound files (`descr_sounds*.txt`). A packed `events.dat` stores voices by number, so it can't hold them.
