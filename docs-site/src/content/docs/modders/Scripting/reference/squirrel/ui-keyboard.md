---
title: "UI.keyboard"
description: "Keyboard state and shortcuts."
slug: modders/scripting/reference/squirrel/ui-keyboard
titleCaseHeadings: false
---

Keyboard state and shortcuts.

## Functions

### capture

```
UI.keyboard.capture()
```

Mark this frame as SqUi-owned for the keyboard, so the game's hotkeys stay out of it.

### captured

```
UI.keyboard.captured() -> bool
```

A SqUI text field, or a capture() claim, owns the keyboard - treat keys as text, not shortcuts.

**Returns** `bool` — True if captured.

### chord

```
UI.keyboard.chord() -> bool
```

Modifiers + key pressed this frame, e.g.

**Returns** `bool` — True on the chord.

### down

```
UI.keyboard.down() -> bool
```

Key is being held.

**Returns** `bool` — True if held.

### downDuration

```
UI.keyboard.downDuration() -> number
```

Seconds the key has been held: 0 on the press frame, -1 when up.

**Returns** `number` — Seconds held.

### gates

```
UI.keyboard.gates() -> string
```

Why a shortcut is or is not being dispatched right now. Developer builds only: absent when `scripting.devBuild` is false.

**Returns** `string` — inputLocked=.. squiCapture=.. squiFocus=.. captureHeld=.. shortcuts=.. keyEvents=.. graveEvents=.. lastKey=..

### mods

```
UI.keyboard.mods() -> int
```

The modifier bits held right now as a UI.Mod mask - one read instead of six down() checks.

**Returns** `int` — UI.Mod.ctrl | UI.Mod.shift | UI.Mod.alt bits.

### name

```
UI.keyboard.name() -> string
```

Readable name of a key, for showing a binding.

**Returns** `string` — Key name.

### pressed

```
UI.keyboard.pressed() -> bool
```

Key went from up to down this frame; with repeat it fires again on each typematic tick while held.

**Returns** `bool` — True on the press.

### pressedAmount

```
UI.keyboard.pressedAmount() -> int
```

How many repeat events the key produced this frame at a custom delay/rate, in seconds.

**Returns** `int` — Repeat count.

### released

```
UI.keyboard.released() -> bool
```

Key went from down to up this frame.

**Returns** `bool` — True on the release.

### shortcut

```
UI.keyboard.shortcut()
```

Handle a game keyboard shortcut by its function name ("show_console", "toggle_pause", ...).

### shortcuts

```
UI.keyboard.shortcuts() -> array
```

Every game shortcut registered right now, as "element/function keys=a,b disabled=0 element=1" rows.

**Returns** `array` — One string per registered shortcut.

### typed

```
UI.keyboard.typed() -> string
```

The characters actually typed this frame, UTF-8 and KEYBOARD-LAYOUT CORRECT - they come from the OS (WM_CHAR), not from translating keycodes, so AltGr, dead keys and every non-US layout produce what the user pressed.

**Returns** `string` — This frame's characters, UTF-8; "" when nothing was typed.

### typing

```
UI.keyboard.typing() -> bool
```

A SqUI text field holds focus and is really consuming keys.

**Returns** `bool` — True while a field is being typed into.
