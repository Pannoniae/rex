---
title: "mapImageStruct"
description: "A strategy-map overlay: one colour per map TILE, painted by region or by tile, then turned into a texture ImGui.Image can draw."
slug: modders/scripting/reference/lua/mapimagestruct
titleCaseHeadings: false
---

A strategy-map overlay: one colour per map TILE, painted by region or by tile, then turned into a texture ImGui.Image can draw. Create one with `mapImageStruct.makeMapImage()`. The colours are not pixels - the image is the size of the tile grid, and `loadMapTexture` is what scales it up over a background picture.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `adaptiveBlur` | `bool`<br />read/write | Use the contrast-weighted blur instead of the plain one. Needs `useBlur` as well. The kernel is cached per contrast level, so it costs about the same as the plain blur even on large or frequently rebuilt images. |
| `blurStrength` | `float`<br />read/write | The blur's sigma. 1.0 by default. Negative values and NaN are refused - they make the kernel meaningless rather than merely soft. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `sizeX` | `int`<br />read-only | The image's width in map TILES - the same number as `M2TW.stratMap.mapWidth`. |
| `sizeY` | `int`<br />read-only | The image's height in map TILES. |
| `useBlur` | `bool`<br />read/write | Whether `loadMapTexture` runs a 3x3 gaussian over the finished picture. On by default. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### addRegionColor

```
mapImageStruct:addRegionColor(id: int, r: int, g: int, b: int, a: int) -> bool
```

Add to every tile of a region, per channel, clamped to 0-255. The deltas may be negative - that is what this is for.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` | Region id. |
| `r` | `int` | Red delta. |
| `g` | `int` | Green delta. |
| `b` | `int` | Blue delta. |
| `a` | `int` | Alpha delta. |

**Returns** `bool` — False when there is no such region, or no campaign.

### addTileColor

```
mapImageStruct:addTileColor(x: int, y: int, r: int, g: int, b: int, a: int) -> bool
```

Add to one tile's colour, per channel, clamped to 0-255.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `r` | `int` | Red delta. |
| `g` | `int` | Green delta. |
| `b` | `int` | Blue delta. |
| `a` | `int` | Alpha delta. |

**Returns** `bool` — False when the tile is off the map.

### clearMapImage

```
mapImageStruct:clearMapImage() -> bool
```

Reset every tile to transparent. The buffer is kept, so clearing and repainting each turn allocates nothing.

**Returns** `bool` — False only when no campaign is running.

### exportImage

```
mapImageStruct:exportImage(name: string) -> bool
```

Write the tile colours to `<name>.bmp` - one pixel per tile, north up, black where nothing was painted. The path is relative to the game directory unless it is absolute, and the directory has to exist.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | File name WITHOUT the .bmp extension. |

**Returns** `bool` — False when the write failed.

### fillRegionColor

```
mapImageStruct:fillRegionColor(id: int, r: int, g: int, b: int, a: int) -> bool
```

Set every tile of a region to one colour, replacing whatever was there. Channels outside 0-255 are clamped.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` | Region id. |
| `r` | `int` | Red, 0-255. |
| `g` | `int` | Green, 0-255. |
| `b` | `int` | Blue, 0-255. |
| `a` | `int` | Alpha, 0-255. This is the WEIGHT the colour is blended into the background with, not a framebuffer alpha; 0 means the tile is left alone. |

**Returns** `bool` — False when there is no such region, or no campaign.

### fillTileColor

```
mapImageStruct:fillTileColor(x: int, y: int, r: int, g: int, b: int, a: int) -> bool
```

Set one tile's colour, replacing whatever was there. This is the call a full-map repaint makes tens of thousands of times; it is a clamp and a store, and it allocates nothing.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |
| `r` | `int` | Red, 0-255. |
| `g` | `int` | Green, 0-255. |
| `b` | `int` | Blue, 0-255. |
| `a` | `int` | Alpha, 0-255. Blend weight, not framebuffer alpha. |

**Returns** `bool` — False when the tile is off the map.

### loadMapTexture

```
mapImageStruct:loadMapTexture(path: string) -> int, int, any
```

Load a background image, tint it by the tile colours, blur if `useBlur` is set, and return a texture handle for ImGui.Image. The background must be a whole multiple of the map's tile grid in both axes or nothing is tinted (an error is logged saying so). Compressed DDS and anything else the engine can decode is accepted.

NOT a per-frame call: it decodes a file and composites the whole picture. Build it when the data changes and keep the handle. The handle from the PREVIOUS call on this image is released, so a rebuild does not leak a texture per turn.

| Parameter | Type | Description |
| --- | --- | --- |
| `path` | `string` | Full path, e.g. M2TWEOP.getModPath() .. "/map.dds". |

**Returns** `int` — Texture width in pixels, 0 on failure.

**Returns** `int` — Texture height in pixels, 0 on failure.

**Returns** `any` — Opaque handle for ImGui.Image, or nil on failure.

### makeMapImage

```
mapImageStruct:makeMapImage() -> mapImageStruct?
```

Create a new map image, sized to the strategy map that is currently open. A STATIC: call it on the type, not on an instance.

**Returns** `mapImageStruct?` — The new image, or nil when no campaign is running or 256 images are already live.

### releaseMapImage

```
mapImageStruct:releaseMapImage() -> bool
```

Release this image and the texture it last produced. Map images are owned by the engine rather than collected by Lua, so a script that builds images has to say when one is finished. Releasing twice is a no-op, and every id of a released image reads nil from then on.

**Returns** `bool` — True if this call was the one that freed it.
