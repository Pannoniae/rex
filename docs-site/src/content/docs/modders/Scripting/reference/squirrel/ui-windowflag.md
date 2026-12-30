---
title: "UI.WindowFlag"
description: "Window config flags for UI.window(title, w, h, x, y, flags)."
slug: modders/scripting/reference/squirrel/ui-windowflag
titleCaseHeadings: false
---

Window config flags for UI.window(title, w, h, x, y, flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `absoluteChildren` | `int`<br />constant | Children keep the x,y they were given instead of being flowed. |
| `alwaysScrollBarX` | `int`<br />constant | As alwaysScrollBarY, for the horizontal bar. |
| `alwaysScrollBarY` | `int`<br />constant | Reserve and draw the vertical bar even when the content fits, so the body width never jumps. |
| `autoResizeX` | `int`<br />constant | Width tracks the body content each frame instead of clipping or scrolling it. |
| `autoResizeY` | `int`<br />constant | Height tracks the body content; with autoResizeX it is ImGui's AlwaysAutoResize. |
| `closable` | `int`<br />constant | Show a close (X) box: clicking it fires onClose and then DESTROYS the window. |
| `collapsed` | `int`<br />constant | Start rolled up to the title bar. |
| `fixedSize` | `int`<br />constant | Can't be resized. |
| `hidable` | `int`<br />constant | Show a hide (-) box left of the close box: clicking it fires onHide and hides the window, keeping the handle alive. |
| `hideScrollBars` | `int`<br />constant | Bars are not drawn and reserve no space. |
| `hideTitleBar` | `int`<br />constant | Borderless: no title bar, drag handle or close box. |
| `menuBar` | `int`<br />constant | Reserve a bar strip inside the window chrome, under the title bar and above the scrolling body. |
| `noAutoRaise` | `int`<br />constant | Clicking the window does not pull it to the front of the z-order; UI.raise and UI.lower still do. |
| `noCollapse` | `int`<br />constant | Double-clicking the title bar no longer rolls the window up. |
| `noScreenSnap` | `int`<br />constant | Don't dock to the screen edges. |
| `noScrollBodyY` | `int`<br />constant | Turn OFF the default vertical body scrolling: content taller than the window is clipped and unreachable again. |
| `noShadow` | `int`<br />constant | No drop shadow. |
| `notDraggable` | `int`<br />constant | Can't be dragged by the title bar. |
| `noWheelScroll` | `int`<br />constant | The body does not consume the wheel; it falls through to whatever is beneath. |
| `resizableEdges` | `int`<br />constant | Resize from any edge or corner (default is bottom corners only). |
| `scrollBodyX` | `int`<br />constant | Scroll the body horizontally too, for content wider than the window (most widgets fill the width, so this is off by default). |
| `snapToWindows` | `int`<br />constant | Dock edges to other windows while dragging. |
| `stackHorizontal` | `int`<br />constant | Stack body children left-to-right. |
| `stackVertical` | `int`<br />constant | Stack body children top-to-bottom. |
| `unsaved` | `int`<br />constant | Title bar draws a modified dot, left of the close / hide boxes. |
