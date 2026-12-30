---
title: "UI.Shape"
description: "Which primitive UI.shape draws."
slug: modders/scripting/reference/squirrel/ui-shape
titleCaseHeadings: false
---

Which primitive UI.shape draws.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `circle` | `int`<br />constant | A disc inscribed in the shorter axis. |
| `gradient` | `int`<br />constant | A vertical fade, colour to colour2. |
| `line` | `int`<br />constant | A single stroke from point 0 to point 1. |
| `radial` | `int`<br />constant | A radial fade, colour at the centre to colour2 at the rim. Drawn additive, so it lights what is under it. |
| `triangle` | `int`<br />constant | Three points in the rect; UI.shapePoint moves them. |
