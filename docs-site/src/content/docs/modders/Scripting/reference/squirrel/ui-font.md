---
title: "UI.Font"
description: "Style FONT-role tokens for setStyle / pushStyle - a font id, or a face NAME string as UI.fonts() reports it (0 = widget default)."
slug: modders/scripting/reference/squirrel/ui-font
titleCaseHeadings: false
---

Style FONT-role tokens for setStyle / pushStyle - a font id, or a face NAME string as UI.fonts() reports it (0 = widget default).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `body` | `int`<br />constant | THE text face: read by every widget that draws text and by the immediate items UI.text / textColoured / textDisabled. |
| `heading` | `int`<br />constant | The face a heading draws in: window titles, table headers, tab captions, tree and collapse headers. |
| `mono` | `int`<br />constant | The fixed-pitch face a log view and the multi-line editor draw in. |
| `small` | `int`<br />constant | The secondary/small face, for text a widget deliberately draws smaller than its body: progress readout, slider value, separator caption, table cells, textOutput and inputMultiline. |
