---
title: "ui"
description: "The game's own UI: find an element, ask what is selected."
slug: modders/scripting/reference/squirrel/ui-namespace-lc
titleCaseHeadings: false
---

The game's own UI: find an element, ask what is selected. This reads and pokes the UI the layout files built - it cannot create any. See the ImGui surface for that.

## Functions

### buildingScroll

```
ui.buildingScroll() -> BuildingInfoScroll?
```

The building info scroll, or null while it is closed.

**Returns** `BuildingInfoScroll?` — The scroll, or null.

### canEndTurn

```
ui.canEndTurn() -> bool
```

Whether the turn can be ended right now - what the native end-turn button tests before it lights up: the player's turn, nobody mid-move, no battle, no diplomacy scroll, no capture choice pending, and no pre- or post-battle scroll waiting on the player. Campaign only.

**Returns** `bool` — True when the button would be lit.

### cardManager

```
ui.cardManager() -> UiCardManager
```

The card manager. Always present, in battle and on the campaign map.

**Returns** `UiCardManager` — The card manager.

### characterActing

```
ui.characterActing() -> bool
```

Whether a character is mid-action on the campaign map (walking, besieging, being displaced). The native left-click tests the same: while one acts, a click on the map hurries the action along and selects nothing, and the hover marker stops following the cursor. Campaign only.

**Returns** `bool` — True while a character acts; false when none does or the campaign UI is not up.

### characterScrollCharacter

```
ui.characterScrollCharacter() -> Character?
```

