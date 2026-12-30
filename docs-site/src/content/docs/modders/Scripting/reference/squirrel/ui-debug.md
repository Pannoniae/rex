---
title: "UI.Debug"
description: "Render debug overlay flags for UI.debug(...)."
slug: modders/scripting/reference/squirrel/ui-debug
titleCaseHeadings: false
---

Render debug overlay flags for UI.debug(...).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `clips` | `int`<br />constant | Outline every scissor rect pushed this frame - the usual reason a widget draws nothing while looking correct. |
| `handles` | `int`<br />constant | Handle + type label on each rect (implies rects). |
| `hover` | `int`<br />constant | Inspector: outline the deepest widget under the cursor and read out its handle, type and rect. |
| `rects` | `int`<br />constant | Outline every widget, tinted by nesting depth; hidden ones faintly. |
| `stats` | `int`<br />constant | Corner readout: root count, widget count, scissor count, whether a text field holds focus. |
