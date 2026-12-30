---
title: "ImGuiTableSortSpecs"
description: "Sort state of a sortable table, from TableGetSortSpecs()."
slug: modders/scripting/reference/lua/imguitablesortspecs
titleCaseHeadings: false
---

Sort state of a sortable table, from TableGetSortSpecs(). Valid until EndTable or the next TableGetSortSpecs.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `SpecsCount` | `int`<br />read/write | How many columns take part in the sort. 0 when nothing is sorted. |
| `SpecsDirty` | `bool`<br />read/write | True when the sort changed since you last looked. Set it back to false once you have re-sorted your data. |
