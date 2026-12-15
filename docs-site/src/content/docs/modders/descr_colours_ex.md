---
title: descr_colours_ex.txt
description: Named colours, in RGB, that other data files refer to by name.
---

**REX and M2EX.** `data/descr_colours_ex.txt` gives colours a name, so other data files can refer to them by name instead of repeating the numbers. It has two lists: the hair colours of [descr_ethnicities_ex.txt](../descr_ethnicities_ex/), and the tattoo colours units pick with their `tattoo_colour` line.

The file is optional. It is read at startup, before the files that use it, and again when a battle loads if it changed on disk. The log says how many colours it holds:

```
descr_colours_ex.txt: 12 hair colours and 6 tattoo colours in database
```

## format

Two blocks, one colour per line:

```
hair_colours
{
  <name>, rgb <red>, <green>, <blue>
}

tattoo_colours
{
  <name>, rgb <red>, <green>, <blue>
}
```

`hair_colors` and `tattoo_colors` work too. Red, green and blue go from 0 to 255. Names are not case sensitive and must be unique within a block; the same name may be in both blocks with different values. Lines starting with `;` are comments.

```
hair_colours
{
  black,        rgb  42,  36,  32
  brown,        rgb 105,  72,  45
  blonde,       rgb 208, 143,  60
  grey,         rgb 188, 178, 171
}

tattoo_colours
{
  black,        rgb  20,  22,  26
  blue,         rgb  28,  52, 110
  red,          rgb 130,  22,  22
  green,        rgb  26,  84,  38
  gold,         rgb 196, 150,  52
  silver,       rgb 176, 180, 186
}
```

| Block | Used by |
|---|---|
| `hair_colours` | `hair_color` and `aged_hair_color` of [descr_ethnicities_ex.txt](../descr_ethnicities_ex/#ethnicities) |
| `tattoo_colours` | the `tattoo_colour` line of a unit in export_descr_unit.txt, see [tattoos](../descr_ethnicities_ex/#tattoos) |

An unknown block, a line that isn't in this format, a value outside 0 - 255 or a name used twice in a block is logged as an error and skipped.
