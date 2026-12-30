---
title: "ui.hud"
description: "What a script-drawn HUD asks the engine for."
slug: modders/scripting/reference/squirrel/ui-hud
titleCaseHeadings: false
---

What a script-drawn HUD asks the engine for.

## Functions

### abilities

```
ui.hud.abilities() -> array
```

Medieval II battle: the selected units' hero abilities, one entry per distinct ability (Merge / Split are left out: see canMerge / canSplit). Empty outside a battle and in Rome.

**Returns** `array` — [{ name, tooltip: string (UTF-8; the tooltip carries the hotkey); icon, iconActive, iconDisabled: { picture, width, height } or null; usable, active, cooldown: bool; seconds: int (the countdown, 0: none; cooldown says which); usesLeft: int (-1: unlimited); usesText: string ("3 left", translated; empty when unlimited); count: int (selected units that have it) }].

### ancillaryDrop

```
ui.hud.ancillaryDrop() -> table
```

Where an ancillary dragged out of the character scroll was just released over the scripted campaign HUD. It lasts until dropAncillaryOn uses it or the next frame; drops onto native UI are not reported.

**Returns** `table` — { x, y } in screen pixels, or null when none was dropped.

### battleText

```
ui.hud.battleText(key: string, arg: string) -> string
```

An entry of the game's battle.txt by its name, translated - the HUD's own tooltips come from here. A mod's battle.txt can override it like any other entry.

| Parameter | Type | Description |
| --- | --- | --- |
| `key` | `string` | The entry's name, e.g. "BMT_PAUSE". |
| `arg` | `string` | Fills the entry's %S; "" for none. |

**Returns** `string` — UTF-8. Empty for a name this game's table does not have.

### battleTimeControlArt

```
ui.hud.battleTimeControlArt() -> table
```

Return native sand, overlay, and untimed art.

**Returns** `table` — Each entry contains picture, width, and height, or is null if unavailable.

### campaignMap

```
ui.hud.campaignMap() -> bool
```

Whether the campaign map's UI is up (not a battle or the menus), in the HD and the classic UI alike.

**Returns** `bool`

### campaignStatus

```
ui.hud.campaignStatus() -> table
```

The campaign treasury, next turn's projected change and the date as the native HUD has them, with its season and coin icons as picture names. Null outside a campaign.

**Returns** `table` — { money, change: int; date, seasonTip: string (UTF-8); season, coin: { picture, width, height } or null }.

### campaignTab

```
ui.hud.campaignTab() -> int
```

The campaign rack's tab: 0 units, 1 buildings, 2 character, 3 passengers.

**Returns** `int` — The tab.

### campaignTabActive

```
ui.hud.campaignTabActive(tab: int) -> bool
```

Whether a campaign rack tab can be used right now.

| Parameter | Type | Description |
| --- | --- | --- |
| `tab` | `int` | As campaignTab. |

**Returns** `bool`

### campaignTabLabel

```
ui.hud.campaignTabLabel(tab: int) -> string
```

The native text of a campaign rack tab, which follows the selection. Empty for a tab with nothing to show.

| Parameter | Type | Description |
| --- | --- | --- |
| `tab` | `int` | As campaignTab. |

**Returns** `string` — UTF-8.

### canMerge

```
ui.hud.canMerge() -> bool
```

Whether mergeSelected() would merge anything for the current selection.

**Returns** `bool`

### canSplit

```
ui.hud.canSplit() -> bool
```

Whether splitSelected() would split anything for the current selection.

**Returns** `bool`

### clickSettlementLabel

**M2EX only.**

```
ui.hud.clickSettlementLabel(id: int, button: int, clickCount: int) -> bool
```

Forward a visible settlement label interaction to the campaign map.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `int` | The snapshot's generation-checked settlement ID. |
| `button` | `int` | 0 for left, 1 for right. |
| `clickCount` | `int` | 1 or 2. |

**Returns** `bool` — False when the target or interaction is unavailable.

### cycleMapMode

```
ui.hud.cycleMapMode(forward: bool) -> bool
```

Switch to the next or previous map mode, as the cycle keys do.

| Parameter | Type | Description |
| --- | --- | --- |
| `forward` | `bool` | False for the previous one. |

**Returns** `bool` — False when the modes are unavailable.

### cycleSelection

```
ui.hud.cycleSelection(next: bool) -> bool
```

Select the next or previous item of the selected kind, as the native arrows do.

| Parameter | Type | Description |
| --- | --- | --- |
| `next` | `bool` | False for the previous one. |

**Returns** `bool`

### dropAncillaryOn

