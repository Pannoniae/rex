---
title: "M2TWEOPVideos"
description: "Play a video from a script."
slug: modders/scripting/reference/lua/m2tweopvideos
titleCaseHeadings: false
---

Play a video from a script.

⚠ FORMAT. M2TWEOP wrapped DirectShow and took whatever the machine had a decoder for - its own examples use .mp4. This engine plays BINK (.bik), which is what the game's own FMVs are and the only decoder it links. Re-encode, and expect `createEOPVideo` to answer nil otherwise - which is what M2TWEOP itself did for a video it could not load.

## Functions

### createEOPVideo

```
M2TWEOPVideos.createEOPVideo(videoPath: string) -> int
```

Load a video and get a handle for it. Takes a path as given first, so an absolute one built from `M2TWEOP.getModPath()` works; a bare name falls back to `data/fmv`, where the game keeps its own.

⚠ The handle is a NUMBER here, not a pointer as in M2TWEOP. A handle kept past `deleteEOPVideo` reads as no-such-video instead of being a use-after-free.

| Parameter | Type | Description |
| --- | --- | --- |
| `videoPath` | `string` | Path to the .bik file. |

**Returns** `int` — The handle, or 0 when it could not be loaded.

### deleteEOPVideo

```
M2TWEOPVideos.deleteEOPVideo(videoID: int) -> bool
```

Stop the video and release it. The handle is dead afterwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `videoID` | `int` |  |

**Returns** `bool` — False for a handle that names no video.

### playEOPVideo

```
M2TWEOPVideos.playEOPVideo(videoID: int) -> bool
```

Advance and draw one frame, so call it every frame while the video should be on screen - the same shape M2TWEOP's is. ⚠ The frame is drawn through the game's own 2D path into the current clip region, NOT into the ImGui window it may be called from.

| Parameter | Type | Description |
| --- | --- | --- |
| `videoID` | `int` |  |

**Returns** `bool` — False when nothing was drawn.

### stopEOPVideo

```
M2TWEOPVideos.stopEOPVideo(videoID: int) -> bool
```

Stop a playing video. The handle stays valid; play it again to restart.

| Parameter | Type | Description |
| --- | --- | --- |
| `videoID` | `int` |  |

**Returns** `bool` — False for a handle that names no video.
