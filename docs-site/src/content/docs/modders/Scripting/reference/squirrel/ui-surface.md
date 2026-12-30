---
title: "UI.Surface"
description: "Style SURFACE/background tokens for setStyle / pushStyle (colour or texture)."
slug: modders/scripting/reference/squirrel/ui-surface
titleCaseHeadings: false
---

Style SURFACE/background tokens for setStyle / pushStyle (colour or texture).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `button` | `int`<br />constant | Button face. |
| `buttonActive` | `int`<br />constant | Button face pressed (unset = derived). |
| `buttonArrow` | `int`<br />constant | A button's chevron, once buttonArrow set a direction. |
| `buttonHovered` | `int`<br />constant | Button face hovered (unset = derived). |
| `checkboxBox` | `int`<br />constant | The checkbox's tick box. |
| `checkboxMark` | `int`<br />constant | The checkbox's tick. |
| `frameBg` | `int`<br />constant | Input / checkbox / slider / combo background. |
| `frameBgActive` | `int`<br />constant | Frame bg active/focused (unset = derived). |
| `frameBgHovered` | `int`<br />constant | Frame bg hovered (unset = derived). |
| `header` | `int`<br />constant | Collapsing header / tree / selectable / menu item. |
| `headerActive` | `int`<br />constant | Header pressed (unset = derived). |
| `headerHovered` | `int`<br />constant | Header hovered (unset = derived). |
| `menuBar` | `int`<br />constant | The strip a UI.menuBar draws itself on. |
| `panel` | `int`<br />constant | Panel body. |
| `panelAlt` | `int`<br />constant | Alt panel / raised surface. |
| `popup` | `int`<br />constant | Popup / dropdown / menu / tooltip body. |
| `progressTrack` | `int`<br />constant | A progress bar's background. |
| `radioBox` | `int`<br />constant | The radio's circle. |
| `radioDot` | `int`<br />constant | The radio's selected dot. |
| `scrollArrowEnd` | `int`<br />constant | Down / right scroll button. |
| `scrollArrowStart` | `int`<br />constant | Up / left scroll button. |
| `scrollbar` | `int`<br />constant | Scrollbar track. |
| `scrollGrabber` | `int`<br />constant | The scroll grabber. |
| `selectArrow` | `int`<br />constant | The select's dropdown arrow. |
| `sliderArrowEnd` | `int`<br />constant | A slider's up / right end button, drawn only with UI.Cap.sliderArrows on. |
| `sliderArrowStart` | `int`<br />constant | A slider's down / left end button, drawn only with UI.Cap.sliderArrows on. |
| `sliderGrabber` | `int`<br />constant | A slider's handle. Unset, it draws as UI.Colour.sliderGrab. |
| `sliderTrack` | `int`<br />constant | A slider's groove. Unset, it draws as frameBg does. |
| `sunken` | `int`<br />constant | Sunken well (inputs, logs). |
| `tab` | `int`<br />constant | Tab in a tab bar. |
| `tabActive` | `int`<br />constant | Active tab (unset = derived). |
| `tabBar` | `int`<br />constant | The strip a tab row sits in, behind the tabs themselves. |
| `tabFirst` | `int`<br />constant | The FIRST tab in a strip (unset = tab). |
| `tabFirstActive` | `int`<br />constant | The first tab while it is the active one (unset = tabActive). |
| `tabHovered` | `int`<br />constant | Tab hovered (unset = derived). |
| `tabLast` | `int`<br />constant | The LAST tab in a strip (unset = tab). A one-tab strip is the first, not the last. |
| `tabLastActive` | `int`<br />constant | The last tab while it is the active one (unset = tabActive). |
| `tableHeader` | `int`<br />constant | Table header row. |
| `tableRowBg` | `int`<br />constant | Table row (even). |
| `tableRowBgAlt` | `int`<br />constant | Table row (odd / zebra). |
| `titleBar` | `int`<br />constant | Window title bar. |
| `titleBarActive` | `int`<br />constant | Title bar while hovered (unset = derived). |
| `titleBarCollapsed` | `int`<br />constant | Title bar when collapsed (unset = same as titleBar). |
| `tooltip` | `int`<br />constant | The box behind a tooltip, text and beginTooltip body alike. |
| `treeArrowClosed` | `int`<br />constant | The tree / collapse arrow when the node is CLOSED. |
| `treeArrowOpen` | `int`<br />constant | The same, for an OPEN node - the built-in "-". |
| `window` | `int`<br />constant | Window body. |
