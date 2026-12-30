---
title: "ImGuiColorEditFlags"
description: "Flags for ColorEdit / ColorPicker / ColorButton: which pickers, which display format, which components."
slug: modders/scripting/reference/lua/imguicoloreditflags
titleCaseHeadings: false
---

Flags for ColorEdit / ColorPicker / ColorButton: which pickers, which display format, which components.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AlphaBar` | `int`<br />constant | ColorEdit, ColorPicker: show vertical alpha bar/gradient in picker. |
| `AlphaPreview` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: display preview as a transparent color over a checkerboard, instead of opaque. |
| `AlphaPreviewHalf` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: display half opaque / half checkerboard, instead of opaque. |
| `DefaultOptions` | `int`<br />constant | ImGuiColorEditFlags.DefaultOptions. |
| `DisplayHex` | `int`<br />constant | ColorEdit: override _display_ type among RGB/HSV/Hex. ColorPicker: select any combination using one or more of RGB/HSV/Hex. |
| `DisplayHSV` | `int`<br />constant | ColorEdit: override _display_ type among RGB/HSV/Hex. ColorPicker: select any combination using one or more of RGB/HSV/Hex. |
| `DisplayRGB` | `int`<br />constant | ColorEdit: override _display_ type among RGB/HSV/Hex. ColorPicker: select any combination using one or more of RGB/HSV/Hex. |
| `Float` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: _display_ values formatted as 0.0f..1.0f floats instead of 0..255 integers. No round-trip of value via integers. |
| `HDR` | `int`<br />constant | (WIP) ColorEdit: Currently only disable 0.0f..1.0f limits in RGBA edition (note: you probably want to use ImGuiColorEditFlags_Float flag as well). |
| `InputHSV` | `int`<br />constant | ColorEdit, ColorPicker: input and output data in HSV format. |
| `InputRGB` | `int`<br />constant | ColorEdit, ColorPicker: input and output data in RGB format. |
| `NoAlpha` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: ignore Alpha component (will only read 3 components from the input pointer). |
| `NoBorder` | `int`<br />constant | ColorButton: disable border (which is enforced by default) |
| `NoDragDrop` | `int`<br />constant | ColorEdit: disable drag and drop target. ColorButton: disable drag and drop source. |
| `NoInputs` | `int`<br />constant | ColorEdit, ColorPicker: disable inputs sliders/text widgets (e.g. to show only the small preview color square) |
| `NoLabel` | `int`<br />constant | ColorEdit, ColorPicker: disable display of text label (the label is still forwarded to the tooltip and picker). |
| `None` | `int`<br />constant | ImGuiColorEditFlags.None. |
| `NoOptions` | `int`<br />constant | ColorEdit: disable toggling options menu when right-clicking on inputs/small preview. |
| `NoPicker` | `int`<br />constant | ColorEdit: disable picker when clicking on color square. |
| `NoSidePreview` | `int`<br />constant | ColorPicker: disable bigger color preview on right side of the picker, use small color square preview instead. |
| `NoSmallPreview` | `int`<br />constant | ColorEdit, ColorPicker: disable color square preview next to the inputs. (e.g. to show only the inputs) |
| `NoTooltip` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: disable tooltip when hovering the preview. |
| `PickerHueBar` | `int`<br />constant | ColorPicker: bar for Hue, rectangle for Sat/Value. |
| `PickerHueWheel` | `int`<br />constant | ColorPicker: wheel for Hue, triangle for Sat/Value. |
| `Uint8` | `int`<br />constant | ColorEdit, ColorPicker, ColorButton: _display_ values formatted as 0..255. |
