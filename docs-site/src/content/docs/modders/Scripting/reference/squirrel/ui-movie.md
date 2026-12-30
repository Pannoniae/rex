---
title: "UI.movie"
description: "Video as an ordinary image."
slug: modders/scripting/reference/squirrel/ui-movie
titleCaseHeadings: false
---

Video as an ordinary image. `open` hands back the same { img, w, h } table `loadTexture` does, so `::UI.image` draws it and everything that takes an image takes a movie - a surface, an image button, a nine-patch part.

    local clip = ::UI.movie.open("event/black_death.bik")
    ::UI.image(clip, x, y, w, h)
    ::UI.movie.close(clip)

The script never pumps the decoder. Drawing the image advances the clip, and NOT drawing it pauses the clip immediately - decoder and audio stop, position held - so a movie you cannot see is never one you can still hear. A clip left undrawn for `idleSeconds` is closed outright, and drawing it again re-opens it and plays FROM THE START; no backend here exposes a seek.

`close` is what a script actually writes, when its window goes away. The idle sweep and the teardown are backstops for the times nothing said so.

MP4 in both games, Bink additionally in Medieval. Rome's legacy `.wmv` player cannot hand a frame over, so a `.wmv` there answers `img` 0 like any file that will not open - but both games look for an `.mp4` sibling first, so re-encoding the clip is the whole fix.

## Functions

### close

```
UI.movie.close()
```

Free the decoder, its worker thread and its texture. The image handle survives and simply stops drawing, so a stale one cannot crash anything.

### finished

```
UI.movie.finished() -> bool
```

Has it run to its end and stopped? Always false for a looping clip, and false for one the idle sweep put away - that has not finished, it has been closed.

**Returns** `bool`

### idleSeconds

```
UI.movie.idleSeconds() -> float|bool
```

How long a clip may go undrawn before it is closed outright. 300 by default. Set it to 0 to never sweep, which means every clip is yours to close.

Global, not per clip: it is a resource policy, not a property of any one video.

**Returns** `float|bool` — The window when reading, or whether the write happened.

### length

```
UI.movie.length() -> int
```

Total milliseconds. Bink carries no length at all, and an MP4 whose source has no duration cannot say either.

**Returns** `int` — -1 when the backend does not know.

### open

```
UI.movie.open() -> table
```

Open a video and start playing it. The path is the one the game's own video slots take: relative to data/fmv in Medieval, a full data-rooted path in Rome.

Opening is eager and can block briefly while the file is read. The first frames may draw nothing - an MP4 decodes nothing until it plays - so a blank first frame is normal, not a failure.

**Returns** `table` — { img, w, h } - img 0 = nothing could open it.

### pause

```
UI.movie.pause() -> bool
```

Hold the clip where it is, or let it run on. Drawing a paused clip resumes it, so this is for pausing something that is still on screen.

**Returns** `bool` — False when the clip is not live.

### playing

```
UI.movie.playing() -> bool
```

Is it advancing right now? False while paused AND false once it has finished - a paused clip is neither playing nor finished, which is why both exist.

**Returns** `bool`

### position

```
UI.movie.position() -> int
```

Milliseconds into the clip.

**Returns** `int` — 0 when it is not live.

### restart

```
UI.movie.restart() -> bool
```

Back to the beginning, keeping the play and loop state.

**Returns** `bool` — False when the clip is not live.

### volume

```
UI.movie.volume() -> int|bool
```

Read the clip's volume, or set it. 0-100, and it starts at 100 - the game's own sound settings already scale it, so this is for a mute button or a fade.

**Returns** `int|bool` — The volume when reading, or whether the write happened.
