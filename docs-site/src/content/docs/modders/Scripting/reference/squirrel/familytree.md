---
title: "FamilyTree"
description: "The family tree the family scroll draws for one house."
slug: modders/scripting/reference/squirrel/familytree
titleCaseHeadings: false
---

The family tree the family scroll draws for one house.

Reachable whether or not the scroll is open, so it is safe to fetch once and keep - `root` is what says which. Everything on it is the DISPLAY structure: who the scroll decided to draw and where. The people themselves are `CharacterRecord`s, reachable from every leaf.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `generations` | `int`<br />read-only | How many generations deep the built tree is. 0 while the scroll is shut. |
| `hoveredLeaf` | `FamilyLeaf?`<br />read-only | The leaf the cursor is over, or null. Real hover tracking, unlike the card manager's - the tree follows its own mouse-over so it can draw the tooltip. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `root` | `FamilyLeaf?`<br />read-only | The leaf at the top of the tree - the head of the house being shown. Null while the scroll is shut, which is the open/closed test: the engine builds the tree on open and deletes it on close. |
| `selectAnyLeaf` | `bool`<br />read/write | Whether EVERY leaf can be clicked rather than only the ones the campaign normally allows. Turning it on is how a script lets the player pick any member of the house. |
| `selectedLeaf` | `FamilyLeaf?`<br />read-only | The leaf the player has clicked, or null. Cleared every time the tree is rebuilt. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
FamilyTree.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
