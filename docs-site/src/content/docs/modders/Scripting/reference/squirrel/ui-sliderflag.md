---
title: "UI.SliderFlag"
description: "Slider config flags for UI.slider(label, lo, hi, step, w, h, x, y, flags)."
slug: modders/scripting/reference/squirrel/ui-sliderflag
titleCaseHeadings: false
---

Slider config flags for UI.slider(label, lo, hi, step, w, h, x, y, flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `angle` | `int`<br />constant | Angle: the VALUE stays in radians - that is what sliderValue takes and sliderChange hands back - while the read-out prints degrees and a drag moves sliderDragSpeed DEGREES per pixel. |
| `drag` | `int`<br />constant | No track - grab and drag sideways, sliderDragSpeed units per pixel. |
| `integer` | `int`<br />constant | Whole numbers: quantises the value (step 1 unless you set one) and reads out as %d. |
| `logarithmic` | `int`<br />constant | Logarithmic scale, so a wide range (1..10000) does not squash the low end. |
| `noRoundToFormat` | `int`<br />constant | Keep full precision instead of rounding the value to the digits the format shows. |
| `unbounded` | `int`<br />constant | drag only: ignore lo/hi and keep going. |
| `vertical` | `int`<br />constant | Vertical: fills the height left in the container. |
| `wrap` | `int`<br />constant | drag only: past max wraps round to min. |
