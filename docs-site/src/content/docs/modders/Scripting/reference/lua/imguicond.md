---
title: "ImGuiCond"
description: "When a Set() call is allowed to take effect: always, once, on first use, or only when the window has no saved state."
slug: modders/scripting/reference/lua/imguicond
titleCaseHeadings: false
---

When a Set*() call is allowed to take effect: always, once, on first use, or only when the window has no saved state.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `Always` | `int`<br />constant | No condition (always set the variable), same as _None |
| `Appearing` | `int`<br />constant | Set the variable if the object/window is appearing after being hidden/inactive (or the first time) |
| `FirstUseEver` | `int`<br />constant | Set the variable if the object/window has no persistently saved data (no entry in .ini file) |
| `None` | `int`<br />constant | No condition (always set the variable), same as _Always |
| `Once` | `int`<br />constant | Set the variable once per runtime session (only the first call will succeed) |
