---
title: "ImGuiHoveredFlags"
description: "Flags for IsWindowHovered() and IsItemHovered(): what blocks a hover and how long the mouse has to sit still."
slug: modders/scripting/reference/lua/imguihoveredflags
titleCaseHeadings: false
---

Flags for IsWindowHovered() and IsItemHovered(): what blocks a hover and how long the mouse has to sit still.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AllowWhenBlockedByActiveItem` | `int`<br />constant | Return true even if an active item is blocking access to this item/window. Useful for Drag and Drop patterns. |
| `AllowWhenBlockedByPopup` | `int`<br />constant | Return true even if a popup window is normally blocking access to this item/window |
| `AllowWhenDisabled` | `int`<br />constant | IsItemHovered() only: Return true even if the item is disabled |
| `AllowWhenOverlapped` | `int`<br />constant | ImGuiHoveredFlags.AllowWhenOverlapped. |
| `AllowWhenOverlappedByItem` | `int`<br />constant | IsItemHovered() only: Return true even if the item uses AllowOverlap mode and is overlapped by another hoverable item. |
| `AllowWhenOverlappedByWindow` | `int`<br />constant | IsItemHovered() only: Return true even if the position is obstructed or overlapped by another window. |
| `AnyWindow` | `int`<br />constant | IsWindowHovered() only: Return true if any window is hovered |
| `ChildWindows` | `int`<br />constant | IsWindowHovered() only: Return true if any children of the window is hovered |
| `DelayNone` | `int`<br />constant | IsItemHovered() only: Return true immediately (default). As this is the default you generally ignore this. |
| `DelayNormal` | `int`<br />constant | IsItemHovered() only: Return true after style.HoverDelayNormal elapsed (~0.40 sec) (shared between items) + requires mouse to be stationary for style.HoverStationaryDelay (once per item). |
| `DelayShort` | `int`<br />constant | IsItemHovered() only: Return true after style.HoverDelayShort elapsed (~0.15 sec) (shared between items) + requires mouse to be stationary for style.HoverStationaryDelay (once per item). |
| `ForTooltip` | `int`<br />constant | Shortcut for standard flags when using IsItemHovered() + SetTooltip() sequence. |
| `NoNavOverride` | `int`<br />constant | IsItemHovered() only: Disable using gamepad/keyboard navigation state when active, always query mouse |
| `None` | `int`<br />constant | ImGuiHoveredFlags.None. |
| `NoPopupHierarchy` | `int`<br />constant | IsWindowHovered() only: Do not consider popup hierarchy (do not treat popup emitter as parent of popup) (when used with _ChildWindows or _RootWindow) |
| `NoSharedDelay` | `int`<br />constant | IsItemHovered() only: Disable shared delay system where moving from one item to the next keeps the previous timer for a short time (standard for tooltips with long delays) |
| `RectOnly` | `int`<br />constant | ImGuiHoveredFlags.RectOnly. |
| `RootAndChildWindows` | `int`<br />constant | ImGuiHoveredFlags.RootAndChildWindows. |
| `RootWindow` | `int`<br />constant | IsWindowHovered() only: Test from root window (top most parent of the current hierarchy) |
| `Stationary` | `int`<br />constant | Require mouse to be stationary for style.HoverStationaryDelay (~0.15 sec) _at least one time_. After this, can move on same item/window. Using the stationary test tends to reduces the need for a long delay. |
