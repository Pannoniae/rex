---
title: "sound"
description: "Script-loaded sound effects, played on the game's own channel pool so they obey the volume sliders and stop with everything else."
slug: modders/scripting/reference/squirrel/sound-namespace
titleCaseHeadings: false
---

Script-loaded sound effects, played on the game's own channel pool so they obey the volume sliders and stop with everything else. WAV always; OGG/Vorbis and MP3 when the matching Miles ASI decoder is present, which it is in a stock install. No FLAC - there is no decoder for it.

## Functions

### create

```
sound.create(path: string) -> Sound?
```

Load a sound file. The path goes through the VFS, so a sound inside a mounted .pack works as well as a loose file.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Path to the sound file. |

**Returns** `Sound?` — The handle, or null if the file is missing or undecodable.

### isPlaying

```
sound.isPlaying(sound: Sound) -> bool
```

Whether a channel is currently playing this sound.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool`

### looping

```
sound.looping(sound: Sound) -> bool
```

Whether the next `play` will loop.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool`

### path

```
sound.path(sound: Sound) -> string?
```

The path the sound was loaded from, for a diagnostic.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `string?`

### pause

```
sound.pause(sound: Sound) -> bool
```

Hold the position; `play` resumes from it.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool` — True if something was playing.

### play

```
sound.play(sound: Sound) -> bool
```

Start it, or resume it if it was paused. False when sound is off in the options, a loading screen is up, or the channel pool is full.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool` — True if a channel started or resumed.

### playSound

```
sound.playSound(name: string) -> bool
```

Play one of the engine's own sound events - the noises its buttons, cards and scrolls make - by NAME, as descr_sounds spells it. Prefer this over the older `game.playSound`, which takes a raw ordinal and answers only inside a campaign: the ordinals DIFFER between Medieval 2 and Rome, so the same integer is a different sound in each and a literal in a shared script is wrong in one of them.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Sound event name, e.g. "STRAT_SELECT_CARD". |

**Returns** `bool` — True when the event was dispatched; false for an unknown name.

### positionMs

```
sound.positionMs(sound: Sound) -> int?
```

Current playing position in milliseconds, or null when nothing is playing.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `int?` — Milliseconds from the start.

### release

```
sound.release(sound: Sound) -> bool
```

Stop it and free it. The handle reads null afterwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool` — True if there was a sound to release.

### seek

```
sound.seek(sound: Sound, milliseconds: int) -> bool
```

Seek. Only works while the sound is playing - there is nothing to seek before the channel launches.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |
| `milliseconds` | `int` | New position from the start. Negative is refused. |

**Returns** `bool` — True if the seek happened.

### setLooping

```
sound.setLooping(sound: Sound, looping: bool) -> bool
```

Set whether the sound loops. Looping is latched by the channel when playback starts, so this takes effect on the NEXT `play`, not on one already running.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |
| `looping` | `bool` |  |

**Returns** `bool` — True if the sound is alive.

### setVolume

```
sound.setVolume(sound: Sound, volume: float) -> bool
```

Volume of the live channel, 0.0 silent to 1.0 the volume the options give it. Applies to the current playback only; a fresh `play` starts at full again.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |
| `volume` | `float` | 0.0 to 1.0. Clamped. |

**Returns** `bool` — True if a channel was there to set.

### stop

```
sound.stop(sound: Sound) -> bool
```

Stop and rewind. The handle stays usable.

| Parameter | Type | Description |
| --- | --- | --- |
| `sound` | `Sound` | The handle. |

**Returns** `bool` — True if something was playing.
