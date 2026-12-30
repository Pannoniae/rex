---
title: "uiElementStruct"
description: "A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string."
slug: modders/scripting/reference/lua/uielementstruct
titleCaseHeadings: false
---

A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string. Addressed by name path rather than by pointer - see `gameSTDUI.getUiElement`. Every member reads nil / does nothing once the element it names is closed.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `elementName` | `string`<br />read-only | The name the layout file gives this element, or "" for the many that are unnamed. Only named elements can be found by `gameSTDUI.getUiElement`. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `subElementsNum` | `int`<br />read/write | How many children this element has. Read-only, and structurally so: a child is a layout-built element with its own subclass and handlers, so there is nothing to synthesise to grow the list, and the list does not OWN its children, so detaching one to shrink it would leave a live, still-rendering element parented to nothing. The write is refused and says which of those it is. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
| `xPos` | `int`<br />read/write | Screen x of the element's top-left, as rendered. Writing it moves the element (and its children) so that the rendered position lands on the value written, so reading it back returns what you wrote. The engine recomputes rendered positions from the parent chain, so an element inside a scroll follows the scroll again the next time the scroll moves. |
| `xSize` | `int`<br />read/write | Width in UI pixels. Writable - setting this and `ySize` to 1 on a unit card is the usual way to hide its tooltip. A negative width is refused. |
| `yPos` | `int`<br />read/write | Screen y of the element's top-left. Same rules as `xPos`. |
| `ySize` | `int`<br />read/write | Height in UI pixels. Same rules as `xSize`. |

## Methods

### execute

```
uiElementStruct:execute() -> bool
```

Press the element, as a mouse click would. This goes through the element's real handlers - a button flips its selected state, fires the `ButtonPressed` trigger and runs its action - so it does exactly what clicking does, minus the keyboard-focus and drag bookkeeping a real click also moves around.

⚠ Only meaningful on things that respond to a click - use it on buttons.

**Returns** `bool` — False when the element is not on screen and taking input, in which case nothing was pressed.

### getSubElement

```
uiElementStruct:getSubElement(index: int) -> uiElementStruct?
```

A child element by index. 0-based.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. subElementsNum - 1. |

**Returns** `uiElementStruct?` — The child, or nil when the index is out of range.
