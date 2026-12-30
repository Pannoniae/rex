---
title: "ImGuiComboFlags"
description: "Flags for BeginCombo() and Combo()."
slug: modders/scripting/reference/lua/imguicomboflags
titleCaseHeadings: false
---

Flags for BeginCombo() and Combo().

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `HeightLarge` | `int`<br />constant | Max ~20 items visible |
| `HeightLargest` | `int`<br />constant | As many fitting items as possible |
| `HeightMask` | `int`<br />constant | ImGuiComboFlags.HeightMask. |
| `HeightRegular` | `int`<br />constant | Max ~8 items visible (default) |
| `HeightSmall` | `int`<br />constant | Max ~4 items visible. Tip: If you want your combo popup to be a specific size you can use SetNextWindowSizeConstraints() prior to calling BeginCombo() |
| `NoArrowButton` | `int`<br />constant | Display on the preview box without the square arrow button |
| `None` | `int`<br />constant | ImGuiComboFlags.None. |
| `NoPreview` | `int`<br />constant | Display only a square arrow button |
| `PopupAlignLeft` | `int`<br />constant | Align the popup toward the left by default |
| `WidthFitPreview` | `int`<br />constant | Width dynamically calculated from preview contents |
