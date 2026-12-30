---
title: "ui.events"
description: "Event messages: the icons that fall down the left edge of the screen and the scroll one of them opens."
slug: modders/scripting/reference/squirrel/ui-events
titleCaseHeadings: false
---

Event messages: the icons that fall down the left edge of the screen and the scroll one of them opens.

Everything here is in PHYSICAL SCREEN PIXELS - the engine keeps the stack in its own 1024x768 space and the conversion happens at this boundary.

To be told when one arrives, handle the `onIncomingMessage` event; it already fires, in both games, at the moment an icon is released from the queue and starts falling. It carries the faction and the event name but no id, so read the stack with `list()` to pick up what actually arrived.

## Functions

### accept

```
ui.events.accept(id: int) -> bool
```

Answer yes, then close - the engine's own one-shot, so it cannot be double-counted and everything downstream sees what the native button would have sent. An offer withdrawn since it was raised (its owner gone) closes without effect, as under the native button - true says the message was answered, not that anything took the answer.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone or the message asks nothing.

### anyOpen

```
ui.events.anyOpen() -> bool
```

Whether any message's scroll is up.

**Returns** `bool`

### at

```
ui.events.at() -> table?
```

One message by id, in the same shape list() gives.

**Returns** `table?` — Null once the message has gone.

### body

```
ui.events.body() -> array
```

The message's body as typed rows - what a script needs to draw the scroll itself. Each row is { family, text, image, justify, font, height, width, r, g, b, a, depth, children, columns, accept, cells }, and `family` is an Enum.MessageRow.

A `group` row owns the next `children` rows, which carry depth 1. A `grid` row carries `columns` and its `cells` in row order. A `button` row is the only one where drawing is not enough - see accept and decline.

Check `bodyDrawable` FIRST. A message carrying any `native` row holds an engine-owned widget that cannot be reproduced, and drawing the rest leaves a hole where a card or a button belongs.

Medieval only. Rome keeps flattened layout fields rather than a row chain, so every Rome message answers an empty array.

**Returns** `array` — One table per row; empty when the body cannot be described.

### bodyDrawable

```
ui.events.bodyDrawable(id: int) -> bool
```