```
ui.hud.dropAncillaryOn(character: Character) -> bool
```

Hand the dropped ancillary to this character, as dropping it on a native character or unit card does: same faction, same tile, a receiver that can take it. The transfer is queued like the native one.

| Parameter | Type | Description |
| --- | --- | --- |
| `character` | `Character` | The character under the drop: an agent card's character, or a unit card's general. |

**Returns** `bool` — False when nothing was dropped or the transfer was refused. The drop is used up either way.

### keepScene

```
ui.hud.keepScene(keep: bool) -> bool
```

Keep the daRg scene running in a classic (non-HD) session too, for a script's own windows on the overlay. Nothing native stands down for it. Cleared when the scripts reload.

| Parameter | Type | Description |
| --- | --- | --- |
| `keep` | `bool` | True to keep it. |

**Returns** `bool`

### mapMode

```
ui.hud.mapMode() -> string
```

The current map mode's id: "terrain", "political", "diplomatic", "religion" (Medieval only), "economy", "public_order", "population" or "growth".

**Returns** `string`

### mapModeGeneration

```
ui.hud.mapModeGeneration() -> int
```

A counter bumped whenever the mode or anything it shows changes (ownership, diplomacy, knowledge). Rebuild the legend when it differs from the value it was built for.

**Returns** `int`

### mapModeHover

```
ui.hud.mapModeHover() -> string
```

The current mode's value of the region under the cursor ("Riot: 12%"); empty for none.

**Returns** `string` — UTF-8.

### mapModeLegend

```
ui.hud.mapModeLegend() -> table
```

The current mode's legend. kind "none" (terrain, or nothing to key) has only the name.

**Returns** `table` — { kind: "none"|"ramp"|"swatches"; name, low, high, unknown: string (UTF-8); ramp: [0xAARRGGBB] low to high; swatches: [{ colour: 0xAARRGGBB, label: string }] }.

### mapModes

```
ui.hud.mapModes() -> array
```

The mode bar's buttons in bar order, one per mode this game has.

**Returns** `array` — [{ id, name, tooltip: string (UTF-8; the tooltip carries the hotkey); active: bool }].

### mapModesAvailable

```
ui.hud.mapModesAvailable() -> bool
```

Whether the campaign map's modes can be used: the campaign UI is up with procedural terrain. The mode bar is shown only then.

**Returns** `bool`

### mergeSelected

```
ui.hud.mergeSelected() -> bool
```

Merge the selected identical units, as the Merge Units key does.

