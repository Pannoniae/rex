---
title: "ImGuiWindowFlags"
description: "Flags for Begin() and the child/popup calls built on it."
slug: modders/scripting/reference/lua/imguiwindowflags
titleCaseHeadings: false
---

Flags for Begin() and the child/popup calls built on it.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AlwaysAutoResize` | `int`<br />constant | Resize every window to its content every frame |
| `AlwaysHorizontalScrollbar` | `int`<br />constant | Always show horizontal scrollbar (even if ContentSize.x < Size.x) |
| `AlwaysVerticalScrollbar` | `int`<br />constant | Always show vertical scrollbar (even if ContentSize.y < Size.y) |
| `HorizontalScrollbar` | `int`<br />constant | Allow horizontal scrollbar to appear (off by default). You may use SetNextWindowContentSize(ImVec2(width,0.0f)); prior to calling Begin() to specify width. Read code in imgui_demo in the "Horizontal Scrolling" section. |
| `MenuBar` | `int`<br />constant | Has a menu-bar |
| `NoBackground` | `int`<br />constant | Disable drawing background color (WindowBg, etc.) and outside border. Similar as using SetNextWindowBgAlpha(0.0f). |
| `NoBringToFrontOnFocus` | `int`<br />constant | Disable bringing window to front when taking focus (e.g. clicking on it or programmatically giving it focus) |
| `NoCollapse` | `int`<br />constant | Disable user collapsing window by double-clicking on it. Also referred to as Window Menu Button (e.g. within a docking node). |
| `NoDecoration` | `int`<br />constant | ImGuiWindowFlags.NoDecoration. |
| `NoFocusOnAppearing` | `int`<br />constant | Disable taking focus when transitioning from hidden to visible state |
| `NoInputs` | `int`<br />constant | ImGuiWindowFlags.NoInputs. |
| `NoMouseInputs` | `int`<br />constant | Disable catching mouse, hovering test with pass through. |
| `NoMove` | `int`<br />constant | Disable user moving the window |
| `NoNav` | `int`<br />constant | ImGuiWindowFlags.NoNav. |
| `NoNavFocus` | `int`<br />constant | No focusing toward this window with gamepad/keyboard navigation (e.g. skipped by CTRL+TAB) |
| `NoNavInputs` | `int`<br />constant | No gamepad/keyboard navigation within the window |
| `None` | `int`<br />constant | ImGuiWindowFlags.None. |
| `NoResize` | `int`<br />constant | Disable user resizing with the lower-right grip |
| `NoSavedSettings` | `int`<br />constant | Never load/save settings in .ini file |
| `NoScrollbar` | `int`<br />constant | Disable scrollbars (window can still scroll with mouse or programmatically) |
| `NoScrollWithMouse` | `int`<br />constant | Disable user vertically scrolling with mouse wheel. On child window, mouse wheel will be forwarded to the parent unless NoScrollbar is also set. |
| `NoTitleBar` | `int`<br />constant | Disable title-bar |
| `UnsavedDocument` | `int`<br />constant | Display a dot next to the title. When used in a tab/docking context, tab is selected when clicking the X + closure is not assumed (will wait for user to stop submitting the tab). Otherwise closure is assumed when pressing the X, so if you keep submitting the tab may reappear at end of tab bar. |
