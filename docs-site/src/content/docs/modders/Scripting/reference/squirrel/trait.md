---
title: "Trait"
description: "One trait held by one character - a node of that character's trait list."
slug: modders/scripting/reference/squirrel/trait
titleCaseHeadings: false
---

One trait held by one character - a node of that character's trait list. The reference carries the owning record, so it goes stale when the character loses the trait or the record dies.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasEpithet` | `bool`<br />read-only | Whether the level this character is at carries an epithet. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read-only | The level this character has reached. |
| `levelEntry` | `TraitLevel`<br />read-only | The database record for the level this character is at. |
| `name` | `string`<br />read-only | The trait's internal name. |
| `next` | `Trait`<br />read-only | The next trait in this character's list, or null at the end. |
| `owner` | `CharacterRecord`<br />read-only | The character record whose list this trait is in. |
| `points` | `int`<br />read/write | The accumulated points. Writing re-runs the level threshold scan so the level follows, but does NOT move the attribute effects - use `CharacterRecord.addTraitPoints` for that. |
| `previous` | `Trait`<br />read-only | The previous trait in this character's list, or null at the start. |
| `traitType` | `TraitType`<br />read-only | The trait's database record: levels, anti-traits, exclusions. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads null; reading one is never an error. |

## Methods

### isValid

```
Trait.isValid() -> bool
```

The `valid` property, for callers who prefer a call.

**Returns** `bool` — True while the object is still alive.
