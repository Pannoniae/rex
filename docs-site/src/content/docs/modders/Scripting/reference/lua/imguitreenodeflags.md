---
title: "ImGuiTreeNodeFlags"
description: "Flags for TreeNode / TreeNodeEx / CollapsingHeader."
slug: modders/scripting/reference/lua/imguitreenodeflags
titleCaseHeadings: false
---

Flags for TreeNode / TreeNodeEx / CollapsingHeader.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `AllowOverlap` | `int`<br />constant | Hit testing to allow subsequent widgets to overlap this one |
| `Bullet` | `int`<br />constant | Display a bullet instead of arrow. IMPORTANT: node can still be marked open/close if you don't set the _Leaf flag! |
| `CollapsingHeader` | `int`<br />constant | ImGuiTreeNodeFlags.CollapsingHeader. |
| `DefaultOpen` | `int`<br />constant | Default node to be open |
| `Framed` | `int`<br />constant | Draw frame with background (e.g. for CollapsingHeader) |
| `FramePadding` | `int`<br />constant | Use FramePadding (even for an unframed text node) to vertically align text baseline to regular widget height. Equivalent to calling AlignTextToFramePadding(). |
| `Leaf` | `int`<br />constant | No collapsing, no arrow (use as a convenience for leaf nodes). |
| `NavLeftJumpsBackHere` | `int`<br />constant | (WIP) Nav: left direction may move to this TreeNode() from any of its child (items submitted between TreeNode and TreePop) |
| `NoAutoOpenOnLog` | `int`<br />constant | Don't automatically and temporarily open node when Logging is active (by default logging will automatically open tree nodes) |
| `None` | `int`<br />constant | ImGuiTreeNodeFlags.None. |
| `NoTreePushOnOpen` | `int`<br />constant | Don't do a TreePush() when open (e.g. for CollapsingHeader) = no extra indent nor pushing on ID stack |
| `OpenOnArrow` | `int`<br />constant | Only open when clicking on the arrow part. If ImGuiTreeNodeFlags.OpenOnDoubleClick is also set, single-click arrow or double-click all box to open. |
| `OpenOnDoubleClick` | `int`<br />constant | Need double-click to open node |
| `Selected` | `int`<br />constant | Draw as selected |
| `SpanAvailWidth` | `int`<br />constant | Extend hit box to the right-most edge, even if not framed. This is not the default in order to allow adding other items on the same line. In the future we may refactor the hit system to be front-to-back, allowing natural overlaps and then this can become the default. |
| `SpanFullWidth` | `int`<br />constant | Extend hit box to the left-most and right-most edges (bypass the indented area). |
