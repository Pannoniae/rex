---
title: "M2TWEOP3dObjects"
description: "Text drawn on the strategy map."
slug: modders/scripting/reference/lua/m2tweop3dobjects
titleCaseHeadings: false
---

Text drawn on the strategy map. ⚠ Do not call any of this from `onPluginLoad` - there is no graphics system yet at that point.

## Functions

### DeleteTextFont

```
M2TWEOP3dObjects.DeleteTextFont(fontID: eop3dTextFont) -> bool
```

**Deprecated.** deleteTextFont

Older spelling of `deleteTextFont`. Same function.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontID` | `eop3dTextFont` | The handle from makeTextFont / MakeTextFont. |

**Returns** `bool` — True if there was a font to release.

### deleteTextFont

```
M2TWEOP3dObjects.deleteTextFont(fontID: eop3dTextFont) -> bool
```

Release a font handle. Text objects made with it keep drawing, so releasing the font right after creating the text is safe.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontID` | `eop3dTextFont` | The handle from makeTextFont. |

**Returns** `bool` — True if there was a font to release.

### Make3dText

```
M2TWEOP3dObjects.Make3dText(fontID: eop3dTextFont, text: string) -> eop3dText
```

Older spelling of `make3dText`. Same function.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontID` | `eop3dTextFont` |  |
| `text` | `string` |  |

**Returns** `eop3dText`

### make3dText

```
M2TWEOP3dObjects.make3dText(fontID: eop3dTextFont, text: string) -> eop3dText
```

Create a line of map text. Nothing is drawn until you call `startDrawing` or `drawOnce` on it.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontID` | `eop3dTextFont` | The handle from makeTextFont. A nil one is accepted; the text still draws. |
| `text` | `string` | UTF-8 text. |

**Returns** `eop3dText` — The new text object.

### MakeTextFont

```
M2TWEOP3dObjects.MakeTextFont(fontName: string, weight: int, isItalic: bool) -> eop3dTextFont
```

Older spelling of `makeTextFont`. Same function.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontName` | `string` |  |
| `weight` | `int` |  |
| `isItalic` | `bool` |  |

**Returns** `eop3dTextFont`

### makeTextFont

```
M2TWEOP3dObjects.makeTextFont(fontName: string, weight: int, isItalic: bool) -> eop3dTextFont
```

Record a font request and return a handle for it. ⚠ The request is ignored: all map text draws in the built-in font.

| Parameter | Type | Description |
| --- | --- | --- |
| `fontName` | `string` | Font family name, e.g. "Times New Roman". |
| `weight` | `int` | GDI weight. Optional, default 400. |
| `isItalic` | `bool` | Optional, default true - yes, true, not a typo. |

**Returns** `eop3dTextFont` — The handle.
