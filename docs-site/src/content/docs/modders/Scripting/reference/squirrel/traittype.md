---
title: "TraitType"
description: "One export_descr_character_traits.txt trait definition, shared by every character who has the trait."
slug: modders/scripting/reference/squirrel/traittype
titleCaseHeadings: false
---

One export_descr_character_traits.txt trait definition, shared by every character who has the trait.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `antiTraitCount` | `int`<br />read/write | How many anti-traits it lists. Can be LOWERED, which drops the tail so those rules stop applying from the next trait gain on - nothing holds a pointer into this list, unlike the levels. Raising it is refused: the layer cannot invent which trait a new entry opposes. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `index` | `int`<br />read-only | The trait's position in the trait database. Read-only, and a genuine SAVE KEY: a save stores this int for every trait every character holds, and for the epithet, and the load resolves it back by position. Rename with `name`. |
| `isHidden` | `bool`<br />read/write | Whether the trait is hidden from the player. |
| `levelCount` | `int`<br />read-only | ONE OVER the number of authored levels: index 0 of the level array is a synthetic level-0 entry the parser pushes before reading any Level line. `getLevel` adds the 1 for you. Read-only: every character holding this trait caches a POINTER into the level array, so resizing it - either way, since growing reallocates - dangles all of them. Edit export_descr_character_traits. |
| `name` | `string`<br />read/write | The internal name. Renaming breaks every trigger that names the old one; logged loudly. |
| `noGoingBackLevel` | `int`<br />read/write | The level below which this trait can no longer fall once reached. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### getAntiTrait

```
TraitType.getAntiTrait(index: int) -> TraitType?
```

One anti-trait by index.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `TraitType?`

### getLevel

```
TraitType.getLevel(index: int) -> TraitLevel?
```

One authored level, 0-based - `getLevel(0)` is the first real one.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. levelCount-2. |

**Returns** `TraitLevel?`

### isAntiTraitLethal

```
TraitType.isAntiTraitLethal(index: int) -> bool
```

Whether the anti-trait at this index is a LethalAntiTraits entry: gaining any points of it removes the host trait entirely, rather than draining it point-for-point.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` |  |

**Returns** `bool`

### isCharacterTypeValid

```
TraitType.isCharacterTypeValid(characterType: int) -> bool
```

Whether a character type may hold this trait.

| Parameter | Type | Description |
| --- | --- | --- |
| `characterType` | `int` |  |

**Returns** `bool`

### isCultureExcluded

```
TraitType.isCultureExcluded(cultureId: int) -> bool
```

Whether a culture is barred from this trait.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureId` | `int` |  |

**Returns** `bool`

### isValid

```
TraitType.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
