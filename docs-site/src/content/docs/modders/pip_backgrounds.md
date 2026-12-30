---
title: Pip backgrounds (descr_pip_backgrounds_ex.txt)
description: Draw a see-through plate behind religion and other pips so custom pip art stands out, in REX and M2EX.
---

**REX and M2EX.** `data/descr_pip_backgrounds_ex.txt` draws a coloured, see-through plate behind pips, the small icons on settlement scrolls. It gives custom pips, such as a new religion's, the same background everywhere.

It's off by default. Without the file, or with `pip_background_opacity 0`, pips look as they always did.

## Where plates show

| Place | Name | Game |
|---|---|---|
| Settlement information scroll: the main religion and the list of religions | `scroll` | both |
| Settlement details scroll: the religion tab and the public order pips | `details` | both |
| Settlement label on the campaign map: the main religion | `label` | REX only |

With a plate on, the pip's see-through pixels show the plate. That makes pips with a transparent background work in every place.

## Lines

| Line | What it does |
|---|---|
| `pip_background_opacity <0-255>` | How solid every plate is. 0 is off, 255 hides what's behind it. |
| `pip_background_colour <r> <g> <b>` | The colour of every plate, 0-255 each. |
| `pip_background <file name> <opacity> [<r> <g> <b>]` | One pip's own plate, by the name of its image. |
| `pip_background_scope <scroll, details or label> <opacity> [<r> <g> <b>]` | One place's own plate. |

A line for one pip beats a line for one place, and that beats the general lines. An opacity of 0 turns the plate off for that pip or place.

## Example

```
; every pip gets a light dark plate
pip_background_opacity 110
pip_background_colour 0 0 0

; religion pips a little stronger
pip_background pip_catholic.tga 140
pip_background pip_orthodox.tga 140
pip_background pip_islam.tga 140 8 24 12

; the label sits on the faction's colour, so it needs a darker plate (REX)
pip_background_scope label 200
```

Barbarian Invasion takes its religion pips from `bi/data/descr_beliefs.txt`, for example `pip_religion_christian.tga` and `pip_religion_pagan.tga`.

Both games ship an example file with everything turned off. A mod's copy replaces it.
