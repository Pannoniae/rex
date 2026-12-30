---
title: "UI.mouse"
description: "Mouse state."
slug: modders/scripting/reference/squirrel/ui-mouse
titleCaseHeadings: false
---

Mouse state.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `left` | `int`<br />constant | Left button. |
| `middle` | `int`<br />constant | Middle button / wheel click. |
| `right` | `int`<br />constant | Right button. |
| `x1` | `int`<br />constant | Button 4. |
| `x2` | `int`<br />constant | Button 5. |

## Functions

### anyDown

```
UI.mouse.anyDown() -> bool
```

Any mouse button is held.

**Returns** `bool` — True while any button is down.

### capture

```
UI.mouse.capture()
```

Mark this frame as SqUi-owned so the game yields the click - call while the cursor is over a canvas hit region.

### captured

```
UI.mouse.captured() -> bool
```

The overlay owns this frame's mouse - hover, an in-progress press, or a capture() claim - so don't act on map clicks.

**Returns** `bool` — True if captured.

### captureWheel

```
UI.mouse.captureWheel()
```

Mark this frame's WHEEL as SqUi-owned so the campaign map stops zooming.

### clicked

```
UI.mouse.clicked() -> bool
```

Button went from up to down this frame; with repeat it fires again on the typematic tick while held.

**Returns** `bool` — True on the click.

### clickedCount

```
UI.mouse.clickedCount() -> int
```

Successive-click count for the press being held or just released - 1 single, 2 double, 3 triple - and 0 while the button is up, so a handler acting on the release still sees it. Leave withinSeconds off to use the player's own double-click speed, which is what the game itself tests against.

**Returns** `int` — Click count.

### cursor

```
UI.mouse.cursor() -> table
```

What the GAME's cursor is doing: its type (UI.CursorType) and the contextual mode it is showing (UI.CursorMode), so a script drawing its own pointer art can follow the same state.

**Returns** `table` — { type: int, mode: int, shown: bool }.

### cursorShow

```
UI.mouse.cursorShow()
```

Hide or show the game's cursor, for a widget that draws its own pointer.

### doubleClicked

```
UI.mouse.doubleClicked() -> bool
```

Second click of a double-click landed on THIS frame's press edge; clickedCount keeps answering 2 for the rest of that press.

**Returns** `bool` — True on the frame the second press lands.

### down

```
UI.mouse.down() -> bool
```

Button is being held.

**Returns** `bool` — True if held.

### dragDelta

```
UI.mouse.dragDelta() -> array
```

Movement [dx, dy] from the click point while dragging, or just released; [0, 0] until past the threshold.

**Returns** `array` — [dx, dy].

### dragging

```
UI.mouse.dragging() -> bool
```

Button is held and the cursor has moved past the threshold from the click point at least once.

**Returns** `bool` — True while dragging.

### dragReset

```
UI.mouse.dragReset()
```

Re-anchor the drag origin to the current cursor, so dragDelta counts from here.

### pos

```
UI.mouse.pos() -> array
```

Cursor as [x, y] in physical px.

**Returns** `array` — [x, y].

### released

```
UI.mouse.released() -> bool
```

Button went from down to up this frame.

**Returns** `bool` — True on the release.

### wheel

```
UI.mouse.wheel() -> int
```

This frame's wheel movement in NOTCHES, signed - positive scrolling up, 0 most frames.

**Returns** `int` — Wheel notches, +-1 per detent.

### wheelCaptured

```
UI.mouse.wheelCaptured() -> bool
```

The overlay owns this frame's wheel at the cursor - a captureWheel() claim, an item drawn inside UI.pushWheel, or a widget whose UI.wheelOpaque says so.

**Returns** `bool` — True if the wheel is captured.

### wheelH

```
UI.mouse.wheelH() -> int
```

This frame's HORIZONTAL wheel movement - a tilt wheel or a trackpad's sideways scroll - signed, positive to the right, in the same NOTCH units as wheel(): one detent is 1.

**Returns** `int` — Horizontal wheel notches, +-1 per detent.