The character the open character info scroll is showing - the player's own scroll or another faction's - read straight off the scroll, so it is right whatever is selected or hovered on the map and follows the prev / next arrows. Null while no character scroll is open (a settlement scroll's governor panel is not a character scroll: read settlementScroll().character for that).

**Returns** `Character?` — The scroll's character, or null.

### closeScroll

```
ui.closeScroll(name: string) -> bool
```

Close a side or centre scroll by its name, in the campaign or a battle. The help request counts as declined; pre-battle has to be answered by the player.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The scroll's name. |

**Returns** `bool` — False when it is not open or cannot be closed.

### colour

```
ui.colour(name: string) -> int?
```

A colour from descr_ui_colour_db.txt by its row name, e.g. "trade_sett_text", as 0xAARRGGBB - the colours the native scrolls take their text in. Null when the file has no such row (and always in Rome, which does not load it), so a missing row is never mistaken for white.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The row's name. |

**Returns** `int?`

### dump

```
ui.dump() -> string
```

Text tree of the live named UI elements, one "name  [x,y wxh]" per line in VIRTUAL coords, indented by depth - how you find an element's name to reach it with element().

**Returns** `string` — One line per element.

### element

```
ui.element(name: string) -> UiElement?
```

Find a UI element by name. The element must be OPEN - a name that belongs to a scroll nobody has opened reads null.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The layout's name, e.g. "finance_scroll". |

**Returns** `UiElement?` — The element, or null.

### endTurn

```
ui.endTurn() -> bool
```

End the turn as the HUD's button does: clear the advisor, close the open dialogs, then queue the advance through the uishell so a hotseat or network game stays in step. Refused when canEndTurn is false, and answers false without ending anything when a message is still waiting on the player. Campaign only.

**Returns** `bool` — True when the advance was queued.

### familyTree

```
ui.familyTree() -> FamilyTree?
```

The family tree the family scroll draws.

Unlike the info scrolls, this answers whether or not the scroll is open - the tree reports being shut by having no `root` - so it is safe to fetch once and keep. Null only when there is no campaign UI at all.

**Returns** `FamilyTree?` — The tree, or null outside the campaign map.

### highlightPosition

```
ui.highlightPosition(x: int, y: int) -> bool
```

Centre the campaign camera on a tile and put the selection marker on the settlement, fort or character standing there, as the native info scrolls' zoom buttons do. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `x` | `int` | Tile x. |
| `y` | `int` | Tile y. |

**Returns** `bool` — False off the map, or when the campaign UI is not up.

### isScrollOpen

```
ui.isScrollOpen(name: string) -> bool
```

Whether a side or centre scroll is open, native or script-drawn.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The scroll's name. |

**Returns** `bool`

### openScroll

```
ui.openScroll(name: string, subject: any) -> bool
```

Open a side or centre scroll by its name, native or script-drawn. One that is already open stays open, and changes to the new subject. Pre-battle, siege, the help request and crusade targets only open by themselves.

| Parameter | Type | Description |
| --- | --- | --- |
| `name` | `string` | The scroll's name, e.g. "trade_summary_scroll". |
| `subject` | `any` | What it is about: a settlement, character, army, fort, unit, unit type, building or faction. A table for the rest: { settlement, agentType } for agent_info_scroll, { character, x, y } for the mission target scroll, { x, y } for landmark_info_scroll. Null for a scroll about nothing in particular. |

**Returns** `bool` — Whether the scroll is open now.

### pipPlate

```
ui.pipPlate(pipPath: string) -> table|null
```

The descr_pip_backgrounds_ex.txt plate the settlement stats scrolls draw behind a pip: a solid colour filling the pip's own rect, under the pip drawn alpha-blended. A pip that fades scales the opacity by its own.

| Parameter | Type | Description |
| --- | --- | --- |
| `pipPath` | `string` | The pip's image path, or just its file name. |

**Returns** `table|null` — { colour: 0xRRGGBB, opacity: 1 - 255 }, or null when no plate is set for that pip.

### settlementScroll

```
ui.settlementScroll() -> SettlementInfoScroll?
```

The settlement info scroll, or null while it is closed.

**Returns** `SettlementInfoScroll?` — The scroll, or null.

### shortcutHeld

```
ui.shortcutHeld(function: string) -> bool
```

Whether a key bound to this shortcut function is held right now, following the player's bindings in descr_shortcuts.txt rather than a fixed key. False while a text box has the keyboard. The battle highlight is "show_waypoints".

| Parameter | Type | Description |
| --- | --- | --- |
| `function` | `string` | The shortcut function's name, e.g. "show_waypoints". |

**Returns** `bool` — True while held.

### showCharacter

```
ui.showCharacter(character: Character) -> bool
```

Raise the native character scroll. One's own character inside one's own settlement raises the settlement scroll instead, with him in its governor panel (settlementScroll().character), as right-clicking him does. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `character` | `Character` |  |

**Returns** `bool` — False when the campaign UI is not up.

### showCityView

```
ui.showCityView(settlement: Settlement) -> bool
```

Go to a settlement's battle map, as the city-view button on the native advanced settlement stats scroll does: the camera centres on it with the selection marker, then the battle map loads. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `Settlement` |  |

**Returns** `bool` — False when the campaign UI is not up.

### showConstruction

```
ui.showConstruction(settlement: Settlement) -> bool
```

Raise the native construction panel - the HUD's build button. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `Settlement` |  |

**Returns** `bool` — False when the campaign UI is not up.

### showFaction

```
ui.showFaction() -> bool
```

Raise the native faction overview scroll - the HUD's faction button. Campaign only.

**Returns** `bool` — False when the campaign UI is not up.

### showFieldConstruction

```
ui.showFieldConstruction(army: Army) -> bool
```

Raise the native field-construction panel - forts and watchtowers. This is what the HUD's build button becomes when a character in the field is selected. Ask army.fieldConstructionTest first if you want to know whether it can build. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `army` | `Army` |  |

**Returns** `bool` — False when the campaign UI is not up.

### showFinance

```
ui.showFinance() -> bool
```

Raise the native finance scroll. Medieval only; Rome's HUD has no such button. Campaign only.

**Returns** `bool` — False in Rome, or when the campaign UI is not up.

### showMissions

```
ui.showMissions() -> bool
```

Raise the native missions scroll. Medieval only, same as showFinance. Campaign only.

**Returns** `bool` — False in Rome, or when the campaign UI is not up.

### showRecruitment

```
ui.showRecruitment(settlement: Settlement) -> bool
```

Raise the native recruitment panel - the HUD's train button. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `Settlement` |  |

**Returns** `bool` — False when the campaign UI is not up.

### showSettlement

```
ui.showSettlement(settlement: Settlement) -> bool
```

Raise the native settlement info scroll. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `settlement` | `Settlement` |  |

**Returns** `bool` — False when the campaign UI is not up.

### sprite

```
ui.sprite(page: string, name: string) -> table|null
```

A native UI sprite as a picture a UI script can draw: page is "shared", "battle", "strategy" or "radar", name is the sprite's name in that page's sprite sheet (e.g. "CARD_PANICKING" on "shared"). Null for an unknown page or name, and until the page is loaded - ask again next frame.

| Parameter | Type | Description |
| --- | --- | --- |
| `page` | `string` | "shared", "battle", "strategy" or "radar". |
| `name` | `string` | The sprite's name. |

**Returns** `table|null` — { picture, width, height }, or null.

### toggleList

```
ui.toggleList(kind: int) -> bool
```

Raise one of the campaign list scrolls, closing it again if it is already up - what right-clicking a HUD tab does. Takes a UI.StratList value. Campaign only.

| Parameter | Type | Description |
| --- | --- | --- |
| `kind` | `int` | A UI.StratList value. |

**Returns** `bool` — False when the campaign UI is not up.

### tooltipRect

```
ui.tooltipRect() -> array|null
```

[x, y, w, h] in physical pixels of the element the native tooltip belongs to - where to anchor a replacement. Null for a cursor tooltip or when none is up.

**Returns** `array|null` — The rect, or null.

### tooltipText

```
ui.tooltipText() -> string
```

The text the game's own tooltip holds right now, UTF-8, lines split by \n - whatever raised it: a build or recruit card, a settlement stat, a button, a scroll row. Empty when no native tooltip is up. Pair with tooltipVisible to show a replacement only once the game's hover delay has passed; a SqUI tooltip under the cursor already hides the native box for that frame.

**Returns** `string` — The tooltip text, or "".

### tooltipVisible

```
ui.tooltipVisible() -> bool
```

Whether the native tooltip is past its hover delay, i.e. would draw this frame if nothing hid it.

**Returns** `bool` — True while it is showing (or would be).

### unitInfoHdFactor

```
ui.unitInfoHdFactor() -> int
```

ui_sprite_sizes.txt's unit_info_hd_factor, 1 to 8. The native unit info scroll lays a picture out at its file size divided by this when the file is past the vanilla 512x400 envelope, and at its file size otherwise.

**Returns** `int`

### unitScroll

```
ui.unitScroll() -> UnitInfoScroll?
```

The unit info scroll, or null while it is closed.

**Returns** `UnitInfoScroll?` — The scroll, or null.
