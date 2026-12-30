---
title: "eop3dText"
description: "A line of text pinned to a position on the strategy map."
slug: modders/scripting/reference/lua/eop3dtext
titleCaseHeadings: false
---

A line of text pinned to a position on the strategy map. Create it with `M2TWEOP3dObjects.make3dText`, place it with `setCoords`, size it with `scale`, then `startDrawing`. Coordinates are map tiles for x and y and a height above the ground for z. Reads nil after `delete`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xCoord` | `float`<br />read/write | Map tile x. Fractional values are fine. |
| `xRoll` | `float`<br />read/write | Recorded and ignored: yaw, in degrees. Screen text is always upright. Default 1. |
| `xSize` | `float`<br />read/write | In-plane size multiplier. Together with `scale` this is the em height of the text in map tiles, which is what makes it grow and shrink with the camera. Default 1. |
| `yCoord` | `float`<br />read/write | Map tile y. Fractional values are fine. |
| `yRoll` | `float`<br />read/write | Recorded and ignored: pitch, in degrees. The default of 90 lays the text flat on the map, which is the only orientation available. Default 90. |
| `ySize` | `float`<br />read/write | Recorded and ignored: the EXTRUSION DEPTH of the text, and flat screen text has no depth. Default 0.2. |
| `zCoord` | `float`<br />read/write | Height above the ground under (xCoord, yCoord), in map tiles. Over water, where map labels usually sit, that is the same number as an absolute world height. |
| `zRoll` | `float`<br />read/write | Recorded and ignored: roll, in degrees. Default 1. |
| `zSize` | `float`<br />read/write | Recorded and ignored: the second in-plane axis of the text's scale. The text is not stretched per axis. Default 1. |

## Methods

### ChangeColor

```
eop3dText:ChangeColor(a: int, r: int, g: int, b: int) -> bool
```

Older spelling of `changeColor`. Same function, alpha first.

| Parameter | Type | Description |
| --- | --- | --- |
| `a` | `int` |  |
| `r` | `int` |  |
| `g` | `int` |  |
| `b` | `int` |  |

**Returns** `bool`

### changeColor

```
eop3dText:changeColor(a: int, r: int, g: int, b: int) -> bool
```

Set the text colour. ⚠ Note the argument order: ALPHA FIRST.

| Parameter | Type | Description |
| --- | --- | --- |
| `a` | `int` | Alpha 0-255. Clamped. |
| `r` | `int` | Red 0-255. Clamped. |
| `g` | `int` | Green 0-255. Clamped. |
| `b` | `int` | Blue 0-255. Clamped. |

**Returns** `bool` — True if applied.

### Delete

```
eop3dText:Delete() -> bool
```

Older spelling of `delete`. Same function.

**Returns** `bool`

### delete

```
eop3dText:delete() -> bool
```

Destroy the text. The handle reads nil afterwards, so touching it again is safe.

**Returns** `bool` — True if there was an object to delete.

### DrawOnce

```
eop3dText:DrawOnce() -> bool
```

Older spelling of `drawOnce`. Same function.

**Returns** `bool`

### drawOnce

```
eop3dText:drawOnce() -> bool
```

Draw for exactly one frame. Meant for calling from `draw()`; no `stopDrawing` needed. Counts as drawn even if it lands off screen, so a text behind the camera does not stay armed.

**Returns** `bool` — True if the object is alive.

### Scale

```
eop3dText:Scale(sizeMultiplier: float) -> bool
```

Older spelling of `scale`. Same function.

| Parameter | Type | Description |
| --- | --- | --- |
| `sizeMultiplier` | `float` | Factor to multiply by. |

**Returns** `bool`

### scale

```
eop3dText:scale(sizeMultiplier: float) -> bool
```

Multiply the text's size. ⚠ CUMULATIVE - two calls compound, they do not replace each other.

| Parameter | Type | Description |
| --- | --- | --- |
| `sizeMultiplier` | `float` | Factor to multiply by. Must be > 0. |

**Returns** `bool` — True if applied.

### SetCoords

```
eop3dText:SetCoords(x: float, y: float, z: float) -> bool
```

Older spelling of `setCoords`. Same function.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` |  |
| `y` | `float` |  |
| `z` | `float` |  |

**Returns** `bool`

### setCoords

```
eop3dText:setCoords(x: float, y: float, z: float) -> bool
```

Place the text. x and y are map tiles, z is a height above the ground.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | Map tile x. |
| `y` | `float` | Map tile y. |
| `z` | `float` | Height above the ground, in map tiles. |

**Returns** `bool` — True if applied.

### StartDrawing

```
eop3dText:StartDrawing() -> bool
```

Older spelling of `startDrawing`. Same function.

**Returns** `bool`

### startDrawing

```
eop3dText:startDrawing() -> bool
```

Draw this text every frame until `stopDrawing`. Only visible on the strategy map; there is nothing to anchor to anywhere else.

**Returns** `bool` — True if the object is alive.

### StopDrawing

```
eop3dText:StopDrawing() -> bool
```

Older spelling of `stopDrawing`. Same function.

**Returns** `bool`

### stopDrawing

```
eop3dText:stopDrawing() -> bool
```

Stop drawing. The object stays alive and can be started again.

**Returns** `bool` — True if the object is alive.
