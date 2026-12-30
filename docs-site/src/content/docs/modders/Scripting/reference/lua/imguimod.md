---
title: "ImGuiMod"
description: "Keyboard modifier bits, OR-ed into an ImGuiKey for a chord."
slug: modders/scripting/reference/lua/imguimod
titleCaseHeadings: false
---

Keyboard modifier bits, OR-ed into an ImGuiKey for a chord.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `Alt` | `int`<br />constant | Option/Menu |
| `Ctrl` | `int`<br />constant | Ctrl |
| `Mask` | `int`<br />constant | 5-bits |
| `None` | `int`<br />constant | ImGuiMod.None. |
| `Shift` | `int`<br />constant | Shift |
| `Shortcut` | `int`<br />constant | Alias for Ctrl (non-macOS) _or_ Super (macOS). |
| `Super` | `int`<br />constant | Cmd/Super/Windows |
