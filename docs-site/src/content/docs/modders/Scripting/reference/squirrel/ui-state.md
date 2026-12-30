---
title: "UI.state"
description: "Per-widget state predicates - UI.state.hover(handle) -> bool, and pressed/focus/drag/disabled/open/checked/active."
slug: modders/scripting/reference/squirrel/ui-state
titleCaseHeadings: false
---

Per-widget state predicates - UI.state.hover(handle) -> bool, and pressed/focus/drag/disabled/open/checked/active.

## Functions

### active

```
UI.state.active() -> bool
```

Pressed or dragged (OR-alias).

**Returns** `bool` — True if active.

### checked

```
UI.state.checked() -> bool
```

On / checked.

**Returns** `bool` — True if checked.

### disabled

```
UI.state.disabled() -> bool
```

Not interactive (greyed).

**Returns** `bool` — True if disabled.

### drag

```
UI.state.drag() -> bool
```

Being dragged.

**Returns** `bool` — True if dragging.

### focus

```
UI.state.focus() -> bool
```

Holds keyboard focus.

**Returns** `bool` — True if focused.

### front

```
UI.state.front() -> bool
```

This widget's ROOT is the front / focused overlay window - the one that consumed the last press.

**Returns** `bool` — True if this widget's root is front.

### hover

```
UI.state.hover() -> bool
```

Cursor is over the widget this frame.

**Returns** `bool` — True if hovered.

### hoverTime

```
UI.state.hoverTime() -> float
```

SECONDS the cursor has been continuously over the widget; 0 when it is not (and 0 on the frame it arrives - pair it with UI.state.over to tell the two apart).

**Returns** `float` — Seconds hovered, 0 when not.

### open

```
UI.state.open() -> bool
```

Expanded / open.

**Returns** `bool` — True if open.

### over

```
UI.state.over() -> bool
```

The cursor is inside this widget's hit rect, ignoring occlusion, popups and the press latch.

**Returns** `bool` — True if the cursor is within the rect.

### pressed

```
UI.state.pressed() -> bool
```

A mouse button is held down on it.

**Returns** `bool` — True if pressed.

### userPlaced

```
UI.state.userPlaced() -> bool
```

The user has moved or resized this window by hand.

**Returns** `bool` — True once dragged or resized.
