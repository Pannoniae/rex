---
title: "traitContainer"
description: "One trait held by one character - a node of that character's trait list."
slug: modders/scripting/reference/lua/traitcontainer
titleCaseHeadings: false
---

One trait held by one character - a node of that character's trait list. The `traitStruct` members (`traitEntry`, `levelEntry`, `traitPoints`) are registered on this same type and `traitInfo` returns the node itself, so both access paths work.

## Fields

| Name | Type | Description |
| --- | --- | --- |
| `generation` | `int`<br />read-only | The slot's reuse counter; 0 for the id-addressed types. Together with index it is the reference's whole identity, and it is what makes a stale reference detectable after the slot is handed to a different object. |
| `hasEpithet` | `bool`<br />read-only | Whether the level this character is at carries an epithet. |
| `index` | `int`<br />read-only | The object's slot in its verification table. For the id-addressed types (Faction, Region) this is the id itself. |
| `level` | `int`<br />read-only | The level this character has reached in this trait. |
| `levelEntry` | `traitLevel`<br />read-only | The database record for the level this character is at. |
| `name` | `string`<br />read-only | The trait's internal name. |
| `nextTrait` | `traitContainer`<br />read-only | The next trait in this character's list, or nil at the end. |
| `owner` | `characterRecord`<br />read-only | The character record whose list this trait is in. |
| `prevTrait` | `traitContainer`<br />read-only | The previous trait in this character's list, or nil at the start. |
| `traitEntry` | `traitEntry`<br />read-only | The trait's database record: levels, anti-traits, exclusions. |
| `traitInfo` | `traitContainer`<br />read-only | The `traitStruct` view of this trait. One object serves both, so this returns the node itself and `t.traitInfo.traitPoints` reads the same value as `t.traitPoints`. |
| `traitPoints` | `int`<br />read/write | The accumulated points. Writing re-runs the level threshold scan so the level follows, but does NOT move the attribute effects - use `characterRecord:addTraitPoints` for that. |
| `valid` | `bool`<br />read-only | True while the object this reference names is still alive. Every other member of a dead reference reads nil; reading one is never an error. |
