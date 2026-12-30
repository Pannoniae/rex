---
title: "FamilyLeaf"
description: "One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them."
slug: modders/scripting/reference/squirrel/familyleaf
titleCaseHeadings: false
---

One person as the family scroll draws them: their record, which generation they are in, and who sits next to and under them. Held as the character they show rather than as a pointer, so a leaf you kept keeps meaning that person and reads null once the scroll stops drawing them.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `childCount` | `int`<br />read-only | How many children are DRAWN under this leaf, which is not always how many the character has: the scroll drops a daughter whose husband is already in the tree, and drops the descendants of anyone now in another faction. |
| `generation` | `int`<br />read-only | Which row of the tree the leaf sits in. The root is 1 and every child is one deeper; a spouse shares their partner's generation. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `parent` | `FamilyLeaf?`<br />read-only | The leaf this one hangs under. Null for the root, and null for a spouse - the scroll draws a wife beside her husband rather than under her own parents. |
| `record` | `CharacterRecord?`<br />read-only | The character this leaf is drawn for. |
| `spouse` | `FamilyLeaf?`<br />read-only | The leaf drawn alongside this one, or null for anyone unmarried or still a child. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### child

```
FamilyLeaf.child(index: int) -> FamilyLeaf?
```

A child leaf by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. childCount - 1. |

**Returns** `FamilyLeaf?` — The child, or null when out of range.

### isValid

```
FamilyLeaf.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
