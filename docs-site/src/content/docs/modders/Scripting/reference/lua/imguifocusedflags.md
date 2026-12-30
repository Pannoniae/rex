---
title: "ImGuiFocusedFlags"
description: "Flags for IsWindowFocused(): which windows count as focused."
slug: modders/scripting/reference/lua/imguifocusedflags
titleCaseHeadings: false
---

Flags for IsWindowFocused(): which windows count as focused.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AnyWindow` | `int`<br />constant | Return true if any window is focused. Important: If you are trying to tell how to dispatch your low-level inputs, do NOT use this. Use 'io.WantCaptureMouse' instead! Please read the FAQ! |
| `ChildWindows` | `int`<br />constant | Return true if any children of the window is focused |
| `None` | `int`<br />constant | ImGuiFocusedFlags.None. |
| `NoPopupHierarchy` | `int`<br />constant | Do not consider popup hierarchy (do not treat popup emitter as parent of popup) (when used with _ChildWindows or _RootWindow) |
| `RootAndChildWindows` | `int`<br />constant | ImGuiFocusedFlags.RootAndChildWindows. |
| `RootWindow` | `int`<br />constant | Test from root window (top most parent of the current hierarchy) |
