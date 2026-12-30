---
title: "Enum.MessageRow"
description: "Which family a row of an event message's body belongs to, for ui.events.body - the handful of shapes the ~29 data keywords collapse into, so a script writes one"
slug: modders/scripting/reference/squirrel/enum-messagerow
titleCaseHeadings: false
---

Which family a row of an event message's body belongs to, for ui.events.body - the handful of shapes the ~29 data keywords collapse into, so a script writes one draw function each.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `button` | `int`<br />constant | An accept or decline button - `accept` says which. DRAWING it is not enough: answering is ui.events.accept / ui.events.decline, and a message with one has no seal, so nothing else will dismiss it. |
| `grid` | `int`<br />constant | A table `columns` wide, with `cells` in row order. |
| `group` | `int`<br />constant | A run of rows laid out side by side. The next `children` rows are its own, and they carry depth 1. |
| `image` | `int`<br />constant | A picture, at a path the engine has already resolved. |
| `native` | `int`<br />constant | An engine-owned widget a script cannot reproduce. A message with ANY of these is one to leave the native panel up for. |
| `rule` | `int`<br />constant | A spacer or a divider: a height, and a colour to draw or leave alone. |
| `text` | `int`<br />constant | A line of text, with its own ink and justification. |
