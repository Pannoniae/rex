---
title: "ImGuiInputTextFlags"
description: "Flags for the InputText family: character filters, edit behaviour."
slug: modders/scripting/reference/lua/imguiinputtextflags
titleCaseHeadings: false
---

Flags for the InputText family: character filters, edit behaviour.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AllowTabInput` | `int`<br />constant | Pressing TAB input a '\t' character into the text field |
| `AlwaysOverwrite` | `int`<br />constant | Overwrite mode |
| `AutoSelectAll` | `int`<br />constant | Select entire text when first taking mouse focus |
| `CallbackAlways` | `int`<br />constant | Callback on each iteration. User code may query cursor position, modify text buffer. |
| `CallbackCharFilter` | `int`<br />constant | Callback on character inputs to replace or discard them. Modify 'EventChar' to replace or discard, or return 1 in callback to discard. |
| `CallbackCompletion` | `int`<br />constant | Callback on pressing TAB (for completion handling) |
| `CallbackEdit` | `int`<br />constant | Callback on any edit (note that InputText() already returns true on edit, the callback is useful mainly to manipulate the underlying buffer while focus is active) |
| `CallbackHistory` | `int`<br />constant | Callback on pressing Up/Down arrows (for history handling) |
| `CallbackResize` | `int`<br />constant | Callback on buffer capacity changes request (beyond 'buf_size' parameter value), allowing the string to grow. Notify when the string wants to be resized (for string types which hold a cache of their Size). You will be provided a new BufSize in the callback and NEED to honor it. (see misc/cpp/imgui_stdlib.h for an example of using this) |
| `CharsDecimal` | `int`<br />constant | Allow 0123456789.+-* |
| `CharsHexadecimal` | `int`<br />constant | Allow 0123456789ABCDEFabcdef |
| `CharsNoBlank` | `int`<br />constant | Filter out spaces, tabs |
| `CharsScientific` | `int`<br />constant | Allow 0123456789.+-*eE(Scientific notation input) |
| `CharsUppercase` | `int`<br />constant | Turn a..z into A..Z |
| `CtrlEnterForNewLine` | `int`<br />constant | In multi-line mode, unfocus with Enter, add new line with Ctrl+Enter (default is opposite: unfocus with Ctrl+Enter, add line with Enter). |
| `EnterReturnsTrue` | `int`<br />constant | Return 'true' when Enter is pressed (as opposed to every time the value was modified). Consider looking at the IsItemDeactivatedAfterEdit() function. |
| `EscapeClearsAll` | `int`<br />constant | Escape key clears content if not empty, and deactivate otherwise (contrast to default behavior of Escape to revert) |
| `NoHorizontalScroll` | `int`<br />constant | Disable following the cursor horizontally |
| `None` | `int`<br />constant | ImGuiInputTextFlags.None. |
| `NoUndoRedo` | `int`<br />constant | Disable undo/redo. Note that input text owns the text data while active, if you want to provide your own undo/redo stack you need e.g. to call ClearActiveID(). |
| `Password` | `int`<br />constant | Password mode, display all characters as '*' |
| `ReadOnly` | `int`<br />constant | Read-only mode |
