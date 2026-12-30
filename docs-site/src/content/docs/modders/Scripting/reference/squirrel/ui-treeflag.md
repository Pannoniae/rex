---
title: "UI.TreeFlag"
description: "Tree AND collapse config flags - the two are the same header row wearing different geometry."
slug: modders/scripting/reference/squirrel/ui-treeflag
titleCaseHeadings: false
---

Tree AND collapse config flags - the two are the same header row wearing different geometry.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `bullet` | `int`<br />constant | Draw a bullet in the arrow column instead of the +/- glyph. |
| `closable` | `int`<br />constant | COLLAPSE only: a close (X) box on the header. |
| `framed` | `int`<br />constant | Draw the header bar the way a collapse does - Surface.header and its padding - while keeping the tree's indented body. |
| `leaf` | `int`<br />constant | No arrow and never collapses - a plain row in the hierarchy. |
| `openOnArrow` | `int`<br />constant | Only the arrow column toggles the node; a click on the label fires treeClick and leaves it open or closed as it was. |
| `spanLabelWidth` | `int`<br />constant | Narrow the clickable row to arrow + label. |
