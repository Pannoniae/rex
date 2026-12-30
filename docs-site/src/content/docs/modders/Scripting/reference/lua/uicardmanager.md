---
title: "uiCardManager"
description: "The card manager: what the player currently has selected, and the unit cards along the bottom of the screen."
slug: modders/scripting/reference/lua/uicardmanager
titleCaseHeadings: false
---

The card manager: what the player currently has selected, and the unit cards along the bottom of the screen. One per game; reach it through `M2TW.uiCardManager`.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `selectedCharacter` | `character?`<br />read/write | The character the player has selected, or nil. Writing it selects that character, without the click's voice-over. Campaign only. |
| `selectedFort` | `fortStruct?`<br />read/write | The fort the player has selected, or nil. Writing it selects that fort. Campaign only. |
| `selectedSettlement` | `settlementStruct?`<br />read/write | The settlement the player has selected, or nil. Writing it SELECTS that settlement - the cards, the scroll and the highlight all follow. Campaign only. |
| `selectedUnitCardsCount` | `int`<br />read/write | How many unit cards are selected right now. Writing it SHRINKS the selection: it deselects from the end of the list until the count matches, the same way clicking a selected card off does. A count above the current one is refused - a number does not say WHICH units to select, so use `selectedSettlement` / `selectedCharacter` or the selection methods for that. |
| `unitCardsCount` | `int`<br />read/write | How many unit cards exist right now - the whole displayed army, not just the selected part. Read-only: a card is bound to a unit, so there is nothing to synthesise to grow the pool, and freeing one while its army is displayed would just drop a unit the player still owns off the bar. Change what is DISPLAYED and this follows. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getBuildingInfoScroll

```
uiCardManager:getBuildingInfoScroll() -> buildingInfoScroll?
```

The building info scroll, while it is open.

**Returns** `buildingInfoScroll?` — The scroll, or nil while it is closed.

### getFamilyTree

```
uiCardManager:getFamilyTree() -> uiFamilyTree?
```

The family tree the family scroll draws.

Unlike the two info scrolls above, this answers whether or not the scroll is open - it is the tree object, and the tree reports being shut by having no `familyRoot`. So it is safe to fetch once and keep: it re-reads the live tree on every access and never goes stale. It reads nil only when there is no campaign UI at all (in battle, in the frontend).

**Returns** `uiFamilyTree?` — The tree, or nil outside the campaign map.

### getSelectedUnitCard

```
uiCardManager:getSelectedUnitCard(index: int) -> unit?
```

The unit behind the n-th SELECTED unit card - the unit itself, not the card.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. selectedUnitCardsCount - 1. |

**Returns** `unit?` — The unit, or nil.

### getUnitCard

```
uiCardManager:getUnitCard(index: int) -> unit?
```

The unit behind the n-th unit card, selected or not. Works in battle and on the campaign map.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. unitCardsCount - 1. |

**Returns** `unit?` — The unit, or nil.

### getUnitInfoScroll

```
uiCardManager:getUnitInfoScroll() -> unitInfoScroll?
```

The unit info scroll, while it is open.

**Returns** `unitInfoScroll?` — The scroll, or nil while it is closed.
