---
title: "UI"
description: "Overlay UI for the main menu, campaign map and battle."
slug: modders/scripting/reference/squirrel/ui-namespace-0_1
titleCaseHeadings: false
---

Overlay UI for the main menu, campaign map and battle.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `PAGE_BATTLE` | `int`<br />constant | Battle UI sprite page. |
| `PAGE_RADAR` | `int`<br />constant | Radar sprite page. |
| `PAGE_SHARED` | `int`<br />constant | Shared UI sprite page - the one that is loaded in every context, and where faction logos live. |
| `PAGE_STRATEGY` | `int`<br />constant | Strategy-map sprite page. |

## Functions

### addChild

```
UI.addChild()
```

Put a widget inside a container (window / panel / collapse / tabs), which owns and lays it out.

### align

```
UI.align()
```

Flex: cross-axis alignment of a child - 0 start, 1 centre, 2 end, 3 stretch (default = fill).

### alive

```
UI.alive() -> bool
```

Does this handle still name a live widget? False for a handle whose widget was destroyed or cleared, and for one that never existed.

**Returns** `bool` — True if the handle still resolves.

### alphaHit

```
UI.alphaHit()
```

Make a widget hit-test against its image's opaque pixels instead of its rect, so a round button ignores clicks in its transparent corners.

### beginGroup

```
UI.beginGroup() -> int
```

Everything created until endGroup() shares one group id, so the run can be hit-tested as a single rect with groupRect.

**Returns** `int` — The group's widget handle.

### beginTooltip

```
UI.beginTooltip() -> int
```

Open a tooltip BODY on a widget (or on a rect armed by UI.tooltipAt, which ignores the handle) and make it the current parent: every widget created until UI.endTooltip lands inside it, and the box is sized to what they occupy.

**Returns** `int` — The tooltip body's widget handle, 0 = refused.

### behavioursClear

```
UI.behavioursClear()
```

Detach every behaviour from a widget - the undo for makeDraggable / makeResizable.

### bind

```
UI.bind()
```

Two-way bind a widget to a slot in a container: pass a table (or array, or class) and a key.

### blurTarget

```
UI.blurTarget()
```

Canvas: blur dst in place, using tmp (same size) as scratch.

### bullet

```
UI.bullet() -> int
```

Create a dot + text Bullet (a list item); returns its handle.

**Returns** `int` — Widget handle.

### button

```
UI.button() -> int
```

Create a Button as a root widget; returns its handle.

**Returns** `int` — Widget handle.

### buttonArrow

```
UI.buttonArrow()
```

