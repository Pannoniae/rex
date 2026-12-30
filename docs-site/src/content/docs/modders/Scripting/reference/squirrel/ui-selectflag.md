---
title: "UI.SelectFlag"
description: "Select config flags for UI.select(label, w, h, x, y, flags)."
slug: modders/scripting/reference/squirrel/ui-selectflag
titleCaseHeadings: false
---

Select config flags for UI.select(label, w, h, x, y, flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `list` | `int`<br />constant | Always-open framed list in the flow instead of a dropdown - no box, no caret; the widget IS the list. |
| `multi` | `int`<br />constant | Check several options instead of picking one; the closed box shows the choice or "N selected". |
| `noArrow` | `int`<br />constant | Hide the dropdown caret and give its span back to the option text (ImGui NoArrowButton). |
| `noPreview` | `int`<br />constant | The closed box shows only the arrow, not the current value - an icon-only dropdown, or one whose value is displayed elsewhere. |
| `rangeCheck` | `int`<br />constant | multi only: shift-click checks the whole run of rows since the last one clicked. |
