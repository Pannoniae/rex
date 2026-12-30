---
title: "ImGui"
description: "Dear ImGui, the immediate-mode UI that scripts build their in-game panels on."
slug: modders/scripting/reference/lua/imgui
titleCaseHeadings: false
---

Dear ImGui, the immediate-mode UI that scripts build their in-game panels on. Every call here is only legal inside a draw() handler: the widgets are re-submitted from scratch every frame and there is no retained tree to hold on to. A call made outside the frame - from an event handler, say - logs once naming the line it came from, and does nothing.

## Functions

### AlignTextToFramePadding

```
ImGui.AlignTextToFramePadding()
```

Vertically align upcoming text baseline to FramePadding.y so that it will align properly to regularly framed items (call if you have text on a line before a framed item).

### ArrowButton

```
ImGui.ArrowButton(label: string, direction: int)
```

Square button with an arrow shape.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `direction` | `int` | use ImGuiDir enum |

### Begin

```
ImGui.Begin(name: string, open: bool, flags: int) -> bool, bool
```

Push a window onto the stack and start appending to it.

⚠ Returns `open, shouldDraw` - the OPEN flag FIRST, matching M2TWEOP. Pass the first value straight back in as `open` next frame; that is how a window remembers it was closed. `shouldDraw` is false while the window is collapsed or clipped.

⚠ With `open` false NO window is pushed, so the matching End() has nothing to pop - which is allowed here, again matching M2TWEOP. Called with a name alone there is no open flag and both return values are Dear ImGui's own bool.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | window name |
| `open` | `bool` | Optional. |
| `flags` | `int` | Optional. |

**Returns** `bool`

**Returns** `bool`

### BeginChild

```
ImGui.BeginChild(name: string, sizeX: number, sizeY: number, border: bool, windowFlags: int) -> bool
```

Begin child. Use child windows to begin into a self-contained independent scrolling/clipping regions within a host window. Child windows can embed their own child. Always call a matching EndChild() for each BeginChild() call, regardless of its return value.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | window name |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |
| `border` | `bool` | Optional. Draw a frame around the child. |
| `windowFlags` | `int` | Optional. |

**Returns** `bool`

### BeginCombo

```
ImGui.BeginCombo(label: string, previewValue: string, comboFlags: int) -> bool
```

The BeginCombo()/EndCombo() api allows you to manage your contents and selection state however you want it, by creating e.g. Selectable() items.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `previewValue` | `string` |  |
| `comboFlags` | `int` | Optional. |

**Returns** `bool`

### BeginGroup

```
ImGui.BeginGroup()
```

Lock horizontal starting position

### BeginItemTooltip

```
ImGui.BeginItemTooltip() -> bool
```

Begin/append a tooltip window if preceding item was hovered. BeginItemTooltip() is a shortcut for the 'if (IsItemHovered(ImGuiHoveredFlags_ForTooltip) && BeginTooltip())' idiom. Where 'ImGuiHoveredFlags_ForTooltip' itself is a shortcut to use 'style.HoverFlagsForTooltipMouse' or 'style.HoverFlagsForTooltipNav' depending on active input type. For mouse it defaults to 'ImGuiHoveredFlags_Stationary | ImGuiHoveredFlags_DelayShort'.

**Returns** `bool`

### BeginListBox

```
ImGui.BeginListBox(label: string, sizeX: number, sizeY: number) -> bool
```

Open a framed scrolling region. This is essentially a thin wrapper to using BeginChild/EndChild with the ImGuiChildFlags_FrameStyle flag for stylistic changes + displaying a label. You can submit contents and manage your selection state however you want it, by creating e.g. Selectable() or any other items.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |

**Returns** `bool`

### BeginMainMenuBar

```
ImGui.BeginMainMenuBar() -> bool
```

Create and append to a full screen menu-bar. Use BeginMainMenuBar() to create a menu bar at the top of the screen and append to it.

**Returns** `bool`

### BeginMenu

```
ImGui.BeginMenu(id: string, enabled: bool) -> bool
```

Create a sub-menu entry. only call EndMenu() if this returns true! Use BeginMenu() to create a menu. You can call BeginMenu() multiple time with the same identifier to append more items to it.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `enabled` | `bool` | Optional. |

**Returns** `bool`

### BeginMenuBar

```
ImGui.BeginMenuBar() -> bool
```

Append to menu-bar of current window (requires ImGuiWindowFlags.MenuBar flag set on parent window). Use BeginMenuBar() on a window ImGuiWindowFlags.MenuBar to append to its menu bar.

**Returns** `bool`

### BeginPopup

```
ImGui.BeginPopup(label: string, windowFlags: int) -> bool
```

They block normal mouse hovering detection (and therefore most mouse interactions) behind them. They can be closed by clicking anywhere outside them, or by pressing ESCAPE. Their visibility state (~bool) is held internally instead of being held by the programmer as we are used to with regular Begin*() calls. The 3 properties above are related: we need to retain popup visibility state in the library because popups may be closed as any time. Popup identifiers are relative to the current ID stack, so OpenPopup and BeginPopup generally needs to be at the same level of the stack. BeginPopup(): query popup state, if open start appending into the window. Call EndPopup() afterwards. ImGuiWindowFlags are forwarded to the window.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `windowFlags` | `int` | Optional. |

**Returns** `bool` — Return true if the popup is open, and you can start outputting to it.

### BeginPopupContextItem

```
ImGui.BeginPopupContextItem(label: string, popupFlags: int) -> bool
```

Open+begin popup when clicked on last item. Use label nil to associate the popup to previous item. If you want to use that on a non-interactive item such as Text() you need to pass in an explicit ID here. OpenPopup+BeginPopup where the Open action is triggered by e.g. hovering an item and right-clicking. They are convenient to easily create context menus, hence the name. Notice that BeginPopupContextXXX takes ImGuiPopupFlags just like OpenPopup() and unlike BeginPopup(). We exceptionally default their flags to 1 (== ImGuiPopupFlags_MouseButtonRight) for backward compatibility with older API taking 'int mouse_button = 1' parameter, so if you add other flags remember to re-add the ImGuiPopupFlags_MouseButtonRight.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Optional. |
| `popupFlags` | `int` | Optional. |

**Returns** `bool`

### BeginPopupContextVoid

```
ImGui.BeginPopupContextVoid(label: string, popupFlags: int) -> bool
```

Open+begin popup when clicked in void (where there are no windows). Open+begin popup when clicked on current window. OpenPopup+BeginPopup where the Open action is triggered by e.g. hovering an item and right-clicking. They are convenient to easily create context menus, hence the name. Notice that BeginPopupContextXXX takes ImGuiPopupFlags just like OpenPopup() and unlike BeginPopup(). We exceptionally default their flags to 1 (== ImGuiPopupFlags_MouseButtonRight) for backward compatibility with older API taking 'int mouse_button = 1' parameter, so if you add other flags remember to re-add the ImGuiPopupFlags_MouseButtonRight.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Optional. |
| `popupFlags` | `int` | Optional. |

**Returns** `bool`

### BeginPopupContextWindow

```
ImGui.BeginPopupContextWindow(label: string, popupFlags: int) -> bool
```

Open+begin popup when clicked on current window. OpenPopup+BeginPopup where the Open action is triggered by e.g. hovering an item and right-clicking. They are convenient to easily create context menus, hence the name. Notice that BeginPopupContextXXX takes ImGuiPopupFlags just like OpenPopup() and unlike BeginPopup(). We exceptionally default their flags to 1 (== ImGuiPopupFlags_MouseButtonRight) for backward compatibility with older API taking 'int mouse_button = 1' parameter, so if you add other flags remember to re-add the ImGuiPopupFlags_MouseButtonRight.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Optional. |
| `popupFlags` | `int` | Optional. |

**Returns** `bool`

### BeginPopupModal

```
ImGui.BeginPopupModal(label: string, open: bool, windowFlags: int) -> bool
```

They block normal mouse hovering detection (and therefore most mouse interactions) behind them. Their visibility state (~bool) is held internally instead of being held by the programmer as we are used to with regular Begin*() calls. The 3 properties above are related: we need to retain popup visibility state in the library because popups may be closed as any time. Popup identifiers are relative to the current ID stack, so OpenPopup and BeginPopup generally needs to be at the same level of the stack. BeginPopupModal(): block every interactions behind the window, cannot be closed by user, add a dimming background, has a title bar.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `open` | `bool` | Optional. |
| `windowFlags` | `int` | Optional. |

**Returns** `bool` — Return true if the popup is open, and you can start outputting to it.

### BeginTabBar

```
ImGui.BeginTabBar(label: string, flags: int) -> bool
```

Create and append into a TabBar.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `flags` | `int` | Optional. |

**Returns** `bool`

### BeginTabItem

```
ImGui.BeginTabItem(label: string, open: bool, flags: int) -> bool, bool
```

Create a Tab. Returns true if the Tab is selected.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `open` | `bool` | Optional. |
| `flags` | `int` | Optional. |

**Returns** `bool`

**Returns** `bool`

### BeginTable

```
ImGui.BeginTable(str_id: string, column: int, flags: int, sizeX: number, sizeY: number, innerWidth: number)
```

