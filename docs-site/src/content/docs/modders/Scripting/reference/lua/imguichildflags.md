---
title: "ImGuiChildFlags"
description: "Flags for BeginChild(): borders, auto-resize, frame styling."
slug: modders/scripting/reference/lua/imguichildflags
titleCaseHeadings: false
---

Flags for BeginChild(): borders, auto-resize, frame styling.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AlwaysAutoResize` | `int`<br />constant | Combined with AutoResizeX/AutoResizeY. Always measure size even when child is hidden, always return true, always disable clipping optimization! NOT RECOMMENDED. |
| `AlwaysUseWindowPadding` | `int`<br />constant | Pad with style.WindowPadding even if no border are drawn (no padding by default for non-bordered child windows because it makes more sense) |
| `AutoResizeX` | `int`<br />constant | Enable auto-resizing height. |
| `AutoResizeY` | `int`<br />constant | Enable auto-resizing height. |
| `Border` | `int`<br />constant | Show an outer border and enable WindowPadding. (Important: this is always == 1 == true for legacy reason) |
| `FrameStyle` | `int`<br />constant | Style the child window like a framed item: use FrameBg, FrameRounding, FrameBorderSize, FramePadding instead of ChildBg, ChildRounding, ChildBorderSize, WindowPadding. |
| `None` | `int`<br />constant | ImGuiChildFlags.None. |
| `ResizeX` | `int`<br />constant | Allow resize from right border (layout direction). Enable .ini saving (unless ImGuiWindowFlags_NoSavedSettings passed to window flags) |
| `ResizeY` | `int`<br />constant | Allow resize from bottom border (layout direction). " |
