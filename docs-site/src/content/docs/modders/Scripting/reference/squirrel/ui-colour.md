---
title: "UI.Colour"
description: "Style COLOUR tokens for setStyle / pushStyle / getStyle."
slug: modders/scripting/reference/squirrel/ui-colour
titleCaseHeadings: false
---

Style COLOUR tokens for setStyle / pushStyle / getStyle.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `accent` | `int`<br />constant | Accent (selection, active tab, slider fill). |
| `accentText` | `int`<br />constant | Text on an accent fill. |
| `border` | `int`<br />constant | Default border. |
| `borderShadow` | `int`<br />constant | Drop-shadow / border shadow. |
| `borderStrong` | `int`<br />constant | A heavier border, for a frame that has to read as the outer edge - the table draws its outer rule with it (TableFlag.bordersOuter). |
| `check` | `int`<br />constant | Checkbox tick / radio dot. |
| `contrastInkDark` | `int`<br />constant | The dark ink UI.contrastText answers with over a light background. |
| `contrastInkLight` | `int`<br />constant | The light ink UI.contrastText answers with over a dark background. |
| `danger` | `int`<br />constant | Status: danger/error. |
| `imageGlow` | `int`<br />constant | ADDITIVE state tint on an image. Alpha 0 (the default) draws the art once; any other alpha draws it a SECOND time under additive blend in this colour, which is what the native card's selected look is. Read by UI.image, UI.imageButton and the Image widget - unlike UI.Metric.hoverLighten / pressDarken and an image's own r,g,b,a, which all multiply. |
| `modalDim` | `int`<br />constant | Modal backdrop dim (use a low alpha). |
| `resizeGrip` | `int`<br />constant | Window resize grip. |
| `rowHover` | `int`<br />constant | Hovered row. |
| `rowSel` | `int`<br />constant | Selected row. |
| `scrollGrab` | `int`<br />constant | Scrollbar thumb. |
| `scrollGrabActive` | `int`<br />constant | Scrollbar thumb dragging (unset = derived). |
| `scrollGrabHovered` | `int`<br />constant | Scrollbar thumb hovered (unset = derived). |
| `separator` | `int`<br />constant | Separator rule. |
| `sliderGrab` | `int`<br />constant | Slider handle. |
| `sliderGrabActive` | `int`<br />constant | Slider handle while dragging (unset = derived). |
| `success` | `int`<br />constant | Status: success. |
| `surfaceTint` | `int`<br />constant | The colour every ART-kind surface is modulated by - a sprite, an image, a 9-slice or a 9-patch background. |
| `text` | `int`<br />constant | Primary text: read by every widget that draws text, and by the immediate item UI.text. |
| `textDisabled` | `int`<br />constant | Disabled text: read by a disabled widget's text and by the immediate item UI.textDisabled. |
| `textMuted` | `int`<br />constant | Secondary / dim text: a labelValue's label, an input's placeholder, a separator's caption, the collapse and tree +/- marks, a select's arrow and empty-list row. |
| `textOutline` | `int`<br />constant | Colour and alpha of the text outline drawn while UI.Cap.textOutline is on. |
| `textSelected` | `int`<br />constant | Selected-text highlight. |
| `textShadow` | `int`<br />constant | Colour and alpha of the text shadow drawn while UI.Cap.textShadow is on. |
| `tooltipBorder` | `int`<br />constant | Tooltip OUTLINE, at UI.Metric.borderTooltip thickness. |
| `tooltipText` | `int`<br />constant | Tooltip TEXT. |
| `warning` | `int`<br />constant | Status: warning. |