Full-featured replacement for old Columns API. See ImGuiTableFlags_ and ImGuiTableColumnFlags_ enums for a description of available flags. In most situations you can use TableNextRow() + TableSetColumnIndex(N) to start appending into a column. If you are using tables as a sort of grid, where every column is holding the same type of contents, you may prefer using TableNextColumn() instead of TableNextRow() + TableSetColumnIndex(). TableNextColumn() will automatically wrap-around into the next row if needed. IMPORTANT: Comparatively to the old Columns() API, we need to call TableNextColumn() for the first column!

| Parameter | Type | Description |
| --- | --- | --- |
| `str_id` | `string` |  |
| `column` | `int` |  |
| `flags` | `int` | Optional. |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |
| `innerWidth` | `number` | Optional. |

### BeginTooltip

```
ImGui.BeginTooltip() -> bool
```

Tooltip are windows following the mouse. They do not take focus away. Begin/append a tooltip window. To create full-featured tooltip (with any kind of items).

**Returns** `bool`

### Bullet

```
ImGui.Bullet()
```

Draw a small circle + keep the cursor on the same line. advance cursor x position by GetTreeNodeToLabelSpacing(), same distance that TreeNode() uses.

### BulletText

```
ImGui.BulletText(text: string)
```

Shortcut for Bullet()+Text().

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### Button

```
ImGui.Button(label: string, sizeX: number, sizeY: number)
```

Button.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |

### CalcItemWidth

```
ImGui.CalcItemWidth() -> number
```

Width of item given pushed settings and current cursor position. NOT necessarily the width of last item unlike most 'Item' functions.

**Returns** `number`

### CalcTextSize

```
ImGui.CalcTextSize(text: string, textEnd: string, hideAfterDoubleHash: bool, wrapWidth: number) -> number, number
```

Calculate text size.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |
| `textEnd` | `string` | Optional. |
| `hideAfterDoubleHash` | `bool` | Optional. |
| `wrapWidth` | `number` | Optional. |

**Returns** `number`

**Returns** `number`

### Checkbox

```
ImGui.Checkbox(label: string, isChecked: bool) -> bool, bool
```

Checkbox.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `isChecked` | `bool` |  |

**Returns** `bool`

**Returns** `bool`

### CheckboxFlags

```
ImGui.CheckboxFlags(label: string, flags: int, flagsValue: int) -> bool, int
```

Checkbox over a bit field: ticked when every bit of flagsValue is set in flags, and toggles exactly those bits. The updated bit field comes back as the second return - the value passed in is not modified in place.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `flags` | `int` | The bit field to test and toggle. |
| `flagsValue` | `int` | The bits this checkbox owns. |

**Returns** `bool` — True on the frame the box was clicked.

**Returns** `int` — The bit field after the toggle.

### CloseCurrentPopup

```
ImGui.CloseCurrentPopup()
```

Manually close the popup we have begin-ed into. Use inside the BeginPopup()/EndPopup() scope to close manually. CloseCurrentPopup() is called by default by Selectable()/MenuItem() when activated.

### CollapsingHeader

```
ImGui.CollapsingHeader(label: string, openOrFlags: int, flags: int) -> bool, bool
```

If returning 'true' the header is open. doesn't indent nor push on ID stack. user doesn't have to call TreePop(). If second argument bool then display an additional small close button on upper right of the header which will set the bool to false when clicked.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `openOrFlags` | `int` | Optional. |
| `flags` | `int` | Optional. |

**Returns** `bool`

**Returns** `bool`

### ColorButton

```
ImGui.ColorButton(label: string, input: array, colorEditFlags: int, sizeX: number, sizeY: number) -> bool
```

Display a color square/button, hover for details, return true when pressed.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 4 |
| `colorEditFlags` | `int` | Optional. |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |

**Returns** `bool`

### ColorConvertFloat4ToU32

```
ImGui.ColorConvertFloat4ToU32(rgba: table) -> int
```

Pack a table of four 0..1 components into the packed colour the ImDrawList calls take.

| Parameter | Type | Description |
| --- | --- | --- |
| `rgba` | `table` | Array of four numbers: r, g, b, a. Missing entries read 0, alpha 1. |

**Returns** `int`

### ColorConvertHSVtoRGB

```
ImGui.ColorConvertHSVtoRGB(H: number, S: number, V: number) -> number, number, number
```

Convert Color.

| Parameter | Type | Description |
| --- | --- | --- |
| `H` | `number` |  |
| `S` | `number` |  |
| `V` | `number` |  |

**Returns** `number`

**Returns** `number`

**Returns** `number`

### ColorConvertRGBtoHSV

```
ImGui.ColorConvertRGBtoHSV(R: number, G: number, B: number) -> number, number, number
```

Convert Color.

| Parameter | Type | Description |
| --- | --- | --- |
| `R` | `number` |  |
| `G` | `number` |  |
| `B` | `number` |  |

**Returns** `number`

**Returns** `number`

**Returns** `number`

### ColorConvertU32ToFloat4

```
ImGui.ColorConvertU32ToFloat4(packed: int) -> table
```

Unpack an ABGR-packed colour into a table of four 0..1 components.

| Parameter | Type | Description |
| --- | --- | --- |
| `packed` | `int` | A colour as GetColorU32 returns it. |

**Returns** `table` — Array of four numbers: r, g, b, a.

### ColorEdit3

```
ImGui.ColorEdit3(label: string, input: array, colorEditFlags: int) -> array, bool
```

Color Editor/Picker (tip: the ColorEdit functions have a little color square that can be left-clicked to open a picker, and right-clicked to open an option menu.).

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 3 |
| `colorEditFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### ColorEdit4

```
ImGui.ColorEdit4(label: string, input: array, colorEditFlags: int) -> array, bool
```

Color Editor/Picker (tip: the ColorEdit functions have a little color square that can be left-clicked to open a picker, and right-clicked to open an option menu.).

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 4 |
| `colorEditFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### ColorPicker3

```
ImGui.ColorPicker3(label: string, input: array, colorEditFlags: int) -> array, bool
```

Color Editor/Picker (tip: the ColorEdit functions have a little color square that can be left-clicked to open a picker, and right-clicked to open an option menu.).

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 3 |
| `colorEditFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### ColorPicker4

```
ImGui.ColorPicker4(label: string, input: array, colorEditFlags: int) -> array, bool
```

Color Editor/Picker (tip: the ColorEdit functions have a little color square that can be left-clicked to open a picker, and right-clicked to open an option menu.).

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 4 |
| `colorEditFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### Columns

```
ImGui.Columns(count: int, label: string, border: bool)
```

Columns.

| Parameter | Type | Description |
| --- | --- | --- |
| `count` | `int` |  |
| `label` | `string` | Optional. |
| `border` | `bool` | Optional. |

### Combo

```
ImGui.Combo(label: string, currentItem: int, items: table, itemCount: int, popupMaxHeightInItems: int) -> int, bool
```

The old Combo() api are helpers over BeginCombo()/EndCombo() which are kept available for convenience purpose. This is analogous to how ListBox are created.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `currentItem` | `int` |  |
| `items` | `table` |  |
| `itemCount` | `int` | Optional. |
| `popupMaxHeightInItems` | `int` | Optional. |

**Returns** `int`

**Returns** `bool`

### DockSpace

```
ImGui.DockSpace(id: int, sizeX: number, sizeY: number, flags: int) -> int
```

Docking is NOT AVAILABLE in this build - the engine links the stable Dear ImGui branch, not the docking branch, so this logs once and does nothing. Returns the id it was given.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |
| `sizeX` | `number` | Ignored. Optional. |
| `sizeY` | `number` | Ignored. Optional. |
| `flags` | `int` | Ignored. Optional. |

**Returns** `int` — The id passed in.

### DragFloat

```
ImGui.DragFloat(label: string, inputValue: number, speed: number, minValue: number, maxValue: number, format: string, power: number) -> number, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValue` | `number` |  |
| `speed` | `number` | Optional. |
| `minValue` | `number` | Optional. |
| `maxValue` | `number` | Optional. |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `number`

**Returns** `bool`

### DragFloat2

