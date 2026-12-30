---
title: "ImGuiStyle"
description: "The live style block."
slug: modders/scripting/reference/lua/imguistyle
titleCaseHeadings: false
---

The live style block. Writes take effect immediately and are NOT scoped - use PushStyleVar / PushStyleColor for a change that should end with the window.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `Alpha` | `number`<br />read/write | Global alpha applied to everything. |
| `AntiAliasedFill` | `bool`<br />read/write | Anti-alias filled shapes. |
| `AntiAliasedLines` | `bool`<br />read/write | Anti-alias lines. |
| `AntiAliasedLinesUseTex` | `bool`<br />read/write | Anti-alias lines with the atlas texture instead of geometry. Faster. |
| `ButtonTextAlign` | `ImVec2`<br />read/write | Label alignment inside a button. |
| `CellPadding` | `ImVec2`<br />read/write | Padding inside a table cell. |
| `ChildBorderSize` | `number`<br />read/write | Thickness of the child-window border. |
| `ChildRounding` | `number`<br />read/write | Corner radius of child windows. |
| `CircleTessellationMaxError` | `number`<br />read/write | Maximum error, in pixels, when auto-choosing a circle's segment count. |
| `ColorButtonPosition` | `int`<br />read/write | Side of a ColorEdit the preview square sits on. An ImGuiDir value. |
| `Colors` | `table`<br />read-only | A snapshot of the style colour table, indexed by ImGuiCol value (0-based, like the enum). The entries are ImVec4 copies: changing one changes nothing. To change a colour, push it. |
| `ColumnsMinSpacing` | `number`<br />read/write | Minimum column width. |
| `CurveTessellationTol` | `number`<br />read/write | Bezier tessellation tolerance. Lower is smoother and slower. |
| `DisabledAlpha` | `number`<br />read/write | Additional alpha multiplier for disabled items. |
| `DisplaySafeAreaPadding` | `ImVec2`<br />read/write | Extra safe-area padding, for a TV with overscan. |
| `DisplayWindowPadding` | `ImVec2`<br />read/write | How far a window is kept from the edge of the display. |
| `FrameBorderSize` | `number`<br />read/write | Thickness of the widget frame border. |
| `FramePadding` | `ImVec2`<br />read/write | Padding inside framed widgets. |
| `FrameRounding` | `number`<br />read/write | Corner radius of framed widgets. |
| `GrabMinSize` | `number`<br />read/write | Minimum length of a slider grab. |
| `GrabRounding` | `number`<br />read/write | Corner radius of a slider grab. |
| `HoverDelayNormal` | `number`<br />read/write | Delay for ImGuiHoveredFlags.DelayNormal, in seconds. |
| `HoverDelayShort` | `number`<br />read/write | Delay for ImGuiHoveredFlags.DelayShort, in seconds. |
| `HoverFlagsForTooltipMouse` | `int`<br />read/write | Default hovered flags BeginItemTooltip and SetItemTooltip use with a mouse. |
| `HoverFlagsForTooltipNav` | `int`<br />read/write | Default hovered flags BeginItemTooltip and SetItemTooltip use with a gamepad or keyboard. |
| `HoverStationaryDelay` | `number`<br />read/write | How long the mouse must sit still to count as stationary, in seconds. |
| `IndentSpacing` | `number`<br />read/write | Indent width for a tree node or Indent(). |
| `ItemInnerSpacing` | `ImVec2`<br />read/write | Spacing between the parts of one composite widget, and to its label. |
| `ItemSpacing` | `ImVec2`<br />read/write | Spacing between widgets and lines. |
| `LogSliderDeadzone` | `number`<br />read/write | Width of the zero deadzone on a logarithmic slider. |
| `MouseCursorScale` | `number`<br />read/write | Scale of the software mouse cursor. |
| `PopupBorderSize` | `number`<br />read/write | Thickness of the popup border. |
| `PopupRounding` | `number`<br />read/write | Corner radius of popups and tooltips. |
| `ScrollbarRounding` | `number`<br />read/write | Corner radius of the scrollbar grab. |
| `ScrollbarSize` | `number`<br />read/write | Width of a vertical scrollbar. |
| `SelectableTextAlign` | `ImVec2`<br />read/write | Label alignment inside a Selectable. |
| `SeparatorTextAlign` | `ImVec2`<br />read/write | Label alignment inside a SeparatorText. |
| `SeparatorTextBorderSize` | `number`<br />read/write | Thickness of the rule either side of a SeparatorText. |
| `SeparatorTextPadding` | `ImVec2`<br />read/write | Padding around a SeparatorText label. |
| `TabBarBorderSize` | `number`<br />read/write | Thickness of the line under a tab bar. |
| `TabBorderSize` | `number`<br />read/write | Thickness of the tab border. |
| `TableAngledHeadersAngle` | `number`<br />read/write | Tilt of an angled table header, in radians. |
| `TabMinWidthForCloseButton` | `number`<br />read/write | Minimum tab width for the close button to appear. 1.92 split this into a selected and an unselected half; this is the selected one, which is what the single value used to mean. |
| `TabRounding` | `number`<br />read/write | Corner radius of a tab. |
| `TouchExtraPadding` | `ImVec2`<br />read/write | Invisible hit-test padding around widgets. Leave at 0. |
| `WindowBorderSize` | `number`<br />read/write | Thickness of the window border. 0 or 1. |
| `WindowMenuButtonPosition` | `int`<br />read/write | Side of the title bar the collapse button sits on. An ImGuiDir value; ImGuiDir.None hides it. |
| `WindowMinSize` | `ImVec2`<br />read/write | Minimum window size. |
| `WindowPadding` | `ImVec2`<br />read/write | Padding within a window. |
| `WindowRounding` | `number`<br />read/write | Corner radius of window backgrounds. |
| `WindowTitleAlign` | `ImVec2`<br />read/write | Title text alignment; 0.5, 0.5 centres it. |
