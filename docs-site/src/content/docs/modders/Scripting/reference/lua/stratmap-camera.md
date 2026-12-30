---
title: "stratmap.camera"
description: "The campaign-map camera."
slug: modders/scripting/reference/lua/stratmap-camera
titleCaseHeadings: false
---

The campaign-map camera.

## Functions

### jump

```
stratmap.camera.jump(x: int, y: int) -> bool
```

Put the camera on a tile immediately.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the camera moved.

### move

```
stratmap.camera.move(x: int, y: int) -> bool
```

Glide the camera to a tile. Issues the move; the camera arrives over the next few frames.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the move was issued.

### zoom

```
stratmap.camera.zoom(zoom: float) -> bool
```

Set the camera zoom. 0 is right up close, 1 is far out; the engine clamps.

| Parameter | Type | Description |
| --- | --- | --- |
| `zoom` | `float` | 0 to 1. |

**Returns** `bool` — True when the zoom was applied.
