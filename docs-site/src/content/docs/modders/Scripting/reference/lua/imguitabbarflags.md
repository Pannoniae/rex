---
title: "ImGuiTabBarFlags"
description: "Flags for BeginTabBar()."
slug: modders/scripting/reference/lua/imguitabbarflags
titleCaseHeadings: false
---

Flags for BeginTabBar().

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AutoSelectNewTabs` | `int`<br />constant | Automatically select new tabs when they appear |
| `FittingPolicyDefault_` | `int`<br />constant | ImGuiTabBarFlags.FittingPolicyDefault_. |
| `FittingPolicyMask_` | `int`<br />constant | ImGuiTabBarFlags.FittingPolicyMask_. |
| `FittingPolicyResizeDown` | `int`<br />constant | Resize tabs when they don't fit |
| `FittingPolicyScroll` | `int`<br />constant | Add scroll buttons when tabs don't fit |
| `NoCloseWithMiddleMouseButton` | `int`<br />constant | Disable behavior of closing tabs (that are submitted with p_open != NULL) with middle mouse button. You may handle this behavior manually on user's side with if (IsItemHovered() && IsMouseClicked(2)) *p_open = false. |
| `None` | `int`<br />constant | ImGuiTabBarFlags.None. |
| `NoTabListScrollingButtons` | `int`<br />constant | Disable scrolling buttons (apply when fitting policy is |
| `NoTooltip` | `int`<br />constant | Disable tooltips when hovering a tab |
| `Reorderable` | `int`<br />constant | Allow manually dragging tabs to re-order them + New tabs are appended at the end of list |
| `TabListPopupButton` | `int`<br />constant | Disable buttons to open the tab list popup |