Make a button draw a chevron INSTEAD of its text - UI.Dir.left / right / up / down (ImGui's ArrowButton, as a property rather than its own call).

### buttonClick

```
UI.buttonClick()
```

Set the button's click handler.

### buttonSmall

```
UI.buttonSmall() -> int
```

Create a Button with zero VERTICAL padding, so it sits inline in a row of text (ImGui's SmallButton).

**Returns** `int` — Widget handle.

### canvas

```
UI.canvas() -> int
```

Create a Canvas. A string first argument is its stable id; the legacy canvas(w, h, x, y) form remains supported.

**Returns** `int` — Widget handle.

### canvasDraw

```
UI.canvasDraw()
```

Compatibility alias for UI.onDraw, retained for scripts written against the original Canvas API.

### captureBegin

```
UI.captureBegin() -> any
```

Canvas: redirect the following d* draws into a scoped capture (off the screen batch) until captureToTarget().

**Returns** `any` — Whatever the body function returned - null in the raw form.

### captureToTarget

```
UI.captureToTarget()
```

Canvas: flush the captured draws into the target (cleared) and resume the screen batch.

### checkbox

```
UI.checkbox() -> int
```

Create a Checkbox as a root widget; returns its handle.

**Returns** `int` — Widget handle.

### checkboxChange

```
UI.checkboxChange()
```

State-change handler; receives the int value.

### checkboxTristate

```
UI.checkboxTristate()
```

Click cycles through the indeterminate state.

### checkboxValue

```
UI.checkboxValue()
```

Set state: 0 off, 1 on, 2 indeterminate.

### checkboxValueGet

```
UI.checkboxValueGet() -> int
```

Read state.

**Returns** `int` — 0 off, 1 on, 2 indeterminate.

### childCount

```
UI.childCount() -> int
```

Inspector: number of child widgets under a handle.

**Returns** `int` — Child count.

### childHandle

```
UI.childHandle() -> int
```

Inspector: handle of the index-th child (0 = none).

**Returns** `int` — Widget handle.

### clear

```
UI.clear() -> bool
```

Destroys a widget and everything under it. With no label, destroys every widget in the world.

**Returns** `bool` — True when something was cleared: always for the whole world, and for a label when it matched.

### clickStratItem

```
UI.clickStratItem()
```

Click whatever the tile holds - settlement, fort or character, in the map's own priority order.

### clipRect

```
UI.clipRect() -> array
```

The innermost UI.pushClip as [x, y, w, h] in draw space, or null when nothing is pushed.

**Returns** `array` — [x, y, w, h], or null.

### collapse

```
UI.collapse() -> int
```

Create a Collapse (header toggles its children, auto-sizes its height); returns its handle.

**Returns** `int` — Widget handle.

### collapseChange

```
UI.collapseChange()
```

Toggle handler; receives 1 open / 0 closed.

### collapseOnClose

```
UI.collapseOnClose()
```

Handler for the TreeFlag.closable close box, mirroring windowOnClose: it fires BEFORE the box destroys the header and its children.

### collapseOpen

```
UI.collapseOpen()
```

Set expanded / collapsed.

### collapseOpenGet

```
UI.collapseOpenGet() -> bool
```

Read expanded state.

**Returns** `bool` — Open or closed.

### configure

```
UI.configure()
```

Apply a table of props at once.

### consoleComplete

```
UI.consoleComplete() -> array|null
```

Complete the dev-console command name at the caret. Returns [replacement, choices], where choices is a newline-separated string for an ambiguous match, or null when nothing matches.

**Returns** `array|null` — [replacement, choices], or null when nothing matches.

### constraints

```
UI.constraints()
```

Limit a widget's size.

### contentRect

```
UI.contentRect() -> array
```

A container's laid-out body as [x, y, w, h]: padding applied and the visible scroll bars taken off, in screen px, or in the units you authored with when authored is true - the same flag UI.widgetRectGet takes. With frame true the border the container's own 9-slice art draws comes off as well, so you get the box INSIDE the art however the padding metrics are set - and 0 padding gives you exactly that box.

**Returns** `array` — [x, y, w, h], or null.

### contentSize

```
UI.contentSize()
```

Declare a scrollable extent for a window, panel or scroll viewport - the body scrolls to at least this even where nothing has been added yet.

### contentSizeGet

```
UI.contentSizeGet() -> array
```

The scrollable extent actually in force as [w, h] - the measured content, floored by contentSize.

**Returns** `array` — [w, h], or null.

### context

```
UI.context() -> int
```

Which UI surface is live right now, as ONE Enum.UiContext BIT. Test with `&` so a gate can accept a group and not have to change when a stage is added: `context() & UiContext.battleLive` covers deployment and the battle proper, `& campaignLive` covers the player's turn and an AI one, `& noGame` covers the frontend, a loading bar and a handler cross-fade. The stages are ordered most-restrictive-first, so exactly one single-stage bit is ever set.

**Returns** `int` — One Enum.UiContext bit.

### contextMenu

```
UI.contextMenu()
```

Right-click on `target` opens `popup` at the cursor.

### contrastText

```
UI.contrastText() -> array
```

Readable ink colour for a background: dark on light, light on dark (luma threshold).

**Returns** `array` — [r,g,b].

### createTarget

```
UI.createTarget() -> int
```

Create an unnamed offscreen render target (RGBA8); returns a handle (0 = failed).

**Returns** `int` — Target handle, or 0.

### cursorOverGameUi

```
UI.cursorOverGameUi()
```

True when the cursor is over a real game UI element (panel), not the map.

### debug

```
UI.debug()
```

Turn on the render debug overlay: UI.debug(UI.Debug.rects, UI.Debug.hover); UI.debug(0) turns it off.

### debugGet

```
UI.debugGet() -> int
```

The active overlay flags.

**Returns** `int` — UI.Debug.* bitmask; 0 = off.

### destroy

```
UI.destroy()
```

Destroy a widget and its subtree: its callbacks and binds are dropped and every handle in it stops resolving.

### destroyTarget

```
UI.destroyTarget()
```

Free a render target's video memory now.

### dialogRects

```
UI.dialogRects()
```

Screen rects [x,y,w,h] (physical px) of the open game dialog panels (scrolls/menus).

### dpiScale

```
UI.dpiScale() -> float
```

The uniform autoscale factor in force: screen height / UI.Metric.refHeight, snapped to UI.Metric.scaleSnap percent (1080p 1.0, 1440p 1.25, 4K 2.0 with the defaults).

**Returns** `float` — The factor, never 0; 1.0 when the screen matches refHeight.

### drawCard

```
UI.drawCard()
```

Canvas: draw a construction (kind 0) or training (kind 1) card by its resource path.

### drawCircle

```
UI.drawCircle()
```

Canvas: filled circle.

### drawImageNine

```
UI.drawImageNine()
```

Draw nine images as one frame filling x,y,w,h.

### drawImageSliced

```
UI.drawImageSliced()
```

Draw one image as a 9-slice frame filling x,y,w,h, tinted r,g,b,a.

### drawLine

```
UI.drawLine()
```

Canvas: line segment.

### drawRadial

```
UI.drawRadial()
```

Canvas: radial gradient disc, inner colour -> outer colour (outer alpha 0 = glow).

### drawRect

```
UI.drawRect()
```

Canvas: filled rectangle.

### drawRoundedGradient

```
UI.drawRoundedGradient()
```

Canvas: a rounded rectangle with a vertical top->bottom colour gradient.

### drawRoundedRect

```
UI.drawRoundedRect()
```

Canvas: an anti-aliased rounded rectangle.

### drawSdfTarget

```
UI.drawSdfTarget()
```

Draw a distance-field target as crisp, scalable text, tinted r,g,b,a.

### drawTarget

```
UI.drawTarget()
```

Canvas: composite a target back onto the screen, tinted r,g,b,a - a is the whole group's opacity, so overlaps don't double up.

### drawText

```
UI.drawText()
```

Canvas: text at an absolute x,y.

### drawTriangle

```
UI.drawTriangle()
```

Canvas: filled triangle.

### dummy

```
UI.dummy() -> array
```

Reserve a w x h box at the cursor and return its [x, y].

**Returns** `array` — [x, y] top-left of the reserved box.

### enabled

```
UI.enabled() -> bool
```

Effective enabled state (self AND ancestors).

**Returns** `bool` — True if interactive.

### endGroup

```
UI.endGroup() -> int
```

Close the group opened by beginGroup(); returns the closed group's handle, so a group can be created and kept in one expression.

**Returns** `int` — The closed group's handle (0 if none was open).

### endTooltip

```
UI.endTooltip()
```

Close the most recent beginTooltip scope; widgets made after it go back to the enclosing window or panel.

### eval

```
UI.eval() -> string
```

Run `code` on a backend: "squirrel" (captures print), "lua", "console" (dev-console command, output only on error) or "campaign" (campaign-script text added to the running campaign). The script backends obey the dev console's own gates: refused under the hotseat console lock until an administrator logs on, and whenever a network game is open.

**Returns** `string` — Output or error text; "refused - &lt;reason>" when a gate refused it.

### flexGrow

```
UI.flexGrow()
```

Flex: main-axis grow weight for a child in a vstack/hstack container (panel/window/modal).

### focusedWidget

```
UI.focusedWidget() -> int
```

Handle of the widget holding keyboard focus, 0 when none.

**Returns** `int` — Widget handle, or 0.

### fontInfo

```
UI.fontInfo() -> table
```

Face facts in PHYSICAL px: em, ascent, descent, lineHeight, resizes, sdf, plus the resolved id and name.

**Returns** `table` — { id, name, em, ascent, descent, lineHeight, resizes, sdf }, or null.

### fonts

```
UI.fonts() -> array
```

Every GAME font UI.drawText / UI.textSize / UI.pushFont accept, as [{ id, name }] rows - so a script can list the faces instead of guessing a name and silently getting Verdana Medium back.

**Returns** `array` — [{ id: int, name: string }] in font-id order.

### frameHeight

```
UI.frameHeight() -> int
```

Row height of a framed widget in the live style scope: text height + 2 x UI.Metric.padY, plus UI.Metric.gap when withSpacing.

**Returns** `int` — px.

### frontWindow

```
UI.frontWindow() -> int
```

Handle of the FRONT overlay root - the one that consumed the last press - or 0 once a press lands outside every root.

**Returns** `int` — The front root's handle, or 0.

### gamePanelCount

```
UI.gamePanelCount()
```

How many panel slots the game currently holds.

### gamePanelHeld

```
UI.gamePanelHeld()
```

Is this window's request actually occupying its slot right now.

### gamePanelsClose

```
UI.gamePanelsClose()
```

Close the open GAME panels (scrolls) the way opening a scroll of your own would - this is the engine's left/right slot discipline, not a hide.

### gamePanelSide

```
UI.gamePanelSide()
```

Which panel slot the game currently occupies: -1 none, 0 left, 1 right, 2 both (a centre dialog holds each side).

### gamePanelsRestore

```
UI.gamePanelsRestore()
```

Reopen whatever UI.gamePanelsClose(true) put aside.

### gamePanelWindow

```
UI.gamePanelWindow()
```

Make an overlay window a real occupant of one of the game's panel slots, once, for the rest of its life.

### gamePanelWindowGet

```
UI.gamePanelWindowGet()
```

Is this window marked as a game panel by UI.gamePanelWindow.

### getStyle

```
UI.getStyle() -> array|int|null
```

Read one style token back.

**Returns** `array|int|null` — [r,g,b,a] for colour/surface, int for metric/font/cap, null for an invalid colour token.

### getWidgetStyle

```
UI.getWidgetStyle() -> array|int|null
```

Read a widget's effective value for a style token - its own override if it has one, else what it inherits.

**Returns** `array|int|null` — The resolved value, or null for a bad handle / colour token.

### grabBackdrop

```
UI.grabBackdrop()
```

Canvas: copy the screen region (x,y,w,h) behind the UI into target - the scene and earlier UI, not this frame's own draws.

### groupRect

```
UI.groupRect() -> array
```

Bounding rect [x, y, w, h] of everything in a group, in screen px; w/h are 0 when it has no members.

**Returns** `array` — [x, y, w, h].

### hitRect

```
UI.hitRect() -> table
```

An invisible button, for content you draw yourself.

**Returns** `table` — { hovered, held, clicked, x, y, w, h, heldRight, clickedRight, heldMiddle, clickedMiddle }.

### hoverRect

```
UI.hoverRect() -> table
```

hitRect that does not take part in the press: the same rect, the same table, but it neither claims the mouse nor owns a press, so the game still sees the click and a real button under it keeps its own.

**Returns** `table` — { hovered, held, clicked, x, y, w, h, heldRight, clickedRight, heldMiddle, clickedMiddle }.

### hoverTile

```
UI.hoverTile()
```

Point the cursor's map pick at a tile, so the cursor icon reads as if the player were pointing at it (attack / move / select).

### image

```
UI.image() -> int
```

A picture. Give it a label and it is a widget - parent it, style it, hide it - found again by that label every frame, and sized from the art unless you give w,h. Leave the label off and the first argument is the image itself, painted for this frame only.

**Returns** `int` — Widget handle, or 0 for the unlabelled form.

### imageButton

```
UI.imageButton() -> table
```

A button that wears an image and nothing else - no fill, no frame. Takes a label, and sizes itself from the art unless you give w,h.

**Returns** `table` — { handle, hovered, held, clicked, x, y, w, h, heldRight, clickedRight, heldMiddle, clickedMiddle } - x,y,w,h in the units you passed in, as UI.hitRect reports them.

### imageFromTexture

```
UI.imageFromTexture() -> table
```

Adopt a texture the ENGINE owns - battle.radarTexture is the one this exists for - as a drawable image, in the same { img, w, h } shape loadTexture returns. The engine keeps the pixels; nothing here opens or frees them, so a handle that goes stale simply stops drawing and the script adopts the new one (watch battle.radarGeneration).

**Returns** `table` — { img, w, h, x, y } - img 0 = the handle was not a live texture.

### imageHitTest

```
UI.imageHitTest() -> bool
```

Does (mx, my) land on a non-transparent pixel of the image drawn into x,y,w,h? img is a loadTexture / loadSprite / loadSpriteById TABLE or its bare .img handle.

**Returns** `bool` — True when the pixel under the point is opaque.

### imageHover

```
UI.imageHover() -> table
```

Is the cursor on the picture an imageButton drawn at x,y,w,h would answer over? Same table as UI.hoverRect.

**Returns** `table` — { hovered, held, clicked, x, y, w, h, heldRight, clickedRight, heldMiddle, clickedMiddle }.

### imageSet

```
UI.imageSet()
```

Give a widget its picture from a loaded image - the loadTexture / loadSprite / loadSpriteById TABLE or its bare .img handle - optionally tinted. An array of nine makes it a nine-part frame.

### imageSize

```
UI.imageSize() -> array|null
```

Natural size of a loaded image as [w, h] in source pixels, or null if the handle is bad or its page has not loaded yet.

**Returns** `array|null` — [w, h], or null when the handle is bad or its page is not loaded.

### imageSlice

```
UI.imageSlice()
```

Nine-slice the picture: the four numbers are where the corners end, in pixels of the source. All zero puts it back to stretching.

### input

```
UI.input() -> int
```

Create a single-line text field; returns its handle.

**Returns** `int` — Widget handle.

### inputChange

```
UI.inputChange()
```

Edit handler; receives the full text string after every change.

### inputComplete

```
UI.inputComplete()
```

Tab calls fn(text, caret) with the current line and the caret's byte offset, and the string it returns replaces the whole line, caret at the end; return anything else to leave it alone. Pass null to turn completion off.

### inputFilter

```
UI.inputFilter()
```

Per-character filter for a field or editor: fn(char) is called with one character and returns what to store - the character itself, a replacement (which may be longer), or "" to drop it.

### inputFocus

```
UI.inputFocus()
```

Programmatically grab (true) or release (false) keyboard focus.

### inputHistory

```
UI.inputHistory()
```

Up / Down call fn(dir) - -1 for up (older), +1 for down - and the string it returns replaces the whole line, caret at the end; return anything else to leave the line alone.

### inputLabel

```
UI.inputLabel()
```

Set the trailing label on a text field or editor - drawn AFTER the box, the way ImGui labels a widget, and carved out of the widget's own width rather than added to it.

### inputMaxLength

```
UI.inputMaxLength()
```

Cap what the USER can put in a field or editor, paste included; 0 = uncapped.

### inputMultiline

```
UI.inputMultiline() -> int
```

Create a multi-line text editor; returns its handle.

**Returns** `int` — Widget handle.

### inputMultilineChange

```
UI.inputMultilineChange()
```

Edit handler; receives the full text after every change.

### inputMultilineClear

```
UI.inputMultilineClear()
```

Empty the editor.

### inputMultilineFocus

```
UI.inputMultilineFocus()
```

Programmatically grab/release keyboard focus.

### inputMultilineHistory

```
UI.inputMultilineHistory()
```

Give the editor a recall list, newest LAST, and it owns the walk: Up steps back, Down steps forward, both stop at the ends, and coming back out of the top restores what was half-typed. On a multi-line editor the keys only recall where line movement has nowhere left to go, so normal editing still works. Pass an empty array to turn it off. This is the only way to do it - while a field holds focus, script key reads go quiet, so the editor has to own the keys.

### inputMultilinePlaceholder

```
UI.inputMultilinePlaceholder()
```

The greyed hint drawn while the editor is empty, as inputPlaceholder gives the single-line field.

### inputMultilineReadOnly

```
UI.inputMultilineReadOnly()
```

Disable editing; text stays selectable and copyable.

### inputMultilineSubmit

```
UI.inputMultilineSubmit()
```

Enter handler; fires when UI.InputFlag.ctrlEnterNewline makes Enter submit.

### inputMultilineTextGet

```
UI.inputMultilineTextGet() -> string
```

Read the current text.

**Returns** `string` — Current text.

### inputPlaceholder

```
UI.inputPlaceholder()
```

Set the greyed placeholder shown while empty.

### inputReadOnly

```
UI.inputReadOnly()
```

Make the field non-editable (a display line).

### inputSubmit

```
UI.inputSubmit()
```

Enter-key handler; receives the text string.

### inputTextGet

```
UI.inputTextGet() -> string
```

Read the field's current text.

**Returns** `string` — Current text.

### label

```
UI.label() -> int
```

Create a single-line text widget and return its handle - the retained twin of UI.text, and the name that form of UI.text now lives under.

**Returns** `int` — Widget handle.

### labelVal

```
UI.labelVal() -> int
```

Create a label-left / value-right row; returns its handle.

**Returns** `int` — Widget handle.

### labelValLabel

```
UI.labelValLabel()
```

Left label text.

### labelValValue

```
UI.labelValValue()
```

Right value text.

### labelWrapped

```
UI.labelWrapped() -> int
```

Create a wrapped-paragraph widget and return its handle - the retained twin of UI.textWrapped.

**Returns** `int` — Widget handle.

### layoutAt

```
UI.layoutAt()
```

Move the immediate-mode layout cursor to an origin (a window/child body, or any point).

### layoutAvail

```
UI.layoutAvail() -> array
```

Space left from the immediate cursor to the edge of its box, as [w, h] - ImGui's GetContentRegionAvail, so it SHRINKS as UI.dummy() reserves items.

**Returns** `array` — [w, h] in physical px, never negative.

### layoutCursor

```
UI.layoutCursor() -> array
```

The immediate cursor as [x, y] in the space draws take - where the next UI.dummy() would land.

**Returns** `array` — [x, y] in physical px.

### layoutStart

```
UI.layoutStart() -> array
```

The origin layoutAt set, as [x, y] - the row-start x every UI.sameLine(offset) measures from.

**Returns** `array` — [x, y] in physical px.

### layoutTo

```
UI.layoutTo()
```

Move the immediate cursor.

### letterbox

```
UI.letterbox()
```

Height in physical px of ONE cinematic bar, top and bottom alike, or 0 when movie mode is off. Inset a hud by this much rather than hiding it outright.

### link

```
UI.link() -> int
```

Create a clickable underlined text Link; returns its handle.

**Returns** `int` — Widget handle.

### linkClick

```
UI.linkClick()
```

Click handler.

### linkUnderline

```
UI.linkUnderline()
```

Draw the underline (default on).

### listBox

```
UI.listBox() -> int
```

Create an always-open list box: a framed list of rows in the flow, no dropdown box and no caret.

**Returns** `int` — Widget handle.

### load

```
UI.load()
```

Read a loose .nut file (path relative to CWD, like --script.run) and run it in this VM.

### loadFont

```
UI.loadFont() -> int
```

Import a vector font (.ttf/.otf); returns a font handle usable in drawText / textSize, pushFont and sdfBake.

**Returns** `int` — Font handle; 0 only for an empty path or a dead device.

### loadSprite

```
UI.loadSprite() -> table
```

Load an engine sprite by name from a page (UI.PAGE_*); returns { img, w, h } as loadTexture does, and is taken whole by every entry point that wants an image (or pass .img).

**Returns** `table` — { img, w, h, x, y }.

### loadSpriteById

```
UI.loadSpriteById() -> table
```

Load an engine sprite by index (faction logos etc.; id from Faction.smallLogoId / logoId) from a page; returns { img, w, h } as loadTexture does, and is taken whole wherever an image is wanted (or pass .img).

**Returns** `table` — { img, w, h, x, y }.

### loadSpriteSet

```
UI.loadSpriteSet() -> array
```

Load several sprites from one page and return their HANDLES as an array - the shape drawImageNine and setSurfaceNine want, so a nine-patch is one call instead of nine.

**Returns** `array` — Image handles, one per name, 0 for a name that did not load.

### loadTexture

```
UI.loadTexture() -> table
```

Load an image from a texture file - DDS, TGA, PNG, JPEG, BMP, GIF or TIFF; returns { img, w, h } (x and y are aliases of w and h).

**Returns** `table` — { img, w, h, x, y } - img 0 = failed, w/h 0 = size not resolved yet.

### lower

```
UI.lower()
```

Send a root widget to the BACK of the z-order - the mirror of UI.raise.

### makeDraggable

```
UI.makeDraggable()
```

Attach a drag behaviour to any widget: grabH 0 = drag by the whole rect, >0 = only the top grabH px (a title strip).

### makeResizable

```
UI.makeResizable()
```

Attach a resize behaviour to any widget.

### menu

```
UI.menu() -> int
```

A bar entry, or a nested submenu when it is created inside another menu.

**Returns** `int` — Widget handle.

### menuBar

```
UI.menuBar() -> int
```

A bar strip of menus.

**Returns** `int` — Widget handle.

### menuBody

```
UI.menuBody() -> int
```

The handle of the popup a menu keeps its items in - what UI.setParent or UI.addChild want if you are re-filling a menu later.

**Returns** `int` — Popup handle, 0 if the handle is not a menu.

### menuItem

```
UI.menuItem() -> int
```

An item row with a right-aligned shortcut column.

**Returns** `int` — Widget handle.

### menuItemCheckable

```
UI.menuItemCheckable()
```

Turn the check column on or off without setting a state.

### menuItemChecked

```
UI.menuItemChecked()
```

Show a check mark (MenuItem's `selected`).

### menuItemCheckedGet

```
UI.menuItemCheckedGet() -> bool
```

Read the check state.

**Returns** `bool` — True if checked.

### menuItemClick

```
UI.menuItemClick()
```

Activate handler; receives the item's new check state, or 1 for an item with no check column.

### menuItemIcon

```
UI.menuItemIcon()
```

Icon in the row's gutter.

### menuItemShortcut

```
UI.menuItemShortcut()
```

Set or replace the shortcut text after creation.

### modal

```
UI.modal() -> int
```

Create a Modal (centred box + dim backdrop that grabs all input). A string first argument is its stable id; the legacy modal(w, h, x, y) form remains supported.

**Returns** `int` — Widget handle.

### modalCloseOnBackdrop

```
UI.modalCloseOnBackdrop()
```

Clicking the backdrop hides the modal (default on).

### modalCloseOnEsc

```
UI.modalCloseOnEsc()
```

ESC dismisses it exactly like a backdrop click - same handler, same close.

### modalOnClose

```
UI.modalOnClose()
```

Handler fired when a backdrop click closes it.

### modalOpen

```
UI.modalOpen()
```

Re-show a modal properly, which is not the same as UI.widgetVisible: it raises the modal, drops keyboard focus and shuts the popup layer, exactly as creating one does.

### movieMode

```
UI.movieMode()
```

Whether the engine is in cinematic mode - a general's speech, a battle cutscene. The letterbox bars and the speech own the screen, so an overlay that keeps drawing lands on top of them.

### naturalSize

```
UI.naturalSize() -> array|null
```

What the widget would size itself to if left unsized: its own text, font, padding and box, the same measurement widgetRect's 0 and the layouts use.

**Returns** `array|null` — [w, h], or null for an unknown handle.

### newLine

```
UI.newLine()
```

Break the row: the next widget starts a fresh one.

### offFrame

```
UI.offFrame() -> bool
```

Drop a per-frame callback registered by UI.onFrame, by the id it returned.

**Returns** `bool` — True if that id was registered.

### offLayout

```
UI.offLayout() -> bool
```

Drop a post-layout callback registered by UI.onLayout, by the id it returned.

**Returns** `bool` — True if that id was registered.

### offResize

```
UI.offResize() -> bool
```

Drop a resize callback registered by UI.onResize, by the id it returned.

**Returns** `bool` — True if that id was registered.

### onDraw

```
UI.onDraw()
```

Per-frame draw callback hosted by this widget - a window, panel, scroll, modal or canvas. Inside it call UI.drawRect / drawLine / drawCircle / drawText / imageButton / ...

### onFrame

```
UI.onFrame() -> int
```

Register a function called once per frame - poll real-UI reads to drive the overlay reactively.

**Returns** `int` — The registration id, for UI.offFrame.

### onLayout

```
UI.onLayout() -> int
```

Register a function called once per frame AFTER layout and input, and before anything is drawn - the one moment at which every widget's rect is this frame's.

**Returns** `int` — The registration id, for UI.offLayout.

### onResize

```
UI.onResize() -> int
```

Call fn(w, h) whenever the backbuffer size changes - the same numbers UI.screenSize() reports.

**Returns** `int` — The registration id, for UI.offResize.

### opacity

```
UI.opacity()
```

Group fade: multiply a widget + its subtree's alpha (0..1).

### overlayAt

```
UI.overlayAt() -> bool
```

True if a UI widget that OWNS its pixels - a window, a modal, a popup, a control, a panel with a background, or an open dropdown's list - covers this screen point.

**Returns** `bool` — True if a widget is over the point.

### panel

```
UI.panel() -> int
```

Create a Panel, a box inside a window. A string first argument is its stable id; the legacy panel(w, h, x, y, flags) form remains supported.

**Returns** `int` — Widget handle.

### placeAbsolute

```
UI.placeAbsolute()
```

Take a widget out of its container's flow (or put it back) so its own x,y stands - what makes a dragged widget stay where it was dropped.

### placeAbsoluteGet

```
UI.placeAbsoluteGet() -> bool
```

Is this widget placed absolutely rather than flowed? Read it before edit mode changes it, so leaving edit mode can put each widget back the way it was.

**Returns** `bool` — True when absolute.

### pointerOpaque

```
UI.pointerOpaque()
```

Does this widget own the pixels it covers? That one answer decides together whether the game sees the click, the hover and the wheel over it.

### pointerOpaqueGet

```
UI.pointerOpaqueGet() -> int
```

The override set by UI.pointerOpaque: -1 = none, the widget's type decides; 0 = forced click-through; 1 = forced opaque.

**Returns** `int` — -1, 0 or 1.

### popBlend

```
UI.popBlend()
```

Canvas: pop the last pushBlend.

### popClip

```
UI.popClip()
```

Canvas: pop the last pushClip.

### popDisabled

```
UI.popDisabled()
```

Close the most recent pushDisabled scope (extra pops are harmless).

### popFont

```
UI.popFont()
```

Close the most recent pushFont scope.

### popHitMode

```
UI.popHitMode()
```

Close the most recent pushHitMode scope (extra pops are harmless).

### popOpacity

```
UI.popOpacity()
```

Canvas: pop the last pushOpacity.

### popRoundedClip

```
UI.popRoundedClip()
```

Canvas: pop the last pushRoundedClip.

### popStyle

```
UI.popStyle()
```

Close the most recent pushStyle scope (extra pops are harmless).

### popTint

```
UI.popTint()
```

Canvas: pop the last pushTint.

### popTransform

```
UI.popTransform()
```

Canvas: pop the last pushTransform / pushTranslate.

### popup

```
UI.popup() -> int
```

A light-dismissable floating container.

**Returns** `int` — Widget handle.

### popupAnchor

```
UI.popupAnchor()
```

Show it pinned to a widget's edge and following it every frame.

### popupAt

```
UI.popupAt()
```

Show it at a screen point, flipped above the point and clamped to the screen when it would not fit below.

### popupClose

```
UI.popupClose()
```

Shut it, and anything it opened.

### popupOnClose

```
UI.popupOnClose()
```

Handler for a dismiss, however it happened - popupClose, an outside click, ESC, or a modal seizing the screen.

### popWheel

```
UI.popWheel()
```

Close the most recent pushWheel scope (extra pops are harmless).

### progress

```
UI.progress() -> int
```

Create a Progress bar (filled to value/max); returns its handle.

**Returns** `int` — Widget handle.

### progressMax

```
UI.progressMax()
```

Full-bar value (default 1).

### progressParts

```
UI.progressParts()
```

Fill the bar in spans instead of one accent block. Each entry is a table { value, colour = [r,g,b,a] } or { value, image } or { value, nine = [9 images] }, laid left to right and measured against the same max as the plain fill. Art is drawn across the whole bar and clipped to its span, so a textured part keeps its proportions as the value moves. An empty array puts the bar back on the single fill.

### progressPercent

```
UI.progressPercent()
```

Show a centred read-out over the bar: the percentage, or fmt printed with the value - "Rank: %.0f" - when a format is given.

### progressValue

```
UI.progressValue()
```

Current value (0..max).

### progressValueGet

```
UI.progressValueGet() -> float
```

Read the value.

**Returns** `float` — The value.

### pushBlend

```
UI.pushBlend() -> any
```

Canvas: push a blend mode - 0 straight-alpha (default), 1 additive (glows/light).

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushClip

```
UI.pushClip() -> any
```

Canvas: push a scissor rect (physical px); the following d* draws are clipped to it (intersected with any outer clip) until popClip().

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushDisabled

```
UI.pushDisabled() -> any
```

Open a disabled scope - ImGui's BeginDisabled.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushFont

```
UI.pushFont() -> any
```

Open a font scope: text drawn and widgets created inside it use this font at this pixel size; sdf gives crisp scaling.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushHitMode

```
UI.pushHitMode() -> any
```

Open a hit-mode scope: immediate items drawn inside it (imageButton) hit-test per UI.Hit.alpha or UI.Hit.rect.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushOpacity

```
UI.pushOpacity() -> any
```

Canvas: push an alpha multiplier (0..1) onto the opacity stack; multiplies with any outer opacity until popOpacity(), or until a trailing function returns - the scoped form pops on every path out of the body, raise included, and answers with what it returned.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushRoundedClip

```
UI.pushRoundedClip() -> any
```

Canvas: push a rounded-rect clip (physical px), so content inside a rounded panel doesn't spill into the square corners.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushStyle

```
UI.pushStyle() -> any
```

Open a style scope from a table of token -> [r,g,b,a] | int, e.g.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushTint

```
UI.pushTint() -> any
```

Canvas: push a colour multiplier onto the tint stack - every following draw, image and string has all four channels multiplied by it, the way pushOpacity does for alpha alone.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushTransform

```
UI.pushTransform() -> any
```

Canvas: scale+rotate about (pivotX,pivotY) for the draws that follow, until popTransform().

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushTranslate

```
UI.pushTranslate() -> any
```

Canvas: push a translate onto the transform stack; the following d* draws are offset by (dx,dy) until popTransform().

**Returns** `any` — Whatever the body function returned - null in the raw form.

### pushWheel

```
UI.pushWheel() -> any
```

Open a scope in which immediate items claim the MOUSE WHEEL as well as the click, so the campaign map stops zooming under them.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### radio

```
UI.radio() -> int
```

Create a Radio group; returns its handle.

**Returns** `int` — Widget handle.

### radioChange

```
UI.radioChange()
```

Selection handler; receives the new index.

### radioOptions

```
UI.radioOptions()
```

Set the options.

### radioValue

```
UI.radioValue()
```

Choose an option by index; -1 = none.

### radioValueGet

```
UI.radioValueGet() -> int
```

The chosen option index, -1 when nothing is chosen (which is also an empty group).

**Returns** `int` — Option index, or -1.

### raise

```
UI.raise()
```

Bring a root widget to the front, as clicking it would.

### rectVisible

```
UI.rectVisible() -> bool
```

True when the rect meets the current clip - the cheap skip in a long canvas loop.

**Returns** `bool` — false only when the rect is wholly outside the clip.

### rootCount

```
UI.rootCount() -> int
```

Inspector: number of top-level (root) widgets.

**Returns** `int` — Root count.

### rootHandle

```
UI.rootHandle() -> int
```

Inspector: handle of the index-th root widget (0 = none).

**Returns** `int` — Widget handle.

### rotate

```
UI.rotate()
```

Group transform: rotate a widget + subtree about its centre.

### rowEnd

```
UI.rowEnd()
```

Close one rowStart.

### rowStart

```
UI.rowStart() -> any
```

Everything created until rowEnd() lands on ONE row instead of each starting a new one.

**Returns** `any` — Whatever the body function returned - null in the raw form.

### runShader

```
UI.runShader()
```

Run a custom shader as a fullscreen pass: sample src (target handle, or 0 for white) and write dst (target handle).

### sameLine

```
UI.sameLine()
```

The NEXT widget joins the current row instead of starting a new one - a one-item rowStart/rowEnd.

### scale

```
UI.scale()
```

Group transform: scale a widget + subtree about its centre.

### screenSize

```
UI.screenSize() -> array
```

Backbuffer size as [w, h] in physical px - for edge-aligning or anchoring windows to a corner.

**Returns** `array` — [width, height].

### scroll

```
UI.scroll() -> int
```

Create a Scroll viewport (clips + wheel-scrolls its children, draggable thumb). A string first argument is its stable id; the legacy scroll(w, h, x, y, flags) form remains supported.

**Returns** `int` — Widget handle.

### scrollFollow

```
UI.scrollFollow()
```

Stick to the end as content grows, for any scrolling container - a window or panel body, a scroll viewport or a log view.

### scrollFollowGet

```
UI.scrollFollowGet() -> bool
```

Is this container sticking to the end.

**Returns** `bool` — True while following.

### scrollGet

```
UI.scrollGet() -> int
```

Read the vertical scroll offset of a scroll viewport, window, panel or log view.

**Returns** `int` — Offset in px.

### scrollGetX

```
UI.scrollGetX() -> int
```

Read the horizontal body-scroll offset of a window or panel.

**Returns** `int` — Offset in px.

### scrollIntoView

```
UI.scrollIntoView()
```

Scroll this widget's nearest scrolling ancestor until the widget is visible.

### scrollMax

```
UI.scrollMax() -> int
```

The largest vertical scroll offset - so scrollGet(h) == scrollMax(h) is the at-the-bottom test.

**Returns** `int` — Max offset in px.

### scrollMaxX

```
UI.scrollMaxX() -> int
```

The largest horizontal scroll offset, for a container with scrollBodyX on.

**Returns** `int` — Max offset in px.

### scrollTo

```
UI.scrollTo()
```

Set the vertical scroll offset in px (clamped).

### scrollToX

```
UI.scrollToX()
```

Set the horizontal body-scroll offset of a window or panel in px (clamped).

### sdfBake

```
UI.sdfBake() -> int
```

Bake a distance-field atlas for a font, returned as a target handle.

**Returns** `int` — SDF atlas target handle, 0 = retry next frame, -1 = never.

### select

```
UI.select() -> int
```

Create a Select dropdown; returns its handle.

**Returns** `int` — Widget handle.

### selectable

```
UI.selectable() -> int
```

A full-width row that highlights on hover and carries a selected state - the same row a menu item and a list row are.

**Returns** `int` — Widget handle.

### selectableActivate

```
UI.selectableActivate()
```

Double-click handler, taking no arguments - ImGui's AllowDoubleClick as its own callback, so a row can pick on the single click and open on the double.

### selectableChange

```
UI.selectableChange()
```

Click handler; receives the new selected state as 1 / 0.

### selectableOn

```
UI.selectableOn()
```

Set the selected state.

### selectableOnGet

```
UI.selectableOnGet() -> bool
```

Read the selected state.

**Returns** `bool` — True if selected.

### selectActivate

```
UI.selectActivate()
```

Double-click handler, receiving the row index - pick on the single click, open on the double.

### selectChange

```
UI.selectChange()
```

Selection handler; receives the new index.

### selectCheck

```
UI.selectCheck()
```

multi only: check or uncheck one option.

### selectCheckAll

```
UI.selectCheckAll()
```

Multi only: check or clear every option at once.

### selectChecked

```
UI.selectChecked()
```

multi only: set the whole checked set at once, as an array of option indices.

### selectCheckedGet

```
UI.selectCheckedGet() -> array
```

multi only: the checked option indices, in order.

**Returns** `array` — Option indices.

### selectCount

```
UI.selectCount() -> int
```

How many options the select or list box holds.

**Returns** `int` — Option count; 0 for a handle that is not a select.

### selectOpen

```
UI.selectOpen()
```

Open or shut the option list from script.

### selectOptions

```
UI.selectOptions()
```

Set the options.

### selectPreview

```
UI.selectPreview()
```

Override the text the CLOSED box shows.

### selectScrollTo

```
UI.selectScrollTo()
```

Scroll a row into the visible slice.

### selectSelected

```
UI.selectSelected()
```

Set the selected index (-1 = none).

### selectSelectedGet

```
UI.selectSelectedGet() -> int
```

Read the selected index (-1 = none).

**Returns** `int` — Selected index.

### separator

```
UI.separator() -> int
```

Create a Separator rule (horizontal if wider than tall, else vertical). A string first argument is its stable id; the legacy separator(w, h, x, y) form remains supported.

**Returns** `int` — Widget handle.

### separatorCaption

```
UI.separatorCaption()
```

Centred caption splitting the line.

### setEnabled

```
UI.setEnabled()
```

Enable/disable a widget (inheritable: disables its subtree).

### setFlag

```
UI.setFlag()
```

Turn a single config flag on or off - UI.WindowFlag.* / UI.PanelFlag.* / UI.SliderFlag.* / UI.SelectFlag.* / UI.InputFlag.*, by the widget's type.

### setFlags

```
UI.setFlags()
```

Turn on config flags on an existing widget: UI.WindowFlag.* on a window, UI.PanelFlag.* on any other container, UI.SliderFlag.* on a slider, UI.SelectFlag.* on a select, UI.InputFlag.* on an input or inputMultiline.

### setName

```
UI.setName()
```

Tag a widget with a debug name shown in the UI editor tree (e.g.

### setParent

```
UI.setParent()
```

Aim the auto-parenting by hand: widgets created after this land in `handle`.

### setStyle

```
UI.setStyle()
```

Set one style token. A Surface token also takes an array of NINE images as a nine-part frame, which tiles.

### setSurfaceNine

```
UI.setSurfaceNine()
```

Set a surface token (UI.Surface.*) to a nine-part frame: [topLeft, topCentre, topRight, midLeft, mid, midRight, bottomLeft, bottomCentre, bottomRight].

### setSurfaceSliced

```
UI.setSurfaceSliced()
```

Set a surface token (UI.Surface.*) to a 9-slice of one image: corners keep their own size, edges and centre stretch (UI.Slice.stretch) or repeat (UI.Slice.tile).

### setSurfaceSprite

```
UI.setSurfaceSprite()
```

Set a surface token (UI.Surface.*) to a single stretched sprite: kind 2 = sprite, 0 = colour; page = UI.PAGE_*.

### settlementLabelScale

```
UI.settlementLabelScale()
```

Camera zoom multiplier for settlement labels, shared with the native UI. Returns 0.4 to 1.

### setUniform

```
UI.setUniform()
```

Set a custom shader's uniform slot (index 0..7) to a float4 - e.g.

### setWidgetStyle

```
UI.setWidgetStyle()
```

Style ONE widget, using the same tokens and values as setStyle and pushStyle. A Surface token also takes an array of NINE images as a nine-part frame, which tiles.

### shade

```
UI.shade() -> array
```

Lighten (amount > 0) or darken (amount < 0), amount in -1..1, toward white/black.

**Returns** `array` — [r,g,b,a].

### shader

```
UI.shader() -> int
```

Compile a pixel shader from HLSL; returns a handle (0 = failed, see UI.shaderError()).

**Returns** `int` — Shader handle, or 0.

### shaderError

```
UI.shaderError() -> string
```

The last shader compile error message (empty if none).

**Returns** `string` — Compile error, or empty.

### shape

```
UI.shape() -> int
```

One drawn primitive as a widget - parent it, style it, hide it - found again by that label every frame. kind is a UI.Shape value.

**Returns** `int` — Widget handle.

### shapeColour

```
UI.shapeColour()
```

Its colour. Pass r,g,b and optionally a; pass none of them to hand it back to the style cascade.

### shapeColour2

```
UI.shapeColour2()
```

The second colour - the bottom of a gradient, the rim of a radial glow. Unset is the first colour faded to nothing.

### shapePoint

```
UI.shapePoint()
```

Move point i (0 to 2) of a triangle or a line. x and y are 0 to 1 of the widget rect.

### shapeThick

```
UI.shapeThick()
```

0 fills the shape, above 0 strokes it that many pixels wide. The stroke stays inside the widget rect.

### slider

```
UI.slider() -> int
```

Create a Slider; returns its handle.

**Returns** `int` — Widget handle.

### sliderChange

```
UI.sliderChange()
```

Fires on every step while dragging; receives the float value.

### sliderCommit

```
UI.sliderCommit()
```

Fires once when the drag is released; receives the float value.

### sliderDragSpeed

```
UI.sliderDragSpeed()
```

UI.SliderFlag.drag only: value units per pixel dragged.

### sliderFormat

```
UI.sliderFormat()
```

printf format for the read-out, e.g.

### sliderRange

```
UI.sliderRange()
```

Change the range after creation.

### sliderStep

```
UI.sliderStep()
```

Snap step; 0 = continuous.

### sliderValue

```
UI.sliderValue()
```

Set the value (clamped/wrapped + snapped + rounded to the format).

### sliderValueGet

```
UI.sliderValueGet() -> float
```

Read the value.

**Returns** `float` — The value.

### spacer

```
UI.spacer() -> int
```

An invisible sized box that takes part in the enclosing container's flow or stack - a gap, a column shim, a push to the right.

**Returns** `int` — the spacer's handle.

### stateFlags

```
UI.stateFlags() -> int
```

The raw state bitmask (or use the UI.state.* predicates / UI.widgetState).

**Returns** `int` — The state bitmask.

### stepper

```
UI.stepper() -> int
```

Create a [- value +] Stepper; returns its handle.

**Returns** `int` — Widget handle.

### stepperChange

```
UI.stepperChange()
```

Change handler; receives the new value.

### stepperFormat

```
UI.stepperFormat()
```

printf format for the read-out, exactly as sliderFormat - "%d gold", "%.1f".

### stepperRange

```
UI.stepperRange()
```

Min/max clamp.

### stepperStep

```
UI.stepperStep()
```

Increment per button press.

### stepperStepFast

```
UI.stepperStepFast()
```

The step a ctrl-held press takes instead (ImGui's InputInt step_fast).

### stepperValue

```
UI.stepperValue()
```

Set the value (clamped).

### stepperValueGet

```
UI.stepperValueGet() -> number
```

Read the value.

**Returns** `number` — The value - an int, or a float on a UI.StepperFlag.float stepper.

### table

```
UI.table() -> int
```

Create a Table grid. A string first argument is its stable id; the legacy table(w, h, x, y, flags) form remains supported.

**Returns** `int` — Widget handle.

### tableCell

```
UI.tableCell() -> int
```

The cell widget at (row, col), 0 when there is none - so a script updates a table in place (UI.textSet on the handle) instead of clearing and rebuilding it.

**Returns** `int` — Cell widget handle, or 0.

### tableClear

```
UI.tableClear()
```

Drop every row and destroy its cell widgets.

### tableColumn

```
UI.tableColumn()
```

Set or PATCH one column: { title, width, weight, min, max, align, visible, noResize, noSort, noHide }.

### tableColumnGet

```
UI.tableColumnGet() -> table
```

Read a column back, or null when there is no such column.

**Returns** `table` — Column properties, or null.

### tableColumns

```
UI.tableColumns()
```

Declare the columns.

### tableRow

```
UI.tableRow()
```

Append a whole row.

### tableRowSelect

```
UI.tableRowSelect()
```

Add or remove ONE row without disturbing the rest, for UI.TableFlag.multiSelect.

### tableSelect

```
UI.tableSelect()
```

Select one row, dropping any other; -1 clears.

### tableSelectChange

```
UI.tableSelectChange()
```

Row-selection handler; receives the selected row, -1 when cleared.

### tableSelected

```
UI.tableSelected() -> int
```

The selected row, -1 when none.

**Returns** `int` — Row index, or -1.

### tableSelectedRows

```
UI.tableSelectedRows() -> array
```

Every selected row, ascending.

**Returns** `array` — of int - row indices.

### tableSize

```
UI.tableSize() -> array
```

[columns, rows].

**Returns** `array` — [columns, rows].

### tableSort

```
UI.tableSort()
```

Show the sort arrow on a column - dir is a UI.Sort value, and UI.Sort.none (or a column of -1) clears it.

### tableSortChange

```
UI.tableSortChange()
```

Header-click handler; receives the column, after the indicator has cycled.

### tableSortGet

```
UI.tableSortGet() -> array
```

[column, direction] the indicator is showing; column -1 and UI.Sort.none when there is none.

**Returns** `array` — [column, direction].

### tabs

```
UI.tabs() -> int
```

Create a Tabs strip. A string first argument is its stable id; the legacy tabs(w, h, x, y, flags) form remains supported.

**Returns** `int` — Widget handle.

### tabsActive

```
UI.tabsActive()
```

Select the active tab / page index.

### tabsActiveGet

```
UI.tabsActiveGet() -> int
```

Read the active index.

**Returns** `int` — Active tab index.

### tabsChange

```
UI.tabsChange()
```

Tab-switch handler; receives the new index.

### tabsCount

```
UI.tabsCount() -> int
```

Tabs declared, however they were added.

**Returns** `int` — Number of tabs.

### tabsPage

```
UI.tabsPage() -> int
```

Append a tab and its page in one call, and OPEN the page for auto-parenting - everything built after this lands inside it, so nesting a UI.tabs in a page needs no addChild and no bookkeeping.

**Returns** `int` — Page widget handle.

### tabsPageGet

```
UI.tabsPageGet() -> int
```

The page handle for a tab index, 0 when there is none.

**Returns** `int` — Page widget handle, or 0.

### tabsTitles

```
UI.tabsTitles()
```

Set the tab captions (array of strings).

### target

```
UI.target() -> int
```

The offscreen render target called `name`, creating it on the first ask - so calling it every frame is right and hands back the SAME handle every time.

**Returns** `int` — Target handle, or 0 while there is no device.

### text

```
UI.text() -> int|null
```

Draw a line of text at the layout cursor and return nothing.

**Returns** `int|null` — null; a widget handle in the deprecated four-coord form.

### textAlign

```
UI.textAlign()
```

0 left, 1 centre, 2 right.

### textColour

```
UI.textColour()
```

Text colour of any text-carrying widget.

### textColoured

```
UI.textColoured() -> int|null
```

Draw a line of text at the layout cursor in an explicit colour and return nothing.

**Returns** `int|null` — null; a widget handle in the deprecated four-coord form.

### textDisabled

```
UI.textDisabled() -> int|null
```

Draw a line of text at the layout cursor in Colour.textDisabled and return nothing.

**Returns** `int|null` — null; a widget handle in the deprecated four-coord form.

### textGet

```
UI.textGet() -> string|null
```

The text a widget is carrying, or null if it carries none.

**Returns** `string|null` — The widget text.

### textOutput

```
UI.textOutput() -> int
```

Create a read-only, word-wrapping, vertically scrolling text log. A string first argument is its stable id; the legacy textOutput(w, h, x, y) form remains supported.

**Returns** `int` — Widget handle.

### textOutputAppend

```
UI.textOutputAppend()
```

Append text and stick to the bottom.

### textOutputClear

```
UI.textOutputClear()
```

Empty the log.

### textOutputFollow

```
UI.textOutputFollow()
```

Autoscroll.

### textOutputScrollBottom

```
UI.textOutputScrollBottom()
```

Jump to and stick to the newest line.

### textOutputWrap

```
UI.textOutputWrap()
```

Word-wrap to width (on) vs split on newlines only (off).

### textSet

```
UI.textSet()
```

Set the text of any text-carrying widget - label, wrapped paragraph, button, bullet, log view, field.

### textSize

```
UI.textSize() -> array
```

Measure text as [width, height, lines] in px.

**Returns** `array` — [width, height, lines] - width and height in px, lines = '\n' count + 1 (wrapped rows when wrapWidth is given).

### textureRect

```
UI.textureRect()
```

Draw a TEXEL sub-rect of an engine texture handle. An adopted image can only ever take a whole page, so this is what an atlas-baked layer needs - the campaign radar's political overlay, for one, which hands back its rect from campaign.radarOverlayRect.

### textWrapped

```
UI.textWrapped() -> int|null
```

(str) or (str, width) draws a wrapped paragraph at the layout cursor and returns nothing - the second argument is the WRAP WIDTH, not x; 0 runs to the screen edge.

**Returns** `int|null` — null; a widget handle in the deprecated four-coord form.

### theme

```
UI.theme()
```

Apply a named theme preset: "default"/"dark" or "light".

### tileToScreen

```
UI.tileToScreen() -> array
```

Strat-map tile -> [x, y, onScreen] in physical px.

**Returns** `array` — [x, y, onScreen].

### toggle

```
UI.toggle() -> int
```

Create a sliding on/off Toggle switch; returns its handle.

**Returns** `int` — Widget handle.

### toggleChange

```
UI.toggleChange()
```

Change handler; receives 1/0.

### toggleOn

```
UI.toggleOn()
```

Set the on/off state.

### toggleOnGet

```
UI.toggleOnGet() -> bool
```

Read the state.

**Returns** `bool` — On or off.

### toggleTrackOff

```
UI.toggleTrackOff()
```

Off-state track colour.

### toggleTrackOn

```
UI.toggleTrackOn()
```

On-state track colour.

### tooltip

```
UI.tooltip()
```

Show a tooltip after a hover-dwell over the widget; empty string clears it.

### tooltipAt

```
UI.tooltipAt()
```

Aim the NEXT tooltip declaration - UI.tooltip, UI.tooltipContent or UI.beginTooltip - at a rect instead of a widget, so something drawn immediately (UI.image, an image button, a bare UI.hitRect) can carry one.

### tooltipContent

```
UI.tooltipContent()
```

Attach an already-built tooltip body (a beginTooltip handle) to a widget, or to a rect armed by UI.tooltipAt; 0 detaches.

### tree

```
UI.tree() -> int
```

Create a Tree node (indented collapsible); returns its handle.

**Returns** `int` — Widget handle.

### treeChange

```
UI.treeChange()
```

Toggle handler; receives 1 open / 0 closed.

### treeClick

```
UI.treeClick()
```

Row-ACTIVATED handler for a tree or a collapse, which is a different question from treeChange's open/close: it fires on any press in the header, including the ones TreeFlag.leaf and TreeFlag.openOnArrow deliberately do not toggle on.

### treeOpen

```
UI.treeOpen()
```

Expand / collapse.

### treeOpenGet

```
UI.treeOpenGet() -> bool
```

Read expanded state.

**Returns** `bool` — Open or closed.

### treeSelected

```
UI.treeSelected()
```

Mark a tree node or collapse header selected: it draws the selected wash over its header.

### treeSelectedGet

```
UI.treeSelectedGet() -> bool
```

Read it back.

**Returns** `bool` — Selected or not.

### unbind

```
UI.unbind()
```

Drop the bind; the widget keeps its current value.

### virtualScale

```
UI.virtualScale() -> array
```

The ENGINE's own virtual-to-physical factor as [sx, sy] - actual width / 1024 and actual height / 768, which every native UI_ELEMENT coordinate is multiplied by.

**Returns** `array` — [sx, sy] - horizontal and vertical, and they differ on any non-4:3 screen.

### wheelOpaque

```
UI.wheelOpaque()
```

The same question as UI.pointerOpaque, asked for the MOUSE WHEEL alone.

### wheelOpaqueGet

```
UI.wheelOpaqueGet() -> int
```

The override set by UI.wheelOpaque: -1 = none, the wheel follows UI.pointerOpaque; 0 = the wheel passes through to the game; 1 = this widget eats it.

**Returns** `int` — -1, 0 or 1.

### widgetLabel

```
UI.widgetLabel() -> string
```

Inspector: what to PRINT for a widget - its debug name, or its type name when it has none.

**Returns** `string` — Name, else type name.

### widgetName

```
UI.widgetName() -> string
```

Inspector: the script-set debug name ("" if none).

**Returns** `string` — Debug name.

### widgetPick

```
UI.widgetPick() -> int
```

Inspector: the deepest VISIBLE widget under a screen point, or 0.

**Returns** `int` — Widget handle, 0 = nothing there.

### widgetRect

```
UI.widgetRect()
```

Move/resize a widget.

### widgetRectGet

```
UI.widgetRectGet() -> array|null
```

Read a widget's live rect as [x,y,w,h] (null if the handle is invalid), for per-frame relayout that follows a dragged or resized window.

**Returns** `array|null` — [x, y, w, h], or null when the handle names no widget.

### widgetState

```
UI.widgetState() -> table
```

Read a widget's live state as a table { hover, pressed, focus, drag, disabled, open, checked, enabled, visible, front, over, userPlaced } - all bools - plus hoverTime, seconds of continuous hover as a float (0 when not hovered).

**Returns** `table` — State bools keyed by name, plus the hoverTime float.

### widgetTree

```
UI.widgetTree() -> array
```

Inspector: the whole widget tree in one call, as an array of rows { handle, depth, sibling, childCount, x, y, w, h, visible, absolute, type, name, label, path }.

**Returns** `array` — Row tables, top-down z-order, each subtree pre-order.

### widgetType

```
UI.widgetType() -> string
```

Inspector: the widget's type name ("window", "button", ...).

**Returns** `string` — Type name.

### widgetUnderlay

```
UI.widgetUnderlay()
```

Root widget: render BEFORE the game UI so the HUD/scrolls occlude it - for map overlays like settlement labels.

### widgetVisible

```
UI.widgetVisible()
```

Show/hide a widget.

### widgetVisibleGet

```
UI.widgetVisibleGet()
```

Is this widget's OWN visible flag set - what UI.widgetVisible last wrote, or what something else wrote for you: a game scroll evicting a UI.gamePanelWindow hides it behind your back, and this is how a script notices and follows.

### window

```
UI.window() -> int
```

Create a draggable, resizable, titled window; returns its handle.

**Returns** `int` — Widget handle.

### windowClose

```
UI.windowClose()
```

Do what the close box does: fire onClose, then destroy the window.

### windowHide

```
UI.windowHide()
```

Do what the hide box does: fire onHide, then hide the window without destroying it.

### windowOnClose

```
UI.windowOnClose()
```

Handler fired just before the close box destroys the window - the last chance to read its state.

### windowOnHide

```
UI.windowOnHide()
```

Handler fired when the hide box hides the window.

### windowTitle

```
UI.windowTitle()
```

Set the title-bar text.
