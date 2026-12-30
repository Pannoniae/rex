---
title: "ImGuiTabItemFlags"
description: "Flags for BeginTabItem() and SetTabItemClosed()."
slug: modders/scripting/reference/lua/imguitabitemflags
titleCaseHeadings: false
---

Flags for BeginTabItem() and SetTabItemClosed().

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `Leading` | `int`<br />constant | Enforce the tab position to the left of the tab bar (after the tab list popup button) |
| `NoAssumedClosure` | `int`<br />constant | Tab is selected when trying to close + closure is not immediately assumed (will wait for user to stop submitting the tab). Otherwise closure is assumed when pressing the X, so if you keep submitting the tab may reappear at end of tab bar. |
| `NoCloseWithMiddleMouseButton` | `int`<br />constant | Disable behavior of closing tabs (that are submitted with p_open != NULL) with middle mouse button. You may handle this behavior manually on user's side with if (IsItemHovered() && IsMouseClicked(2)) *p_open = false. |
| `None` | `int`<br />constant | ImGuiTabItemFlags.None. |
| `NoPushId` | `int`<br />constant | Don't call PushID()/PopID() on BeginTabItem()/EndTabItem() |
| `NoReorder` | `int`<br />constant | Disable reordering this tab or having another tab cross over this tab |
| `NoTooltip` | `int`<br />constant | Disable tooltip for the given tab |
| `SetSelected` | `int`<br />constant | Trigger flag to programmatically make the tab selected when calling BeginTabItem() |
| `Trailing` | `int`<br />constant | Enforce the tab position to the right of the tab bar (before the scrolling buttons) |
| `UnsavedDocument` | `int`<br />constant | Display a dot next to the title + set ImGuiTabItemFlags_NoAssumedClosure. |
