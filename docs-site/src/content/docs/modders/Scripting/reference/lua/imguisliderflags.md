---
title: "ImGuiSliderFlags"
description: "Flags for the drag and slider families: clamping, logarithmic scale, whether CTRL+click turns the widget into an input box."
slug: modders/scripting/reference/lua/imguisliderflags
titleCaseHeadings: false
---

Flags for the drag and slider families: clamping, logarithmic scale, whether CTRL+click turns the widget into an input box.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AlwaysClamp` | `int`<br />constant | Clamp value to min/max bounds when input manually with CTRL+Click. By default CTRL+Click allows going out of bounds. |
| `InvalidMask` | `int`<br />constant | We treat using those bits as being potentially a 'float power' argument from the previous API that has got miscast to this enum, and will trigger an assert if needed. |
| `Logarithmic` | `int`<br />constant | Make the widget logarithmic (linear otherwise). Consider using ImGuiSliderFlags_NoRoundToFormat with this if using a format-string with small amount of digits. |
| `NoInput` | `int`<br />constant | Disable CTRL+Click or Enter key allowing to input text directly into the widget |
| `NoInput ` | `int`<br />constant | Disable CTRL+Click or Enter key allowing to input text directly into the widget |
| `None` | `int`<br />constant | ImGuiSliderFlags.None. |
| `NoRoundToFormat` | `int`<br />constant | Disable rounding underlying value to match precision of the display format string (e.g. %.3f values are rounded to those 3 digits) |