Could a script draw this whole message? False when any row is `native`, and false when nothing described the body at all - which is every message in Rome. The gate to check before suppressing the native panel for a message.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool`

### clear

```
ui.events.clear() -> bool
```

Empty the stack, including anything saved for after a battle - the console's clear_messages. There is no engine path that empties it without closing and reopening the handler, so that is what this does.

**Returns** `bool` — False when the handler is not open.

### close

```
ui.events.close(id: int) -> bool
```

Minimise a message back to its icon. The message itself stays on the stack.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone or it is already shut.

### closeCurrent

```
ui.events.closeCurrent() -> bool
```

Minimise whichever message is open, remembering it for reopenLast.

**Returns** `bool` — False when none is open.

### count

```
ui.events.count() -> int
```

How many messages are on the stack.

**Returns** `int`

### decline

```
ui.events.decline(id: int) -> bool
```

Answer no, then close. Same one-shot as accept.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone or the message asks nothing.

### dismiss

```
ui.events.dismiss(id: int) -> bool
```

Throw a message away - what right-clicking its icon does. It fades out and frees itself.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone, or the message needs an answer and so cannot be dismissed at all.

### display

```
ui.events.display(messageId: string) -> bool
```

Raise one of the mod's own messages out of text/custom_messages.txt by id - the console's display_message. It reads `<id>` for the title, `<id>_body` and `<id>_image`.

To raise one with strings the script made up rather than looked up, use campaign.historicEvent.

| Parameter | Type | Description |
| --- | --- | --- |
| `messageId` | `string` |  |

**Returns** `bool` — False when the file or the id is missing.

### hidden

```
ui.events.hidden() -> bool
```

Whether the engine's hide_messages is on.

**Returns** `bool`

### hiddenSet

```
ui.events.hiddenSet(on: bool) -> bool
```

The engine's own hide_messages, exposed as it is.

NOT the way to build a script hud. It works by dropping the messages out of focus, which also stops them updating: while hidden they never age, never expire and pile up until it is turned back off. Use nativeIconsSet for a takeover.

| Parameter | Type | Description |
| --- | --- | --- |
| `on` | `bool` |  |

**Returns** `bool` — Always true.

### iconSprite

```
ui.events.iconSprite(kind: int, read: bool) -> int
```

The shared-page sprite a message kind falls with - the same art the native picks.

Feed it to `::UI.loadSpriteById(id, ::UI.PAGE_SHARED)`. It is an INDEX, not a name, deliberately: a mod that reorders the shared sheet re-resolves the index at load, so a script drawing from this follows the mod where a hardcoded name list would go stale.

| Parameter | Type | Description |
| --- | --- | --- |
| `kind` | `int` | An Enum.MessageKind value - what list() reports as `kind`. |
| `read` | `bool` | The read icon rather than the unread one. |

**Returns** `int` — A sprite index, or -1 for a kind this game does not have.

### list

```
ui.events.list() -> array
```

Every message on the stack, base first, as a table each:
`id` the handle the rest of this table takes, stable while the message lives and never reused.
`kind` an Enum.MessageKind - which icon it falls with.
`event` its descr_event_enums.txt name.
`title` the heading line; this is what the native shows as the icon's tooltip.
`body` the text rows, joined with newlines. Best effort - a message whose body is pictures and buttons reads empty.
`image` the event picture's filename, or empty.
`movie` the video's filename, or empty. Medieval only - Rome has no movie event at all, so every Rome message reports empty.
`alpha` 0-255, ramping up over the icon's five-second fade-in.
`unread`, `needsInput`, `important`, `open`.
`x`, `y`, `width`, `height` the icon's rect in screen pixels.
`hasPosition`, `tileX`, `tileY` where zoomTo would go.

**Returns** `array` — One table per message; empty when nothing is up.

### markRead

```
ui.events.markRead(id: int, read: bool) -> bool
```

Swap a message between its read and unread icon, and stop it flashing.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |
| `read` | `bool` |  |

**Returns** `bool` — False when the id is gone or it is already in that state.

### nativeIcons

```
ui.events.nativeIcons() -> bool
```

Whether the engine is drawing the falling icons.

**Returns** `bool`

### nativeIconsSet

```
ui.events.nativeIconsSet(on: bool) -> bool
```

Turn the engine's own icons off so a script can draw the stack itself. Covers drawing AND the mouse together - a suppressed icon is not there to click, so whoever draws it owns clicking it, through open/dismiss/zoomTo.

TIMING IS UNCHANGED: messages still arrive, still age, still expire, still auto-open when they want input and still count. That is what makes this the lever to build on rather than hiddenSet.

| Parameter | Type | Description |
| --- | --- | --- |
| `on` | `bool` |  |

**Returns** `bool` — Always true.

### nativePanel

```
ui.events.nativePanel() -> bool
```

Whether the engine is drawing the opened message scroll.

**Returns** `bool`

### nativePanelSet

```
ui.events.nativePanelSet(on: bool) -> bool
```

The same gate for the scroll a message opens. Separate from the icons because the two get taken over at different times: the scroll is a full dialog with buttons, a picture and a scrolling body, and until a script draws one of its own, turning this off leaves the player no way to read anything.

| Parameter | Type | Description |
| --- | --- | --- |
| `on` | `bool` |  |

**Returns** `bool` — Always true.

### needsAnswer

```
ui.events.needsAnswer(id: int) -> bool
```

Does this message ask a question rather than just report one? An adoption, a betrothal, a mission offer.

It matters because such a message is built with NO SEAL - answering it is the only way to dismiss it, and `dismiss` refuses. A script drawing its own scroll for one of these must give the player accept and decline, or trap them.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — True when the message has accept and decline buttons.

### open

```
ui.events.open(id: int) -> bool
```

Raise a message's scroll - what left-clicking its icon does, including stashing any scroll it displaces and marking it read.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone or it is already open.

### openNextNeedingInput

```
ui.events.openNextNeedingInput() -> bool
```

Open the first unread message that needs an answer or is marked important - what the game does when the player tries to end a turn with one waiting.

**Returns** `bool` — True only when one actually opened - false when a scroll is already up, when nothing is waiting, or when the handler is shut.

### playFullscreen

```
ui.events.playFullscreen(moviePath: string, skippable: bool) -> bool
```

Play a movie fullscreen and return to what was on screen when it ends - the cutscene path. Works in BOTH games.

This hands the whole screen to the movie player; nothing else runs until the clip finishes or the player skips it. It is not a way to put a video on top of the game - there is no such way today.

| Parameter | Type | Description |
| --- | --- | --- |
| `moviePath` | `string` | Medieval resolves this under data/fmv; Rome wants the full data-rooted path. |
| `skippable` | `bool` | Whether a keypress ends it early. |

**Returns** `bool` — False when the path is empty or a movie is already playing. Refused (false, logged) unless the campaign map or the frontend is on screen - leaving a battle would close it - and whenever a network game is open.

### postMovie

```
ui.events.postMovie(title: string, body: string, moviePath: string, tileX: int, tileY: int) -> bool
```

Raise a movie event message - a scroll that plays a video instead of showing a picture.

MEDIEVAL ONLY. Rome has no movie event of any kind, so this answers false there and does nothing.

The path is relative to data/fmv. The engine looks for a modern sibling first, so `event/black_death.bik` plays `event/black_death.mp4` when one is sitting next to it.

| Parameter | Type | Description |
| --- | --- | --- |
| `title` | `string` |  |
| `body` | `string` |  |
| `moviePath` | `string` | Relative to data/fmv. |
| `tileX` | `int` | Map tile to offer a zoom-to for; pass -1 for none. |
| `tileY` | `int` |  |

**Returns** `bool` — False in Rome, when the path is empty, or while the handler is shut.

### reopenLast

```
ui.events.reopenLast() -> bool
```

Reopen the message closeCurrent put away.

**Returns** `bool` — True only when one actually came back - false when a message is already open, or nothing was put away.

### stackBase

```
ui.events.stackBase() -> int
```

The y the stack settles on: the bottom of the lowest icon.

**Returns** `int` — Screen pixels from the top.

### stackBaseSet

```
ui.events.stackBaseSet(y: int) -> bool
```

Move where the stack settles. The engine resets this from the native HUD's height every time the campaign UI opens or the window resizes, so a script hud has to push its own after both - setting it once at startup will not hold.

| Parameter | Type | Description |
| --- | --- | --- |
| `y` | `int` | Screen pixels from the top. |

**Returns** `bool` — False when y is negative.

### test

```
ui.events.test(eventName: string) -> bool
```

Raise a canned example of an event by its descr_event_enums.txt name - the console's test_message.

| Parameter | Type | Description |
| --- | --- | --- |
| `eventName` | `string` | For example settlement_captured. |

**Returns** `bool` — False for an unknown name, an event the game has no test for, or while the handler is shut.

### zoomTo

```
ui.events.zoomTo(id: int) -> bool
```

Send the camera to where the message happened and close it, exactly as its zoom-to button does - including the disaster effect, if it has one.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` |  |

**Returns** `bool` — False when the id is gone or hasPosition is false.
