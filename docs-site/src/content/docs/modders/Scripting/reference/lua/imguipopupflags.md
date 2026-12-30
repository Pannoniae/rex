---
title: "ImGuiPopupFlags"
description: "Flags for OpenPopup and the BeginPopupContext calls: which mouse button, and how an already-open popup is treated."
slug: modders/scripting/reference/lua/imguipopupflags
titleCaseHeadings: false
---

Flags for OpenPopup and the BeginPopupContext calls: which mouse button, and how an already-open popup is treated.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AnyPopup` | `int`<br />constant | ImGuiPopupFlags.AnyPopup. |
| `AnyPopupId` | `int`<br />constant | For IsPopupOpen(): ignore the ImGuiID parameter and test for any popup. |
| `AnyPopupLevel` | `int`<br />constant | For IsPopupOpen(): search/test at any level of the popup stack (default test in the current level) |
| `MouseButtonDefault_` | `int`<br />constant | ImGuiPopupFlags.MouseButtonDefault_. |
| `MouseButtonLeft` | `int`<br />constant | For BeginPopupContext*(): open on Left Mouse release. Guaranteed to always be == 0 (same as ImGuiMouseButton_Left) |
| `MouseButtonMask_` | `int`<br />constant | ImGuiPopupFlags.MouseButtonMask_. |
| `MouseButtonMiddle` | `int`<br />constant | For BeginPopupContext*(): open on Middle Mouse release. Guaranteed to always be == 2 (same as ImGuiMouseButton_Middle) |
| `MouseButtonRight` | `int`<br />constant | For BeginPopupContext*(): open on Right Mouse release. Guaranteed to always be == 1 (same as ImGuiMouseButton_Right) |
| `None` | `int`<br />constant | ImGuiPopupFlags.None. |
| `NoOpenOverExistingPopup` | `int`<br />constant | For OpenPopup*(), BeginPopupContext*(): don't open if there's already a popup at the same level of the popup stack |
| `NoOpenOverItems` | `int`<br />constant | For BeginPopupContextWindow(): don't return true when hovering items, only when hovering empty space |
