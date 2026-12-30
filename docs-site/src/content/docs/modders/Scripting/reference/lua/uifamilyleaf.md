---
title: "uiFamilyLeaf"
description: "One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them."
slug: modders/scripting/reference/lua/uifamilyleaf
titleCaseHeadings: false
---

One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them.

A leaf is addressed by the character it shows, so a leaf you kept keeps meaning that person - it reads nil once the scroll is shut, once a different house is selected, or once the scroll stops drawing them.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | Which row of the tree the leaf sits in. The root is 1 and every child is one deeper; a spouse shares their partner's generation. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `numChildren` | `int`<br />read-only | How many children are DRAWN under this leaf, which is not always how many the character has: the scroll drops a daughter whose husband is already in the tree (she is drawn beside him instead), and drops the descendants of anyone now in another faction. |
| `parent` | `uiFamilyLeaf?`<br />read-only | The leaf this one hangs under. Nil for the root, and nil for a spouse - the scroll draws a wife beside her husband rather than under her own parents, so a spouse leaf has no parent even when the character has one. |
| `record` | `characterRecord?`<br />read-only | The character this leaf is drawn for. |
| `spouse` | `uiFamilyLeaf?`<br />read-only | The leaf drawn alongside this one, or nil for anyone unmarried or still a child. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getChild

```
uiFamilyLeaf:getChild(index: int) -> uiFamilyLeaf?
```

A child leaf by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. numChildren - 1. |

**Returns** `uiFamilyLeaf?` — The child, or nil when out of range.
