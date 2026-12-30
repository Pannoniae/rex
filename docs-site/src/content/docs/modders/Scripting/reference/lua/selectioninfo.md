---
title: "selectionInfo"
description: "What the player currently has selected, split in two: the selected rows answer for the player's own objects and the selectedEnemy rows for everybody else's."
slug: modders/scripting/reference/lua/selectioninfo
titleCaseHeadings: false
---

What the player currently has selected, split in two: the `selected*` rows answer for the player's own objects and the `selectedEnemy*` rows for everybody else's. All nine are read-only; assign through `uiCardManager` if you want to change the selection. Campaign only.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hoveredCharacter` | `character?`<br />read-only | The character the cursor is over, whoever owns it. Nil while the cursor is over nothing, over ground the player has not seen, or while a character action is playing out. |
| `hoveredFort` | `fortStruct?`<br />read-only | The fort the cursor is over, whoever owns it. A fort and a settlement share one slot, so this is nil while the cursor is over a settlement. |
| `hoveredSettlement` | `settlementStruct?`<br />read-only | The settlement the cursor is over, whoever owns it. A settlement and a fort share one slot, so this is nil while the cursor is over a fort. See `hoveredCharacter` for the other nil cases. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `selectedCharacter` | `character?`<br />read-only | The selected character, while it belongs to the player. |
| `selectedEnemyCharacter` | `character?`<br />read-only | The selected character, while it belongs to somebody other than the player - which the player can only reach through the zoom-to button. |
| `selectedEnemyFort` | `fortStruct?`<br />read-only | The selected fort, while it belongs to somebody other than the player. |
| `selectedEnemySettlement` | `settlementStruct?`<br />read-only | The selected settlement, while it belongs to somebody other than the player. |
| `selectedFort` | `fortStruct?`<br />read-only | The selected fort, while it belongs to the player. |
| `selectedSettlement` | `settlementStruct?`<br />read-only | The selected settlement, while it belongs to the player. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
