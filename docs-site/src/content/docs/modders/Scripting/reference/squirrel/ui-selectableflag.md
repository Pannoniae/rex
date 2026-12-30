---
title: "UI.SelectableFlag"
description: "Row flags for UI.selectable(label, w, h, x, y, flags) and UI.menuItem."
slug: modders/scripting/reference/squirrel/ui-selectableflag
titleCaseHeadings: false
---

Row flags for UI.selectable(label, w, h, x, y, flags) and UI.menuItem.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `keepPopupOpen` | `int`<br />constant | Activating it does not shut the menu it sits in - what a checkable item wants, so ticking three options costs one trip instead of three. |
| `spanRow` | `int`<br />constant | The highlight fills the container's content width instead of the row's own box, so an inset or narrow row still reads as a full-width strip. |
