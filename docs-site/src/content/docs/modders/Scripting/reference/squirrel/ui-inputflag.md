---
title: "UI.InputFlag"
description: "Text-field flags, read by UI.input AND UI.inputMultiline."
slug: modders/scripting/reference/squirrel/ui-inputflag
titleCaseHeadings: false
---

Text-field flags, read by UI.input AND UI.inputMultiline.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `charsDecimal` | `int`<br />constant | Accept only digits, one decimal point, and a leading + or -. |
| `charsHex` | `int`<br />constant | Accept only hex digits (0-9, a-f, A-F). |
| `charsNoBlank` | `int`<br />constant | Reject space and tab. |
| `ctrlEnterNewline` | `int`<br />constant | Multi-line inputMultiline only: Enter fires the submit handler and Ctrl+Enter inserts the newline - the chat-box shape. |
| `escClears` | `int`<br />constant | ESC empties a non-empty field; on an empty one it releases keyboard focus. |
| `password` | `int`<br />constant | Draw the text masked. |
| `selectAllOnFocus` | `int`<br />constant | Taking focus selects the whole text, so the first keystroke replaces it. |
| `upperCase` | `int`<br />constant | Fold typed a-z to A-Z. |
