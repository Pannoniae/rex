---
title: "mapText"
description: "Text drawn on the strategy map, anchored to a tile and sized in map tiles so it scales with the camera."
slug: modders/scripting/reference/squirrel/maptext-namespace
titleCaseHeadings: false
---

Text drawn on the strategy map, anchored to a tile and sized in map tiles so it scales with the camera. Nothing draws outside the campaign map.

## Functions

### count

```
mapText.count() -> int
```

How many map text objects exist right now, drawn or not.

**Returns** `int`

### create

```
mapText.create(font: MapTextFont, text: string) -> MapText
```

Create a line of map text. Nothing draws until `show` or `showOnce`.

| Parameter | Type | Description |
| --- | --- | --- |
| `font` | `MapTextFont` | A font handle. Null is accepted. |
| `text` | `string` | UTF-8 text. |

**Returns** `MapText` — The new object.

### createFont

```
mapText.createFont(name: string, weight: int, italic: bool) -> MapTextFont
```

Record a font request. ⚠ The request is ignored; see the class note.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Font family name. |
| `weight` | `int` | GDI weight, e.g. 400 normal, 700 bold. Recorded only. |
| `italic` | `bool` | Recorded only. |

**Returns** `MapTextFont` — The handle.

### fontName

```
mapText.fontName(font: MapTextFont) -> string?
```

The family name the font was created with.

| Parameter | Type | Description |
| --- | --- | --- |
| `font` | `MapTextFont` | The handle. |

**Returns** `string?`

### hide

```
mapText.hide(text: MapText) -> bool
```

Stop drawing. The object stays alive.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `bool`

### isShown

```
mapText.isShown(text: MapText) -> bool
```

Whether the text is currently being drawn.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `bool`

### release

```
mapText.release(text: MapText) -> bool
```

Destroy the text. The handle reads null afterwards.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `bool`

### releaseFont

```
mapText.releaseFont(font: MapTextFont) -> bool
```

Release a font handle. Text made with it keeps drawing.

| Parameter | Type | Description |
| --- | --- | --- |
| `font` | `MapTextFont` | The handle. |

**Returns** `bool`

### scale

```
mapText.scale(text: MapText, factor: float) -> bool
```

Multiply the current size. ⚠ CUMULATIVE - two calls compound, they do not replace each other.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |
| `factor` | `float` | Must be greater than zero. |

**Returns** `bool`

### setColour

```
mapText.setColour(text: MapText, a: int, r: int, g: int, b: int) -> bool
```

Set the colour. Channels are 0-255 and are clamped. ⚠ Note the argument order: ALPHA FIRST.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |
| `a` | `int` | Alpha. |
| `r` | `int` | Red. |
| `g` | `int` | Green. |
| `b` | `int` | Blue. |

**Returns** `bool`

### setCoords

```
mapText.setCoords(text: MapText, x: float, y: float, z: float) -> bool
```

Place the text. x and y are map tiles (fractional is fine); z is a height above the ground under that tile, also in map tiles.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |
| `x` | `float` | Map tile x. |
| `y` | `float` | Map tile y. |
| `z` | `float` | Height above the ground. |

**Returns** `bool`

### setSize

```
mapText.setSize(text: MapText, size: float) -> bool
```

Set the em height of the text in map tiles, absolutely. The drawn size is this times whatever `scale` has accumulated, so use one or the other.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |
| `size` | `float` | Em height in map tiles. 1.0 is one tile. |

**Returns** `bool`

### show

```
mapText.show(text: MapText) -> bool
```

Draw every frame until `hide`.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `bool`

### showOnce

```
mapText.showOnce(text: MapText) -> bool
```

Draw for exactly one frame. For calling from a per-frame handler.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `bool`

### text

```
mapText.text(text: MapText) -> string?
```

The string the object was created with.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `MapText` | The handle. |

**Returns** `string?`
