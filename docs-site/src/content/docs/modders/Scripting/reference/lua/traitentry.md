---
title: "traitEntry"
description: "One export_descr_character_traits.txt trait definition, shared by every character who has the trait."
slug: modders/scripting/reference/lua/traitentry
titleCaseHeadings: false
---

One export_descr_character_traits.txt trait definition, shared by every character who has the trait.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `antiTraitCount` | `int`<br />read/write | How many anti-traits this trait lists. Can be LOWERED, which drops the tail of the list so those rules stop applying from the next trait gain on - nothing holds a pointer into it, unlike the levels. Raising it is refused: the layer cannot invent which trait a new entry opposes. Add them in export_descr_character_traits. |
| `antiTraits` | `traitEntry[]`<br />read-only | The traits this one drains, as a 1-based array. Use `isAntiTraitLethal` to tell a point-for-point drain from one that removes the host trait outright. |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hidden` | `bool`<br />read/write | Whether the trait is hidden from the player. |
| `index` | `int`<br />read/write | The trait's position in the trait database. Read-only, and a genuine SAVE KEY: a save stores this int for every trait every character holds (and for the epithet), and the load resolves it back by position. Rename with `name`. |
| `levelCount` | `int`<br />read/write | ⚠ ONE OVER the number of authored levels: index 0 of the level array is a synthetic level-0 entry the parser pushes before reading any Level line. Kept for compatibility with scripts written against older versions. Use `getLevel`, which adds the 1 for you. Read-only, and genuinely so: every character holding this trait caches a POINTER into the level array, so resizing it - either way, since growing reallocates - dangles all of them. The levels are data; edit export_descr_character_traits. |
| `levels` | `traitLevel[]`<br />read-only | Every level of this trait as a 1-based array, INCLUDING the synthetic level-0 entry at position 1 - prefer `getLevel`, which skips it. Kept for compatibility with scripts written against older versions. |
| `name` | `string`<br />read/write | The internal name. Renaming breaks every trigger that names the old one; logged loudly. |
| `noGoingBackLevel` | `int`<br />read/write | The level below which this trait can no longer fall once reached. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |

## Methods

### getLevel

```
traitEntry:getLevel(index: int) -> traitLevel?
```

One authored level, 0-based - `getLevel(0)` is the first real level.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. levelCount-2. |

**Returns** `traitLevel?` — nil when out of range.

### isAntiTraitLethal

```
traitEntry:isAntiTraitLethal(index: int) -> bool
```

Whether the anti-trait at this index is a LethalAntiTraits entry - gaining any points of it removes the host trait entirely, rather than draining it.

| Parameter | Type | Description |
| --- | --- | --- |
| `index` | `int` | 0 .. antiTraitCount-1. |

**Returns** `bool`

### isCharacterTypeValid

```
traitEntry:isCharacterTypeValid(characterType: int) -> bool
```

Whether a character type may hold this trait.

| Parameter | Type | Description |
| --- | --- | --- |
| `characterType` | `int` | a characterType enum value. |

**Returns** `bool`

### isCultureExcluded

```
traitEntry:isCultureExcluded(cultureId: int) -> bool
```

Whether a culture is barred from this trait.

| Parameter | Type | Description |
| --- | --- | --- |
| `cultureId` | `int` |  |

**Returns** `bool`
