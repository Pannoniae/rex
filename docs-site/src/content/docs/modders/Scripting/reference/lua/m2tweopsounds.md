---
title: "M2TWEOPSounds"
description: "Script-loaded sound effects."
slug: modders/scripting/reference/lua/m2tweopsounds
titleCaseHeadings: false
---

Script-loaded sound effects. Formats: WAV always, plus OGG/Vorbis and MP3 when the matching Miles ASI decoder is present (both ship with the game). FLAC is NOT supported - there is no FLAC decoder. Sounds play on the game's own channel pool, so they obey the master and SFX volume sliders, go quiet when the window loses focus and stop with everything else; the pool is sixteen 2D channels.

## Functions

### createEOPSound

```
M2TWEOPSounds.createEOPSound(soundPath: string) -> eopSound?
```

Load a sound file and return a handle for it. The path is resolved through the VFS, so it works both for a loose file under the mod (`M2TWEOP.getModPath() .. "/eopData/x.wav"`) and for a sound inside a mounted .pack.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundPath` | `string` | Path to the sound file. |

**Returns** `eopSound?` — The handle, or nil if the file is missing or is a format nothing here decodes.

### deleteEOPSound

```
M2TWEOPSounds.deleteEOPSound(soundID: eopSound) -> bool
```

Stop the sound and free it. The handle is dead afterwards and reads nil. Deleting twice is a no-op rather than an error.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |

**Returns** `bool` — True if there was a sound to delete.

### getEOPSoundOffset

```
M2TWEOPSounds.getEOPSoundOffset(soundID: eopSound) -> int?
```

The current playing position in milliseconds. Nil when nothing is playing, which is distinct from 0 - a sound that has only just started.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |

**Returns** `int?` — Milliseconds from the start of the sound.

### pauseEOPSound

```
M2TWEOPSounds.pauseEOPSound(soundID: eopSound) -> bool
```

Hold the playing position. `playEOPSound` resumes from it.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |

**Returns** `bool` — True if something was playing to pause.

### playEOPSound

```
M2TWEOPSounds.playEOPSound(soundID: eopSound) -> bool
```

Start the sound, or resume it if `pauseEOPSound` stopped it. Returns false when sound is switched off in the options, when a loading screen is up, or when every channel in the pool is busy with something higher priority.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |

**Returns** `bool` — True if a channel started or resumed.

### setEOPSoundOffset

```
M2TWEOPSounds.setEOPSoundOffset(soundID: eopSound, millisecondsOffset: int) -> bool
```

Seek. Only meaningful while the sound is actually playing - there is no Miles object to seek before that - so this is not a "start from here next time" setter.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |
| `millisecondsOffset` | `int` | New playing position, from the start. |

**Returns** `bool` — True if the seek happened.

### stopEOPSound

```
M2TWEOPSounds.stopEOPSound(soundID: eopSound) -> bool
```

Stop and rewind. The channel goes back to the pool; the handle stays valid and can be played again.

| Parameter | Type | Description |
| --- | --- | --- |
| `soundID` | `eopSound` | The handle from createEOPSound. |

**Returns** `bool` — True if something was playing to stop.
