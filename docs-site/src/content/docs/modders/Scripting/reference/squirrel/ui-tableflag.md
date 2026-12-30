---
title: "UI.TableFlag"
description: "Table config flags for UI.table(w, h, x, y, flags)."
slug: modders/scripting/reference/squirrel/ui-tableflag
titleCaseHeadings: false
---

Table config flags for UI.table(w, h, x, y, flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `bordersH` | `int`<br />constant | Horizontal rules between the rows, and one under the header, in Colour.border. |
| `bordersOuter` | `int`<br />constant | An outer frame around the whole grid, header included, in Colour.borderStrong. |
| `clipCells` | `int`<br />constant | Clip each cell to its own column and row, so a wide widget stops overflowing its neighbour. |
| `multiSelect` | `int`<br />constant | Ctrl toggles a row and shift extends from the last one picked, so a selection can be several rows. |
| `noBordersV` | `int`<br />constant | Turn OFF the vertical column separators, which are otherwise always drawn. |
| `noHeader` | `int`<br />constant | Headerless grid: no header strip drawn AND no header height reserved, so the first row starts at the top of the widget. |
| `rowHover` | `int`<br />constant | Highlight the row under the cursor with Colour.rowHover - the token select and textOutput already use, so a hovered table row matches them. |
| `selectRows` | `int`<br />constant | Clicking a row selects it, painted with Colour.rowSel. |
| `sizeFixed` | `int`<br />constant | Columns take their declared width (tableColumn's width), or what their content asks for when they have none, instead of an equal share of the table. |
| `sizeStretchProp` | `int`<br />constant | Share the width by WEIGHT rather than equally: tableColumn's weight when set, else the column's content width, so a column of long strings gets more room than a column of numbers. |
| `sortable` | `int`<br />constant | A header click cycles a sort arrow on that column - none, ascending, descending - and reports it through UI.tableSortChange. |
