---
title: "ImGuiTableFlags"
description: "Flags for BeginTable(): resizing, reordering, sorting, borders, scrolling, sizing policy and padding."
slug: modders/scripting/reference/lua/imguitableflags
titleCaseHeadings: false
---

Flags for BeginTable(): resizing, reordering, sorting, borders, scrolling, sizing policy and padding.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `Borders` | `int`<br />constant | Draw all borders. |
| `BordersH` | `int`<br />constant | Draw horizontal borders. |
| `BordersInner` | `int`<br />constant | Draw inner borders. |
| `BordersInnerH` | `int`<br />constant | Draw horizontal borders between rows. |
| `BordersInnerV` | `int`<br />constant | Draw vertical borders between columns. |
| `BordersOuter` | `int`<br />constant | Draw outer borders. |
| `BordersOuterH` | `int`<br />constant | Draw horizontal borders at the top and bottom. |
| `BordersOuterV` | `int`<br />constant | Draw vertical borders on the left and right sides. |
| `BordersV` | `int`<br />constant | Draw vertical borders. |
| `ContextMenuInBody` | `int`<br />constant | Right-click on columns body/contents will display table context menu. By default it is available in TableHeadersRow(). |
| `Hideable` | `int`<br />constant | Enable hiding/disabling columns in context menu. |
| `HighlightHoveredColumn` | `int`<br />constant | Highlight column headers when hovered (may evolve into a fuller highlight) |
| `NoBordersInBody` | `int`<br />constant | [ALPHA] Disable vertical borders in columns Body (borders will always appear in Headers). -> May move to style |
| `NoBordersInBodyUntilResize` | `int`<br />constant | [ALPHA] Disable vertical borders in columns Body until hovered for resize (borders will always appear in Headers) |
| `NoClip` | `int`<br />constant | Disable clipping rectangle for every individual columns (reduce draw command count, items will be able to overflow into other columns). Generally incompatible with TableSetupScrollFreeze(). |
| `NoHostExtendX` | `int`<br />constant | Make outer width auto-fit to columns, overriding outer_size.x value. Only available when ScrollX/ScrollY are disabled and Stretch columns are not used. |
| `NoHostExtendY` | `int`<br />constant | Make outer height stop exactly at outer_size.y (prevent auto-extending table past the limit). Only available when ScrollX/ScrollY are disabled. Data below the limit will be clipped and not visible. |
| `NoKeepColumnsVisible` | `int`<br />constant | Disable keeping column always minimally visible when ScrollX is off and table gets too small. Not recommended if columns are resizable. |
| `None` | `int`<br />constant | ImGuiTableFlags.None. |
| `NoPadInnerX` | `int`<br />constant | Disable inner padding between columns (double inner padding if BordersOuterV is on, single inner padding if BordersOuterV is off). |
| `NoPadOuterX` | `int`<br />constant | Default if BordersOuterV is off. Disable outermost padding. |
| `NoSavedSettings` | `int`<br />constant | Disable persisting columns order, width and sort settings in the .ini file. |
| `PadOuterX` | `int`<br />constant | Default if BordersOuterV is on. Enable outermost padding. Generally desirable if you have headers. |
| `PreciseWidths` | `int`<br />constant | Disable distributing remainder width to stretched columns (width allocation on a 100-wide table with 3 columns: Without this flag: 33,33,34. With this flag: 33,33,33). With larger number of columns, resizing will appear to be less smooth. |
| `Reorderable` | `int`<br />constant | Enable reordering columns in header row (need calling TableSetupColumn() + TableHeadersRow() to display headers) |
| `Resizable` | `int`<br />constant | Enable resizing columns. |
| `RowBg` | `int`<br />constant | Set each RowBg color with ImGuiCol_TableRowBg or ImGuiCol_TableRowBgAlt (equivalent of calling TableSetBgColor with ImGuiTableBgFlags_RowBg0 on each row manually) |
| `ScrollX` | `int`<br />constant | Enable horizontal scrolling. Require 'outer_size' parameter of BeginTable() to specify the container size. Changes default sizing policy. Because this creates a child window, ScrollY is currently generally recommended when using ScrollX. |
| `ScrollY` | `int`<br />constant | Enable vertical scrolling. Require 'outer_size' parameter of BeginTable() to specify the container size. |
| `SizingFixedFit` | `int`<br />constant | ImGuiTableFlags.SizingFixedFit. |
| `SizingFixedSame` | `int`<br />constant | Columns default to _WidthFixed or _WidthAuto (if resizable or not resizable), matching the maximum contents width of all columns. Implicitly enable ImGuiTableFlags_NoKeepColumnsVisible. |
| `SizingStretchProp` | `int`<br />constant | Columns default to _WidthStretch with default weights proportional to each columns contents widths. |
| `SizingStretchSame` | `int`<br />constant | Columns default to _WidthStretch with default weights all equal, unless overridden by TableSetupColumn(). |
| `Sortable` | `int`<br />constant | Enable sorting. Call TableGetSortSpecs() to obtain sort specs. Also see ImGuiTableFlags_SortMulti and ImGuiTableFlags_SortTristate. |
| `SortMulti` | `int`<br />constant | Hold shift when clicking headers to sort on multiple column. TableGetSortSpecs() may return specs where (SpecsCount > 1). |
| `SortTristate` | `int`<br />constant | Allow no sorting, disable default sorting. TableGetSortSpecs() may return specs where (SpecsCount == 0). |
