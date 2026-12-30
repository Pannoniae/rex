---
title: "ImGuiIO"
description: "Dear ImGui's input and configuration block."
slug: modders/scripting/reference/lua/imguiio
titleCaseHeadings: false
---

Dear ImGui's input and configuration block. The engine owns the input half - it feeds imgui from the game's one window proc - so writing MousePos or KeyCtrl is overwritten on the next frame.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `DeltaTime` | `number`<br />read/write | Seconds since the previous frame. |
| `DisplayFramebufferScale` | `ImVec2`<br />read/write | Framebuffer pixels per display point. Always 1, 1 here. |
| `DisplaySize` | `ImVec2`<br />read/write | Size of the render surface, in pixels. Written by the engine every frame. |
| `FontAllowUserScaling` | `bool`<br />read/write | Allow CTRL+wheel to zoom the font. |
| `FontDefault` | `ImFont`<br />read/write | Font used when nothing is pushed. Nil means the atlas's first font. |
| `FontGlobalScale` | `number`<br />read/write | Global font scale. 1.92 moved the real field to ImGuiStyle.FontScaleMain and left io.FontGlobalScale behind as dead storage nothing reads, so this row redirects to the live one - scaling the whole UI from here still works. |
| `Fonts` | `ImFontAtlas`<br />read-only | The font atlas. Read-only: the atlas belongs to the engine's ImGui context and swapping it from a script would take the backend's texture with it. |
| `Framerate` | `number`<br />read-only | Rolling average frames per second over the last 120 frames. |
| `IniFilename` | `string`<br />read/write | Path imgui saves window layout to. Nil by default and by policy - the engine does not want a stray imgui.ini next to the exe. Setting it turns saving on. Only the most recently set path is held, across all scripts. |
| `IniSavingRate` | `number`<br />read/write | Minimum seconds between .ini writes. Moot - the engine runs with no .ini. |
| `KeyAlt` | `bool`<br />read/write | Is either Alt held? |
| `KeyCtrl` | `bool`<br />read/write | Is either Ctrl held? |
| `KeyRepeatDelay` | `number`<br />read/write | Seconds a key must be held before it starts repeating. |
| `KeyRepeatRate` | `number`<br />read/write | Seconds between repeats once repeating. |
| `KeyShift` | `bool`<br />read/write | Is either Shift held? |
| `KeySuper` | `bool`<br />read/write | Is either Windows key held? |
| `LogFilename` | `string`<br />read/write | Default path for ImGui.LogToFile(). Same storage caveat as IniFilename. |
| `MouseDoubleClickMaxDist` | `number`<br />read/write | Maximum pixels between the two clicks of a double-click. |
| `MouseDoubleClickTime` | `number`<br />read/write | Maximum seconds between the two clicks of a double-click. |
| `MouseDragThreshold` | `number`<br />read/write | Pixels the mouse must move before it counts as a drag. |
| `MouseDrawCursor` | `bool`<br />read/write | Let imgui draw the cursor. Off: the game draws its own, and two cursors is worse than one. |
| `MousePos` | `ImVec2`<br />read/write | Mouse position in screen pixels. -FLT_MAX when the window has no mouse. |
| `MouseWheel` | `number`<br />read/write | Vertical wheel movement this frame, in notches. |
| `MouseWheelH` | `number`<br />read/write | Horizontal wheel movement this frame. |
| `WantCaptureKeyboard` | `bool`<br />read-only | True when imgui wants the keyboard and the game should ignore it. |
| `WantCaptureMouse` | `bool`<br />read-only | True when imgui wants the mouse and the game should ignore it. |
| `WantCaptureMouseUnlessPopupClose` | `bool`<br />read/write | Like WantCaptureMouse, but false on the click that dismisses a popup - so the game still sees that click. |
| `WantTextInput` | `bool`<br />read-only | True when a text field has focus, so an on-screen keyboard would be wanted. |
