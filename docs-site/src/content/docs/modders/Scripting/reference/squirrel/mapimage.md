---
title: "MapImage"
description: "A strategy-map overlay: one colour per map tile, painted by region or by tile, then composited over a background image."
slug: modders/scripting/reference/squirrel/mapimage
titleCaseHeadings: false
---

A strategy-map overlay: one colour per map tile, painted by region or by tile, then composited over a background image. Reads null once released.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `adaptiveBlur` | `bool`<br />read/write | Use the contrast-weighted blur rather than the plain one. Needs `useBlur` too. |
| `blurStrength` | `float`<br />read/write | The blur's sigma, 1.0 by default. Negatives and NaN are refused. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `int`<br />read-only | Height in map tiles. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `useBlur` | `bool`<br />read/write | Whether `makeTexture` blurs the finished picture. True by default. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `width` | `int`<br />read-only | Width in map tiles. |

## Methods

### addRegion

```
MapImage.addRegion(regionId: int, r: int, g: int, b: int, a: int) -> bool
```

Add per-channel deltas to every tile of a region, clamped to 0-255. Deltas may be negative.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |
| `r` | `int` |  |
| `g` | `int` |  |
| `b` | `int` |  |
| `a` | `int` |  |

**Returns** `bool` — False when there is no such region, or no campaign.

### addTile

```
MapImage.addTile(x: int, y: int, r: int, g: int, b: int, a: int) -> bool
```

Add per-channel deltas to one tile, clamped to 0-255.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `r` | `int` |  |
| `g` | `int` |  |
| `b` | `int` |  |
| `a` | `int` |  |

**Returns** `bool` — False when the tile is off the map.

### clear

```
MapImage.clear() -> bool
```

Reset every tile to transparent, keeping the buffer.

**Returns** `bool` — False only when no campaign is running.

### exportBmp

```
MapImage.exportBmp(name: string) -> bool
```

Write the tile colours to `<name>.bmp`, one pixel per tile, north up. Relative to the game directory unless the name is an absolute path; the directory has to exist already.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | File name WITHOUT the .bmp extension. |

**Returns** `bool` — False when the write failed.

### fillRegion

```
MapImage.fillRegion(regionId: int, r: int, g: int, b: int, a: int) -> bool
```

Set every tile of a region to one colour. Channels are clamped to 0-255.

| Parameter | Type | Description |
| --- | --- | --- |
| `regionId` | `int` |  |
| `r` | `int` |  |
| `g` | `int` |  |
| `b` | `int` |  |
| `a` | `int` | Blend weight against the background, not a framebuffer alpha. 0 leaves the tile alone. |

**Returns** `bool` — False when there is no such region, or no campaign.

### fillTile

```
MapImage.fillTile(x: int, y: int, r: int, g: int, b: int, a: int) -> bool
```

Set one tile's colour. A clamp and a store - this is the call a full-map sweep makes tens of thousands of times, and it allocates nothing.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `r` | `int` |  |
| `g` | `int` |  |
| `b` | `int` |  |
| `a` | `int` |  |

**Returns** `bool` — False when the tile is off the map.

### isValid

```
MapImage.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### makeTexture

```
MapImage.makeTexture(path: string) -> table?
```

Load a background image, tint it by the tile colours, blur if `useBlur` is set, and register the result as a texture.

The background must be a whole multiple of the map's tile grid in both axes or nothing is tinted (logged). NOT a per-frame call - it decodes a file and composites the whole picture. The handle from the previous call on this overlay is released, so rebuilding does not leak a texture per turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Full path to the background image. |

**Returns** `table?` — {width, height, handle}, or null when the file will not decode.

### release

```
MapImage.release() -> bool
```

Release this overlay and the texture it last produced. Overlays are engine-owned, so nothing else knows when one is finished. Releasing twice is a no-op.

**Returns** `bool` — True if this call was the one that freed it.
