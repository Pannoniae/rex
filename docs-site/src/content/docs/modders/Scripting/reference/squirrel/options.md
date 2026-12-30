---
title: "options"
description: "Preferences that are not campaign state, so they answer in a battle and in the frontend as well as on the campaign map."
slug: modders/scripting/reference/squirrel/options
titleCaseHeadings: false
---

Preferences that are not campaign state, so they answer in a battle and in the frontend as well as on the campaign map.

## Functions

### armyMaxSize

```
options.armyMaxSize() -> int
```

The most units a campaign stack may hold in this game: 20, or 40 in the 40/40 army mode. Read-only - it is game state, saved with the campaign and taken from the host in multiplayer. A card rack sizes its rows against this rather than hardcoding twenty.

**Returns** `int` — The unit limit.

### buildingDowngrade

```
options.buildingDowngrade() -> bool
```

descr_caps_ex.txt building_downgrade: a building can be taken down one level instead of only demolished. Read-only - the file is read once at startup.

**Returns** `bool` — True when enabled.

### buildingSidegrade

```
options.buildingSidegrade() -> bool
```

descr_caps_ex.txt building_sidegrade: a building another culture put up can be rebuilt as the owner's own at the same level. Read-only - the file is read once at startup.

**Returns** `bool` — True when enabled.

### failHdFeature

```
options.failHdFeature(feature: int) -> bool
```

Stand a feature down for THIS RUN because its modules failed to load. The preference is untouched, so next launch tries again.

| Parameter | Type | Description |
| --- | --- | --- |
| `feature` | `int` | An Enum.HdFeature value. |

**Returns** `bool` — True when the flag was set.

### generalCardsAlways

```
options.generalCardsAlways() -> bool
```

descr_ex.txt show_general_card_always: generals always show a full card, whatever the other settings say.

**Returns** `bool` — True when on.

### hdFeature

```
options.hdFeature(feature: int) -> bool
```

Whether an HD UI feature should draw right now: the global hdUi switch, the player's own preference for it, and whether its modules loaded, all three.

| Parameter | Type | Description |
| --- | --- | --- |
| `feature` | `int` | An Enum.HdFeature value. |

**Returns** `bool` — True when it should draw.

### hdUi

```
options.hdUi() -> bool
```

Is the HD UI on - the switch above every feature. It follows the army mode chosen in the frontend, or the loaded game's mode when that needs the HD UI; there is no setter. A feature also needs its own preference and its modules to have loaded; ask hdFeature for all three.

**Returns** `bool` — True when on.

### highlightColour

```
options.highlightColour(side: int) -> int
```

descr_ex.txt highlight_own_colour / highlight_allied_colour / highlight_enemy_colour, packed as 0xRRGGBB.

| Parameter | Type | Description |
| --- | --- | --- |
| `side` | `int` | 0 own, 1 allied, 2 enemy - as battle.unitAnchors reports it. |

**Returns** `int` — 0xRRGGBB, or -1 for a bad side.

### highlightFactionColour

```
options.highlightFactionColour() -> bool
```

descr_ex.txt highlight_faction_colour: unit highlights use the faction's primary colour instead of the own / allied / enemy colours.

**Returns** `bool` — True for faction colours.

### isNormalHud

```
options.isNormalHud() -> bool
```

Whether the player is on the FULL battle HUD rather than the cut-down one - the axis the native rack's column count keys off. Rome carries the same switch under its own preference name.

**Returns** `bool` — True on the full HUD.

### radarFactionColours

```
options.radarFactionColours() -> bool
```

Whether radar blips are coloured by FACTION rather than by alliance. The options panel caches this into its checkbox when it opens, so a write while that panel is up is overwritten when the player clicks OK.

**Returns** `bool` — True for faction colours.

### scrollHd

```
options.scrollHd() -> bool
```

Resize Scrolls, the options' tickbox: in the HD interface, left and right scrolls stand at their offsets from the screen's top corners.

**Returns** `bool` — True when on.

### scrollOffsetX

```
options.scrollOffsetX(side: int) -> int
```

descr_ex.txt scroll_offset_left / scroll_offset_right: the gap across from the corner, in screen pixels.

| Parameter | Type | Description |
| --- | --- | --- |
| `side` | `int` | 0 left, 1 right. |

**Returns** `int` — Pixels, or -1 for a bad side.

### scrollOffsetY

```
options.scrollOffsetY(side: int) -> int
```

descr_ex.txt scroll_offset_left / scroll_offset_right: the gap down from the top, in screen pixels.

| Parameter | Type | Description |
| --- | --- | --- |
| `side` | `int` | 0 left, 1 right. |

**Returns** `int` — Pixels, or -1 for a bad side.

### scrollSizeX

```
options.scrollSizeX() -> float
```

descr_ex.txt scroll_size_x: how wide the HD interface's scrolls and the native UI around them are drawn, 1.0 to 2.0.

**Returns** `float` — The multiplier.