```
ImGui.DragFloat2(label: string, inputValues: array, speed: number, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 2 |
| `speed` | `number` | Optional. |
| `minValue` | `number` | Optional. |
| `maxValue` | `number` | Optional. |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### DragFloat3

```
ImGui.DragFloat3(label: string, inputValues: array, speed: number, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 3 |
| `speed` | `number` | Optional. |
| `minValue` | `number` | Optional. |
| `maxValue` | `number` | Optional. |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### DragFloat4

```
ImGui.DragFloat4(label: string, inputValues: array, speed: number, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 4 |
| `speed` | `number` | Optional. |
| `minValue` | `number` | Optional. |
| `maxValue` | `number` | Optional. |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### DragInt

```
ImGui.DragInt(label: string, inputValue: int, speed: number, minValue: int, maxValue: int, format: string) -> int, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValue` | `int` |  |
| `speed` | `number` | Optional. |
| `minValue` | `int` | Optional. |
| `maxValue` | `int` | Optional. |
| `format` | `string` | Optional. |

**Returns** `int`

**Returns** `bool`

### DragInt2

```
ImGui.DragInt2(label: string, inputValues: array, speed: number, minValue: int, maxValue: int, format: string) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 2 |
| `speed` | `number` | Optional. |
| `minValue` | `int` | Optional. |
| `maxValue` | `int` | Optional. |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### DragInt3

```
ImGui.DragInt3(label: string, inputValues: array, speed: number, minValue: int, maxValue: int, format: string) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 3 |
| `speed` | `number` | Optional. |
| `minValue` | `int` | Optional. |
| `maxValue` | `int` | Optional. |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### DragInt4

```
ImGui.DragInt4(label: string, inputValues: array, speed: number, minValue: int, maxValue: int, format: string) -> array, bool
```

CTRL+Click on any drag box to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. If minValue >= maxValue we have no bound.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 4 |
| `speed` | `number` | Optional. |
| `minValue` | `int` | Optional. |
| `maxValue` | `int` | Optional. |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### Dummy

```
ImGui.Dummy(sizeX: number, sizeY: number)
```

Add a dummy item of given size. unlike InvisibleButton(), Dummy() won't take the mouse click or be navigable into..

| Parameter | Type | Description |
| --- | --- | --- |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |

### End

```
ImGui.End()
```

Pop the window off the stack. Calling it without a matching Begin() - which is what happens when Begin() was passed `open = false` - does nothing.

### EndChild

```
ImGui.EndChild()
```

End Child.

### EndCombo

```
ImGui.EndCombo()
```

Only call EndCombo() if BeginCombo() returns true!

### EndGroup

```
ImGui.EndGroup()
```

Unlock horizontal starting position + capture the whole group bounding box into one "item" (so you can use IsItemHovered() or layout primitives such as SameLine() on whole group, etc.)

### EndListBox

```
ImGui.EndListBox()
```

Only call EndListBox() if BeginListBox() returned true!

### EndMainMenuBar

```
ImGui.EndMainMenuBar()
```

Only call EndMainMenuBar() if BeginMainMenuBar() returns true!

### EndMenu

```
ImGui.EndMenu()
```

Only call EndMenu() if BeginMenu() returns true!

### EndMenuBar

```
ImGui.EndMenuBar()
```

Only call EndMenuBar() if BeginMenuBar() returns true!

### EndPopup

```
ImGui.EndPopup()
```

Only call EndPopup() if BeginPopupXXX() returns true!

### EndTabBar

```
ImGui.EndTabBar()
```

Only call EndTabBar() if BeginTabBar() returns true!

### EndTabItem

```
ImGui.EndTabItem()
```

Only call EndTabItem() if BeginTabItem() returns true!

### EndTable

```
ImGui.EndTable()
```

End the ImGui table. Only call EndTable() if BeginTable() returns true!

### EndTooltip

```
ImGui.EndTooltip()
```

Only call EndTooltip() if BeginTooltip()/BeginItemTooltip() returns true!

### GetClipboardText

```
ImGui.GetClipboardText() -> string
```

Also see the LogToClipboard() function to capture GUI into clipboard, or easily output text data to the clipboard.

**Returns** `string`

### GetColorU32

```
ImGui.GetColorU32(R: number, G: number, B: number, A: number) -> int
```

Get Color U32.

| Parameter | Type | Description |
| --- | --- | --- |
| `R` | `number` |  |
| `G` | `number` |  |
| `B` | `number` |  |
| `A` | `number` |  |

**Returns** `int`

### GetColumnIndex

```
ImGui.GetColumnIndex() -> int
```

Get current column index.

**Returns** `int`

### GetColumnOffset

```
ImGui.GetColumnOffset(index: int, offset: number)
```

Get position of column line (in pixels, from the left side of the contents region). pass -1 to use current column, otherwise 0..GetColumnsCount() inclusive. column 0 is typically 0.0f.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `offset` | `number` |  |

### GetColumnsCount

```
ImGui.GetColumnsCount() -> int
```

Get Columns Count.

**Returns** `int`

### GetColumnWidth

```
ImGui.GetColumnWidth(index: int) -> number
```

Get column width (in pixels). Pass -1 to use current column.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Optional. |

**Returns** `number`

### GetContentRegionAvail

```
ImGui.GetContentRegionAvail() -> number, number
```

GetContentRegionMax() - GetCursorPos().

**Returns** `number`

**Returns** `number`

### GetContentRegionMax

```
ImGui.GetContentRegionMax() -> number, number
```

Current content boundaries (typically window boundaries including scrolling, or current column boundaries), in windows coordinates.

**Returns** `number`

**Returns** `number`

### GetCursorPos

```
ImGui.GetCursorPos() -> number, number
```

Cursor position in window coordinates (relative to window position)

**Returns** `number`

**Returns** `number`

### GetCursorPosX

```
ImGui.GetCursorPosX() -> number
```

Some functions are using window-relative coordinates, such as: GetCursorPos, GetCursorStartPos, GetContentRegionMax, GetWindowContentRegion* etc.

**Returns** `number`

### GetCursorPosY

```
ImGui.GetCursorPosY() -> number
```

Other functions such as GetCursorScreenPos.

**Returns** `number`

### GetCursorScreenPos

```
ImGui.GetCursorScreenPos() -> number, number
```

Cursor position in absolute coordinates. generally top-left == GetMainViewport()->Pos == (0,0) in single viewport mode, and bottom-right == GetMainViewport()->Pos+Size == io.DisplaySize in single-viewport mode..

**Returns** `number`

**Returns** `number`

### GetCursorStartPos

```
ImGui.GetCursorStartPos() -> number, number
```

Initial cursor position in window coordinates.

**Returns** `number`

**Returns** `number`

### GetFont

```
ImGui.GetFont() -> ImFont
```

Get current font.

**Returns** `ImFont`

### GetFontSize

```
ImGui.GetFontSize() -> number
```

Get current font size (= height in pixels) of current font with current scale applied

**Returns** `number`

### GetFontTexUvWhitePixel

```
ImGui.GetFontTexUvWhitePixel() -> number, number
```

Get UV coordinate for a white pixel.

**Returns** `number`

**Returns** `number`

### GetFrameCount

```
ImGui.GetFrameCount() -> int
```

Get global imgui frame count. Incremented by 1 every frame.

**Returns** `int`

### GetFrameHeight

```
ImGui.GetFrameHeight() -> number
```

FontSize + style.FramePadding.y * 2

**Returns** `number`

### GetFrameHeightWithSpacing

```
ImGui.GetFrameHeightWithSpacing() -> number
```

FontSize + style.FramePadding.y * 2 + style.ItemSpacing.y (distance in pixels between 2 consecutive lines of framed widgets)

**Returns** `number`

### GetID

```
ImGui.GetID(id: string, idEnd: string) -> int
```

Calculate unique ID (hash of whole ID stack + given parameter).

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `idEnd` | `string` | Optional. |

**Returns** `int`

### GetIO

```
ImGui.GetIO() -> ImGuiIO
```

Access the IO structure (mouse/keyboard/gamepad inputs, time, various configuration options/flags).

**Returns** `ImGuiIO`

### GetItemID

```
ImGui.GetItemID() -> int
```

Get ID of last item (~~ often same ImGui::GetID(label) beforehand)

**Returns** `int`

### GetItemRectMax

```
ImGui.GetItemRectMax() -> number, number
```

get lower-right bounding rectangle of the last item (screen space).

**Returns** `number`

**Returns** `number`

### GetItemRectMin

```
ImGui.GetItemRectMin() -> number, number
```

Get upper-left bounding rectangle of the last item (screen space).

**Returns** `number`

**Returns** `number`

### GetItemRectSize

```
ImGui.GetItemRectSize() -> number, number
```

Get size of last item.

**Returns** `number`

**Returns** `number`

### GetKeyPressedAmount

```
ImGui.GetKeyPressedAmount(key: int, repeatDelay: number, rate: number) -> int
```

Uses provided repeat rate/delay. return a count, most often 0 or 1 but might be >1 if RepeatRate is small enough that DeltaTime > RepeatRate

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` |  |
| `repeatDelay` | `number` |  |
| `rate` | `number` |  |

**Returns** `int`

### GetMouseClickedCount

```
ImGui.GetMouseClickedCount(button: int) -> int
```

Return the number of successive mouse-clicks at the time where a click happen (otherwise 0).

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |

**Returns** `int`

### GetMouseCursor

```
ImGui.GetMouseCursor() -> any
```

Get desired cursor type, reset in ImGui::NewFrame(), this is updated during the frame. valid before Render(). If you use software rendering by setting io.MouseDrawCursor ImGui will render those for you

**Returns** `any`

### GetMouseDragDelta

```
ImGui.GetMouseDragDelta(button: int, lockThreshold: number) -> number, number
```

Return the delta from the initial clicking position while the mouse button is pressed or was just released. This is locked and return 0.0f until the mouse moves past a distance threshold at least once (if lock_threshold < -1.0f, uses io.MouseDraggingThreshold)

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum. Optional. |
| `lockThreshold` | `number` | Optional. |

**Returns** `number`

**Returns** `number`

### GetMousePos

```
ImGui.GetMousePos() -> number, number
```

Get mouse pos.

**Returns** `number`

**Returns** `number`

### GetMousePosOnOpeningCurrentPopup

```
ImGui.GetMousePosOnOpeningCurrentPopup() -> number, number
```

Retrieve mouse position at the time of opening popup we have BeginPopup() into (helper to avoid user backing that value themselves).

**Returns** `number`

**Returns** `number`

### GetScrollMaxX

```
ImGui.GetScrollMaxX() -> number
```

Get maximum scrolling amount ~~ ContentSize.x - WindowSize.x - DecorationsSize.x

**Returns** `number`

### GetScrollMaxY

```
ImGui.GetScrollMaxY() -> number
```

Get maximum scrolling amount ~~ ContentSize.y - WindowSize.y - DecorationsSize.y

**Returns** `number`

### GetScrollX

```
ImGui.GetScrollX() -> number
```

Get scrolling amount [0 .. GetScrollMaxX()]

**Returns** `number`

### GetScrollY

```
ImGui.GetScrollY() -> number
```

Get scrolling amount [0 .. GetScrollMaxY()]

**Returns** `number`

### GetStyle

```
ImGui.GetStyle() -> ImGuiStyle
```

Access the Style structure (colors, sizes). Always use PushStyleCol(), PushStyleVar() to modify style mid-frame!

**Returns** `ImGuiStyle`

### GetStyleColorName

```
ImGui.GetStyleColorName(imGuiCol: int) -> string
```

Get a string corresponding to the enum value (for display, saving, etc.).

| Parameter | Type | Description |
| --- | --- | --- |
| `imGuiCol` | `int` | use enum ImGuiCol |

**Returns** `string`

### GetStyleColorVec4

```
ImGui.GetStyleColorVec4(idx: int) -> number, number, number, number
```

Retrieve style color as stored in ImGuiStyle structure. use to feed back into PushStyleColor(), otherwise use GetColorU32() to get style color with style alpha baked in

| Parameter | Type | Description |
| --- | --- | --- |
| `idx` | `int` | use ImGuiCol enum |

**Returns** `number`

**Returns** `number`

**Returns** `number`

**Returns** `number`

### GetTextLineHeight

```
ImGui.GetTextLineHeight() -> number
```

FontSize.

**Returns** `number`

### GetTextLineHeightWithSpacing

```
ImGui.GetTextLineHeightWithSpacing() -> number
```

FontSize + style.ItemSpacing.y (distance in pixels between 2 consecutive lines of text).

**Returns** `number`

### GetTime

```
ImGui.GetTime() -> number
```

Get global imgui time. incremented by io.DeltaTime every frame..

**Returns** `number`

### GetTreeNodeToLabelSpacing

```
ImGui.GetTreeNodeToLabelSpacing() -> number
```

Horizontal distance preceding label when using TreeNode*() or Bullet() == (g.FontSize + style.FramePadding.x*2) for a regular unframed TreeNode.

**Returns** `number`

### GetWindowContentRegionMax

```
ImGui.GetWindowContentRegionMax() -> number, number
```

Content boundaries max for the full window (roughly (0,0)+Size-Scroll) where Size can be override with SetNextWindowContentSize(), in window coordinates

**Returns** `number`

**Returns** `number`

### GetWindowContentRegionMin

```
ImGui.GetWindowContentRegionMin() -> number, number
```

Content boundaries min for the full window (roughly (0,0)-Scroll), in window coordinates.

**Returns** `number`

**Returns** `number`

### GetWindowContentRegionWidth

```
ImGui.GetWindowContentRegionWidth() -> number
```

Get window content region width

**Returns** `number`

### GetWindowDockID

```
ImGui.GetWindowDockID() -> int
```

Docking is NOT AVAILABLE in this build; logs once and returns 0.

**Returns** `int` — Always 0.

### GetWindowDpiScale

```
ImGui.GetWindowDpiScale() -> number
```

Get window dpi scale.

**Returns** `number`

### GetWindowDrawList

```
ImGui.GetWindowDrawList() -> ImDrawList
```

Get window draw list.

**Returns** `ImDrawList`

### GetWindowHeight

```
ImGui.GetWindowHeight() -> number
```

Get current window height.

**Returns** `number`

### GetWindowPos

```
ImGui.GetWindowPos() -> number, number
```

Get current window position in screen space  (note: it is unlikely you need to use this. Consider using current layout pos instead, GetCursorScreenPos()).

**Returns** `number`

**Returns** `number`

### GetWindowSize

```
ImGui.GetWindowSize() -> number, number
```

Get current window size. (note: it is unlikely you need to use this. Consider using GetCursorScreenPos() and e.g. GetContentRegionAvail() instead)

**Returns** `number`

**Returns** `number`

### GetWindowWidth

```
ImGui.GetWindowWidth() -> number
```

Get current window width.

**Returns** `number`

### Image

```
ImGui.Image(texture: any, sizeX: number, sizeY: number, uv0X: number, uv0Y: number, uv1X: number, uv1Y: number)
```

Image (the optional parameters are pairs, obviously you can't just use an xCoord only).

| Parameter | Type | Description |
| --- | --- | --- |
| `texture` | `any` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |
| `uv0X` | `number` | Optional. |
| `uv0Y` | `number` | Optional. |
| `uv1X` | `number` | Optional. |
| `uv1Y` | `number` | Optional. |

### ImageButton

```
ImGui.ImageButton(label: string, texture: any, sizeX: number, sizeY: number)
```

Image button.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `texture` | `any` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |

### Indent

```
ImGui.Indent(indentWidth: number)
```

Move content position toward the right, by indentWidth, or style.IndentSpacing if indentWidth <= 0

| Parameter | Type | Description |
| --- | --- | --- |
| `indentWidth` | `number` | Optional. |

### InputDouble

```
ImGui.InputDouble(label: string, input: number, step: number, stepFast: number, format: string, inputTextFlags: int) -> number, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `number` |  |
| `step` | `number` | Optional. |
| `stepFast` | `number` | Optional. |
| `format` | `string` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `number`

**Returns** `bool`

### InputFloat

```
ImGui.InputFloat(label: string, input: number, step: number, stepFast: number, format: string, inputTextFlags: int) -> number, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `number` |  |
| `step` | `number` | Optional. |
| `stepFast` | `number` | Optional. |
| `format` | `string` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `number`

**Returns** `bool`

### InputFloat2

```
ImGui.InputFloat2(label: string, input: array, format: string, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 2 |
| `format` | `string` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### InputFloat3

```
ImGui.InputFloat3(label: string, input: array, format: string, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 3 |
| `format` | `string` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### InputFloat4

```
ImGui.InputFloat4(label: string, input: array, format: string, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 4 |
| `format` | `string` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### InputInt

```
ImGui.InputInt(label: string, input: int, step: int, stepFast: int, inputTextFlags: int) -> int, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `int` |  |
| `step` | `int` | Optional. |
| `stepFast` | `int` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `int`

**Returns** `bool`

### InputInt2

```
ImGui.InputInt2(label: string, input: array, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 2 |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### InputInt3

```
ImGui.InputInt3(label: string, input: array, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 3 |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### InputInt4

```
ImGui.InputInt4(label: string, input: array, inputTextFlags: int) -> array, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `input` | `array` | Maximum: 4 |
| `inputTextFlags` | `int` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### InputText

```
ImGui.InputText(label: string, text: string, bufferSize: int, inputTextFlags: int) -> string, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `text` | `string` |  |
| `bufferSize` | `int` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `string`

**Returns** `bool`

### InputTextMultiline

```
ImGui.InputTextMultiline(label: string, text: string, bufferSize: int, sizeX: number, sizeY: number, inputTextFlags: int) -> string, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `text` | `string` |  |
| `bufferSize` | `int` |  |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |
| `inputTextFlags` | `int` | Optional. |

**Returns** `string`

**Returns** `bool`

### InputTextWithHint

```
ImGui.InputTextWithHint(label: string, hint: string, text: string, bufferSize: int, inputTextFlags: int) -> string, bool
```

Input with Keyboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `hint` | `string` |  |
| `text` | `string` |  |
| `bufferSize` | `int` |  |
| `inputTextFlags` | `int` | Optional. |

**Returns** `string`

**Returns** `bool`

### InvisibleButton

```
ImGui.InvisibleButton(label: string, sizeX: number, sizeY: number)
```

Flexible button behavior without the visuals.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |

### IsAnyItemActive

```
ImGui.IsAnyItemActive() -> bool
```

Is any item active?

**Returns** `bool`

### IsAnyItemFocused

```
ImGui.IsAnyItemFocused() -> bool
```

Is any item focused?

**Returns** `bool`

### IsAnyItemHovered

```
ImGui.IsAnyItemHovered() -> bool
```

Is any item hovered?

**Returns** `bool`

### IsAnyMouseDown

```
ImGui.IsAnyMouseDown() -> bool
```

Is any mouse button held?

**Returns** `bool`

### IsItemActivated

```
ImGui.IsItemActivated() -> bool
```

Was the last item just made active (item was previously inactive).

**Returns** `bool`

### IsItemActive

```
ImGui.IsItemActive() -> bool
```

Is the last item active? (e.g. button being held, text field being edited. This will continuously return true while holding mouse button on an item. Items that don't interact will always return false)

**Returns** `bool`

### IsItemClicked

```
ImGui.IsItemClicked(flags: int) -> bool
```

Is the last item hovered and mouse clicked on? (**)  == IsMouseClicked(mouse_button) && IsItemHovered()Important. (**) this it NOT equivalent to the behavior of e.g. Button().

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `int` | Optional. |

**Returns** `bool`

### IsItemDeactivated

```
ImGui.IsItemDeactivated() -> bool
```

Was the last item just made inactive (item was previously active). Useful for Undo/Redo patterns with widgets that requires continuous editing.

**Returns** `bool`

### IsItemDeactivatedAfterEdit

```
ImGui.IsItemDeactivatedAfterEdit() -> bool
```

Was the last item just made inactive and made a value change when it was active? (e.g. Slider/Drag moved). Useful for Undo/Redo patterns with widgets that requires continuous editing. Note that you may get false positives (some widgets such as Combo()/ListBox()/Selectable() will return true even when clicking an already selected item).

**Returns** `bool`

### IsItemEdited

```
ImGui.IsItemEdited() -> bool
```

Did the last item modify its underlying value this frame? or was pressed? This is generally the same as the "bool" return value of many widgets

**Returns** `bool`

### IsItemFocused

```
ImGui.IsItemFocused() -> bool
```

Is the last item focused for keyboard/gamepad navigation?

**Returns** `bool`

### IsItemHovered

```
ImGui.IsItemHovered(flags: int) -> bool
```

Is the last item hovered? (and usable, aka not blocked by a popup, etc.). See ImGuiHoveredFlags for more options.

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `int` | Optional. |

**Returns** `bool`

### IsItemToggledOpen

```
ImGui.IsItemToggledOpen() -> bool
```

Was the last item open state toggled? set by TreeNode().

**Returns** `bool`

### IsItemVisible

```
ImGui.IsItemVisible() -> bool
```

Is the last item visible? (items may be out of sight because of clipping/scrolling)

**Returns** `bool`

### IsKeyDown

```
ImGui.IsKeyDown(key: int) -> bool
```

Is key down.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` |  |

**Returns** `bool`

### IsKeyPressed

```
ImGui.IsKeyPressed(key: int, doRepeat: bool) -> bool
```

Is key pressed.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` |  |
| `doRepeat` | `bool` | Optional. |

**Returns** `bool`

### IsKeyReleased

```
ImGui.IsKeyReleased(key: int) -> bool
```

Is key released.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `int` |  |

**Returns** `bool`

### IsMouseClicked

```
ImGui.IsMouseClicked(button: int, doRepeat: bool) -> bool
```

Did mouse button click? (went from !Down to Down)

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |
| `doRepeat` | `bool` | Optional. |

**Returns** `bool`

### IsMouseDoubleClicked

```
ImGui.IsMouseDoubleClicked(button: int) -> bool
```

Did mouse button double-clicked? (note that a double-click will also report IsMouseClicked() == true).

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |

**Returns** `bool`

### IsMouseDown

```
ImGui.IsMouseDown(button: int) -> bool
```

Is mouse button held?

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |

**Returns** `bool`

### IsMouseDragging

```
ImGui.IsMouseDragging(button: int, lockThreshold: number)
```

Is mouse dragging?

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |
| `lockThreshold` | `number` | Optional. |

### IsMouseHoveringRect

```
ImGui.IsMouseHoveringRect(minX: number, minY: number, maxX: number, maxY: number, clip: bool) -> bool
```

Is mouse hovering given bounding rect (in screen space). clipped by current clipping settings, but disregarding of other consideration of focus/window ordering/popup-block.

| Parameter | Type | Description |
| --- | --- | --- |
| `minX` | `number` |  |
| `minY` | `number` |  |
| `maxX` | `number` |  |
| `maxY` | `number` |  |
| `clip` | `bool` | Optional. |

**Returns** `bool`

### IsMouseReleased

```
ImGui.IsMouseReleased(button: int) -> bool
```

Did mouse button released? (went from Down to !Down)

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum |

**Returns** `bool`

### IsPopupOpen

```
ImGui.IsPopupOpen(label: string, popupFlags: int) -> bool
```

Return true if the popup is open at the current BeginPopup() level of the popup stack. IsPopupOpen() with ImGuiPopupFlags_AnyPopupId: return true if any popup is open at the current BeginPopup() level of the popup stack. IsPopupOpen() with ImGuiPopupFlags_AnyPopupId + ImGuiPopupFlags_AnyPopupLevel: return true if any popup is open.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `popupFlags` | `int` | Optional. |

**Returns** `bool` — return true if the popup is open.

### IsRectVisible

```
ImGui.IsRectVisible(x: number, y: number, maxX: number, maxY: number) -> bool
```

Test if rectangle (of given size, starting from cursor position) is visible / not clipped.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `number` |  |
| `y` | `number` |  |
| `maxX` | `number` | Optional. |
| `maxY` | `number` | Optional. |

**Returns** `bool`

### IsWindowAppearing

```
ImGui.IsWindowAppearing() -> bool
```

Is Window Appearing?.

**Returns** `bool`

### IsWindowCollapsed

```
ImGui.IsWindowCollapsed() -> bool
```

Is Window Collapsed?.

**Returns** `bool`

### IsWindowDocked

```
ImGui.IsWindowDocked() -> bool
```

Docking is NOT AVAILABLE in this build; logs once and returns false.

**Returns** `bool` — Always false.

### IsWindowFocused

```
ImGui.IsWindowFocused(focusedFlags: int) -> bool
```

Is current window focused? Or its root/child, depending on flags.

| Parameter | Type | Description |
| --- | --- | --- |
| `focusedFlags` | `int` | Optional. |

**Returns** `bool`

### IsWindowHovered

```
ImGui.IsWindowHovered(hoveredFlags: int) -> bool
```

Is current window hovered (and typically: not blocked by a popup/modal)?. IMPORTANT: If you are trying to check whether your mouse should be dispatched to Dear ImGui or to your underlying app, you should not use this function! Use the 'io.WantCaptureMouse' boolean for that!

| Parameter | Type | Description |
| --- | --- | --- |
| `hoveredFlags` | `int` | Optional. |

**Returns** `bool`

### LabelText

```
ImGui.LabelText(label: string, text: string)
```

Display text+label aligned the same way as value+label widgets.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `text` | `string` |  |

### ListBox

```
ImGui.ListBox(label: string, currentItem: int, items: table, itemCount: int, heightInItems: int)
```

This is essentially a thin wrapper to using BeginChild/EndChild with some stylistic changes. Open a framed scrolling region.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `currentItem` | `int` |  |
| `items` | `table` |  |
| `itemCount` | `int` |  |
| `heightInItems` | `int` | Optional. |

### LogButtons

```
ImGui.LogButtons()
```

Helper to display buttons for logging to tty/file/clipboard.

### LogFinish

```
ImGui.LogFinish()
```

Stop logging (close file, etc.).

### LogText

```
ImGui.LogText(text: string)
```

Pass text data straight to log (without being displayed).

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### LogToClipboard

```
ImGui.LogToClipboard(autoOpenDepth: int)
```

Start logging to OS clipboard. All text output from the interface can be captured into tty/file/clipboard. By default, tree nodes are automatically opened during logging.

| Parameter | Type | Description |
| --- | --- | --- |
| `autoOpenDepth` | `int` | Optional. |

### LogToFile

```
ImGui.LogToFile(autoOpenDepth: int, filename: string)
```

Start logging to file. All text output from the interface can be captured into tty/file/clipboard. By default, tree nodes are automatically opened during logging.

| Parameter | Type | Description |
| --- | --- | --- |
| `autoOpenDepth` | `int` |  |
| `filename` | `string` | Optional. |

### LogToTTY

```
ImGui.LogToTTY(autoOpenDepth: int)
```

Start logging to tty (stdout). All text output from the interface can be captured into tty/file/clipboard. By default, tree nodes are automatically opened during logging.

| Parameter | Type | Description |
| --- | --- | --- |
| `autoOpenDepth` | `int` | Optional. |

### MenuItem

```
ImGui.MenuItem(label: string, shortcut: string, selected: bool, enabled: bool) -> bool, bool
```

Return true when activated.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `shortcut` | `string` | Optional. |
| `selected` | `bool` | Optional. |
| `enabled` | `bool` | Optional. |

**Returns** `bool`

**Returns** `bool` — return true when activated + param selected is true

### NewLine

```
ImGui.NewLine()
```

Undo a SameLine() or force a new line when in an horizontal-layout context.

### NextColumn

```
ImGui.NextColumn()
```

Next column, defaults to current row or next row if the current row is finished.

### OpenPopup

```
ImGui.OpenPopup(label: string, popupFlags: int)
```

Set popup state to open. ImGuiPopupFlags are available for opening options. If not modal they can be closed by clicking anywhere outside them, or by pressing ESCAPE. Use ImGuiPopupFlags.NoOpenOverExistingPopup to avoid opening a popup if there's already one at the same level. This is equivalent to e.g. testing for !IsAnyPopupOpen() prior to OpenPopup(). Use IsWindowAppearing() after BeginPopup() to tell if a window just opened.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `popupFlags` | `int` | Optional. |

### OpenPopupOnItemClick

```
ImGui.OpenPopupOnItemClick(label: string, popupFlags: int)
```

Helper to open popup when clicked on last item. Default to ImGuiPopupFlags_MouseButtonRight == 1. (note: actually triggers on the mouse _released_ event to be consistent with popup behaviors)

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` | Optional. |
| `popupFlags` | `int` | Optional. |

### PopButtonRepeat

```
ImGui.PopButtonRepeat()
```

Pop buttom repeat.

### PopClipRect

```
ImGui.PopClipRect()
```

Pop Clip Rect.

### PopFont

```
ImGui.PopFont()
```

Pop font.

### PopID

```
ImGui.PopID()
```

Pop from the ID stack.

### PopItemWidth

```
ImGui.PopItemWidth()
```

Pop Item Width.

### PopStyleColor

```
ImGui.PopStyleColor(count: int)
```

Pop style color.

| Parameter | Type | Description |
| --- | --- | --- |
| `count` | `int` | Optional. |

### PopStyleVar

```
ImGui.PopStyleVar(count: int)
```

Pop a style variable.

| Parameter | Type | Description |
| --- | --- | --- |
| `count` | `int` | Optional. |

### PopTabStop

```
ImGui.PopTabStop()
```

Pop Tab Stop.

### PopTextWrapPos

```
ImGui.PopTextWrapPos()
```

Pop Text Wrap Pos

### ProgressBar

```
ImGui.ProgressBar(value: number, sizeX: number, sizeY: number, overlay: string)
```

Progress Bar.

| Parameter | Type | Description |
| --- | --- | --- |
| `value` | `number` |  |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |
| `overlay` | `string` | Optional. |

### PushButtonRepeat

```
ImGui.PushButtonRepeat(doRepeat: bool)
```

In 'repeat' mode, Button functions return repeated true in a typematic manner. Note that you can call IsItemActive() after any Button() to tell if the button is held in the current frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `doRepeat` | `bool` |  |

### PushClipRect

```
ImGui.PushClipRect(minX: number, minY: number, maxX: number, maxY: number, intersect: bool)
```

Mouse hovering is affected by PushClipRect() calls.

| Parameter | Type | Description |
| --- | --- | --- |
| `minX` | `number` |  |
| `minY` | `number` |  |
| `maxX` | `number` |  |
| `maxY` | `number` |  |
| `intersect` | `bool` |  |

### PushFont

```
ImGui.PushFont(font: ImFont)
```

Use nil as a shortcut to push default font.

| Parameter | Type | Description |
| --- | --- | --- |
| `font` | `ImFont` |  |

### PushID

```
ImGui.PushID(id: string, idEnd: string)
```

Push string into the ID stack (will hash string).

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` |  |
| `idEnd` | `string` | Optional. |

### PushItemWidth

```
ImGui.PushItemWidth(width: number)
```

Push width of items for common large "item+label" widgets. >0.0f: width in pixels, <0.0f align xx pixels to the right of window (so -FLT_MIN always align width to the right side).

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number` |  |

### PushStyleColor

```
ImGui.PushStyleColor(idx: int, colorR: number, colorG: number, colorB: number, colorA: number)
```

Push a style colour, either as four components or as one packed 32-bit value: `PushStyleColor(idx, r, g, b, a)` or `PushStyleColor(idx, col)`.

| Parameter | Type | Description |
| --- | --- | --- |
| `idx` | `int` | use ImGuiCol enum |
| `colorR` | `number` | Red, or the whole packed colour when it is the only component given. |
| `colorG` | `number` | Optional. |
| `colorB` | `number` | Optional. |
| `colorA` | `number` | Optional. |

### PushStyleVar

```
ImGui.PushStyleVar(styleVar: int, value: number, valY: number)
```

Modify a style variable.

| Parameter | Type | Description |
| --- | --- | --- |
| `styleVar` | `int` |  |
| `value` | `number` | (or valX). Optional. |
| `valY` | `number` | Optional. |

### PushTabStop

```
ImGui.PushTabStop(tabStop: bool)
```

Tab stop enable. Allow focusing using TAB/Shift-TAB, enabled by default but you can disable it for certain widgets.

| Parameter | Type | Description |
| --- | --- | --- |
| `tabStop` | `bool` |  |

### PushTextWrapPos

```
ImGui.PushTextWrapPos(wrapLocalPosX: number)
```

Push word-wrapping position for Text commands. < 0.0f: no wrapping; 0.0f: wrap to end of window (or column); > 0.0f: wrap at 'wrapLocalPosX' position in window local space

| Parameter | Type | Description |
| --- | --- | --- |
| `wrapLocalPosX` | `number` | Optional. |

### RadioButton

```
ImGui.RadioButton(label: string, value: bool, valueButton: int) -> bool, bool
```

Radio button.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `value` | `bool` |  |
| `valueButton` | `int` | Optional. |

**Returns** `bool`

**Returns** `bool`

### ResetMouseDragDelta

```
ImGui.ResetMouseDragDelta(button: int)
```

Reset mouse drag delta.

| Parameter | Type | Description |
| --- | --- | --- |
| `button` | `int` | use MouseButton enum. Optional. |

### SameLine

```
ImGui.SameLine(offsetFromStartX: number)
```

Call between widgets or groups to layout them horizontally. X position given in window coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `offsetFromStartX` | `number` | Optional. |

### Selectable

```
ImGui.Selectable(label: string, selected: bool, selectableFlags: int, sizeX: number, sizeY: number) -> bool
```

A selectable highlights when hovered, and can display another color when selected. Neighbors selectable extend their highlight bounds in order to leave no gap between them. This is so a series of selected Selectable appear contiguous. "bool selected" carry the selection state (read-only). Selectable() is clicked is returns true so you can modify your selection state. size.x==0.0: use remaining width, size.x>0.0: specify width. size.y==0.0: use label height, size.y>0.0: specify height

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `selected` | `bool` | Optional. |
| `selectableFlags` | `int` | Optional. |
| `sizeX` | `number` | Optional. |
| `sizeY` | `number` | Optional. |

**Returns** `bool`

### Separator

```
ImGui.Separator()
```

Separator, generally horizontal. Inside a menu bar or in horizontal layout mode, this becomes a vertical separator.

### SeparatorText

```
ImGui.SeparatorText(text: string)
```

Currently: formatted text with an horizontal line

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### SetClipboardText

```
ImGui.SetClipboardText(text: string)
```

Also see the LogToClipboard() function to capture GUI into clipboard, or easily output text data to the clipboard.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### SetColorEditOptions

```
ImGui.SetColorEditOptions(colorEditFlags: int)
```

Initialize current options (generally on application startup) if you want to select a default format, picker type, etc. User will be able to change many settings, unless you pass the _NoOptions flag to your calls.

| Parameter | Type | Description |
| --- | --- | --- |
| `colorEditFlags` | `int` |  |

### SetColumnOffset

```
ImGui.SetColumnOffset(index: int, offset: number)
```

Set position of column line (in pixels, from the left side of the contents region). Pass -1 to use current column.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `offset` | `number` |  |

### SetColumnWidth

```
ImGui.SetColumnWidth(index: int, width: number)
```

Set column width (in pixels). Pass -1 to use current column.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `width` | `number` |  |

### SetCursorPos

```
ImGui.SetCursorPos(localX: number, localY: number)
```

Are using the main, absolute coordinate system.

| Parameter | Type | Description |
| --- | --- | --- |
| `localX` | `number` |  |
| `localY` | `number` |  |

### SetCursorPosX

```
ImGui.SetCursorPosX(localX: number)
```

GetWindowPos() + GetCursorPos() == GetCursorScreenPos() etc.).

| Parameter | Type | Description |
| --- | --- | --- |
| `localX` | `number` |  |

### SetCursorPosY

```
ImGui.SetCursorPosY(localY: number)
```

GetWindowPos() + GetCursorPos() == GetCursorScreenPos() etc.).

| Parameter | Type | Description |
| --- | --- | --- |
| `localY` | `number` |  |

### SetCursorScreenPos

```
ImGui.SetCursorScreenPos(posX: number, posY: number)
```

Cursor position in window coordinates.

| Parameter | Type | Description |
| --- | --- | --- |
| `posX` | `number` |  |
| `posY` | `number` |  |

### SetItemDefaultFocus

```
ImGui.SetItemDefaultFocus()
```

Make last item the default focused item of a window. Prefer using "SetItemDefaultFocus()" over "if (IsWindowAppearing()) SetScrollHereY()" when applicable to signify "this is the default item".

### SetItemTooltip

```
ImGui.SetItemTooltip(text: string)
```

Set a text-only tooltip if preceeding item was hovered. override any previous call to SetTooltip(). SetItemTooltip() is a shortcut for the 'if (IsItemHovered(ImGuiHoveredFlags_ForTooltip)) { SetTooltip(...); }' idiom.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### SetKeyboardFocusHere

```
ImGui.SetKeyboardFocusHere(offset: int)
```

Focus keyboard on the next widget. Use positive 'offset' to access sub components of a multiple component widget. Use -1 to access previous widget.

| Parameter | Type | Description |
| --- | --- | --- |
| `offset` | `int` | Optional. |

### SetMouseCursor

```
ImGui.SetMouseCursor(mouseCursor: any)
```

Set desired cursor type

| Parameter | Type | Description |
| --- | --- | --- |
| `mouseCursor` | `any` |  |

### SetNextFrameWantCaptureKeyboard

```
ImGui.SetNextFrameWantCaptureKeyboard(wantCaptureKeyboard: bool)
```

Override io.WantCaptureKeyboard flag next frame (said flag is left for your application to handle, typically when true it instructs your app to ignore inputs). e.g. force capture keyboard when your widget is being hovered. This is equivalent to setting "io.WantCaptureKeyboard = want_capture_keyboard"; after the next NewFrame() call.

| Parameter | Type | Description |
| --- | --- | --- |
| `wantCaptureKeyboard` | `bool` |  |

### SetNextFrameWantCaptureMouse

```
ImGui.SetNextFrameWantCaptureMouse(wantCaptureMouse: bool)
```

Override io.WantCaptureMouse flag next frame (said flag is left for your application to handle, typical when true it instucts your app to ignore inputs). This is equivalent to setting "io.WantCaptureMouse = want_capture_mouse;" after the next NewFrame() call.

| Parameter | Type | Description |
| --- | --- | --- |
| `wantCaptureMouse` | `bool` |  |

### SetNextItemAllowOverlap

```
ImGui.SetNextItemAllowOverlap()
```

Allow next item to be overlapped by a subsequent item. Useful with invisible buttons, selectable, treenode covering an area where subsequent items may need to be added. Note that both Selectable() and TreeNode() have dedicated flags doing this.

### SetNextItemOpen

```
ImGui.SetNextItemOpen(open: bool, condition: int)
```

Set next TreeNode/CollapsingHeader open state.

| Parameter | Type | Description |
| --- | --- | --- |
| `open` | `bool` |  |
| `condition` | `int` | Optional. |

### SetNextItemWidth

```
ImGui.SetNextItemWidth(width: number)
```

Set width of the _next_ common large "item+label" widget. >0.0f: width in pixels, <0.0f align xx pixels to the right of window (so -FLT_MIN always align width to the right side)

| Parameter | Type | Description |
| --- | --- | --- |
| `width` | `number` |  |

### SetNextWindowBgAlpha

```
ImGui.SetNextWindowBgAlpha(alpha: number)
```

Set next window background color alpha. Helper to easily override the Alpha component of ImGuiCol_WindowBg/ChildBg/PopupBg. You may also use ImGuiWindowFlags.NoBackground.

| Parameter | Type | Description |
| --- | --- | --- |
| `alpha` | `number` |  |

### SetNextWindowCollapsed

```
ImGui.SetNextWindowCollapsed(collapsed: bool, condition: int)
```

Set next window collapsed state. Call before Begin()

| Parameter | Type | Description |
| --- | --- | --- |
| `collapsed` | `bool` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |

### SetNextWindowContentSize

```
ImGui.SetNextWindowContentSize(sizeX: number, sizeY: number)
```

Set next window content size (~ scrollable client area, which enforce the range of scrollbars). Not including window decorations (title bar, menu bar, etc.) nor WindowPadding. Set an axis to 0.0f to leave it automatic. Call before Begin()

| Parameter | Type | Description |
| --- | --- | --- |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |

### SetNextWindowDockID

```
ImGui.SetNextWindowDockID(dockId: int, condition: int)
```

Docking is NOT AVAILABLE in this build; logs once and does nothing.

| Parameter | Type | Description |
| --- | --- | --- |
| `dockId` | `int` | Ignored. |
| `condition` | `int` | Ignored. Optional. |

### SetNextWindowFocus

```
ImGui.SetNextWindowFocus()
```

Set next window to be focused / top-most. Call before Begin()

### SetNextWindowPos

```
ImGui.SetNextWindowPos(posX: number, posY: number, condition: int, pivotX: number, pivotY: number)
```

Set next window position. Call before Begin(). Use pivot 0.5, 0.5 to center on given point, etc.

| Parameter | Type | Description |
| --- | --- | --- |
| `posX` | `number` |  |
| `posY` | `number` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |
| `pivotX` | `number` | Optional. |
| `pivotY` | `number` | Optional. |

### SetNextWindowSize

```
ImGui.SetNextWindowSize(sizeX: number, sizeY: number, condition: int)
```

Set next window size. Set axis to 0.0 to force an auto-fit on this axis. Call before Begin().

| Parameter | Type | Description |
| --- | --- | --- |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |

### SetNextWindowSizeConstraints

```
ImGui.SetNextWindowSizeConstraints(minX: number, minY: number, maxX: number, maxY: number)
```

Set next window size limits. Use -1,-1 on either X/Y axis to preserve the current size. Sizes will be rounded down.

| Parameter | Type | Description |
| --- | --- | --- |
| `minX` | `number` |  |
| `minY` | `number` |  |
| `maxX` | `number` |  |
| `maxY` | `number` |  |

### SetScrollFromPosX

```
ImGui.SetScrollFromPosX(localX: number, centerXRatio: number)
```

Adjust scrolling amount to make given position visible. Generally GetCursorStartPos() + offset to compute a valid position.

| Parameter | Type | Description |
| --- | --- | --- |
| `localX` | `number` | Optional. |
| `centerXRatio` | `number` | Optional. |

### SetScrollFromPosY

```
ImGui.SetScrollFromPosY(localY: number, centerYRatio: number)
```

Adjust scrolling amount to make given position visible. Generally GetCursorStartPos() + offset to compute a valid position.

| Parameter | Type | Description |
| --- | --- | --- |
| `localY` | `number` | Optional. |
| `centerYRatio` | `number` | Optional. |

### SetScrollHereX

```
ImGui.SetScrollHereX(centerXRatio: number)
```

Adjust scrolling amount to make current cursor position visible. center_x_ratio=0.0: left, 0.5: center, 1.0: right. When using to make a "default/current item" visible, consider using SetItemDefaultFocus() instead.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerXRatio` | `number` | Optional. |

### SetScrollHereY

```
ImGui.SetScrollHereY(centerYRatio: number)
```

Adjust scrolling amount to make current cursor position visible. center_y_ratio=0.0: top, 0.5: center, 1.0: bottom. When using to make a "default/current item" visible, consider using SetItemDefaultFocus() instead.

| Parameter | Type | Description |
| --- | --- | --- |
| `centerYRatio` | `number` | Optional. |

### SetScrollX

```
ImGui.SetScrollX(x: number)
```

Set scrolling amount [0 .. GetScrollMaxX()]

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `number` |  |

### SetScrollY

```
ImGui.SetScrollY(y: number)
```

Set scrolling amount [0 .. GetScrollMaxY()]

| Parameter | Type | Description |
| --- | --- | --- |
| `y` | `number` |  |

### SetTabItemClosed

```
ImGui.SetTabItemClosed(label: string)
```

Notify TabBar or Docking system of a closed tab/window ahead (useful to reduce visual flicker on reorderable tab bars). For tab-bar: call after BeginTabBar() and before Tab submissions. Otherwise call with a window name.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

### SetTooltip

```
ImGui.SetTooltip(text: string)
```

Tooltip are windows following the mouse. They do not take focus away. Set a text-only tooltip, typically use with IsItemHovered(). Override any previous call to SetTooltip().

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### SetWindowCollapsed

```
ImGui.SetWindowCollapsed(name: string, collapsed: bool, condition: int)
```

(not recommended) Set current window size - call within Begin()/End(). Prefer using SetNextWindowSize(), as this may incur tearing and side-effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Optional. |
| `collapsed` | `bool` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |

### SetWindowFocus

```
ImGui.SetWindowFocus(name: string)
```

(not recommended) Set current window to be focused / top-most. Prefer using SetNextWindowFocus().

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Optional. |

### SetWindowFontScale

```
ImGui.SetWindowFontScale(scale: number)
```

Set font scale.

| Parameter | Type | Description |
| --- | --- | --- |
| `scale` | `number` |  |

### SetWindowPos

```
ImGui.SetWindowPos(name: string, posX: number, posY: number, condition: int)
```

(not recommended) Set current window position - call within Begin()/End(). Prefer using SetNextWindowPos(), as this may incur tearing and side-effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Optional. |
| `posX` | `number` |  |
| `posY` | `number` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |

### SetWindowSize

```
ImGui.SetWindowSize(name: string, sizeX: number, sizeY: number, condition: int)
```

(not recommended) Set current window size - call within Begin()/End(). Prefer using SetNextWindowSize(), as this may incur tearing and side-effects.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Optional. |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |
| `condition` | `int` | use ImGuiCond enum. Optional. |

### SliderAngle

```
ImGui.SliderAngle(label: string, radius: number, minDegree: number, maxDegree: number, format: string) -> number, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `radius` | `number` |  |
| `minDegree` | `number` | Optional. |
| `maxDegree` | `number` | Optional. |
| `format` | `string` | Optional. |

**Returns** `number`

**Returns** `bool`

### SliderFloat

```
ImGui.SliderFloat(label: string, inputValue: number, minValue: number, maxValue: number, format: string, power: number) -> number, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValue` | `number` |  |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `number`

**Returns** `bool`

### SliderFloat2

```
ImGui.SliderFloat2(label: string, inputValues: array, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 2 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### SliderFloat3

```
ImGui.SliderFloat3(label: string, inputValues: array, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 3 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### SliderFloat4

```
ImGui.SliderFloat4(label: string, inputValues: array, minValue: number, maxValue: number, format: string, power: number) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 4 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |
| `power` | `number` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### SliderInt

```
ImGui.SliderInt(label: string, inputValue: int, minValue: number, maxValue: number, format: string) -> int, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValue` | `int` |  |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |

**Returns** `int`

**Returns** `bool`

### SliderInt2

```
ImGui.SliderInt2(label: string, inputValues: array, minValue: number, maxValue: number, format: string) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 2 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 2

**Returns** `bool`

### SliderInt3

```
ImGui.SliderInt3(label: string, inputValues: array, minValue: number, maxValue: number, format: string) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 3 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 3

**Returns** `bool`

### SliderInt4

```
ImGui.SliderInt4(label: string, inputValues: array, minValue: number, maxValue: number, format: string) -> array, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `inputValues` | `array` | Maximum: 4 |
| `minValue` | `number` |  |
| `maxValue` | `number` |  |
| `format` | `string` | Optional. |

**Returns** `array` — Maximum: 4

**Returns** `bool`

### SmallButton

```
ImGui.SmallButton(label: string)
```

Button with FramePadding=(0,0) to easily embed within text.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

### Spacing

```
ImGui.Spacing()
```

Add vertical spacing.

### TableAngledHeadersRow

```
ImGui.TableAngledHeadersRow()
```

Submit a header row drawn at ImGuiStyle.TableAngledHeadersAngle for every column carrying ImGuiTableColumnFlags.AngledHeader. Must be the first row of the table.

### TableGetColumnCount

```
ImGui.TableGetColumnCount() -> int
```

Return number of columns (value passed to BeginTable)

**Returns** `int`

### TableGetColumnFlags

```
ImGui.TableGetColumnFlags(index: int) -> int
```

Return column flags so you can query their Enabled/Visible/Sorted/Hovered status flags. Pass -1 to use current column.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Optional. |

**Returns** `int`

### TableGetColumnIndex

```
ImGui.TableGetColumnIndex() -> int
```

Return current column index.

**Returns** `int`

### TableGetColumnName

```
ImGui.TableGetColumnName(index: int) -> string
```

Return "" if column didn't have a name declared by TableSetupColumn(). Pass -1 to use current column.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | Optional. |

**Returns** `string`

### TableGetRowIndex

```
ImGui.TableGetRowIndex() -> int
```

Return current row index.

**Returns** `int`

### TableGetSortSpecs

```
ImGui.TableGetSortSpecs() -> ImGuiTableSortSpecs
```

Get latest sort specs for the table (NULL if not sorting).  Lifetime: don't hold on this pointer over multiple frames or past any subsequent call to BeginTable()

**Returns** `ImGuiTableSortSpecs`

### TableHeader

```
ImGui.TableHeader(label: string)
```

Submit a row with headers cells based on data provided to TableSetupColumn() + submit context menu. Use TableHeadersRow() to create a header row and automatically submit a TableHeader() for each column.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

### TableHeadersRow

```
ImGui.TableHeadersRow()
```

Submit a header row using the label of every column declared with TableSetupColumn. Automatically submits the horizontal scroll and the context menu each header carries.

### TableNextColumn

```
ImGui.TableNextColumn() -> bool
```

Append into the next column (or first column of next row if currently in last column). Return true when column is visible.

**Returns** `bool`

### TableNextRow

```
ImGui.TableNextRow(flags: int, minRowHeight: number)
```

Append into the first cell of a new row.

| Parameter | Type | Description |
| --- | --- | --- |
| `flags` | `int` | Optional. |
| `minRowHeight` | `number` | Optional. |

### TableSetColumnEnabled

```
ImGui.TableSetColumnEnabled(index: int, value: bool)
```

Change user accessible enabled/disabled state of a column. Set to false to hide the column. User can use the context menu to change this themselves (right-click in headers, or right-click in columns body with ImGuiTableFlags_ContextMenuInBody)

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |
| `value` | `bool` |  |

### TableSetColumnIndex

```
ImGui.TableSetColumnIndex(index: int) -> bool
```

Append into the specified column. Return true when column is visible.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### TableSetupColumn

```
ImGui.TableSetupColumn(label: string, flags: int, initWidthOrWeight: number, userID: int)
```

Use TableSetupColumn() to specify label, resizing policy, default width/weight, id, various other flags etc. The context menu can also be made available in columns body using ImGuiTableFlags_ContextMenuInBody.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `flags` | `int` | Optional. |
| `initWidthOrWeight` | `number` | Optional. |
| `userID` | `int` | Optional. |

### TableSetupScrollFreeze

```
ImGui.TableSetupScrollFreeze(cols: int, rows: int)
```

Lock columns/rows so they stay visible when scrolled.

| Parameter | Type | Description |
| --- | --- | --- |
| `cols` | `int` |  |
| `rows` | `int` |  |

### Text

```
ImGui.Text(text: string)
```

Formatted text.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### TextColored

```
ImGui.TextColored(colorR: number, colorG: number, colorB: number, colorA: number, text: string)
```

Shortcut for PushStyleColor(ImGuiCol_Text, col); Text(fmt, ...); PopStyleColor();.

| Parameter | Type | Description |
| --- | --- | --- |
| `colorR` | `number` |  |
| `colorG` | `number` |  |
| `colorB` | `number` |  |
| `colorA` | `number` |  |
| `text` | `string` |  |

### TextDisabled

```
ImGui.TextDisabled(text: string)
```

Shortcut for PushStyleColor(ImGuiCol_Text, style.Colors[ImGuiCol_TextDisabled]); Text(fmt, ...); PopStyleColor();.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### TextUnformatted

```
ImGui.TextUnformatted(text: string, textEnd: string)
```

Raw text without formatting. Roughly equivalent to Text("%s", text) but: A) doesn't require null terminated string if 'text_end' is specified, B) it's faster, no memory copy is done, no buffer size limits, recommended for long chunks of text..

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |
| `textEnd` | `string` | Optional. |

### TextWrapped

```
ImGui.TextWrapped(text: string)
```

Shortcut for PushTextWrapPos(0.0f); Text(fmt, ...); PopTextWrapPos();. Note that this won't work on an auto-resizing window if there's no other widgets to extend the window width, yoy may need to set a size using SetNextWindowSize().

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` |  |

### TreeNode

```
ImGui.TreeNode(label: string, text: string) -> bool
```

TreeNode functions return true when the node is open, in which case you need to also call TreePop() when you are finished displaying the tree node contents..

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `text` | `string` | helper variation to easily decorelate the id from the displayed string.. Optional. |

**Returns** `bool`

### TreeNodeEx

```
ImGui.TreeNodeEx(label: string, treeNodeFlags: int, text: string) -> bool
```

TreeNode functions return true when the node is open, in which case you need to also call TreePop() when you are finished displaying the tree node contents.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `treeNodeFlags` | `int` | Optional. |
| `text` | `string` | helper variation to easily decorelate the id from the displayed string.. Optional. |

**Returns** `bool`

### TreePop

```
ImGui.TreePop()
```

Tree pop.

### TreePush

```
ImGui.TreePush(label: string)
```

Indent()+PushId(). Already called by TreeNode() when returning true, but you can call TreePush/TreePop yourself if desired.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |

### Unindent

```
ImGui.Unindent(indentWidth: number)
```

Move content position back to the left, by indentWidth, or style.IndentSpacing if indentWidth <= 0

| Parameter | Type | Description |
| --- | --- | --- |
| `indentWidth` | `number` | Optional. |

### Value

```
ImGui.Value(prefix: string, value: number, floatFormat: string)
```

This is merely a shortcut to calling Text() with a format string. Output single value in "name: value" format.

| Parameter | Type | Description |
| --- | --- | --- |
| `prefix` | `string` |  |
| `value` | `number` |  |
| `floatFormat` | `string` | Optional. |

### VSliderFloat

```
ImGui.VSliderFloat(label: string, sizeX: number, sizeY: number, inputValue: number, minValue: number, maxValue: number, format: string) -> number, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |
| `inputValue` | `number` |  |
| `minValue` | `number` | Optional. |
| `maxValue` | `number` | Optional. |
| `format` | `string` | Optional. |

**Returns** `number`

**Returns** `bool`

### VSliderInt

```
ImGui.VSliderInt(label: string, sizeX: number, sizeY: number, inputValue: int, minValue: int, maxValue: int, format: string) -> int, bool
```

CTRL+Click on any slider to turn them into an input box. Manually input values aren't clamped by default and can go off-bounds. Use ImGuiSliderFlags_AlwaysClamp to always clamp. Adjust format to decorate the value with a prefix or a suffix for in-slider labels or unit display.

| Parameter | Type | Description |
| --- | --- | --- |
| `label` | `string` |  |
| `sizeX` | `number` |  |
| `sizeY` | `number` |  |
| `inputValue` | `int` |  |
| `minValue` | `int` | Optional. |
| `maxValue` | `int` | Optional. |
| `format` | `string` | Optional. |

**Returns** `int`

**Returns** `bool`
