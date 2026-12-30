---
title: "UiElement"
description: "A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string."
slug: modders/scripting/reference/squirrel/uielement
titleCaseHeadings: false
---

A node in the game's own (non-ImGui) UI tree: a scroll, a frame, a button, a string. Held as a name path rather than a pointer, so it survives its scroll closing and reopening and reads null while it is shut - never dangling.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `childCount` | `int`<br />read-only | How many children this element has. Read-only, and structurally so: a child is a layout-built element with its own subclass and handlers, so there is nothing to synthesise to grow the list, and the list does not OWN its children, so detaching one to shrink it would leave a live, still-rendering element parented to nothing. |
| `enabled` | `bool`<br />read/write | Is the element active / interactive. Writing it enables or disables the element, reversibly. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `height` | `int`<br />read/write | Height in UI pixels. A negative height is refused. |
| `hovered` | `bool`<br />read-only | Is the cursor over the element, tested against its screen rect. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `name` | `string`<br />read-only | The name the layout file gives this element, or "" for the many that are unnamed. Only named elements can be found by `ui.element()`. |
| `screenHeight` | `int`<br />read-only | The element's height in physical pixels. |
| `screenWidth` | `int`<br />read-only | The element's width in physical pixels. |
| `screenX` | `int`<br />read-only | The element's x in PHYSICAL pixels - x above scaled by the game's own virtual->screen stretch. This is the one an overlay drawing over the element wants. |
| `screenY` | `int`<br />read-only | The element's y in physical pixels. |
| `selected` | `bool`<br />read-only | Is this button or checkbox selected. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |
| `width` | `int`<br />read/write | Width in UI pixels. A negative width is refused. |
| `x` | `int`<br />read/write | Screen x of the element's top-left, as rendered. Writing it moves the element and its children so that the rendered position lands on the value written. The engine recomputes rendered positions from the parent chain, so an element inside a scroll follows the scroll again the next time the scroll moves. |
| `y` | `int`<br />read/write | Screen y of the element's top-left. Same rules as `x`. |

## Methods

### child

```
UiElement.child(index: int) -> UiElement?
```

A child element by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. childCount - 1. |

**Returns** `UiElement?` — The child, or null when out of range.

### close

```
UiElement.close() -> bool
```

Close this scroll, as its seal button would. Only a STRATEGY SCROLL answers - `ui.element("trade_summary_scroll")`, not one of its children - because the seal gadget itself has no name to find. The close lands on the NEXT frame, the same deferral the campaign `close_scroll` command uses, so it is safe to call from a `ScrollOpened` handler. Closing a scroll can REINSTATE the one it evicted, so a scroll you did not close may open behind it - close from the top of the stack down, and re-test rather than assuming one pass is enough.

**Returns** `bool` — False when this is not an open strategy scroll, in which case nothing was closed.

### isValid

```
UiElement.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.

### press

```
UiElement.press() -> bool
```

Press the element, as a mouse click would. Goes through the element's real handlers - a button flips its selected state, fires the `ButtonPressed` trigger and runs its action - so it does what clicking does, minus the keyboard-focus and drag bookkeeping a real click also moves around. Only meaningful on things that respond to a click.

**Returns** `bool` — False when the element is not on screen and taking input, in which case nothing was pressed.