### scrollSizeY

```
options.scrollSizeY() -> float
```

descr_ex.txt scroll_size_y: how tall the HD interface's scrolls and the native UI around them are drawn, 1.0 to 2.0.

**Returns** `float` — The multiplier.

### setGeneralCardsAlways

```
options.setGeneralCardsAlways(enabled: bool) -> bool
```

Change show_general_card_always for this session. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setHighlightColour

```
options.setHighlightColour(side: int, r: int, g: int, b: int) -> bool
```

Change one side's highlight colour for this session; each channel is held to 0 - 255 as descr_ex.txt is. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `side` | `int` | 0 own, 1 allied, 2 enemy. |
| `r` | `int` | Red, 0 - 255. |
| `g` | `int` | Green, 0 - 255. |
| `b` | `int` | Blue, 0 - 255. |

**Returns** `bool` — False for a bad side.

### setHighlightFactionColour

```
options.setHighlightFactionColour(enabled: bool) -> bool
```

Change highlight_faction_colour for this session. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | True for faction colours. |

**Returns** `bool` — True when the write happened.

### setNormalHud

```
options.setNormalHud(enabled: bool) -> bool
```

Switch between the full and the minimal battle HUD; it saves. Refused in Rome, which builds its HUD once and cannot rebuild it.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | True for the full HUD. |

**Returns** `bool` — True when the write happened.

### setRadarFactionColours

```
options.setRadarFactionColours(enabled: bool) -> bool
```

Switch radar blips between faction and alliance colours; it saves.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | True for faction colours. |

**Returns** `bool` — True when the write happened.

### setScrollHd

```
options.setScrollHd(enabled: bool) -> bool
```

Change Resize Scrolls. The campaign interface is rebuilt at once; a battle takes it at its next start. Saved with the options, as the tickbox is.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setScrollOffset

```
options.setScrollOffset(side: int, x: int, y: int) -> bool
```

Change one side's scroll offset for this session, each held to 0 - 1000 as descr_ex.txt is. Takes effect at the next scroll open. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `side` | `int` | 0 left, 1 right. |
| `x` | `int` | Pixels in from the side. |
| `y` | `int` | Pixels down from the top. |

**Returns** `bool` — False for a bad side.

### setScrollSize

```
options.setScrollSize(x: float, y: float) -> bool
```

Change scroll_size_x and scroll_size_y for this session, each held to 1.0 - 2.0 as descr_ex.txt is. The campaign interface is rebuilt at once; a battle takes it at its next start. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `float` | New width multiplier. |
| `y` | `float` | New height multiplier. |

**Returns** `bool` — False for NaN; true otherwise.

### setUnitCardsAlways

```
options.setUnitCardsAlways(enabled: bool) -> bool
```

Change show_unit_card_always for this session. Not saved: descr_ex.txt sets it again at the next start.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setUnitCardSize

```
options.setUnitCardSize(size: float) -> bool
```

Change show_unit_card_size for this session, held to 0.5 - 2.0 as descr_ex.txt is. Not saved.

| Parameter | Type | Description |
| --- | --- | --- |
| `size` | `float` | New scale. |

**Returns** `bool` — False for NaN; true otherwise.

### setUnitCardsOnSpace

```
options.setUnitCardsOnSpace(enabled: bool) -> bool
```

Switch the floating unit cards on or off; it saves.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### setUnitTypeIcons

```
options.setUnitTypeIcons(enabled: bool) -> bool
```

Switch the unit-type icons on or off; it saves.

| Parameter | Type | Description |
| --- | --- | --- |
| `enabled` | `bool` | New state. |

**Returns** `bool` — True when the write happened.

### showReload

```
options.showReload() -> bool
```

Whether the player wants the missile reload indicator on unit cards. A script-drawn card should honour it rather than always drawing the fill.

**Returns** `bool` — True when on.

### showReloadArtillery

```
options.showReloadArtillery() -> bool
```

The same setting for artillery, which is separate.

**Returns** `bool` — True when on.

### unitCardsAlways

```
options.unitCardsAlways() -> bool
```

descr_ex.txt show_unit_card_always: the floating cards stay up without the highlight shortcut held.

**Returns** `bool` — True when on.

### unitCardSize

```
options.unitCardSize() -> float
```

descr_ex.txt show_unit_card_size: the floating card scale, 0.5 to 2.0.

**Returns** `float` — The scale.

### unitCardsOnSpace

```
options.unitCardsOnSpace() -> bool
```

Whether holding the highlight shortcut (show_waypoints, SPACE by default) floats a card over every unit in battle. The options panel caches this into its checkbox when it opens, so a write while that panel is up is overwritten when the player clicks OK.

**Returns** `bool` — True when on.

### unitTypeIcons

```
options.unitTypeIcons() -> bool
```

Whether the floating unit cards show the unit-type icon. With the cards off, the icon is shown on its own.

**Returns** `bool` — True when on.
