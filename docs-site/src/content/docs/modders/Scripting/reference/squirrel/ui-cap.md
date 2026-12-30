---
title: "UI.Cap"
description: "Style CAPABILITY tokens (0/1) for setStyle / pushStyle / setWidgetStyle."
slug: modders/scripting/reference/squirrel/ui-cap
titleCaseHeadings: false
---

Style CAPABILITY tokens (0/1) for setStyle / pushStyle / setWidgetStyle.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `autoScale` | `int`<br />constant | 1 (default) = multiply this widget's declared w/h and every resolved LENGTH metric by UI.dpiScale(). |
| `autoScaleAbsolute` | `int`<br />constant | 1 (default) = an absolutely-placed widget's x,y are scaled by UI.dpiScale() like every other length. 0 = they are taken as written, in raw physical px. |
| `autoScaleCanvas` | `int`<br />constant | 1 (default) = a canvas callback draws in refHeight-authored units, like the widgets around it. 0 = it draws in raw physical px. Either way UI.mouse.pos() stays PHYSICAL, so divide it by UI.dpiScale() before comparing it with anything you drew. |
| `autoScaleFonts` | `int`<br />constant | 1 (default) = the font half of autoscale: the factor folds into Metric.fontScale. |
| `buttonRepeat` | `int`<br />constant | 1 = a HELD button re-fires on the repeatDelay / repeatRate clock. |
| `fitScreen` | `int`<br />constant | 0 (default) = a widget's rect is taken as written; 1 = every time the rect is set it is fitted to the screen - shrunk to the backbuffer if it is larger, then shifted so no edge runs off. Set it on the widget, or push it around the call that positions one, rather than globally. |
| `hitTest` | `int`<br />constant | 1 = hit-test against the widget image's opaque pixels instead of its rect, the way the game's own round buttons do; 0 = the rect. |
| `listKeyNav` | `int`<br />constant | 1 (default) = arrows / Home / End / Enter / Esc drive an OPEN dropdown list. |
| `pixelSnap` | `int`<br />constant | 1 (default) = every quad the overlay emits is rounded to whole pixels, so art drawn at its own size lands on the pixel grid instead of straddling it - the difference between crisp and faintly soft. |
| `scrollArrows` | `int`<br />constant | 1 = scroll bars get their two end buttons: drawn, hit-tested, and auto-repeating while held. |
| `sliderArrows` | `int`<br />constant | 1 = a slider gets its own two end buttons, as the game's sliders have: drawn from UI.Surface.sliderArrowStart / sliderArrowEnd, hit-tested, and auto-repeating while held. Each press steps the slider by its step, or by 1 when it has none. |
| `sliderFill` | `int`<br />constant | 1 (default) = a slider paints the part of its groove the handle has travelled in the accent colour; 0 = the groove draws as one piece, which is what a slider skinned with the game's own art wants. |
| `textAutoSdf` | `int`<br />constant | 1 (default) = when a font SIZE is in force and autoscale moved it, text routes through the SDF atlas instead of magnifying a bitmap glyph. |
| `textOutline` | `int`<br />constant | 0 (default) = text draws once; 1 = every piece of text draws a hard outline first, from UI.Colour.textOutline and UI.Metric.textOutlineWidth. Applies to widgets that draw styled text, plus UI.text and UI.textColoured. |
| `textShadow` | `int`<br />constant | 0 (default) = text draws once; 1 = every piece of text draws a shadow first, from UI.Colour.textShadow and the UI.Metric.textShadow* tokens. |
| `wheelScroll` | `int`<br />constant | 1 (default) = this container consumes the wheel. |
