---
title: "gameSTDUI"
description: "A handle onto the game's own UI element tree."
slug: modders/scripting/reference/lua/gamestdui
titleCaseHeadings: false
---

A handle onto the game's own UI element tree. One function: find an OPEN element by the name the layout gives it, then walk down with `uiElementStruct:getSubElement`.

## Functions

### getUiElement

```
gameSTDUI.getUiElement(elementName: string) -> uiElementStruct?
```

Find a UI element by name. The element must be OPEN - a name that belongs to a scroll nobody has opened reads nil.

The reference you get back is a coordinate (the anchor name plus the child indices under it), not a pointer, so it keeps working across the scroll being closed and reopened and reads nil while it is shut. It is never dangling.

| Parameter | Type | Description |
| --- | --- | --- |
| `elementName` | `string` | The layout's name, e.g. "finance_scroll". |

**Returns** `uiElementStruct?` — The element, or nil when nothing open has that name.
