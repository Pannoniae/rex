---
title: "UI.PanelFlag"
description: "Container config flags for UI.panel(w, h, x, y, flags)."
slug: modders/scripting/reference/squirrel/ui-panelflag
titleCaseHeadings: false
---

Container config flags for UI.panel(w, h, x, y, flags).

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `absoluteChildren` | `int`<br />constant | Children keep the x,y they were given instead of being flowed. |
| `alwaysScrollBarX` | `int`<br />constant | As alwaysScrollBarY, for the horizontal bar. |
| `alwaysScrollBarY` | `int`<br />constant | Reserve and draw the vertical bar even when the content fits, so the body width never jumps. |
| `autoResizeX` | `int`<br />constant | Width tracks the body content each frame instead of clipping or scrolling it. |
| `autoResizeY` | `int`<br />constant | Height tracks the body content; with autoResizeX it is ImGui's AlwaysAutoResize. |
| `borderless` | `int`<br />constant | No border. |
| `hideScrollBars` | `int`<br />constant | Bars are not drawn and reserve no space. |
| `noScrollBodyY` | `int`<br />constant | Turn OFF the default vertical body scrolling: content taller than the panel is clipped and unreachable again. |
| `noWheelScroll` | `int`<br />constant | The body does not consume the wheel; it falls through to whatever is beneath. |
| `scrollBodyX` | `int`<br />constant | Scroll the body horizontally too, for content wider than the panel (most widgets fill the width, so this is off by default). |
| `stackHorizontal` | `int`<br />constant | Stack children left-to-right. |
| `stackVertical` | `int`<br />constant | Stack children top-to-bottom. |
| `transparent` | `int`<br />constant | No background fill - a bare group. |
| `unclipped` | `int`<br />constant | Don't clip children to the panel. |
