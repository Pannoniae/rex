---
title: "UI.Filter"
description: "How an image is sampled, for UI.Metric.imageFilter."
slug: modders/scripting/reference/squirrel/ui-filter
titleCaseHeadings: false
---

How an image is sampled, for UI.Metric.imageFilter.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `auto` | `int`<br />constant | Follow the player's texture-filtering option. |
| `linear` | `int`<br />constant | Bilinear, no mips. |
| `point` | `int`<br />constant | Nearest texel - crisp pixel art, no blur at any size. |
| `trilinear` | `int`<br />constant | Bilinear plus mip blending - the one that stops an image shimmering when it is drawn smaller than its source. |
