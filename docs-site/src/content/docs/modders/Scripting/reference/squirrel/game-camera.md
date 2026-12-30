---
title: "game.camera"
description: "The campaign-map camera."
slug: modders/scripting/reference/squirrel/game-camera
titleCaseHeadings: false
---

The campaign-map camera.

## Functions

### jumpTo

```
game.camera.jumpTo(x: int, y: int) -> bool
```

Put the camera on a tile immediately.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the camera moved.

### moveTo

```
game.camera.moveTo(x: int, y: int) -> bool
```

Glide the camera to a tile. Issues the move; the camera arrives over the next few frames.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — True when the move was issued.

### setZoom

```
game.camera.setZoom(zoom: float) -> bool
```

Set the camera zoom. 0 is right up close, 1 is far out; the engine clamps.

| Parameter | Type | Description |
| --- | --- | --- |
| `zoom` | `float` | 0 to 1. |

**Returns** `bool` — True when the zoom was applied.

### worldToScreen

```
game.camera.worldToScreen(x: number, y: number, z: number) -> table?
```

Project a strat-map world position to a screen pixel. Runs the same projection the settlement labels and the 3D map text use, so a script can lay its own overlay content over the map and have it track the camera.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `number` | Map x, in tiles; whole tiles or sub-tile fractions both work. |
| `y` | `number` | Map y, in tiles. |
| `z` | `number` | Height above the terrain at (x, y); 0 for ground level. |

**Returns** `table?` — `{ x, y, scale }` - x and y are screen pixels, scale is the world-unit-to-pixel factor at that point, for sizing content that should zoom with the camera. Null when the map is not up, or the point is off-screen or culled.
