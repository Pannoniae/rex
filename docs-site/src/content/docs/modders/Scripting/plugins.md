---
title: Script plugins
description: How REX and M2EX load Squirrel scripts, and how a mod adds or replaces them.
---

**REX and M2EX.** Both games can run scripts written in Squirrel, for new interface parts or game logic. A set of scripts with its own start file is called a plugin.

| You want to | Ship |
|---|---|
| replace one part of the game's own script interface | just that file, at the same path. No manifest needed. |
| add your own interface or logic | a `script/manifest.nut` and your own start file |

## The manifest

`script/manifest.nut` names the plugin with `name`, `entry` (the start file) and `apiVersion`. The game's own plugin loads first, then the mod's.

- **Your start file is only read from your mod.** It never clashes with another plugin's, so `entry = "main"` is safe even though the game uses that name too. Both run.
- **Every other file can be replaced.** If your mod has a file at the same path as one of the game's, everyone gets yours, also the game's own scripts. This works like `descr_` files and textures.

:::caution
A name you put in the root table (`::name <- value`) is shared by all plugins. If two plugins use the same name, the last one wins, without a warning.
:::

After a change, use the [`script_reload`](../../../game-mechanics/console_commands/#script_reload) console command. If a start file fails to load, the running scripts are kept.

## Voices for units and characters (M2EX only)

A startup script can give units and named characters their own voices. First name a set of sounds, then say who uses it:

```
local audio = require("game.unitAudio");
audio.defineSet("example_archer_voice", [
    "data/sounds/voices/archers/select_01.wav",
    "data/sounds/voices/archers/select_02.wav",
]);

audio.registerUnit("Peasant Archers", {
    campaignSelect = "example_archer_voice",
    battleSelect = "example_archer_voice",
});
```

- `registerUnit` takes a unit's `type` from `export_descr_unit.txt`.
- `registerCharacter` takes a character's script label, such as `boromir_1`.
- Other moments are `campaignMove`, `campaignMoveCompleted`, `campaignMoveRefused`, `battleMove` and `battleHorn`.
- `false` instead of a set name means silence.
- Use PCM or ADPCM WAV files. They can be loose or in a pack.

### Without a script for each unit

Voices for selecting a card on the campaign map can also go in `data/unit_campaign_voicelines.txt`, one per line:

```
; a unit type, then the name of a set
Peasant Archers = example_archer_voice
; a named character, by script label
character boromir_1 = example_archer_voice
```

The sets still have to be named in a script. If a unit or character is listed twice, the first line counts. Without a valid line, the original voice plays.

For sounds that belong to animations, see [Custom unit voice and ambient sounds](../../custom_unit_sounds/).
