---
title: "ImFontAtlas"
description: "The font atlas behind ImGuiIO.Fonts."
slug: modders/scripting/reference/lua/imfontatlas
titleCaseHeadings: false
---

The font atlas behind ImGuiIO.Fonts. Add fonts to it, then push the ImFont it returns with ImGui.PushFont().

## Methods

### AddFontFromFileTTF

```
ImFontAtlas:AddFontFromFileTTF(filename: string, sizePixels: number, fontConfig: any, glyphRanges: any) -> ImFont
```

Load a TTF or OTF from an OS path and return the font. The path is NOT resolved through the mod overlay - pass an absolute one, e.g. M2TWEOP.getModPath() .. "/fonts/x.ttf". The fontConfig argument is accepted and ignored; there is no ImFontConfig on the Lua side.

| Parameter | Type | Description |
| --- | --- | --- |
| `filename` | `string` |  |
| `sizePixels` | `number` | Pixel height. 0 keeps imgui's default. Optional. |
| `fontConfig` | `any` | Ignored. Optional. |
| `glyphRanges` | `any` | A value from one of the GetGlyphRanges calls. Optional. |

**Returns** `ImFont` — Nil if the file could not be read.

### GetGlyphRangesChineseFull

```
ImFontAtlas:GetGlyphRangesChineseFull() -> any
```

Glyph range covering the full set of about 21000 CJK ideographs. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesChineseSimplifiedCommon

```
ImFontAtlas:GetGlyphRangesChineseSimplifiedCommon() -> any
```

Glyph range covering the 2500 common simplified Chinese ideographs. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesCyrillic

```
ImFontAtlas:GetGlyphRangesCyrillic() -> any
```

Glyph range covering Cyrillic. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesDefault

```
ImFontAtlas:GetGlyphRangesDefault() -> any
```

Glyph range covering Basic and Extended Latin. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesGreek

```
ImFontAtlas:GetGlyphRangesGreek() -> any
```

Glyph range covering Greek and Coptic. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesJapanese

```
ImFontAtlas:GetGlyphRangesJapanese() -> any
```

Glyph range covering Hiragana, Katakana and about 3000 ideographs. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesKorean

```
ImFontAtlas:GetGlyphRangesKorean() -> any
```

Glyph range covering Korean. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesThai

```
ImFontAtlas:GetGlyphRangesThai() -> any
```

Glyph range covering Thai. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`

### GetGlyphRangesVietnamese

```
ImFontAtlas:GetGlyphRangesVietnamese() -> any
```

Glyph range covering Vietnamese. Pass the result to AddFontFromFileTTF. Opaque: imgui owns it.

**Returns** `any`