**Returns** `bool` — False when nothing merged (the reason is in the battle's message line).

### mergeSplitArt

```
ui.hud.mergeSplitArt() -> table
```

Medieval II battle: the Merge Units and Split buttons' native icons and translated tooltips (with their hotkeys). The icons are null until the battle UI has loaded its sprites: retry.

**Returns** `table` — { merge, split: { icon: { picture, width, height } or null; tooltip: string (UTF-8) } }.

### openScrolls

```
ui.hud.openScrolls() -> array
```

The scrolls this script should draw now, in the order they opened.

**Returns** `array` — [{ name, side: "left", "right" or "center", subject: the game object it is about or null, tileX, tileY: only for scrolls about a map tile, tab, agentType: -1 for none, buildingLevel: "" for none, request: null except on a unit or building info scroll the game opened - for a unit scroll { kind: "unit", "type", "recruit" or "mercenary", experience, cost, turns, armour, weapon }, for a building scroll { kind: "building", "queue", "techTree" or "level", cost, turns }, each -1 where the request carried none (a unit carries nothing: read the unit; a type only its experience; a mercenary experience and cost), x, y, w, h: the native scroll's place in screen pixels, covered: a native window that needs an answer is over it }].

### placeButton

```
ui.hud.placeButton(name: string, x: int, y: int, w: int, h: int, nativeRing: bool) -> bool
```

Put a native battle or campaign button at this rect while the native HUD is replaced. It stays the real button, with its own icon, state, hotkey and tooltip.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | Battle: halt, withdraw, group, formation, ability, fireAtWill, guard, skirmish, run, aiLink, formations, prevArmy, nextArmy. Campaign: build, train, faction, endTurn. Medieval II campaign: missions, finance. |
| `x` | `int` |  |
| `y` | `int` |  |
| `w` | `int` | The icon's rect. |
| `h` | `int` |  |
| `nativeRing` | `bool` | Also draw the button's native outer ring, centred on the icon and scaled with it (so it reaches past the rect). Off by default, for art that has its own ring; buttons without a native ring show none. |

**Returns** `bool` — False for an unknown name.

### powerTooltip

```
ui.hud.powerTooltip() -> string
```

The native tooltip of the battle's balance of power bar: both sides' casualties. Empty outside a battle.

**Returns** `string` — UTF-8.

### registerAgentCardLayout

```
ui.hud.registerAgentCardLayout(x: int, y: int, cardWidth: int, cardHeight: int, horizontalSpacing: int, verticalSpacing: int, columns: int) -> bool
```

Register native campaign agent card layout in physical screen pixels for this script world. Applies when the scripted HUD is ready; resets on campaign exit or HUD unload.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `cardWidth` | `int` |  |
| `cardHeight` | `int` |  |
| `horizontalSpacing` | `int` | Gap between cards. |
| `verticalSpacing` | `int` | Gap between cards. |
| `columns` | `int` | Cards per row. |

**Returns** `bool` — False for invalid dimensions or without a script world; otherwise registered, even before the campaign UI is available.

### registerBuildingCardLayout

```
ui.hud.registerBuildingCardLayout(x: int, y: int, cardWidth: int, cardHeight: int, horizontalSpacing: int, verticalSpacing: int, columns: int) -> bool
```

Register native campaign building card layout in physical screen pixels for this script world. Applies when the scripted HUD is ready; resets on campaign exit or HUD unload.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `cardWidth` | `int` |  |
| `cardHeight` | `int` |  |
| `horizontalSpacing` | `int` | Gap between cards. |
| `verticalSpacing` | `int` | Gap between cards. |
| `columns` | `int` | Cards per row. |

**Returns** `bool` — False for invalid dimensions or without a script world; otherwise registered, even before the campaign UI is available.

### releaseSlot

```
ui.hud.releaseSlot(id: string)
```

Give a slot back, which brings back the scroll it covered.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | As takeSlot. |

### replaces

```
ui.hud.replaces(feature: string) -> bool
```

Say this script draws a feature, so the native one stands down. Anything not replaced stays native, and a script that fails to load gets the native UI back.

| Parameter | Type | Description |
| --- | --- | --- |
| `feature` | `string` | battleHud, campaignHud, tooltips, battleTooltips, labels, events, optionsMenu. |

**Returns** `bool` — False for an unknown name.

### replacesScroll

```
ui.hud.replacesScroll(name: string) -> bool
```

Say this script draws one side or centre scroll, so the native one no longer opens. The game still picks its slot, closes it and brings back what it covered; openScrolls lists the ones to draw. A script that fails gets the native scroll back.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The scroll's name, e.g. "finance_scroll". |

**Returns** `bool` — False for an unknown name, and for the scrolls that need the player's answer (pre-battle, siege, help request, crusade targets).

### screen

```
ui.hud.screen() -> string
```

Which HUD a script should draw now: "battle", "campaign" or "none" (menus, tutorial battles, replays, battles with the minimal battle HUD, which stays native).

**Returns** `string` — The screen.

### scrollHelp

```
ui.hud.scrollHelp(name: string) -> bool
```

Ask the advisor about a scroll, as its help button does.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The scroll's name. |

**Returns** `bool` — False for an unknown name.

### setAgentCardLayout

```
ui.hud.setAgentCardLayout(x: int, y: int, cardWidth: int, cardHeight: int, horizontalSpacing: int, verticalSpacing: int, columns: int) -> bool
```

Lay out native campaign agent cards in physical screen pixels.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `cardWidth` | `int` |  |
| `cardHeight` | `int` |  |
| `horizontalSpacing` | `int` | Gap between cards. |
| `verticalSpacing` | `int` | Gap between cards. |
| `columns` | `int` | Cards per row. |

**Returns** `bool` — False for invalid dimensions or when the campaign UI is unavailable.

### setBuildingCardLayout

```
ui.hud.setBuildingCardLayout(x: int, y: int, cardWidth: int, cardHeight: int, horizontalSpacing: int, verticalSpacing: int, columns: int) -> bool
```

Lay out native campaign building cards in physical screen pixels.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `cardWidth` | `int` |  |
| `cardHeight` | `int` |  |
| `horizontalSpacing` | `int` | Gap between cards. |
| `verticalSpacing` | `int` | Gap between cards. |
| `columns` | `int` | Cards per row. |

**Returns** `bool` — False for invalid dimensions or when the campaign UI is unavailable.

### setCampaignTab

```
ui.hud.setCampaignTab(tab: int) -> bool
```

Switch the campaign rack's tab.

| Parameter | Type | Description |
| --- | --- | --- |
| `tab` | `int` | As campaignTab. |

**Returns** `bool`

### setCoveredHeight

```
ui.hud.setCoveredHeight(physicalPx: int) -> bool
```

Reserve the middle battle HUD's height for native windows and messages.

| Parameter | Type | Description |
| --- | --- | --- |
| `physicalPx` | `int` | Height in physical screen pixels. Pass zero on detach. |

**Returns** `bool` — Whether the height was accepted.

### setMapMode

```
ui.hud.setMapMode(id: string) -> bool
```

Switch the map mode, as its button does.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | A mode id, as mapMode() gives. |

**Returns** `bool` — False when the modes are unavailable or the id is not a mode of this game.

### setNativeCardsVisible

```
ui.hud.setNativeCardsVisible(visible: bool) -> bool
```

Show the native campaign building and agent cards, and let them take clicks, while the scripted campaign HUD is active. Off by default; resets when the HUD unloads.

| Parameter | Type | Description |
| --- | --- | --- |
| `visible` | `bool` | True shows the native cards; false hides them. |

**Returns** `bool` — False while the script is only being checked.

### setNativeRadarVisible

**M2EX only.**

```
ui.hud.setNativeRadarVisible(visible: bool) -> bool
```

Show or hide only the native campaign radar and its input hitboxes while the scripted campaign HUD is active. Early calls are applied when the native HUD is ready. Resets on campaign exit or HUD unload.

| Parameter | Type | Description |
| --- | --- | --- |
| `visible` | `bool` | True restores the native radar; false hides it. |

**Returns** `bool` — True when the configuration is registered.

### setRadarCover

```
ui.hud.setRadarCover(cover: bool) -> bool
```

Whether the scripted campaign HUD's radar fills its box at the map's own shape, cropping the long side (it follows the camera), rather than fitting the whole map inside the box.

| Parameter | Type | Description |
| --- | --- | --- |
| `cover` | `bool` | True to fill and crop; false to fit, the default. |

**Returns** `bool` — False while the script is only being checked.

### setRadarRect

```
ui.hud.setRadarRect(x: int, y: int, w: int, h: int) -> bool
```

Where the native radar goes while the native HUD is replaced, in screen pixels.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` |  |
| `y` | `int` |  |
| `w` | `int` |  |
| `h` | `int` |  |

**Returns** `bool` — Whether a radar was there to move.

### settlementLabelSnapshot

**M2EX only.**

```
ui.hud.settlementLabelSnapshot() -> array
```

Visible settlement labels, with physical-pixel centered anchors. Private statistics and status indicators are only populated for local settlements.

**Returns** `array` — Settlement label tables, or an empty array outside the campaign map.

### slotHeld

```
ui.hud.slotHeld(id: string) -> bool
```

Whether the panel still has its slot.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | As takeSlot. |

**Returns** `bool`

### splitSelected

```
ui.hud.splitSelected() -> bool
```

Split the selected merged units back into their units, as the Split key does.

**Returns** `bool` — False when nothing split (the reason is in the battle's message line).

### takeSlot

```
ui.hud.takeSlot(id: string, side: string) -> bool
```

Take a panel slot for a panel of this script, closing the scroll there. A scroll that opens there later takes the slot back; check slotHeld each frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `id` | `string` | The script's own name for the panel. |
| `side` | `string` | "left", "right" or "center". |

**Returns** `bool` — False when a scroll that needs an answer is open, or outside the campaign and battles.

### tooltip

```
ui.hud.tooltip(text: string) -> bool
```

Show text in the native tooltip box; empty clears it.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | UTF-8. |

**Returns** `bool`

### tooltipRefresh

```
ui.hud.tooltipRefresh(text: string, previousText: string) -> bool
```

Update a HUD tooltip in place without restarting its delay. Leaves another widget's tooltip alone.

| Parameter | Type | Description |
| --- | --- | --- |
| `text` | `string` | UTF-8. Empty clears the matching tooltip. |
| `previousText` | `string` | The previous UTF-8 text shown by this HUD widget. |

**Returns** `bool` — True when the tooltip was refreshed.

### useAbility

```
ui.hud.useAbility(name: string) -> bool
```

Use a hero ability on every selected unit that has it, as its native button does (a refusal is reported in the battle's message line).

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The ability's name, from abilities(). |

**Returns** `bool` — False outside a battle.

### zoomRadar

```
ui.hud.zoomRadar(in: bool) -> bool
```

Zoom the native radar, as its native buttons do.

| Parameter | Type | Description |
| --- | --- | --- |
| `in` | `bool` | True to zoom in. |

**Returns** `bool`
